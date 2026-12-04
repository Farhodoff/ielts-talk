import { UserLearningState } from '../types/learningOrchestrator';
import { DailyStudyPlan, DailyPlanItem } from '../types/dailyPlan';
import { CurriculumLessonResolver } from './CurriculumLessonResolver';
import { IELTS_GRAMMAR_DATABASE, IeltsGrammarTopic } from '../data/ielts/ielts_grammar_data';
import { mapIeltsBandToCefr } from '../utils/curriculum/ieltsLevelCalibrator';
import { addCalendarDays } from '../utils/srs';

/**
 * The fixed 60-minute daily study block (TASKS.md T6).
 * 10 review + 20 grammar + 15 practice + 10 vocab/listening + 5 AI talk = 60.
 */
export const DAILY_BLOCK_MINUTES = {
  review: 10,
  grammar: 20,
  practice: 15,
  vocabListening: 10,
  aiConversation: 5,
} as const;

export const DAILY_BLOCK_TOTAL_MINUTES =
  DAILY_BLOCK_MINUTES.review +
  DAILY_BLOCK_MINUTES.grammar +
  DAILY_BLOCK_MINUTES.practice +
  DAILY_BLOCK_MINUTES.vocabListening +
  DAILY_BLOCK_MINUTES.aiConversation;

/** Murphy unit number parsed out of a grammar topic id (`murphy_u05_...` -> 5). */
export const getMurphyUnitNumber = (topicId: string): number | null => {
  const match = /^murphy_u(\d+)_/.exec(topicId);
  if (!match) return null;
  const unit = Number(match[1]);
  return Number.isFinite(unit) ? unit : null;
};

/**
 * The Murphy unit a topic actually teaches, read from its visible title (`Unit 5: ...`).
 * A topic whose title carries no unit number is not a book unit, whatever its id says
 * (`murphy_u38_first_second_conditionals` is an advanced topic, not Murphy unit 38).
 */
export const getVisibleMurphyUnit = (topic: IeltsGrammarTopic): number | null => {
  const match = /^Unit\s+(\d+)\s*:/.exec(topic.title);
  if (!match) return null;
  const unit = Number(match[1]);
  return Number.isFinite(unit) ? unit : null;
};

/**
 * Grammar topics ordered by the Murphy unit number the learner sees on screen,
 * restricted to the learner's CEFR tier (TASKS_NEXT.md N2).
 *
 * Ordering by the visible number — not by a number parsed out of the id — is what keeps
 * the daily plan in the same order as the book. Topics that are not book units have no
 * visible unit and are dropped, so the plan never labels one of them "Murphy unit N".
 */
export const getMurphyOrderedTopics = (
  level: string,
  database: IeltsGrammarTopic[] = IELTS_GRAMMAR_DATABASE,
): IeltsGrammarTopic[] => {
  const cefr = mapIeltsBandToCefr(level);
  return database
    .filter((topic) => {
      if (getVisibleMurphyUnit(topic) === null) return false;
      const topicLevels = String(topic.level).split('-');
      return topicLevels.includes(cefr);
    })
    .sort((a, b) => {
      const unitA = getVisibleMurphyUnit(a) ?? Number.MAX_SAFE_INTEGER;
      const unitB = getVisibleMurphyUnit(b) ?? Number.MAX_SAFE_INTEGER;
      return unitA - unitB;
    });
};

/**
 * Picks the next Murphy unit for today: the first ordered topic the learner has not
 * completed yet, else the first one (so the plan never comes back empty).
 */
export const pickNextMurphyTopic = (
  level: string,
  completedTopicIds: string[] = [],
  database: IeltsGrammarTopic[] = IELTS_GRAMMAR_DATABASE,
): IeltsGrammarTopic | null => {
  const ordered = getMurphyOrderedTopics(level, database);
  if (ordered.length === 0) return null;
  const done = new Set(completedTopicIds);
  return ordered.find((topic) => !done.has(topic.id)) || ordered[0];
};

/**
 * The grammar topic for today's 20-minute block. A due review wins; otherwise the next
 * unfinished book unit. When the learner's tier has no book unit left, fall back to a
 * topic from that tier so the block is never empty — flagged as not a book unit.
 */
