/**
 * State for the "Yangi so'zlar" panel.
 *
 * The panel is fed from two places: the structured coach reply (vocabulary + grammar
 * note) and the beginner extras (Uzbek help + ready sentence). This hook keeps one
 * deduplicated list per user and language, persists it, and restores it on reload.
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

export const useVocabPanel = ({ userId, language }: UseVocabPanelOptions) => {
  const [words, setWords] = useState<VocabPanelEntry[]>([]);
  const [grammarNotes, setGrammarNotes] = useState<CoachGrammarNote[]>([]);
  const [uzbekHelp, setUzbekHelp] = useState('');
  const [suggestedReply, setSuggestedReply] = useState('');
  const [collapsed, setCollapsed] = useState(false);

  // The storage key changes when the user or language changes; reload from that bucket.
  const keyRef = useRef(`${userId || 'guest'}_${language}`);

  useEffect(() => {
    const nextKey = `${userId || 'guest'}_${language}`;
    keyRef.current = nextKey;
    const stored = VocabPanelStorage.load(userId, language);
    setWords(stored.words);
    setGrammarNotes(stored.grammarNotes);
    setUzbekHelp('');
    setSuggestedReply('');
  }, [userId, language]);

  // Persist on every change. Storage is best-effort: a full quota must not break the chat.
  useEffect(() => {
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

    setWords((prev) => {
      // Stored panel wins on ordering; history only fills gaps.
      const merged = mergeVocabEntries(prev, nextWords, new Date().toISOString()).words;
      return merged;
    });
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
