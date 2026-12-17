import type { StageSlot, StageState } from '../types';

const SVG_NS = 'http://www.w3.org/2000/svg';

export interface StageRenderOptions {
  animate?: boolean;
  replay?: boolean;
  contextKey?: string;
}

function el<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  text?: string
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function setAttrs(node: Element, attrs: Record<string, string | number>): void {
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
}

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

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBack(t: number): number {
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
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

function animateStrokeReveal(pathEl: SVGPathElement, delayMs: number, durMs: number, animate: boolean): void {
  if (!animate || typeof pathEl.getTotalLength !== 'function') return;
  const len = Math.max(40, Math.ceil(pathEl.getTotalLength()));
  const originalDash = pathEl.getAttribute('stroke-dasharray');
  if (!originalDash) {
    pathEl.setAttribute('stroke-dasharray', String(len));
    pathEl.setAttribute('stroke-dashoffset', String(len));
    pathEl.style.transition = `stroke-dashoffset ${durMs}ms var(--ease-out) ${delayMs}ms`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pathEl.setAttribute('stroke-dashoffset', '0');
      });
    });
  } else {
    pathEl.style.opacity = '0';
    pathEl.style.strokeDashoffset = String(len);
    pathEl.style.transition = `opacity 180ms ease ${delayMs}ms, stroke-dashoffset ${durMs}ms var(--ease-out) ${delayMs}ms`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pathEl.style.opacity = '1';
        pathEl.style.strokeDashoffset = '0';
      });
    });
  }
}

/* ==========================================================================
   Persistent Scene Director State
   ========================================================================== */
interface StripActor {
  id: string;
  el: SVGGElement;
  u: number;
  startU: number;
  targetU: number;
  lift: number;
  startLift: number;
  targetLift: number;
  opacity: number;
  startOpacity: number;
  targetOpacity: number;
  hopAmp: number;
  delayMs: number;
  durMs: number;
  leaving: boolean;
  sig: string;
}

interface ViewBoxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface SceneController {
  mode: StageState['mode'] | null;
  contextKey: string;
  rafId: number | null;
  viewBox: ViewBoxRect;
  stripLayerBase?: SVGGElement;
  stripLayerSlots?: SVGGElement;
  stripLayerActors?: SVGGElement;
  stripLayerFx?: SVGGElement;
  stripLength: number;
  stripActors: Map<string, StripActor>;
  cards?: SVGGElement[];
  footerEl?: SVGTextElement | null;
}

const SCENES = new WeakMap<SVGSVGElement, SceneController>();

function cancelSceneRaf(scene: SceneController): void {
  if (scene.rafId !== null) {
    cancelAnimationFrame(scene.rafId);
    scene.rafId = null;
  }
}

function getOrCreateScene(svg: SVGSVGElement): SceneController {
  let scene = SCENES.get(svg);
  if (!scene) {
    scene = {
      mode: null,
      contextKey: '',
      rafId: null,
      viewBox: { x: 0, y: 0, w: 500, h: 300 },
      stripLength: 320,
      stripActors: new Map(),
    };
    SCENES.set(svg, scene);
  }
  return scene;
}

function setSvgViewBox(svg: SVGSVGElement, vb: ViewBoxRect): void {
  svg.setAttribute('viewBox', `${Math.round(vb.x)} ${Math.round(vb.y)} ${Math.round(vb.w)} ${Math.round(vb.h)}`);
}

