import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  VocabPanelStorage,
  mergeVocabEntries,
  mergeGrammarNotes,
  normalizeVocabWord,
  VOCAB_PANEL_MAX_ITEMS,
  getVocabPanelKey,
} from '../vocabPanelStorage';

// A tiny in-memory localStorage so the storage layer can be tested without a browser.
const store = new Map<string, string>();
vi.stubGlobal('window', {
  localStorage: {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  },
});

beforeEach(() => {
  store.clear();
});

describe('normalizeVocabWord', () => {
  it('compares words case-insensitively and ignores extra space', () => {
    expect(normalizeVocabWord('  Apple ')).toBe('apple');
    expect(normalizeVocabWord('APPLE')).toBe('apple');
    expect(normalizeVocabWord('ice   cream')).toBe('ice cream');
  });
});

describe('mergeVocabEntries — no duplicates', () => {
  it('adds new words', () => {
    const { words, added } = mergeVocabEntries(
      [],
      [
        { word: 'fine', meaning: 'yaxshi', example: 'I am fine.' },
        { word: 'tired', meaning: 'charchagan', example: 'I am tired.' },
      ],
      '2026-12-04T10:00:00.000Z',
    );
    expect(added).toBe(2);
    expect(words.map((w) => w.word)).toEqual(['tired', 'fine']);
  });

  it('never adds the same word twice', () => {
    const first = mergeVocabEntries(
      [],
      [{ word: 'fine', meaning: 'yaxshi', example: 'I am fine.' }],
      '2026-12-04T10:00:00.000Z',
    );
    const second = mergeVocabEntries(
      first.words,
      [{ word: 'Fine', meaning: 'yaxshi', example: 'I am fine.' }],
      '2026-12-04T10:01:00.000Z',
    );
    expect(second.added).toBe(0);
    expect(second.words).toHaveLength(1);
  });

  it('deduplicates inside a single batch too', () => {
    const { words, added } = mergeVocabEntries(
      [],
      [
        { word: 'fine', meaning: 'yaxshi', example: '' },
        { word: 'FINE ', meaning: 'yaxshi', example: '' },
      ],
      '2026-12-04T10:00:00.000Z',
    );
    expect(added).toBe(1);
    expect(words).toHaveLength(1);
  });

  it('drops items with an empty word', () => {
    const { words, added } = mergeVocabEntries(
      [],
      [
        { word: '   ', meaning: 'x', example: '' },
        { word: '', meaning: 'y', example: '' },
      ],
      '2026-12-04T10:00:00.000Z',
    );
    expect(added).toBe(0);
    expect(words).toHaveLength(0);
  });

  it('keeps the newest first and caps the list', () => {
    const many = Array.from({ length: VOCAB_PANEL_MAX_ITEMS + 10 }, (_, i) => ({
      word: `word${i}`,
      meaning: `m${i}`,
      example: '',
    }));
    const { words } = mergeVocabEntries([], many, '2026-12-04T10:00:00.000Z');
    expect(words).toHaveLength(VOCAB_PANEL_MAX_ITEMS);
    expect(words[0].word).toBe(`word${VOCAB_PANEL_MAX_ITEMS + 9}`);
  });
});

describe('mergeGrammarNotes — one per point', () => {
  it('keeps only the newest note for the same point', () => {
    const first = mergeGrammarNotes([], {
      name: 'am / is / are',
      explanation: 'Birinchi izoh',
      example: 'I am here.',
    });
    const second = mergeGrammarNotes(first, {
      name: 'am / is / are',
      explanation: 'Yangilangan izoh',
      example: 'I am ready.',
    });
    expect(second).toHaveLength(1);
    expect(second[0].explanation).toBe('Yangilangan izoh');
  });

  it('keeps different points side by side', () => {
    const first = mergeGrammarNotes([], {
      name: 'am / is / are',
      explanation: 'a',
      example: 'I am.',
    });
    const second = mergeGrammarNotes(first, {
      name: 'present simple',
      explanation: 'b',
      example: 'I work.',
    });
    expect(second).toHaveLength(2);
    expect(second[0].name).toBe('present simple');
  });

  it('ignores an empty note', () => {
    expect(mergeGrammarNotes([], null)).toEqual([]);
    expect(mergeGrammarNotes([], { name: '', explanation: '', example: '' })).toEqual([]);
  });
});

