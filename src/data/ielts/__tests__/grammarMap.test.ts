import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { IELTS_GRAMMAR_DATABASE } from '../ielts_grammar_data';
import { ENGLISH_A1_LESSONS } from '../../curriculum/englishA1';

const map = readFileSync(resolve(process.cwd(), 'GRAMMAR_MAP.md'), 'utf8');

const idUnit = (id: string): number | null => {
  const match = /^murphy_u(\d+)_/.exec(id);
  return match ? Number(match[1]) : null;
};

const titleUnit = (title: string): number | null => {
  const match = /^Unit\s+(\d+)\s*:/.exec(title);
  return match ? Number(match[1]) : null;
};

/** Rows of the unit table: | Unit | book topic | status | topic | */
const tableRows = map
  .split('\n')
  .filter((line) => /^\|\s*\d+\s*\|/.test(line))
  .map((line) => line.split('|').map((cell) => cell.trim()))
  .map((cells) => ({ unit: Number(cells[1]), name: cells[2], status: cells[3], topic: cells[4] }));

describe('N1 — GRAMMAR_MAP matches the book contents and the database', () => {
  it('covers all 114 units of Essential Grammar in Use, once each', () => {
    expect(tableRows).toHaveLength(114);
    expect(tableRows.map((r) => r.unit)).toEqual(Array.from({ length: 114 }, (_, i) => i + 1));
  });

  it('gives every unit a book topic name and a valid status', () => {
    for (const row of tableRows) {
      expect(row.name.length, `unit ${row.unit} has no book topic`).toBeGreaterThan(0);
      expect(['bor', 'dars yozildi', 'qisman', "yo'q"], `unit ${row.unit} status`).toContain(
        row.status,
      );
    }
  });

  it('states the summary counts and they add up to 114', () => {
    const bor = tableRows.filter((r) => r.status === 'bor').length;
    const dars = tableRows.filter((r) => r.status === 'dars yozildi').length;
    const qisman = tableRows.filter((r) => r.status === 'qisman').length;
    const yoq = tableRows.filter((r) => r.status === "yo'q").length;

    expect(bor + dars + qisman + yoq).toBe(114);
    expect(map).toContain(`- **bor**: ${bor}`);
    expect(map).toContain(`- **dars yozildi**: ${dars}`);
    expect(map).toContain(`- **qisman**: ${qisman}`);
    expect(map).toContain(`- **yo'q**: ${yoq}`);
  });

  it('marks a unit "bor" only when a real topic is titled with that unit', () => {
    const borRows = tableRows.filter((r) => r.status === 'bor');
    expect(borRows.length).toBeGreaterThan(0);

    for (const row of borRows) {
      const id = /`([^`]+)`/.exec(row.topic)?.[1];
      expect(id, `unit ${row.unit} has no topic id`).toBeDefined();

      const topic = IELTS_GRAMMAR_DATABASE.find((t) => t.id === id);
      expect(topic, `unit ${row.unit} points at missing topic ${id}`).toBeDefined();
      expect(titleUnit(topic!.title), `unit ${row.unit} title`).toBe(row.unit);
      expect(idUnit(topic!.id), `unit ${row.unit} id`).toBe(row.unit);
    }
  });

  it('points every "qisman" unit at a topic that exists', () => {
    for (const row of tableRows.filter((r) => r.status === 'qisman')) {
      const id = /`([^`]+)`/.exec(row.topic)?.[1];
      expect(id, `unit ${row.unit} has no topic id`).toBeDefined();
      expect(
        IELTS_GRAMMAR_DATABASE.some((t) => t.id === id),
        `unit ${row.unit} points at missing topic ${id}`,
      ).toBe(true);
    }
  });

  it('points every "dars yozildi" unit at a real curriculum lesson', () => {
    const darsRows = tableRows.filter((r) => r.status === 'dars yozildi');
    expect(darsRows.length, 'no unit is marked as taught').toBeGreaterThan(0);

    for (const row of darsRows) {
      const id = /`([^`]+)`/.exec(row.topic)?.[1];
      expect(id, `unit ${row.unit} has no lesson id`).toBeDefined();

      const lesson = ENGLISH_A1_LESSONS.find((l) => l.id === id);
      expect(lesson, `unit ${row.unit} points at missing lesson ${id}`).toBeDefined();

      // A "dars yozildi" unit must really be taught end to end.
      const learn = lesson!.steps.find((s) => s.learnData)?.learnData;
      const practice = lesson!.steps.find((s) => s.practiceData)?.practiceData;
      const test = lesson!.steps.find((s) => s.testData)?.testData;
      expect(learn?.grammarRules?.[0]?.examples, `unit ${row.unit} examples`).toHaveLength(5);
      expect(practice?.exercises, `unit ${row.unit} exercises`).toHaveLength(10);
      expect(test?.questions, `unit ${row.unit} test questions`).toHaveLength(5);
    }
  });

  it('lists the missing units and the list matches the table', () => {
    const yoq = tableRows.filter((r) => r.status === "yo'q").map((r) => r.unit);
    expect(map).toContain(`**${yoq.length}** unit:`);
    expect(map).toContain(yoq.join(', '));
  });
});

describe('N1 — the visible unit number now matches the topic id', () => {
  it('has no topic whose title unit disagrees with its id unit', () => {
    const mismatches = IELTS_GRAMMAR_DATABASE.filter((topic) => {
      const fromId = idUnit(topic.id);
      const fromTitle = titleUnit(topic.title);
      if (fromId === null || fromTitle === null) return false;
      return fromId !== fromTitle;
    }).map((t) => `${t.id} (id ${idUnit(t.id)} vs title ${titleUnit(t.title)})`);

    expect(mismatches).toEqual([]);
  });

  it('never reuses one unit number for two topics that both claim it', () => {
    const claimed = IELTS_GRAMMAR_DATABASE.map((t) => titleUnit(t.title)).filter(
      (unit): unit is number => unit !== null,
    );
    const seen = new Map<number, string[]>();
    IELTS_GRAMMAR_DATABASE.forEach((t) => {
      const unit = titleUnit(t.title);
      if (unit === null) return;
      seen.set(unit, [...(seen.get(unit) ?? []), t.id]);
    });

    const reused = [...seen.entries()].filter(([, ids]) => ids.length > 1);
    expect(reused).toEqual([]);
    expect(claimed.length).toBe(new Set(claimed).size);
  });

  it('keeps every topic id unchanged (progress is stored against the id)', () => {
    const expected = [
      'murphy_u01_am_is_are',
      'murphy_u03_present_continuous',
      'murphy_u38_it_pronoun',
      'murphy_u36_there_is_there_are',
      'murphy_u109_conjunctions',
      'murphy_u38_first_second_conditionals',
      'murphy_u40_subjunctive_mood',
    ];
    for (const id of expected) {
      expect(
        IELTS_GRAMMAR_DATABASE.some((t) => t.id === id),
        `id ${id} disappeared`,
      ).toBe(true);
    }
    expect(IELTS_GRAMMAR_DATABASE).toHaveLength(76);
  });

  it('does not label a non-Murphy topic as a book unit', () => {
    // The advanced set reuses murphy_uNN ids but is not that book unit, so it must not
    // claim a "Unit N" title.
    const advanced = IELTS_GRAMMAR_DATABASE.filter((t) => t.title.startsWith('Advanced:'));
    expect(advanced.length).toBe(10);
    for (const topic of advanced) {
      expect(titleUnit(topic.title)).toBeNull();
    }
  });

  it('does not reproduce book text in the map', () => {
    for (const topic of IELTS_GRAMMAR_DATABASE) {
      expect(map).not.toContain(topic.explanation);
      expect(map).not.toContain(topic.uzbekMeaning);
      for (const example of topic.academicExamples) {
        expect(map).not.toContain(example.sentence);
      }
    }
  });
});
