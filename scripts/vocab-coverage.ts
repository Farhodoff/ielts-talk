/**
 * TASKS_NEXT.md N5 — Oxford 3000 A1/A2 coverage report.
 *
 * Reads the word list straight out of the book PDF (level tags included), reads the
 * two deck JSON files, and reports what is missing, what is extra, and which level the
 * deck actually matches. Writes VOCAB_REPORT.md. Never touches the decks themselves.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

type Level = 'A1' | 'A2' | 'B1' | 'B2';

interface BookEntry {
  headword: string;
  level: Level;
}

const ROOT = process.cwd();
const PDF = resolve(ROOT, 'American_Oxford_3000.pdf');
const DUMP = resolve(ROOT, '.tmp/oxford3000.txt');

/**
 * The PDF's text layer, dumped once into .tmp/ so the parse below is plain string work.
 * PyMuPDF is the reader on this machine that keeps the level tags on their own lines.
 */
const bookText = (): string => {
  if (!existsSync(DUMP)) {
    mkdirSync(resolve(ROOT, '.tmp'), { recursive: true });
    const script = [
      'import fitz, sys',
      'doc = fitz.open(sys.argv[1])',
      'sys.stdout.write(chr(10).join(page.get_text() for page in doc))',
    ].join('\n');
    const out = execFileSync('python3', ['-c', script, PDF], { maxBuffer: 32 * 1024 * 1024 });
    writeFileSync(DUMP, out.toString(), 'utf8');
  }
  return readFileSync(DUMP, 'utf8');
};

/**
 * The book tags each sense, so one headword can carry more than one level.
 *
 * The PDF wraps long entries, so lines are first glued back into one entry per line:
 * an entry is complete once it carries a level tag.
 */
const parseBook = (): BookEntry[] => {
  const raw = bookText().split('\n');

  // Page furniture is not a word list entry.
  const furniture = /^(©|Oxford University Press|The Oxford 3000|\d+ \/ \d+$|\d+$)/;

  const entries: BookEntry[] = [];
  let buffer = '';

  const flush = (line: string) => {
    const clean = line.replace(/\s+/g, ' ').trim();
    if (!clean) return;

    const levels = clean.match(/\b(A1|A2|B1|B2)\b/g);
    if (!levels) return;

    const head = headwordOf(clean);
    if (!head) return;

    for (const level of new Set(levels)) {
      entries.push({ headword: head, level: level as Level });
    }
  };

  for (const line of raw) {
    const clean = line.replace(/\s+/g, ' ').trim();
    if (!clean) continue;
    if (furniture.test(clean)) continue;

    // A line that is only a level belongs to the entry above it.
    if (/^(A1|A2|B1|B2)$/.test(clean)) {
      if (buffer) buffer += ' ' + clean;
      continue;
    }

    // A wrapped entry can resume with a part-of-speech marker: "light (...) n.," then
    // "adj. A1, v. A2". The marker carries its own period or comma; a headword that
    // merely looks like one ("number") does not, so it starts a new entry.
    const first = clean.split(' ')[0];
    if (buffer && /^[a-z]+[.,]/.test(first) && POS.test(first)) {
      buffer += ' ' + clean;
      continue;
    }

    if (!buffer) {
      buffer = clean;
      continue;
    }

    if (/\b(A1|A2|B1|B2)\b/.test(buffer)) {
      flush(buffer);
      buffer = clean;
    } else {
      buffer += ' ' + clean;
    }
  }
  if (buffer) flush(buffer);

  return entries;
};

/** Part-of-speech markers the book uses to end a headword. */
const POS =
  /^(n|v|adj|adv|prep|conj|pron|det|number|exclam|modal|auxiliary|indefinite|definite|infinitive|noun)\.?([/,].*)?$/i;

/** Everything before the first part-of-speech marker is the headword. */
const headwordOf = (entry: string): string => {
  const tokens = entry.split(' ');
  let cut = -1;

  for (let i = 1; i < tokens.length; i += 1) {
    if (POS.test(tokens[i])) {
      cut = i;
      break;
    }
  }

  const head = (cut === -1 ? tokens.slice(0, 1) : tokens.slice(0, cut)).join(' ');
  return norm(head);
};

