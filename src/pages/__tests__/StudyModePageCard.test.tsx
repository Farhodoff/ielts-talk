import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import StudyModePage from '../StudyModePage';

/**
 * The reported bug, end to end through the page: an English card must show the word
 * intact, must not offer a Japanese voice, and must put the example under the meaning
 * in smaller, muted type.
 */

const speakText = vi.fn();

vi.mock('@/context/IeltsTalkContext', () => {
  const data = {
    user: { id: 'u1', email: 't@e.com' },
    flashcards: [
      {
        id: 'card-accurate',
        subjectId: 'subj-en',
        front: 'Accurate (adj.)',
        back: "Aniq, to'g'ri, xatosiz",
        phonetic: '/\u02c8\u00e6k.j\u0259.r\u0259t/',
        exampleSentence: 'Scientists require accurate measurements.',
        exampleTranslation: 'Olimlar modellarni tekshirish uchun aniq o\u2019lchovlarga muhtoj.',
        interval: 0,
        repetitions: 0,
        easeFactor: 2.5,
        nextReviewDate: new Date(Date.now() - 3600000).toISOString(),
      },
    ],
    subjects: [{ id: 'subj-en', name: 'Academic Vocabulary' }],
    reviewFlashcard: vi.fn().mockResolvedValue(true),
    updateFlashcard: vi.fn(),
    deleteFlashcard: vi.fn(),
    loading: false,
  };
  return {
    useStudyData: () => data,
    useIeltsTalkData: () => data,
    useIeltsTalk: () => data,
    IeltsTalkProvider: ({ children }: { children: React.ReactNode }) => children,
  };
});

vi.mock('@/context/LanguageContext', () => ({
  useLanguage: () => ({ language: 'uz' }),
}));

vi.mock('@/utils/audioTts', () => ({
  speakText: (...args: unknown[]) => speakText(...args),
  stopAllAudio: vi.fn(),
}));

vi.mock('../../../hooks/use-toast', () => ({ toast: vi.fn() }));

vi.mock('../../../hooks/useTelegramWebApp', () => ({
  useTelegramWebApp: () => ({ isTelegram: false, initDataUnsafe: null }),
}));

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/study-mode/subj-en']}>
      <Routes>
        <Route path="/study-mode/:subjectId" element={<StudyModePage />} />
      </Routes>
    </MemoryRouter>,
  );

beforeEach(() => {
  speakText.mockClear();
});

describe('the accurate card on screen', () => {
  it('shows the whole word, not "ccurate"', async () => {
    renderPage();
    await screen.findByText('Accurate', {}, { timeout: 4000 });
    // no letter was eaten: the front reads "Accurate", never "ccurate"
    // the word is its own element; a missing first letter would make it "ccurate"
    const word = screen.getByText('Accurate');
    expect(word.textContent).toBe('Accurate');
    expect(screen.queryByText('ccurate')).toBeNull();
  });

  it('shows the part of speech small, under the word', async () => {
    renderPage();
    await screen.findByText('Accurate');
    const tag = await screen.findByText('adj.');
    // the tag sits in the small muted row under the word
    expect(tag.parentElement?.className).toContain('text-muted-foreground');
    expect(tag.parentElement?.className).toContain('text-[11px]');
  });

  it('shows the phonetic transcription', async () => {
    renderPage();
    const card = document.querySelector('[data-testid="study-card"]') as HTMLElement;
    await screen.findByText('Accurate');
    expect(card?.textContent).toContain('/\u02c8\u00e6k.j\u0259.r\u0259t/');
  });

  it('speaks English, not Japanese', async () => {
    renderPage();
    await screen.findByText('Accurate');
    // the front is rendered with the word only, so that is what gets spoken
    const wordNode = screen.getByText('Accurate');
    expect(wordNode.textContent).toBe('Accurate');
    const speakButtons = screen
      .getAllByRole('button')
      .filter((b) => (b.getAttribute('title') || '').includes('Talaffuz'));
    expect(speakButtons.length).toBeGreaterThan(0);
    fireEvent.click(speakButtons[0]);
    expect(speakText).toHaveBeenCalled();
    for (const call of speakText.mock.calls as Array<[string, string?]>) {
      expect(call[1]).not.toBe('ja-JP');
    }
  });

  it('does not offer the Japanese voice on an English deck', async () => {
    renderPage();
    await screen.findByText('Accurate');
    const header = document.body.textContent || '';
    expect(header).not.toContain('JP (Yapon)');
    expect(header).toContain('US');
    expect(header).toContain('UK');
  });
});

describe('the back of the card', () => {
  it('shows the Uzbek meaning intact', async () => {
    renderPage();
    await screen.findByText('Accurate');
    fireEvent.click(screen.getByText("Javobni ko'rish"));
    expect(await screen.findByText("Aniq, to'g'ri, xatosiz")).toBeTruthy();
    expect(screen.queryByText(/^niq,/)).toBeNull();
  });

  it('puts the example under the meaning in muted type', async () => {
    renderPage();
    await screen.findByText('Accurate');
    fireEvent.click(screen.getByText("Javobni ko'rish"));
    const example = await screen.findByText('Scientists require accurate measurements.');
    expect(example.className).toContain('text-muted-foreground');
    expect(example.className).not.toContain('font-semibold');
    // the wrapper sets the small size and the border above the example
    const row = example.parentElement as HTMLElement;
    expect(row.className).toContain('text-xs');
    expect(row.className).toContain('border-t');
  });

  it('shows the Uzbek example translation too', async () => {
    renderPage();
    await screen.findByText('Accurate');
    fireEvent.click(screen.getByText("Javobni ko'rish"));
    expect(await screen.findByText(/Olimlar modellarni tekshirish/)).toBeTruthy();
  });
});
