/**
 * "Yangi so'zlar" panel storage.
 *
 * The panel under the chat shows the words the tutor has taught. Two rules from the goal
 * drive this module:
 *
 * - A word must not appear twice. Deduplication is by the normalised word, so "Apple",
 *   "apple " and "APPLE" are one entry.
 * - The panel must survive a page refresh, so it lives in localStorage per user and per
 *   language, exactly like the conversation history does.
 *
 * It also keeps the grammar notes, capped at one per reply by the prompt, so the panel
 * can show the point the tutor is on without re-reading the whole conversation.
 */
import { safeLocalStorage } from './safeLocalStorage';
import type {
  CoachVocabularyItem,
  CoachGrammarNote,
} from '../../components/speaking/speakingTypes';

/** The panel is a study aid, not an archive: keep the most recent words. */
export const VOCAB_PANEL_MAX_ITEMS = 60;

const VOCAB_PANEL_KEY_PREFIX = 'ielts_talk_vocab_panel_';

export interface VocabPanelEntry extends CoachVocabularyItem {
  /** Where the word came from, for the "added on" line. */
  addedAt: string;
  /** The lesson id or conversation marker that produced it. */
  source?: string;
}

export interface VocabPanelState {
  words: VocabPanelEntry[];
  grammarNotes: CoachGrammarNote[];
}

/** Stable storage key: one bucket per user per language. */
export const getVocabPanelKey = (userId?: string | null, language: 'en' | 'ja' = 'en'): string =>
  `${VOCAB_PANEL_KEY_PREFIX}${userId || 'guest'}_${language}`;

/** Words compare case-insensitively and ignore surrounding space. */
export const normalizeVocabWord = (word: string): string =>
  String(word ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');

/**
 * Merges new items into the existing list, dropping anything already present.
 * Returns the merged list and how many items were actually new.
 */
export const mergeVocabEntries = (
  existing: VocabPanelEntry[],
  incoming: CoachVocabularyItem[],
  addedAt: string,
  source?: string,
): { words: VocabPanelEntry[]; added: number } => {
  const seen = new Set(existing.map((entry) => normalizeVocabWord(entry.word)));
  const fresh: VocabPanelEntry[] = [];

  for (const item of incoming ?? []) {
    const word = String(item?.word ?? '').trim();
    if (!word) continue;
    const key = normalizeVocabWord(word);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    fresh.push({
      word,
      reading: item.reading ?? '',
      meaning: String(item.meaning ?? '').trim(),
      example: String(item.example ?? '').trim(),
      partOfSpeech: item.partOfSpeech,
      level: item.level,
      addedAt,
      source,
    });
  }

  // Newest first, capped.
  const words = [...fresh.reverse(), ...existing].slice(0, VOCAB_PANEL_MAX_ITEMS);
  return { words, added: fresh.length };
};

/** Keeps only the newest note per grammar point name. */
export const mergeGrammarNotes = (
  existing: CoachGrammarNote[],
  incoming: CoachGrammarNote | null | undefined,
): CoachGrammarNote[] => {
  if (!incoming) return existing;
  const name = String(incoming.name ?? '').trim();
  const explanation = String(incoming.explanation ?? '').trim();
  const example = String(incoming.example ?? '').trim();
  if (!name && !explanation && !example) return existing;

  const key = normalizeVocabWord(name || explanation);
  const rest = existing.filter((note) => normalizeVocabWord(note.name || note.explanation) !== key);
  return [{ name, explanation, example }, ...rest].slice(0, 20);
};

const sanitizeState = (raw: unknown): VocabPanelState => {
  const empty: VocabPanelState = { words: [], grammarNotes: [] };
  if (!raw || typeof raw !== 'object') return empty;
  const value = raw as Partial<VocabPanelState>;

  const words = Array.isArray(value.words)
    ? value.words
        .filter(
          (entry): entry is VocabPanelEntry => Boolean(entry) && typeof entry.word === 'string',
        )
        .map((entry) => ({
          word: String(entry.word).trim(),
          reading: String(entry.reading ?? ''),
          meaning: String(entry.meaning ?? ''),
          example: String(entry.example ?? ''),
          partOfSpeech: entry.partOfSpeech,
          level: entry.level,
          addedAt: String(entry.addedAt ?? ''),
          source: entry.source,
        }))
        .filter((entry) => entry.word.length > 0)
        .slice(0, VOCAB_PANEL_MAX_ITEMS)
    : [];

  const grammarNotes = Array.isArray(value.grammarNotes)
    ? value.grammarNotes
        .filter((note): note is CoachGrammarNote => Boolean(note) && typeof note === 'object')
        .map((note) => ({
          name: String(note.name ?? '').trim(),
          explanation: String(note.explanation ?? '').trim(),
          example: String(note.example ?? '').trim(),
        }))
        .slice(0, 20)
    : [];

  return { words, grammarNotes };
};

export const VocabPanelStorage = {
  /** Restores the panel. Returns empty state when nothing is stored or the payload is bad. */
  load(userId?: string | null, language: 'en' | 'ja' = 'en'): VocabPanelState {
    const stored = safeLocalStorage.getJSON<unknown>(getVocabPanelKey(userId, language), null);
    return sanitizeState(stored);
  },

  save(state: VocabPanelState, userId?: string | null, language: 'en' | 'ja' = 'en'): boolean {
    const clean = sanitizeState(state);
    if (clean.words.length === 0 && clean.grammarNotes.length === 0) {
      safeLocalStorage.removeItem(getVocabPanelKey(userId, language));
      return true;
    }
    return safeLocalStorage.setJSON(getVocabPanelKey(userId, language), clean);
  },

  clear(userId?: string | null, language: 'en' | 'ja' = 'en'): void {
    safeLocalStorage.removeItem(getVocabPanelKey(userId, language));
  },
};

export default VocabPanelStorage;
