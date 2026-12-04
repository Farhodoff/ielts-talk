/**
 * Regenerates GRAMMAR_COVERAGE.md from IELTS_GRAMMAR_DATABASE.
 *
 * Every figure in the report is read out of the database, never typed by hand.
 * Only ids, unit numbers, levels, quiz counts and the topic titles the app already
 * shows are written — no book text.
 *
 * Run: npx tsx scripts/generate-grammar-coverage.ts
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { IELTS_GRAMMAR_DATABASE } from '../src/data/ielts/ielts_grammar_data';

const idUnit = (id: string): number | null => {
  const match = /^murphy_u(\d+)_/.exec(id);
  return match ? Number(match[1]) : null;
};

const titleUnit = (title: string): number | null => {
  const match = /^Unit\s+(\d+)\s*:/.exec(title);
  return match ? Number(match[1]) : null;
};

const topics = IELTS_GRAMMAR_DATABASE;
const total = topics.length;
const totalQuiz = topics.reduce((sum, t) => sum + t.quizQuestions.length, 0);

const withIdUnit = topics.filter((t) => idUnit(t.id) !== null);
const withoutIdUnit = topics.filter((t) => idUnit(t.id) === null);

const levels = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
const levelRows = levels.map((level) => {
  const group = topics.filter((t) => t.level === level);
  return {
    level,
    count: group.length,
    quiz: group.reduce((sum, t) => sum + t.quizQuestions.length, 0),
  };
});

const presentUnits = new Set(
  withIdUnit.map((t) => idUnit(t.id)).filter((u): u is number => u !== null),
);
const maxUnit = Math.max(...presentUnits);
const missingUnits = Array.from({ length: maxUnit }, (_, i) => i + 1).filter(
  (unit) => !presentUnits.has(unit),
);

const unitOwners = new Map<number, string[]>();
for (const topic of topics) {
  const claimed = titleUnit(topic.title);
  if (claimed === null) continue;
  unitOwners.set(claimed, [...(unitOwners.get(claimed) ?? []), topic.id]);
}
const reusedUnits = [...unitOwners.entries()]
  .filter(([, ids]) => ids.length > 1)
  .map(([unit]) => unit)
  .sort((a, b) => a - b);

const mismatches = withIdUnit
  .filter((t) => {
    const fromTitle = titleUnit(t.title);
    return fromTitle !== null && fromTitle !== idUnit(t.id);
  })
  .map((t) => ({
    id: t.id,
    fromId: idUnit(t.id) as number,
    fromTitle: titleUnit(t.title) as number,
  }));

const ordered = [...topics].sort((a, b) => {
  const ua = titleUnit(a.title) ?? Number.MAX_SAFE_INTEGER;
  const ub = titleUnit(b.title) ?? Number.MAX_SAFE_INTEGER;
  if (ua !== ub) return ua - ub;
  return a.id.localeCompare(b.id);
});

const pad = (value: string | number, width: number): string => String(value).padEnd(width);
const padStart = (value: string | number, width: number): string => String(value).padStart(width);

const lines: string[] = [];
lines.push('# Grammar Coverage — IELTS Talk');
lines.push('');
lines.push('Generated from `src/data/ielts/ielts_grammar_data.ts` (`IELTS_GRAMMAR_DATABASE`).');
lines.push('Every figure below is read out of the database at generation time, not typed by hand.');
lines.push('No book text is reproduced here — only ids, unit numbers, levels and quiz counts.');
lines.push('');
lines.push('Regenerate with `npx tsx scripts/generate-grammar-coverage.ts`.');
lines.push('');
lines.push('## Summary');
lines.push('');
lines.push(`- **Total topics: ${total}**`);
lines.push(`- Topics with a Murphy unit number in the id: **${withIdUnit.length}**`);
lines.push(`- Topics with an \`ielts_*\` id (no Murphy unit number): **${withoutIdUnit.length}**`);
lines.push(`- Level split: ${levelRows.map((r) => `${r.level} ${r.count}`).join(', ')}`);
lines.push(
  `- Quiz questions per topic: ${Math.min(...topics.map((t) => t.quizQuestions.length))} → ${Math.max(
    ...topics.map((t) => t.quizQuestions.length),
  )} topics`,
);
lines.push(`- Total quiz questions across all topics: **${totalQuiz}**`);
lines.push('');
lines.push(`## All ${total} topics`);
lines.push('');
lines.push(
  '`Unit (id)` is the Murphy unit parsed from the topic id. `Unit (title)` is the unit number',
);
lines.push(
  "the topic's own title states. After the N1 fix the two agree everywhere; the column is",
);
lines.push('kept so a future drift shows up here.');
lines.push('');
lines.push(
  `| ${padStart('#', 3)} | ${pad('Topic id', 45)} | ${padStart('Unit (id)', 9)} | ${padStart(
    'Unit (title)',
    12,
  )} | ${pad('Level', 5)} | ${padStart('Quiz', 4)} | Title`,
);
lines.push(
  `| ${'-'.repeat(3)}: | ${'-'.repeat(45)} | ${'-'.repeat(9)}: | ${'-'.repeat(12)}: | ${'-'.repeat(
    5,
  )} | ${'-'.repeat(4)}: | ${'-'.repeat(90)}`,
);
ordered.forEach((topic, index) => {
  const fromId = idUnit(topic.id);
  const fromTitle = titleUnit(topic.title);
  lines.push(
    `| ${padStart(index + 1, 3)} | ${pad(`\`${topic.id}\``, 47)} | ${padStart(
      fromId ?? '—',
      9,
    )} | ${padStart(fromTitle ?? '—', 12)} | ${pad(topic.level, 5)} | ${padStart(
      topic.quizQuestions.length,
      4,
    )} | ${topic.title}`,
  );
});
lines.push('');
lines.push('## Missing Murphy unit numbers');
lines.push('');
lines.push(
  `Unit numbers present in ids: **${presentUnits.size} distinct** values, from ${Math.min(
    ...presentUnits,
  )} to ${maxUnit}.`,
);
lines.push(`Missing in the range 1–${maxUnit}: **${missingUnits.length}** units.`);
lines.push('');
lines.push('```');
lines.push(missingUnits.join(', '));
lines.push('```');
lines.push('');
lines.push(
  `Unit numbers used by more than one topic: **${
    reusedUnits.length === 0 ? 'none' : reusedUnits.join(', ')
  }**.`,
);
lines.push(
  reusedUnits.length === 0
    ? 'N1 relabelled the advanced and IELTS topics that were reusing a book unit number, so a'
    : 'These topics reuse a number already taken by another topic, so a unit number alone',
);
lines.push(
  reusedUnits.length === 0
    ? 'unit number now identifies exactly one topic.'
    : 'does not identify a topic.',
);
lines.push('');
lines.push('## Unit number mismatch (id vs title)');
lines.push('');
lines.push(
  `**${mismatches.length} of ${withIdUnit.length}** Murphy-id topics state a different unit number in`,
);
lines.push('their title than the one in their id.');
lines.push('');
if (mismatches.length === 0) {
  lines.push(
    'The N1 fix aligned every visible `Unit N:` prefix with the unit in the id, so nothing',
  );
  lines.push(
    'that orders topics by id unit number can disagree with what a learner reads on screen.',
  );
} else {
  lines.push('| Topic id | Unit (id) | Unit (title) |');
  lines.push('| --- | ---: | ---: |');
  for (const row of mismatches) {
    lines.push(`| \`${row.id}\` | ${row.fromId} | ${row.fromTitle} |`);
  }
}
lines.push('');
lines.push('## Coverage by level');
lines.push('');
lines.push('| Level     | Topics | Quiz questions |');
lines.push('| --------- | -----: | -------------: |');
for (const row of levelRows) {
  lines.push(`| ${pad(row.level, 9)} | ${padStart(row.count, 6)} | ${padStart(row.quiz, 14)} |`);
}
lines.push(`| **Total** | **${total}** |        **${totalQuiz}** |`);
lines.push('');

writeFileSync(resolve(process.cwd(), 'GRAMMAR_COVERAGE.md'), `${lines.join('\n')}\n`, 'utf8');
console.log(`GRAMMAR_COVERAGE.md written: ${total} topics, ${totalQuiz} quiz questions`);
