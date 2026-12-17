import { expect, test } from 'bun:test';
import { CONTRASTS, contrastLesson, sentence } from '../src/data/course';
import { getSample } from '../src/data/curriculum';
import { comparisonQuestions, phraseOffset, promptCues } from '../src/engine/stageCues';
import { StageMotion, progress, smooth } from '../src/engine/stageMotion';

test('animation cues match whole words outside the original blank in both languages', () => {
  const slugs = CONTRASTS.map(unit => unit.slug).sort();
  expect(Object.keys(promptCues).sort()).toEqual(slugs);
  expect([...comparisonQuestions.keys()].sort()).toEqual(slugs);
  for (const unit of CONTRASTS) {
    for (const lang of ['zh', 'en'] as const) {
      expect(comparisonQuestions.get(unit.slug)![lang].length).toBeGreaterThan(0);
      const lesson = contrastLesson(unit, unit.level, lang);
      const sample = getSample(lesson.sampleIds[0]);
      for (const step of lesson.steps) {
        const lines = step.buildFormula(sample);
        expect(lines).toHaveLength(2);
        lines.forEach(({ tokens }, i) => {
          const [before, answer, after] = tokens.map(token => token.text);
          const cue = promptCues[unit.slug][i];
          const context = before.includes(cue) ? before : after;
          const offset = context.indexOf(cue);
          expect(offset).toBeGreaterThanOrEqual(0);
          expect(context[offset - 1] ?? ' ').not.toMatch(/[A-Za-z]/);
          expect(context[offset + cue.length] ?? ' ').not.toMatch(/[A-Za-z]/);
          expect(answer).toBe(unit.examples[i].answer);
          expect(before + answer + after).toBe(sentence(unit.examples[i]));
        });
      }
    }
  }
});

test('seeking backwards restores the same positions and opacity without stacking transforms', () => {
  const motion = new StageMotion();
  const attrs: Record<string, string> = { transform: 'rotate(30)' };
  const block = {
    style: { opacity: '' },
    getAttribute: (key: string) => attrs[key],
    setAttribute: (key: string, value: string) => { attrs[key] = value; },
  };
  motion.reveal(block as unknown as SVGElement, 0.25, 0.75, -10, 20);
  for (const t of [0, 0.5, 1, 0.5, 0, 1]) {
    motion.draw(t);
    const expected = 1 - t;
    expect(attrs.transform).toBe('translate(' + -10 * expected + ' ' + 20 * expected + ') rotate(30)');
    expect(block.style.opacity).toBe(String(t));
  }
  expect(smooth(progress(0, 0.1, 0.6))).toBe(0);
  expect(smooth(progress(1, 0.1, 0.6))).toBe(1);
});

test('moving blocks originate at complete words in the source sentence', () => {
  expect(phraseOffset('If I had known the truth', 'I')).toBe(3);
  expect(phraseOffset('Tom wrote the letter.', 'The letter')).toBe(10);
  expect(phraseOffset('They are building the bridge.', 'built')).toBe(-1);
  expect(phraseOffset('The bus comes here.', 'Here')).toBe(14);
});
