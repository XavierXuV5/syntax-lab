import { expect, test } from 'bun:test';
import { ALL_LESSONS } from '../src/data/curriculum';
import { PRACTICE_BANK } from '../src/data/practiceBank';
import { createPracticeQuestion, localizeQuestion, masteredCount, questionPool, recordResult, type Progress } from '../src/practice';

test('every lesson has two unique, gradeable questions at the right level', () => {
  expect(new Set(PRACTICE_BANK.map((q) => q.id)).size).toBe(PRACTICE_BANK.length);
  expect(new Set(PRACTICE_BANK.map((q) => q.prompt)).size).toBe(PRACTICE_BANK.length);
  for (const lesson of ALL_LESSONS) {
    const filters = { mode: 'lesson' as const, lessonSlug: lesson.slug };
    const pool = questionPool(filters);
    expect(pool.length).toBeGreaterThanOrEqual(2);
    for (const item of pool) {
      expect(item.level).toBe(lesson.level);
      expect(item.prompt.split('___')).toHaveLength(2);
      expect(new Set([item.answer, ...item.distractors]).size).toBe(4);
      expect(createPracticeQuestion('en', { ...filters, excludeId: item.id }).item.id).not.toBe(item.id);
    }
  }
});

test('empty topic intersections never return unrelated questions', () => {
  const filters = { level: 'beginner', topic: 'subjunctive' } as const;
  expect(questionPool(filters)).toHaveLength(0);
  expect(() => createPracticeQuestion('zh', filters)).toThrow(RangeError);
});

test('switching language preserves the question and option order', () => {
  const q = createPracticeQuestion('zh');
  const en = localizeQuestion(q, 'en');
  expect(en.item.id).toBe(q.item.id);
  expect(en.options).toEqual(q.options);
  expect(en.explanation).toBe(q.item.explanationEn);
});

test('wrong answers, spaced review, mastery and relapse', () => {
  const progress: Progress = {};
  const { id, lessonSlug } = PRACTICE_BANK[0];
  const day = 86_400_000;
  recordResult(progress, id, false, 0);
  expect(questionPool({ mode: 'mistakes', progress })).toEqual([PRACTICE_BANK[0]]);
  recordResult(progress, id, true, 0);
  expect(questionPool({ mode: 'mistakes', progress })).toHaveLength(0);
  expect(questionPool({ mode: 'due', progress }, day - 1)).toHaveLength(0);
  expect(questionPool({ mode: 'due', progress }, day)).toHaveLength(1);
  recordResult(progress, id, true, day);
  expect(progress[id].due).toBe(4 * day);
  expect(masteredCount(progress, lessonSlug)).toBe(1);
  recordResult(progress, id, false, 4 * day);
  expect(masteredCount(progress)).toBe(0);
});
