import { describe, it, expect } from 'vitest';
import {
  AdaptivePlanService,
  DAILY_BLOCK_MINUTES,
  DAILY_BLOCK_TOTAL_MINUTES,
  getMurphyOrderedTopics,
  getMurphyUnitNumber,
  pickNextMurphyTopic,
} from '../AdaptivePlanService';
import { UserLearningState } from '../../types/learningOrchestrator';

const createState = (overrides?: Partial<UserLearningState>): UserLearningState => ({
  userId: 'block_user',
  primaryLanguage: 'en',
  enabledLanguages: ['en'],
  currentLevel: 'A1',
  targetLevel: 'B2',
  targetGoal: 'IELTS 6.5',
  availableStudyMinutes: 60,
  currentPosition: {
    courseId: 'ielts-a1',
    unitId: 'en-a1-u1',
    unitTitle: 'Unit 1: To Be',
    lessonId: 'en-a1-u1-l1',
    lessonTitle: 'Greetings & Introductions',
    stepIndex: 0,
    totalSteps: 3,
    status: 'not_started',
    percentage: 0,
  },
  completedLessonsCount: 0,
  unfinishedLessons: [],
  reviewSummary: {
    totalCards: 40,
    dueCount: 12,
    overdueCount: 0,
    newCount: 5,
    learnedCount: 35,
    averageRetentionScore: 0.8,
  },
  signalsSummary: {
    totalSignalsCount: 0,
    recentMistakesCount: 0,
    newVocabCount: 0,
    completedLessonsCount: 0,
    recentMistakeTopics: [],
  },
  recentActivity: {
    lastStudyAt: null,
    recentLessonIds: [],
    lastCompletedLessonId: null,
  },
  ...overrides,
});

describe('T6 — 60-minute daily block composition', () => {
  it('is exactly 60 minutes in total', () => {
    expect(DAILY_BLOCK_TOTAL_MINUTES).toBe(60);
  });

  it('splits into 10 / 20 / 15 / 10 / 5', () => {
    expect(DAILY_BLOCK_MINUTES.review).toBe(10);
    expect(DAILY_BLOCK_MINUTES.grammar).toBe(20);
    expect(DAILY_BLOCK_MINUTES.practice).toBe(15);
    expect(DAILY_BLOCK_MINUTES.vocabListening).toBe(10);
    expect(DAILY_BLOCK_MINUTES.aiConversation).toBe(5);
  });

  it('produces five items that add up to 60 minutes', () => {
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState());

    expect(plan.items).toHaveLength(5);
    expect(plan.allocatedMinutes).toBe(60);
    expect(plan.totalMinutes).toBe(60);

    const sum = plan.items.reduce((acc, item) => acc + item.estimatedMinutes, 0);
    expect(sum).toBe(60);
  });

  it('gives each block its required duration and order', () => {
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState());
    const [review, grammar, practice, vocabListening, ai] = plan.items;

    expect(review.type).toBe('srs_review');
    expect(review.estimatedMinutes).toBe(10);

    expect(grammar.skill).toBe('grammar');
    expect(grammar.estimatedMinutes).toBe(20);

    expect(practice.estimatedMinutes).toBe(15);

    expect(vocabListening.type).toBe('listening');
    expect(vocabListening.estimatedMinutes).toBe(10);

    expect(ai.type).toBe('speaking');
    expect(ai.estimatedMinutes).toBe(5);
  });

  it('assigns exactly one grammar topic, taken from the Murphy database', () => {
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState());
    const grammar = plan.items[1];

    expect(grammar.metadata?.grammarTopicId).toBeTruthy();
    expect(String(grammar.metadata?.grammarTopicId)).toMatch(/^murphy_u\d+_/);
    expect(grammar.route).toContain('/ielts?tab=grammar&topic=');
    expect(typeof grammar.metadata?.murphyUnit).toBe('number');
  });

  it('still returns a complete 60-minute plan when the AI layer is unavailable', () => {
    // Nothing here touches a network or AI provider: the block is deterministic.
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState());

    expect(plan.items).toHaveLength(5);
    expect(plan.allocatedMinutes).toBe(60);
    expect(plan.items.every((item) => item.route.length > 0)).toBe(true);
    expect(plan.items.every((item) => item.title.length > 0)).toBe(true);
  });

  it('produces the same plan twice for the same state (deterministic)', () => {
    const state = createState();
    const a = AdaptivePlanService.generateDailyBlockPlan(state);
    const b = AdaptivePlanService.generateDailyBlockPlan(state);

    expect(a.items.map((i) => i.id)).toEqual(b.items.map((i) => i.id));
    expect(a.items.map((i) => i.estimatedMinutes)).toEqual(b.items.map((i) => i.estimatedMinutes));
    expect(a.items[1].metadata?.grammarTopicId).toBe(b.items[1].metadata?.grammarTopicId);
  });
});

