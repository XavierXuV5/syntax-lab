export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark';
export type GrammarLevel = 'beginner' | 'intermediate' | 'advanced';

export type StageMode = 'strip' | 'timeline' | 'classify' | 'matrix' | 'tree';

export type FormulaTokenKind = 'kw' | 'op' | 'com' | 'val' | 'plain';

export interface FormulaToken {
  kind: FormulaTokenKind;
  text: string;
}

export interface FormulaLine {
  tokens: FormulaToken[];
}

export interface BreakdownRow {
  key: string;
  sub?: string;
  value: string;
  highlight?: boolean;
  changed?: boolean;
}

export interface StageSlot {
  id?: string;
  label: string;
  value?: string;
  raised?: boolean;
  highlight?: 'none' | 'coral' | 'dark' | 'teal' | 'amber';
  pin?: string;
}

export interface TimelineStageData {
  focusPoint: number; // -2 (far past), -1 (past), 0 (now), 1 (future), 2 (far future)
  range?: [number, number];
  style: 'point' | 'wave' | 'bridge' | 'future-anchor';
  label: string;
  auxFormula?: string;
  result: string;
  note?: string;
}

export interface TreeStageData {
  mainClause: Array<{ id: string; role: string; text: string; active?: boolean }>;
  connector?: string;
  subClause: {
    attachToIndex: number;
    label: string;
    tokens: Array<{ role: string; text: string }>;
    highlight?: 'coral' | 'teal';
  };
}

export interface StageState {
  mode: StageMode;
  badge: string;
  slots?: StageSlot[];
  arrow?: { from: number; to: number; label?: string };
  timeline?: TimelineStageData;
  classify?: {
    sentenceParts?: boolean;
    cards: Array<{ title: string; example: string; reading: string; rule: string; active: boolean }>;
    footer?: string;
  };
  matrix?: {
    title: string;
    tiles: Array<{ endings: string; target: string; example: string; active: boolean; tag?: string }>;
  };
  tree?: TreeStageData;
}

export interface GrammarSampleToken {
  id: string;
  role: string;
  text: string;
  highlight?: 'none' | 'coral' | 'dark' | 'teal' | 'amber';
}

export interface GrammarSample {
  id: string;
  level: GrammarLevel;
  title: string;
  baseSentence: string;
  targetSentence: string;
  meaningZh: string;
  grammarTag: string;
  audioText: string;
  tokens?: GrammarSampleToken[];
  meta?: Record<string, string>;
}

export interface LessonNote {
  label: string;
  text: string;
}

export interface LessonStep {
  shortLabel: string;
  tag: string;
  title: string;
  paragraphs: string[];
  note?: LessonNote;
  activeLines: number[];
  buildStage: (sample: GrammarSample) => StageState;
  buildFormula: (sample: GrammarSample) => FormulaLine[];
  buildBreakdown: (sample: GrammarSample) => BreakdownRow[];
}

export interface Lesson {
  slug: string;
  level: GrammarLevel;
  title: string;
  subtitle: string;
  sampleIds: string[];
  steps: LessonStep[];
}

export interface Chapter {
  stage: number;
  titleEn: string;
  id: string;
  level: GrammarLevel;
  number: string;
  title: string;
  lessons: Lesson[];
}

export type GrammarTopic = 'tense' | 'voice' | 'clause' | 'nonfinite' | 'subjunctive' | 'foundation' | 'writing';
