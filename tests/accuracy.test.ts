import { expect, test } from 'bun:test';
import { ALL_LESSONS, CHAPTERS, findLesson, getSample } from '../src/data/curriculum';
import { CHAPTER_READING } from '../src/data/course/reading';
import { CONTRASTS, sentence } from '../src/data/course';
import { localizeLesson } from '../src/data/englishLessons';
import { PRACTICE_BANK } from '../src/data/practiceBank';
import { TENSE_MATRIX } from '../src/data/tenses';
import { createPracticeQuestion, isPracticeInputCorrect } from '../src/practice';

test('every chapter has reading and each lesson has matching difficulty and practice', () => {
  for (const chapter of CHAPTERS) {
    expect(CHAPTER_READING[chapter.id]?.length).toBeGreaterThan(0);
    for (const link of CHAPTER_READING[chapter.id]) {
      expect(new URL(link.url).protocol).toBe('https:');
    }
  }
  for (const l of ALL_LESSONS) {
    for (const id of l.sampleIds) expect(getSample(id).level).toBe(l.level);
    expect(PRACTICE_BANK.filter((q) => q.lessonSlug === l.slug).length).toBeGreaterThanOrEqual(2);
  }
});

test('each contrast aligns both languages, example, formula, visual highlight and answer', () => {
  for (const unit of CONTRASTS) {
    const { lesson } = findLesson(unit.slug);
    const sample = getSample(lesson.sampleIds[0]);
    for (const [i, example] of unit.examples.entries()) {
      const q = PRACTICE_BANK.find((q) => q.id === 'q-' + unit.slug + '-' + i)!;
      const full = sentence(example);
      expect(q.prompt.replace('___', q.answer)).toBe(full);
      expect(i === 0 ? sample.baseSentence : sample.targetSentence).toBe(full);
      for (const lang of ['en', 'zh'] as const) {
        const step = localizeLesson(lesson, lang).steps[i];
        expect(step.title).toBe(full);
        expect(step.paragraphs[0]).toBe(lang === 'en' ? q.explanationEn : q.explanationZh);
        expect(step.buildFormula(sample)[i].tokens.map((t) => t.text).join('')).toBe(full);
        const active = step.buildStage(sample).classify!.cards.filter((card) => card.active);
        expect(active.map((card) => card.example)).toEqual([q.answer]);
      }
    }
  }
});

test('accepted variants cannot also be distractors', () => {
  const base = createPracticeQuestion();
  for (const item of PRACTICE_BANK) {
    const question = { ...base, answerText: item.answer, acceptedAliases: item.acceptedAliases ?? [] };
    expect(isPracticeInputCorrect(item.answer, question)).toBe(true);
    for (const wrong of item.distractors) expect(isPracticeInputCorrect(wrong, question)).toBe(false);
  }
});

test('legacy diagrams distinguish agent case, emphasis and different time frames', () => {
  const stage = (slug: string, index: number, sample: string) =>
    findLesson(slug).lesson.steps[index].buildStage(getSample(sample));
  const words = (slug: string, index: number, sample: string) =>
    stage(slug, index, sample).slots!.map((s) => s.value).join(' ');
  expect(words('passive-voice', 0, 'pas-report')).toBe('the report has been finished by her');
  expect(words('questions-negatives', 2, 'qn-went')).toBe('When did he go home?');
  expect(words('pronouns-cases', 2, 'pro-they')).toBe('they built it themselves');
  expect(words('tense-system-map', 0, 'tsm-write')).toBe('will have written');
  expect(stage('be-there-be', 1, 'be-student').classify?.cards[0].example).toBe('She is ready.');
  expect(stage('past-perfect-cont', 1, 'ppc-leave').timeline!.result).toContain('was leaving');
  expect(TENSE_MATRIX.find((t) => t.id === 'pastFuture-perfect')!.example).toContain('expected');
  expect(findLesson('present-perfect').lesson.steps[1].paragraphs.join()).toContain('since yesterday');
});
