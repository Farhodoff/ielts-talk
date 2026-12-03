import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  GrammarReviewStorage,
  getGrammarReviewKey,
  GRAMMAR_REVIEW_MAX_ENTRIES,
} from '../grammarReviewStorage';
import {
  buildGrammarReviewSchedule,
  getDueGrammarReviews,
} from '../../../services/AdaptivePlanService';

const store = new Map<string, string>();

vi.mock('../safeLocalStorage', () => ({
  safeLocalStorage: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
      return true;
    },
    removeItem: (key: string) => {
      store.delete(key);
      return true;
    },
    getJSON: (key: string, fallback: unknown) => {
      const raw = store.get(key);
      if (raw === undefined) return fallback;
      try {
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    setJSON: (key: string, value: unknown) => {
      store.set(key, JSON.stringify(value));
      return true;
    },
  },
}));

describe('T7 — the 1/3/7-day review ladder is persisted per user', () => {
  beforeEach(() => {
    store.clear();
  });

  it('keys the ladder per user and falls back to guest', () => {
    expect(getGrammarReviewKey('user-1')).toBe('ielts_talk_grammar_review_user-1');
    expect(getGrammarReviewKey(null)).toBe('ielts_talk_grammar_review_guest');
    expect(getGrammarReviewKey(undefined)).toBe('ielts_talk_grammar_review_guest');
  });

  it('starts empty for a user with no mistakes', () => {
    expect(GrammarReviewStorage.load('user-1')).toEqual([]);
  });

  it('records a mistake with the 1/3/7-day dates', () => {
    const updated = GrammarReviewStorage.recordMistake(
      'murphy_u05_past_simple',
      'user-1',
      '2026-12-03',
      buildGrammarReviewSchedule,
    );

    expect(updated).toHaveLength(1);
    expect(updated[0].topicId).toBe('murphy_u05_past_simple');
    expect(updated[0].failedOn).toBe('2026-12-03');
    expect(updated[0].reviewDates).toEqual(['2026-12-04', '2026-12-06', '2026-12-10']);
  });

  it('survives a reload', () => {
    GrammarReviewStorage.recordMistake(
      'murphy_u05_past_simple',
      'user-1',
      '2026-12-03',
      buildGrammarReviewSchedule,
    );

    const reloaded = GrammarReviewStorage.load('user-1');
    expect(reloaded).toHaveLength(1);
    expect(reloaded[0].reviewDates).toEqual(['2026-12-04', '2026-12-06', '2026-12-10']);
  });

  it('keeps users apart', () => {
    GrammarReviewStorage.recordMistake(
      'murphy_u05_past_simple',
      'user-1',
      '2026-12-03',
      buildGrammarReviewSchedule,
    );

    expect(GrammarReviewStorage.load('user-2')).toEqual([]);
  });

  it('restarts the ladder instead of stacking a second one on the same topic', () => {
    GrammarReviewStorage.recordMistake(
      'murphy_u05_past_simple',
      'user-1',
      '2026-12-03',
      buildGrammarReviewSchedule,
    );
    const updated = GrammarReviewStorage.recordMistake(
      'murphy_u05_past_simple',
      'user-1',
      '2026-12-05',
      buildGrammarReviewSchedule,
    );

    expect(updated).toHaveLength(1);
    expect(updated[0].failedOn).toBe('2026-12-05');
    expect(updated[0].reviewDates).toEqual(['2026-12-06', '2026-12-08', '2026-12-12']);
  });

  it('keeps different topics side by side', () => {
    GrammarReviewStorage.recordMistake('a', 'user-1', '2026-12-03', buildGrammarReviewSchedule);
    const updated = GrammarReviewStorage.recordMistake(
      'b',
      'user-1',
      '2026-12-03',
      buildGrammarReviewSchedule,
    );

    expect(updated.map((e) => e.topicId)).toEqual(['a', 'b']);
  });

  it('caps how many ladders it keeps', () => {
    for (let i = 0; i < GRAMMAR_REVIEW_MAX_ENTRIES + 10; i++) {
      GrammarReviewStorage.recordMistake(
        `topic-${i}`,
        'user-1',
        '2026-12-03',
        buildGrammarReviewSchedule,
      );
    }

    const stored = GrammarReviewStorage.load('user-1');
    expect(stored).toHaveLength(GRAMMAR_REVIEW_MAX_ENTRIES);
    expect(stored[stored.length - 1].topicId).toBe(`topic-${GRAMMAR_REVIEW_MAX_ENTRIES + 9}`);
  });

  it('ignores a stored value that is not a list of entries', () => {
    store.set(getGrammarReviewKey('user-1'), JSON.stringify({ nope: true }));
    expect(GrammarReviewStorage.load('user-1')).toEqual([]);
  });

  it('drops malformed entries but keeps the good ones', () => {
    store.set(
      getGrammarReviewKey('user-1'),
      JSON.stringify([
        { topicId: 'good', failedOn: '2026-12-03', reviewDates: ['2026-12-04'] },
        { topicId: 'no-dates', failedOn: '2026-12-03' },
        null,
      ]),
    );

    const loaded = GrammarReviewStorage.load('user-1');
    expect(loaded).toHaveLength(1);
    expect(loaded[0].topicId).toBe('good');
  });

  it('feeds the daily plan: the stored mistake is due on day 1 and not on day 2', () => {
    GrammarReviewStorage.recordMistake(
      'murphy_u05_past_simple',
      'user-1',
      '2026-12-03',
      buildGrammarReviewSchedule,
    );
    const stored = GrammarReviewStorage.load('user-1');

    expect(getDueGrammarReviews(stored, '2026-12-03')).toHaveLength(0);
    expect(getDueGrammarReviews(stored, '2026-12-04')).toHaveLength(1);
    expect(getDueGrammarReviews(stored, '2026-12-05')).toHaveLength(0);
    expect(getDueGrammarReviews(stored, '2026-12-06')).toHaveLength(1);
    expect(getDueGrammarReviews(stored, '2026-12-10')).toHaveLength(1);
    expect(getDueGrammarReviews(stored, '2026-12-11')).toHaveLength(0);
  });

  it('clears a user ladder without touching another user', () => {
    GrammarReviewStorage.recordMistake('a', 'user-1', '2026-12-03', buildGrammarReviewSchedule);
    GrammarReviewStorage.recordMistake('a', 'user-2', '2026-12-03', buildGrammarReviewSchedule);

    GrammarReviewStorage.clear('user-1');

    expect(GrammarReviewStorage.load('user-1')).toEqual([]);
    expect(GrammarReviewStorage.load('user-2')).toHaveLength(1);
  });
});
