import { safeLocalStorage } from './safeLocalStorage';

/**
 * TASKS.md T8 — the speaking coach conversation must survive a page refresh.
 *
 * Stored per user (and per language) in localStorage, capped at the last 50
 * messages. Nothing here talks to Supabase: a refresh must restore instantly and
 * must never fail because the network is down.
 */

export const COACH_HISTORY_MAX_MESSAGES = 50;

const COACH_HISTORY_KEY_PREFIX = 'ielts_talk_coach_history_';

export interface PersistedCoachMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  romaji?: string;
  translation?: string;
  ttsText?: string;
  correction?: unknown;
  vocabulary?: unknown;
  uzbekHelp?: string;
  suggestedReply?: string;
  grammarNote?: unknown;
}

/** Stable storage key: one bucket per user per language. */
export const getCoachHistoryKey = (userId?: string | null, language: 'en' | 'ja' = 'en'): string =>
  `${COACH_HISTORY_KEY_PREFIX}${userId || 'guest'}_${language}`;

/**
 * Keeps only the last `max` messages, dropping anything malformed.
 */
export const trimCoachHistory = <T extends PersistedCoachMessage>(
  messages: T[],
  max: number = COACH_HISTORY_MAX_MESSAGES,
): T[] => {
  if (!Array.isArray(messages)) return [];
  const valid = messages.filter(
    (message) =>
      message &&
      (message.role === 'user' || message.role === 'assistant') &&
      typeof message.content === 'string',
  );
  return valid.slice(-max);
};

export const CoachHistoryStorage = {
  /**
   * Restores the conversation for this user + language. Returns [] when there is
   * nothing stored, when the payload is corrupt, or when storage is unavailable.
   */
  load(userId?: string | null, language: 'en' | 'ja' = 'en'): PersistedCoachMessage[] {
    const key = getCoachHistoryKey(userId, language);
    const stored = safeLocalStorage.getJSON<PersistedCoachMessage[]>(key, []);
    return trimCoachHistory(stored);
  },

  /**
   * Saves the conversation, keeping only the last 50 messages.
   */
  save(
    messages: PersistedCoachMessage[],
    userId?: string | null,
    language: 'en' | 'ja' = 'en',
  ): boolean {
    const key = getCoachHistoryKey(userId, language);
    const trimmed = trimCoachHistory(messages);
    if (trimmed.length === 0) {
      safeLocalStorage.removeItem(key);
      return true;
    }
    return safeLocalStorage.setJSON(key, trimmed);
  },

  clear(userId?: string | null, language: 'en' | 'ja' = 'en'): void {
    safeLocalStorage.removeItem(getCoachHistoryKey(userId, language));
  },
};

export default CoachHistoryStorage;