export const pickGrammarTopicForPlan = (
  level: string,
  completedTopicIds: string[] = [],
  database: IeltsGrammarTopic[] = IELTS_GRAMMAR_DATABASE,
): { topic: IeltsGrammarTopic | null; murphyUnit: number | null } => {
  const next = pickNextMurphyTopic(level, completedTopicIds, database);
  if (next) return { topic: next, murphyUnit: getVisibleMurphyUnit(next) };

  const cefr = mapIeltsBandToCefr(level);
  const fallback = database.find((topic) => String(topic.level).split('-').includes(cefr)) ?? null;
  return { topic: fallback, murphyUnit: null };
};

/**
 * TASKS.md T7 — a grammar topic answered wrong comes back on day 1, 3 and 7.
 * The ladder is fixed on purpose: it is a review schedule, not SM-2.
 */
export const GRAMMAR_REVIEW_OFFSETS_DAYS = [1, 3, 7] as const;

export interface GrammarReviewEntry {
  topicId: string;
  /** Calendar date (YYYY-MM-DD) the mistake was recorded. */
  failedOn: string;
  /** Calendar dates (YYYY-MM-DD) this topic must reappear in the daily plan. */
  reviewDates: string[];
}

/** Today as a plain calendar date, so comparisons never drift with the clock. */
export const toCalendarDate = (date: string | Date = new Date()): string => {
  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(date)) {
    return date.substring(0, 10);
  }
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) throw new RangeError('Invalid time value');
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Builds the 1/3/7-day review ladder for a grammar topic the learner got wrong.
 */
export const buildGrammarReviewSchedule = (
  topicId: string,
  failedOn: string | Date = new Date(),
): GrammarReviewEntry => {
  const failedDate = toCalendarDate(failedOn);
  return {
    topicId,
    failedOn: failedDate,
    reviewDates: GRAMMAR_REVIEW_OFFSETS_DAYS.map(
      (offset) => addCalendarDays(failedDate, offset).dueDate,
    ),
  };
};

/**
 * Which grammar topics are due for review on `today`.
 * A topic is due when today matches one of its 1/3/7-day review dates.
 */
export const getDueGrammarReviews = (
  entries: GrammarReviewEntry[],
  today: string | Date = new Date(),
): GrammarReviewEntry[] => {
  const todayDate = toCalendarDate(today);
  return entries.filter((entry) => entry.reviewDates.includes(todayDate));
};

