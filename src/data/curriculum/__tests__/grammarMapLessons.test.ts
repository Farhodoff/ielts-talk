/**
 * GRAMMAR_MAP.md — the five lowest-numbered "yo'q" / "qisman" units (22, 23, 24, 25, 26).
 *
 * These tests hold the shape the lessons promise: a plain Uzbek explanation, five worked
 * examples, ten exercises with an answer and a reason, and a five-question test. They also
 * check that the lesson ids and step ids were not touched, because saved progress is keyed
 * on them.
 */
import { describe, expect, it } from 'vitest';
import { ENGLISH_A1_LESSONS } from '../englishA1';
import {
  GRAMMAR_MAP_LESSON_IDS,
  GRAMMAR_MAP_LESSON_UNITS,
  applyGrammarMapLessons,
} from '../grammarMapLessons';
import type { Lesson } from '../../../types/lesson';

const lesson = (id: string): Lesson => {
  const found = ENGLISH_A1_LESSONS.find((l) => l.id === id);
  if (!found) throw new Error(`lesson ${id} is missing from ENGLISH_A1_LESSONS`);
  return found;
};

const learn = (l: Lesson) => {
  const data = l.steps.find((s) => s.learnData)?.learnData;
  if (!data) throw new Error(`${l.id} has no learn step`);
  return data;
};

const practice = (l: Lesson) => {
  const data = l.steps.find((s) => s.practiceData)?.practiceData;
  if (!data) throw new Error(`${l.id} has no practice step`);
  return data;
};

const test = (l: Lesson) => {
  const data = l.steps.find((s) => s.testData)?.testData;
  if (!data) throw new Error(`${l.id} has no test step`);
  return data;
};

