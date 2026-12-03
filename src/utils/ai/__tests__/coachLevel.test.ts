import { describe, it, expect, vi, beforeEach } from 'vitest';

const callSelectedAIProvider = vi.fn();

vi.mock('../aiCore', () => ({
  callSelectedAIProvider: (...args: unknown[]) => callSelectedAIProvider(...args),
  callAI: (...args: unknown[]) => callSelectedAIProvider(...args),
  callDeepSeekAI: (...args: unknown[]) => callSelectedAIProvider(...args),
}));

import {
  buildCoachPrompts,
  normalizeCoachLevel,
  isBeginnerLevel,
  converseWithCoachStructured,
} from '../aiCoach';

describe('normalizeCoachLevel', () => {
  it('keeps valid CEFR codes', () => {
    expect(normalizeCoachLevel('A1')).toBe('A1');
    expect(normalizeCoachLevel('b2')).toBe('B2');
    expect(normalizeCoachLevel(' C1 ')).toBe('C1');
  });

  it('maps IELTS band strings to CEFR', () => {
    expect(normalizeCoachLevel('5.5')).toBe('B1');
    expect(normalizeCoachLevel('7.0')).toBe('B2');
    expect(normalizeCoachLevel('8.0')).toBe('C1');
    expect(normalizeCoachLevel('9.0')).toBe('C2');
    expect(normalizeCoachLevel('3.5')).toBe('A1');
  });

  it('handles the diagnostic band range format', () => {
    expect(normalizeCoachLevel('7.0 – 8.0')).toBe('B2');
    expect(normalizeCoachLevel('8.5 – 9.0')).toBe('C1');
  });

  it('falls back to A1 for unknown, empty or ZERO levels', () => {
    expect(normalizeCoachLevel(undefined)).toBe('A1');
    expect(normalizeCoachLevel(null)).toBe('A1');
    expect(normalizeCoachLevel('')).toBe('A1');
    expect(normalizeCoachLevel('ZERO')).toBe('A1');
    expect(normalizeCoachLevel('something-else')).toBe('A1');
  });

  it('never falls back to B2', () => {
    expect(normalizeCoachLevel(undefined)).not.toBe('B2');
    expect(normalizeCoachLevel('garbage')).not.toBe('B2');
  });
});

describe('isBeginnerLevel', () => {
  it('treats A1 and A2 as beginner tiers', () => {
    expect(isBeginnerLevel('A1')).toBe(true);
    expect(isBeginnerLevel('A2')).toBe(true);
    expect(isBeginnerLevel('B1')).toBe(false);
    expect(isBeginnerLevel('C2')).toBe(false);
  });
});

describe('buildCoachPrompts — user level reaches the system prompt', () => {
  it('puts "USER LEVEL: A1" in the prompt for an A1 learner', () => {
    const { systemPrompt } = buildCoachPrompts('Hello', [], 'en', 'gentle', null, 'A1');
    expect(systemPrompt).toContain('USER LEVEL: A1');
  });

  it('puts "USER LEVEL: B2" in the prompt for a B2 learner', () => {
    const { systemPrompt } = buildCoachPrompts('Hello', [], 'en', 'ielts', null, 'B2');
    expect(systemPrompt).toContain('USER LEVEL: B2');
  });

  it('defaults to A1 when no level is supplied', () => {
    const { systemPrompt } = buildCoachPrompts('Hello', [], 'en', 'gentle');
    expect(systemPrompt).toContain('USER LEVEL: A1');
    expect(systemPrompt).not.toContain('USER LEVEL: B2');
  });

  it('keeps the Japanese branch on JLPT wording', () => {
    const { systemPrompt } = buildCoachPrompts('こんにちは', [], 'ja', 'gentle', null, 'N3');
    expect(systemPrompt).toContain('USER LEVEL: N3 (JLPT)');
  });
});

describe('converseWithCoachStructured — level is forwarded, not dropped', () => {
  beforeEach(() => {
    callSelectedAIProvider.mockReset();
    callSelectedAIProvider.mockResolvedValue(
      JSON.stringify({
        language: 'en',
        reply: 'Nice to meet you. What is your name?',
        ttsText: 'Nice to meet you. What is your name?',
        romaji: '',
        correction: { hasError: false },
        vocabulary: [],
      }),
    );
  });

  it('sends "USER LEVEL: A1" to the provider for an A1 learner', async () => {
    await converseWithCoachStructured('Hello', [], 'en', 'gentle', undefined, null, 'A1');

    expect(callSelectedAIProvider).toHaveBeenCalledTimes(1);
    const systemPrompt = callSelectedAIProvider.mock.calls[0][1] as string;
    expect(systemPrompt).toContain('USER LEVEL: A1');
  });

  it('sends "USER LEVEL: B2" to the provider for a B2 learner', async () => {
    await converseWithCoachStructured('Hello', [], 'en', 'ielts', undefined, null, 'B2');

    const systemPrompt = callSelectedAIProvider.mock.calls[0][1] as string;
    expect(systemPrompt).toContain('USER LEVEL: B2');
  });

  it('never sends B2 when the level is unknown', async () => {
    await converseWithCoachStructured('Hello', [], 'en', 'gentle', undefined, null, undefined);

    const systemPrompt = callSelectedAIProvider.mock.calls[0][1] as string;
    expect(systemPrompt).toContain('USER LEVEL: A1');
    expect(systemPrompt).not.toContain('USER LEVEL: B2');
  });
});
