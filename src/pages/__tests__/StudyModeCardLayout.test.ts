import { describe, it, expect } from 'vitest';
import { splitCardFront, stripTrailingPhonetic } from '../StudyModePage';

/**
 * The card layout asked for: the word big, part of speech and phonetics small under it,
 * the Uzbek meaning big on the back, the example smaller and muted below that.
 * These two helpers decide what goes where.
 */
describe('splitCardFront', () => {
  it('splits the word from its part of speech', () => {
    expect(splitCardFront('ability (n.)')).toEqual({
      word: 'ability',
      partOfSpeech: 'n.',
    });
  });

  it('splits the reported card', () => {
    expect(splitCardFront('Accurate (adj.)')).toEqual({
      word: 'Accurate',
      partOfSpeech: 'adj.',
    });
  });

  it('leaves an untagged word alone', () => {
    expect(splitCardFront('Abandon')).toEqual({ word: 'Abandon', partOfSpeech: '' });
  });

  it('leaves a Japanese card alone', () => {
    expect(splitCardFront('表記')).toEqual({ word: '表記', partOfSpeech: '' });
  });

  it('does not mistake a parenthesised phrase for a tag', () => {
    // "give (up)" — the tag rule only matches short part-of-speech abbreviations
    const { partOfSpeech } = splitCardFront('look after (someone)');
    expect(partOfSpeech).toBe('');
  });

  it('handles missing input', () => {
    expect(splitCardFront(undefined)).toEqual({ word: '', partOfSpeech: '' });
    expect(splitCardFront('')).toEqual({ word: '', partOfSpeech: '' });
  });
});

describe('stripTrailingPhonetic', () => {
  it('peels the IPA that older seeds glued onto the back', () => {
    expect(stripTrailingPhonetic("qobiliyat, iste'dod (/əˈbɪl.ə.ti/)")).toBe("qobiliyat, iste'dod");
  });

  it('peels a plain slash-free transcription too', () => {
    expect(stripTrailingPhonetic('aniq (/ˈæk.jə.rət/)')).toBe('aniq');
  });

  it('leaves a back with no phonetic alone', () => {
    expect(stripTrailingPhonetic("Aniq, to'g'ri, xatosiz")).toBe("Aniq, to'g'ri, xatosiz");
  });

  it('never returns an empty back when there was text', () => {
    expect(stripTrailingPhonetic('ana')).toBe('ana');
    expect(stripTrailingPhonetic(undefined)).toBe('');
  });
});
