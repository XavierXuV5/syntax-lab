import type { GrammarLevel, Lang } from '../types';

export type TenseTime = 'present' | 'past' | 'future' | 'pastFuture';
export type TenseAspect = 'simple' | 'continuous' | 'perfect' | 'perfectContinuous';

export interface TenseCell {
  id: string;
  time: TenseTime;
  aspect: TenseAspect;
  level: GrammarLevel;
  nameZh: string;
  nameEn: string;
  formula: string;
  markers: string[];
  usage: Record<Lang, string>;
  example: string;
  exampleZh: string;
  lessonSlug: string;
  timelineFocus: number;
  timelineRange?: [number, number];
  timelineStyle: 'point' | 'wave' | 'bridge' | 'future-anchor';
}

export const TENSE_TIMES: Array<{ id: TenseTime; labelZh: string; labelEn: string; anchor: string }> = [
  { id: 'present', labelZh: '现在', labelEn: 'Present', anchor: 't = 0' },
  { id: 'past', labelZh: '过去', labelEn: 'Past', anchor: 't < 0' },
  { id: 'future', labelZh: '将来', labelEn: 'Future', anchor: 't > 0' },
  { id: 'pastFuture', labelZh: '过去将来', labelEn: 'Past Future', anchor: 't₀ → t₁' },
];

export const TENSE_ASPECTS: Array<{
  id: TenseAspect;
  labelZh: string;
  labelEn: string;
  coreTag: string;
}> = [
  { id: 'simple', labelZh: '一般', labelEn: 'Simple', coreTag: 'V / did / will' },
  { id: 'continuous', labelZh: '进行', labelEn: 'Continuous', coreTag: 'be + V-ing' },
  { id: 'perfect', labelZh: '完成', labelEn: 'Perfect', coreTag: 'have + V₃' },
  { id: 'perfectContinuous', labelZh: '完成进行', labelEn: 'Perf. Cont.', coreTag: 'have been + V-ing' },
];

