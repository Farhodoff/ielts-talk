import { describe, it, expect, beforeEach } from 'vitest';
import {
  CoachHistoryStorage,
  COACH_HISTORY_MAX_MESSAGES,
  getCoachHistoryKey,
  trimCoachHistory,
  PersistedCoachMessage,
} from '../coachHistoryStorage';

const makeMessages = (count: number): PersistedCoachMessage[] =>
  Array.from({ length: count }, (_, i) => ({
    role: i % 2 === 0 ? ('user' as const) : ('assistant' as const),
    content: `message ${i + 1}`,
    timestamp: '10:00',
  }));

describe('T8 — coach conversation survives a page refresh', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('caps history at 50 messages', () => {
    expect(COACH_HISTORY_MAX_MESSAGES).toBe(50);
  });

  it('saves and restores the conversation', () => {
    const messages = makeMessages(6);
    expect(CoachHistoryStorage.save(messages, 'user-a', 'en')).toBe(true);

    const restored = CoachHistoryStorage.load('user-a', 'en');
    expect(restored).toHaveLength(6);
    expect(restored.map((m) => m.content)).toEqual(messages.map((m) => m.content));
    expect(restored[0].role).toBe('user');
    expect(restored[1].role).toBe('assistant');
  });

  it('keeps only the last 50 messages when more are saved', () => {
    const messages = makeMessages(80);
    CoachHistoryStorage.save(messages, 'user-a', 'en');

    const restored = CoachHistoryStorage.load('user-a', 'en');
    expect(restored).toHaveLength(50);
    expect(restored[0].content).toBe('message 31');
    expect(restored[49].content).toBe('message 80');
  });

  it('keeps each user in a separate bucket', () => {
    CoachHistoryStorage.save(makeMessages(3), 'user-a', 'en');
    CoachHistoryStorage.save([{ role: 'user', content: 'b-only message' }], 'user-b', 'en');

    expect(CoachHistoryStorage.load('user-a', 'en').map((m) => m.content)).toEqual([
      'message 1',
      'message 2',
      'message 3',
    ]);
    expect(CoachHistoryStorage.load('user-b', 'en').map((m) => m.content)).toEqual([
      'b-only message',
    ]);
  });

  it('keeps each language in a separate bucket', () => {
    CoachHistoryStorage.save([{ role: 'user', content: 'english' }], 'user-a', 'en');
    CoachHistoryStorage.save([{ role: 'user', content: 'japanese' }], 'user-a', 'ja');

    expect(CoachHistoryStorage.load('user-a', 'en')[0].content).toBe('english');
    expect(CoachHistoryStorage.load('user-a', 'ja')[0].content).toBe('japanese');
  });

  it('falls back to a guest bucket when there is no user', () => {
    CoachHistoryStorage.save([{ role: 'user', content: 'guest turn' }], null, 'en');

    expect(getCoachHistoryKey(null, 'en')).toContain('guest');
    expect(CoachHistoryStorage.load(null, 'en')[0].content).toBe('guest turn');
    expect(CoachHistoryStorage.load('user-a', 'en')).toHaveLength(0);
  });

  it('returns an empty list when nothing was ever stored', () => {
    expect(CoachHistoryStorage.load('never-seen', 'en')).toEqual([]);
  });

  it('survives a corrupt payload instead of throwing', () => {
    window.localStorage.setItem(getCoachHistoryKey('user-a', 'en'), '{not json');
    expect(CoachHistoryStorage.load('user-a', 'en')).toEqual([]);
  });

  it('drops malformed entries but keeps the valid ones', () => {
    const mixed = [
      { role: 'user', content: 'good one' },
      { role: 'system', content: 'wrong role' },
      { role: 'assistant' },
      { role: 'assistant', content: 'good two' },
    ] as unknown as PersistedCoachMessage[];

    const trimmed = trimCoachHistory(mixed);
    expect(trimmed.map((m) => m.content)).toEqual(['good one', 'good two']);
  });

  it('clears the stored conversation', () => {
    CoachHistoryStorage.save(makeMessages(4), 'user-a', 'en');
    CoachHistoryStorage.clear('user-a', 'en');
    expect(CoachHistoryStorage.load('user-a', 'en')).toEqual([]);
  });

  it('does not throw when localStorage is unavailable', () => {
    const original = Object.getOwnPropertyDescriptor(window, 'localStorage');

    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('SecurityError: storage denied');
      },
    });

    expect(() => CoachHistoryStorage.save(makeMessages(2), 'user-a', 'en')).not.toThrow();
    expect(CoachHistoryStorage.load('user-a', 'en')).toEqual([]);
    expect(() => CoachHistoryStorage.clear('user-a', 'en')).not.toThrow();

    if (original) {
      Object.defineProperty(window, 'localStorage', original);
    }
  });

  it('round-trips a message with correction and translation fields', () => {
    const rich: PersistedCoachMessage = {
      role: 'assistant',
      content: 'You said it well.',
      timestamp: '10:05',
      translation: 'Yaxshi aytdingiz.',
      ttsText: 'You said it well.',
      correction: { hasError: true, original: 'I go', corrected: 'I went' },
    };

    CoachHistoryStorage.save([rich], 'user-a', 'en');
    const restored = CoachHistoryStorage.load('user-a', 'en')[0];

    expect(restored.translation).toBe('Yaxshi aytdingiz.');
    expect(restored.correction).toEqual({ hasError: true, original: 'I go', corrected: 'I went' });
  });
});
