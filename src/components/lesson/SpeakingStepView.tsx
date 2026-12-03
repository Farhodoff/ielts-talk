import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { SpeakingContent } from '../../types/lesson';
import { LessonSpeakingService, type SpeakingAttempt } from '../../services/LessonSpeakingService';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

interface Props {
  content: SpeakingContent;
  lessonId: string;
  userId: string;
  level: string;
}

export function SpeakingStepView({ content, lessonId, userId, level }: Props) {
  const questions = [
    ...content.questions,
    {
      id: lessonId + '-ielts',
      prompt: content.ieltsQuestion,
      translation: 'IELTS Part 1 uchun tayyorlov savoli',
      sampleAnswer: content.ieltsSample,
      sampleTranslation: content.ieltsSampleTranslation,
    },
  ];
  const [questionIndex, setQuestionIndex] = useState(0);
  const question = questions[questionIndex];
  const [answer, setAnswer] = useState('');
  const [inputMode, setInputMode] = useState<SpeakingAttempt['inputMode']>('text');
  const [attempts, setAttempts] = useState(() =>
    LessonSpeakingService.getAttempts(userId, lessonId),
  );
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  const [showSample, setShowSample] = useState(false);
  const alive = useRef(true);
  const pending = useRef(false);
  const live = useRef(false);
  const processing = useRef(false);
  const {
    isSupported,
    isListening,
    currentTranscript,
    transcriptBufferRef,
    recognitionRef,
    startListening,
    setCurrentTranscript,
    error: speechError,
  } = useSpeechRecognition({
    language: 'en',
    isLiveSessionRef: live,
    isProcessingRef: processing,
    isSpeaking: false,
    isThinking: busy,
    isMuted: false,
    onValidSpeech: (text) => {
      live.current = false;
      setAnswer(text.slice(0, 2000));
      setInputMode('speech_transcript');
      recognitionRef.current?.stop();
    },
    onResumeListening: () => {},
  });

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      live.current = false;
    };
  }, []);

  const history = attempts.filter((item) => item.questionId === question.id);
  const latest = history[history.length - 1];

  function stopListening() {
    live.current = false;
    const text = (transcriptBufferRef.current || currentTranscript).trim();
    recognitionRef.current?.stop();
    if (text) {
      setAnswer(text.slice(0, 2000));
      setInputMode('speech_transcript');
    }
  }

  async function submit() {
    if (!answer.trim() || pending.current || isListening) return;
    pending.current = true;
    processing.current = true;
    setBusy(true);
    setFailure('');
    try {
      await LessonSpeakingService.submit({
        userId,
        lessonId,
        level,
        questionId: question.id,
        question: question.prompt,
        objective: content.objective,
        answer,
        inputMode,
      });
      if (alive.current) setAttempts(LessonSpeakingService.getAttempts(userId, lessonId));
    } catch (err) {
      if (alive.current)
        setFailure(err instanceof Error ? err.message : 'Tahlil olinmadi. Qayta urinib ko‘ring.');
    } finally {
      pending.current = false;
      processing.current = false;
      if (alive.current) setBusy(false);
    }
  }

  return (
    <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h2 className="text-xl font-bold">{content.objective}</h2>
      <p className="text-sm text-muted-foreground">{content.phrases.join(' · ')}</p>
      <div className="flex flex-wrap gap-2">
        {questions.map((item, index) => (
          <button
            type="button"
            key={item.id}
            disabled={busy || isListening}
            aria-pressed={questionIndex === index}
            className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-50 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            onClick={() => {
              setQuestionIndex(index);
              setAnswer('');
              setFailure('');
              setShowSample(false);
              setCurrentTranscript('');
              transcriptBufferRef.current = '';
            }}
          >
            {index === questions.length - 1 ? 'IELTS savoli' : index + 1 + '-savol'}
          </button>
        ))}
      </div>
      <p className="font-semibold" lang="en" translate="no">
        {question.prompt}
      </p>
      <p className="text-sm text-muted-foreground">{question.translation}</p>
      <button
        type="button"
        className="text-sm text-primary underline"
        onClick={() => setShowSample((value) => !value)}
      >
        {showSample ? 'Namunani yashirish' : 'Namuna yordamida mashq qilish'}
      </button>
      {showSample && (
        <div className="space-y-2 rounded-xl bg-secondary p-3" translate="no">
          <p lang="en">{question.sampleAnswer}</p>
          <p lang="uz">{question.sampleTranslation}</p>
          <p className="text-sm">Endi o‘zingiz haqingizda javob bering.</p>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Mikrofon brauzerning ovozni matnga aylantirish xizmatidan foydalanadi. “Javobni tahlil
        qilish” bosilganda javob matni AI xizmatiga yuboriladi.
      </p>
      {isSupported ? (
        <button
          type="button"
          disabled={busy}
          className="rounded-xl border border-border px-4 py-2"
          onClick={() => {
            if (isListening) stopListening();
            else {
              live.current = true;
              setCurrentTranscript('');
              transcriptBufferRef.current = '';
              startListening();
            }
          }}
        >
          {isListening ? 'Gapirishni tugatish' : 'Mikrofon bilan javob berish'}
        </button>
      ) : (
        <p className="text-sm">
          Bu brauzerda ovozni matnga aylantirish mavjud emas. Javobni yozishingiz mumkin.
        </p>
      )}
      {speechError && (
        <p role="status" className="text-sm text-destructive">
          {speechError} Javobni yozishingiz ham mumkin.
        </p>
      )}
      {isListening && (
        <p aria-live="polite" className="text-sm">
          {currentTranscript || 'Tinglanmoqda…'}
        </p>
      )}
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Inglizcha javobingiz</span>
        <textarea
          className="min-h-28 w-full rounded-xl border border-border bg-background p-3"
          value={answer}
          maxLength={2000}
          disabled={busy || isListening}
          lang="en"
          onChange={(event) => {
            setAnswer(event.target.value);
            setInputMode('text');
          }}
        />
      </label>
      <button
        type="button"
        disabled={busy || isListening || !answer.trim()}
        className="rounded-xl bg-primary px-4 py-2 font-bold text-primary-foreground disabled:opacity-50"
        onClick={() => {
          void submit();
        }}
      >
        {busy
          ? 'Tahlil qilinmoqda…'
          : latest
            ? 'Qayta javobni tahlil qilish'
            : 'Javobni tahlil qilish'}
      </button>
      {failure && (
        <p role="alert" className="text-sm text-destructive">
          {failure}
        </p>
      )}
      {latest && (
        <div className="space-y-3 rounded-xl border border-border p-3" aria-live="polite">
          <p className="text-sm text-muted-foreground">
            {history.length} ta urinish shu qurilmada saqlangan ·{' '}
            {latest.inputMode === 'text' ? 'Yozma javob' : 'Ovozdan olingan matn'}
          </p>
          <p className="text-sm" lang="en" translate="no">
            {latest.answer}
          </p>
          <p>{latest.feedback}</p>
          {latest.corrections.map((correction, index) => (
            <div key={index} className="space-y-1 text-sm">
              <p lang="en" translate="no">
                {correction.original} → {correction.corrected}
              </p>
              <p>{correction.explanation}</p>
            </div>
          ))}
          <p className="font-semibold">{latest.retryPrompt}</p>
          <p className="text-xs text-muted-foreground">Tahlil javob matniga asoslangan.</p>
        </div>
      )}
      <Link className="block text-sm text-primary underline" to="/speaking-coach?lang=en">
        Speaking Coach’da erkin suhbat
      </Link>
    </section>
  );
}
