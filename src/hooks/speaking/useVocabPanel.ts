/**
 * State for the "Yangi so'zlar" panel.
 *
 * The panel is fed from two places: the structured coach reply (vocabulary + grammar
 * note) and the beginner extras (Uzbek help + ready sentence). This hook keeps one
 * deduplicated list per user and language, persists it, and restores it on reload.
 *
 * The storage wiring is deliberately careful. State is seeded from storage in the
 * `useState` initialiser, and the save effect only writes when the data in state
 * actually belongs to the current storage key. A naive "load in one effect, save in
 * another" pair loses the panel: the save effect runs in the same commit as the load,
 * before the loaded value has reached state, so it writes an empty panel and deletes
 * the bucket. That is exactly the refresh bug this module has to avoid.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CoachChatMessage, CoachGrammarNote } from '../../components/speaking/speakingTypes';
import {
  VocabPanelStorage,
  mergeVocabEntries,
  mergeGrammarNotes,
  type VocabPanelEntry,
} from '../../utils/storage/vocabPanelStorage';

interface UseVocabPanelOptions {
  userId?: string | null;
  language: 'en' | 'ja';
}

const storageKeyFor = (userId: string | null | undefined, language: 'en' | 'ja'): string =>
  `${userId || 'guest'}_${language}`;

export const useVocabPanel = ({ userId, language }: UseVocabPanelOptions) => {
  const initialKey = storageKeyFor(userId, language);
  const initial = VocabPanelStorage.load(userId, language);

  const [words, setWords] = useState<VocabPanelEntry[]>(initial.words);
  const [grammarNotes, setGrammarNotes] = useState<CoachGrammarNote[]>(initial.grammarNotes);
  const [uzbekHelp, setUzbekHelp] = useState('');
  const [suggestedReply, setSuggestedReply] = useState('');
  const [collapsed, setCollapsed] = useState(false);

  // Which storage bucket the data currently in state came from. The save effect refuses
  // to write when this does not match the active key, so a user or language switch can
  // never copy one learner's words into another learner's bucket.
  const loadedKeyRef = useRef(initialKey);

  useEffect(() => {
    const nextKey = storageKeyFor(userId, language);
    if (nextKey === loadedKeyRef.current) return;
    const stored = VocabPanelStorage.load(userId, language);
    loadedKeyRef.current = nextKey;
    setWords(stored.words);
    setGrammarNotes(stored.grammarNotes);
    setUzbekHelp('');
    setSuggestedReply('');
  }, [userId, language]);

  // Persist on every change. Storage is best-effort: a full quota must not break the chat.
  useEffect(() => {
    if (loadedKeyRef.current !== storageKeyFor(userId, language)) return;
    VocabPanelStorage.save({ words, grammarNotes }, userId, language);
  }, [words, grammarNotes, userId, language]);

  /**
   * Adds the vocabulary and grammar note from one assistant message. Duplicates are
   * dropped by `mergeVocabEntries`, so a word the tutor repeats never shows twice.
   */
  const ingestMessage = useCallback((message: CoachChatMessage) => {
    if (!message || message.role !== 'assistant') return;

    const incoming = Array.isArray(message.vocabulary) ? message.vocabulary : [];
    if (incoming.length > 0) {
      setWords((prev) => mergeVocabEntries(prev, incoming, new Date().toISOString()).words);
    }

    if (message.grammarNote) {
      setGrammarNotes((prev) => mergeGrammarNotes(prev, message.grammarNote));
    }

    if (typeof message.uzbekHelp === 'string' && message.uzbekHelp.trim()) {
      setUzbekHelp(message.uzbekHelp.trim());
    }
    if (typeof message.suggestedReply === 'string' && message.suggestedReply.trim()) {
      setSuggestedReply(message.suggestedReply.trim());
    }
  }, []);

  /** Rebuilds the panel from a restored conversation, e.g. after a refresh. */
  const ingestHistory = useCallback((history: CoachChatMessage[]) => {
    if (!Array.isArray(history) || history.length === 0) return;

    let nextWords: VocabPanelEntry[] = [];
    let nextNotes: CoachGrammarNote[] = [];
    let lastHelp = '';
    let lastSuggestion = '';

    for (const message of history) {
      if (!message || message.role !== 'assistant') continue;
      const incoming = Array.isArray(message.vocabulary) ? message.vocabulary : [];
      if (incoming.length > 0) {
        nextWords = mergeVocabEntries(nextWords, incoming, new Date().toISOString()).words;
      }
      if (message.grammarNote) {
        nextNotes = mergeGrammarNotes(nextNotes, message.grammarNote);
      }
      if (typeof message.uzbekHelp === 'string' && message.uzbekHelp.trim()) {
        lastHelp = message.uzbekHelp.trim();
      }
      if (typeof message.suggestedReply === 'string' && message.suggestedReply.trim()) {
        lastSuggestion = message.suggestedReply.trim();
      }
    }

    setWords((prev) => mergeVocabEntries(prev, nextWords, new Date().toISOString()).words);
    setGrammarNotes((prev) => nextNotes.reduce((acc, note) => mergeGrammarNotes(acc, note), prev));
    if (lastHelp) setUzbekHelp(lastHelp);
    if (lastSuggestion) setSuggestedReply(lastSuggestion);
  }, []);

  const clear = useCallback(() => {
    setWords([]);
    setGrammarNotes([]);
    setUzbekHelp('');
    setSuggestedReply('');
    VocabPanelStorage.clear(userId, language);
  }, [userId, language]);

  const toggleCollapsed = useCallback(() => setCollapsed((prev) => !prev), []);

  const isEmpty = useMemo(
    () => words.length === 0 && grammarNotes.length === 0 && !uzbekHelp && !suggestedReply,
    [words.length, grammarNotes.length, uzbekHelp, suggestedReply],
  );

  return {
    words,
    grammarNotes,
    uzbekHelp,
    suggestedReply,
    collapsed,
    isEmpty,
    ingestMessage,
    ingestHistory,
    clear,
    toggleCollapsed,
  };
};

export default useVocabPanel;