describe('VocabPanelStorage — survives a refresh', () => {
  it('saves and restores the panel for one user', () => {
    const { words } = mergeVocabEntries(
      [],
      [{ word: 'fine', meaning: 'yaxshi', example: 'I am fine.' }],
      '2026-12-04T10:00:00.000Z',
    );
    const notes = mergeGrammarNotes([], {
      name: 'am / is / are',
      explanation: 'I bilan am.',
      example: 'I am Ali.',
    });

    expect(VocabPanelStorage.save({ words, grammarNotes: notes }, 'user-1', 'en')).toBe(true);

    // Simulate a page refresh: a brand new read from storage.
    const restored = VocabPanelStorage.load('user-1', 'en');
    expect(restored.words).toHaveLength(1);
    expect(restored.words[0].word).toBe('fine');
    expect(restored.words[0].meaning).toBe('yaxshi');
    expect(restored.grammarNotes).toHaveLength(1);
    expect(restored.grammarNotes[0].name).toBe('am / is / are');
  });

  it('keeps each user and language in its own bucket', () => {
    const { words } = mergeVocabEntries(
      [],
      [{ word: 'fine', meaning: 'yaxshi', example: '' }],
      '2026-12-04T10:00:00.000Z',
    );
    VocabPanelStorage.save({ words, grammarNotes: [] }, 'user-1', 'en');

    expect(VocabPanelStorage.load('user-2', 'en').words).toHaveLength(0);
    expect(VocabPanelStorage.load('user-1', 'ja').words).toHaveLength(0);
    expect(VocabPanelStorage.load('user-1', 'en').words).toHaveLength(1);
  });

  it('returns an empty panel when nothing is stored', () => {
    expect(VocabPanelStorage.load('nobody', 'en')).toEqual({ words: [], grammarNotes: [] });
  });

  it('returns an empty panel when the stored payload is corrupt', () => {
    store.set(getVocabPanelKey('user-1', 'en'), '{not json');
    expect(VocabPanelStorage.load('user-1', 'en')).toEqual({ words: [], grammarNotes: [] });
  });

  it('drops malformed entries instead of crashing', () => {
    store.set(
      getVocabPanelKey('user-1', 'en'),
      JSON.stringify({
        words: [{ word: 'fine', meaning: 'yaxshi' }, { meaning: 'no word' }, null],
        grammarNotes: [{ name: 'am / is / are' }, 'nope'],
      }),
    );
    const restored = VocabPanelStorage.load('user-1', 'en');
    expect(restored.words).toHaveLength(1);
    expect(restored.words[0].word).toBe('fine');
    expect(restored.grammarNotes).toHaveLength(1);
  });

  it('clears the bucket', () => {
    const { words } = mergeVocabEntries(
      [],
      [{ word: 'fine', meaning: 'yaxshi', example: '' }],
      '2026-12-04T10:00:00.000Z',
    );
    VocabPanelStorage.save({ words, grammarNotes: [] }, 'user-1', 'en');
    VocabPanelStorage.clear('user-1', 'en');
    expect(VocabPanelStorage.load('user-1', 'en').words).toHaveLength(0);
  });

  it('removes the key when the panel becomes empty', () => {
    VocabPanelStorage.save(
      {
        words: mergeVocabEntries(
          [],
          [{ word: 'fine', meaning: 'yaxshi', example: '' }],
          '2026-12-04T10:00:00.000Z',
        ).words,
        grammarNotes: [],
      },
      'user-1',
      'en',
    );
    expect(store.has(getVocabPanelKey('user-1', 'en'))).toBe(true);

    VocabPanelStorage.save({ words: [], grammarNotes: [] }, 'user-1', 'en');
    expect(store.has(getVocabPanelKey('user-1', 'en'))).toBe(false);
  });
});
