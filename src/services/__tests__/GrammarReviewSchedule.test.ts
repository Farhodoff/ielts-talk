import { describe, it, expect } from 'vitest';
import {
  AdaptivePlanService,
  GRAMMAR_REVIEW_OFFSETS_DAYS,
  buildGrammarReviewSchedule,
  getDueGrammarReviews,
  toCalendarDate,
} from '../AdaptivePlanService';
import { UserLearningState } from '../../types/learningOrchestrator';

const createState = (overrides?: Partial<UserLearningState>): UserLearningState => ({
  userId: 'review_user',
  primaryLanguage: 'en',
  enabledLanguages: ['en'],
  currentLevel: 'A1',
  targetLevel: 'B2',
  targetGoal: 'IELTS 6.5',
  availableStudyMinutes: 60,
  currentPosition: {
    courseId: 'ielts-a1',
    unitId: 'en-a1-u1',
    unitTitle: 'Unit 1',
    lessonId: 'en-a1-u1-l1',
    lessonTitle: 'Greetings',
    stepIndex: 0,
    totalSteps: 3,
    status: 'not_started',
    percentage: 0,
  },
  completedLessonsCount: 0,
  unfinishedLessons: [],
  reviewSummary: {
    totalCards: 0,
    dueCount: 0,
    overdueCount: 0,
    newCount: 0,
    learnedCount: 0,
    averageRetentionScore: 0,
  },
  signalsSummary: {
    totalSignalsCount: 0,
    recentMistakesCount: 0,
    newVocabCount: 0,
    completedLessonsCount: 0,
    recentMistakeTopics: [],
  },
  recentActivity: { lastStudyAt: null, recentLessonIds: [], lastCompletedLessonId: null },
  ...overrides,
});

describe('T7 — grammar review ladder is 1, 3 and 7 days', () => {
  it('uses exactly the 1/3/7 day offsets', () => {
    expect([...GRAMMAR_REVIEW_OFFSETS_DAYS]).toEqual([1, 3, 7]);
  });

  it('schedules reviews on day +1, +3 and +7', () => {
    const entry = buildGrammarReviewSchedule('murphy_u05_present_simple', '2026-03-01');

    expect(entry.topicId).toBe('murphy_u05_present_simple');
    expect(entry.failedOn).toBe('2026-03-01');
    expect(entry.reviewDates).toEqual(['2026-03-02', '2026-03-04', '2026-03-08']);
  });

  it('crosses a month boundary correctly', () => {
    const entry = buildGrammarReviewSchedule('murphy_u01_am_is_are', '2026-03-29');
    expect(entry.reviewDates).toEqual(['2026-03-30', '2026-04-01', '2026-04-05']);
  });

  it('crosses a year boundary correctly', () => {
    const entry = buildGrammarReviewSchedule('murphy_u02_am_is_are_questions', '2026-12-30');
    expect(entry.reviewDates).toEqual(['2026-12-31', '2027-01-02', '2027-01-06']);
  });

  it('is not due on the day of the mistake, nor on day 2', () => {
    const entry = buildGrammarReviewSchedule('murphy_u05_present_simple', '2026-03-01');

    expect(getDueGrammarReviews([entry], '2026-03-01')).toHaveLength(0);
    expect(getDueGrammarReviews([entry], '2026-03-03')).toHaveLength(0);
  });

  it('is due on day 1, day 3 and day 7', () => {
    const entry = buildGrammarReviewSchedule('murphy_u05_present_simple', '2026-03-01');

    expect(getDueGrammarReviews([entry], '2026-03-02')).toHaveLength(1);
    expect(getDueGrammarReviews([entry], '2026-03-04')).toHaveLength(1);
    expect(getDueGrammarReviews([entry], '2026-03-08')).toHaveLength(1);
  });

  it('is no longer due after day 7', () => {
    const entry = buildGrammarReviewSchedule('murphy_u05_present_simple', '2026-03-01');
    expect(getDueGrammarReviews([entry], '2026-03-09')).toHaveLength(0);
  });

  it('returns only the topics due on that date', () => {
    const early = buildGrammarReviewSchedule('murphy_u01_am_is_are', '2026-03-01');
    const late = buildGrammarReviewSchedule('murphy_u05_present_simple', '2026-03-05');

    const dueOnDay2 = getDueGrammarReviews([early, late], '2026-03-02');
    expect(dueOnDay2.map((e) => e.topicId)).toEqual(['murphy_u01_am_is_are']);

    const dueOnDay6 = getDueGrammarReviews([early, late], '2026-03-06');
    expect(dueOnDay6.map((e) => e.topicId)).toEqual(['murphy_u05_present_simple']);
  });

  it('normalizes timestamps to a plain calendar date', () => {
    expect(toCalendarDate('2026-03-01T22:15:00.000Z')).toBe('2026-03-01');
    expect(toCalendarDate(new Date('2026-03-01T05:00:00.000Z'))).toBe('2026-03-01');
  });
});

describe('T7 — the due review comes back into the daily plan', () => {
  const failedTopicId = 'murphy_u05_present_simple';

  it('puts the failed topic back into the grammar block on day 1', () => {
    const entry = buildGrammarReviewSchedule(failedTopicId, '2026-03-01');

    const plan = AdaptivePlanService.generateDailyBlockPlan(createState(), {
      dueGrammarReviews: [entry],
      today: '2026-03-02',
      completedGrammarTopicIds: [failedTopicId],
    });

    const grammar = plan.items[1];
    expect(grammar.metadata?.grammarTopicId).toBe(failedTopicId);
    expect(grammar.metadata?.isReview).toBe(true);
    expect(grammar.metadata?.reviewFailedOn).toBe('2026-03-01');
    expect(grammar.estimatedMinutes).toBe(20);
  });

  it('brings it back again on day 3 and day 7', () => {
    const entry = buildGrammarReviewSchedule(failedTopicId, '2026-03-01');

    for (const day of ['2026-03-04', '2026-03-08']) {
      const plan = AdaptivePlanService.generateDailyBlockPlan(createState(), {
        dueGrammarReviews: [entry],
        today: day,
        completedGrammarTopicIds: [failedTopicId],
      });
      expect(plan.items[1].metadata?.grammarTopicId).toBe(failedTopicId);
      expect(plan.items[1].metadata?.isReview).toBe(true);
    }
  });

  it('does not resurface it on a non-review day', () => {
    const entry = buildGrammarReviewSchedule(failedTopicId, '2026-03-01');

    const plan = AdaptivePlanService.generateDailyBlockPlan(createState(), {
      dueGrammarReviews: [entry],
      today: '2026-03-03',
      completedGrammarTopicIds: [failedTopicId],
    });

    expect(plan.items[1].metadata?.grammarTopicId).not.toBe(failedTopicId);
    expect(plan.items[1].metadata?.isReview).toBe(false);
  });

  it('keeps the plan at 60 minutes while a review is scheduled', () => {
    const entry = buildGrammarReviewSchedule(failedTopicId, '2026-03-01');

    const plan = AdaptivePlanService.generateDailyBlockPlan(createState(), {
      dueGrammarReviews: [entry],
      today: '2026-03-02',
    });

    expect(plan.allocatedMinutes).toBe(60);
    expect(plan.items).toHaveLength(5);
  });

  it('falls back to the next new unit when nothing is due', () => {
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState(), {
      dueGrammarReviews: [],
      today: '2026-03-02',
    });

    expect(plan.items[1].metadata?.isReview).toBe(false);
    expect(String(plan.items[1].metadata?.grammarTopicId)).toMatch(/^murphy_u\d+_/);
  });
});
