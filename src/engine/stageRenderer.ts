import type { FormulaLine, StageSlot, StageState } from '../types';
import { el, setAttrs } from './svg';
import { progress, smooth, StageMotion } from './stageMotion';
import { phraseOffset } from './stageCues';
import { renderSentencePair } from './sentencePair';

/**
 * Isometric projection helper:
 * Converts (u, v) grid coordinates into 2D SVG (x, y) isometric coordinates.
 * u goes down-right (+x, +y), v goes up-right (+x, -y).
 */
function isoProject(u: number, v: number, originX = 240, originY = 230): [number, number] {
  const cos30 = 0.866;
  const sin30 = 0.5;
  const x = originX + (u + v) * cos30;
  const y = originY + (u - v) * sin30;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function pts(points: Array<[number, number]>): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}

function estimateTextPillWidth(text: string, minWidth = 58, padding = 22, cjkUnit = 11.5): number {
  let width = 0;
  for (const ch of text) {
    width += ch.charCodeAt(0) > 127 ? cjkUnit : cjkUnit * 0.62;
  }
  return Math.max(minWidth, Math.round(width + padding));
}

function buildSharedDefs(): SVGDefsElement {
  const defs = el('defs');

  const coralHatch = el('pattern', {
    id: 'coralHatch',
    width: 7,
    height: 7,
    patternUnits: 'userSpaceOnUse',
    patternTransform: 'rotate(42)',
  });
  coralHatch.appendChild(el('rect', { width: 7, height: 7, fill: 'var(--coral-100)' }));
  coralHatch.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: 'var(--coral)', 'stroke-width': 3.2 }));
  defs.appendChild(coralHatch);

  const tealHatch = el('pattern', {
    id: 'tealHatch',
    width: 7,
    height: 7,
    patternUnits: 'userSpaceOnUse',
    patternTransform: 'rotate(42)',
  });
  tealHatch.appendChild(el('rect', { width: 7, height: 7, fill: 'var(--teal-100)' }));
  tealHatch.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: 'var(--teal)', 'stroke-width': 3 }));
  defs.appendChild(tealHatch);

  const amberHatch = el('pattern', {
    id: 'amberHatch',
    width: 7,
    height: 7,
    patternUnits: 'userSpaceOnUse',
    patternTransform: 'rotate(42)',
  });
  amberHatch.appendChild(el('rect', { width: 7, height: 7, fill: 'var(--amber-100)' }));
  amberHatch.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: 'var(--amber)', 'stroke-width': 3 }));
  defs.appendChild(amberHatch);

  const darkHatch = el('pattern', {
    id: 'darkHatch',
    width: 7,
    height: 7,
    patternUnits: 'userSpaceOnUse',
    patternTransform: 'rotate(42)',
  });
  darkHatch.appendChild(el('rect', { width: 7, height: 7, fill: 'var(--paper-sunk)' }));
  darkHatch.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
  defs.appendChild(darkHatch);

  const marker = el('marker', {
    id: 'arrowCoral',
    viewBox: '0 0 10 10',
    refX: 8,
    refY: 5,
    markerWidth: 7,
    markerHeight: 7,
    orient: 'auto-start-reverse',
  });
  marker.appendChild(el('path', { d: 'M 0 1.5 L 8.5 5 L 0 8.5 z', fill: 'var(--ink)' }));
  defs.appendChild(marker);

  const markerAccent = el('marker', {
    id: 'arrowAccent',
    viewBox: '0 0 10 10',
    refX: 8,
    refY: 5,
    markerWidth: 7,
    markerHeight: 7,
    orient: 'auto-start-reverse',
  });
  markerAccent.appendChild(el('path', { d: 'M 0 1.5 L 8.5 5 L 0 8.5 z', fill: 'var(--coral)' }));
  defs.appendChild(markerAccent);

  return defs;
}

/** Draws a tactile 3D isometric prism block at (u, v) relative to (originX, originY). */
function drawIsoCube(opts: {
  u: number;
  v: number;
  du: number;
  dv: number;
  height: number;
  originX: number;
  originY: number;
  text: string;
  variant?: 'none' | 'coral' | 'dark' | 'teal' | 'amber';
  className?: string;
}): SVGGElement {
  const { u, v, du, dv, height, originX, originY, text, variant = 'coral', className = 'iso-block' } = opts;
  const g = el('g', { class: className });

  const p00 = isoProject(u, v, originX, originY);
  const p10 = isoProject(u + du, v, originX, originY);
  const p11 = isoProject(u + du, v + dv, originX, originY);
  const p01 = isoProject(u, v + dv, originX, originY);

  const lift = (p: [number, number]): [number, number] => [p[0], p[1] - height];
  const t00 = lift(p00);
  const t10 = lift(p10);
  const t11 = lift(p11);
  const t01 = lift(p01);

  const rightFill =
    variant === 'coral'
      ? 'url(#coralHatch)'
      : variant === 'teal'
      ? 'url(#tealHatch)'
      : variant === 'amber'
      ? 'url(#amberHatch)'
      : variant === 'dark'
      ? 'url(#darkHatch)'
      : 'var(--iso-right)';

  const topFill =
    variant === 'dark'
      ? 'var(--iso-dark-top)'
      : variant === 'amber'
      ? 'var(--amber-100)'
      : 'var(--iso-top)';
  const leftFill =
    variant === 'dark'
      ? 'var(--iso-dark-left)'
      : variant === 'teal'
      ? 'var(--teal-100)'
      : 'var(--iso-left)';
  const strokeColor =
    variant === 'dark'
      ? 'var(--iso-dark-stroke)'
      : variant === 'amber'
      ? 'var(--amber)'
      : variant === 'teal'
      ? 'var(--teal)'
      : 'var(--iso-stroke)';

  g.appendChild(
    el('polygon', {
      points: pts([p00, p10, t10, t00]),
      fill: leftFill,
      stroke: strokeColor,
      'stroke-width': 1.8,
      'stroke-linejoin': 'round',
    })
  );

  g.appendChild(
    el('polygon', {
      points: pts([p10, p11, t11, t10]),
      fill: rightFill,
      stroke: strokeColor,
      'stroke-width': 1.8,
      'stroke-linejoin': 'round',
    })
  );

  g.appendChild(
    el('polygon', {
      points: pts([t00, t10, t11, t01]),
      fill: topFill,
      stroke: strokeColor,
      'stroke-width': 1.8,
      'stroke-linejoin': 'round',
    })
  );

  const cx = (t00[0] + t11[0]) / 2;
  const cy = (t00[1] + t11[1]) / 2;
  const len = text.length;
  const fontSize = len >= 12 ? 10.5 : len >= 9 ? 12 : len >= 6 ? 13.5 : len >= 4 ? 15.5 : 18;
  g.appendChild(
    el(
      'text',
      {
        x: cx,
        y: cy,
        class: variant === 'dark' ? 'iso-text-white' : 'iso-text-main',
        'font-size': fontSize,
      },
      text
    )
  );

  return g;
}

