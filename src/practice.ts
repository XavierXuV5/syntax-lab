import { readLocal, writeLocal } from './utils/storage';
import { PRACTICE_BANK, type PracticeBankItem } from './data/practiceBank';
import type { GrammarLevel, GrammarTopic, Lang } from './types';

/* ==========================================================================
   Practice Question Generator & Smart Grader
   ========================================================================== */
export interface PracticeQuestion {
  item: PracticeBankItem;
  level: GrammarLevel;
  topic: GrammarTopic;
  targetLabel: string;
  lessonSlug: string;
  options: string[];
  answerText: string;
  acceptedAliases: string[];
  fullSentence: string;
  explanation: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export type ReviewMode = 'all' | 'mistakes' | 'due' | 'lesson';
export type Progress = Record<string, { streak: number; due: number }>;
export interface Filters {
  level?: GrammarLevel | 'all';
  topic?: GrammarTopic | 'all';
  mode?: ReviewMode;
  lessonSlug?: string;
  progress?: Progress;
  excludeId?: string;
}

const PROGRESS_KEY = 'syntaxlab_review_v1';
const INTERVALS = [1, 3, 7, 14, 30];

export function loadProgress(): Progress {
  const progress: Progress = {};
  try {
    const stored = JSON.parse(readLocal(PROGRESS_KEY) ?? '{}');
    for (const { id } of PRACTICE_BANK) {
      const entry = stored?.[id];
      if (Number.isSafeInteger(entry?.streak) && entry.streak >= 0 && Number.isFinite(entry.due)) {
        progress[id] = entry;
      }
    }
  } catch { /* Discard unreadable progress. */ }
  return progress;
}

export function recordResult(progress: Progress, id: string, correct: boolean, now = Date.now()): void {
  const streak = correct ? (progress[id]?.streak ?? 0) + 1 : 0;
  const days = streak ? INTERVALS[Math.min(streak, INTERVALS.length) - 1] : 0;
  progress[id] = { streak, due: now + days * 86_400_000 };
  writeLocal(PROGRESS_KEY, JSON.stringify(progress));
}

export function questionPool(filters: Filters = {}, now = Date.now()): PracticeBankItem[] {
  const { level = 'all', topic = 'all', mode, progress } = filters;
  return PRACTICE_BANK.filter((item) => {
    if (level !== 'all' && level !== item.level) return false;
    if (topic !== 'all' && topic !== item.topic) return false;
    const entry = progress?.[item.id];
    if (mode === 'mistakes') return entry?.streak === 0;
    if (mode === 'due') return entry && entry.streak > 0 && entry.due <= now;
    if (mode === 'lesson') return item.lessonSlug === filters.lessonSlug;
    return true;
  });
}

export function masteredCount(progress: Progress, lessonSlug?: string): number {
  return PRACTICE_BANK.filter((item) =>
    (!lessonSlug || item.lessonSlug === lessonSlug) && progress[item.id]?.streak >= 2
  ).length;
}

export function localizeQuestion(question: PracticeQuestion, lang: Lang): PracticeQuestion {
  const { item } = question;
  return {
    ...question,
    targetLabel: lang === 'en' ? item.focusLabelEn : item.focusLabelZh,
    explanation: lang === 'en' ? item.explanationEn : item.explanationZh,
  };
}

export function createPracticeQuestion(lang: Lang = 'zh', filters: Filters = {}): PracticeQuestion {
  const pool = questionPool(filters);
  if (!pool.length) throw new RangeError('No matching practice questions');
  const candidates = pool.length > 1 ? pool.filter((q) => q.id !== filters.excludeId) : pool;
  const item = candidates[Math.floor(Math.random() * candidates.length)];
  const options = shuffleArray([item.answer, ...item.distractors]);

  return {
    item,
    level: item.level,
    topic: item.topic,
    targetLabel: lang === 'en' ? item.focusLabelEn : item.focusLabelZh,
    lessonSlug: item.lessonSlug,
    options,
    answerText: item.answer,
    acceptedAliases: item.acceptedAliases ?? [],
    fullSentence: item.fullTemplate.replace('___', item.answer),
    explanation: lang === 'en' ? item.explanationEn : item.explanationZh,
  };
}

const CONTRACTION_PAIRS: Array<[string, string]> = [
  ["don't", 'do not'],
  ["doesn't", 'does not'],
  ["didn't", 'did not'],
  ["isn't", 'is not'],
  ["aren't", 'are not'],
  ["wasn't", 'was not'],
  ["weren't", 'were not'],
  ["won't", 'will not'],
  ["wouldn't", 'would not'],
  ["can't", 'cannot'],
  ["can't", 'can not'],
  ["couldn't", 'could not'],
  ["shouldn't", 'should not'],
  ["mustn't", 'must not'],
  ["needn't", 'need not'],
  ["haven't", 'have not'],
  ["hasn't", 'has not'],
  ["hadn't", 'had not'],
];

function normalizeAnswerToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[.,!?;:"()]/g, '')
    .replace(/\s+/g, ' ');
}

function expandVariants(normalized: string): Set<string> {
  const variants = new Set<string>([normalized]);
  for (const [shortForm, longForm] of CONTRACTION_PAIRS) {
    if (normalized.includes(shortForm)) {
      variants.add(normalized.replaceAll(shortForm, longForm));
    }
    if (normalized.includes(longForm)) {
      variants.add(normalized.replaceAll(longForm, shortForm));
    }
  }
  return variants;
}

export function isPracticeInputCorrect(rawInput: string, question: PracticeQuestion): boolean {
  const userNorm = normalizeAnswerToken(rawInput);
  if (!userNorm) return false;

  const userVariants = expandVariants(userNorm);
  const validTargets = [question.answerText, ...question.acceptedAliases];
  for (const target of validTargets) {
    const targetVariants = expandVariants(normalizeAnswerToken(target));
    for (const uv of userVariants) {
      if (targetVariants.has(uv)) return true;
    }
  }
  return false;
}
