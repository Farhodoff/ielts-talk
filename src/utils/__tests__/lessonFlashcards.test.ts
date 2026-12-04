import { describe, expect, it } from 'vitest';
import { getLessonFlashcards } from '../lessonFlashcards';
import { ALL_CURRICULUM_LESSONS } from '../../data/curriculum/curriculumAllLessons';

describe('Lesson flashcards', () => {
  it('provides bilingual cards for every curriculum lesson', () => {
    for (const lesson of ALL_CURRICULUM_LESSONS) {
      const cards = getLessonFlashcards(lesson);
      expect(cards.length, lesson.id).toBeGreaterThan(0);
      expect(
        cards.every((card) => card.term.trim() && card.meaning.trim()),
        lesson.id,
      ).toBe(true);
    }
  });

  it('keeps grammar examples and removes repeated terms', () => {
    const lesson = ALL_CURRICULUM_LESSONS[0];
    const items = getLessonFlashcards(lesson);
    expect(items.some((item) => item.term === 'student' && item.meaning === 'talaba')).toBe(true);
    const grammarOnly = {
      ...lesson,
      steps: lesson.steps.map((step) =>
        step.learnData ? { ...step, learnData: { ...step.learnData, vocabulary: [] } } : step,
      ),
    };
    // With the vocabulary stripped, the grammar examples are what is left, so they must
    // become cards. Assert the shape, not one sentence: the lesson text is allowed to change.
    const grammarCards = getLessonFlashcards(grammarOnly);
    expect(grammarCards.length).toBeGreaterThan(0);
    expect(grammarCards.every((item) => item.term.trim() && item.meaning.trim())).toBe(true);
    expect(grammarCards.some((item) => /[.!?]$/.test(item.term.trim()))).toBe(true);
    expect(new Set(items.map((item) => item.term.toLowerCase())).size).toBe(items.length);
  });
});