/* ==========================================================================
   Mode 1: Persistent Keyed Isometric Word-Order Strip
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
    const pinG = el('g', { class: 'iso-label-tag' });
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
        ? 'var(--coral)'
        : slot.highlight === 'teal'
        ? 'var(--teal)'
        : slot.highlight === 'amber'
        ? 'var(--amber)'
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
          fill: '#ffffff',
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

function applyStripActorTransform(actor: StripActor, u: number, lift: number, opacity: number): void {
  actor.u = u;
  actor.lift = lift;
  actor.opacity = opacity;
  const dx = Math.round(u * 0.866 * 10) / 10;
  const dy = Math.round((u * 0.5 - lift) * 10) / 10;
  actor.el.setAttribute('transform', `translate(${dx}, ${dy})`);
  actor.el.style.opacity = String(Math.max(0, Math.min(1, opacity)));
}

function renderStripMode(
  svg: SVGSVGElement,
  scene: SceneController,
  state: StageState,
  animate: boolean,
  isSameModeAndContext: boolean
): void {
  const slots: StageSlot[] = state.slots ?? [];
  const count = Math.max(slots.length, 2);
  const targetStripLength = count * STRIP_SLOT_U + STRIP_PAD_U * 2;

  if (!isSameModeAndContext || !scene.stripLayerBase) {
    svg.replaceChildren();
    svg.appendChild(buildSharedDefs());
    scene.stripActors.clear();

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
    scene.stripLength = targetStripLength;
    updateStripDeckGeometry(baseG, targetStripLength);

    scene.stripLayerBase = baseG;
    scene.stripLayerSlots = el('g', { 'data-layer': 'strip-slots' });
    scene.stripLayerActors = el('g', { 'data-layer': 'strip-actors' });
    scene.stripLayerFx = el('g', { 'data-layer': 'strip-fx' });

    svg.appendChild(scene.stripLayerBase);
    svg.appendChild(scene.stripLayerSlots);
    svg.appendChild(scene.stripLayerActors);
    svg.appendChild(scene.stripLayerFx);
  }

  const slotsLayer = scene.stripLayerSlots!;
  slotsLayer.replaceChildren();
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

  const fxLayer = scene.stripLayerFx!;
  fxLayer.replaceChildren();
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
    animateStrokeReveal(arrowPath, 200, 380, animate);

    if (state.arrow.label) {
      const labelW = estimateTextPillWidth(state.arrow.label, 84, 24, 12);
      const pillY = ctrlY + 14;
      minX = Math.min(minX, midX - labelW / 2 - 10);
      maxX = Math.max(maxX, midX + labelW / 2 + 10);
      minY = Math.min(minY, pillY - 22);
      const badgeG = el('g', {
        class: animate ? 'iso-label-tag' : '',
        style: animate ? 'animation-delay: 280ms' : '',
      });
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

  const actorsLayer = scene.stripLayerActors!;
  const seenIds = new Set<string>();

  slots.forEach((slot, idx) => {
    const actorId = slot.id ?? `slot-${idx}`;
    seenIds.add(actorId);
    const targetU = STRIP_PAD_U + idx * STRIP_SLOT_U + 7;
    const sig = `${slot.label}|${slot.value ?? ''}|${slot.highlight ?? ''}|${Boolean(slot.raised)}|${slot.pin ?? ''}`;
    const existing = scene.stripActors.get(actorId);

    if (existing && !existing.leaving) {
      const changed = existing.sig !== sig;
      if (changed) {
        const freshEl = buildStripSlotActorEl(slot, idx);
        existing.el.replaceWith(freshEl);
        existing.el = freshEl;
        existing.sig = sig;
      }
      existing.startU = existing.u;
      existing.targetU = targetU;
      existing.startLift = existing.lift;
      existing.targetLift = 0;
      existing.startOpacity = existing.opacity;
      existing.targetOpacity = 1;
      existing.hopAmp = changed || Math.abs(existing.u - targetU) > 4 ? 16 : 0;
      existing.delayMs = 0;
      existing.durMs = 420;
      applyStripActorTransform(existing, existing.startU, existing.startLift, existing.startOpacity);
    } else {
      if (existing) {
        existing.el.remove();
        scene.stripActors.delete(actorId);
      }
      const groupEl = buildStripSlotActorEl(slot, idx);
      actorsLayer.appendChild(groupEl);
      const actor: StripActor = {
        id: actorId,
        el: groupEl,
        u: targetU,
        startU: isSameModeAndContext ? targetU + 14 : targetU,
        targetU,
        lift: animate ? 28 : 0,
        startLift: animate ? 28 : 0,
        targetLift: 0,
        opacity: animate ? 0 : 1,
        startOpacity: animate ? 0 : 1,
        targetOpacity: 1,
        hopAmp: 0,
        delayMs: isSameModeAndContext ? 40 : idx * 55,
        durMs: 420,
        leaving: false,
        sig,
      };
      scene.stripActors.set(actorId, actor);
      applyStripActorTransform(actor, actor.startU, actor.startLift, actor.startOpacity);
    }
  });

  for (const [id, actor] of scene.stripActors.entries()) {
    if (!seenIds.has(id)) {
      actor.leaving = true;
      actor.startU = actor.u;
      actor.targetU = actor.u;
      actor.startLift = actor.lift;
      actor.targetLift = 20;
      actor.startOpacity = actor.opacity;
      actor.targetOpacity = 0;
      actor.hopAmp = 0;
      actor.delayMs = 0;
      actor.durMs = 240;
    }
  }

  const targetVb: ViewBoxRect = {
    x: minX,
    y: minY,
    w: maxX - minX,
    h: maxY - minY,
  };

  if (!animate) {
    updateStripDeckGeometry(scene.stripLayerBase!, targetStripLength);
    scene.stripLength = targetStripLength;
    scene.viewBox = targetVb;
    setSvgViewBox(svg, targetVb);
    for (const [id, actor] of scene.stripActors.entries()) {
      if (actor.leaving) {
        actor.el.remove();
        scene.stripActors.delete(id);
      } else {
        applyStripActorTransform(actor, actor.targetU, actor.targetLift, 1);
      }
    }
    return;
  }

  const startStripLen = scene.stripLength;
  const startVb = { ...scene.viewBox };
  const startTime = performance.now();
  const maxDur = 460;

  const tick = (now: number) => {
    const elapsed = now - startTime;
    const deckT = easeOutCubic(Math.min(1, elapsed / 380));
    const curLen = lerp(startStripLen, targetStripLength, deckT);
    scene.stripLength = curLen;
    updateStripDeckGeometry(scene.stripLayerBase!, curLen);

    if (isSameModeAndContext) {
      scene.viewBox = {
        x: lerp(startVb.x, targetVb.x, deckT),
        y: lerp(startVb.y, targetVb.y, deckT),
        w: lerp(startVb.w, targetVb.w, deckT),
        h: lerp(startVb.h, targetVb.h, deckT),
      };
    } else {
      scene.viewBox = targetVb;
    }
    setSvgViewBox(svg, scene.viewBox);

    let allDone = elapsed >= 380;
    for (const [id, actor] of scene.stripActors.entries()) {
      const localElapsed = Math.max(0, elapsed - actor.delayMs);
      const rawT = Math.min(1, localElapsed / actor.durMs);
      if (rawT < 1) allDone = false;

      const moveT = actor.leaving ? easeOutCubic(rawT) : easeOutBack(rawT);
      const curU = lerp(actor.startU, actor.targetU, easeOutCubic(rawT));
      const baseLift = lerp(actor.startLift, actor.targetLift, moveT);
      const hop = actor.hopAmp > 0 ? Math.sin(Math.PI * rawT) * actor.hopAmp : 0;
      const curOp = lerp(actor.startOpacity, actor.targetOpacity, easeOutCubic(rawT));
      applyStripActorTransform(actor, curU, baseLift + hop, curOp);

      if (actor.leaving && rawT >= 1) {
        actor.el.remove();
        scene.stripActors.delete(id);
      }
    }

    if (!allDone && elapsed < maxDur + 260) {
      scene.rafId = requestAnimationFrame(tick);
    } else {
      scene.rafId = null;
      scene.viewBox = targetVb;
      setSvgViewBox(svg, targetVb);
      updateStripDeckGeometry(scene.stripLayerBase!, targetStripLength);
      scene.stripLength = targetStripLength;
    }
  };

  scene.rafId = requestAnimationFrame(tick);
}

/* ==========================================================================
   Mode 2: Tense Timeline Visualizer
   ========================================================================== */