interface ViewBoxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function setSvgViewBox(svg: SVGSVGElement, vb: ViewBoxRect): void {
  svg.setAttribute('viewBox', `${Math.round(vb.x)} ${Math.round(vb.y)} ${Math.round(vb.w)} ${Math.round(vb.h)}`);
}

/* ==========================================================================
   Mode 1: Keyed Isometric Word-Order Strip
   ========================================================================== */
const STRIP_ORIGIN_X = 140;
const STRIP_ORIGIN_Y = 185;
const STRIP_SLOT_U = 92;
const STRIP_PAD_U = 14;
const STRIP_WIDTH = 98;
const STRIP_DEPTH = 26;

function updateStripDeckGeometry(baseG: SVGGElement, stripLength: number): void {
  const b00 = isoProject(0, 0, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const b10 = isoProject(stripLength, 0, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const b11 = isoProject(stripLength, STRIP_WIDTH, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const b01 = isoProject(0, STRIP_WIDTH, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);

  const d00: [number, number] = [b00[0], b00[1] + STRIP_DEPTH];
  const d10: [number, number] = [b10[0], b10[1] + STRIP_DEPTH];
  const d11: [number, number] = [b11[0], b11[1] + STRIP_DEPTH];

  const [frontPoly, capPoly, topPoly] = Array.from(baseG.children) as SVGPolygonElement[];
  frontPoly.setAttribute('points', pts([b00, b10, d10, d00]));
  capPoly.setAttribute('points', pts([b10, b11, d11, d10]));
  topPoly.setAttribute('points', pts([b00, b10, b11, b01]));
}

function buildStripSlotActorEl(slot: StageSlot, slotIdx: number): SVGGElement {
  const su = 0;
  const sv = 11;
  const sdu = STRIP_SLOT_U - 14;
  const sdv = STRIP_WIDTH - 22;

  const g = el('g', { class: 'iso-actor', 'data-actor-id': slot.id ?? `slot-${slotIdx}` });
  const s00 = isoProject(su, sv, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const s11 = isoProject(su + sdu, sv + sdv, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const centerTop: [number, number] = [(s00[0] + s11[0]) / 2, (s00[1] + s11[1]) / 2];

  const edgeMidU = su + sdu / 2;
  const edgePt = isoProject(edgeMidU, 0, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  g.appendChild(
    el(
      'text',
      {
        x: edgePt[0],
        y: edgePt[1] + STRIP_DEPTH * 0.56,
        fill: '#f8fafc',
        'font-size': slot.label.length > 8 ? 10.5 : 11.5,
        'font-weight': 700,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        transform: `rotate(30, ${edgePt[0]}, ${edgePt[1] + STRIP_DEPTH * 0.56})`,
      },
      slot.label
    )
  );

  if (slot.raised && slot.value) {
    g.appendChild(
      drawIsoCube({
        u: su + 3,
        v: sv + 3,
        du: sdu - 6,
        dv: sdv - 6,
        height: 32,
        originX: STRIP_ORIGIN_X,
        originY: STRIP_ORIGIN_Y,
        text: slot.value,
        variant: slot.highlight ?? 'coral',
        className: 'iso-block',
      })
    );
  } else if (slot.value) {
    g.appendChild(
      el(
        'text',
        {
          x: centerTop[0],
          y: centerTop[1],
          fill: 'var(--ink-3)',
          'font-size': slot.value.length > 8 ? 13 : 16,
          'font-weight': 700,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          class: 'en',
        },
        slot.value
      )
    );
  }

  if (slot.pin) {
    const anchorX = edgePt[0];
    const anchorY = edgePt[1] + STRIP_DEPTH + 2;
    const pinY = anchorY + 36;
    const pinG = el('g');
    pinG.appendChild(
      el('line', {
        x1: anchorX,
        y1: anchorY,
        x2: anchorX,
        y2: pinY - 13,
        stroke: 'var(--ink-3)',
        'stroke-width': 1.5,
      })
    );
    pinG.appendChild(el('circle', { cx: anchorX, cy: anchorY, r: 2.5, fill: 'var(--ink-3)' }));

    const pillW = estimateTextPillWidth(slot.pin, 60, 20, 12);
    const pillFill =
      slot.highlight === 'coral'
        ? 'var(--coral-ink)'
        : slot.highlight === 'teal'
        ? 'var(--teal-ink)'
        : slot.highlight === 'amber'
        ? 'var(--amber-ink)'
        : 'var(--ink)';
    pinG.appendChild(
      el('rect', {
        x: anchorX - pillW / 2,
        y: pinY - 13,
        width: pillW,
        height: 26,
        rx: 7,
        fill: pillFill,
      })
    );
    pinG.appendChild(
      el(
        'text',
        {
          x: anchorX,
          y: pinY,
          fill: 'var(--paper)',
          'font-size': 12,
          'font-weight': 700,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
        },
        slot.pin
      )
    );
    g.appendChild(pinG);
  }

  return g;
}

function renderStripMode(
  svg: SVGSVGElement, state: StageState, motion: StageMotion, source: string
): void {
  const slots = state.slots ?? [];
  const count = Math.max(slots.length, 2);
  const targetStripLength = count * STRIP_SLOT_U + STRIP_PAD_U * 2;
  const baseG = el('g', { class: 'iso-base' });
  baseG.appendChild(
    el('polygon', { fill: 'var(--iso-strip-front)', stroke: 'var(--iso-stroke)', 'stroke-width': 2, 'stroke-linejoin': 'round' })
  );
  baseG.appendChild(
    el('polygon', { fill: 'url(#coralHatch)', stroke: 'var(--iso-stroke)', 'stroke-width': 2, 'stroke-linejoin': 'round' })
  );
  baseG.appendChild(
    el('polygon', { fill: 'var(--iso-top)', stroke: 'var(--iso-stroke)', 'stroke-width': 2, 'stroke-linejoin': 'round' })
  );
  updateStripDeckGeometry(baseG, targetStripLength);
  const slotsLayer = el('g', { 'data-layer': 'strip-slots' });
  const actorsLayer = el('g', { 'data-layer': 'strip-actors' });
  const fxLayer = el('g', { 'data-layer': 'strip-fx' });
  svg.append(baseG, slotsLayer, actorsLayer, fxLayer);

  const sv = 11;
  const sdu = STRIP_SLOT_U - 14;
  const sdv = STRIP_WIDTH - 22;

  const slotTopCenters: Array<[number, number]> = [];
  slots.forEach((slot, idx) => {
    const su = STRIP_PAD_U + idx * STRIP_SLOT_U + 7;
    const s00 = isoProject(su, sv, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
    const s10 = isoProject(su + sdu, sv, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
    const s11 = isoProject(su + sdu, sv + sdv, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
    const s01 = isoProject(su, sv + sdv, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);

    slotsLayer.appendChild(
      el('polygon', {
        points: pts([s00, s10, s11, s01]),
        fill: 'var(--iso-slot-fill)',
        stroke: 'var(--iso-slot-stroke)',
        'stroke-width': 1.4,
        'stroke-linejoin': 'round',
      })
    );

    const centerTop: [number, number] = [(s00[0] + s11[0]) / 2, (s00[1] + s11[1]) / 2];
    slotTopCenters.push(slot.raised && slot.value ? [centerTop[0], centerTop[1] - 32] : centerTop);
  });

  const b00 = isoProject(0, 0, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const b11 = isoProject(targetStripLength, STRIP_WIDTH, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const b01 = isoProject(0, STRIP_WIDTH, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  const d10 = isoProject(targetStripLength, 0, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
  d10[1] += STRIP_DEPTH;

  let minX = b00[0] - 24;
  let maxX = b11[0] + 24;
  let minY = b01[1] - 46;
  let maxY = d10[1] + 20;

  slots.forEach((slot, idx) => {
    if (!slot.pin) return;
    const su = STRIP_PAD_U + idx * STRIP_SLOT_U + 7;
    const edgePt = isoProject(su + sdu / 2, 0, STRIP_ORIGIN_X, STRIP_ORIGIN_Y);
    const pillW = estimateTextPillWidth(slot.pin, 60, 20, 12);
    const anchorX = edgePt[0];
    const pinY = edgePt[1] + STRIP_DEPTH + 38;
    minX = Math.min(minX, anchorX - pillW / 2 - 10);
    maxX = Math.max(maxX, anchorX + pillW / 2 + 10);
    maxY = Math.max(maxY, pinY + 20);
  });

  motion.reveal(fxLayer, 0.34, 0.4);
  if (state.arrow && slotTopCenters[state.arrow.from] && slotTopCenters[state.arrow.to]) {
    const [x1, y1] = slotTopCenters[state.arrow.from];
    const [x2, y2] = slotTopCenters[state.arrow.to];
    const midX = (x1 + x2) / 2;
    const ctrlY = Math.min(y1, y2) - 58;
    minY = Math.min(minY, ctrlY - 12);

    fxLayer.appendChild(el('circle', { cx: x1, cy: y1 - 8, r: 3.5, fill: 'var(--ink)' }));
    const arrowPath = el('path', {
      d: `M ${x1} ${y1 - 8} Q ${midX} ${ctrlY} ${x2} ${y2 - 12}`,
      fill: 'none',
      stroke: 'var(--ink)',
      'stroke-width': 2.2,
      'marker-end': 'url(#arrowCoral)',
    });
    fxLayer.appendChild(arrowPath);
    motion.trace(arrowPath, 0.37, 0.64);

    if (state.arrow.label) {
      const labelW = estimateTextPillWidth(state.arrow.label, 84, 24, 12);
      const pillY = ctrlY + 14;
      minX = Math.min(minX, midX - labelW / 2 - 10);
      maxX = Math.max(maxX, midX + labelW / 2 + 10);
      minY = Math.min(minY, pillY - 22);
      const badgeG = el('g');
      motion.reveal(badgeG, 0.72, 0.87, 0, 10);
      badgeG.appendChild(
        el('rect', {
          x: midX - labelW / 2,
          y: pillY - 14,
          width: labelW,
          height: 28,
          rx: 8,
          fill: 'var(--paper-raised)',
          stroke: 'var(--coral-300)',
          'stroke-width': 1.5,
        })
      );
      badgeG.appendChild(
        el(
          'text',
          {
            x: midX,
            y: pillY,
            fill: 'var(--coral-ink)',
            'font-size': 12.5,
            'font-weight': 700,
            'text-anchor': 'middle',
            'dominant-baseline': 'central',
          },
          state.arrow.label
        )
      );
      fxLayer.appendChild(badgeG);
    }
  }

  // When a sentence is reordered, lift matching words from the original
  // sentence. Newly formed auxiliaries enter separately at their own slots.
  const origin = el('text', {
    x: (minX + maxX) / 2, y: minY - 8, 'font-size': 17, 'font-weight': 700,
    'text-anchor': 'middle', fill: 'var(--ink)', class: 'en',
  }, source);
  if (source) {
    svg.append(origin);
    fitText(origin, maxX - minX - 24);
    minY -= 34;
  }
  setSvgViewBox(svg, { x: minX, y: minY, w: maxX - minX, h: maxY - minY });

  slots.forEach((slot, idx) => {
    const actor = buildStripSlotActorEl(slot, idx);
    const u = STRIP_PAD_U + idx * STRIP_SLOT_U + 7;
    actor.setAttribute('transform', 'translate(' + u * 0.866 + ' ' + u * 0.5 + ')');
    actorsLayer.append(actor);
    const block = actor.children[1] as SVGElement;
    if (!block || !slot.value) return;
    const word = block.querySelector('text') ?? block;
    fitText(word as SVGTextElement, slot.raised ? 91 : 85);
    const from = state.arrow?.from === idx;
    const to = state.arrow?.to === idx;
    const pin = actor.children[2] as SVGElement;
    if (pin) motion.reveal(pin, 0.74, 0.88, 0, -12);

    const offset = phraseOffset(source, slot.value);
    if (offset >= 0) {
      const start = origin.getStartPositionOfChar(offset);
      const end = origin.getEndPositionOfChar(offset + slot.value.length - 1);
      const line = el('rect', { x: start.x, y: start.y + 4, height: 2.5, rx: 1,
        fill: idx === 0 ? 'var(--coral)' : 'var(--teal)' });
      svg.append(line);
      motion.add(t => {
        line.setAttribute('width', String((end.x - start.x) * smooth(progress(t, 0.02, 0.23))));
      });
      const [x, y] = slotTopCenters[idx];
      const travel = (start.x + end.x) / 2 - x;
      const rise = start.y - 5 - y;
      motion.add(t => {
        const p = smooth(progress(t, 0.32 + idx * 0.025, 0.61 + idx * 0.025));
        const scale = 0.2 + 0.8 * p;
        const cx = x - u * 0.866;
        const cy = y - u * 0.5;
        const dx = travel * (1 - p) + cx * (1 - scale);
        const dy = rise * (1 - p) + cy * (1 - scale) - 12 * Math.sin(p * Math.PI);
        block.setAttribute('transform', 'translate(' + dx + ' ' + dy + ') scale(' + scale + ')');
        block.style.opacity = String(Math.min(1, p * 4));
      });
    } else {
      const start = source ? 0.48 + idx * 0.04 : from ? 0.06 : to ? 0.52 : 0.1 + idx * 0.1;
      motion.reveal(block, start, start + 0.17, -18, -36);
    }
  });
}

function fitText(text: SVGTextElement, width: number): void {
  if (text.getComputedTextLength() > width) {
    setAttrs(text, { textLength: width, lengthAdjust: 'spacingAndGlyphs' });
  }
}

/* ==========================================================================
   Mode 2: Tense Timeline Visualizer
   ========================================================================== */
function renderTimelineMode(
  svg: SVGSVGElement,
  state: StageState,
  motion: StageMotion
): void {
  const tl = state.timeline;
  if (!tl) return;

  const viewW = 700;
  const viewH = 310;
  const vb: ViewBoxRect = { x: 0, y: 0, w: viewW, h: viewH };
  setSvgViewBox(svg, vb);

  const axisY = 148;
  const startX = 76;
  const endX = 624;
  const pointToX = (pt: number): number => {
    const clamped = Math.max(-2, Math.min(2, pt));
    return startX + ((clamped + 2) / 4) * (endX - startX);
  };

  // Top auxiliary formula pill
  if (tl.auxFormula) {
    const fw = estimateTextPillWidth(tl.auxFormula, 120, 32, 11);
    const pillG = el('g');
    pillG.appendChild(
      el('rect', {
        x: viewW / 2 - fw / 2,
        y: 22,
        width: fw,
        height: 32,
        rx: 10,
        fill: 'var(--coral-100)',
        stroke: 'var(--coral-300)',
        'stroke-width': 1.5,
      })
    );
    pillG.appendChild(
      el(
        'text',
        {
          x: viewW / 2,
          y: 38,
          fill: 'var(--coral-ink)',
          'font-size': 14,
          'font-weight': 800,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          class: 'mono',
        },
        tl.auxFormula
      )
    );
    svg.appendChild(pillG);
    motion.reveal(pillG, 0.58, 0.72, 0, -14);
  }

  // Isometric pedestal rail behind timeline
  svg.appendChild(
    el('rect', {
      x: startX - 24,
      y: axisY - 10,
      width: endX - startX + 48,
      height: 20,
      rx: 10,
      fill: 'var(--paper-sunk)',
      stroke: 'var(--line-strong)',
      'stroke-width': 1.4,
    })
  );

  // Main horizontal axis line
  svg.appendChild(
    el('line', {
      x1: startX - 10,
      y1: axisY,
      x2: endX + 14,
      y2: axisY,
      stroke: 'var(--ink-3)',
      'stroke-width': 2.2,
      'marker-end': 'url(#arrowCoral)',
    })
  );

  // Benchmark stakes: -2, -1, 0, 1, 2
  const stakes: Array<{ pt: number; label: string; isNow?: boolean }> = [
    { pt: -2, label: 'Far Past' },
    { pt: -1, label: 'Past' },
    { pt: 0, label: 'Now', isNow: true },
    { pt: 1, label: 'Future' },
    { pt: 2, label: 'Later' },
  ];

  stakes.forEach((s) => {
    const sx = pointToX(s.pt);
    svg.appendChild(
      el('line', {
        x1: sx,
        y1: axisY - (s.isNow ? 18 : 11),
        x2: sx,
        y2: axisY + (s.isNow ? 18 : 11),
        stroke: s.isNow ? 'var(--coral)' : 'var(--ink-3)',
        'stroke-width': s.isNow ? 2.6 : 1.5,
        'stroke-dasharray': s.isNow ? '' : '3 3',
      })
    );
    svg.appendChild(
      el(
        'text',
        {
          x: sx,
          y: axisY + 33,
          fill: s.isNow ? 'var(--coral-ink)' : 'var(--ink-3)',
          'font-size': 11.5,
          'font-weight': s.isNow ? 800 : 600,
          'text-anchor': 'middle',
        },
        s.label
      )
    );
  });

  // Range visualization: wave, bridge, or future-anchor
  if (tl.range) {
    const x1 = pointToX(tl.range[0]);
    const x2 = pointToX(tl.range[1]);

    if (tl.style === 'wave') {
      const steps = 16;
      const segW = (x2 - x1) / steps;
      let d = `M ${x1} ${axisY}`;
      for (let i = 0; i < steps; i++) {
        const cx = x1 + segW * (i + 0.5);
        const nx = x1 + segW * (i + 1);
        const cy = axisY + (i % 2 === 0 ? -18 : 18);
        d += ` Q ${cx} ${cy} ${nx} ${axisY}`;
      }
      const wavePath = el('path', {
        d,
        fill: 'none',
        stroke: 'var(--coral)',
        'stroke-width': 3.2,
        'stroke-linecap': 'round',
      });
      svg.appendChild(wavePath);
      motion.trace(wavePath, 0.32, 0.68);
    } else if (tl.style === 'bridge') {
      const midX = (x1 + x2) / 2;
      const ctrlY = axisY - 68;
      const bridgePath = el('path', {
        d: `M ${x1} ${axisY - 6} Q ${midX} ${ctrlY} ${x2} ${axisY - 6}`,
        fill: 'none',
        stroke: 'var(--teal)',
        'stroke-width': 3,
        'marker-end': 'url(#arrowAccent)',
      });
      svg.appendChild(bridgePath);
      motion.trace(bridgePath, 0.32, 0.68);
    } else if (tl.style === 'future-anchor') {
      const barPath = el('path', {
        d: `M ${x1} ${axisY - 24} L ${x2} ${axisY - 24}`,
        fill: 'none',
        stroke: 'var(--coral)',
        'stroke-width': 3.4,
        'stroke-linecap': 'round',
      });
      svg.appendChild(barPath);
      motion.trace(barPath, 0.32, 0.68);
      svg.appendChild(
        el('line', {
          x1: x2,
          y1: axisY - 36,
          x2: x2,
          y2: axisY + 4,
          stroke: 'var(--amber)',
          'stroke-width': 3,
        })
      );
      svg.appendChild(
        el(
          'text',
          {
            x: x2 + 12,
            y: axisY - 24,
            fill: 'var(--amber-ink)',
            'font-size': 13,
            'font-weight': 800,
          },
          '⇥'
        )
      );
    }
  }

  // Focus point marker
  const fx = pointToX(tl.focusPoint);
  const halo = el('circle', { cx: fx, cy: axisY, r: 14, fill: 'var(--coral-100)' });
  const focus = el('circle', { cy: axisY, r: 7.5, fill: 'var(--coral)', stroke: '#ffffff', 'stroke-width': 2.2 });
  svg.append(halo, focus);
  motion.add(t => {
    // The dot is the lesson's focus, which need not be the end of a range.
    const p = smooth(progress(t, 0.3, 0.61));
    focus.setAttribute('cx', String(tl.range ? fx : pointToX(0) + p * (fx - pointToX(0))));
    focus.style.opacity = String(tl.range ? progress(t, 0.6, 0.7) : progress(t, 0.12, 0.24));
    const pulse = progress(t, 0.61, 0.85);
    halo.style.opacity = String(pulse * 0.75);
    halo.setAttribute('r', String(14 + 10 * Math.sin(Math.PI * pulse)));
  });

  const lblW = estimateTextPillWidth(tl.label, 86, 24, 12);
  const lblG = el('g');
  lblG.appendChild(
    el('rect', {
      x: fx - lblW / 2,
      y: axisY - 52,
      width: lblW,
      height: 26,
      rx: 8,
      fill: 'var(--ink)',
    })
  );
  lblG.appendChild(
    el(
      'text',
      {
        x: fx,
        y: axisY - 39,
        fill: 'var(--paper)',
        'font-size': 12,
        'font-weight': 700,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      },
      tl.label
    )
  );
  svg.appendChild(lblG);
  motion.reveal(lblG, 0.57, 0.72, 0, -14);

  // Result sentence card at bottom
  const resW = Math.max(
    estimateTextPillWidth(tl.result, 300, 46, 14),
    estimateTextPillWidth(tl.note ?? '', 0, 32, 13)
  );
  const clampedW = Math.min(640, resW);
  const cardG = el('g');
  cardG.appendChild(
    el('rect', {
      x: viewW / 2 - clampedW / 2 + 4,
      y: 214,
      width: clampedW,
      height: tl.note ? 66 : 48,
      rx: 12,
      fill: 'url(#coralHatch)',
      stroke: 'var(--iso-stroke)',
      'stroke-width': 1.5,
    })
  );
  cardG.appendChild(
    el('rect', {
      x: viewW / 2 - clampedW / 2,
      y: 209,
      width: clampedW,
      height: tl.note ? 66 : 48,
      rx: 12,
      fill: 'var(--paper-raised)',
      stroke: 'var(--coral)',
      'stroke-width': 2,
    })
  );
  cardG.appendChild(
    el(
      'text',
      {
        x: viewW / 2,
        y: tl.note ? 232 : 233,
        fill: 'var(--ink)',
        'font-size': tl.result.length > 42 ? 14 : 16.5,
        'font-weight': 800,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        class: 'en',
      },
      tl.result
    )
  );
  if (tl.note) {
    cardG.appendChild(
      el(
        'text',
        {
          x: viewW / 2,
          y: 256,
          fill: 'var(--ink-3)',
          'font-size': 12.2,
          'font-weight': 600,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
        },
        tl.note
      )
    );
  }
  svg.appendChild(cardG);
  for (const text of cardG.querySelectorAll('text')) fitText(text, clampedW - 24);
  motion.reveal(cardG, 0.73, 0.91, 0, -28);
}

/* ==========================================================================
   Mode 3: 2-4 Card Classification Pedestals
   ========================================================================== */
function moveCard(
  motion: StageMotion, card: SVGGElement, active: boolean, index: number,
  form: SVGTextElement, detail: SVGTextElement
): void {
  const delay = index * 0.034;
  motion.reveal(form, 0.33 + delay, 0.5 + delay, -26, 0);
  motion.reveal(detail, 0.71, 0.86, 0, 12);
  motion.add(t => {
    const p = smooth(progress(t, 0.16, 0.36));
    card.setAttribute('transform', 'translate(0 ' + (active ? -7 : 4) * p + ')');
    card.style.opacity = String(active ? 1 : 1 - 0.32 * p);
  });
}

function renderClassifyMode(
  svg: SVGSVGElement,
  state: StageState,
  motion: StageMotion
): void {
  const cData = state.classify;
  if (!cData) return;

  const count = Math.max(2, Math.min(4, cData.cards.length));
  const viewW = count === 4 ? 780 : 720;
  const gap = count === 4 ? 14 : 18;
  const cardW = count === 4 ? 176 : count === 2 ? 270 : 214;
  const cardH = 210;
  const totalW = cardW * count + gap * (count - 1);
  const startX = (viewW - totalW) / 2;
  const baseY = 42;
  function fitCard(card: SVGGElement): void {
    for (const text of card.querySelectorAll('text')) fitText(text, cardW - 36);
  }

  const vb: ViewBoxRect = { x: 0, y: 12, w: viewW, h: cData.footer ? 304 : 268 };
  setSvgViewBox(svg, vb);

  cData.cards.forEach((card, i) => {
    const x = startX + i * (cardW + gap);
    const g = el('g', { class: 'iso-card' });

    g.appendChild(
      el('rect', {
        x: x + 6,
        y: baseY + 8,
        width: cardW,
        height: cardH,
        rx: 14,
        fill: card.active ? 'url(#coralHatch)' : 'var(--paper-sunk-strong)',
        stroke: 'var(--iso-stroke)',
        'stroke-width': 1.6,
      })
    );
    g.appendChild(
      el('rect', {
        x,
        y: baseY,
        width: cardW,
        height: cardH,
        rx: 14,
        fill: 'var(--paper-raised)',
        stroke: card.active ? 'var(--coral)' : 'var(--iso-stroke)',
        'stroke-width': card.active ? 2.2 : 1.6,
      })
    );
    g.appendChild(
      el('rect', {
        x: x + 12,
        y: baseY + 14,
        width: cardW - 24,
        height: 28,
        rx: 8,
        fill: card.active ? 'var(--coral-100)' : 'var(--paper-sunk)',
      })
    );
    g.appendChild(
      el(
        'text',
        {
          x: x + cardW / 2,
          y: baseY + 28,
          fill: card.active ? 'var(--coral-ink)' : 'var(--ink-2)',
          'font-size': count === 4 ? 12.5 : 14,
          'font-weight': 800,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
        },
        card.title
      )
    );
    const exFont = card.example.length > 18 ? 14 : card.example.length > 12 ? 17 : 20;
    g.appendChild(
      el(
        'text',
        {
          x: x + cardW / 2,
          y: baseY + 86,
          fill: 'var(--ink)',
          'font-size': exFont,
          'font-weight': 800,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          class: 'en',
        },
        card.example
      )
    );
    g.appendChild(
      el(
        'text',
        {
          x: x + cardW / 2,
          y: baseY + 120,
          fill: 'var(--ink-3)',
          'font-size': count === 4 ? 11.5 : 12.8,
          'font-weight': 600,
          'text-anchor': 'middle',
        },
        card.reading
      )
    );
    g.appendChild(
      el('rect', {
        x: x + 14,
        y: baseY + 150,
        width: cardW - 28,
        height: 40,
        rx: 9,
        fill: card.active ? 'var(--ink)' : 'var(--paper-sunk)',
      })
    );
    g.appendChild(
      el(
        'text',
        {
          x: x + cardW / 2,
          y: baseY + 170,
          fill: card.active ? 'var(--paper)' : 'var(--ink-2)',
          'font-size': count === 4 ? 12 : 13.5,
          'font-weight': 700,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
        },
        card.rule
      )
    );

    svg.appendChild(g);
    fitCard(g);
    const [, example, reading, rule] = g.querySelectorAll('text');
    moveCard(motion, g, card.active, i, example, rule);
    motion.reveal(reading, 0.49, 0.66, 0, -10);
    motion.reveal(rule.previousElementSibling as SVGElement, 0.71, 0.86, 0, 12);
  });

  if (cData.footer) {
    const fEl = el(
      'text',
      {
        x: viewW / 2,
        y: 294,
        fill: 'var(--ink-3)',
        'font-size': 13.5,
        'font-weight': 700,
        'text-anchor': 'middle',
      },
      cData.footer
    );
    svg.appendChild(fEl);
    fitText(fEl, viewW - 28);
    motion.reveal(fEl, 0.84, 0.98, 0, 8);
  }
}

/* ==========================================================================
   Mode 4: 2x2 Isometric Rule Matrix
   ========================================================================== */
function renderMatrixMode(
  svg: SVGSVGElement,
  state: StageState,
  motion: StageMotion
): void {
  const m = state.matrix;
  if (!m) return;

  const viewW = 700;
  const w = 314;
  const h = 124;
  const gapX = 22;
  const gapY = 18;
  const startX = (viewW - (w * 2 + gapX)) / 2;
  const startY = 58;
  const rows = Math.max(1, Math.ceil(m.tiles.length / 2));

  const vb: ViewBoxRect = { x: 0, y: 8, w: viewW, h: Math.max(220, 68 + rows * (h + gapY)) };
  setSvgViewBox(svg, vb);

  svg.appendChild(
    el(
      'text',
      {
        x: viewW / 2,
        y: 34,
        fill: 'var(--ink-2)',
        'font-size': 15.5,
        'font-weight': 700,
        'text-anchor': 'middle',
      },
      m.title
    )
  );

  m.tiles.forEach((tile, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = startX + col * (w + gapX);
    const y = startY + row * (h + gapY);
    const g = el('g', { class: 'iso-card' });

    g.appendChild(
      el('rect', {
        x: x + 5,
        y: y + 6,
        width: w,
        height: h,
        rx: 12,
        fill: tile.active ? 'url(#coralHatch)' : 'var(--paper-sunk-strong)',
        stroke: 'var(--iso-stroke)',
        'stroke-width': 1.5,
      })
    );

    g.appendChild(
      el('rect', {
        x,
        y,
        width: w,
        height: h,
        rx: 12,
        fill: 'var(--paper-raised)',
        stroke: tile.active ? 'var(--coral)' : 'var(--iso-stroke)',
        'stroke-width': tile.active ? 2.2 : 1.5,
      })
    );

    g.appendChild(
      el(
        'text',
        {
          x: x + 16,
          y: y + 30,
          fill: 'var(--ink)',
          'font-size': tile.endings.length > 14 ? 14 : 16.5,
          'font-weight': 800,
          class: 'en',
        },
        tile.endings
      )
    );

    if (tile.tag) {
      const tw = estimateTextPillWidth(tile.tag, 48, 18, 12);
      g.appendChild(
        el('rect', {
          x: x + w - tw - 12,
          y: y + 12,
          width: tw,
          height: 24,
          rx: 6,
          fill: tile.active ? 'var(--coral-100)' : 'var(--paper-sunk)',
        })
      );
      g.appendChild(
        el(
          'text',
          {
            x: x + w - tw / 2 - 12,
            y: y + 24,
            fill: tile.active ? 'var(--coral-ink)' : 'var(--ink-3)',
            'font-size': 11.5,
            'font-weight': 700,
            'text-anchor': 'middle',
            'dominant-baseline': 'central',
          },
          tile.tag
        )
      );
    }

    g.appendChild(
      el(
        'text',
        {
          x: x + 16,
          y: y + 66,
          fill: tile.active ? 'var(--coral)' : 'var(--ink-2)',
          'font-size': tile.target.length > 16 ? 17 : 21,
          'font-weight': 800,
          class: 'en',
        },
        `→ ${tile.target}`
      )
    );

    g.appendChild(
      el(
        'text',
        {
          x: x + 16,
          y: y + 100,
          fill: 'var(--ink-3)',
          'font-size': 13.5,
          'font-weight': 600,
          class: 'en',
        },
        tile.example
      )
    );

    svg.appendChild(g);
    const [example, target] = Array.from(g.querySelectorAll('text')).reverse();
    fitText(example, w - 28);
    fitText(target, w - 28);
    moveCard(motion, g, tile.active, idx, target, example);
  });
}

/* ==========================================================================
   Mode 5: Syntax Trunk & Nested Clause Tree
   ========================================================================== */
function renderTreeMode(
  svg: SVGSVGElement,
  state: StageState,
  motion: StageMotion
): void {
  const tree = state.tree;
  if (!tree) return;

  const mainCount = Math.max(1, tree.mainClause.length);
  const subCount = Math.max(1, tree.subClause.tokens.length);
  const blockW = 122;
  const blockH = 44;
  const gap = 14;
  const mainTotalW = mainCount * blockW + (mainCount - 1) * gap;
  const subBlockW = 108;
  const subGap = 10;
  const subInnerW = subCount * subBlockW + (subCount - 1) * subGap + 28;
  const viewW = Math.max(700, mainTotalW + 80, subInnerW + 80);
  const viewH = 330;

  const vb: ViewBoxRect = { x: 0, y: 0, w: viewW, h: viewH };
  setSvgViewBox(svg, vb);

  const mainStartX = (viewW - mainTotalW) / 2;
  const mainY = 236;
  const attachIdx = Math.max(0, Math.min(mainCount - 1, tree.subClause.attachToIndex));
  const attachCenterX = mainStartX + attachIdx * (blockW + gap) + blockW / 2;

  // Sub-clause box position centered around attachCenterX (clamped inside viewW)
  const subBoxX = Math.max(24, Math.min(viewW - subInnerW - 24, attachCenterX - subInnerW / 2));
  const subBoxY = 34;
  const subBoxH = 98;
  const accentVar = tree.subClause.highlight === 'teal' ? 'var(--teal)' : 'var(--coral)';
  const accentBg = tree.subClause.highlight === 'teal' ? 'var(--teal-100)' : 'var(--coral-50)';
  const accentInk = tree.subClause.highlight === 'teal' ? 'var(--teal-ink)' : 'var(--coral-ink)';

  // Connector bridge curve from main clause attach block up to subClause box
  const subBottomX = subBoxX + subInnerW / 2;
  const subBottomY = subBoxY + subBoxH;
  const bridgePath = el('path', {
    d: `M ${attachCenterX} ${mainY - 4} C ${attachCenterX} ${mainY - 48}, ${subBottomX} ${subBottomY + 48}, ${subBottomX} ${subBottomY + 4}`,
    fill: 'none',
    stroke: accentVar,
    'stroke-width': 2.4,
    'marker-end': 'url(#arrowAccent)',
  });
  svg.appendChild(bridgePath);
  motion.trace(bridgePath, 0.33, 0.58);

  if (tree.connector) {
    const midX = (attachCenterX + subBottomX) / 2;
    const midY = (mainY + subBottomY) / 2;
    const cw = estimateTextPillWidth(tree.connector, 68, 22, 11);
    const connG = el('g');
    connG.appendChild(
      el('rect', {
        x: midX - cw / 2,
        y: midY - 13,
        width: cw,
        height: 26,
        rx: 999,
        fill: accentInk,
      })
    );
    connG.appendChild(
      el(
        'text',
        {
          x: midX,
          y: midY,
          fill: 'var(--paper)',
          'font-size': 12.5,
          'font-weight': 800,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          class: 'en',
        },
        tree.connector
      )
    );
    svg.appendChild(connG);
    motion.reveal(connG, 0.49, 0.63, 0, 16);
  }

  // Elevated dashed sub-clause container
  const subG = el('g');
  subG.appendChild(
    el('rect', {
      x: subBoxX,
      y: subBoxY,
      width: subInnerW,
      height: subBoxH,
      rx: 14,
      fill: accentBg,
      stroke: accentVar,
      'stroke-width': 2,
      'stroke-dasharray': '6 4',
    })
  );

  // Sub-clause label pill
  const labelW = estimateTextPillWidth(tree.subClause.label, 120, 22, 11.5);
  subG.appendChild(
    el('rect', {
      x: subBoxX + 14,
      y: subBoxY - 13,
      width: labelW,
      height: 24,
      rx: 7,
      fill: 'var(--paper-raised)',
      stroke: accentVar,
      'stroke-width': 1.5,
    })
  );
  subG.appendChild(
    el(
      'text',
      {
        x: subBoxX + 14 + labelW / 2,
        y: subBoxY - 1,
        fill: accentInk,
        'font-size': 11.5,
        'font-weight': 800,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      },
      tree.subClause.label
    )
  );

  svg.appendChild(subG);
  motion.reveal(subG, 0.55, 0.7, 0, 28);
  tree.subClause.tokens.forEach((tok, idx) => {
    const tx = subBoxX + 14 + idx * (subBlockW + subGap);
    const ty = subBoxY + 28;
    subG.appendChild(
      el('rect', {
        x: tx + 3,
        y: ty + 4,
        width: subBlockW,
        height: 44,
        rx: 9,
        fill: tree.subClause.highlight === 'teal' ? 'url(#tealHatch)' : 'url(#coralHatch)',
        stroke: 'var(--iso-stroke)',
        'stroke-width': 1.3,
      })
    );
    subG.appendChild(
      el('rect', {
        x: tx,
        y: ty,
        width: subBlockW,
        height: 44,
        rx: 9,
        fill: 'var(--paper-raised)',
        stroke: accentVar,
        'stroke-width': 1.8,
      })
    );
    subG.appendChild(
      el(
        'text',
        {
          x: tx + subBlockW / 2,
          y: ty + 14,
          fill: accentInk,
          'font-size': 10,
          'font-weight': 800,
          'text-anchor': 'middle',
        },
        tok.role
      )
    );
    const token = el('text', {
      x: tx + subBlockW / 2,
      y: ty + 31,
      fill: 'var(--ink)',
      'font-size': tok.text.length > 11 ? 11.5 : 13.5,
      'font-weight': 800,
      'text-anchor': 'middle',
      class: 'en',
    }, tok.text);
    subG.appendChild(token);
    const start = 0.66 + idx * 0.18 / subCount;
    fitText(token, subBlockW - 10);
    motion.reveal(token, start, start + 0.12, -12);
  });

  // Main clause foundation blocks at bottom
  tree.mainClause.forEach((mc, idx) => {
    const mx = mainStartX + idx * (blockW + gap);
    const isHit = mc.active || idx === attachIdx;
    const g = el('g', { class: 'iso-block' });

    g.appendChild(
      el('rect', {
        x: mx + 4,
        y: mainY + 5,
        width: blockW,
        height: blockH,
        rx: 10,
        fill: isHit ? 'url(#coralHatch)' : 'var(--paper-sunk-strong)',
        stroke: 'var(--iso-stroke)',
        'stroke-width': 1.5,
      })
    );
    g.appendChild(
      el('rect', {
        x: mx,
        y: mainY,
        width: blockW,
        height: blockH,
        rx: 10,
        fill: 'var(--paper-raised)',
        stroke: isHit ? 'var(--coral)' : 'var(--iso-stroke)',
        'stroke-width': isHit ? 2.2 : 1.6,
      })
    );
    g.appendChild(
      el(
        'text',
        {
          x: mx + blockW / 2,
          y: mainY + 14,
          fill: isHit ? 'var(--coral-ink)' : 'var(--ink-3)',
          'font-size': 10.5,
          'font-weight': 800,
          'text-anchor': 'middle',
        },
        mc.role
      )
    );
    g.appendChild(
      el(
        'text',
        {
          x: mx + blockW / 2,
          y: mainY + 32,
          fill: 'var(--ink)',
          'font-size': mc.text.length > 12 ? 12 : 14.5,
          'font-weight': 800,
          'text-anchor': 'middle',
          class: 'en',
        },
        mc.text
      )
    );
    svg.appendChild(g);
    for (const text of g.querySelectorAll('text')) fitText(text, blockW - 10);
    const start = idx * 0.16 / mainCount;
    motion.reveal(g, start, start + 0.14, 0, -22);
  });

  // Main Trunk Label at bottom
  svg.appendChild(
    el(
      'text',
      {
        x: viewW / 2,
        y: 308,
        fill: 'var(--ink-3)',
        'font-size': 12,
        'font-weight': 700,
        'text-anchor': 'middle',
      },
      'Main Clause Trunk'
    )
  );
}

export function renderStageSvg(
  svg: SVGSVGElement, state: StageState, slug: string, source: string, formula: FormulaLine[]
): StageMotion {
  const motion = new StageMotion();
  svg.replaceChildren(buildSharedDefs());
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', state.badge);
  if (state.mode === 'strip') {
    const reorder = ['passive-voice', 'inversion-rules', 'subjunctive-mixed-inv'].includes(slug);
    renderStripMode(svg, state, motion, reorder ? source : '');
  } else if (state.mode === 'timeline') {
    renderTimelineMode(svg, state, motion);
  } else if (state.classify?.sentenceParts) {
    renderSentencePair(svg, state, motion, slug, formula);
  } else if (state.mode === 'classify') {
    renderClassifyMode(svg, state, motion);
  } else if (state.mode === 'tree') {
    renderTreeMode(svg, state, motion);
  } else {
    renderMatrixMode(svg, state, motion);
  }
  return motion;
}

export function buildStageGridMarkup(): string {
  return '';
}
