/**
 * Beginner free-conversation support for the speaking coach.
 *
 * Three things live here, all of them pure so they can be tested without a browser:
 *
 * 1. `detectBeginnerCue` — decides that the learner is a beginner even when the stored
 *    level says otherwise ("men boshlovchiman", "tushunmadim", writing in Uzbek).
 * 2. `getGrammarFocusTopic` — picks the ONE grammar point the tutor is working on, in
 *    Murphy unit order starting at am/is/are.
 * 3. `resolveBeginnerContext` — combines the two into the block that goes into the
 *    system prompt.
 *
 * Nothing here talks to the network or to storage.
 */
import { IELTS_GRAMMAR_DATABASE } from '../../data/ielts/ielts_grammar_data';

/** How many times the learner must use a point correctly before the tutor moves on. */
export const GRAMMAR_MASTERY_STREAK = 3;

/**
 * Phrases that mean "I am a beginner" regardless of what the profile says. Uzbek first,
 * because that is what a stuck learner actually types, plus the English equivalents.
 */
const BEGINNER_CUES = [
  'men boshlovchiman',
  'boshlovchiman',
  'boshlovchi',
  'ingliz tilini bilmayman',
  'inglizcha bilmayman',
  'inglizchani bilmayman',
  'tushunmadim',
  'tushunmayapman',
  'tushunmayman',
  'tushunarsiz',
  'qiyin',
  'yordam bering',
  'ozbekcha',
  "o'zbekcha",
  'i am a beginner',
  "i'm a beginner",
  'im a beginner',
  'i am beginner',
  'i do not know english',
  "i don't know english",
  'i dont know english',
  'i do not understand',
  "i don't understand",
  'i dont understand',
  'no english',
  'help me',
  'too difficult',
  'start from the beginning',
];

