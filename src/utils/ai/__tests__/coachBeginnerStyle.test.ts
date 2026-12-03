import { describe, it, expect } from 'vitest';
import { buildCoachPrompts } from '../aiCoach';

const build = (level: string, persona = 'roast', language: 'en' | 'ja' = 'en') =>
  buildCoachPrompts('I go to school yesterday', [], language, persona, null, level).systemPrompt;

describe('A1/A2 beginner tutor style', () => {
  it('switches the roast persona to the gentle tutor for A1', () => {
    const prompt = build('A1', 'roast');
    expect(prompt).toContain('Sarah, kind and encouraging ESL tutor');
    expect(prompt).not.toContain('Gordon, an uncompromisingly brutal');
  });

  it('switches the roast persona to the gentle tutor for A2', () => {
    const prompt = build('A2', 'roast');
    expect(prompt).toContain('Sarah, kind and encouraging ESL tutor');
    expect(prompt).not.toContain('Gordon, an uncompromisingly brutal');
  });

  it('keeps the roast persona for B2', () => {
    const prompt = build('B2', 'roast');
    expect(prompt).toContain('Gordon, an uncompromisingly brutal');
    expect(prompt).not.toContain('Sarah, kind and encouraging ESL tutor');
  });

  it('keeps an explicitly chosen gentle persona for B2', () => {
    const prompt = build('B2', 'gentle');
    expect(prompt).toContain('Sarah, kind and encouraging ESL tutor');
  });

  it('adds the beginner mode block for A1 and A2 only', () => {
    expect(build('A1')).toContain('BEGINNER MODE (A1');
    expect(build('A2')).toContain('BEGINNER MODE (A2');
    expect(build('B1')).not.toContain('BEGINNER MODE');
    expect(build('B2')).not.toContain('BEGINNER MODE');
  });

  it('asks for short simple sentences and one question per message', () => {
    const prompt = build('A1');
    expect(prompt).toMatch(/SHORT, SIMPLE sentences/i);
    expect(prompt).toMatch(/EXACTLY ONE question per message/i);
  });

  it('requires the correction explanation in Uzbek for beginners', () => {
    const prompt = build('A1');
    expect(prompt).toMatch(/explanation.*UZBEK/i);
    expect(prompt).toContain('o‘zbekcha izoh');
  });

  it('does not ask for an Uzbek explanation at B2', () => {
    const prompt = build('B2');
    expect(prompt).not.toContain('o‘zbekcha izoh');
    expect(prompt).toContain('Brief grammar or vocabulary explanation');
  });

  it('keeps reply and ttsText in English for beginners', () => {
    const prompt = build('A1');
    expect(prompt).toMatch(/"reply" and "ttsText" stay 100% English/i);
    expect(prompt).toContain('"language": "en"');
  });

  it('forbids roasting at beginner level', () => {
    const prompt = build('A1', 'roast');
    expect(prompt).toMatch(/Do NOT use sarcasm, roasting/i);
  });
});

describe('Japanese mode is untouched by the beginner rules', () => {
  it('keeps the Japanese persona and JLPT wording for N5', () => {
    const prompt = build('N5', 'roast', 'ja');
    expect(prompt).toContain('USER LEVEL: N5 (JLPT)');
    expect(prompt).not.toContain('BEGINNER MODE');
    // Japanese roast sensei stays as-is
    expect(prompt).toContain('鬼先生');
  });

  it('never applies the English beginner block to Japanese', () => {
    const prompt = build('A1', 'gentle', 'ja');
    expect(prompt).not.toContain('BEGINNER MODE');
    expect(prompt).toContain('ケン先生');
  });
});
