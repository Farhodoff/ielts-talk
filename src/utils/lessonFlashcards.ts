import type { Lesson, VocabItem } from '../types/lesson';

/** Collect bilingual learning items in lesson order, including grammar examples. */
export function getLessonFlashcards(lesson: Lesson): VocabItem[] {
  const items: VocabItem[] = [];
  const seen = new Set<string>();
  const hasVocabulary = lesson.steps.some(
    (step) =>
      step.type === 'learn' &&
      step.learnData?.vocabulary?.some((item) => item.term?.trim() && item.meaning?.trim()),
  );
  for (const step of lesson.steps) {
    if (step.type !== 'learn' || !step.learnData) continue;
    const vocabulary = step.learnData.vocabulary ?? [];
    const examples = (step.learnData.grammarRules ?? []).flatMap((rule) =>
      rule.examples.map((example) => ({
        term: example.sentence,
        meaning: example.translation,
        exampleSentence: example.sentence,
        exampleTranslation: example.translation,
      })),
    );
    for (const item of hasVocabulary ? vocabulary : examples) {
      const term = item.term?.trim();
      const meaning = item.meaning?.trim();
      if (!term || !meaning) continue;
      const key = term.toLocaleLowerCase('en');
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ ...item, term, meaning });
    }
  }
  return items;
}
