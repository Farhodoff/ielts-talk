import { PERSONAS_BY_LANG, CoachPersona } from './PersonaSelector';
import React from 'react';

export type { CoachPersona };
export { PERSONAS_BY_LANG };

export interface CoachCorrection {
  hasError: boolean;
  original?: string;
  corrected?: string;
  explanation?: string;
}

export interface CoachVocabularyItem {
  word: string;
  reading?: string;
  meaning: string;
  example?: string;
  partOfSpeech?: string;
  level?: string;
}

export interface CoachGrammarNote {
  /** Short name of the point, e.g. "am / is / are". */
  name: string;
  /** Uzbek explanation. */
  explanation: string;
  /** One English example sentence. */
  example: string;
}

export interface CoachChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  romaji?: string;
  translation?: string;
  showTranslation?: boolean;
  isTranslating?: boolean;
  isEditing?: boolean;
  ttsText?: string;
  correction?: CoachCorrection | null;
  vocabulary?: CoachVocabularyItem[];
  /** Uzbek help line for a beginner turn. Never spoken. */
  uzbekHelp?: string;
  /** Ready English sentence the beginner can copy and say. */
  suggestedReply?: string;
  /** At most one grammar point per reply. */
  grammarNote?: CoachGrammarNote | null;
}

export interface CoachPersonaItem {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }> | any;
  color: string;
  gradientBg?: string;
  desc?: string;
  badge?: string;
  emoji?: string;
}