export const TENSE_MATRIX: TenseCell[] = [
  // Present
  {
    id: 'present-simple',
    time: 'present',
    aspect: 'simple',
    level: 'beginner',
    nameZh: '一般现在时',
    nameEn: 'Present Simple',
    formula: 'V / V-(e)s',
    markers: ['always', 'usually', 'every day', 'often'],
    usage: {
      zh: '表示经常性习惯、客观真理、普遍事实或当前状态。',
      en: 'Expresses habits, routines, general truths, and permanent states.',
    },
    example: 'She studies English every morning.',
    exampleZh: '她每天早上学英语。',
    lessonSlug: 'present-simple',
    timelineFocus: 0,
    timelineRange: [-1.2, 1.2],
    timelineStyle: 'wave',
  },
  {
    id: 'present-continuous',
    time: 'present',
    aspect: 'continuous',
    level: 'beginner',
    nameZh: '现在进行时',
    nameEn: 'Present Continuous',
    formula: 'am/is/are + V-ing',
    markers: ['now', 'at the moment', 'look!', 'currently'],
    usage: {
      zh: '表示说话此刻正在进行的动作，或现阶段持续进行的临时安排。',
      en: 'Describes actions happening right now or temporary ongoing situations.',
    },
    example: 'They are building a new bridge now.',
    exampleZh: '他们现在正在建造一座新桥。',
    lessonSlug: 'present-continuous',
    timelineFocus: 0,
    timelineRange: [-0.4, 0.4],
    timelineStyle: 'wave',
  },
  {
    id: 'present-perfect',
    time: 'present',
    aspect: 'perfect',
    level: 'intermediate',
    nameZh: '现在完成时',
    nameEn: 'Present Perfect',
    formula: 'have/has + V₃',
    markers: ['already', 'yet', 'since', 'for', 'so far'],
    usage: {
      zh: '强调过去发生的动作对“现在”产生的结果、影响，或从过去持续到现在。',
      en: 'Connects a past action to its present result or ongoing relevance.',
    },
    example: 'I have already finished the report.',
    exampleZh: '我已经完成了这份报告。',
    lessonSlug: 'present-perfect',
    timelineFocus: 0,
    timelineRange: [-1.1, 0],
    timelineStyle: 'bridge',
  },
  {
    id: 'present-perfectContinuous',
    time: 'present',
    aspect: 'perfectContinuous',
    level: 'intermediate',
    nameZh: '现在完成进行时',
    nameEn: 'Present Perfect Continuous',
    formula: 'have/has been + V-ing',
    markers: ['for two hours', 'since morning', 'all day'],
    usage: {
      zh: '强调从过去某时开始一直持续到现在，并且可能仍将继续的动作过程。',
      en: 'Emphasizes the duration of an action that started in the past and continues now.',
    },
    example: 'It has been raining since noon.',
    exampleZh: '从中午开始就一直在下雨。',
    lessonSlug: 'perfect-progress',
    timelineFocus: 0,
    timelineRange: [-1.2, 0],
    timelineStyle: 'wave',
  },

  // Past
  {
    id: 'past-simple',
    time: 'past',
    aspect: 'simple',
    level: 'beginner',
    nameZh: '一般过去时',
    nameEn: 'Past Simple',
    formula: 'V₂',
    markers: ['yesterday', 'last week', 'ago', 'in 2020'],
    usage: {
      zh: '叙述过去的事情或状态，时间也可以由上下文提供。',
      en: 'Describes completed actions or states at a specific point in the past.',
    },
    example: 'Tom wrote a letter yesterday.',
    exampleZh: '汤姆昨天写了一封信。',
    lessonSlug: 'past-future-simple',
    timelineFocus: -1,
    timelineStyle: 'point',
  },
  {
    id: 'past-continuous',
    time: 'past',
    aspect: 'continuous',
    level: 'intermediate',
    nameZh: '过去进行时',
    nameEn: 'Past Continuous',
    formula: 'was/were + V-ing',
    markers: ['at 8 pm yesterday', 'when', 'while'],
    usage: {
      zh: '表示过去某一具体时刻或时间段内正在进行的动作，常作背景动作。',
      en: 'Describes an action in progress at a specific moment in the past.',
    },
    example: 'I was reading when you called.',
    exampleZh: '你打电话时我正在看书。',
    lessonSlug: 'past-perfect-cont',
    timelineFocus: -1,
    timelineRange: [-1.4, -0.6],
    timelineStyle: 'wave',
  },
  {
    id: 'past-perfect',
    time: 'past',
    aspect: 'perfect',
    level: 'intermediate',
    nameZh: '过去完成时',
    nameEn: 'Past Perfect',
    formula: 'had + V₃',
    markers: ['by the time', 'before', 'after', 'until then'],
    usage: {
      zh: '表示“过去的过去”：在过去某一时间点或动作之前已经完成的动作。',
      en: 'Expresses an action completed before another past point ("past of the past").',
    },
    example: 'The train had left before we arrived.',
    exampleZh: '在我们到达之前火车就已经开走了。',
    lessonSlug: 'past-perfect-cont',
    timelineFocus: -1,
    timelineRange: [-1.8, -0.9],
    timelineStyle: 'bridge',
  },
  {
    id: 'past-perfectContinuous',
    time: 'past',
    aspect: 'perfectContinuous',
    level: 'advanced',
    nameZh: '过去完成进行时',
    nameEn: 'Past Perfect Continuous',
    formula: 'had been + V-ing',
    markers: ['for hours before...', 'since... until...'],
    usage: {
      zh: '表示在过去某一时刻之前一直在持续进行的动作，强调动作的持续性。',
      en: 'Shows an ongoing action continuing up to a specific point in the past.',
    },
    example: 'She had been waiting for an hour before he came.',
    exampleZh: '在他来之前她已经等了一个小时了。',
    lessonSlug: 'perfect-progress',
    timelineFocus: -0.9,
    timelineRange: [-1.8, -0.9],
    timelineStyle: 'wave',
  },

  // Future
  {
    id: 'future-simple',
    time: 'future',
    aspect: 'simple',
    level: 'beginner',
    nameZh: '一般将来时',
    nameEn: 'Future Simple',
    formula: 'will + V / be going to + V',
    markers: ['tomorrow', 'next year', 'soon', 'in two days'],
    usage: {
      zh: '表示将来发生的动作、临时决定（will）或预先计划/迹象（be going to）。',
      en: 'Expresses future actions, spontaneous decisions (will), or plans (be going to).',
    },
    example: 'We will launch the project tomorrow.',
    exampleZh: '我们明天将启动这个项目。',
    lessonSlug: 'future-plans',
    timelineFocus: 1,
    timelineStyle: 'point',
  },
  {
    id: 'future-continuous',
    time: 'future',
    aspect: 'continuous',
    level: 'intermediate',
    nameZh: '将来进行时',
    nameEn: 'Future Continuous',
    formula: 'will be + V-ing',
    markers: ['this time tomorrow', 'at 9 am next Monday'],
    usage: {
      zh: '表示将来某一具体时刻正在进行的动作，或礼貌询问他人计划。',
      en: 'Describes an action that will be in progress at a specific future moment.',
    },
    example: 'This time tomorrow I will be flying to London.',
    exampleZh: '明天这个时候我将正飞往伦敦。',
    lessonSlug: 'future-completion',
    timelineFocus: 1,
    timelineRange: [0.6, 1.4],
    timelineStyle: 'wave',
  },
  {
    id: 'future-perfect',
    time: 'future',
    aspect: 'perfect',
    level: 'intermediate',
    nameZh: '将来完成时',
    nameEn: 'Future Perfect',
    formula: 'will have + V₃',
    markers: ['by next Friday', 'by 2030', 'before you arrive'],
    usage: {
      zh: '表示到将来某一截止时间点之前“将已经完成”的动作。',
      en: 'Indicates an action that will be completed before a future deadline.',
    },
    example: 'By June, we will have completed the course.',
    exampleZh: '到六月时，我们将已经完成这门课程。',
    lessonSlug: 'future-completion',
    timelineFocus: 1.4,
    timelineRange: [0, 1.4],
    timelineStyle: 'future-anchor',
  },
  {
    id: 'future-perfectContinuous',
    time: 'future',
    aspect: 'perfectContinuous',
    level: 'advanced',
    nameZh: '将来完成进行时',
    nameEn: 'Future Perfect Continuous',
    formula: 'will have been + V-ing',
    markers: ['by next month, ... for 5 years'],
    usage: {
      zh: '从未来的参照点回看一段活动，强调到那时持续了多久。',
      en: 'Highlights the duration of an action continuing up to a future point.',
    },
    example: 'By next year, he will have been teaching for ten years.',
    exampleZh: '到明年，他就教书满十年了。',
    lessonSlug: 'future-duration',
    timelineFocus: 1.5,
    timelineRange: [-0.4, 1.5],
    timelineStyle: 'wave',
  },

  // Past Future
  {
    id: 'pastFuture-simple',
    time: 'pastFuture',
    aspect: 'simple',
    level: 'advanced',
    nameZh: '一般过去将来时',
    nameEn: 'Past Future Simple',
    formula: 'would + V / was/were going to + V',
    markers: ['said (that)... the next day', 'promised'],
    usage: {
      zh: '站在过去的视角看当时“将要发生”的动作，常用于宾语从句中。',
      en: 'Expresses a future action viewed from a past reference point.',
    },
    example: 'He said he would call me the next day.',
    exampleZh: '他说他第二天会给我打电话。',
    lessonSlug: 'future-in-past',
    timelineFocus: -0.3,
    timelineRange: [-1.4, -0.3],
    timelineStyle: 'bridge',
  },
  {
    id: 'pastFuture-continuous',
    time: 'pastFuture',
    aspect: 'continuous',
    level: 'advanced',
    nameZh: '过去将来进行时',
    nameEn: 'Past Future Continuous',
    formula: 'would be + V-ing',
    markers: ['told me ... at that time the next day'],
    usage: {
      zh: '表示从过去某时看，之后某刻正在进行的动作。',
      en: 'Describes an action expected to be in progress after a past moment.',
    },
    example: 'She knew she would be working late that night.',
    exampleZh: '她知道那天晚上自己会工作到很晚。',
    lessonSlug: 'future-in-past',
    timelineFocus: -0.4,
    timelineRange: [-0.8, 0],
    timelineStyle: 'wave',
  },
  {
    id: 'pastFuture-perfect',
    time: 'pastFuture',
    aspect: 'perfect',
    level: 'advanced',
    nameZh: '过去将来完成时',
    nameEn: 'Past Future Perfect',
    formula: 'would have + V₃',
    markers: ['expected ... by Friday'],
    usage: {
      zh: '从过去看，预计到随后某时已完成。反事实条件句也能用 would have done，含义要看语境。',
      en: 'Describes expected completion by a later point viewed from the past. Context distinguishes counterfactual uses.',
    },
    example: 'She expected that by Friday we would have finished.',
    exampleZh: '她当时预计，到周五我们就会完成。',
    lessonSlug: 'future-in-past',
    timelineFocus: -0.5,
    timelineRange: [-1.6, -0.5],
    timelineStyle: 'future-anchor',
  },
  {
    id: 'pastFuture-perfectContinuous',
    time: 'pastFuture',
    aspect: 'perfectContinuous',
    level: 'advanced',
    nameZh: '过去将来完成进行时',
    nameEn: 'Past Future Perf. Cont.',
    formula: 'would have been + V-ing',
    markers: ['by the end of that year, ... for ...'],
    usage: {
      zh: '表示从过去角度推算持续到随后某刻的动作时长（高阶书面/虚拟语境）。',
      en: 'Expresses duration continuing up to a point after a past reference.',
    },
    example: 'He said that by May he would have been living there for five years.',
    exampleZh: '他说到那年五月他就在那儿住满五年了。',
    lessonSlug: 'future-duration',
    timelineFocus: -0.2,
    timelineRange: [-1.5, -0.2],
    timelineStyle: 'wave',
  },
];

export function getTenseCell(time: TenseTime, aspect: TenseAspect): TenseCell {
  return (
    TENSE_MATRIX.find((cell) => cell.time === time && cell.aspect === aspect) ?? TENSE_MATRIX[0]
  );
}