describe('GRAMMAR_MAP — units 22-26 lessons', () => {
  it('owns exactly the five units 22 to 26', () => {
    expect(
      Object.keys(GRAMMAR_MAP_LESSON_UNITS)
        .map(Number)
        .sort((a, b) => a - b),
    ).toEqual([22, 23, 24, 25, 26]);
    expect(GRAMMAR_MAP_LESSON_IDS).toHaveLength(5);
    expect(new Set(GRAMMAR_MAP_LESSON_IDS).size).toBe(5);
  });

  it('points every unit at a lesson that really exists', () => {
    for (const [unit, id] of Object.entries(GRAMMAR_MAP_LESSON_UNITS)) {
      const found = ENGLISH_A1_LESSONS.find((l) => l.id === id);
      expect(found, `unit ${unit} points at ${id}, which is not in the curriculum`).toBeDefined();
    }
  });

  it('keeps the lesson ids stable', () => {
    expect(GRAMMAR_MAP_LESSON_IDS.sort()).toEqual(
      [
        'en-a1-u1-passive-continuous-perfect',
        'en-a1-u1-auxiliary-be-have-do',
        'en-a1-u1-regular-irregular-verbs',
        'en-a1-u1-used-to',
        'en-a1-u1-future-arrangements',
      ].sort(),
    );
  });

  it('writes a real Uzbek explanation, not a one-liner', () => {
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const { explanation } = learn(lesson(id));
      expect(explanation.length, `${id} explanation is too short`).toBeGreaterThan(200);
      expect(explanation, `${id} explanation is not in Uzbek`).toMatch(/[o‘’g‘]|shuning|uchun/);
    }
  });

  it('gives three key points per lesson', () => {
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      expect(learn(lesson(id)).keyPoints, `${id} keyPoints`).toHaveLength(3);
    }
  });

  it('gives exactly five worked examples per lesson', () => {
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const rule = learn(lesson(id)).grammarRules?.[0];
      expect(rule, `${id} has no grammar rule`).toBeDefined();
      expect(rule?.examples, `${id} examples`).toHaveLength(5);
      for (const example of rule?.examples ?? []) {
        expect(example.sentence.trim().length, `${id} empty example`).toBeGreaterThan(0);
        expect(
          example.translation.trim().length,
          `${id} example without translation`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it('gives exactly ten exercises per lesson, each with an answer and a reason', () => {
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const { exercises } = practice(lesson(id));
      expect(exercises, `${id} exercises`).toHaveLength(10);
      for (const exercise of exercises) {
        const options = exercise.options ?? [];
        expect(options.length, `${id} ${exercise.id} options`).toBeGreaterThanOrEqual(2);
        expect(
          exercise.correctAnswer,
          `${id} ${exercise.id} answer index out of range`,
        ).toBeGreaterThanOrEqual(0);
        expect(
          exercise.correctAnswer,
          `${id} ${exercise.id} answer index out of range`,
        ).toBeLessThan(options.length);
        expect(
          (exercise.explanation ?? '').trim().length,
          `${id} ${exercise.id} has no reason`,
        ).toBeGreaterThan(5);
      }
    }
  });

  it('gives exactly five test questions per lesson', () => {
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const { questions } = test(lesson(id));
      expect(questions, `${id} test questions`).toHaveLength(5);
      for (const question of questions) {
        const options = question.options ?? [];
        expect(options.length, `${id} ${question.id} options`).toBeGreaterThanOrEqual(2);
        expect(question.correctAnswerIndex, `${id} ${question.id} index`).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex, `${id} ${question.id} index`).toBeLessThan(
          options.length,
        );
        expect(
          (question.explanation ?? '').trim().length,
          `${id} ${question.id} reason`,
        ).toBeGreaterThan(5);
      }
    }
  });

  it('does not repeat a prompt inside one exercise set', () => {
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const prompts = practice(lesson(id)).exercises.map((e) => e.prompt.trim());
      expect(new Set(prompts).size, `${id} has duplicate exercise prompts`).toBe(prompts.length);
      const questions = test(lesson(id)).questions.map((q) => q.question.trim());
      expect(new Set(questions).size, `${id} has duplicate test questions`).toBe(questions.length);
    }
  });

  it('keeps the step ids the lessons already had', () => {
    // The rewrite must not renumber steps: progress is stored per step id.
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const applied = applyGrammarMapLessons(lesson(id));
      const original = lesson(id);
      expect(applied.steps.map((s) => s.id)).toEqual(original.steps.map((s) => s.id));
      expect(applied.id).toBe(id);
    }
  });

  it('does not copy the book: every English sentence is original wording', () => {
    // The project rule: the book's unit number may name the grammar point, but no
    // sentence, example or exercise may be lifted from it. These are the sentences the
    // lessons actually ship, so a copy would have to show up here.
    const shipped: string[] = [];
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const l = lesson(id);
      for (const e of learn(l).grammarRules?.[0]?.examples ?? []) shipped.push(e.sentence);
      for (const e of practice(l).exercises) shipped.push(e.prompt, ...(e.options ?? []));
      for (const q of test(l).questions) shipped.push(q.question, ...(q.options ?? []));
    }

    // Known book phrasing for units 22-26 that must never appear in our lessons.
    const bookPhrases = [
      'is being done',
      'has been done',
      'has been cleaned',
      'be/have/do in present and past tenses',
      'regular and irregular verbs',
      'what are you doing tomorrow',
    ];
    for (const sentence of shipped) {
      const low = sentence.toLowerCase();
      for (const phrase of bookPhrases) {
        expect(low, `"${sentence}" reuses the book heading "${phrase}"`).not.toContain(phrase);
      }
    }

    // The prompts and the worked examples must be our own distinct sentences. Options are
    // excluded on purpose: "is" and "are" legitimately repeat across exercises.
    const prompts: string[] = [];
    for (const id of GRAMMAR_MAP_LESSON_IDS) {
      const l = lesson(id);
      for (const e of learn(l).grammarRules?.[0]?.examples ?? []) prompts.push(e.sentence);
      for (const e of practice(l).exercises) prompts.push(e.prompt);
      for (const q of test(l).questions) prompts.push(q.question);
    }
    expect(new Set(prompts).size, 'a prompt or example is duplicated').toBe(prompts.length);
  });

  it('leaves a lesson it does not own untouched', () => {
    const other = ENGLISH_A1_LESSONS.find((l) => !GRAMMAR_MAP_LESSON_IDS.includes(l.id));
    expect(other).toBeDefined();
    expect(applyGrammarMapLessons(other as Lesson)).toBe(other);
  });
});
