import { findLesson, getSample } from '../../src/data/curriculum';
import type { AiChatRequestBody } from '../../src/shared/aiTypes';
import type { Lang } from '../../src/types';

export const CHAPTER_PROMPTS: Record<string, string> = {
  ch01: [
    '【章节教学重心：Ch01 词性与句子基石 (Beginner)】',
    '- 冠词 a/an 判定看单词首音素（an hour / a university），而非拼写字母；不可数名词泛指用零冠词 ∅。',
    '- 代词格位严格区分主格、宾格、形容词性物主（+名词）与名词性物主（独立使用）。',
    '- 形容词修饰名词/作表语，副词修饰动词/形容词；比较级短词加 -er，多音节及 -ly 副词加 more。',
  ].join('\n'),
  ch02: [
    '【章节教学重心：Ch02 五大基本句型与基本句式 (Beginner)】',
    '- 五大句型核心在于动词属性：SV、SVP、SVO、SVOO（双宾）、SVOC（宾补）；用插入 be 动词法秒判 SVOO vs SVOC。',
    '- There be 存在句遵循“就近原则”，禁止写成 There have。',
    '- 实义动词变疑问/否定必须召唤 do/does/did，同时三单 -s 或过去时态被助动词吸走，动词还原原形。',
  ].join('\n'),
  ch03: [
    '【章节教学重心：Ch03 四大基础时态 (Beginner)】',
    '- 一般现在时表达习惯与真理，主语三单需按 +s / +es / 去y改ies 变形。',
    '- 现在进行时必须包含 be + V-ing（绝不能漏掉 be）；注意去哑音 e 与重读闭音节双写规则。',
    '- 一般过去时强调过去已结束的点（yesterday/ago），一般将来时对比 will（临时决定/预测）与 be going to（计划/征兆）。',
  ].join('\n'),
  ch04: [
    '【章节教学重心：Ch04 完成时与进阶时态拼图 (Intermediate)】',
    '- 警示中式英语误区：现在完成时（have/has + V-ed）落脚点在“现在”，绝不可直接搭配具体过去时间点（yesterday/in 2020）。',
    '- for/since 时间跨度必须搭配延续性动词，不可用 buy/die/leave 等瞬间动词直接接一段时间。',
    '- 过去完成时（had done）表示“过去的过去”，需结合过去参照点理解；16 时态遵守 Time → Perfect → Continuous 助动词拼装链。',
  ].join('\n'),
  ch05: [
    '【章节教学重心：Ch05 语态与情态动词 (Intermediate)】',
    '- 被动语态核心结构为 be + V-ed，所有时态变化只体现在 be 上（如进行时被动 is being done，完成时被动 has been done）。',
    '- 警示 mustn\'t（绝对禁止）与 don\'t have to / needn\'t（不必）的语义巨大差异。',
    '- 情态动词表推测：肯定用 must，否定推测绝不用 mustn\'t 而用 can\'t / couldn\'t；对过去推测/悔恨用 modal + have + V-ed。',
  ].join('\n'),
  ch06: [
    '【章节教学重心：Ch06 并列句与三大从句 (Intermediate)】',
    '- 名词性从句中 that 不作成分、what 兼作主/宾/表语；所有名词性从句内部一律保持陈述句语序。',
    '- 定语从句判断关系词先看从句是否缺主/宾/定（which/that/who/whose）还是缺状语（where/when/why）；逗号后非限制性定语从句不用 that。',
    '- 状语从句核心法则：时间/条件从句“主将从现”；although 不与 but 连用，because 不与 so 连用。',
  ].join('\n'),
  ch07: [
    '【章节教学重心：Ch07 非谓语动词体系 (Advanced)】',
    '- 一个简单句只能有一个谓语，其余动词必须降级为非谓语：to do（将来/目的）、V-ing（主动/进行）、V-ed（被动/完成）。',
    '- 不定式逻辑主语：评价事物属性用 for sb.，评价人的品格用 of sb.。',
    '- 分词作状语必须与主句主语逻辑一致；前后主语不同时，保留各自小主语构成独立主格（如 Weather permitting, ...）。',
  ].join('\n'),
  ch08: [
    '【章节教学重心：Ch08 虚拟语气与条件体系 (Advanced)】',
    '- If 虚拟条件句遵守时态倒退一格原则（与现在相反用 were/did + would do；与过去相反用 had done + would have done）。',
    '- 省略 if 的倒装将 were/had/should 提前至主语前；错综时间虚拟需分别按从句与主句各自对应的时间判断动词形态。',
    '- suggest/insist/demand 等表示建议命令时后接 (should) + V₁，但表“暗示/坚持客观事实”时用正常陈述时态。',
  ].join('\n'),
  ch09: [
    '【章节教学重心：Ch09 特殊句式与长难句实战 (Advanced)】',
    '- 否定词或 Only+状语 置于句首触发部分倒装（Aux + S + V）；Only+主语不倒装；完全倒装主语为代词时不倒装。',
    '- It is/was...that/who 强调句可用“删框检验法”判定（去掉外框后仍完整成句）。',
    '- 长难句拆解遵循三步法：提取主干谓语 → 剥离定状从句与非谓语层 → 按中文语序重构语义。',
  ].join('\n'),
};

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
  const { chapter, lesson } = findLesson(body.lessonSlug || 'nouns-articles');
  const safeStepIndex = Math.max(
    0,
    Math.min(lesson.steps.length - 1, Number.isFinite(body.stepIndex) ? Number(body.stepIndex) : 0)
  );
  const step = lesson.steps[safeStepIndex];
  const sampleId =
    body.sampleId && lesson.sampleIds.includes(body.sampleId)
      ? body.sampleId
      : body.sampleId || lesson.sampleIds[0];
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
    `【当前示例】${sample.title} | 原句/基准：${sample.baseSentence} | 目标句：${sample.targetSentence} (${sample.meaningZh})`,
    `【本步公式推导】\n${formulaText}`,
    `【当前结构拆解】\n${breakdownText}`,
  ].filter(Boolean);

  if (body.extraContext) {
    const extra: string[] = [];
    if (body.extraContext.level) extra.push(`题目难度：${body.extraContext.level}`);
    if (body.extraContext.questionPrompt) extra.push(`题目：${body.extraContext.questionPrompt}`);
    if (body.extraContext.userAnswer) extra.push(`用户作答：${body.extraContext.userAnswer}`);
    if (body.extraContext.correctAnswer) extra.push(`正确答案：${body.extraContext.correctAnswer}`);
    if (body.extraContext.tenseCoord) extra.push(`时态矩阵选中：${body.extraContext.tenseCoord}`);
    if (body.extraContext.tenseFormula) extra.push(`时态结构公式：${body.extraContext.tenseFormula}`);
    if (extra.length > 0) {
      contextLines.push(`【页面实时附加上下文】\n${extra.join('\n')}`);
    }
  }

  return [buildBasePrompt(body.lang), chapterGuide, contextLines.join('\n')].join('\n\n');
}
