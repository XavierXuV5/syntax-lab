import { CHAPTERS } from '../data/curriculum';
import { GRAMMAR_SAMPLES } from '../data/grammarSamples';
import { PRACTICE_BANK, type PracticeBankItem } from '../data/practiceBank';
import { UI_STRINGS } from '../i18n';
import type { GrammarLevel, GrammarTopic, Lang } from '../types';
import { escapeHtml } from '../utils/html';

/* ==========================================================================
   Command-K Search Finder Modal
   ========================================================================== */
export function renderFinderResults(query: string, lang: Lang): string {
  const t = UI_STRINGS[lang];
  const q = query.trim().toLowerCase();
  const parts: string[] = [];
  let isFirstItem = true;

  for (const ch of CHAPTERS) {
    const matchedLessons = ch.lessons.filter((l) => {
      if (!q) return true;
      const samplesText = l.sampleIds
        .map((id) => {
          const s = GRAMMAR_SAMPLES[id];
          return s ? `${s.title} ${s.baseSentence} ${s.targetSentence} ${s.meaningZh} ${s.grammarTag}` : '';
        })
        .join(' ');
      const levelText = `${ch.level} ${t.levelLabel[ch.level]}`;
      const haystack = `${ch.title} ${l.title} ${l.subtitle} ${levelText} ${samplesText}`.toLowerCase();
      return haystack.includes(q);
    });

    if (matchedLessons.length === 0) continue;
    parts.push(
      `<div class="finder-group">
        <span>Ch${escapeHtml(ch.number)}. ${escapeHtml(ch.title)}</span>
        <span class="level-badge level-badge--${ch.level}">${escapeHtml(t.levelLabel[ch.level])}</span>
      </div>`
    );
    for (const l of matchedLessons) {
      const selectedCls = isFirstItem ? ' is-selected' : '';
      isFirstItem = false;
      parts.push(`
        <button class="finder-item${selectedCls}" type="button" data-jump-slug="${escapeHtml(l.slug)}">
          <div>
            <div class="finder-item__title">${escapeHtml(l.title)}</div>
            <div class="finder-item__sub">${escapeHtml(l.subtitle)}</div>
          </div>
          <span class="chip chip--tag">${escapeHtml(t.finderSteps(l.steps.length))}</span>
        </button>
      `);
    }
  }

  if (parts.length === 0) {
    return `<div style="padding:28px;text-align:center;color:var(--ink-3);font-size:13.5px;">${escapeHtml(t.finderEmpty)}</div>`;
  }
  return parts.join('');
}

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

export function createPracticeQuestion(
  lang: Lang = 'zh',
  filters?: { level?: GrammarLevel | 'all'; topic?: GrammarTopic | 'all' }
): PracticeQuestion {
  const levelFilter = filters?.level ?? 'all';
  const topicFilter = filters?.topic ?? 'all';

  let pool = PRACTICE_BANK.filter((item) => {
    if (levelFilter !== 'all' && item.level !== levelFilter) return false;
    if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
    return true;
  });

  if (pool.length === 0) {
    pool = PRACTICE_BANK.filter((item) => (levelFilter !== 'all' ? item.level === levelFilter : true));
  }
  if (pool.length === 0) {
    pool = PRACTICE_BANK;
  }

  const item = pool[Math.floor(Math.random() * pool.length)];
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