function renderTimelineMode(
  svg: SVGSVGElement,
  scene: SceneController,
  state: StageState,
  animate: boolean
): void {
  const tl = state.timeline;
  if (!tl) return;

  svg.replaceChildren();
  svg.appendChild(buildSharedDefs());

  const viewW = 700;
  const viewH = 310;
  const vb: ViewBoxRect = { x: 0, y: 0, w: viewW, h: viewH };
  scene.viewBox = vb;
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
    const pillG = el('g', { class: animate ? 'iso-label-tag' : '' });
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
      animateStrokeReveal(wavePath, 100, 480, animate);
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
      animateStrokeReveal(bridgePath, 100, 480, animate);
    } else if (tl.style === 'future-anchor') {
      const barPath = el('path', {
        d: `M ${x1} ${axisY - 24} L ${x2} ${axisY - 24}`,
        fill: 'none',
        stroke: 'var(--coral)',
        'stroke-width': 3.4,
        'stroke-linecap': 'round',
      });
      svg.appendChild(barPath);
      animateStrokeReveal(barPath, 100, 420, animate);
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
  svg.appendChild(
    el('circle', {
      cx: fx,
      cy: axisY,
      r: 14,
      fill: 'var(--coral-100)',
      class: animate ? 'iso-timeline-pulse' : '',
    })
  );
  svg.appendChild(
    el('circle', {
      cx: fx,
      cy: axisY,
      r: 7.5,
      fill: 'var(--coral)',
      stroke: '#ffffff',
      'stroke-width': 2.2,
    })
  );

  const lblW = estimateTextPillWidth(tl.label, 86, 24, 12);
  const lblG = el('g', { class: animate ? 'iso-label-tag' : '', style: animate ? 'animation-delay: 160ms' : '' });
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
        fill: '#ffffff',
        'font-size': 12,
        'font-weight': 700,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      },
      tl.label
    )
  );
  svg.appendChild(lblG);

  // Result sentence card at bottom
  const resW = estimateTextPillWidth(tl.result, 240, 44, 11.5);
  const clampedW = Math.min(640, resW);
  const cardG = el('g', { class: animate ? 'iso-card is-entering' : 'iso-card' });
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
}

