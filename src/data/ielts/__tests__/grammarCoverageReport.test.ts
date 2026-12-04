import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { IELTS_GRAMMAR_DATABASE } from '../ielts_grammar_data';

const report = readFileSync(resolve(process.cwd(), 'GRAMMAR_COVERAGE.md'), 'utf8');

describe('T10 — GRAMMAR_COVERAGE.md covers the whole database', () => {
  it('exists and states the total topic count', () => {
    expect(report.length).toBeGreaterThan(1000);
    expect(report).toMatch(/Total topics: \*{0,2}76/);
  });

  it('lists every one of the 76 topic ids', () => {
    expect(IELTS_GRAMMAR_DATABASE).toHaveLength(76);

    const missing = IELTS_GRAMMAR_DATABASE.filter((topic) => !report.includes(topic.id)).map(
      (topic) => topic.id,
    );
    expect(missing).toEqual([]);
  });

  it('gives every topic a level and a quiz count', () => {
    for (const topic of IELTS_GRAMMAR_DATABASE) {
      const row = report.split('\n').find((line) => line.includes(`\`${topic.id}\``));
      expect(row, `no row for ${topic.id}`).toBeDefined();

      const cells = (row as string).split('|').map((cell) => cell.trim());
      // | # | id | unit(id) | unit(title) | level | quiz | title |
      expect(cells[5]).toBe(topic.level);
      expect(cells[6]).toBe(String(topic.quizQuestions.length));
    }
  });

  it('reports the correct total quiz question count', () => {
    const total = IELTS_GRAMMAR_DATABASE.reduce((sum, t) => sum + t.quizQuestions.length, 0);
    expect(report).toContain(`Total quiz questions across all topics: **${total}**`);
  });

  it('lists the missing Murphy unit numbers', () => {
    expect(report).toMatch(/## Missing Murphy unit numbers/);

    const present = new Set(
      IELTS_GRAMMAR_DATABASE.map((t) => {
        const match = /^murphy_u(\d+)_/.exec(t.id);
        return match ? Number(match[1]) : null;
      }).filter((unit): unit is number => unit !== null),
    );
    const maxUnit = Math.max(...present);
    const missing = Array.from({ length: maxUnit }, (_, i) => i + 1).filter(
      (unit) => !present.has(unit),
    );

    expect(report).toContain(`Missing in the range 1–${maxUnit}: **${missing.length}** units.`);
    expect(report).toContain(missing.join(', '));
  });

  it('records that no unit number is reused after the N1 fix', () => {
    // T10 reported 33/34/35/36/38/40 as reused. N1 relabelled the advanced and IELTS
    // topics that were claiming those numbers, so the reuse is gone.
    expect(report).toMatch(/Unit numbers used by more than one topic: \*\*none\*\*/);
  });

  it('records that the id-vs-title mismatch is resolved', () => {
    expect(report).toMatch(/## Unit number mismatch \(id vs title\)/);
    expect(report).toMatch(/\*\*0 of 46\*\*/);
  });

  it('breaks coverage down by level and the numbers add up', () => {
    const rows = [
      ['A1', 35],
      ['A2', 9],
      ['B1', 10],
      ['B2', 10],
      ['C1', 12],
    ] as const;

    const levelRow = (level: string): string[] | undefined =>
      report
        .split('\n')
        .filter((line) => line.trim().startsWith(`| ${level}`))
        .map((line) => line.split('|').map((cell) => cell.trim()))
        .find((cells) => cells[1] === level);

    for (const [level, count] of rows) {
      const actual = IELTS_GRAMMAR_DATABASE.filter((t) => t.level === level).length;
      expect(actual).toBe(count);

      const cells = levelRow(level);
      expect(cells, `no coverage row for ${level}`).toBeDefined();
      expect(cells?.[2]).toBe(String(count));
    }

    expect(rows.reduce((sum, [, count]) => sum + count, 0)).toBe(76);
  });

  it('does not reproduce book text', () => {
    // Only ids, unit numbers, levels, counts and the topic titles the app already
    // shows are allowed — no explanation or example sentences from the book.
    for (const topic of IELTS_GRAMMAR_DATABASE) {
      expect(report).not.toContain(topic.explanation);
      expect(report).not.toContain(topic.uzbekMeaning);
      expect(report).not.toContain(topic.ieltsRelevance);
      for (const example of topic.academicExamples) {
        expect(report).not.toContain(example.sentence);
      }
    }
  });
});
