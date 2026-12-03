import { describe, it, expect, beforeEach, vi } from 'vitest';
import { buildCoachPrompts } from '../aiCoach';
import { ErrorVaultService } from '../../../services/ErrorVaultService';

const USER_A = 'user-a-1111';
const USER_B = 'user-b-2222';

const logMistake = (userId: string, verbatim: string, correction: string) => {
  ErrorVaultService.logErrors(
    [
      {
        verbatim,
        correction,
        explanation: 'test mistake',
        category: 'grammar',
        language: 'en',
      },
    ],
    userId,
  );
};

describe('getWeakItemsPromptSnippet — user isolation', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('only includes the mistakes of the user passed in', () => {
    logMistake(USER_A, 'I goes to school', 'I go to school');
    logMistake(USER_B, 'She don`t know', "She doesn't know");

    const promptA = buildCoachPrompts('Hi', [], 'en', 'gentle', null, 'A1', USER_A).systemPrompt;
    const promptB = buildCoachPrompts('Hi', [], 'en', 'gentle', null, 'A1', USER_B).systemPrompt;

    expect(promptA).toContain('I goes to school');
    expect(promptA).not.toContain('She don`t know');

    expect(promptB).toContain('She don`t know');
    expect(promptB).not.toContain('I goes to school');
  });

  it('does not leak another user through the shared user cache', () => {
    // Simulate a stale cache left by a previous account on this device.
    localStorage.setItem('ielts_talk_user_cache', JSON.stringify({ id: USER_A }));
    logMistake(USER_A, 'He have a car', 'He has a car');

    const promptB = buildCoachPrompts('Hi', [], 'en', 'gentle', null, 'A1', USER_B).systemPrompt;

    expect(promptB).not.toContain('He have a car');
  });

  it('gives a guest prompt no logged-in user mistakes', () => {
    localStorage.setItem('ielts_talk_user_cache', JSON.stringify({ id: USER_A }));
    logMistake(USER_A, 'They was happy', 'They were happy');

    const guestPrompt = buildCoachPrompts('Hi', [], 'en', 'gentle', null, 'A1').systemPrompt;

    expect(guestPrompt).not.toContain('They was happy');
  });

  it('keeps the remediation block when the owner has mistakes', () => {
    logMistake(USER_A, 'I am agree', 'I agree');

    const prompt = buildCoachPrompts('Hi', [], 'en', 'gentle', null, 'A1', USER_A).systemPrompt;

    expect(prompt).toContain('RE-TESTING WEAKNESSES');
    expect(prompt).toContain('I am agree');
  });

  it('filters by language as well as by user', () => {
    logMistake(USER_A, 'I goes to school', 'I go to school');

    const jaPrompt = buildCoachPrompts(
      'こんにちは',
      [],
      'ja',
      'gentle',
      null,
      'N5',
      USER_A,
    ).systemPrompt;

    expect(jaPrompt).not.toContain('I goes to school');
  });
});
