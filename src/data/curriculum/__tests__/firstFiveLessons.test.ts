import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ENGLISH_A1_LESSONS } from '../englishA1';
import { FIRST_FIVE_LESSON_IDS } from '../firstFiveLessons';

const review = readFileSync(resolve(process.cwd(), 'LESSON_REVIEW.md'), 'utf8');
const five = ENGLISH_A1_LESSONS.slice(0, 5);

const learnOf = (lesson: (typeof five)[number]) => lesson.steps.find((s) => s.type === 'learn');
const practiceOf = (lesson: (typeof five)[number]) =>
  lesson.steps.find((s) => s.type === 'practice');
const testOf = (lesson: (typeof five)[number]) => lesson.steps.find((s) => s.type === 'test');

describe('N3 — the first five A1 lessons', () => {
  it('owns exactly the five lessons that open the A1 curriculum', () => {
    expect(FIRST_FIVE_LESSON_IDS).toHaveLength(5);
    expect(five.map((l) => l.id)).toEqual(FIRST_FIVE_LESSON_IDS);
  });

  it('gives every lesson one plain Uzbek explanation, not a one-liner', () => {
    for (const lesson of five) {
      const explanation = learnOf(lesson)?.learnData?.explanation ?? '';
      expect(explanation.length, `${lesson.id} explanation too short`).toBeGreaterThan(200);
      // Uzbek, not English prose.
      expect(explanation).toMatch(/[o‘’]zbek|fe’l|gap|zamon|ega/i);
    }
  });

  it('gives every lesson three key points', () => {
    for (const lesson of five) {
      const points = learnOf(lesson)?.learnData?.keyPoints ?? [];
      expect(points, `${lesson.id} key points`).toHaveLength(3);
      for (const point of points) {
        expect(point.length).toBeGreaterThan(10);
      }
    }
  });

  it('gives every lesson exactly five worked examples with translations', () => {
    for (const lesson of five) {
      const examples = learnOf(lesson)?.learnData?.grammarRules?.[0]?.examples ?? [];
      expect(examples, `${lesson.id} examples`).toHaveLength(5);
      for (const example of examples) {
        expect(example.sentence.length).toBeGreaterThan(5);
        expect(example.translation.length).toBeGreaterThan(3);
      }
    }
  });

  it('gives every lesson exactly ten exercises, each with an answer and a reason', () => {
    for (const lesson of five) {
      const exercises = practiceOf(lesson)?.practiceData?.exercises ?? [];
      expect(exercises, `${lesson.id} exercises`).toHaveLength(10);

      for (const exercise of exercises) {
        expect(exercise.options?.length, `${exercise.id} options`).toBeGreaterThanOrEqual(2);
        expect(typeof exercise.correctAnswer).toBe('number');
        const index = exercise.correctAnswer as number;
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(exercise.options!.length);
        expect(exercise.explanation?.length ?? 0, `${exercise.id} explanation`).toBeGreaterThan(8);
      }
    }
  });

  it('gives every lesson a five-question test with explanations', () => {
    for (const lesson of five) {
      const questions = testOf(lesson)?.testData?.questions ?? [];
      expect(questions, `${lesson.id} test`).toHaveLength(5);
      for (const question of questions) {
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        expect(question.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswerIndex).toBeLessThan(question.options.length);
        expect(question.explanation.length).toBeGreaterThan(8);
      }
    }
  });

  it('has no duplicate exercise prompt inside one lesson', () => {
    for (const lesson of five) {
      const prompts = (practiceOf(lesson)?.practiceData?.exercises ?? []).map((e) =>
        e.prompt.toLowerCase().replace(/\s+/g, ' ').trim(),
      );
      expect(new Set(prompts).size, `${lesson.id} repeats a prompt`).toBe(prompts.length);
    }
  });

  it('keeps the lesson and step ids so saved progress still resolves', () => {
    const expected = [
      ['en-a1-u1-l1', 'en-a1-u1-l1-s1', 'en-a1-u1-l1-s2', 'en-a1-u1-l1-s3'],
      ['en-a1-u1-be-questions', 'en-a1-u1-be-questions-s1'],
      ['en-a1-u1-present-continuous', 'en-a1-u1-present-continuous-s1'],
      ['en-a1-u1-present-continuous-questions', 'en-a1-u1-present-continuous-questions-s1'],
      ['en-a1-u2-l3', 'en-a1-u2-l3-s1'],
    ] as const;

    for (const [lessonId, ...stepIds] of expected) {
      const lesson = ENGLISH_A1_LESSONS.find((l) => l.id === lessonId);
      expect(lesson, `${lessonId} missing`).toBeDefined();
      for (const stepId of stepIds) {
        expect(
          lesson!.steps.some((s) => s.id === stepId),
          `${stepId} missing`,
        ).toBe(true);
      }
    }
  });

  it('did not create a duplicate lesson', () => {
    const ids = ENGLISH_A1_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the listen and speak steps the speaking extension adds', () => {
    for (const lesson of five) {
      expect(
        lesson.steps.some((s) => s.type === 'listen'),
        `${lesson.id} listen`,
      ).toBe(true);
      expect(
        lesson.steps.some((s) => s.type === 'speak'),
        `${lesson.id} speak`,
      ).toBe(true);
    }
  });

  it('LESSON_REVIEW.md carries the full text of all five lessons', () => {
    expect(review.length).toBeGreaterThan(4000);

    for (const lesson of five) {
      expect(review, `${lesson.id} not in review`).toContain(lesson.id);

      const explanation = learnOf(lesson)?.learnData?.explanation ?? '';
      expect(review, `${lesson.id} explanation missing`).toContain(explanation);

      for (const exercise of practiceOf(lesson)?.practiceData?.exercises ?? []) {
        expect(review, `${exercise.id} prompt missing`).toContain(exercise.prompt);
        expect(review, `${exercise.id} explanation missing`).toContain(exercise.explanation!);
      }

      for (const example of learnOf(lesson)?.learnData?.grammarRules?.[0]?.examples ?? []) {
        expect(review, `${lesson.id} example missing`).toContain(example.sentence);
      }
    }
  });

  it('does not reproduce book text', () => {
    // The five lessons are written for this app; the book only supplied unit numbers.
    const bookPhrases = [
      'This is a grammar book for elementary students',
      'There are 114 units in the book',
      'Do not study all the units in order',
    ];
    for (const phrase of bookPhrases) {
      expect(review).not.toContain(phrase);
    }
  });
});
