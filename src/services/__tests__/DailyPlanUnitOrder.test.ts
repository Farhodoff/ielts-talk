import { describe, it, expect } from 'vitest';
import {
  getMurphyOrderedTopics,
  getVisibleMurphyUnit,
  pickGrammarTopicForPlan,
  pickNextMurphyTopic,
  buildGrammarReviewSchedule,
} from '../AdaptivePlanService';
import { IELTS_GRAMMAR_DATABASE } from '../../data/ielts/ielts_grammar_data';
import { AdaptivePlanService } from '../AdaptivePlanService';
import { UserLearningState } from '../../types/learningOrchestrator';

const createState = (overrides?: Partial<UserLearningState>): UserLearningState => ({
  userId: 'unit_order_user',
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

const titleUnit = (title: string): number | null => {
  const match = /^Unit\s+(\d+)\s*:/.exec(title);
  return match ? Number(match[1]) : null;
};

describe('N2 — the daily plan follows the repaired unit order', () => {
  it('reads the unit from the visible title, not from the id', () => {
    const bookTopic = IELTS_GRAMMAR_DATABASE.find((t) => t.id === 'murphy_u03_present_continuous')!;
    expect(getVisibleMurphyUnit(bookTopic)).toBe(3);

    // An advanced topic reuses a murphy_uNN id but is not that book unit.
    const advanced = IELTS_GRAMMAR_DATABASE.find(
      (t) => t.id === 'murphy_u38_first_second_conditionals',
    )!;
    expect(getVisibleMurphyUnit(advanced)).toBeNull();
  });

  it('orders A1 topics by the unit number printed on screen', () => {
    const ordered = getMurphyOrderedTopics('A1');
    expect(ordered.length).toBeGreaterThan(30);

    const units = ordered.map((t) => titleUnit(t.title) as number);
    expect(units).toEqual([...units].sort((a, b) => a - b));
    expect(units[0]).toBe(1);
  });

  it('puts the repaired units in book order, not in the old title order', () => {
    const ordered = getMurphyOrderedTopics('A1');
    const ids = ordered.map((t) => t.id);

    // Before N1 the titles ran 1..35 while the ids were the real units, so unit 3 sat
    // after unit 2 in the title but the id order put 36 and 38 there. The plan must now
    // start 1, 2, 3, 4, 5 — the book's own sequence.
    expect(ids.slice(0, 5)).toEqual([
      'murphy_u01_am_is_are',
      'murphy_u02_am_is_are_questions',
      'murphy_u03_present_continuous',
      'murphy_u04_present_continuous_questions',
      'murphy_u05_present_simple',
    ]);
  });

  it('never returns a topic that is not a book unit', () => {
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) {
      for (const topic of getMurphyOrderedTopics(level)) {
        expect(getVisibleMurphyUnit(topic), `${level}: ${topic.id}`).not.toBeNull();
      }
    }
  });

  it('gives the plan a real book unit for A1 and reports it in metadata', () => {
    const plan = AdaptivePlanService.generateDailyBlockPlan(createState());
    const grammar = plan.items.find((item) => item.id === 'block-grammar')!;

    const unit = grammar.metadata?.murphyUnit as number | null;
    expect(typeof unit).toBe('number');
    expect(unit).toBe(1);
    expect(grammar.reason).toMatch(/Murphy unit 1\b/);

    const topic = IELTS_GRAMMAR_DATABASE.find((t) => t.id === grammar.metadata?.grammarTopicId)!;
    expect(titleUnit(topic.title)).toBe(unit);
  });

  it('advances through the book one unit at a time', () => {
    const ordered = getMurphyOrderedTopics('A1');
    const seen: number[] = [];

    for (let i = 0; i < 6; i += 1) {
      const picked = pickNextMurphyTopic(
        'A1',
        ordered.slice(0, i).map((t) => t.id),
      );
      expect(picked).not.toBeNull();
      seen.push(getVisibleMurphyUnit(picked!) as number);
    }

    expect(seen).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('does not call a non-book topic "Murphy unit N" when the tier has no book units', () => {
    // B1 has no topic with a visible book unit, so the block falls back to a B1 topic
    // and must say so instead of inventing a unit number.
    expect(getMurphyOrderedTopics('B1')).toHaveLength(0);

    const picked = pickGrammarTopicForPlan('B1', []);
    expect(picked.topic).not.toBeNull();
    expect(picked.murphyUnit).toBeNull();
    expect(String(picked.topic!.level).split('-')).toContain('B1');
  });

  it('keeps a due review ahead of the next new unit, with its own unit number', () => {
    const reviewTopic = IELTS_GRAMMAR_DATABASE.find((t) => t.id === 'murphy_u05_present_simple')!;
    const entry = buildGrammarReviewSchedule(reviewTopic.id, '2026-11-30');

    const plan = AdaptivePlanService.generateDailyBlockPlan(createState(), {
      today: '2026-12-01',
      dueGrammarReviews: [entry],
    });
    const grammar = plan.items.find((item) => item.id === 'block-grammar')!;

    expect(grammar.metadata?.grammarTopicId).toBe(reviewTopic.id);
    expect(grammar.metadata?.isReview).toBe(true);
    expect(grammar.metadata?.murphyUnit).toBe(5);
  });
});
