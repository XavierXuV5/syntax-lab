import { lessonTitle } from '../data/englishLessons';
import { findLesson } from '../data/curriculum';
import {
  TENSE_ASPECTS,
  TENSE_MATRIX,
  TENSE_TIMES,
  getTenseCell,
  type TenseAspect,
  type TenseCell,
  type TenseTime,
} from '../data/tenses';
import { UI_STRINGS } from '../i18n';
import type { GrammarLevel, Lang } from '../types';
import { escapeHtml } from '../utils/html';

export type TenseFilterLevel = GrammarLevel | 'all';

export interface TenseMatrixViewState {
  filter: TenseFilterLevel;
  selectedTime: TenseTime;
  selectedAspect: TenseAspect;
}

function renderMiniTimelineSvg(cell: TenseCell): string {
  const mapX = (pt: number) => 28 + ((Math.max(-2, Math.min(2, pt)) + 2) / 4) * 244;
  const fx = mapX(cell.timelineFocus);
  const nowX = mapX(0);

  let rangeMarkup = '';
  if (cell.timelineRange) {
    const x1 = mapX(cell.timelineRange[0]);
    const x2 = mapX(cell.timelineRange[1]);
    if (cell.timelineStyle === 'wave') {
      rangeMarkup = `<path d="M ${x1} 26 Q ${(x1 + x2) / 2} 10 ${x2} 26" fill="none" stroke="var(--coral)" stroke-width="2.5" stroke-dasharray="4 3" />`;
    } else if (cell.timelineStyle === 'bridge') {
      rangeMarkup = `<path d="M ${x1} 26 Q ${(x1 + x2) / 2} 8 ${x2} 26" fill="none" stroke="var(--teal)" stroke-width="2.5" />`;
    } else {
      rangeMarkup = `<line x1="${x1}" y1="16" x2="${x2}" y2="16" stroke="var(--coral)" stroke-width="2.5" stroke-linecap="round" />`;
    }
  }

  return `
    <svg viewBox="0 0 300 48" aria-hidden="true">
      <line x1="16" y1="26" x2="284" y2="26" stroke="var(--line-strong)" stroke-width="2" />
      <line x1="${nowX}" y1="16" x2="${nowX}" y2="36" stroke="var(--coral)" stroke-width="2" />
      <text x="28" y="43" fill="var(--ink-3)" font-size="9" text-anchor="middle">Past</text>
      <text x="${nowX}" y="43" fill="var(--coral-ink)" font-size="9" font-weight="700" text-anchor="middle">Now</text>
      <text x="272" y="43" fill="var(--ink-3)" font-size="9" text-anchor="middle">Future</text>
      ${rangeMarkup}
      <circle cx="${fx}" cy="26" r="5" fill="var(--coral)" stroke="#fff" stroke-width="1.5" />
    </svg>
  `;
}

