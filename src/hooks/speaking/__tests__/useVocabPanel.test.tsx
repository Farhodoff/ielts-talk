import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useVocabPanel } from '../useVocabPanel';
import { VocabPanelStorage, getVocabPanelKey } from '../../../utils/storage/vocabPanelStorage';

// jsdom already provides a real localStorage. Stubbing `window` breaks React's
// renderer, so the hook tests use the environment's own storage.
const USER = 'user-1';

const hasKey = (key: string) => window.localStorage.getItem(key) !== null;

beforeEach(() => {
  window.localStorage.clear();
});

describe('useVocabPanel — a refresh must not wipe the panel', () => {
  it('restores a stored panel on mount and leaves it on disk', async () => {
    // Seed what a previous session left behind.
    VocabPanelStorage.save(
      {
        words: [
          {
            word: 'fine',
            reading: '',
            meaning: 'yaxshi',
            example: 'I am fine.',
            addedAt: '2026-12-04T10:00:00.000Z',
          },
        ],
        grammarNotes: [{ name: 'am / is / are', explanation: 'I bilan am.', example: 'I am Ali.' }],
      },
      USER,
      'en',
    );

    const { result } = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));

    await waitFor(() => expect(result.current.words).toHaveLength(1));
    expect(result.current.words[0].word).toBe('fine');
    expect(result.current.grammarNotes[0].name).toBe('am / is / are');

    // The regression: the save effect used to run before the load reached state and
    // deleted the bucket. The key must still be there after mount.
    expect(hasKey(getVocabPanelKey(USER, 'en'))).toBe(true);
    expect(VocabPanelStorage.load(USER, 'en').words).toHaveLength(1);
  });

  it('keeps the restored panel across a remount', async () => {
    VocabPanelStorage.save(
      {
        words: [
          {
            word: 'tired',
            reading: '',
            meaning: 'charchagan',
            example: '',
            addedAt: '2026-12-04T10:00:00.000Z',
          },
        ],
        grammarNotes: [],
      },
      USER,
      'en',
    );

    const first = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));
    await waitFor(() => expect(first.result.current.words).toHaveLength(1));
    first.unmount();

    // A page refresh is a fresh mount reading the same bucket.
    const second = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));
    await waitFor(() => expect(second.result.current.words).toHaveLength(1));
    expect(second.result.current.words[0].word).toBe('tired');
  });

  it('adds a word from a message and persists it', async () => {
    const { result } = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));
    await waitFor(() => expect(result.current.words).toHaveLength(0));

    act(() => {
      result.current.ingestMessage({
        role: 'assistant',
        content: 'Hello! What is your name?',
        vocabulary: [{ word: 'fine', meaning: 'yaxshi', example: 'I am fine.' }],
        grammarNote: { name: 'am / is / are', explanation: 'I bilan am.', example: 'I am Ali.' },
        uzbekHelp: 'Ismingizni ayting.',
        suggestedReply: 'My name is Ali.',
      });
    });

    await waitFor(() => expect(result.current.words).toHaveLength(1));
    expect(result.current.uzbekHelp).toBe('Ismingizni ayting.');
    expect(result.current.suggestedReply).toBe('My name is Ali.');

    const stored = VocabPanelStorage.load(USER, 'en');
    expect(stored.words).toHaveLength(1);
    expect(stored.words[0].word).toBe('fine');
  });

  it('never shows the same word twice', async () => {
    const { result } = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));
    await waitFor(() => expect(result.current.words).toHaveLength(0));

    act(() => {
      result.current.ingestMessage({
        role: 'assistant',
        content: 'One',
        vocabulary: [{ word: 'fine', meaning: 'yaxshi', example: '' }],
      });
    });
    act(() => {
      result.current.ingestMessage({
        role: 'assistant',
        content: 'Two',
        vocabulary: [{ word: 'FINE', meaning: 'yaxshi', example: '' }],
      });
    });

    await waitFor(() => expect(result.current.words).toHaveLength(1));
    expect(result.current.words[0].word).toBe('fine');
  });

  it('ignores a user message', async () => {
    const { result } = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));
    await waitFor(() => expect(result.current.words).toHaveLength(0));

    act(() => {
      result.current.ingestMessage({
        role: 'user',
        content: 'men boshlovchiman',
        vocabulary: [{ word: 'fine', meaning: 'yaxshi', example: '' }],
      });
    });

    expect(result.current.words).toHaveLength(0);
  });

  it('clears the panel and the bucket', async () => {
    const { result } = renderHook(() => useVocabPanel({ userId: USER, language: 'en' }));
    await waitFor(() => expect(result.current.words).toHaveLength(0));

    act(() => {
      result.current.ingestMessage({
        role: 'assistant',
        content: 'One',
        vocabulary: [{ word: 'fine', meaning: 'yaxshi', example: '' }],
      });
    });
    await waitFor(() => expect(result.current.words).toHaveLength(1));

    act(() => {
      result.current.clear();
    });

    await waitFor(() => expect(result.current.words).toHaveLength(0));
    expect(hasKey(getVocabPanelKey(USER, 'en'))).toBe(false);
  });

  it('keeps two users apart', async () => {
    const a = renderHook(() => useVocabPanel({ userId: 'user-a', language: 'en' }));
    await waitFor(() => expect(a.result.current.words).toHaveLength(0));
    act(() => {
      a.result.current.ingestMessage({
        role: 'assistant',
        content: 'One',
        vocabulary: [{ word: 'fine', meaning: 'yaxshi', example: '' }],
      });
    });
    await waitFor(() => expect(a.result.current.words).toHaveLength(1));

    const b = renderHook(() => useVocabPanel({ userId: 'user-b', language: 'en' }));
    await waitFor(() => expect(b.result.current.words).toHaveLength(0));
    expect(VocabPanelStorage.load('user-b', 'en').words).toHaveLength(0);
  });
});