describe('T6 — Murphy unit ordering', () => {
  it('parses the unit number out of a topic id', () => {
    expect(getMurphyUnitNumber('murphy_u01_am_is_are')).toBe(1);
    expect(getMurphyUnitNumber('murphy_u20_present_perfect_vs_past_simple')).toBe(20);
    expect(getMurphyUnitNumber('not_a_murphy_topic')).toBeNull();
  });

  it('orders topics by ascending Murphy unit number', () => {
    const ordered = getMurphyOrderedTopics('A1');
    expect(ordered.length).toBeGreaterThan(1);

    const units = ordered.map((t) => getMurphyUnitNumber(t.id) as number);
    const sorted = [...units].sort((a, b) => a - b);
    expect(units).toEqual(sorted);
  });

  it('only includes topics for the requested CEFR level', () => {
    const ordered = getMurphyOrderedTopics('A1');
    expect(ordered.every((t) => String(t.level).split('-').includes('A1'))).toBe(true);
  });

  it('picks the first not-yet-completed unit', () => {
    const ordered = getMurphyOrderedTopics('A1');
    const first = ordered[0];
    const second = ordered[1];

    const picked = pickNextMurphyTopic('A1', [first.id]);
    expect(picked?.id).toBe(second.id);
  });

  it('falls back to the first unit when everything is completed', () => {
    const ordered = getMurphyOrderedTopics('A1');
    const allIds = ordered.map((t) => t.id);
    const picked = pickNextMurphyTopic('A1', allIds);
    expect(picked?.id).toBe(ordered[0].id);
  });

  it('advances the grammar block as units get completed', () => {
    const ordered = getMurphyOrderedTopics('A1');
    const planDay1 = AdaptivePlanService.generateDailyBlockPlan(createState());
    const day1Topic = planDay1.items[1].metadata?.grammarTopicId as string;

    const planDay2 = AdaptivePlanService.generateDailyBlockPlan(createState(), {
      completedGrammarTopicIds: [day1Topic],
    });
    const day2Topic = planDay2.items[1].metadata?.grammarTopicId as string;

    expect(day2Topic).not.toBe(day1Topic);
    expect(ordered.map((t) => t.id)).toContain(day2Topic);
  });
});

describe('T6 — practice block source', () => {
  it('uses the weakest skill when a mastery profile exists', () => {
    const state = createState({
      masteryProfile: {
        userId: 'block_user',
        language: 'en',
        skills: {},
        topWeaknesses: [
          {
            skill: 'speaking',
            score: 40,
            severity: 'high',
            reason: 'Low speaking score',
            recommendedRoute: '/speaking-coach?lang=en',
          },
        ],
      } as unknown as UserLearningState['masteryProfile'],
    });

    const plan = AdaptivePlanService.generateDailyBlockPlan(state);
    const practice = plan.items[2];

    expect(practice.type).toBe('weakness_practice');
    expect(practice.skill).toBe('speaking');
    expect(practice.estimatedMinutes).toBe(15);
  });

  it('falls back to the curriculum lesson when no weakness is known', () => {
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState());
    const practice = plan.items[2];

    expect(practice.type).toBe('lesson');
    expect(practice.estimatedMinutes).toBe(15);
    expect(practice.route.length).toBeGreaterThan(0);
  });
});
