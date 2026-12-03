import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonSpeakingService, parseSpeakingFeedback } from '../LessonSpeakingService';
import { callSelectedAIProvider } from '../../utils/ai/aiCore';
import { LearningSignalService } from '../LearningSignalService';

vi.mock('../../utils/ai/aiCore', () => ({ callSelectedAIProvider: vi.fn() }));
vi.mock('../LearningSignalService', () => ({
  LearningSignalService: { recordSignalsBatch: vi.fn().mockResolvedValue(undefined) },
}));

const params = {
  userId: 'learner-one',
  lessonId: 'en-a1-u1-l1',
  questionId: 'introduction',
  question: 'Please introduce yourself.',
  objective: 'Introduce yourself.',
  level: 'A1',
  answer: 'I is a student.',
  inputMode: 'text' as const,
};
const feedback = {
  feedback: 'I bilan am ishlatiladi.',
  corrections: [{ original: 'I is', corrected: 'I am', explanation: 'I bilan am ishlatiladi.' }],
  retryPrompt: 'O‘zingiz haqingizda yana ayting.',
};

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

describe('Lesson speaking persistence and validation', () => {
  it('saves lesson-specific attempts and emits lesson-linked evidence once', async () => {
    vi.mocked(callSelectedAIProvider).mockResolvedValue(JSON.stringify(feedback));
    const first = await LessonSpeakingService.submit(params);
    const repeat = await LessonSpeakingService.submit(params);
    expect(repeat.id).toBe(first.id);
    expect(callSelectedAIProvider).toHaveBeenCalledTimes(1);
    expect(LessonSpeakingService.getSummary(params.userId)).toEqual({
      spokenAttempts: 0,
      writtenAttempts: 1,
      practisedLessons: 1,
      latestCorrections: 1,
    });
    expect(LessonSpeakingService.getSummary('another-user').writtenAttempts).toBe(0);
    expect(LessonSpeakingService.getAttempts(params.userId, params.lessonId)).toHaveLength(1);
    expect(LessonSpeakingService.getAttempts('another-user', params.lessonId)).toEqual([]);
    expect(LessonSpeakingService.getAttempts(params.userId, 'another-lesson')).toEqual([]);
    expect(LearningSignalService.recordSignalsBatch).toHaveBeenCalledWith([
      expect.objectContaining({
        lessonId: params.lessonId,
        userId: params.userId,
        activityType: 'writing',
        skill: 'writing',
      }),
    ]);
  });

  it('preserves a corrected retry without inventing audio scores', async () => {
    vi.mocked(callSelectedAIProvider)
      .mockResolvedValueOnce(JSON.stringify(feedback))
      .mockResolvedValueOnce(
        JSON.stringify({ ...feedback, corrections: [], feedback: 'Endi gap to‘g‘ri.' }),
      );
    await LessonSpeakingService.submit(params);
    await LessonSpeakingService.submit({ ...params, answer: 'I am a student.' });
    expect(LessonSpeakingService.getAttempts(params.userId, params.lessonId)).toHaveLength(2);
    const request = vi.mocked(callSelectedAIProvider).mock.calls[1];
    expect(JSON.parse(request[0]).previousAnswer).toBe(params.answer);
    expect(LessonSpeakingService.getAttempts(params.userId, params.lessonId)[1]).not.toHaveProperty(
      'pronunciationScore',
    );
  });

  it('rejects fabricated corrections and leaves saved progress untouched', async () => {
    vi.mocked(callSelectedAIProvider).mockResolvedValue(
      JSON.stringify({
        ...feedback,
        corrections: [{ ...feedback.corrections[0], original: 'She are' }],
      }),
    );
    await expect(LessonSpeakingService.submit(params)).rejects.toThrow();
    expect(LessonSpeakingService.getAttempts(params.userId, params.lessonId)).toEqual([]);
    expect(LearningSignalService.recordSignalsBatch).not.toHaveBeenCalled();
  });

  it('surfaces provider failures and rejects invalid feedback', async () => {
    vi.mocked(callSelectedAIProvider).mockRejectedValue(new Error('quota'));
    await expect(LessonSpeakingService.submit(params)).rejects.toThrow('quota');
    expect(() => parseSpeakingFeedback('{"feedback":"ok","corrections":null}')).toThrow();
    expect(() =>
      parseSpeakingFeedback(
        JSON.stringify({
          ...feedback,
          corrections: [feedback.corrections[0], feedback.corrections[0], feedback.corrections[0]],
        }),
      ),
    ).toThrow();
  });
});