/* ==========================================================================
   Mode 3: Persistent 2-4 Card Classification Pedestals
   ========================================================================== */
function renderClassifyMode(
  svg: SVGSVGElement,
  scene: SceneController,
  state: StageState,
  animate: boolean,
  isSameModeAndContext: boolean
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
  function fitText(node: SVGElement, width: number): void {
    const text = node as SVGTextElement;
    text.removeAttribute('textLength');
    if (text.getComputedTextLength() > width) {
      setAttrs(text, { textLength: width, lengthAdjust: 'spacingAndGlyphs' });
    }
  }
  function fitCard(card: SVGGElement): void {
    for (const text of card.querySelectorAll('text')) fitText(text, cardW - 36);
  }

  const vb: ViewBoxRect = { x: 0, y: 12, w: viewW, h: cData.footer ? 304 : 268 };
  scene.viewBox = vb;
  setSvgViewBox(svg, vb);

  if (isSameModeAndContext && scene.cards && scene.cards.length === cData.cards.length) {
    cData.cards.forEach((card, i) => {
      const g = scene.cards![i];
      const dy = card.active ? -10 : 6;
      g.setAttribute('transform', `translate(0, ${dy})`);
      g.style.opacity = String(card.active ? 1 : 0.45);
      const [shadowRect, mainRect, pillRect, pillText, exText, rdText, footRect, footText] = Array.from(
        g.children
      ) as SVGElement[];
      setAttrs(shadowRect, { fill: card.active ? 'url(#coralHatch)' : 'var(--paper-sunk-strong)' });
      setAttrs(mainRect, {
        stroke: card.active ? 'var(--coral)' : 'var(--iso-stroke)',
        'stroke-width': card.active ? 2.2 : 1.6,
      });
      setAttrs(pillRect, { fill: card.active ? 'var(--coral-100)' : 'var(--paper-sunk)' });
      setAttrs(pillText, { fill: card.active ? 'var(--coral-ink)' : 'var(--ink-2)' });
      pillText.textContent = card.title;
      exText.textContent = card.example;
      rdText.textContent = card.reading;
      setAttrs(footRect, { fill: card.active ? 'var(--ink)' : 'var(--paper-sunk)' });
      setAttrs(footText, { fill: card.active ? 'var(--paper)' : 'var(--ink-2)' });
      footText.textContent = card.rule;
      fitCard(g);
    });
    if (scene.footerEl && cData.footer) {
      scene.footerEl.textContent = cData.footer;
    }
    return;
  }

  svg.replaceChildren();
  svg.appendChild(buildSharedDefs());
  scene.cards = [];

  cData.cards.forEach((card, i) => {
    const x = startX + i * (cardW + gap);
    const dy = card.active ? -10 : 6;
    const g = el('g', {
      class: animate ? 'iso-card is-entering' : 'iso-card',
      transform: `translate(0, ${dy})`,
      style: `${animate ? `animation-delay: ${i * 70}ms;` : ''} opacity: ${card.active ? 1 : 0.45}`,
    });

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
          y: baseY + (cData.sentenceParts ? 116 : 86),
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
          y: baseY + (cData.sentenceParts ? 78 : 120),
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
    scene.cards!.push(g);
  });

  scene.footerEl = null;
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
    scene.footerEl = fEl;
  }
}

/* ==========================================================================
   Mode 4: Persistent 2x2 Isometric Rule Matrix
   ========================================================================== */
