import { describe, it, expect } from 'vitest';
import { buildCoachPrompts } from '../aiCoach';
import {
  detectBeginnerCue,
  looksLikeUzbek,
  getGrammarFocusTopic,
  getMurphyGrammarLadder,
  hasMasteredGrammarPoint,
  resolveBeginnerContext,
  countCorrectUsesForFocus,
  getMasteredUnitsFromHistory,
  replayGrammarProgress,
  GRAMMAR_MASTERY_STREAK,
} from '../beginnerTutor';

const prompt = (
  message: string,
  level: string,
  language: 'en' | 'ja' = 'en',
  scenario: any = null,
  beginnerOptions?: { masteredUnits?: number[]; correctUses?: number; forceBeginner?: boolean },
) =>
  buildCoachPrompts(message, [], language, 'gentle', scenario, level, 'user-1', beginnerOptions)
    .systemPrompt;

describe('beginner cue detection', () => {
  it('detects the Uzbek phrases a stuck learner actually types', () => {
    expect(detectBeginnerCue('men boshlovchiman')).toBe(true);
    expect(detectBeginnerCue('Ingliz tilini bilmayman')).toBe(true);
    expect(detectBeginnerCue('tushunmadim')).toBe(true);
    expect(detectBeginnerCue('Tushunmayapman, yordam bering')).toBe(true);
  });

  it('detects the English equivalents', () => {
    expect(detectBeginnerCue("I'm a beginner")).toBe(true);
    expect(detectBeginnerCue('I do not understand')).toBe(true);
    expect(detectBeginnerCue("I don't know English")).toBe(true);
  });

  it('detects Uzbek written in Cyrillic', () => {
    expect(detectBeginnerCue('Мен бошловчиман')).toBe(true);
    expect(looksLikeUzbek('Салом, мен тушунмадим')).toBe(true);
  });

  it('does not fire on ordinary English sentences', () => {
    expect(detectBeginnerCue('I went to the market yesterday.')).toBe(false);
    expect(detectBeginnerCue('She is a teacher and he is a doctor.')).toBe(false);
    expect(detectBeginnerCue('This is my favourite film about space.')).toBe(false);
  });

  it('does not treat English words that look Uzbek as a cue', () => {
    // "in", "is", "on", "ha" must not trip the Uzbek word list.
    expect(detectBeginnerCue('He is in the office on Monday')).toBe(false);
    expect(detectBeginnerCue('Ha, that is right')).toBe(false);
  });

  it('returns false for an empty message', () => {
    expect(detectBeginnerCue('')).toBe(false);
    expect(detectBeginnerCue('   ')).toBe(false);
  });
});

describe('Murphy grammar ladder', () => {
  it('starts at unit 1 and is ordered by unit number', () => {
    const ladder = getMurphyGrammarLadder();
    expect(ladder.length).toBeGreaterThan(10);
    expect(ladder[0].unit).toBe(1);
    expect(ladder[0].id).toBe('murphy_u01_am_is_are');
    for (let i = 1; i < ladder.length; i += 1) {
      expect(ladder[i].unit).toBeGreaterThan(ladder[i - 1].unit);
    }
  });

  it('strips the "Unit N:" prefix from the short name', () => {
    const first = getMurphyGrammarLadder()[0];
    expect(first.shortName).not.toMatch(/^Unit\s+\d+/i);
    expect(first.shortName).toContain('am / is / are');
  });

  it('gives a beginner unit 1 as the first focus', () => {
    const focus = getGrammarFocusTopic([]);
    expect(focus.unit).toBe(1);
    expect(focus.shortName).toContain('am / is / are');
  });

  it('skips the units already mastered', () => {
    expect(getGrammarFocusTopic([1]).unit).toBe(2);
    expect(getGrammarFocusTopic([1, 2, 3]).unit).toBe(4);
  });

  it('advances to the next unit after 3-4 correct uses', () => {
    expect(GRAMMAR_MASTERY_STREAK).toBeGreaterThanOrEqual(3);
    expect(GRAMMAR_MASTERY_STREAK).toBeLessThanOrEqual(4);
    expect(hasMasteredGrammarPoint(2)).toBe(false);
    expect(hasMasteredGrammarPoint(3)).toBe(true);
    expect(hasMasteredGrammarPoint(4)).toBe(true);
  });
});

