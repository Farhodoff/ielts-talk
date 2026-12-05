import { getLessonFlashcards } from '../utils/lessonFlashcards';
import { ArrowLeft, CheckCircle2, Copy, Loader2, Volume2, Trash2, Edit3, X } from 'lucide-react';
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useStudyData } from '../context/IeltsTalkContext';
import { isAdminEmail } from '../utils/admin';
import { Flashcard } from '../types';
import {
  Rating,
  Grade,
  getPreviewIntervalLabels,
  calculateReview,
  sortCardsBySRSPriority,
} from '../utils/srs';
import { speakText } from '../utils/audioTts';
import { toast } from '../hooks/use-toast';
import { PersonalLearningPlanService } from '../services/PersonalLearningPlanService';
import { isFlashcardAnswerCorrect } from '../utils/flashcardMatching';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import { useFlashcardSwipe } from '../hooks/useFlashcardSwipe';
import { loadCurriculumLessonById } from '../data/curriculum/curriculumLessons';
import { PRESET_DECKS } from '../data/presetDecks';

/**
 * Split a card front into the word and its part-of-speech tag.
 *
 * Deck sources write "ability (n.)" and "Accurate (adj.)". The word is what belongs in
 * large type and what gets spoken; the tag is what sits under it. Cards without a tag
 * (most Japanese ones, and "Abandon") come back untouched.
 */
export function splitCardFront(front: string | undefined): {
  word: string;
  partOfSpeech: string;
} {
  const text = (front || '').trim();
  // Only a known part-of-speech abbreviation counts as a tag. A loose `[a-z]{1,12}`
  // also matched phrases like "look after (someone)" and turned "someone" into a tag.
  const match = text.match(
    /^(.*?)\s*\((n\.|v\.|adj\.|adv\.|prep\.|conj\.|pron\.|art\.|int\.|det\.|num\.|mn?\.)\)$/i,
  );
  if (!match) return { word: text, partOfSpeech: '' };
  const word = match[1].trim();
  return { word: word || text, partOfSpeech: match[2] };
}

/**
 * The back is the translation. Older seeds glued the IPA onto the end of it, so peel
 * that off and show it under the word on the front instead.
 */
export function stripTrailingPhonetic(back: string | undefined): string {
  const text = (back || '').trim();
  const stripped = text.replace(/\s*\(\s*\/?[^()]+?\/?\s*\)$/, '').trim();
  return stripped || text;
}

type StudyCard = Flashcard & {
  exampleSentence?: string;
  exampleTranslation?: string;
  /** IPA transcription straight from the deck source, e.g. "/əʈbæn.dən/" */
  phonetic?: string;
};

