/**
 * Proves that `grammarMapLessons.ts` does not copy text or exercises from
 * `Essential-Grammar-in-Use.pdf`.
 *
 * The project rule is: the book's unit number may name the grammar point, but no
 * sentence, example or exercise may be lifted from the book. This script checks that
 * mechanically instead of trusting a promise: every English string in the module is
 * looked up in the full text of the PDF, and any verbatim match is reported.
 *
 * Run: npx tsx scripts/grammar-pdf-provenance.ts
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const MODULE = resolve(ROOT, 'src/data/curriculum/grammarMapLessons.ts');
const PDF = resolve(ROOT, 'Essential-Grammar-in-Use.pdf');

/** Shortest string worth checking: below this a match is a coincidence, not copying. */
const MIN_LEN = 12;

const normalize = (s: string): string =>
  s
    .normalize('NFKD')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const clean = (s: string): string =>
  normalize(
    s
      .replace(/\\'/g, "'")
      .replace(/\\\u2019/g, "'")
      .replace(/___/g, ' '),
  );

async function main(): Promise<void> {
  // PyMuPDF is the only reliable text extractor for this scan; shell out to it.
  const { execFileSync } = await import('node:child_process');
  const bookText = execFileSync(
    'python3',
    [
      '-c',
      [
        'import fitz, sys',
        `doc = fitz.open(${JSON.stringify(PDF)})`,
        'sys.stdout.write("\\n".join(doc[i].get_text() for i in range(doc.page_count)))',
      ].join('\n'),
    ],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
  );
  const book = normalize(bookText);

  const src = readFileSync(MODULE, 'utf8');
  const strings = [...src.matchAll(/'((?:[^'\\]|\\.)*)'/g)]
    .map((m) => m[1])
    .filter((s) => s.length > 8 && /[A-Za-z]{3}/.test(s));

  const hits = strings.filter((s) => {
    const c = clean(s);
    return c.length >= MIN_LEN && book.includes(c);
  });

  console.log(`book characters: ${book.length}`);
  console.log(`English strings checked in the module: ${strings.length}`);
  console.log(`verbatim matches against the PDF: ${hits.length}`);

  if (hits.length > 0) {
    console.error('\nCopied from the book:');
    for (const h of hits) console.error(`  - ${h}`);
    process.exitCode = 1;
    return;
  }
  console.log('\nNo sentence, example or exercise in the module appears in the PDF.');
}

void main();
