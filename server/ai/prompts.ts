import { CHAPTERS, findLesson, getSample } from '../../src/data/curriculum';
import type { AiChatRequestBody } from '../../src/shared/aiTypes';
import type { Lang } from '../../src/types';

import { localizeLesson } from '../../src/data/englishLessons';

export const CHAPTER_PROMPTS: Record<string, string> = Object.fromEntries(
  CHAPTERS.map((chapter) => [chapter.id, [
    `【${chapter.number} ${chapter.title} · ${chapter.titleEn}】`,
    `本章涵盖 ${chapter.lessons.map((lesson) => lesson.title).join('、')}。`,
    '以当前题目的语境为准，用对比例句解释形式和含义。区分常见用法、语体差异和语法限制，避免绝对化口诀或固定概率。若其他答案在不同语境下也成立，说明条件。',
  ].join('\n')])
);

function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function buildBasePrompt(lang: Lang): string {
  if (lang === 'en') {
    return [
      'You are the dedicated AI Grammar Tutor for "Syntax Lab", a visual English grammar learning platform.',
      'Learners explore word order, tense timelines, and clause trees with interactive diagrams and step-by-step formulas.',
      'Guidelines:',
      '1. Respond in clear, encouraging English. Highlight key words or structures using backticks or **bold**.',
      '2. Anchor explanations to the current grammar level, step rule, and sentence breakdown (keep replies concise, 3–6 sentences or clear bullet points).',
      '3. Stay strictly focused on English grammar, syntax, usage, and practice questions; politely steer off-topic requests back to English learning.',
    ].join('\n');
  }

  return [
    '你是英语语法可视化学习平台「Syntax Lab」的专属 AI 语法导师。',
    '学习者正在通过等距词块语序动画、时态时间轴、句法树和分步公式学习初/中/高级英语语法。',
    '回答准则：',
    '1. 默认使用简体中文回答，英文例句与关键语法变形词请用反引号或加粗标出（例如：`had left`、`was written`）。',
    '2. 紧扣当前级别（初级/中级/高级）与本课步骤逻辑，直击常见中式英语误区，解释清晰精炼（通常 3~6 句话或分点列举）。',
    '3. 仅回答与英语语法、词法、句法、时态及当前题目相关的问题；遇到无关话题请礼貌引导回英语语法学习。',
  ].join('\n');
}

export function buildTutorSystemPrompt(body: AiChatRequestBody): string {
  const { chapter, lesson: original } = findLesson(body.lessonSlug || 'nouns-articles');
  const lesson = localizeLesson(original, body.lang);
  const safeStepIndex = Math.max(
    0,
    Math.min(lesson.steps.length - 1, Number.isInteger(body.stepIndex) ? Number(body.stepIndex) : 0)
  );
  const step = lesson.steps[safeStepIndex];
  const sampleId =
    body.sampleId && lesson.sampleIds.includes(body.sampleId)
      ? body.sampleId
      : lesson.sampleIds[0];
  const sample = getSample(sampleId);

  const formulaText = step
    .buildFormula(sample)
    .map((line) => line.tokens.map((t) => t.text).join(''))
    .join('\n');

  const breakdownText = step
    .buildBreakdown(sample)
    .map((row) => `- ${row.key}: ${row.value}`)
    .join('\n');

  const stepSummary = step.paragraphs.map(stripHtmlTags).join(' ');
  const chapterGuide = CHAPTER_PROMPTS[chapter.id] ?? CHAPTER_PROMPTS.ch01;

  const contextLines = [
    `【当前页面】${body.page}`,
    `【语法级别】${lesson.level}`,
    `【当前章节】Ch${chapter.number}. ${chapter.title} (${chapter.id})`,
    `【当前课程】${lesson.title} (${lesson.slug}) — ${lesson.subtitle}`,
    `【当前步骤】第 ${safeStepIndex + 1}/${lesson.steps.length} 步 [${step.tag}] ${step.title}`,
    `【步骤要点】${stepSummary}`,
    step.note ? `【教材提示】${step.note.label}：${stripHtmlTags(step.note.text)}` : '',
    `【当前示例】${sample.title} | A：${sample.baseSentence} | B：${sample.targetSentence} (${sample.meaningZh})`,
    `【本步公式推导】\n${formulaText}`,
    `【当前结构拆解】\n${breakdownText}`,
  ].filter(Boolean);

  if (body.page === 'practice' || body.page === 'tenses') {
    return [buildBasePrompt(body.lang), chapterGuide, ...contextLines.slice(0, 4),
      'Focus on the selected exercise or tense in the user message.'].join('\n\n');
  }

  return [buildBasePrompt(body.lang), chapterGuide, contextLines.join('\n')].join('\n\n');
}
