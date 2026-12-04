import { describe, expect, it } from 'vitest';
import { ENGLISH_A1_LESSONS } from '../englishA1';
import { FIRST_FIVE_LESSON_IDS } from '../firstFiveLessons';
import { GRAMMAR_MAP_LESSON_IDS } from '../grammarMapLessons';
import { applyFirstFiveSpeaking } from '../firstFiveSpeaking';
import { CURRICULUM_MANIFEST } from '../curriculumManifest';

describe('First sixty integrated lessons', () => {
  it('provides bilingual vocabulary, listening, speaking and meaningful quizzes', () => {
    for (const lesson of ENGLISH_A1_LESSONS.slice(0, 60)) {
      expect(
        lesson.steps.map((step) => step.type),
        lesson.id,
      ).toEqual(['learn', 'listen', 'practice', 'speak', 'test']);
      const vocabulary = lesson.steps[0].learnData!.vocabulary!;
      expect(vocabulary.length).toBeGreaterThanOrEqual(8);
      expect(vocabulary.length).toBeLessThanOrEqual(12);
      expect(
        vocabulary.every((item) => item.meaning && item.exampleSentence && item.exampleTranslation),
      ).toBe(true);
      expect(new Set(vocabulary.map((item) => item.term.toLowerCase())).size).toBe(
        vocabulary.length,
      );
      expect(lesson.steps[1].listenData!.exercises).toHaveLength(2);
      expect(lesson.steps[3].speakingData!.questions).toHaveLength(2);
      for (const question of lesson.steps[3].speakingData!.questions) {
        expect(
          question.prompt &&
            question.translation &&
            question.sampleAnswer &&
            question.sampleTranslation,
        ).toBeTruthy();
      }
      expect(lesson.steps[3].speakingData!.ieltsSampleTranslation).toBeTruthy();
      for (const exercise of lesson.steps[1].listenData!.exercises) {
        expect(exercise.options?.[exercise.correctAnswer as number]).toBeTruthy();
      }
      // N3 raised the first five lessons from 3 exercises to 10, and the GRAMMAR_MAP pass
      // did the same for units 22-26; the rest still carry 3.
      const raised =
        FIRST_FIVE_LESSON_IDS.includes(lesson.id) || GRAMMAR_MAP_LESSON_IDS.includes(lesson.id);
      const expectedExercises = raised ? 10 : 3;
      expect(lesson.steps[2].practiceData!.exercises).toHaveLength(expectedExercises);
      expect(lesson.steps[4].testData!.questions).toHaveLength(5);
      expect(CURRICULUM_MANIFEST.find((meta) => meta.id === lesson.id)?.stepCount).toBe(
        lesson.steps.length,
      );
    }
  });

  it('preserves stable step IDs and does not duplicate added steps', () => {
    for (const lesson of ENGLISH_A1_LESSONS.slice(0, 60)) {
      const twice = applyFirstFiveSpeaking(applyFirstFiveSpeaking(lesson));
      expect(twice.steps.map((step) => step.id)).toEqual(lesson.steps.map((step) => step.id));
      expect(twice.steps.some((step) => step.id === lesson.id + '-s1')).toBe(true);
      expect(twice.steps.some((step) => step.id === lesson.id + '-s3')).toBe(true);
    }
  });
});

describe('Registered lesson routing', () => {
  it('loads the current curriculum instead of the three-word legacy sample', async () => {
    const { loadCurriculumLessonById } = await import('../curriculumLessons');
    const lesson = await loadCurriculumLessonById('en-a1-u1-l1');
    expect(lesson?.title).toBe('Am / Is / Are');
    expect(lesson?.steps[0].learnData?.vocabulary).toHaveLength(10);
    expect(lesson?.steps.some((step) => step.type === 'speak')).toBe(true);
  });
});
