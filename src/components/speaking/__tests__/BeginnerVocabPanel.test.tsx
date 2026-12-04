import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BeginnerVocabPanel } from '../BeginnerVocabPanel';
import type { VocabPanelEntry } from '../../../utils/storage/vocabPanelStorage';

const word = (text: string, meaning = 'ma’no'): VocabPanelEntry => ({
  word: text,
  meaning,
  example: '',
  reading: '',
  addedAt: '2026-12-04T10:00:00.000Z',
});

describe('BeginnerVocabPanel', () => {
  it('renders nothing when there is nothing to show', () => {
    const { container } = render(
      <BeginnerVocabPanel words={[]} grammarNotes={[]} speakText={vi.fn()} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it('shows the panel title and the words', () => {
    render(
      <BeginnerVocabPanel
        words={[word('fine', 'yaxshi'), word('tired', 'charchagan')]}
        grammarNotes={[]}
        speakText={vi.fn()}
      />,
    );
    expect(screen.getByTestId('beginner-vocab-panel')).toBeTruthy();
    expect(screen.getByText("Yangi so'zlar")).toBeTruthy();
    expect(screen.getByText('fine')).toBeTruthy();
    expect(screen.getByText('tired')).toBeTruthy();
  });

  it('renders each word exactly once', () => {
    render(
      <BeginnerVocabPanel
        words={[word('fine'), word('tired')]}
        grammarNotes={[]}
        speakText={vi.fn()}
      />,
    );
    const list = screen.getByTestId('beginner-vocab-list');
    expect(list.querySelectorAll('[data-word]')).toHaveLength(2);
  });

  it('shows the Uzbek help and the ready English sentence', () => {
    render(
      <BeginnerVocabPanel
        words={[]}
        grammarNotes={[]}
        uzbekHelp="Ismingizni ayting."
        suggestedReply="My name is Ali."
        speakText={vi.fn()}
      />,
    );
    expect(screen.getByText('Ismingizni ayting.')).toBeTruthy();
    expect(screen.getByText('My name is Ali.')).toBeTruthy();
  });

  it('shows only the newest grammar note', () => {
    render(
      <BeginnerVocabPanel
        words={[]}
        grammarNotes={[
          { name: 'present simple', explanation: 'Ikkinchi', example: 'I work.' },
          { name: 'am / is / are', explanation: 'Birinchi', example: 'I am.' },
        ]}
        speakText={vi.fn()}
      />,
    );
    expect(screen.getByText('present simple')).toBeTruthy();
    expect(screen.queryByText('am / is / are')).toBeNull();
  });

  it('speaks a word when its speaker button is pressed', () => {
    const speakText = vi.fn();
    render(<BeginnerVocabPanel words={[word('fine')]} grammarNotes={[]} speakText={speakText} />);
    fireEvent.click(screen.getByLabelText('fine talaffuzi'));
    expect(speakText).toHaveBeenCalledWith('fine');
  });

  it('speaks the ready sentence when its speaker button is pressed', () => {
    const speakText = vi.fn();
    render(
      <BeginnerVocabPanel
        words={[]}
        grammarNotes={[]}
        suggestedReply="My name is Ali."
        speakText={speakText}
      />,
    );
    fireEvent.click(screen.getByLabelText('Gapni tinglash'));
    expect(speakText).toHaveBeenCalledWith('My name is Ali.');
  });

  it('copies the ready sentence', () => {
    const copyText = vi.fn();
    render(
      <BeginnerVocabPanel
        words={[]}
        grammarNotes={[]}
        suggestedReply="My name is Ali."
        speakText={vi.fn()}
        copyText={copyText}
      />,
    );
    fireEvent.click(screen.getByLabelText('Gapni nusxalash'));
    expect(copyText).toHaveBeenCalledWith('My name is Ali.');
  });

  it('clears the panel', () => {
    const onClear = vi.fn();
    render(
      <BeginnerVocabPanel
        words={[word('fine')]}
        grammarNotes={[]}
        speakText={vi.fn()}
        onClear={onClear}
      />,
    );
    fireEvent.click(screen.getByLabelText('Panelni tozalash'));
    expect(onClear).toHaveBeenCalled();
  });

  it('hides the body when collapsed', () => {
    render(
      <BeginnerVocabPanel
        words={[word('fine')]}
        grammarNotes={[]}
        speakText={vi.fn()}
        collapsed
        onToggleCollapsed={vi.fn()}
      />,
    );
    expect(screen.queryByText('fine')).toBeNull();
    expect(screen.getByText('Ochish')).toBeTruthy();
  });
});
