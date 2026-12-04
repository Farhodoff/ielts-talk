import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const report = readFileSync(resolve(process.cwd(), 'VOCAB_REPORT.md'), 'utf8');
const deckA1: { front: string; back: string; phonetic?: string }[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'src/data/decks/oxford_3000_a1.json'), 'utf8'),
);
const deckA2: { front: string; back: string; phonetic?: string }[] = JSON.parse(
  readFileSync(resolve(process.cwd(), 'src/data/decks/oxford_3000_a2.json'), 'utf8'),
);

const section = (heading: string): string => {
  const start = report.indexOf(heading);
  expect(start, `${heading} missing from VOCAB_REPORT.md`).toBeGreaterThan(-1);
  const rest = report.slice(start + heading.length);
  const next = rest.indexOf('\n## ');
  return next === -1 ? rest : rest.slice(0, next);
};

describe('N5 — Oxford 3000 A1/A2 coverage', () => {
  /** Prettier pads markdown table cells, so match on content, not on spacing. */
  const row = (level: string): string[] | null => {
    const line = report.split('\n').find((l) => new RegExp(`^\\|\\s*${level}\\s*\\|`).test(l));
    if (!line) return null;
    return line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim());
  };

  it('reports both levels against the book', () => {
    expect(report).toContain('# VOCAB_REPORT');
    expect(row('A1'), 'A1 row missing').not.toBeNull();
    expect(row('A2'), 'A2 row missing').not.toBeNull();
  });

  it('quotes the deck sizes that are actually on disk', () => {
    // The headline table must not drift from the JSON files. The "Cards on disk"
    // column is the fourth one.
    expect(row('A1')?.[3], 'A1 card count drifted from the JSON').toBe(String(deckA1.length));
    expect(row('A2')?.[3], 'A2 card count drifted from the JSON').toBe(String(deckA2.length));
  });

  it('states coverage as a percentage, not a vague claim', () => {
    expect(report).toMatch(/A1 deck: \d+ of \d+ A1 headwords present \(\d+\.\d%\)/);
    expect(report).toMatch(/A2 deck: \d+ of \d+ A2 headwords present \(\d+\.\d%\)/);
  });

  it('names every A1 headword that has no card', () => {
    const gaps = section('## Gaps — A1 headwords with no card');
    // The three the parse finds: the book tags them A1, the deck has no card.
    expect(gaps).toContain('`lie`');
    expect(gaps).toContain('`live`');
    expect(gaps).toContain('`t-shirt`');
  });

  it('names every A2 headword that has no card', () => {
    const gaps = section('## Gaps — A2 headwords with no card');
    for (const word of ['can', 'outside', 'refuse', 'ring', 'wind']) {
      expect(gaps, `${word} not reported`).toContain(`\`${word}\``);
    }
  });

  it('flags the one card that is not in the book at all', () => {
    const extras = section('## Level mismatches — cards in the A2 deck');
    expect(extras).toContain('candle');
    expect(extras).toContain('not in Oxford 3000');
  });

  it('says the decks were not modified', () => {
    expect(report).toMatch(/no card was added, removed or edited/i);
  });

  it('documents how the list was parsed and where the parse can miss', () => {
    const method = section('## Method and limits');
    expect(method.toLowerCase()).toContain('text layer');
    expect(method.toLowerCase()).toContain('part-of-speech');
    expect(method.toLowerCase()).toMatch(/can be missed|not a claim of perfection/);
  });

  it('keeps every card teachable — a meaning and a phonetic for each', () => {
    // The report claims this, so the decks must back it up.
    for (const deck of [deckA1, deckA2]) {
      for (const card of deck) {
        expect(card.front.length).toBeGreaterThan(0);
        expect(card.back.length, `${card.front} has no meaning`).toBeGreaterThan(0);
        expect(card.phonetic, `${card.front} has no phonetic`).toBeTruthy();
      }
    }
  });

  it('did not touch the decks — their card counts are what they were', () => {
    // 897 A1 cards and 864 A2 cards is the state the decks were found in.
    expect(deckA1.length).toBe(897);
    expect(deckA2.length).toBe(864);
  });
});