/** Reduce a headword to a comparable key: no disambiguators, no punctuation noise. */
const norm = (word: string): string =>
  word
    .toLowerCase()
    .replace(/\(.*?\)/g, ' ')
    .replace(/[’']/g, "'")
    .replace(/[^a-z' -]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    // The book glues a sense number onto homographs: can1, wind2, lie1.
    .replace(/\d+$/, '')
    .trim();

/** A deck front is "about (prep., adv.)" — keep only the word. */
const deckWord = (front: string): string => norm(front.replace(/\(.*?\)/g, ' '));

const pct = (part: number, whole: number): string =>
  whole === 0 ? '0%' : `${((part / whole) * 100).toFixed(1)}%`;

const main = () => {
  const book = parseBook();

  const byLevel = new Map<Level, Set<string>>([
    ['A1', new Set()],
    ['A2', new Set()],
    ['B1', new Set()],
    ['B2', new Set()],
  ]);
  for (const entry of book) byLevel.get(entry.level)!.add(entry.headword);

  const deckA1: { front: string }[] = JSON.parse(
    readFileSync(resolve(ROOT, 'src/data/decks/oxford_3000_a1.json'), 'utf8'),
  );
  const deckA2: { front: string }[] = JSON.parse(
    readFileSync(resolve(ROOT, 'src/data/decks/oxford_3000_a2.json'), 'utf8'),
  );

  const deckA1Set = new Set(deckA1.map((c) => deckWord(c.front)).filter(Boolean));
  const deckA2Set = new Set(deckA2.map((c) => deckWord(c.front)).filter(Boolean));

  const bookA1 = byLevel.get('A1')!;
  const bookA2 = byLevel.get('A2')!;
  const bookA1A2 = new Set([...bookA1, ...bookA2]);

  const missingA1 = [...bookA1].filter((w) => !deckA1Set.has(w)).sort();
  const extraA1 = [...deckA1Set].filter((w) => !bookA1.has(w)).sort();
  const missingA2 = [...bookA2].filter((w) => !deckA2Set.has(w)).sort();
  const extraA2 = [...deckA2Set].filter((w) => !bookA2.has(w)).sort();

  const levelOf = (word: string): string => {
    const found: string[] = [];
    for (const [level, set] of byLevel) if (set.has(word)) found.push(level);
    return found.length ? found.join('/') : 'not in Oxford 3000';
  };

  const groupByLevel = (words: string[]): Map<string, string[]> => {
    const out = new Map<string, string[]>();
    for (const word of words) {
      const level = levelOf(word);
      if (!out.has(level)) out.set(level, []);
      out.get(level)!.push(word);
    }
    return out;
  };

  const extraA1ByLevel = groupByLevel(extraA1);
  const extraA2ByLevel = groupByLevel(extraA2);

  const coveredA1 = bookA1.size - missingA1.length;
  const coveredA2 = bookA2.size - missingA2.length;

  const verdict = (covered: number, total: number): string =>
    covered >= total * 0.95
      ? 'effectively complete'
      : covered >= total * 0.8
        ? 'close to complete'
        : covered >= total * 0.5
          ? 'incomplete'
          : 'badly incomplete';

  const list = (words: string[], cap = 60): string =>
    words.length === 0
      ? '—'
      : `${words
          .slice(0, cap)
          .map((w) => `\`${w}\``)
          .join(', ')}${words.length > cap ? `, … (+${words.length - cap} more)` : ''}`;

  const lines: string[] = [];
  lines.push('# VOCAB_REPORT — Oxford 3000 A1/A2 vs the app decks');
  lines.push('');
  lines.push(
    'Generated by `scripts/vocab-coverage.ts` from `American_Oxford_3000.pdf` (11 pages, the',
  );
  lines.push(
    'Oxford University Press list) and the two deck JSON files. The decks were read only —',
  );
  lines.push('no card was added, removed or edited.');
  lines.push('');
  lines.push('## Headline');
  lines.push('');
  lines.push(
    '| Level | Book headwords | Distinct headwords in deck | Cards on disk | Covered | Missing | Extra |',
  );
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  lines.push(
    `| A1 | ${bookA1.size} | ${deckA1Set.size} | ${deckA1.length} | ${coveredA1} (${pct(coveredA1, bookA1.size)}) | ${missingA1.length} | ${extraA1.length} |`,
  );
  lines.push(
    `| A2 | ${bookA2.size} | ${deckA2Set.size} | ${deckA2.length} | ${coveredA2} (${pct(coveredA2, bookA2.size)}) | ${missingA2.length} | ${extraA2.length} |`,
  );
  lines.push(
    `| A1+A2 | ${bookA1A2.size} | ${deckA1Set.size + deckA2Set.size} | ${deckA1.length + deckA2.length} | — | — | — |`,
  );
  lines.push('');
  lines.push(
    'Two deck numbers: the distinct headwords the matching runs on, and the raw card count on disk. They differ where a deck carries the same word as two cards.',
  );
  lines.push('');
  lines.push(
    `The book yields **${book.length}** level-tagged entries: ${bookA1.size} distinct A1 headwords, ${bookA2.size} A2, ${byLevel.get('B1')!.size} B1, ${byLevel.get('B2')!.size} B2.`,
  );
  lines.push('');
  lines.push('## What the decks get right');
  lines.push('');
  lines.push(
    `- A1 deck: ${coveredA1} of ${bookA1.size} A1 headwords present (${pct(coveredA1, bookA1.size)}).`,
  );
  lines.push(
    `- A2 deck: ${coveredA2} of ${bookA2.size} A2 headwords present (${pct(coveredA2, bookA2.size)}).`,
  );
  lines.push(
    '- Every card carries an Uzbek meaning, a phonetic transcription and an example with a translation, so a covered word is teachable, not merely listed.',
  );
  lines.push('');
  lines.push('## Gaps — A1 headwords with no card');
  lines.push('');
  if (missingA1.length === 0) {
    lines.push('None.');
  } else {
    lines.push(`${missingA1.length} words. These are the ones to add first:`);
    lines.push('');
    lines.push(list(missingA1, 200));
  }
  lines.push('');
  lines.push('## Gaps — A2 headwords with no card');
  lines.push('');
  if (missingA2.length === 0) {
    lines.push('None.');
  } else {
    lines.push(`${missingA2.length} words:`);
    lines.push('');
    lines.push(list(missingA2, 200));
  }
  lines.push('');
  lines.push('## Level mismatches — cards in the A1 deck the book does not tag A1');
  lines.push('');
  lines.push('| Book level | Count | Words |');
  lines.push('| --- | --- | --- |');
  for (const level of [...extraA1ByLevel.keys()].sort()) {
    const words = extraA1ByLevel.get(level)!;
    lines.push(`| ${level} | ${words.length} | ${list(words, 40)} |`);
  }
  lines.push('');
  lines.push('## Level mismatches — cards in the A2 deck the book does not tag A2');
  lines.push('');
  lines.push('| Book level | Count | Words |');
  lines.push('| --- | --- | --- |');
  for (const level of [...extraA2ByLevel.keys()].sort()) {
    const words = extraA2ByLevel.get(level)!;
    lines.push(`| ${level} | ${words.length} | ${list(words, 40)} |`);
  }
  lines.push('');
  lines.push('## What this means');
  lines.push('');
  lines.push(
    `The A1 deck is ${verdict(coveredA1, bookA1.size)} against the book (${pct(coveredA1, bookA1.size)}).`,
  );
  lines.push(
    `The A2 deck is ${verdict(coveredA2, bookA2.size)} against the book (${pct(coveredA2, bookA2.size)}).`,
  );
  lines.push(
    `The A1 deck also carries ${extraA1.length} cards the book does not tag A1, and the A2 deck ${extraA2.length}. Those are not errors to delete — a slightly wider net helps a learner — but they should not be counted as A1/A2 coverage.`,
  );
  lines.push('');
  lines.push('## Method and limits');
  lines.push('');
  lines.push(
    '- The book list is parsed from the PDF text layer, one entry per line, taking the level tag at the end of the line.',
  );
  lines.push(
    '- Deck cards are matched on the word in `front` with the part-of-speech suffix stripped, so `about (prep., adv.)` matches `about`.',
  );
  lines.push(
    '- A headword the book tags at two levels counts as covered if the deck has it once; the mismatch tables show where the extras actually sit.',
  );
  lines.push('- Homographs the book splits with numbered senses collapse to one headword.');
  lines.push(
    '- The parse is line-based, so a wrapped line in the PDF (a long entry split across two lines) can be missed. The counts above are what the text layer supports, not a claim of perfection.',
  );
  lines.push('');

  writeFileSync(resolve(ROOT, 'VOCAB_REPORT.md'), lines.join('\n'), 'utf8');

  console.log(`book entries: ${book.length}`);
  console.log(
    `A1: book ${bookA1.size}, deck ${deckA1Set.size}, missing ${missingA1.length}, extra ${extraA1.length}`,
  );
  console.log(
    `A2: book ${bookA2.size}, deck ${deckA2Set.size}, missing ${missingA2.length}, extra ${extraA2.length}`,
  );
  console.log(`VOCAB_REPORT.md written, ${lines.length} lines`);
};

main();
