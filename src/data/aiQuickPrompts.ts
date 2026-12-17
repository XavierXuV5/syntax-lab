import type { AiPageContext } from '../shared/aiTypes';
import type { Lang } from '../types';

export const CHAPTER_QUICK_PROMPTS: Record<string, Record<Lang, string[]>> = {
  ch01: {
    zh: [
      '为什么是 an hour 而不是 a hour？',
      '形容词和副词到底怎么区分定位？',
      '物主代词 her 和 hers 在句子里怎么选？',
    ],
    en: [
      'Why do we say "an hour" instead of "a hour"?',
      'How do I quickly tell adjectives from adverbs?',
      'When should I use "her" vs "hers"?',
    ],
  },
  ch02: {
    zh: [
      'SVOO 双宾语和 SVOC 宾补怎么快速区分？',
      '为什么 does 出现后动词要变回原形？',
      'There be 句型的“就近原则”怎么判断？',
    ],
    en: [
      'How can I distinguish SVOO from SVOC easily?',
      'Why does the main verb revert to base form after "does"?',
      'How does proximity agreement work in "There be"?',
    ],
  },
  ch03: {
    zh: [
      '一般现在时第三人称单数什么时候加 -es？',
      '什么情况下需要双写尾字母再加 -ing？',
      'will 和 be going to 在表达将来时有什么区别？',
    ],
    en: [
      'When do we add -es instead of -s in Present Simple?',
      'When do we double the final consonant before -ing?',
      'What is the nuance between "will" and "be going to"?',
    ],
  },
  ch04: {
    zh: [
      '现在完成时为什么不能直接加 yesterday？',
      '过去完成时“过去的过去”怎么找时间锚点？',
      '16 种时态的助动词是怎么像积木一样拼出来的？',
    ],
    en: [
      'Why can’t Present Perfect be used with "yesterday"?',
      'How do I spot the "past of the past" anchor for Past Perfect?',
      'How do auxiliary blocks combine to form all 16 tenses?',
    ],
  },
  ch05: {
    zh: [
      '进行时被动为什么要写成 is being done？',
      'mustn\'t 和 don\'t have to 意思差在哪里？',
      '对过去事情做否定推测为什么用 couldn\'t have done？',
    ],
    en: [
      'Why does continuous passive require "is being done"?',
      'What is the difference between "mustn\'t" and "don\'t have to"?',
      'Why do we use "couldn\'t have done" for past negative deduction?',
    ],
  },
  ch06: {
    zh: [
      '名词性从句中 that 和 what 怎么选？',
      '定语从句什么时候用 which 什么时候用 where？',
      '为什么说“主将从现”？although 能和 but 连用吗？',
    ],
    en: [
      'How do I choose between "that" and "what" in noun clauses?',
      'When should I use "which" vs "where" in relative clauses?',
      'How does the present-for-future rule work in "if" clauses?',
    ],
  },
  ch07: {
    zh: [
      'It is kind of you 和 for you 怎么区分？',
      '现在分词 V-ing 和过去分词 V-ed 作定语差在哪？',
      '什么情况下需要用到“独立主格结构”？',
    ],
    en: [
      'When do we use "of sb." vs "for sb." with infinitives?',
      'What is the difference between V-ing and V-ed modifiers?',
      'When is an absolute construction needed instead of a participle?',
    ],
  },
  ch08: {
    zh: [
      'If 虚拟条件句的三套时态倒退怎么记忆？',
      '省略 if 的倒装句（Had I / Were I）怎么还原？',
      'suggest 后面什么时候用原形虚拟，什么时候不用？',
    ],
    en: [
      'How do I remember the tense backshifts in If-conditionals?',
      'How do inverted conditionals like "Had I known" work?',
      'When does "suggest" trigger the subjunctive vs normal tense?',
    ],
  },
  ch09: {
    zh: [
      '完全倒装和部分倒装的核心区别是什么？',
      '怎么用“删去法”判断 It is...that 是不是强调句？',
      '面对超长难句时，剥离主干和从句的第一步是什么？',
    ],
    en: [
      'What is the key difference between full and partial inversion?',
      'How do I test whether an "It is...that" sentence is a cleft?',
      'What is the first step to unpack a multi-clause long sentence?',
    ],
  },
};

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