describe('when the beginner scaffold applies', () => {
  it('applies to A1 free conversation in English', () => {
    const ctx = resolveBeginnerContext({
      message: 'Hello',
      level: 'A1',
      isFreeConversation: true,
      language: 'en',
    });
    expect(ctx.active).toBe(true);
    expect(ctx.reason).toBe('level');
    expect(ctx.focus?.unit).toBe(1);
  });

  it('applies to A2 free conversation', () => {
    expect(
      resolveBeginnerContext({
        message: 'Hello',
        level: 'A2',
        isFreeConversation: true,
        language: 'en',
      }).active,
    ).toBe(true);
  });

  it('applies to a B2 learner who says they are a beginner', () => {
    const ctx = resolveBeginnerContext({
      message: 'men boshlovchiman',
      level: 'B2',
      isFreeConversation: true,
      language: 'en',
    });
    expect(ctx.active).toBe(true);
    expect(ctx.reason).toBe('cue');
  });

  it('does not apply when a scenario is selected', () => {
    expect(
      resolveBeginnerContext({
        message: 'Hello',
        level: 'A1',
        isFreeConversation: false,
        language: 'en',
      }).active,
    ).toBe(false);
  });

  it('never applies to Japanese', () => {
    expect(
      resolveBeginnerContext({
        message: 'こんにちは',
        level: 'A1',
        isFreeConversation: true,
        language: 'ja',
      }).active,
    ).toBe(false);
  });

  it('does not apply to a B2 learner in free conversation', () => {
    expect(
      resolveBeginnerContext({
        message: 'I think remote work has real trade-offs.',
        level: 'B2',
        isFreeConversation: true,
        language: 'en',
      }).active,
    ).toBe(false);
  });
});

describe('A1 free conversation prompt', () => {
  it('carries the beginner free-conversation block', () => {
    const p = prompt('Hello', 'A1');
    expect(p).toContain('BEGINNER FREE-CONVERSATION MODE');
    expect(p).toContain('Murphy unit 1');
  });

  it('names the current grammar focus and forbids a second topic', () => {
    const p = prompt('Hello', 'A1');
    expect(p).toMatch(/Current focus: Murphy unit 1/);
    expect(p).toMatch(/Do not introduce another grammar topic/i);
  });

  it('asks for one short reply and exactly one question', () => {
    const p = prompt('Hello', 'A1');
    expect(p).toMatch(/1-2 short, simple English sentences/i);
    expect(p).toMatch(/exactly ONE question/i);
  });

  it('asks for Uzbek help and a ready English sentence when the learner is stuck', () => {
    const p = prompt('tushunmadim', 'A1');
    expect(p).toContain('uzbekHelp');
    expect(p).toContain('suggestedReply');
    expect(p).toMatch(/ready English sentence/i);
  });

  it('keeps reply and ttsText English and puts Uzbek in separate fields', () => {
    const p = prompt('Hello', 'A1');
    expect(p).toMatch(/"reply" and "ttsText" stay 100% English/i);
    expect(p).toMatch(/All Uzbek goes in "uzbekHelp"/);
  });

  it('caps vocabulary at 2 and the grammar note at 1', () => {
    const p = prompt('Hello', 'A1');
    expect(p).toMatch(/AT MOST 2 vocabulary items/i);
    expect(p).toMatch(/AT MOST 1 grammarNote/i);
  });

  it('forbids roasting and shaming', () => {
    const p = prompt('Hello', 'A1');
    expect(p).toMatch(/Never mock, roast, or shame/i);
  });

  it('tells the tutor to correct gently and ask for a repeat', () => {
    const p = prompt('I go to school yesterday', 'A1');
    expect(p).toMatch(/correct it gently/i);
    expect(p).toMatch(/say the corrected sentence back/i);
  });

  it('moves to the next unit once the point is mastered', () => {
    const p = prompt('Hello', 'A1', 'en', null, { correctUses: 4 });
    expect(p).toMatch(/Move to the NEXT Murphy unit/i);
  });

  it('starts from unit 2 when unit 1 is already mastered', () => {
    const p = prompt('Hello', 'A1', 'en', null, { masteredUnits: [1] });
    expect(p).toContain('Murphy unit 2');
    expect(p).not.toContain('Current focus: Murphy unit 1');
  });
});

describe('B2 free conversation is unchanged', () => {
  it('gets no beginner free-conversation block', () => {
    const p = prompt('I think remote work has real trade-offs.', 'B2');
    expect(p).not.toContain('BEGINNER FREE-CONVERSATION MODE');
  });

  it('keeps the standard vocabulary contract', () => {
    const p = prompt('I think remote work has real trade-offs.', 'B2');
    expect(p).toContain('Meaning or definition');
    expect(p).not.toContain('uzbekHelp');
  });
});

describe('scenario mode is unchanged', () => {
  const scenario = {
    id: 's1',
    title_en: 'At the airport',
    title_uz: 'Aeroportda',
    context_prompt: 'You are a check-in agent.',
    difficulty: 'A2',
    key_phrases: ['boarding pass'],
    language: 'en',
  } as any;

  it('keeps the roleplay persona and skips the beginner block', () => {
    const p = prompt('Hello', 'A1', 'en', scenario);
    expect(p).toContain('authentic roleplay character');
    expect(p).not.toContain('BEGINNER FREE-CONVERSATION MODE');
  });
});

