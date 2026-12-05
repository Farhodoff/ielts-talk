import { describe, it, expect } from 'vitest';
import { hasJapaneseText, cleanJapaneseOcrText, sanitizeCardContent } from '../FlashcardService';

/**
 * The card that started all of this. It reads correctly in the deck source
 * (src/data/decks/academic.json) and came out of the app as:
 *   front: "ccurate （　t）dj."   back: "niq, to'g'ri, xatosiz"
 */
describe('the "accurate" card survives sanitising', () => {
  const card = {
    id: 'test-accurate',
    front: 'Accurate (adj.)',
    back: "Aniq, to'g'ri, xatosiz",
    exampleSentence: 'Scientists require accurate measurements.',
  } as any;

  it('keeps the word and its part of speech', () => {
    const { card: cleaned } = sanitizeCardContent(card);
    expect(cleaned.front).toBe('Accurate (adj.)');
  });

  it('keeps the Uzbek meaning intact', () => {
    const { card: cleaned } = sanitizeCardContent(card);
    expect(cleaned.back).toBe("Aniq, to'g'ri, xatosiz");
    expect(cleaned.back.startsWith('niq')).toBe(false);
  });

  it('reports the card as unchanged', () => {
    const { wasModified } = sanitizeCardContent(card);
    expect(wasModified).toBe(false);
  });

  it('never produces the "( t)" placeholder on an English card', () => {
    const { card: cleaned } = sanitizeCardContent(card);
    expect(cleaned.front).not.toContain('\uff08');
    expect(cleaned.front).not.toContain('（\u3000t）');
  });

  it('does not damage other English part-of-speech cards', () => {
    const cases = [
      'ability (n.)',
      'abandon (v.)',
      'happy (adj.) [A2]',
      'a (art.)',
      'the (def. art.)',
    ];
    for (const front of cases) {
      const { card: cleaned } = sanitizeCardContent({ id: 'x', front, back: "ma'no" } as any);
      expect(cleaned.front, `front "${front}"`).toBe(front);
    }
  });

  it('leaves the example sentence alone', () => {
    const withExample = {
      id: 'x',
      front: 'accurate (adj.)',
      back: 'aniq',
      exampleSentence: 'Scientists require accurate measurements to validate their models.',
    };
    const { card: cleaned } = sanitizeCardContent(withExample as any);
    expect((cleaned as { exampleSentence?: string }).exampleSentence).toBe(
      'Scientists require accurate measurements to validate their models.',
    );
  });
});

describe('hasJapaneseText', () => {
  it('recognises hiragana, katakana and kanji', () => {
    expect(hasJapaneseText('ひょうき')).toBe(true);
    expect(hasJapaneseText('スミス')).toBe(true);
    expect(hasJapaneseText('表記')).toBe(true);
  });

  it('is false for English', () => {
    expect(hasJapaneseText('accurate')).toBe(false);
    expect(hasJapaneseText("Aniq, to'g'ri, xatosiz")).toBe(false);
  });

  it('is false for empty input', () => {
    expect(hasJapaneseText('')).toBe(false);
    expect(hasJapaneseText(undefined as unknown as string)).toBe(false);
  });
});

describe('Japanese cards are still repaired', () => {
  it('strips a leading answer-sheet number', () => {
    expect(cleanJapaneseOcrText('6 　たくさん')).toBe('たくさん');
  });

  it('joins katakana split by an OCR space', () => {
    expect(cleanJapaneseOcrText('ア　 イ')).toBe('アイ');
  });

  it('replaces a multiple-choice marker', () => {
    expect(cleanJapaneseOcrText('(aなよくしました')).toBe('（\u3000t）なよくしました');
  });

  it('removes a trailing closing bracket', () => {
    expect(cleanJapaneseOcrText('すき )')).toBe('すき');
  });

  it('still sanitises a Japanese card through sanitizeCardContent', () => {
    const { card: cleaned } = sanitizeCardContent({
      id: 'x',
      front: '6 　たすけ',
      back: 'たす け',
    } as any);
    expect(cleaned.front).toBe('たすけ');
    expect(cleaned.back).toBe('たすけ');
  });

  // A real bug, found while writing these tests: the blank-fill branch matches
  // /^\d+\s*た/ , so ANY Japanese card whose front starts with a number and "た" is
  // replaced by the shopping sentence. "6 たすけ" is not that question.
  it('does not rewrite an unrelated numbered Japanese card as the shopping sentence', () => {
    const { card: cleaned } = sanitizeCardContent({
      id: 'x',
      front: '6 たすけ',
      back: 'たす け',
    } as any);
    expect(cleaned.front).not.toContain('買い物');
  });

  it('replaces a known fill-in-the-blank question with the full sentence', () => {
    const { card: cleaned } = sanitizeCardContent({
      id: 'x',
      front: '6 た くさん 買 い物 したので、 お金 が (aなよくし ました',
      back: 'wrong',
    } as any);
    expect(cleaned.front).toBe('たくさん買い物したので、お金が（\u3000\u3000）ました。');
    expect(cleaned.back).toContain('なくなりました');
  });

  it('keeps a known JLPT fix working', () => {
    const { card: cleaned } = sanitizeCardContent({
      id: 'x',
      front: '表記',
      back: 'wrong',
    } as any);
    expect(cleaned.back).toContain('hyōki');
  });
});
