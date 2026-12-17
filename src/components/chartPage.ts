import { IRREGULAR_VERBS, PATTERN_MATRIX_CARDS } from '../data/irregularVerbs';
import { TENSE_MATRIX } from '../data/tenses';
import { UI_STRINGS } from '../i18n';
import type { GrammarLevel, Lang } from '../types';
import { escapeHtml } from '../utils/html';

export type ChartTab = 'irregular' | 'tenses' | 'patterns';
export type ChartLevelFilter = GrammarLevel | 'all';

export interface ChartViewState {
  tab: ChartTab;
  level: ChartLevelFilter;
  query: string;
}

export function renderChartContentHtml(view: ChartViewState, lang: Lang): string {
  const t = UI_STRINGS[lang];
  const q = view.query.trim().toLowerCase();

  if (view.tab === 'irregular') {
    const filtered = IRREGULAR_VERBS.filter((v) => {
      if (view.level !== 'all' && v.level !== view.level) return false;
      if (!q) return true;
      return `${v.base} ${v.past} ${v.participle} ${v.pattern} ${v.meaningZh}`.toLowerCase().includes(q);
    });

    const rows =
      filtered.length === 0
        ? `<tr><td colspan="6" class="chart-empty-cell">${escapeHtml(t.chartEmpty)}</td></tr>`
        : filtered
            .map(
              (v) => `
            <tr>
              <td class="chart-sticky-col">
                <button class="cheat-cell-btn" type="button" data-speak-text="${escapeHtml(v.base)}">${escapeHtml(v.base)}</button>
              </td>
              <td>
                <button class="cheat-cell-btn" type="button" data-speak-text="${escapeHtml(v.past)}">${escapeHtml(v.past)}</button>
              </td>
              <td>
                <button class="cheat-cell-btn" type="button" data-speak-text="${escapeHtml(v.participle)}">${escapeHtml(v.participle)}</button>
              </td>
              <td><span class="chip chip--tag">${escapeHtml(v.pattern)}</span></td>
              <td><span class="level-badge level-badge--${v.level}">${escapeHtml(t.levelLabel[v.level])}</span></td>
              <td>${escapeHtml(v.meaningZh)}</td>
            </tr>
          `
            )
            .join('');

    return `
      <table class="cheat-table cheat-table--page">
        <thead>
          <tr>
            <th class="chart-sticky-col chart-sticky-corner">${escapeHtml(t.chartColVerb)}</th>
            <th>${escapeHtml(t.chartColPast)}</th>
            <th>${escapeHtml(t.chartColParticiple)}</th>
            <th>${escapeHtml(t.chartColPattern)}</th>
            <th>Level</th>
            <th>${escapeHtml(t.chartColMeaning)}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  if (view.tab === 'tenses') {
    const filtered = TENSE_MATRIX.filter((cell) => {
      if (view.level !== 'all' && cell.level !== view.level) return false;
      if (!q) return true;
      return `${cell.nameZh} ${cell.nameEn} ${cell.formula} ${cell.markers.join(' ')} ${cell.example}`.toLowerCase().includes(q);
    });

    const rows =
      filtered.length === 0
        ? `<tr><td colspan="6" class="chart-empty-cell">${escapeHtml(t.chartEmpty)}</td></tr>`
        : filtered
            .map(
              (cell) => `
            <tr>
              <td class="chart-sticky-col">
                <div style="font-weight:700;">${escapeHtml(lang === 'en' ? cell.nameEn : cell.nameZh)}</div>
                <div style="font-size:11px;color:var(--ink-3);">${escapeHtml(cell.nameEn)}</div>
              </td>
              <td><span class="level-badge level-badge--${cell.level}">${escapeHtml(t.levelLabel[cell.level])}</span></td>
              <td class="mono" style="font-weight:700;color:var(--coral-ink);">${escapeHtml(cell.formula)}</td>
              <td class="chart-wrap-cell" style="font-size:12px;color:var(--ink-2);">${escapeHtml(cell.markers.join(' / '))}</td>
              <td class="chart-wrap-cell">
                <button class="cheat-cell-btn" type="button" data-speak-text="${escapeHtml(cell.example)}" style="text-align:left;white-space:normal;">
                  ${escapeHtml(cell.example)}
                </button>
              </td>
              <td>
                <button class="cheat-jump" type="button" data-jump-slug="${escapeHtml(cell.lessonSlug)}">${escapeHtml(t.chartJumpTitle)} →</button>
              </td>
            </tr>
          `
            )
            .join('');

    return `
      <table class="cheat-table cheat-table--page">
        <thead>
          <tr>
            <th class="chart-sticky-col chart-sticky-corner">${escapeHtml(t.chartColTense)}</th>
            <th>Level</th>
            <th>${escapeHtml(t.chartColFormula)}</th>
            <th>${escapeHtml(t.chartColMarkers)}</th>
            <th>${escapeHtml(t.chartColExample)}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  // patterns tab
  const filtered = PATTERN_MATRIX_CARDS.filter((card) => {
    if (view.level !== 'all' && card.level !== view.level) return false;
    if (!q) return true;
    return `${card.titleZh} ${card.titleEn} ${card.formula} ${card.example} ${card.noteZh} ${card.noteEn}`.toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    return `<div class="chart-empty-cell">${escapeHtml(t.chartEmpty)}</div>`;
  }

  return `
    <div class="chart-cards-grid">
      ${filtered
        .map(
          (card) => `
        <article class="chart-pattern-card">
          <div class="chart-pattern-card__head">
            <span class="chart-pattern-card__title">${escapeHtml(lang === 'en' ? card.titleEn : card.titleZh)}</span>
            <span class="level-badge level-badge--${card.level}">${escapeHtml(t.levelLabel[card.level])}</span>
          </div>
          <div class="chart-pattern-card__formula">${escapeHtml(card.formula)}</div>
          <button class="cheat-cell-btn chart-pattern-card__ex" type="button" data-speak-text="${escapeHtml(card.example)}" style="text-align:left;">
            🔊 ${escapeHtml(card.example)}
          </button>
          <div class="chart-pattern-card__note">${escapeHtml(lang === 'en' ? card.noteEn : card.noteZh)}</div>
          <div style="margin-top:auto;padding-top:4px;">
            <button class="cheat-jump" type="button" data-jump-slug="${escapeHtml(card.lessonSlug)}">${escapeHtml(t.chartJumpTitle)} →</button>
          </div>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderChartPageHtml(view: ChartViewState, lang: Lang): string {
  const t = UI_STRINGS[lang];
  const tabs: Array<{ id: ChartTab; label: string }> = [
    { id: 'irregular', label: t.chartTabIrregular },
    { id: 'tenses', label: t.chartTabTenses },
    { id: 'patterns', label: t.chartTabPatterns },
  ];
  const levels: Array<{ id: ChartLevelFilter; label: string }> = [
    { id: 'all', label: t.practiceLevelAll },
    { id: 'beginner', label: t.levelLabel.beginner },
    { id: 'intermediate', label: t.levelLabel.intermediate },
    { id: 'advanced', label: t.levelLabel.advanced },
  ];

  return `
    <div class="subpage chart-page">
      <div class="subpage-toolbar">
        <div class="subpage-toolbar__left">
          <h1 class="subpage-title">${escapeHtml(t.chartTitle)}</h1>
          <span class="subpage-sub">${escapeHtml(t.chartHint)}</span>
        </div>
        <div class="subpage-toolbar__controls">
          <div class="seg-group" role="tablist">
            ${tabs
              .map(
                (tb) => `
              <button class="seg-btn ${view.tab === tb.id ? 'is-active' : ''}" type="button" data-chart-tab="${tb.id}">
                ${escapeHtml(tb.label)}
              </button>`
              )
              .join('')}
          </div>
          <div class="seg-group" role="tablist">
            ${levels
              .map(
                (lv) => `
              <button class="seg-btn ${view.level === lv.id ? 'is-active' : ''}" type="button" data-chart-level="${lv.id}">
                ${escapeHtml(lv.label)}
              </button>`
              )
              .join('')}
          </div>
          <input
            class="chart-search-input"
            id="chartSearchInput"
            type="search"
            value="${escapeHtml(view.query)}"
            placeholder="${escapeHtml(t.chartSearchPlaceholder)}"
            autocomplete="off"
          />
        </div>
      </div>

      <section class="panel chart-table-panel">
        <div class="chart-scroll" id="chartScrollWrap">
          ${renderChartContentHtml(view, lang)}
        </div>
      </section>
    </div>
  `;
}