describe('Japanese mode is untouched', () => {
  it('keeps the JLPT level line and the Japanese persona', () => {
    const p = prompt('こんにちは', 'N5', 'ja');
    expect(p).toContain('USER LEVEL: N5 (JLPT)');
    expect(p).not.toContain('BEGINNER FREE-CONVERSATION MODE');
    expect(p).toContain('ケン先生');
  });

  it('does not add the English beginner fields to the Japanese contract', () => {
    const p = prompt('こんにちは', 'N5', 'ja');
    expect(p).not.toContain('uzbekHelp');
    expect(p).not.toContain('suggestedReply');
  });
});

describe('grammar progress is read from the conversation', () => {
  const taught = (name: string, hasError = false) => ({
    role: 'assistant' as const,
    content: 'Hello! What is your name?',
    grammarNote: { name },
    correction: hasError ? { hasError: true, corrected: 'I am Ali.' } : { hasError: false },
  });

  it('counts a clean use of the current point', () => {
    const history = [taught('am / is / are'), taught('am / is / are')];
    expect(countCorrectUsesForFocus(history, getGrammarFocusTopic([]))).toBe(2);
  });

  it('does not count a reply that corrected a mistake', () => {
    const history = [taught('am / is / are'), taught('am / is / are', true)];
    expect(countCorrectUsesForFocus(history, getGrammarFocusTopic([]))).toBe(1);
  });

  it('ignores replies about a different point', () => {
    const history = [taught('present simple'), taught('present simple')];
    expect(countCorrectUsesForFocus(history, getGrammarFocusTopic([]))).toBe(0);
  });

  it('ignores user messages', () => {
    const history = [
      { role: 'user' as const, content: 'I am Ali.', grammarNote: { name: 'am / is / are' } },
    ];
    expect(countCorrectUsesForFocus(history, getGrammarFocusTopic([]))).toBe(0);
  });

  it('moves to unit 2 after three clean uses of unit 1', () => {
    const history = [taught('am / is / are'), taught('am / is / are'), taught('am / is / are')];
    expect(getMasteredUnitsFromHistory(history)).toContain(1);
    expect(getGrammarFocusTopic(getMasteredUnitsFromHistory(history)).unit).toBe(2);
  });

  it('stays on unit 1 with only two clean uses', () => {
    const history = [taught('am / is / are'), taught('am / is / are')];
    expect(getMasteredUnitsFromHistory(history)).not.toContain(1);
    expect(getGrammarFocusTopic(getMasteredUnitsFromHistory(history)).unit).toBe(1);
  });

  it('returns nothing for an empty history', () => {
    expect(getMasteredUnitsFromHistory([])).toEqual([]);
    expect(countCorrectUsesForFocus([], getGrammarFocusTopic([]))).toBe(0);
  });
});

describe('the unit number disambiguates units that share a name', () => {
  it('moves from unit 1 to unit 2 when the tutor states the unit', () => {
    const history = [
      { role: 'assistant' as const, content: 'a', grammarNote: { name: 'Unit 1: am / is / are' } },
      { role: 'assistant' as const, content: 'b', grammarNote: { name: 'Unit 1: am / is / are' } },
      { role: 'assistant' as const, content: 'c', grammarNote: { name: 'Unit 1: am / is / are' } },
    ];
    const { masteredUnits, correctUses } = replayGrammarProgress(history);
    expect(masteredUnits).toEqual([1]);
    expect(correctUses).toBe(0);
    expect(getGrammarFocusTopic(masteredUnits).unit).toBe(2);
  });

  it('does not credit unit 2 while the tutor is still on unit 1', () => {
    const history = [
      { role: 'assistant' as const, content: 'a', grammarNote: { name: 'Unit 2: am / is / are' } },
      { role: 'assistant' as const, content: 'b', grammarNote: { name: 'Unit 2: am / is / are' } },
      { role: 'assistant' as const, content: 'c', grammarNote: { name: 'Unit 2: am / is / are' } },
    ];
    expect(replayGrammarProgress(history).masteredUnits).toEqual([]);
  });

  it('counts the clean uses of the new unit after a promotion', () => {
    const history = [
      { role: 'assistant' as const, content: 'a', grammarNote: { name: 'Unit 1: am / is / are' } },
      { role: 'assistant' as const, content: 'b', grammarNote: { name: 'Unit 1: am / is / are' } },
      { role: 'assistant' as const, content: 'c', grammarNote: { name: 'Unit 1: am / is / are' } },
      { role: 'assistant' as const, content: 'd', grammarNote: { name: 'Unit 2: am / is / are' } },
    ];
    const { masteredUnits, correctUses } = replayGrammarProgress(history);
    expect(masteredUnits).toEqual([1]);
    expect(correctUses).toBe(1);
  });
});