/** True when the message is written in Uzbek (Latin or Cyrillic script). */
export const looksLikeUzbek = (text: string): boolean => {
  const value = String(text ?? '').toLowerCase();
  if (!value.trim()) return false;

  // Cyrillic Uzbek: any Cyrillic letter is enough, English never uses that block.
  if (/[\u0400-\u04FF]/.test(value)) return true;

  // Latin Uzbek markers. These are whole words, so "in", "is" and "on" do not match.
  // "ha" is deliberately absent: it is also English laughter, and a learner typing
  // "Ha, that is right" is answering in English, not asking for Uzbek help.
  const uzbekWords =
    /\b(men|sen|siz|biz|ular|bu|shu|nima|qanday|qanaqa|yaxshi|rahmat|salom|iltimos|yo'q|yoq|juda|lekin|chunki|uchun|bilan|ham|endi|hozir|bugun|ertaga|kecha|bilmayman|tushunmadim|tushunmayapman|ayting|aytingiz|yordam|boshlovchi|boshlovchiman|ingliz|o'zbek|ozbek|gap|so'z|soz|dars|mashq)\b/;
  return uzbekWords.test(value);
};

/**
 * True when the learner is signalling beginner status in this message, either by saying
 * so in words or by writing in Uzbek (a learner who answers in Uzbek is not comfortable
 * in English yet, whatever the profile claims).
 */
export const detectBeginnerCue = (message: string): boolean => {
  const value = String(message ?? '')
    .toLowerCase()
    .replace(/[\u2018\u2019`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (!value) return false;

  if (BEGINNER_CUES.some((cue) => value.includes(cue))) return true;
  return looksLikeUzbek(value);
};

export interface GrammarFocusTopic {
  /** Murphy unit number, 1-based. */
  unit: number;
  id: string;
  /** Visible title, e.g. "Unit 1: am / is / are (To Be — Darak Gaplar)". */
  title: string;
  level: string;
  /** The short name the tutor should use when it names the point. */
  shortName: string;
}

/**
 * The Murphy topics in unit order. Only `murphy_uNN_*` ids carry a book unit; the
 * `ielts_*` topics are a separate curriculum and must not enter this ladder.
 */
export const getMurphyGrammarLadder = (): GrammarFocusTopic[] => {
  const byUnit = new Map<number, GrammarFocusTopic>();

  for (const topic of IELTS_GRAMMAR_DATABASE) {
    const match = /^murphy_u(\d+)_/.exec(topic.id);
    if (!match) continue;
    const unit = Number(match[1]);
    if (!Number.isFinite(unit) || unit <= 0) continue;
    // Three units carry more than one topic in the database (36, 38, 40). The tutor
    // teaches one point per unit, so the first entry in curriculum order wins and the
    // later ones are ignored rather than producing a duplicate step in the ladder.
    if (byUnit.has(unit)) continue;
    byUnit.set(unit, {
      unit,
      id: topic.id,
      title: topic.title,
      level: topic.level,
      shortName: topic.title.replace(/^Unit\s+\d+\s*:\s*/i, '').trim(),
    });
  }

  return [...byUnit.values()].sort((a, b) => a.unit - b.unit);
};

/**
 * Picks the grammar point the tutor is working on.
 *
 * `masteredUnits` are units the learner has already shown control of; the focus is the
 * lowest unit that is not in that set. With nothing mastered this is unit 1 (am/is/are),
 * which is where the goal says a beginner starts.
 */
export const getGrammarFocusTopic = (masteredUnits: number[] = []): GrammarFocusTopic => {
  const ladder = getMurphyGrammarLadder();
  const mastered = new Set(masteredUnits.filter((u) => Number.isFinite(u)));
  const next = ladder.find((topic) => !mastered.has(topic.unit));
  // The ladder always has unit 1, so this never falls through in practice.
  return next ?? ladder[ladder.length - 1];
};

/**
 * True when the learner has used the current point correctly often enough to move on.
 * The goal asks for 3-4 correct uses; `GRAMMAR_MASTERY_STREAK` is the floor.
 */
export const hasMasteredGrammarPoint = (correctUses: number): boolean =>
  Number.isFinite(correctUses) && correctUses >= GRAMMAR_MASTERY_STREAK;

/** The slice of a coach message the grammar replay needs. */
export interface BeginnerHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
  grammarNote?: { name?: string } | null;
  correction?: { hasError?: boolean; corrected?: string } | null;
}

export interface BeginnerContextInput {
  /** Message the learner just sent. */
  message: string;
  /** CEFR level resolved from the profile. */
  level: string;
  /** True when no scenario is selected (free conversation). */
  isFreeConversation: boolean;
  /** Language of the session. */
  language: 'en' | 'ja';
  /** Murphy units already mastered, in order. */
  masteredUnits?: number[];
  /** Correct uses of the current point so far. */
  correctUses?: number;
}

export interface BeginnerContext {
  /** True when the beginner scaffold should be applied to this turn. */
  active: boolean;
  /** Why it is active, for tests and for the prompt. */
  reason: 'level' | 'cue' | 'none';
  /** The grammar point the tutor is on, when active. */
  focus: GrammarFocusTopic | null;
  /** True when the learner has earned a move to the next unit. */
  readyToAdvance: boolean;
}

/**
 * Decides whether this turn gets the beginner scaffold.
 *
 * The goal is explicit: free conversation, English, and either an A1/A2 level or a
 * beginner cue in the message. A scenario or Japanese session keeps its own behaviour.
 */
export const resolveBeginnerContext = ({
  message,
  level,
  isFreeConversation,
  language,
  masteredUnits = [],
  correctUses = 0,
}: BeginnerContextInput): BeginnerContext => {
  const inactive: BeginnerContext = {
    active: false,
    reason: 'none',
    focus: null,
    readyToAdvance: false,
  };

  if (language !== 'en' || !isFreeConversation) return inactive;

  const normalized = String(level ?? '')
    .trim()
    .toUpperCase();
  const byLevel = normalized === 'A1' || normalized === 'A2';
  const byCue = detectBeginnerCue(message);

  if (!byLevel && !byCue) return inactive;

  return {
    active: true,
    reason: byLevel ? 'level' : 'cue',
    focus: getGrammarFocusTopic(masteredUnits),
    readyToAdvance: hasMasteredGrammarPoint(correctUses),
  };
};

/**
 * Replays the conversation and works out where the learner is on the Murphy ladder.
 *
 * The tutor only ever teaches one point at a time, so the conversation can be replayed
 * from unit 1: a reply that names the current point and corrected nothing is one clean
 * use, and `GRAMMAR_MASTERY_STREAK` of those finish the unit and move to the next one.
 *
 * Replaying in order is not just tidier than counting each unit separately, it is the
 * only thing that works: units 1 and 2 are both named "am / is / are", so a per-unit
 * count marks both at once. Here only one unit is ever current, so the name is enough.
 */
export const replayGrammarProgress = (
  history: BeginnerHistoryMessage[],
): { masteredUnits: number[]; correctUses: number } => {
  const ladder = getMurphyGrammarLadder();
  const masteredUnits: number[] = [];
  let index = 0;
  let correctUses = 0;

  for (const message of Array.isArray(history) ? history : []) {
    if (!message || message.role !== 'assistant') continue;
    const current = ladder[index];
    if (!current) break;

    const noteName = String(message.grammarNote?.name ?? '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
    if (!noteName) continue;

    // The tutor is told to write the unit number into the note name. A stated number
    // always wins, because the names alone are ambiguous for units 1 and 2.
    const statedUnit = /unit\s*(\d+)/.exec(noteName);
    const currentBase = current.shortName.split('(')[0].trim().toLowerCase();
    const matchesCurrent = statedUnit
      ? Number(statedUnit[1]) === current.unit
      : noteName.split('(')[0].trim() === currentBase;
    if (!matchesCurrent) continue;

    // A reply that corrected a mistake does not count as a clean use.
    const hasError =
      message.correction?.hasError === true ||
      Boolean(message.correction?.corrected && message.correction.corrected.trim());
    if (hasError) continue;

    correctUses += 1;
    if (correctUses >= GRAMMAR_MASTERY_STREAK) {
      masteredUnits.push(current.unit);
      index += 1;
      correctUses = 0;
    }
  }

  return { masteredUnits, correctUses };
};

/** Clean uses of the given point, or 0 when the learner has already moved past it. */
export const countCorrectUsesForFocus = (
  history: BeginnerHistoryMessage[],
  focus: GrammarFocusTopic | null,
): number => {
  if (!focus) return 0;
  const { masteredUnits, correctUses } = replayGrammarProgress(history);
  const current = getGrammarFocusTopic(masteredUnits);
  return current.unit === focus.unit ? correctUses : 0;
};

/** The Murphy units the learner has already finished, derived from the conversation. */
export const getMasteredUnitsFromHistory = (history: BeginnerHistoryMessage[]): number[] =>
  replayGrammarProgress(history).masteredUnits;

/**
 * The prompt block for a beginner turn. Pure text, no side effects, so the tests can
 * assert on the exact wording the model receives.
 */
export const buildBeginnerScaffold = (context: BeginnerContext, level: string): string => {
  if (!context.active || !context.focus) return '';

  const focus = context.focus;
  const advance = context.readyToAdvance
    ? `The learner has used this point correctly ${GRAMMAR_MASTERY_STREAK}+ times. Move to the NEXT Murphy unit after this reply and name it once, in Uzbek, as the new focus.`
    : `Keep working on this point. Do not introduce another grammar topic in this reply.`;

  return `
      BEGINNER FREE-CONVERSATION MODE (${level || 'A1'} — this overrides any conflicting rule above):
      - The learner is a beginner and no scenario is selected. Be a friendly, patient tutor. Never mock, roast, or shame them.
      - Say 1-2 short, simple English sentences, then ask exactly ONE question. Nothing longer.
      - If the learner writes in Uzbek, or says they do not understand, add ONE short Uzbek help line in "uzbekHelp" and give them a ready English sentence they can copy and say, in "suggestedReply".
      - GRAMMAR FOCUS — teach one point at a time, in Murphy unit order:
        Current focus: Murphy unit ${focus.unit} — ${focus.shortName}
        ${advance}
      - Weave the focus into the conversation naturally. Do not lecture and do not print a grammar table.
      - When the learner makes a mistake, correct it gently in "correction", and ask them to say the corrected sentence back once.
      - "reply" and "ttsText" stay 100% English. All Uzbek goes in "uzbekHelp", "correction.explanation" and "grammarNote.explanation".
      - Give at most 2 vocabulary items and at most 1 grammar note per reply.
      - Put the unit number into "grammarNote.name", exactly like "Unit ${focus.unit}: ${focus.shortName}". The app reads that number to know when to move on, and units 1 and 2 share the same name.
    `;
};
