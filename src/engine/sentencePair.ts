import type { FormulaLine, StageState } from '../types';
import { promptCues } from './stageCues';
import { progress, smooth, StageMotion } from './stageMotion';
import { el, setAttrs } from './svg';

// Preserve spaces and punctuation from the formula, even next to a blank.
// Wrap only between words, never inside either highlighted phrase.
function drawLine(group: SVGGElement, line: FormulaLine, cue: string) {
  const [before, keyword, after] = line.tokens.map(token => token.text);
  const sentence = before + keyword + after;
  const start = before.length;
  const end = start + keyword.length;
  const clue = before.includes(cue) ? before.indexOf(cue) : end + after.indexOf(cue);
  const spans = [
    { start, end, kind: 'answer' },
    { start: clue, end: clue + cue.length, kind: 'cue' },
  ].sort((a, b) => a.start - b.start);
  const label = el('text', {
    x: 356, y: 90, class: 'en', 'text-anchor': 'middle',
    fill: 'var(--ink)', 'font-size': 27, 'font-weight': 600,
    style: 'white-space: pre',
  });
  group.append(label);
  label.textContent = sentence;
  let split = -1;
  if (label.getComputedTextLength() > 534) {
    const middle = sentence.length / 2;
    for (let i = 1; i < sentence.length; i++) {
      if (sentence[i] !== ' ' || spans.some(s => i >= s.start && i < s.end)) continue;
      if (Math.abs(i - middle) < Math.abs(split - middle)) split = i;
    }
  }
  label.remove();
  const rows = split < 0 ? [[0, sentence.length]] : [[0, split], [split + 1, sentence.length]];
  const boxes: Record<string, DOMRect> = {};
  rows.forEach(([left, right], index) => {
    const row = label.cloneNode(false) as SVGTextElement;
    row.setAttribute('y', String(rows.length === 1 ? 90 : 68 + index * 51));
    group.append(row);
    let cursor = left;
    for (const span of spans) {
      if (span.start < left || span.end > right) continue;
      row.append(sentence.slice(cursor, span.start));
      const answer = span.kind === 'answer';
      const part = el('tspan', {
        'data-part': span.kind, 'font-weight': 800,
        fill: answer ? 'transparent' : 'var(--teal-ink)',
        dx: answer ? 10 : 0,
      }, sentence.slice(span.start, span.end));
      row.append(part);
      if (answer && span.end < right) row.append(el('tspan', { dx: 10 }, sentence[span.end]));
      cursor = span.end + (answer ? 1 : 0);
    }
    row.append(sentence.slice(cursor, right));
    const width = row.getComputedTextLength();
    if (width > 550) row.setAttribute('font-size', String(27 * 550 / width));
    for (const part of row.querySelectorAll<SVGTSpanElement>('[data-part]')) {
      boxes[part.dataset.part!] = part.getBBox();
    }
  });
  return boxes;
}

export function renderSentencePair(
  svg: SVGSVGElement, stage: StageState, motion: StageMotion, slug: string, lines: FormulaLine[]
): void {
  const cards = stage.classify!.cards;
  const cues = promptCues[slug];
  svg.setAttribute('viewBox', '0 0 660 336');
  svg.setAttribute('aria-label', [stage.badge, ...lines.map(line => line.tokens.map(t => t.text).join(''))].join(' · '));
  // Draw the moving tile last so its arc can cross the other example.
  const foreground = el('g', { 'data-layer': 'moving-word' });
  svg.append(foreground);
  const shared = cards[0].example === cards[1].example;
  const centers: Array<{ x: number; y: number }> = [];
  cards.forEach((card, index) => {
    const active = card.active;
    const rowY = 8 + 168 * index;
    const group = el('g', { transform: 'translate(0 ' + rowY + ')' });
    foreground.before(group);
    const panel = { x: 9, width: 642, height: 148, rx: 18 };
    group.append(
      el('rect', { ...panel, y: 5, fill: active ? 'var(--coral-200)' : 'var(--line)' }),
      el('rect', { ...panel, fill: 'var(--paper-raised)', stroke: active ? 'var(--coral)' : 'var(--line-strong)', 'stroke-width': active ? 2.5 : 1.6 }),
      el('circle', { cx: 45, cy: 78, r: 21, fill: active ? 'var(--coral-ink)' : 'var(--paper-sunk)' }),
      el('text', { x: 45, y: 86, 'font-size': 22, 'font-weight': 800, 'text-anchor': 'middle',
        fill: active ? 'var(--paper)' : 'var(--ink-2)' }, index ? 'B' : 'A'),
    );
    const { cue, answer } = drawLine(group, lines[index], cues[index]);
    const underline = el('rect', {
      x: cue.x - 1, y: cue.y + cue.height + 2, height: 4, rx: 2, fill: 'var(--teal)',
    });
    group.append(underline);
    const cx = answer.x + answer.width / 2;
    const cy = answer.y + answer.height / 2;
    centers.push({ x: cx, y: cy + rowY });
    const slot = { x: answer.x - 8, y: cy - 20, width: answer.width + 16, height: 40, rx: 9 };
    const gap = el('rect', { ...slot, fill: 'var(--coral-50)', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' });
    if (active) group.append(gap);
    const tile = el('g', { 'data-word': card.example });
    tile.append(
      el('rect', { ...slot, y: slot.y + 4, fill: active ? 'var(--coral-deep)' : 'var(--line-strong)' }),
      el('rect', { ...slot, fill: active ? 'var(--coral-100)' : 'var(--paper-sunk)',
        stroke: active ? 'var(--coral)' : 'var(--line-strong)', 'stroke-width': 1.6 }),
      el('text', { x: cx, y: cy, class: 'en', 'font-weight': 800, 'font-size': 27,
        'dominant-baseline': 'central', 'text-anchor': 'middle', fill: active ? 'var(--coral-ink)' : 'var(--ink-2)' }, card.example),
    );
    if (active) foreground.append(tile);
    else group.append(tile);
    const word = tile.querySelector('text')!;
    if (word.getComputedTextLength() > answer.width + 1) {
      setAttrs(word, { textLength: answer.width, lengthAdjust: 'spacingAndGlyphs' });
    }
    motion.add(t => {
      const mark = active ? progress(t, 0.03, 0.23) : progress(t, 0.74, 0.92);
      underline.setAttribute('width', String((cue.width + 2) * smooth(mark)));
      if (!active) {
        group.style.opacity = String(0.67 + 0.33 * smooth(mark));
        return;
      }
      const show = smooth(progress(t, 0.35, 0.42));
      const move = smooth(progress(t, 0.41, 0.68));
      const arc = Math.sin(Math.PI * move);
      const other = centers[1 - index];
      const startX = shared ? other.x : cx < 356 ? 445 : 267;
      const startY = shared ? other.y : rowY + 24;
      const bend = shared ? (cx < 356 ? 65 : -65) * arc : 0;
      const dx = (startX - cx) * (1 - move) + bend;
      const dy = rowY + (startY - cy - rowY) * (1 - move) - 7 * arc;
      tile.setAttribute('transform', 'translate(' + dx + ' ' + dy + ')');
      tile.style.opacity = String(show);
      gap.style.opacity = String(1 - move);
    });
  });
}
