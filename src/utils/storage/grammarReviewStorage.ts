import { safeLocalStorage } from './safeLocalStorage';
import type { GrammarReviewEntry } from '../../services/AdaptivePlanService';

/**
 * Persists the 1/3/7-day grammar review ladder per user.
 *
 * T7 built the schedule maths; this is where a real wrong answer actually starts
 * one, and where the daily plan reads it back from.
 */

const GRAMMAR_REVIEW_KEY_PREFIX = 'ielts_talk_grammar_review_';

/** How many past mistakes we keep. Older ladders are past day 7 and useless. */
export const GRAMMAR_REVIEW_MAX_ENTRIES = 100;

export const getGrammarReviewKey = (userId?: string | null): string =>
  `${GRAMMAR_REVIEW_KEY_PREFIX}${userId || 'guest'}`;

export const GrammarReviewStorage = {
  load(userId?: string | null): GrammarReviewEntry[] {
    const stored = safeLocalStorage.getJSON<GrammarReviewEntry[]>(getGrammarReviewKey(userId), []);
    if (!Array.isArray(stored)) return [];
    return stored.filter(
      (entry) =>
        entry &&
        typeof entry.topicId === 'string' &&
        typeof entry.failedOn === 'string' &&
        Array.isArray(entry.reviewDates),
    );
  },

  save(entries: GrammarReviewEntry[], userId?: string | null): boolean {
    const trimmed = entries.slice(-GRAMMAR_REVIEW_MAX_ENTRIES);
    if (trimmed.length === 0) {
      safeLocalStorage.removeItem(getGrammarReviewKey(userId));
      return true;
    }
    return safeLocalStorage.setJSON(getGrammarReviewKey(userId), trimmed);
  },

  /**
   * Records a mistake. Re-answering the same topic wrong restarts the ladder from
   * the new date rather than stacking a second ladder on top of the old one.
   */
  recordMistake(
    topicId: string,
    userId: string | null | undefined,
    failedOn: string | Date,
    build: (topicId: string, failedOn: string | Date) => GrammarReviewEntry,
  ): GrammarReviewEntry[] {
    const entry = build(topicId, failedOn);
    const existing = this.load(userId).filter((e) => e.topicId !== topicId);
    const updated = [...existing, entry].slice(-GRAMMAR_REVIEW_MAX_ENTRIES);
    this.save(updated, userId);
    return updated;
  },

  clear(userId?: string | null): void {
    safeLocalStorage.removeItem(getGrammarReviewKey(userId));
  },
};

export default GrammarReviewStorage;
