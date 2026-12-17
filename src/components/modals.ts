import { chapterTitle, localizeLesson } from '../data/englishLessons';
import { CHAPTERS } from '../data/curriculum';
import { GRAMMAR_SAMPLES } from '../data/grammarSamples';
import { UI_STRINGS } from '../i18n';
import type { Lang } from '../types';
import { escapeHtml } from '../utils/html';

/* ==========================================================================
   Command-K Search Finder Modal
   ========================================================================== */
export function renderFinderResults(query: string, lang: Lang): string {
  const t = UI_STRINGS[lang];
  const q = query.trim().toLowerCase();
  const parts: string[] = [];
  let isFirstItem = true;

  for (const ch of CHAPTERS) {
    const matchedLessons = ch.lessons.map((lesson) => localizeLesson(lesson, lang)).filter((l) => {
      if (!q) return true;
      const samplesText = l.sampleIds
        .map((id) => {
          const s = GRAMMAR_SAMPLES[id];
          return s ? `${s.title} ${s.baseSentence} ${s.targetSentence} ${s.meaningZh} ${s.grammarTag}` : '';
        })
        .join(' ');
      const levelText = `${ch.level} ${t.levelLabel[ch.level]}`;
      const haystack = `${l.steps.flatMap((step) => [step.title, ...step.paragraphs]).join(' ')} ${ch.title} ${chapterTitle(ch, lang)} ${l.title} ${l.subtitle} ${levelText} ${samplesText}`.toLowerCase();
      return haystack.includes(q);
    });

    if (matchedLessons.length === 0) continue;
    parts.push(
      `<div class="finder-group">
        <span>Ch${escapeHtml(ch.number)}. ${escapeHtml(chapterTitle(ch, lang))}</span>
        <span class="level-badge level-badge--${ch.level}">${escapeHtml(t.levelLabel[ch.level])}</span>
      </div>`
    );
    for (const l of matchedLessons) {
      const selectedCls = isFirstItem ? ' is-selected' : '';
      isFirstItem = false;
      parts.push(`
        <button class="finder-item${selectedCls}" type="button" data-jump-slug="${escapeHtml(l.slug)}">
          <div>
            <div class="finder-item__title">${escapeHtml(l.title)}</div>
            <div class="finder-item__sub">${escapeHtml(l.subtitle)}</div>
          </div>
          <span class="chip chip--tag">${escapeHtml(t.finderSteps(l.steps.length))}</span>
        </button>
      `);
    }
  }

  if (parts.length === 0) {
    return `<div style="padding:28px;text-align:center;color:var(--ink-3);font-size:13.5px;">${escapeHtml(t.finderEmpty)}</div>`;
  }
  return parts.join('');
}

// Keep existing imports working while the practice engine lives in its own module.
export { createPracticeQuestion, isPracticeInputCorrect, type PracticeQuestion } from '../practice';
