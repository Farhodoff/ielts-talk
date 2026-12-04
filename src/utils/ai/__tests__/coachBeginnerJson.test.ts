import { describe, it, expect } from 'vitest';
import { parseCoachResponse } from '../aiCoach';

const json = (payload: Record<string, unknown>) => JSON.stringify(payload);

describe('parseCoachResponse — beginner extras', () => {
  it('reads uzbekHelp, suggestedReply and grammarNote from a clean JSON reply', () => {
    const parsed = parseCoachResponse(
      json({
        language: 'en',
        reply: 'Hello! How are you today?',
        ttsText: 'Hello! How are you today?',
        romaji: '',
        correction: { hasError: false },
        vocabulary: [{ word: 'fine', reading: '', meaning: 'yaxshi', example: 'I am fine.' }],
        uzbekHelp: 'Salom demoqchi bo‘lsangiz: Hello!',
        suggestedReply: 'Hello! I am fine, thank you.',
        grammarNote: {
          name: 'am / is / are',
          explanation: 'I bilan "am" ishlatiladi.',
          example: 'I am a student.',
        },
      }),
      'en',
    );

    expect(parsed.reply).toBe('Hello! How are you today?');
    expect(parsed.uzbekHelp).toBe('Salom demoqchi bo‘lsangiz: Hello!');
    expect(parsed.suggestedReply).toBe('Hello! I am fine, thank you.');
    expect(parsed.grammarNote).toEqual({
      name: 'am / is / are',
      explanation: 'I bilan "am" ishlatiladi.',
      example: 'I am a student.',
    });
    expect(parsed.vocabulary).toHaveLength(1);
  });

  it('keeps reply and ttsText English when Uzbek help is present', () => {
    const parsed = parseCoachResponse(
      json({
        language: 'en',
        reply: 'Nice to meet you! What is your name?',
        ttsText: 'Nice to meet you! What is your name?',
        uzbekHelp: 'O‘zingizni tanishtiring.',
        suggestedReply: 'My name is Ali.',
      }),
      'en',
    );

    expect(parsed.reply).not.toMatch(/[а-яА-Я]/);
    expect(parsed.uzbekHelp).toContain('tanishtiring');
    // The Uzbek help must never leak into the spoken text.
    expect(parsed.ttsText).not.toContain('tanishtiring');
  });

  it('survives a reply with no beginner fields at all', () => {
    const parsed = parseCoachResponse(
      json({ language: 'en', reply: 'Sure! Tell me more.', ttsText: 'Sure! Tell me more.' }),
      'en',
    );
    expect(parsed.reply).toBe('Sure! Tell me more.');
    expect(parsed.uzbekHelp).toBe('');
    expect(parsed.suggestedReply).toBe('');
    expect(parsed.grammarNote).toBeNull();
  });

  it('survives grammarNote sent as a string instead of an object', () => {
    const parsed = parseCoachResponse(
      json({
        language: 'en',
        reply: 'Good job!',
        ttsText: 'Good job!',
        grammarNote: 'am / is / are',
      }),
      'en',
    );
    expect(parsed.reply).toBe('Good job!');
    expect(parsed.grammarNote).toBeNull();
  });

  it('keeps only the first entry when grammarNote arrives as an array', () => {
    const parsed = parseCoachResponse(
      json({
        language: 'en',
        reply: 'Good job!',
        ttsText: 'Good job!',
        grammarNote: [
          { name: 'am / is / are', explanation: 'Birinchi', example: 'I am here.' },
          { name: 'present simple', explanation: 'Ikkinchi', example: 'I work.' },
        ],
      }),
      'en',
    );
    expect(parsed.grammarNote?.name).toBe('am / is / are');
  });

  it('drops an empty grammarNote object', () => {
    const parsed = parseCoachResponse(
      json({ language: 'en', reply: 'Ok!', ttsText: 'Ok!', grammarNote: {} }),
      'en',
    );
    expect(parsed.grammarNote).toBeNull();
  });

  it('recovers the beginner fields from broken JSON', () => {
    // Trailing comma + missing closing brace: JSON.parse fails, regex path must work.
    const broken =
      '{"language":"en","reply":"Hello! What is your name?","ttsText":"Hello! What is your name?",' +
      '"uzbekHelp":"Ismingizni ayting.","suggestedReply":"My name is Ali.",' +
      '"grammarNote":{"name":"am / is / are","explanation":"I bilan am.","example":"I am Ali."},}';
    const parsed = parseCoachResponse(broken, 'en');

    expect(parsed.reply).toBe('Hello! What is your name?');
    expect(parsed.uzbekHelp).toBe('Ismingizni ayting.');
    expect(parsed.suggestedReply).toBe('My name is Ali.');
    expect(parsed.grammarNote?.name).toBe('am / is / are');
  });

  it('never shows raw JSON as the reply when the payload is empty', () => {
    const parsed = parseCoachResponse('', 'en');
    expect(parsed.reply).toBeTruthy();
    expect(parsed.reply.startsWith('{')).toBe(false);
    expect(parsed.uzbekHelp).toBe('');
    expect(parsed.grammarNote).toBeNull();
  });

  it('never shows raw JSON as the reply when the payload is garbage', () => {
    const parsed = parseCoachResponse('<<<not json at all>>>', 'en');
    expect(parsed.reply).toBeTruthy();
    expect(parsed.reply.startsWith('{')).toBe(false);
  });

  it('does not break when vocabulary is a string', () => {
    const parsed = parseCoachResponse(
      json({ language: 'en', reply: 'Hi!', ttsText: 'Hi!', vocabulary: 'fine' }),
      'en',
    );
    expect(parsed.reply).toBe('Hi!');
    expect(parsed.vocabulary).toEqual([]);
  });

  it('caps a runaway uzbekHelp instead of passing it through whole', () => {
    const long = 'a'.repeat(2000);
    const parsed = parseCoachResponse(
      json({ language: 'en', reply: 'Hi!', ttsText: 'Hi!', uzbekHelp: long }),
      'en',
    );
    expect((parsed.uzbekHelp ?? '').length).toBeLessThanOrEqual(400);
  });
});

