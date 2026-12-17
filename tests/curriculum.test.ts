import { describe, expect, test } from 'bun:test';
import { ALL_LESSONS, CHAPTERS, findLesson, getSample } from '../src/data/curriculum';
import { GRAMMAR_SAMPLES } from '../src/data/grammarSamples';
import { IRREGULAR_VERBS, PATTERN_MATRIX_CARDS } from '../src/data/irregularVerbs';
import { PRACTICE_BANK } from '../src/data/practiceBank';
import { TENSE_ASPECTS, TENSE_MATRIX, TENSE_TIMES, getTenseCell } from '../src/data/tenses';
import {
  createPracticeQuestion,
  isPracticeInputCorrect,
  renderFinderResults,
} from '../src/components/modals';
import { renderTenseMatrixPageHtml } from '../src/components/tenseMatrixPage';
import { renderPracticePageHtml } from '../src/components/practicePage';
import { renderChartContentHtml, renderChartPageHtml } from '../src/components/chartPage';
import { renderChallengePageHtml } from '../src/components/challengePage';
import { escapeHtml } from '../src/utils/html';

describe('Curriculum & grammar sample integrity', () => {
  test('has 9 chapters and 27 lessons evenly distributed across beginner, intermediate, advanced', () => {
    expect(CHAPTERS.length).toBe(9);
    expect(ALL_LESSONS.length).toBe(27);

    const beginner = ALL_LESSONS.filter((l) => l.level === 'beginner');
    const intermediate = ALL_LESSONS.filter((l) => l.level === 'intermediate');
    const advanced = ALL_LESSONS.filter((l) => l.level === 'advanced');
    expect(beginner.length).toBe(9);
    expect(intermediate.length).toBe(9);
    expect(advanced.length).toBe(9);
  });

  test('every lesson resolves valid samples and builds stage/formula/breakdown cleanly without undefined', () => {
    const validModes = new Set(['strip', 'timeline', 'classify', 'matrix', 'tree']);
    for (const lesson of ALL_LESSONS) {
      expect(lesson.sampleIds.length).toBeGreaterThan(0);
      expect(lesson.steps.length).toBeGreaterThan(0);
      const found = findLesson(lesson.slug);
      expect(found.lesson.slug).toBe(lesson.slug);

      for (const sampleId of lesson.sampleIds) {
        const sample = getSample(sampleId);
        expect(GRAMMAR_SAMPLES[sampleId]).toBeDefined();
        expect(sample.id).toBe(sampleId);
        expect(sample.audioText.length).toBeGreaterThan(0);

        for (const step of lesson.steps) {
          const stage = step.buildStage(sample);
          const formula = step.buildFormula(sample);
          const breakdown = step.buildBreakdown(sample);

          expect(validModes.has(stage.mode)).toBe(true);
          expect(stage.badge.length).toBeGreaterThan(0);
          expect(stage.badge).not.toContain('undefined');

          if (stage.mode === 'strip') {
            expect(stage.slots?.length).toBeGreaterThan(0);
          } else if (stage.mode === 'timeline') {
            expect(stage.timeline).toBeDefined();
            expect(stage.timeline!.result.length).toBeGreaterThan(0);
          } else if (stage.mode === 'tree') {
            expect(stage.tree).toBeDefined();
            expect(stage.tree!.mainClause.length).toBeGreaterThan(0);
            expect(stage.tree!.subClause.tokens.length).toBeGreaterThan(0);
          } else if (stage.mode === 'classify') {
            expect(stage.classify?.cards.length).toBeGreaterThan(1);
          } else if (stage.mode === 'matrix') {
            expect(stage.matrix?.tiles.length).toBeGreaterThan(1);
          }

          expect(formula.length).toBeGreaterThan(0);
          for (const line of formula) {
            const lineText = line.tokens.map((t) => t.text).join('');
            expect(lineText).not.toContain('undefined');
          }

          expect(breakdown.length).toBeGreaterThan(0);
          for (const row of breakdown) {
            expect(row.value.length).toBeGreaterThan(0);
            expect(row.value).not.toContain('undefined');
          }
        }
      }
    }
  });
});

