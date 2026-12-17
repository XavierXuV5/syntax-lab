import type { GrammarLevel, GrammarSample, Lang, Lesson } from '../../types';
import type { Contrast, WorkedExample } from './types';
import { stage1 } from './stage1';
import { stage2 } from './stage2';
import { stage3 } from './stage3';
import { stage4 } from './stage4';
import { stage5 } from './stage5';
import { stage6 } from './stage6';

export const STAGES = [
  { zh: '词法基础', en: 'Word classes', level: 'beginner', chapters: stage1 },
  { zh: '动词与基本句法', en: 'Basic syntax', level: 'beginner', chapters: stage2 },
  { zh: '时态、语态与情态', en: 'Time and modality', level: 'intermediate', chapters: stage3 },
  { zh: '复杂句结构', en: 'Complex clauses', level: 'intermediate', chapters: stage4 },
  { zh: '高级句法', en: 'Advanced syntax', level: 'advanced', chapters: stage5 },
  { zh: '阅读与写作', en: 'Reading and writing', level: 'advanced', chapters: stage6 },
] as const;

export const SYLLABUS = STAGES.flatMap((stage, index) =>
  stage.chapters.map((chapter) => ({ ...chapter, stage: index, level: stage.level }))
).map((chapter, index) => {
  const number = String(index + 1).padStart(2, '0');
  return { ...chapter, number, id: 'ch' + number };
});

export const COURSE_LEVELS = new Map(SYLLABUS.flatMap(({ level, lessons }) =>
  lessons.map((lesson) => [typeof lesson === 'string' ? lesson : lesson.slug, level] as const)
));

export const CONTRASTS = SYLLABUS.flatMap(({ level, topic, lessons }) =>
  lessons.flatMap((unit) => typeof unit === 'string' ? [] : [{ ...unit, level, topic }])
);

export function sentence(example: WorkedExample): string {
  return example.prompt.replace('___', example.answer);
}

export const EXTRA_SAMPLES: Record<string, GrammarSample> = Object.fromEntries(
  CONTRASTS.map((unit) => {
    const [a, b] = unit.examples;
    const id = 'pair-' + unit.slug;
    return [id, {
      id, level: unit.level, title: a.answer === b.answer ? a.answer : a.answer + ' / ' + b.answer,
      baseSentence: sentence(a), targetSentence: sentence(b),
      meaningZh: unit.zh, grammarTag: unit.en,
      audioText: unit.examples.map(sentence).join(' '),
    }];
  })
);

// The worked examples, highlights and answer key use the same underlying text.
export function contrastLesson(unit: Contrast, level: GrammarLevel, lang: Lang): Lesson {
  const en = lang === 'en';
  const labels = ['A', 'B'];
  return {
    slug: unit.slug, level, title: unit[lang], subtitle: unit[en ? 'zh' : 'en'] + ' · ' + unit.examples.map((e) => e.answer).join(' / '),
    sampleIds: ['pair-' + unit.slug],
    steps: unit.examples.map((example, index) => ({
      shortLabel: labels[index] + ' · ' + example.answer,
      title: sentence(example),
      tag: (en ? 'Example ' : '例句 ') + labels[index],
      paragraphs: [example[lang]],
      activeLines: [index + 1],
      note: { label: en ? 'Compare' : '对照另一句', text: sentence(unit.examples[1 - index]) },
      buildStage: () => ({
        mode: 'classify', badge: unit[lang],
        classify: {
          sentenceParts: true,
          cards: unit.examples.map((item, i) => {
            const [before, after] = item.prompt.split('___');
            return {
              title: (en ? 'Example ' : '例句 ') + labels[i], active: i === index,
              example: item.answer, reading: before.trim(),
              rule: after.trim(),
            };
          }),
          footer: sentence(example),
        },
      }),
      buildFormula: () => unit.examples.map((item) => {
        const [before, after] = item.prompt.split('___');
        return { tokens: [
          { kind: 'plain', text: before }, { kind: 'kw', text: item.answer }, { kind: 'plain', text: after },
        ] };
      }),
      buildBreakdown: () => unit.examples.map((item, i) => ({
        key: labels[i], value: item.answer, highlight: index === i,
      })),
    })),
  };
}