describe('parseCoachResponse — Japanese is unaffected', () => {
  it('still parses a Japanese reply with no beginner fields', () => {
    const parsed = parseCoachResponse(
      json({
        language: 'ja',
        reply: 'こんにちは！お元気ですか？',
        ttsText: 'こんにちは！お元気ですか？',
        romaji: 'Konnichiwa! Ogenki desu ka?',
      }),
      'ja',
    );
    expect(parsed.language).toBe('ja');
    expect(parsed.reply).toContain('こんにちは');
    expect(parsed.romaji).toContain('Konnichiwa');
    expect(parsed.grammarNote).toBeNull();
  });
});

describe('the two-word cap is enforced, not just requested', () => {
  const fourWords = JSON.stringify({
    reply: 'Hello! How are you?',
    ttsText: 'Hello! How are you?',
    vocabulary: [
      { word: 'fine', meaning: 'yaxshi', example: 'I am fine.' },
      { word: 'tired', meaning: 'charchagan', example: 'I am tired.' },
      { word: 'happy', meaning: 'xursand', example: 'I am happy.' },
      { word: 'sad', meaning: 'xafa', example: 'I am sad.' },
    ],
    grammarNote: { name: 'am / is / are', explanation: 'I bilan am.', example: 'I am Ali.' },
  });

  it('keeps only two words for an A1 learner', () => {
    const parsed = parseCoachResponse(fourWords, 'en', 'A1');
    expect(parsed.vocabulary ?? []).toHaveLength(2);
    expect((parsed.vocabulary ?? []).map((v) => v.word)).toEqual(['fine', 'tired']);
  });

  it('keeps only two words for an A2 learner', () => {
    expect(parseCoachResponse(fourWords, 'en', 'A2').vocabulary ?? []).toHaveLength(2);
  });

  it('keeps all four for a B2 learner', () => {
    expect(parseCoachResponse(fourWords, 'en', 'B2').vocabulary ?? []).toHaveLength(4);
  });

  it('keeps all four when no level is given', () => {
    expect(parseCoachResponse(fourWords, 'en').vocabulary ?? []).toHaveLength(4);
  });

  it('never returns more than one grammar note', () => {
    const parsed = parseCoachResponse(fourWords, 'en', 'A1');
    expect(parsed.grammarNote).not.toBeNull();
    expect(Array.isArray(parsed.grammarNote)).toBe(false);
  });
});