function renderMatrixMode(
  svg: SVGSVGElement,
  scene: SceneController,
  state: StageState,
  animate: boolean,
  isSameModeAndContext: boolean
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
  scene.viewBox = vb;
  setSvgViewBox(svg, vb);

  if (isSameModeAndContext && scene.cards && scene.cards.length === m.tiles.length) {
    m.tiles.forEach((tile, idx) => {
      const g = scene.cards![idx];
      const dy = tile.active ? -4 : 0;
      g.setAttribute('transform', `translate(0, ${dy})`);
      g.style.opacity = String(tile.active ? 1 : 0.56);
      const children = Array.from(g.children) as SVGElement[];
      const shadowRect = children[0];
      const mainRect = children[1];
      setAttrs(shadowRect, { fill: tile.active ? 'url(#coralHatch)' : 'var(--paper-sunk-strong)' });
      setAttrs(mainRect, {
        stroke: tile.active ? 'var(--coral)' : 'var(--iso-stroke)',
        'stroke-width': tile.active ? 2.2 : 1.5,
      });
      const targetIdx = tile.tag ? 5 : 3;
      if (tile.tag) {
        setAttrs(children[3], { fill: tile.active ? 'var(--coral-100)' : 'var(--paper-sunk)' });
        setAttrs(children[4], { fill: tile.active ? 'var(--coral-ink)' : 'var(--ink-3)' });
      }
      setAttrs(children[targetIdx], { fill: tile.active ? 'var(--coral)' : 'var(--ink-2)' });
    });
    return;
  }

  svg.replaceChildren();
  svg.appendChild(buildSharedDefs());
  scene.cards = [];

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
    const dy = tile.active ? -4 : 0;

    const g = el('g', {
      class: animate ? 'iso-card is-entering' : 'iso-card',
      transform: `translate(0, ${dy})`,
      style: `${animate ? `animation-delay: ${idx * 65}ms;` : ''} opacity: ${tile.active ? 1 : 0.56}`,
    });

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
    scene.cards!.push(g);
  });
}

/* ==========================================================================
   Mode 5: Syntax Trunk & Nested Clause Tree
   ========================================================================== */
function renderTreeMode(
  svg: SVGSVGElement,
  scene: SceneController,
  state: StageState,
  animate: boolean
): void {
  const tree = state.tree;
  if (!tree) return;

  svg.replaceChildren();
  svg.appendChild(buildSharedDefs());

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
  scene.viewBox = vb;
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
  animateStrokeReveal(bridgePath, 160, 400, animate);

  if (tree.connector) {
    const midX = (attachCenterX + subBottomX) / 2;
    const midY = (mainY + subBottomY) / 2;
    const cw = estimateTextPillWidth(tree.connector, 68, 22, 11);
    const connG = el('g', { class: animate ? 'iso-label-tag' : '', style: animate ? 'animation-delay: 240ms' : '' });
    connG.appendChild(
      el('rect', {
        x: midX - cw / 2,
        y: midY - 13,
        width: cw,
        height: 26,
        rx: 999,
        fill: accentVar,
      })
    );
    connG.appendChild(
      el(
        'text',
        {
          x: midX,
          y: midY,
          fill: '#ffffff',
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
  }

  // Elevated dashed sub-clause container
  const subG = el('g', { class: animate ? 'iso-tree-branch' : '' });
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
    subG.appendChild(
      el(
        'text',
        {
          x: tx + subBlockW / 2,
          y: ty + 31,
          fill: 'var(--ink)',
          'font-size': tok.text.length > 11 ? 11.5 : 13.5,
          'font-weight': 800,
          'text-anchor': 'middle',
          class: 'en',
        },
        tok.text
      )
    );
  });

  svg.appendChild(subG);

  // Main clause foundation blocks at bottom
  tree.mainClause.forEach((mc, idx) => {
    const mx = mainStartX + idx * (blockW + gap);
    const isHit = mc.active || idx === attachIdx;
    const g = el('g', {
      class: animate ? 'iso-block is-entering' : 'iso-block',
      style: animate ? `animation-delay: ${idx * 55}ms` : '',
    });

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

export function renderStageSvg(svg: SVGSVGElement, state: StageState, opts: StageRenderOptions = {}): void {
  const scene = getOrCreateScene(svg);
  cancelSceneRaf(scene);

  const animate = (opts.animate ?? true) && !prefersReducedMotion();
  const replay = Boolean(opts.replay) && animate;
  const ctxKey = opts.contextKey ?? '';
  const isSameModeAndContext = !replay && scene.mode === state.mode && (!ctxKey || scene.contextKey === ctxKey);

  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', state.badge);

  if (state.mode === 'strip') {
    renderStripMode(svg, scene, state, animate, isSameModeAndContext);
  } else if (state.mode === 'timeline') {
    renderTimelineMode(svg, scene, state, animate);
  } else if (state.mode === 'classify') {
    renderClassifyMode(svg, scene, state, animate, isSameModeAndContext);
  } else if (state.mode === 'tree') {
    renderTreeMode(svg, scene, state, animate);
  } else {
    renderMatrixMode(svg, scene, state, animate, isSameModeAndContext);
  }

  scene.mode = state.mode;
  scene.contextKey = ctxKey;
}

export function buildStageGridMarkup(): string {
  return '';
}
