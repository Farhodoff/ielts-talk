/**
 * "Yangi so'zlar" — the panel under the chat that collects what the tutor taught.
 *
 * It reads from `VocabPanelStorage`, so a page refresh keeps the words, and it never
 * shows the same word twice. Uzbek help and the ready-to-say sentence from the last
 * beginner turn sit at the top, because that is what a stuck learner needs first.
 */
import React from 'react';
import { Volume2, BookOpen, Sparkles, Trash2, Copy } from 'lucide-react';
import type { CoachGrammarNote } from './speakingTypes';
import type { VocabPanelEntry } from '../../utils/storage/vocabPanelStorage';

interface BeginnerVocabPanelProps {
  words: VocabPanelEntry[];
  grammarNotes: CoachGrammarNote[];
  /** Uzbek help from the latest beginner turn, when there is one. */
  uzbekHelp?: string;
  /** Ready English sentence the learner can copy and say. */
  suggestedReply?: string;
  /** Speaks an English word or sentence. */
  speakText: (text: string) => void;
  /** Copies text to the clipboard. */
  copyText?: (text: string) => void;
  /** Clears the panel. */
  onClear?: () => void;
  /** True when the panel is collapsed. */
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
}

export const BeginnerVocabPanel: React.FC<BeginnerVocabPanelProps> = ({
  words,
  grammarNotes,
  uzbekHelp,
  suggestedReply,
  speakText,
  copyText,
  onClear,
  collapsed = false,
  onToggleCollapsed,
}) => {
  const hasHelp = Boolean(uzbekHelp?.trim() || suggestedReply?.trim());
  const isEmpty = words.length === 0 && grammarNotes.length === 0 && !hasHelp;

  if (isEmpty) return null;

  return (
    <section
      aria-label="Yangi so'zlar"
      data-testid="beginner-vocab-panel"
      className="mx-3 mb-2 rounded-xl border border-border/60 bg-muted/40 p-2.5 backdrop-blur-sm md:mx-5"
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          <Sparkles size={12} className="text-amber-500" />
          <span>Yangi so'zlar</span>
          {words.length > 0 && (
            <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-600 dark:text-amber-400">
              {words.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-rose-500"
              title="Panelni tozalash"
              aria-label="Panelni tozalash"
            >
              <Trash2 size={12} />
            </button>
          )}
          {onToggleCollapsed && (
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="cursor-pointer rounded-md px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-expanded={!collapsed}
            >
              {collapsed ? 'Ochish' : 'Yig' + 'ish'}
            </button>
          )}
        </div>
      </header>

      {!collapsed && (
        <div className="mt-2 space-y-2">
          {/* Uzbek help + ready sentence: the beginner's first need. */}
          {hasHelp && (
            <div className="rounded-lg border border-sky-500/25 bg-sky-500/10 p-2">
              {uzbekHelp?.trim() && (
                <p className="text-xs leading-relaxed text-sky-700 dark:text-sky-300">
                  {uzbekHelp.trim()}
                </p>
              )}
              {suggestedReply?.trim() && (
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-foreground">
                    {suggestedReply.trim()}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(suggestedReply.trim())}
                    className="cursor-pointer rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-amber-400"
                    title="Talaffuzini tinglash"
                    aria-label="Gapni tinglash"
                  >
                    <Volume2 size={12} />
                  </button>
                  {copyText && (
                    <button
                      type="button"
                      onClick={() => copyText(suggestedReply.trim())}
                      className="cursor-pointer rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      title="Nusxa olish"
                      aria-label="Gapni nusxalash"
                    >
                      <Copy size={12} />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Grammar note: at most one per reply. */}
          {grammarNotes.length > 0 && (
            <div className="rounded-lg border border-violet-500/25 bg-violet-500/10 p-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                <BookOpen size={11} />
                <span>Grammatika</span>
              </div>
              {grammarNotes.slice(0, 1).map((note, idx) => (
                <div key={`${note.name}-${idx}`} className="mt-1 space-y-0.5">
                  {note.name && (
                    <p className="text-xs font-semibold text-foreground">{note.name}</p>
                  )}
                  {note.explanation && (
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      {note.explanation}
                    </p>
                  )}
                  {note.example && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] italic text-foreground/80">{note.example}</span>
                      <button
                        type="button"
                        onClick={() => speakText(note.example)}
                        className="cursor-pointer rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-amber-400"
                        title="Misolni tinglash"
                        aria-label="Misolni tinglash"
                      >
                        <Volume2 size={11} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Words, newest first, no duplicates. */}
          {words.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" data-testid="beginner-vocab-list">
              {words.map((entry) => (
                <li
                  key={entry.word}
                  data-word={entry.word}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-2 py-1 text-xs"
                >
                  <span className="font-bold text-foreground">{entry.word}</span>
                  {entry.reading && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      ({entry.reading})
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => speakText(entry.reading || entry.word)}
                    className="cursor-pointer rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-amber-400"
                    title="Talaffuzini tinglash"
                    aria-label={`${entry.word} talaffuzi`}
                  >
                    <Volume2 size={11} />
                  </button>
                  {entry.meaning && (
                    <span className="text-[11px] text-muted-foreground">• {entry.meaning}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
};

export default BeginnerVocabPanel;