export const AdaptivePlanService = {
  /**
   * Generate an adaptive, time-constrained daily study plan based on user state.
   */
  generateDailyPlan(state: UserLearningState, customMinutes?: number): DailyStudyPlan {
    const totalMinutes = customMinutes || state.availableStudyMinutes || 30;
    const isJa = state.primaryLanguage === 'ja';
    const isBeginner =
      state.currentLevel === 'A1' ||
      state.currentLevel === 'A2' ||
      state.currentLevel === 'N5' ||
      state.currentLevel === 'N4';

    const pool: DailyPlanItem[] = [];

    // 1. Candidate: Critical or Due SRS Reviews
    const { dueCount, overdueCount } = state.reviewSummary;
    if (overdueCount > 0 || dueCount > 0) {
      let srsTime = Math.min(15, Math.max(5, Math.round(dueCount * 0.5)));
      if (totalMinutes === 15) srsTime = 5;
      else if (totalMinutes >= 60) srsTime = Math.min(20, Math.max(8, Math.round(dueCount * 0.6)));

      const srsPriority = overdueCount >= 10 ? 98 : overdueCount > 0 ? 92 : 78;

      pool.push({
        id: `srs-${Date.now()}`,
        type: 'srs_review',
        title: isJa
          ? `${dueCount || 10} ta fleshkartani takrorlash`
          : `Review ${dueCount || 10} Flashcards`,
        reason:
          overdueCount > 0
            ? isJa
              ? `${overdueCount} ta so'zning muddati o'tib ketgan.`
              : `${overdueCount} cards are overdue for review.`
            : isJa
              ? `Interval takrorlash bo'yicha bugungi mashg'ulot.`
              : `Scheduled spaced repetition review session.`,
        estimatedMinutes: srsTime,
        priority: srsPriority,
        route: '/study-mode',
        isCompleted: false,
        metadata: { dueCount, overdueCount },
      });
    }

    // 2. Candidate: Unfinished Lesson (Resume)
    if (state.unfinishedLessons && state.unfinishedLessons.length > 0) {
      const unfinished = state.unfinishedLessons[0];
      const resolved = CurriculumLessonResolver.resolveLesson(
        unfinished.lessonId,
        state.primaryLanguage,
      );
      let lessonTime = totalMinutes <= 15 ? 10 : totalMinutes <= 30 ? 15 : 20;
      pool.push({
        id: `lesson-unfinished-${unfinished.lessonId}`,
        type: 'lesson',
        title: isJa
          ? `Darsni davom ettiring: ${unfinished.lessonTitle}`
          : `Resume: ${unfinished.lessonTitle}`,
        reason: isJa
          ? `Darsning ${unfinished.progressPercentage}% qismi bajarilgan.`
          : `Lesson is currently ${unfinished.progressPercentage}% complete.`,
        estimatedMinutes: lessonTime,
        priority: 95,
        route: resolved.route,
        lessonId: unfinished.lessonId,
        isCompleted: false,
        metadata: { stepIndex: unfinished.lastStepIndex },
      });
    } else if (
      state.currentPosition &&
      (!state.currentPosition.lessonId.includes('-') ||
        state.currentPosition.lessonId.startsWith(isJa ? 'ja-' : 'en-'))
    ) {
      // Candidate: Next Curriculum Lesson
      const resolved = CurriculumLessonResolver.resolveLesson(
        state.currentPosition.lessonId,
        state.primaryLanguage,
      );
      let lessonTime = totalMinutes <= 15 ? 10 : totalMinutes <= 30 ? 15 : 20;
      pool.push({
        id: `lesson-next-${state.currentPosition.lessonId}`,
        type: 'lesson',
        title: state.currentPosition.lessonTitle,
        reason: isJa ? `O'quv rejangizdagi navbatdagi dars.` : `Next scheduled curriculum lesson.`,
        estimatedMinutes: lessonTime,
        priority: 75,
        route: resolved.route,
        lessonId: state.currentPosition.lessonId,
        isCompleted: false,
        metadata: { courseId: state.currentPosition.courseId },
      });
    }

    // 3. Candidate: Top Weakness Remediation (from MasteryProfile)
    const topWeaknesses = state.masteryProfile?.topWeaknesses || [];
    if (topWeaknesses.length > 0) {
      const weakness = topWeaknesses[0];
      let weaknessTime = totalMinutes <= 15 ? 5 : totalMinutes <= 30 ? 7 : 12;
      const weaknessPriority = weakness.severity === 'high' ? 88 : 80;

      pool.push({
        id: `weakness-${weakness.skill}`,
        type: 'weakness_practice',
        title: isJa
          ? `${weakness.skill.toUpperCase()} mashg'uloti`
          : `${weakness.skill.toUpperCase()} Practice`,
        reason: weakness.reason,
        estimatedMinutes: weaknessTime,
        priority: weaknessPriority,
        route: weakness.recommendedRoute,
        skill: weakness.skill,
        isCompleted: false,
        metadata: { score: weakness.score, severity: weakness.severity },
      });
    }

    // 4. Candidate: Level / Exam Context Enrichment Practice
    if (!isBeginner) {
      // Advanced Enrichment (IELTS Speaking / Writing or JLPT Mock / Kanji)
      if (isJa) {
        pool.push({
          id: 'enrichment-speaking-ja',
          type: 'speaking',
          title: 'AI bilan jonli yaponcha muloqot',
          reason: 'Ravon gapirish va talaffuzni mustahkamlash mashqi.',
          estimatedMinutes: 10,
          priority: 60,
          route: '/speaking-coach?lang=ja',
          isCompleted: false,
        });
      } else {
        pool.push({
          id: 'enrichment-speaking-en',
          type: 'speaking',
          title: 'IELTS Speaking Examiner Session',
          reason: 'Real imtihon formatida ovozli muloqot simulyatsiyasi.',
          estimatedMinutes: 10,
          priority: 60,
          route: '/speaking-coach?lang=en',
          isCompleted: false,
        });
      }
    } else {
      // Beginner Safe Enrichment
      if (isJa) {
        pool.push({
          id: 'enrichment-kanji-ja',
          type: 'reading',
          title: "Boshlang'ich Kanji va lug'at mashqi",
          reason: "Asosiy belgilar va so'zlarni mustahkamlash.",
          estimatedMinutes: 7,
          priority: 55,
          route: '/jlpt',
          isCompleted: false,
        });
      } else {
        pool.push({
          id: 'enrichment-vocab-en',
          type: 'reading',
          title: "Lug'at boyligini oshirish mashqi",
          reason: "A1/A2 bosqichi uchun yangi so'zlar tahlili.",
          estimatedMinutes: 7,
          priority: 55,
          route: '/vocabulary',
          isCompleted: false,
        });
      }
    }

    // 5. Fallback if pool is empty
    if (pool.length === 0) {
      const fallbackRoute = isJa ? '/jlpt' : '/ielts';
      pool.push({
        id: 'fallback-action',
        type: 'lesson',
        title: isJa ? "Yapon tili mashg'ulotlari" : 'English Study Session',
        reason: isJa ? "Kunlik reja bo'yicha darslar." : 'Daily curriculum progression.',
        estimatedMinutes: totalMinutes,
        priority: 50,
        route: fallbackRoute,
        isCompleted: false,
      });
    }

    // Sort pool strictly by priority descending
    pool.sort((a, b) => b.priority - a.priority);

    // Fit candidates into totalMinutes budget
    const selectedItems: DailyPlanItem[] = [];
    let allocated = 0;

    for (const item of pool) {
      const remainingBudget = totalMinutes - allocated;
      if (remainingBudget < 5) {
        break; // No room for minimum 5 min block
      }

      let itemTime = Math.min(item.estimatedMinutes, remainingBudget);
      if (itemTime >= 5) {
        selectedItems.push({
          ...item,
          estimatedMinutes: itemTime,
        });
        allocated += itemTime;
      }
    }

    // Distribute any remaining difference to ensure sum(minutes) === totalMinutes
    const remainder = totalMinutes - allocated;
    if (remainder > 0 && selectedItems.length > 0) {
      selectedItems[0].estimatedMinutes += remainder;
      allocated += remainder;
    }

    // Determine plan summary & reasoning
    const primaryFocus =
      selectedItems.length > 0
        ? selectedItems[0].title
        : isJa
          ? "O'quv mashg'uloti"
          : 'Study Session';
    const reason = isJa
      ? `Bugungi reja ${state.currentLevel} darajasi va kunlik ${totalMinutes} daqiqalik maqsadingiz asosida optimallashtirildi.`
      : `Today's plan is tailored for your ${state.currentLevel} level and ${totalMinutes}-minute goal.`;

    return {
      userId: state.userId,
      language: state.primaryLanguage,
      totalMinutes,
      allocatedMinutes: allocated,
      generatedAt: new Date().toISOString(),
      items: selectedItems,
      summary: {
        primaryFocus,
        reason,
      },
    };
  },

  /**
   * TASKS.md T6 — the fixed 60-minute daily block.
   *
   * 10 review + 20 grammar (one Murphy unit) + 15 practice + 10 vocab & listening
   * + 5 AI conversation = 60 minutes. Built only from services that already exist
   * (LearningOrchestrator state, Murphy grammar database, CurriculumLessonResolver),
   * so it is fully deterministic and still produced when the AI layer is down.
   */
  generateDailyBlockPlan(
    state: UserLearningState,
    options?: {
      completedGrammarTopicIds?: string[];
      grammarDatabase?: IeltsGrammarTopic[];
      /** T7: grammar mistakes whose 1/3/7-day review has come due. */
      dueGrammarReviews?: GrammarReviewEntry[];
      /** The day the plan is generated for. Defaults to today. */
      today?: string | Date;
    },
  ): DailyStudyPlan {
    const isJa = state.primaryLanguage === 'ja';
    const level = state.currentLevel;
    const items: DailyPlanItem[] = [];

    // --- 1. Review: 10 minutes -------------------------------------------
    const { dueCount, overdueCount } = state.reviewSummary;
    items.push({
      id: 'block-review',
      type: 'srs_review',
      title: isJa
        ? `${Math.max(dueCount, 10)} ta fleshkartani takrorlash`
        : `Review ${Math.max(dueCount, 10)} flashcards`,
      reason:
        overdueCount > 0
          ? isJa
            ? `${overdueCount} ta kartaning takrorlash muddati o'tgan.`
            : `${overdueCount} cards are overdue for review.`
          : isJa
            ? "Interval takrorlash — o'tilgan so'zlarni mustahkamlash."
            : 'Spaced repetition to consolidate what you already learned.',
      estimatedMinutes: DAILY_BLOCK_MINUTES.review,
      priority: 100,
      route: '/study-mode',
      skill: 'vocabulary',
      isCompleted: false,
      metadata: { dueCount, overdueCount, block: 'review' },
    });

    // --- 2. Grammar: 20 minutes, exactly one Murphy unit ------------------
    // T7: a topic the learner got wrong returns on day 1, 3 and 7 and takes
    // precedence over the next new unit for that day.
    const database = options?.grammarDatabase || IELTS_GRAMMAR_DATABASE;
    const dueReviews = options?.dueGrammarReviews?.length
      ? getDueGrammarReviews(options.dueGrammarReviews, options.today ?? new Date())
      : [];
    const dueReviewTopic =
      dueReviews.length > 0
        ? database.find((topic) => topic.id === dueReviews[0].topicId) || null
        : null;

    const nextGrammar = pickGrammarTopicForPlan(
      level,
      options?.completedGrammarTopicIds || [],
      database,
    );
    const grammarTopic = dueReviewTopic || nextGrammar.topic;
    // A due review keeps its own unit; otherwise the unit is the one printed in the title.
    const grammarUnit = dueReviewTopic
      ? getVisibleMurphyUnit(dueReviewTopic)
      : nextGrammar.murphyUnit;
    items.push({
      id: 'block-grammar',
      type: 'lesson',
      title: grammarTopic
        ? grammarTopic.title
        : isJa
          ? 'Grammatika: navbatdagi Murphy unit'
          : 'Grammar: next Murphy unit',
      reason: dueReviewTopic
        ? isJa
          ? "Takrorlash: bu mavzuda xato qilgansiz — 1/3/7 kunlik jadval bo'yicha qaytdi."
          : 'Review: you got this topic wrong, so it is back on the 1/3/7-day schedule.'
        : grammarUnit !== null
          ? isJa
            ? `Murphy ${grammarUnit}-unit — ${level} darajangiz uchun navbatdagi mavzu.`
            : `Murphy unit ${grammarUnit} — the next topic for your ${level} level.`
          : isJa
            ? `${level} darajangiz uchun navbatdagi grammatika mavzusi (Murphy unit emas).`
            : `The next grammar topic for your ${level} level (not a Murphy unit).`,
      estimatedMinutes: DAILY_BLOCK_MINUTES.grammar,
      priority: 95,
      route: grammarTopic ? `/ielts?tab=grammar&topic=${grammarTopic.id}` : '/ielts?tab=grammar',
      skill: 'grammar',
      isCompleted: false,
      metadata: {
        block: 'grammar',
        grammarTopicId: grammarTopic?.id ?? null,
        murphyUnit: grammarUnit,
        quizCount: grammarTopic?.quizQuestions?.length ?? 0,
        isReview: Boolean(dueReviewTopic),
        reviewFailedOn: dueReviewTopic ? dueReviews[0].failedOn : null,
      },
    });

    // --- 3. Practice: 15 minutes -----------------------------------------
    const practiceItem = this.getPracticeItem(state);
    items.push({
      ...practiceItem,
      id: 'block-practice',
      estimatedMinutes: DAILY_BLOCK_MINUTES.practice,
      priority: 90,
      metadata: { ...(practiceItem.metadata || {}), block: 'practice' },
    });

    // --- 4. Vocabulary & listening: 10 minutes ---------------------------
    items.push({
      id: 'block-vocab-listening',
      type: 'listening',
      title: isJa ? "Lug'at va tinglash mashqi" : 'Vocabulary & listening drill',
      reason: isJa
        ? "Yangi so'zlar va quloq mashqi birgalikda."
        : 'New words plus an ear-training pass in one block.',
      estimatedMinutes: DAILY_BLOCK_MINUTES.vocabListening,
      priority: 80,
      route: isJa ? '/jlpt' : '/vocabulary?lang=en',
      skill: 'listening',
      isCompleted: false,
      metadata: { block: 'vocab_listening', deckId: 'deck_oxford_3000_a1' },
    });

    // --- 5. AI conversation: 5 minutes -----------------------------------
    items.push({
      id: 'block-ai-conversation',
      type: 'speaking',
      title: isJa ? 'AI bilan 5 daqiqa suhbat' : '5-minute AI conversation',
      reason: isJa ? "Bugungi mavzuni og'zaki qo'llash." : "Put today's material to work out loud.",
      estimatedMinutes: DAILY_BLOCK_MINUTES.aiConversation,
      priority: 70,
      route: isJa ? '/speaking-coach?lang=ja' : '/speaking-coach?lang=en',
      skill: 'speaking',
      isCompleted: false,
      metadata: { block: 'ai_conversation' },
    });

    const allocatedMinutes = items.reduce((sum, item) => sum + item.estimatedMinutes, 0);

    return {
      userId: state.userId,
      language: state.primaryLanguage,
      totalMinutes: DAILY_BLOCK_TOTAL_MINUTES,
      allocatedMinutes,
      generatedAt: new Date().toISOString(),
      items,
      summary: {
        primaryFocus: grammarTopic ? grammarTopic.title : items[1].title,
        reason: isJa
          ? `60 daqiqalik kunlik blok: 10 takrorlash, 20 grammatika, 15 mashq, 10 lug'at/tinglash, 5 AI suhbat.`
          : 'Fixed 60-minute block: 10 review, 20 grammar, 15 practice, 10 vocabulary/listening, 5 AI conversation.',
      },
    };
  },

  /**
   * Practice block source: the weakest skill when one is known, otherwise the
   * next curriculum lesson. Deterministic and AI-free on purpose.
   */
  getPracticeItem(state: UserLearningState): DailyPlanItem {
    const isJa = state.primaryLanguage === 'ja';
    const weakness = state.masteryProfile?.topWeaknesses?.[0];
    if (weakness) {
      return {
        id: `practice-weakness-${weakness.skill}`,
        type: 'weakness_practice',
        title: isJa
          ? `${weakness.skill.toUpperCase()} mashg'uloti`
          : `${weakness.skill.toUpperCase()} practice`,
        reason: weakness.reason,
        estimatedMinutes: DAILY_BLOCK_MINUTES.practice,
        priority: 90,
        route: weakness.recommendedRoute,
        skill: weakness.skill,
        isCompleted: false,
        metadata: { score: weakness.score, severity: weakness.severity },
      };
    }

    const lessonId =
      state.unfinishedLessons?.[0]?.lessonId ||
      state.currentPosition?.lessonId ||
      (isJa ? 'ja-n5-u1-l1' : 'en-a1-u1-l1');
    const resolved = CurriculumLessonResolver.resolveLesson(lessonId, state.primaryLanguage);

    return {
      id: `practice-lesson-${lessonId}`,
      type: 'lesson',
      title:
        state.unfinishedLessons?.[0]?.lessonTitle ||
        state.currentPosition?.lessonTitle ||
        (isJa ? 'Amaliy dars mashqi' : 'Practice lesson drill'),
      reason: isJa
        ? "O'quv rejasidagi navbatdagi amaliy mashg'ulot."
        : 'The next hands-on drill from your curriculum.',
      estimatedMinutes: DAILY_BLOCK_MINUTES.practice,
      priority: 90,
      route: resolved.route,
      lessonId,
      isCompleted: false,
      metadata: { source: 'curriculum' },
    };
  },
};