export function renderTenseMatrixPageHtml(
  view: TenseMatrixViewState,
  lang: Lang,
  icons: { speaker: string; chevRight: string }
): string {
  const t = UI_STRINGS[lang];
  const selected = getTenseCell(view.selectedTime, view.selectedAspect);
  const { lesson } = findLesson(selected.lessonSlug);

  const levelTabs: Array<{ id: TenseFilterLevel; label: string }> = [
    { id: 'all', label: t.chartFilterAll(TENSE_MATRIX.length) },
    { id: 'beginner', label: t.levelLabel.beginner },
    { id: 'intermediate', label: t.levelLabel.intermediate },
    { id: 'advanced', label: t.levelLabel.advanced },
  ];

  return `
    <div class="tense-page">
      <div class="tense-toolbar">
        <div class="tense-toolbar__left">
          <h1 class="tense-title">${escapeHtml(t.tenseTitle)}</h1>
          <span class="tense-sub">${escapeHtml(t.tenseSub)}</span>
        </div>
        <div class="seg-group" role="tablist">
          ${levelTabs
            .map(
              (tab) => `
            <button class="seg-btn ${view.filter === tab.id ? 'is-active' : ''}" type="button" data-tense-filter="${tab.id}">
              ${escapeHtml(tab.label)}
            </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="tense-body">
        <section class="panel tx-matrix-panel">
          <div class="tx-grid-head">
            <div class="tx-corner">
              <span class="tx-corner__x">${escapeHtml(t.tenseCornerX)}</span>
              <span>${escapeHtml(t.tenseCornerY)}</span>
            </div>
            ${TENSE_ASPECTS.map((asp) => {
              const isColActive = asp.id === view.selectedAspect;
              return `
                <div class="tx-col-head ${isColActive ? 'is-axis-active' : ''}">
                  <span class="tx-col-head__name">${escapeHtml(lang === 'en' ? asp.labelEn : asp.labelZh)}</span>
                  <span class="tx-col-head__marker">${escapeHtml(asp.coreTag)}</span>
                </div>
              `;
            }).join('')}
          </div>

          <div class="tx-grid-rows">
            ${TENSE_TIMES.map((tm) => {
              const isRowActive = tm.id === view.selectedTime;
              return `
                <div class="tx-row">
                  <div class="tx-row-head ${isRowActive ? 'is-axis-active' : ''}">
                    <span class="tx-row-head__label">${escapeHtml(lang === 'en' ? tm.labelEn : tm.labelZh)}</span>
                    <span class="tx-row-head__sub">${escapeHtml(tm.anchor)}</span>
                  </div>
                  ${TENSE_ASPECTS.map((asp) => {
                    const cell = getTenseCell(tm.id, asp.id);
                    const isExact = cell.time === view.selectedTime && cell.aspect === view.selectedAspect;
                    const isCrossHit = !isExact && (isRowActive || asp.id === view.selectedAspect);
                    const dimmed = view.filter !== 'all' && cell.level !== view.filter;
                    return `
                      <button
                        class="tx-cell ${isExact ? 'is-exact' : ''} ${isCrossHit ? 'is-row-hit' : ''}"
                        style="${dimmed && !isExact ? 'opacity:0.42;' : ''}"
                        type="button"
                        data-tense-time="${tm.id}"
                        data-tense-aspect="${asp.id}"
                      >
                        <div class="tx-cell__top">
                          <span class="tx-cell__name">${escapeHtml(lang === 'en' ? cell.nameEn : cell.nameZh)}</span>
                          <span class="level-badge level-badge--${cell.level}">${escapeHtml(t.levelLabel[cell.level])}</span>
                        </div>
                        <div class="tx-cell__formula">${escapeHtml(cell.formula)}</div>
                        <div class="tx-cell__ex">${escapeHtml(cell.example)}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <aside class="tx-inspector">
          <section class="card tx-detail-card">
            <div class="tx-hero">
              <div class="tx-hero__top">
                <span class="tx-hero__title">${escapeHtml(lang === 'en' ? selected.nameEn : `${selected.nameZh} · ${selected.nameEn}`)}</span>
                <span class="level-badge level-badge--${selected.level}">${escapeHtml(t.levelLabel[selected.level])}</span>
              </div>
              <div class="tx-hero__formula">${escapeHtml(selected.formula)}</div>
            </div>

            <div class="mem-rows">
              <div class="mem-row is-here">
                <div class="mem-row__left">
                  <span class="mem-row__key">${escapeHtml(t.tenseFormulaLabel)}</span>
                </div>
                <span class="mem-row__val mono">${escapeHtml(selected.formula)}</span>
              </div>
              <div class="mem-row">
                <div class="mem-row__left">
                  <span class="mem-row__key">${escapeHtml(t.tenseMarkersLabel)}</span>
                </div>
                <span class="mem-row__val">${escapeHtml(selected.markers.slice(0, 3).join(' · '))}</span>
              </div>
            </div>

            <div class="note" style="margin-top:0;">
              <div>
                <div class="note__label">${escapeHtml(t.tenseUsageLabel)}</div>
                <div class="note__text">${escapeHtml(selected.usage[lang])}</div>
              </div>
            </div>
          </section>

          <section class="card tx-example-card">
            <div class="card__head">
              <h2 class="card__title">${escapeHtml(t.tenseExampleTitle)}</h2>
              <button class="speak-btn" type="button" data-speak-text="${escapeHtml(selected.example)}">
                ${icons.speaker}
                <span>${escapeHtml(t.tenseSpeakExample)}</span>
              </button>
            </div>

            <div class="tx-timeline-mini">${renderMiniTimelineSvg(selected)}</div>

            <div class="tx-example-box">
              <div class="tx-example-en">${escapeHtml(selected.example)}</div>
              <div class="tx-example-zh">${escapeHtml(selected.exampleZh)}</div>
            </div>

            <button class="btn btn--primary gx-jump-btn" type="button" data-jump-slug="${escapeHtml(selected.lessonSlug)}">
              <span>${escapeHtml(t.tenseJumpLesson(lessonTitle(lesson, lang)))}</span>
              ${icons.chevRight}
            </button>
          </section>
        </aside>
      </div>
    </div>
  `;
}
