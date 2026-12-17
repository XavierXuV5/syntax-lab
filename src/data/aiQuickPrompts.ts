import type { AiPageContext } from '../shared/aiTypes';
import type { Lang } from '../types';

import { SYLLABUS } from './course';

export const CHAPTER_QUICK_PROMPTS: Record<string, Record<Lang, string[]>> = Object.fromEntries(
  SYLLABUS.map(({ id, zh, en }) => [id, {
    zh: [
      `用一对只改一个地方的例句讲解「${zh}」中的当前规则。`,
      '这条规则在什么情况下不适用？请区分语法错误与不常用的说法。',
      '给我一道新题，先不公布答案，等我作答后再解释。',
    ],
    en: [
      `Show the current point in “${en}” with a minimal pair.`,
      'Where does this rule stop applying? Distinguish errors from uncommon usage.',
      'Give me a new question and wait for my answer before explaining.',
    ],
  }])
);

export const PAGE_QUICK_PROMPTS: Record<Exclude<AiPageContext, 'learn'>, Record<Lang, string[]>> = {
  tenses: {
    zh: [
      '一般过去时和现在完成时在时间轴上有什么本质区别？',
      '过去将来时在现实英语中通常用在什么场景？',
      '完成进行时和完成时在语感上有什么不同？',
    ],
    en: [
      'What is the core timeline difference between Past Simple and Present Perfect?',
      'Where is Past Future actually used in real English?',
      'How does Perfect Continuous differ in nuance from Perfect?',
    ],
  },
  practice: {
    zh: [
      '帮我分析一下这道题容易踩的中式英语陷阱',
      '遇到这类选择题时应该先看句子的哪个信号词？',
      '这道题涉及的语法点能再举两个生活例句吗？',
    ],
    en: [
      'What common learner trap should I watch out for in this question?',
      'Which signal word in the sentence gives away the answer?',
      'Can you give two more everyday examples of this rule?',
    ],
  },
  chart: {
    zh: [
      '不规则动词 AAA / ABB / ABC 有什么高效记忆技巧？',
      '如何根据时间标志词快速锁定 16 种时态？',
      '三大从句（名词性/定语/状语）最容易混淆的点是什么？',
    ],
    en: [
      'Any tips for memorizing irregular verb patterns (ABB/ABC)?',
      'How do time markers help pinpoint the right tense quickly?',
      'What is the biggest confusion among noun, relative, and adverbial clauses?',
    ],
  },
  challenge: {
    zh: [
      '限时做题时如何 3 秒内排除错误干扰项？',
      '主谓一致和虚拟语气最常考的秒杀技巧有哪些？',
    ],
    en: [
      'How can I eliminate wrong options in under 3 seconds?',
      'What are the fastest heuristics for agreement and subjunctive questions?',
    ],
  },
};

export function getQuickPrompts(chapterId: string, page: AiPageContext, lang: Lang): string[] {
  if (page !== 'learn') {
    return PAGE_QUICK_PROMPTS[page][lang];
  }
  return (CHAPTER_QUICK_PROMPTS[chapterId] ?? CHAPTER_QUICK_PROMPTS.ch01)[lang];
}