const StudyModePage: React.FC = () => {
  const { subjectId } = useParams<{ subjectId?: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    user,
    flashcards,
    subjects,
    reviewFlashcard,
    updateFlashcard,
    deleteFlashcard,
    loading,
    addSession,
    awardXP,
  } = useStudyData();
  const isAdmin = isAdminEmail(user?.email);
  const { haptics } = useTelegramWebApp();

  const [queue, setQueue] = useState<StudyCard[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [totalXpEarned, setTotalXpEarned] = useState(0);
  const [accent, setAccent] = useState<'en-GB' | 'en-US' | 'ja-JP'>('en-US');
  const [isQueueInitialized, setIsQueueInitialized] = useState(false);
  const [autoAudio, setAutoAudio] = useState<boolean>(() => {
    return localStorage.getItem('ielts_talk_flashcard_auto_audio') === 'true';
  });

  const toggleAutoAudio = () => {
    setAutoAudio((prev) => {
      const next = !prev;
      localStorage.setItem('ielts_talk_flashcard_auto_audio', String(next));
      return next;
    });
  };

  const sessionStartTimeRef = React.useRef<number>(Date.now());
  const cardsReviewedCountRef = React.useRef<number>(0);
  const xpEarnedRef = React.useRef<number>(0);
  const sessionSavedRef = React.useRef<boolean>(false);

  const saveFlashcardSession = useCallback(async () => {
    if (sessionSavedRef.current || cardsReviewedCountRef.current === 0) return;
    sessionSavedRef.current = true;

    const elapsedMinutes = Math.max(
      1,
      Math.round((Date.now() - sessionStartTimeRef.current) / 60000),
    );
    const duration = Math.max(
      1,
      Math.max(elapsedMinutes, Math.round(cardsReviewedCountRef.current * 0.5)),
    );
    const xpGained =
      xpEarnedRef.current > 0 ? xpEarnedRef.current : cardsReviewedCountRef.current * 3;

    try {
      if (awardXP) {
        await awardXP(xpGained);
      }
      if (addSession) {
        await addSession({
          duration,
          type: 'focus',
          completed: true,
          subjectId: subjectId || 'flashcards',
          startTime: new Date(sessionStartTimeRef.current).toISOString(),
        });
      }
      toast({
        title: `🎴 Fleshkartalar takrorlandi! (+${xpGained} XP)`,
        description: `${cardsReviewedCountRef.current} ta kartochka o'rganildi (${duration} daqiqa faollik saqlandi).`,
      });
    } catch (e) {
      console.warn('[StudyModePage] Failed to save study session:', e);
    }
  }, [awardXP, addSession, subjectId]);

  // Auto-save on unmount if user reviewed any cards
  useEffect(() => {
    return () => {
      saveFlashcardSession();
    };
  }, [saveFlashcardSession]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
    try {
      localStorage.setItem('ielts_talk_theme', 'dark');
    } catch {}
  }, []);

  const [planTaskCompleted, setPlanTaskCompleted] = useState(false);
  const planTask = (
    location.state as { personalPlanTask?: { planId: string; taskId: string } } | null
  )?.personalPlanTask;

  // Study Mode: 'srs' | 'type'
  const [studyMode, setStudyMode] = useState<'srs' | 'type'>('srs');
  const [typedAnswer, setTypedAnswer] = useState('');
  const [typeResult, setTypeResult] = useState<'correct' | 'incorrect' | null>(null);

  // Admin inline editing state
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [editFront, setEditFront] = useState('');
  const [editBack, setEditBack] = useState('');

  const [allAvailableCards, setAllAvailableCards] = useState<StudyCard[]>([]);
  const [includeScheduled, setIncludeScheduled] = useState(false);
  const [batchLimit, setBatchLimit] = useState<'10' | '25' | '50' | 'all'>('25');

  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const langFilter = searchParams.get('lang'); // 'ja' | 'en' | null
  const deckParam = searchParams.get('deck') || searchParams.get('deckId');
  const partParam = searchParams.get('part');
  const lessonId = searchParams.get('lesson');

  const extractedPart = useMemo(() => {
    if (partParam) return partParam;
    const m = deckParam?.match(/_part_(\d+)$/i);
    return m ? m[1] : null;
  }, [partParam, deckParam]);

  const matchedPresetDeck = useMemo(() => {
    if (!deckParam) return null;
    const cleanId = deckParam.replace(/_part_\d+$/i, '');
    return (
      PRESET_DECKS.find(
        (d) =>
          d.id === deckParam ||
          d.id.toLowerCase() === cleanId.toLowerCase() ||
          d.id.toLowerCase() === deckParam.toLowerCase(),
      ) || null
    );
  }, [deckParam]);

  const currentSubject = useMemo(() => {
    if (subjectId) {
      return subjects.find((s) => s.id === subjectId);
    }
    if (matchedPresetDeck) {
      return {
        id: matchedPresetDeck.id,
        name: `${matchedPresetDeck.title}${extractedPart ? ` — ${extractedPart}-Qism` : ''}`,
        color: '#0d9488',
        schedule: [],
      };
    }
    return undefined;
  }, [subjectId, subjects, matchedPresetDeck, extractedPart]);

  useEffect(() => {
    if (!lessonId) return;
    let cancelled = false;
    setIsQueueInitialized(false);
    setQueue([]);
    setAllAvailableCards([]);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setIsFinished(false);

    loadCurriculumLessonById(lessonId)
      .then((lesson) => {
        if (cancelled) return;
        const vocabulary = lesson ? getLessonFlashcards(lesson) : [];
        const now = new Date().toISOString();
        const cards: StudyCard[] = vocabulary
          .filter((item) => item.term.trim() && item.meaning.trim())
          .map((item, index) => ({
            id: `preset-lesson-${lessonId}-${index}`,
            subjectId: lessonId,
            front: item.term,
            back: item.meaning,
            exampleSentence: item.exampleSentence,
            exampleTranslation: item.exampleTranslation,
            interval: 0,
            repetitions: 0,
            easeFactor: 2.5,
            nextReviewDate: now,
          }));
        setAllAvailableCards(cards);
        setQueue(cards.slice(0, 25));
      })
      .catch((error) => console.error('Error loading lesson vocabulary:', error))
      .finally(() => {
        if (!cancelled) setIsQueueInitialized(true);
      });

    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  useEffect(() => {
    if (lessonId || isQueueInitialized) return;

    if (matchedPresetDeck) {
      matchedPresetDeck
        .loadCards()
        .then((rawCards) => {
          const quota = 25; // 25 words daily dosage quota
          const partNum = Math.max(1, parseInt(extractedPart || '1', 10));
          const startIdx = (partNum - 1) * quota;
          const chunk = rawCards.slice(startIdx, startIdx + quota);

          const presetCards: StudyCard[] = chunk.map((c, i) => ({
            id: `preset-${matchedPresetDeck.id}-p${partNum}-${i}`,
            userId: user?.id || 'guest',
            subjectId: matchedPresetDeck.id,
            front: c.front,
            back: c.back,
            phonetic: c.phonetic,
            exampleSentence: c.example,
            exampleTranslation: c.exampleTranslation,
            interval: 1,
            repetitions: 0,
            easeFactor: 2.5,
            dueDate: new Date().toISOString(),
            nextReviewDate: new Date().toISOString(),
            isArchived: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }));

          setAllAvailableCards(presetCards);
          setQueue(presetCards);
          setIsQueueInitialized(true);
        })
        .catch((err) => {
          console.error('Error loading preset cards:', err);
          setIsQueueInitialized(true);
        });
      return;
    }

    if (flashcards.length > 0 && !isQueueInitialized) {
      let pool = flashcards;

      // Filter by language if specified in URL query params
      if (langFilter === 'ja') {
        pool = pool.filter((c: Flashcard) => {
          const sub = subjects.find((s) => s.id === c.subjectId);
          const hasJaChars =
            /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(
              (c.front || '') + (c.back || '') + (sub?.name || ''),
            );
          const isJlptSubject =
            sub?.name?.toLowerCase().includes('jlpt') ||
            sub?.name?.toLowerCase().includes('kanji') ||
            sub?.name?.toLowerCase().includes('yapon');
          return hasJaChars || isJlptSubject;
        });
      } else if (langFilter === 'en') {
        pool = pool.filter((c: Flashcard) => {
          const hasJaChars =
            /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(
              (c.front || '') + (c.back || ''),
            );
          return !hasJaChars;
        });
      }

      let targetSet: Flashcard[] = [];
      if (subjectId) {
        const subjectCards = pool.filter((c: Flashcard) => c.subjectId === subjectId);
        const due = subjectCards.filter((c: Flashcard) => new Date(c.nextReviewDate) <= new Date());
        targetSet = includeScheduled || due.length === 0 ? subjectCards : due;
      } else {
        // Global study mode across all decks / subjects (with language filter if active)
        const due = pool.filter((c: Flashcard) => new Date(c.nextReviewDate) <= new Date());
        targetSet = includeScheduled || due.length === 0 ? pool : due;
      }
      setAllAvailableCards(targetSet);
      const limitNum = batchLimit === 'all' ? targetSet.length : parseInt(batchLimit, 10);
      const initialQueue = sortCardsBySRSPriority(targetSet).slice(0, limitNum);
      setQueue(initialQueue);
      setIsQueueInitialized(true);
    } else if (flashcards.length === 0 && !loading && !isQueueInitialized) {
      setIsQueueInitialized(true);
    }
  }, [
    subjectId,
    flashcards,
    isQueueInitialized,
    loading,
    batchLimit,
    includeScheduled,
    langFilter,
    subjects,
    matchedPresetDeck,
    lessonId,
    partParam,
    user?.id,
  ]);

  const handleBatchLimitChange = (newLimit: '10' | '25' | '50' | 'all') => {
    setBatchLimit(newLimit);
    let fallbackCards = subjectId
      ? flashcards.filter((c) => c.subjectId === subjectId)
      : flashcards;
    if (langFilter === 'ja') {
      fallbackCards = fallbackCards.filter((c) => {
        const sub = subjects.find((s) => s.id === c.subjectId);
        const hasJaChars =
          /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(
            (c.front || '') + (c.back || '') + (sub?.name || ''),
          );
        const isJlptSubject =
          sub?.name?.toLowerCase().includes('jlpt') ||
          sub?.name?.toLowerCase().includes('kanji') ||
          sub?.name?.toLowerCase().includes('yapon');
        return hasJaChars || isJlptSubject;
      });
    } else if (langFilter === 'en') {
      fallbackCards = fallbackCards.filter((c) => {
        const hasJaChars =
          /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(
            (c.front || '') + (c.back || ''),
          );
        return !hasJaChars;
      });
    }
    const pool = lessonId || allAvailableCards.length > 0 ? allAvailableCards : fallbackCards;
    const limitNum = newLimit === 'all' ? pool.length : parseInt(newLimit, 10);
    const newQueue = sortCardsBySRSPriority(pool).slice(0, limitNum);
    setQueue(newQueue);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setIsFinished(false);
    setTypeResult(null);
    setTypedAnswer('');
    const actualCount = newQueue.length;
    toast({
      title: '🎯 Sessiya hajmi yangilandi',
      description: `Mashg'ulot uchun ${newLimit === 'all' ? `barcha (${actualCount} ta)` : `${actualCount} ta`} karta belgilandi.`,
    });
  };

  const currentCard = queue[currentCardIndex];

  const completeLinkedPlanTask = async () => {
    if (planTaskCompleted) return;
    const userId = user?.id || 'guest';
    if (planTask?.planId && planTask?.taskId) {
      const updated = await PersonalLearningPlanService.completePlanTask(
        userId,
        planTask.planId,
        planTask.taskId,
      );
      if (updated) setPlanTaskCompleted(true);
      return;
    }
    // Auto-detect active plan's today SRS task if not passed explicitly in location.state
    try {
      const activeGoal = PersonalLearningPlanService.getActiveGoal(userId);
      if (activeGoal) {
        const plan = PersonalLearningPlanService.getLatestWeeklyPlan(userId, activeGoal.id);
        if (plan) {
          const daysOfWeek = [
            'sunday',
            'monday',
            'tuesday',
            'wednesday',
            'thursday',
            'friday',
            'saturday',
          ];
          const todayName = daysOfWeek[new Date().getDay()];
          const todayDay = plan.days.find((d) => d.day.toLowerCase() === todayName);
          const srsTask = todayDay?.tasks.find(
            (t) => (t.type === 'srs' || t.sourceType === 'srs') && !t.completed,
          );
          if (srsTask) {
            await PersonalLearningPlanService.completePlanTask(userId, plan.id, srsTask.id);
            setPlanTaskCompleted(true);
          }
        }
      }
    } catch (e) {
      console.warn('Could not auto-complete today SRS task in plan:', e);
    }
  };

  const frontWord = useMemo(() => splitCardFront(currentCard?.front).word, [currentCard?.front]);
  const frontPartOfSpeech = useMemo(
    () => splitCardFront(currentCard?.front).partOfSpeech,
    [currentCard?.front],
  );
  const backText = useMemo(() => stripTrailingPhonetic(currentCard?.back), [currentCard?.back]);

  const isJapanese = useMemo(() => {
    if (!currentCard && !currentSubject) return false;
    const frontText = currentCard?.front || '';
    const backText = currentCard?.back || '';
    const subjectTitle = currentSubject?.name || '';
    const subjectType = (currentSubject as any)?.type || '';
    const subjectCategory = (currentSubject as any)?.category || '';

    const hasJapaneseChars =
      /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(
        frontText + backText + subjectTitle,
      );
    const isJlptMeta =
      subjectType.toLowerCase().includes('jlpt') ||
      subjectCategory.toLowerCase().includes('jlpt') ||
      subjectTitle.toLowerCase().includes('jlpt') ||
      subjectTitle.toLowerCase().includes('kanji') ||
      subjectTitle.toLowerCase().includes('yapon');

    return hasJapaneseChars || isJlptMeta;
  }, [currentCard, currentSubject]);

  const handleSpeak = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentCard?.front) {
      speakText(currentCard.front, isJapanese ? 'ja-JP' : accent);
    }
  };

  useEffect(() => {
    if (autoAudio && currentCard && !isFinished && !isEditingCard) {
      const timer = setTimeout(() => {
        if (currentCard?.front) {
          speakText(currentCard.front, isJapanese ? 'ja-JP' : accent);
        }
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [currentCardIndex, autoAudio, isFinished, isEditingCard, isJapanese, accent, currentCard]);

  const handleDeleteCard = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentCard) return;
    if (window.confirm("Admin: Ushbu kartochkani bazadan BUTKUL O'CHIRMOQCHIMISIZ?")) {
      const cardToDeleteId = currentCard.id;
      if (currentCardIndex < queue.length - 1) {
        setQueue((prev) => prev.filter((c) => c.id !== cardToDeleteId));
      } else {
        setQueue((prev) => prev.filter((c) => c.id !== cardToDeleteId));
        setIsFinished(true);
      }
      setIsFlipped(false);
      await deleteFlashcard(cardToDeleteId, true);
      toast({ title: "🗑️ Kartochka bazadan o'chirildi" });
    }
  };

  const handleStartEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentCard) return;
    setEditFront(currentCard.front);
    setEditBack(currentCard.back);
    setIsEditingCard(true);
  };

  const handleSaveEdit = async () => {
    if (!currentCard || !editFront.trim() || !editBack.trim()) return;
    try {
      await updateFlashcard(currentCard.id, {
        front: editFront.trim(),
        back: editBack.trim(),
      });

      // Update local queue state
      setQueue((prev) =>
        prev.map((c, idx) =>
          idx === currentCardIndex ? { ...c, front: editFront.trim(), back: editBack.trim() } : c,
        ),
      );

      setIsEditingCard(false);
      toast({ title: "✅ Kartochka to'g'rilandi va saqlandi" });
    } catch (err) {
      console.error('Failed to edit flashcard:', err);
      toast({
        variant: 'destructive',
        title: '❌ Xatolik',
        description: 'Kartochkani tahrirlashda xatolik yuz berdi.',
      });
    }
  };

  const handleRate = useCallback(
    async (grade: Grade) => {
      if (!currentCard || isProcessing) return;

      // Trigger haptic feedback based on SRS rating
      if (grade === Rating.AGAIN) {
        haptics.notification('warning');
      } else if (grade === Rating.HARD) {
        haptics.impact('medium');
      } else if (grade === Rating.GOOD) {
        haptics.impact('light');
      } else if (grade === Rating.EASY) {
        haptics.notification('success');
      }

      setIsProcessing(true);

      try {
        if (!currentCard.id.startsWith('preset-')) {
          await reviewFlashcard(currentCard.id, grade, currentCard);
        }
        const xpGained =
          grade === Rating.EASY ? 15 : grade === Rating.GOOD ? 10 : grade === Rating.HARD ? 5 : 2;
        setTotalXpEarned((prev) => prev + xpGained);
        cardsReviewedCountRef.current += 1;
        xpEarnedRef.current += xpGained;

        // True Spaced Repetition (SuperMemo): If user struggled (AGAIN / HARD), re-queue at the end
        const shouldRequeue = grade === Rating.AGAIN || grade === Rating.HARD;
        if (shouldRequeue) {
          const reviewResult = calculateReview(
            grade,
            currentCard.interval || 0,
            currentCard.repetitions || 0,
            currentCard.easeFactor || 2.5,
          );
          const updatedCard = {
            ...currentCard,
            interval: reviewResult.interval,
            repetitions: reviewResult.repetitions,
            easeFactor: reviewResult.easeFactor,
            nextReviewDate: reviewResult.nextReviewDate,
          };
          setQueue((prev) => [...prev, updatedCard]);
          toast({
            title:
              grade === Rating.AGAIN ? '🔄 Qayta takrorlash (10 daq)' : '⚡ Qiyin karta (30 daq)',
            description:
              grade === Rating.AGAIN
                ? "Karta sessiya oxirida yana bir bor takrorlash uchun qo'shildi."
                : 'Yaxshiroq eslab qolish uchun sessiya oxirida yana bir bor chiqadi.',
          });
        }

        if (currentCardIndex < queue.length - 1 || shouldRequeue) {
          setIsFlipped(false);
          setCurrentCardIndex((prev) => prev + 1);
          setTypeResult(null);
          setTypedAnswer('');
        } else {
          haptics.notification('success');
          await completeLinkedPlanTask();
          await saveFlashcardSession();
          setIsFinished(true);
        }
      } catch (err) {
        console.error('Flashcard review error:', err);
      } finally {
        setIsProcessing(false);
      }
    },
    [
      currentCard,
      isProcessing,
      reviewFlashcard,
      currentCardIndex,
      queue.length,
      completeLinkedPlanTask,
      haptics,
    ],
  );

  const handleToggleFlip = useCallback(() => {
    haptics.selection();
    setIsFlipped((prev) => !prev);
  }, [haptics]);

  const {
    isDragging,
    swipeDirection,
    swipeProgress,
    cardStyle,
    handlers: swipeHandlers,
  } = useFlashcardSwipe({
    isFlipped,
    onFlip: handleToggleFlip,
    onSwipeLeft: () => handleRate(Rating.AGAIN),
    onSwipeRight: () => handleRate(Rating.GOOD),
    disabled: isEditingCard || isFinished || isProcessing,
    onHapticThreshold: () => haptics.selection(),
  });

  // Keyboard Shortcuts (Space to flip, 1-4 to rate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditingCard || isFinished || isProcessing) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleToggleFlip();
      } else if (isFlipped) {
        if (e.key === '1') handleRate(Rating.AGAIN);
        if (e.key === '2') handleRate(Rating.HARD);
        if (e.key === '3') handleRate(Rating.GOOD);
        if (e.key === '4') handleRate(Rating.EASY);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEditingCard, isFinished, isProcessing, isFlipped, handleRate, handleToggleFlip]);

  if (loading)
    return (
      <div className="flex justify-center p-20">
        <Loader2 className="animate-spin text-primary" />
      </div>
    );

  if (!loading && flashcards.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
          <Copy size={48} className="text-primary" />
        </div>
        <h2 className="mb-2 text-2xl font-black text-foreground">Fleshkartalar topilmadi</h2>
        <p className="mb-6 max-w-md text-sm text-muted-foreground">
          O'rganishni boshlash uchun avval lug'at to'plamlaridan karta qo'shing yoki yangi
          fleshkarta yarating.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={() => navigate('/vocabulary')}
            variant="outline"
            className="rounded-xl px-6 py-2.5 font-bold"
          >
            Lug'atga o'tish
          </Button>
          <Button
            onClick={() => navigate('/flashcards')}
            variant="outline"
            className="rounded-xl px-6 py-2.5 font-bold"
          >
            To'plamlarni ko'rish
          </Button>
          <Button onClick={() => navigate(-1)} className="rounded-xl px-6 py-2.5 font-bold">
            Rejaga qaytish
          </Button>
        </div>
      </div>
    );
  }

  if (isFinished || (queue.length === 0 && !loading && isQueueInitialized)) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 p-6 text-center animate-in fade-in">
        <div className="mb-2 rounded-full bg-emerald-500/10 p-4 text-emerald-500">
          <CheckCircle2 size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-foreground">Sessiya yakunlandi! 🎉</h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            Barcha {queue.length > 0 ? `${queue.length} ta ` : ''}kartochkalar SuperMemo SM-2
            algoritmi bo'yicha takrorlandi. Keyingi takrorlash sanasi avtomatik belgilandi.
          </p>
          {totalXpEarned > 0 && (
            <p className="pt-1 text-lg font-extrabold text-primary">
              +{totalXpEarned} XP to'pladingiz
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            onClick={() => handleBatchLimitChange(batchLimit)}
            className="rounded-xl bg-primary px-6 py-2.5 font-bold text-primary-foreground shadow-md"
          >
            🔄 Yana O'rganish ({batchLimit === 'all' ? 'Barchasi' : `${batchLimit} ta`})
          </Button>
          <Button
            onClick={() => navigate('/vocabulary')}
            variant="outline"
            className="rounded-xl px-6 py-2.5 font-bold"
          >
            Lug'atga o'tish
          </Button>
          <Button
            onClick={() => navigate('/flashcards')}
            variant="outline"
            className="rounded-xl px-6 py-2.5 font-bold"
          >
            To'plamlarga qaytish
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-4xl space-y-6 p-4 pb-[max(2rem,env(safe-area-inset-bottom,24px))] md:p-8">
      {isEditingCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold">Kartochkani tahrirlash</h3>
              <button
                onClick={() => setIsEditingCard(false)}
                className="rounded-full p-1 hover:bg-muted"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <input
                value={editFront}
                onChange={(e) => setEditFront(e.target.value)}
                className="w-full rounded-xl border border-border bg-muted p-3"
                placeholder="Old qismi"
              />
              <textarea
                value={editBack}
                onChange={(e) => setEditBack(e.target.value)}
                className="h-32 w-full rounded-xl border border-border bg-muted p-3"
                placeholder="Orqa qismi"
              />
              <Button onClick={handleSaveEdit} className="w-full">
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate(-1)}
            className="rounded-xl border border-border p-2.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
            title="Orqaga"
          >
            <ArrowLeft size={20} />
          </button>
          {/* Mode selector */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-muted p-1">
            <button
              onClick={() => setStudyMode('srs')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${studyMode === 'srs' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            >
              🎴 Flashcard SRS
            </button>
            <button
              onClick={() => setStudyMode('type')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${studyMode === 'type' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            >
              ✏️ Yozib Tekshirish
            </button>
          </div>

          {!lessonId && !matchedPresetDeck && (
            <button
              type="button"
              className="rounded-xl border border-border px-3 py-2 text-xs font-semibold"
              onClick={() => {
                setIncludeScheduled((value) => !value);
                setIsQueueInitialized(false);
                setCurrentCardIndex(0);
                setIsFlipped(false);
                setIsFinished(false);
              }}
            >
              {includeScheduled
                ? 'Muddati kelgan kartalarga qaytish'
                : 'Barcha kartalarni mashq qilish'}
            </button>
          )}
          <p className="text-xs text-muted-foreground">
            {lessonId
              ? 'Darsdagi kartalar'
              : includeScheduled
                ? 'Barcha kartalar'
                : 'Tanlangan kartalar'}
            {' · '}
            {allAvailableCards.length} ta.
            {!lessonId &&
              !matchedPresetDeck &&
              !includeScheduled &&
              ' Takrorlash muddati kelgan kartalar birinchi tanlanadi.'}
          </p>
          {/* Configurable Batch Size Selector */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-muted/70 p-1">
            <span className="hidden px-1.5 text-[10px] font-bold text-muted-foreground sm:inline">
              Ko‘pi bilan:
            </span>
            {(['10', '25', '50', 'all'] as const).map((option) => (
              <button
                key={option}
                onClick={() => handleBatchLimitChange(option)}
                className={`rounded-lg px-2 py-1 text-xs font-bold transition-all ${
                  batchLimit === option
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title={option === 'all' ? "To'plamdagi barcha kartalar" : `${option} ta karta`}
              >
                {option === 'all' ? 'Barchasi' : option}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Auto Audio Toggle */}
          <button
            onClick={toggleAutoAudio}
            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-all active:scale-95 ${
              autoAudio
                ? 'border-primary/40 bg-primary/10 text-primary shadow-xs'
                : 'border-border bg-card text-muted-foreground hover:text-foreground'
            }`}
            title="Karta o'zgarganda talaffuzni avtomatik eshittirish"
          >
            <Volume2 size={14} className={autoAudio ? 'text-primary' : ''} />
            <span className="hidden sm:inline">Auto Ovoz</span>
            <span className="text-[10px] opacity-75">{autoAudio ? 'ON' : 'OFF'}</span>
          </button>

          {/* Accent / Language Switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-muted/60 p-1">
            {isJapanese ? (
              <button
                onClick={() => setAccent('ja-JP')}
                className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/20 px-2.5 py-1 text-xs font-bold text-rose-400"
                title="Yapon tili talaffuzi (ja-JP)"
              >
                🇯🇵 JP (Yapon)
              </button>
            ) : (
              <>
                <button
                  onClick={() => setAccent('en-US')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${accent === 'en-US' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'}`}
                >
                  🇺🇸 US
                </button>
                <button
                  onClick={() => setAccent('en-GB')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${accent === 'en-GB' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'}`}
                >
                  🇬🇧 UK
                </button>
              </>
            )}
          </div>

          <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-black text-primary">
            {currentCardIndex + 1} / {queue.length}
          </span>
        </div>
      </div>

      {studyMode === 'type' ? (
        <div className="flex min-h-[380px] flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Yozma Javob Berish
            </span>
            <button
              onClick={handleSpeak}
              className="rounded-xl bg-primary/10 p-3 text-primary transition-all hover:bg-primary/20"
            >
              <Volume2 size={20} />
            </button>
          </div>
          <div className="my-6 space-y-4 text-center">
            <h3 className="text-3xl font-extrabold text-foreground">{currentCard?.front}</h3>
            <p className="text-xs text-muted-foreground">
              Ushbu so'z yoki iboraning o'zbekcha/inglizcha ma'nosini yozing:
            </p>
            <input
              type="text"
              value={typedAnswer}
              onChange={(e) => {
                setTypedAnswer(e.target.value);
                setTypeResult(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (typeResult === 'incorrect') {
                    setTypedAnswer('');
                    setTypeResult(null);
                    if (currentCardIndex < queue.length - 1) {
                      setCurrentCardIndex((i) => i + 1);
                    } else {
                      completeLinkedPlanTask();
                      saveFlashcardSession();
                      setIsFinished(true);
                    }
                  } else {
                    if (!typedAnswer.trim() || !currentCard) return;
                    const isCorrect = isFlashcardAnswerCorrect(typedAnswer, currentCard.back);
                    cardsReviewedCountRef.current += 1;
                    if (isCorrect) {
                      setTypeResult('correct');
                      const xpGained = 25;
                      setTotalXpEarned((x) => x + xpGained);
                      xpEarnedRef.current += xpGained;
                      setTimeout(() => {
                        setTypedAnswer('');
                        setTypeResult(null);
                        if (currentCardIndex < queue.length - 1) {
                          setCurrentCardIndex((i) => i + 1);
                        } else {
                          completeLinkedPlanTask();
                          saveFlashcardSession();
                          setIsFinished(true);
                        }
                      }, 1100);
                    } else {
                      setTypeResult('incorrect');
                    }
                  }
                }
              }}
              placeholder="Javobingizni shu yerga yozing va Enter bosing..."
              className={`mx-auto w-full max-w-md rounded-2xl border px-4 py-3 text-center text-base transition-all ${
                typeResult === 'correct'
                  ? 'border-emerald-500 bg-emerald-500/10 font-bold text-emerald-600'
                  : typeResult === 'incorrect'
                    ? 'border-rose-500 bg-rose-500/10 text-rose-600'
                    : 'border-border bg-background/50 text-foreground focus:ring-2 focus:ring-primary'
              }`}
              autoFocus
            />
            {typeResult === 'correct' && (
              <p className="animate-bounce text-sm font-bold text-emerald-500">
                ✨ Muvaffaqiyatli! +25 XP
              </p>
            )}
            {typeResult === 'incorrect' && (
              <div className="mx-auto max-w-md rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-left text-xs text-rose-500 animate-in fade-in">
                <span className="block font-bold">To'g'ri ma'nosi:</span>
                <span translate="no" className="whitespace-pre-line font-medium">
                  {currentCard?.back}
                </span>
              </div>
            )}
          </div>
          <Button
            onClick={() => {
              if (typeResult === 'incorrect') {
                setTypedAnswer('');
                setTypeResult(null);
                if (currentCardIndex < queue.length - 1) {
                  setCurrentCardIndex((i) => i + 1);
                } else {
                  completeLinkedPlanTask();
                  setIsFinished(true);
                }
              } else {
                if (!typedAnswer.trim() || !currentCard) return;
                const isCorrect = isFlashcardAnswerCorrect(typedAnswer, currentCard.back);
                if (isCorrect) {
                  setTypeResult('correct');
                  setTotalXpEarned((x) => x + 25);
                  setTimeout(() => {
                    setTypedAnswer('');
                    setTypeResult(null);
                    if (currentCardIndex < queue.length - 1) {
                      setCurrentCardIndex((i) => i + 1);
                    } else {
                      completeLinkedPlanTask();
                      setIsFinished(true);
                    }
                  }, 1100);
                } else {
                  setTypeResult('incorrect');
                }
              }
            }}
            className="w-full rounded-2xl py-3 font-bold"
          >
            {typeResult === 'incorrect' ? "Keyingi Kartaga o'tish →" : 'Tekshirish (Enter) →'}
          </Button>
        </div>
      ) : (
        /* Professional 3D Flip Card */
        <div
          data-testid="study-card"
          style={cardStyle}
          {...swipeHandlers}
          className="perspective-1000 relative h-72 cursor-pointer select-none sm:h-96"
        >
          {/* Visual Swipe Badges for Mobile */}
          {isDragging && swipeDirection === 'left' && (
            <div
              className="pointer-events-none absolute right-4 top-4 z-40 flex items-center gap-1.5 rounded-2xl border-2 border-rose-500 bg-rose-500/20 px-3.5 py-1.5 text-xs font-black text-rose-500 shadow-lg backdrop-blur-md"
              style={{ opacity: Math.max(0.35, swipeProgress) }}
            >
              <span>🔄</span>
              <span>Qayta (Again)</span>
            </div>
          )}
          {isDragging && swipeDirection === 'right' && (
            <div
              className="pointer-events-none absolute left-4 top-4 z-40 flex items-center gap-1.5 rounded-2xl border-2 border-primary bg-primary/20 px-3.5 py-1.5 text-xs font-black text-primary shadow-lg backdrop-blur-md"
              style={{ opacity: Math.max(0.35, swipeProgress) }}
            >
              <span>👍</span>
              <span>Yaxshi (Good)</span>
            </div>
          )}

          <div
            className={`transform-style-3d relative h-full w-full transition-all duration-700 ${isFlipped ? 'rotate-y-180' : ''}`}
          >
            {/* Front Side */}
            <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xl sm:rounded-3xl sm:p-8">
              <div className="flex items-center justify-between">
                {isAdmin ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleStartEdit}
                      title="Admin: Ushbu kartochkani tahrirlash"
                      className="flex items-center gap-1 rounded-xl bg-[#C9A961]/15 p-2 text-xs font-bold text-[#C9A961] shadow-xs transition-all hover:bg-[#C9A961]/25 active:scale-95"
                    >
                      <Edit3 size={14} /> Tahrirlash
                    </button>
                    <button
                      onClick={handleDeleteCard}
                      title="Admin: Ushbu kartochkani bazadan o'chirish"
                      className="flex items-center gap-1 rounded-xl bg-rose-500/10 p-2 text-xs font-bold text-rose-500 shadow-xs transition-all hover:bg-rose-500/20 active:scale-95"
                    >
                      <Trash2 size={14} /> O'chirish
                    </button>
                  </div>
                ) : (
                  <div />
                )}
                <button
                  onClick={handleSpeak}
                  title="Talaffuzni eshitish"
                  className="rounded-2xl bg-primary/10 p-2.5 text-primary shadow-xs transition-all hover:bg-primary/20 active:scale-95 sm:p-3"
                >
                  <Volume2 size={20} className="sm:h-6 sm:w-6" />
                </button>
              </div>
              <div className="my-auto space-y-2 text-center">
                {/* The word itself, big. Part of speech and phonetics sit under it, small. */}
                <p className="break-words text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
                  {frontWord}
                </p>
                {(frontPartOfSpeech || currentCard?.phonetic) && (
                  <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-medium text-muted-foreground sm:text-sm">
                    {frontPartOfSpeech && (
                      <span className="rounded-md bg-muted px-1.5 py-0.5">{frontPartOfSpeech}</span>
                    )}
                    {currentCard?.phonetic && (
                      <span lang="en" translate="no">
                        {currentCard.phonetic}
                      </span>
                    )}
                  </p>
                )}
              </div>
              <p className="text-center text-[11px] font-medium text-muted-foreground sm:text-xs">
                👆 Kartani bosing yoki suring — Javobni ko'rish (Space)
              </p>
            </div>

            {/* Back Side */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-primary/50 bg-gradient-to-br from-[#1A2028] via-[#222B36] to-[#1A2028] p-5 text-foreground shadow-2xl sm:rounded-3xl sm:p-8">
              <div className="flex justify-end">
                <button
                  onClick={handleSpeak}
                  className="rounded-2xl border border-border bg-card p-2.5 text-foreground transition-all hover:bg-muted active:scale-95 sm:p-3"
                >
                  <Volume2 size={20} className="sm:h-6 sm:w-6" />
                </button>
              </div>
              <div className="custom-scrollbar my-auto max-h-[180px] space-y-2 overflow-y-auto px-2 text-center sm:max-h-[220px] sm:space-y-3">
                {/* Uzbek meaning, big */}
                <div className="whitespace-pre-line break-words text-lg font-black leading-snug tracking-wide text-primary sm:text-xl md:text-2xl">
                  <span translate="no">{backText}</span>
                </div>
                {currentCard?.exampleSentence && (
                  <div
                    className="space-y-1 border-t border-border/60 pt-2 text-xs sm:pt-3 sm:text-sm"
                    translate="no"
                  >
                    {/* Example: smaller and muted, as asked */}
                    <p className="font-normal text-muted-foreground" lang="en">
                      {currentCard.exampleSentence}
                    </p>
                    {currentCard.exampleTranslation && (
                      <p className="text-muted-foreground/70" lang="uz">
                        {currentCard.exampleTranslation}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground sm:text-xs">
                <span className="font-extrabold text-primary sm:hidden">👈 Qayta | Yaxshi 👉</span>
                <span className="hidden sm:inline">SuperMemo SM-2 bo'yicha baholang</span>
                <span>(1-4 tugmalari)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {studyMode === 'srs' && (
        <div>
          {!isFlipped ? (
            <Button
              className="w-full rounded-2xl bg-primary py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
              onClick={() => setIsFlipped(true)}
            >
              Javobni ko'rish
            </Button>
          ) : (
            (() => {
              const labels = getPreviewIntervalLabels(
                currentCard?.interval || 0,
                currentCard?.repetitions || 0,
                currentCard?.easeFactor || 2.5,
                false,
              );

              return (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    {
                      l: 'Qayta (❌)',
                      v: Rating.AGAIN,
                      sub: `${labels[Rating.AGAIN]} (1)`,
                      c: 'bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20',
                    },
                    {
                      l: 'Qiyin (😐)',
                      v: Rating.HARD,
                      sub: `${labels[Rating.HARD]} (2)`,
                      c: 'bg-[#C9A961]/15 text-[#C9A961] border-[#C9A961]/30 hover:bg-[#C9A961]/25',
                    },
                    {
                      l: 'Yaxshi (🙂)',
                      v: Rating.GOOD,
                      sub: `${labels[Rating.GOOD]} (3)`,
                      c: 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20',
                    },
                    {
                      l: 'Oson (😄)',
                      v: Rating.EASY,
                      sub: `${labels[Rating.EASY]} (4)`,
                      c: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20',
                    },
                  ].map((b) => (
                    <button
                      key={b.v}
                      disabled={isProcessing}
                      onClick={() => handleRate(b.v)}
                      className={`${b.c} rounded-2xl border p-2.5 text-center text-xs font-extrabold shadow-xs transition-all active:scale-95 sm:p-3.5 sm:text-sm`}
                    >
                      <div>{b.l}</div>
                      <span className="mt-0.5 block text-[11px] font-medium opacity-80">
                        {b.sub}
                      </span>
                    </button>
                  ))}
                </div>
              );
            })()
          )}
        </div>
      )}
    </div>
  );
};

export default StudyModePage;