describe('16 Tenses 4x4 matrix & Irregular Verbs', () => {
  test('tense matrix covers all 4 times x 4 aspects = 16 unique cells with valid lesson links', () => {
    expect(TENSE_TIMES.length).toBe(4);
    expect(TENSE_ASPECTS.length).toBe(4);
    expect(TENSE_MATRIX.length).toBe(16);

    const slugSet = new Set(ALL_LESSONS.map((l) => l.slug));
    for (const tm of TENSE_TIMES) {
      for (const asp of TENSE_ASPECTS) {
        const cell = getTenseCell(tm.id, asp.id);
        expect(cell.time).toBe(tm.id);
        expect(cell.aspect).toBe(asp.id);
        expect(cell.formula.length).toBeGreaterThan(0);
        expect(slugSet.has(cell.lessonSlug)).toBe(true);
      }
    }
  });

  test('irregular verbs and pattern cards link to valid lessons', () => {
    expect(IRREGULAR_VERBS.length).toBeGreaterThan(25);
    const slugSet = new Set(ALL_LESSONS.map((l) => l.slug));
    for (const card of PATTERN_MATRIX_CARDS) {
      expect(slugSet.has(card.lessonSlug)).toBe(true);
    }
  });
});

describe('Practice bank, grading & UI view renderers', () => {
  test('createPracticeQuestion supports level and topic filters with 4 unique options', () => {
    expect(PRACTICE_BANK.length).toBeGreaterThanOrEqual(24);
    for (const lvl of ['beginner', 'intermediate', 'advanced'] as const) {
      const q = createPracticeQuestion('zh', { level: lvl });
      expect(q.level).toBe(lvl);
      expect(q.options.length).toBe(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(q.answerText);
    }
  });

  test('isPracticeInputCorrect handles contractions, case, and punctuation tolerance', () => {
    const q = createPracticeQuestion('zh', { level: 'beginner', topic: 'foundation' });
    const negItem = PRACTICE_BANK.find((i) => i.id === 'q-neg-dont')!;
    const negQ = {
      item: negItem,
      level: negItem.level,
      topic: negItem.topic,
      targetLabel: negItem.focusLabelZh,
      lessonSlug: negItem.lessonSlug,
      options: [negItem.answer, ...negItem.distractors],
      answerText: negItem.answer,
      acceptedAliases: negItem.acceptedAliases ?? [],
      fullSentence: negItem.fullTemplate.replace('___', negItem.answer),
      explanation: negItem.explanationZh,
    };

    expect(isPracticeInputCorrect("doesn't", negQ)).toBe(true);
    expect(isPracticeInputCorrect(' DOES NOT ', negQ)).toBe(true);
    expect(isPracticeInputCorrect("don't", negQ)).toBe(false);
    expect(isPracticeInputCorrect('', q)).toBe(false);
  });

  test('renderers produce expected HTML containers and escape unsafe strings', () => {
    expect(escapeHtml(`<script>"a"&'b'</script>`)).toBe(
      '&lt;script&gt;&quot;a&quot;&amp;&#39;b&#39;&lt;/script&gt;'
    );

    const tenseHtml = renderTenseMatrixPageHtml(
      { filter: 'all', selectedTime: 'present', selectedAspect: 'perfect' },
      'zh',
      { speaker: '', chevRight: '' }
    );
    expect(tenseHtml).toContain('tense-page');
    expect(tenseHtml).toContain('have/has + V-ed');

    const q = createPracticeQuestion('en');
    const practiceHtml = renderPracticePageHtml(
      {
        mode: 'choice',
        levelFilter: 'all',
        topicFilter: 'all',
        question: q,
        answered: null,
        isCorrect: false,
        total: 4,
        correct: 3,
        streak: 2,
        bestStreak: 3,
        history: [],
      },
      '',
      'en'
    );
    expect(practiceHtml).toContain('practice-page');
    expect(practiceHtml).toContain('75%');

    const chartHtml = renderChartPageHtml({ tab: 'tenses', level: 'all', query: '' }, 'zh');
    expect(chartHtml).toContain('chart-page');
    expect(chartHtml).toContain('Present Simple');

    const patternsHtml = renderChartContentHtml({ tab: 'patterns', level: 'advanced', query: '' }, 'zh');
    expect(patternsHtml).toContain('inversion-rules');

    const challengeHtml = renderChallengePageHtml(
      {
        status: 'running',
        timeLeft: 8,
        score: 4,
        total: 5,
        streak: 2,
        maxStreak: 3,
        best: 9,
        question: q,
        lastResult: { prompt: q.item.prompt, answerText: q.answerText, isCorrect: true },
      },
      '',
      'zh'
    );
    expect(challengeHtml).toContain('challenge-page');
    expect(challengeHtml).toContain('is-urgent');

    const finderHtml = renderFinderResults('虚拟', 'zh');
    expect(finderHtml).toContain('subjunctive-if');
  });
});
