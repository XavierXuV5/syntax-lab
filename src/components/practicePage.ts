import { UI_STRINGS } from '../i18n';
import type { GrammarLevel, GrammarTopic, Lang } from '../types';
import { escapeHtml } from '../utils/html';
import { masteredCount, questionPool, type PracticeQuestion, type Progress, type ReviewMode } from '../practice';

export type PracticeMode = 'choice' | 'input';

export interface PracticeHistoryItem {
  prompt: string;
  targetLabel: string;
  answerText: string;
  isCorrect: boolean;
}

export interface PracticeViewState {
  mode: PracticeMode;
  reviewMode: ReviewMode;
  progress: Progress;
  levelFilter: GrammarLevel | 'all';
  topicFilter: GrammarTopic | 'all';
  question: PracticeQuestion;
  answered: string | null;
  isCorrect: boolean;
  total: number;
  correct: number;
  streak: number;
  bestStreak: number;
  history: PracticeHistoryItem[];
}

function renderBlankPrompt(prompt: string, answered: string | null, answerText: string, isDone: boolean): string {
  const safeParts = prompt.split('___').map((part) => escapeHtml(part));
  if (safeParts.length === 1) return safeParts[0];
  const fillText = isDone ? (answered && answered === answerText ? answered : answerText) : '______';
  return safeParts.join(`<span class="practice-blank">${escapeHtml(fillText)}</span>`);
}

export function renderPracticePageHtml(
  view: PracticeViewState,
  speakerIcon: string,
  lang: Lang,
  sparkIcon = ''
): string {
  const t = UI_STRINGS[lang];
  const q = view.question;
  const isDone = view.answered !== null;
  const accuracy = view.total > 0 ? Math.round((view.correct / view.total) * 100) : 0;

  const filters = { level: view.levelFilter, topic: view.topicFilter, progress: view.progress };
  const mistakes = questionPool({ ...filters, mode: 'mistakes' }).length;
  const due = questionPool({ ...filters, mode: 'due' }).length;
  const finished = (view.reviewMode === 'mistakes' && !mistakes) || (view.reviewMode === 'due' && !due);
  const en = lang === 'en';
  const lessons = questionPool({ mode: 'lesson', lessonSlug: q.lessonSlug });
  const mastered = masteredCount(view.progress);
  const total = questionPool().length;
  const levels: Array<{ id: GrammarLevel | 'all'; label: string }> = [
    { id: 'all', label: t.practiceLevelAll },
    { id: 'beginner', label: t.levelLabel.beginner },
    { id: 'intermediate', label: t.levelLabel.intermediate },
    { id: 'advanced', label: t.levelLabel.advanced },
  ];

  const topics: Array<GrammarTopic | 'all'> = [
    'all',
    'foundation',
    'tense',
    'voice',
    'clause',
    'nonfinite',
    'subjunctive',
    'writing',
  ];

  return `
    <div class="subpage practice-page">
      <div class="subpage-toolbar">
        <div class="subpage-toolbar__left">
          <h1 class="subpage-title">${escapeHtml(t.practiceTitle)}</h1>
          <span class="subpage-sub">${escapeHtml(t.practiceSub)}</span>
        </div>
        <div class="subpage-toolbar__controls">
          <div class="seg-group" role="tablist">
            ${levels
              .map(
                (lv) => `
              <button class="seg-btn ${view.levelFilter === lv.id ? 'is-active' : ''}" type="button" data-practice-level="${lv.id}">
                ${escapeHtml(lv.label)}
              </button>`
              )
              .join('')}
          </div>
          <select class="topic-select" id="practiceTopicSelect" aria-label="Grammar topic">
            ${topics
              .map((tp) => {
                const label = tp === 'all' ? t.practiceTopicAll : t.practiceTopicLabel[tp];
                return `<option value="${tp}" ${questionPool({ level: view.levelFilter, topic: tp }).length ? '' : 'disabled'} ${view.topicFilter === tp ? 'selected' : ''}>${escapeHtml(label)}</option>`;
              })
              .join('')}
          </select>
          <div class="seg-group" role="tablist">
            <button class="seg-btn ${view.mode === 'choice' ? 'is-active' : ''}" type="button" data-practice-mode="choice">
              ${escapeHtml(t.practiceModeChoice)}
            </button>
            <button class="seg-btn ${view.mode === 'input' ? 'is-active' : ''}" type="button" data-practice-mode="input">
              ${escapeHtml(t.practiceModeInput)}
            </button>
          </div>
        </div>
      </div>

      <div class="review-toolbar">
        <div class="seg-group">
          <button type="button" data-review="all" class="seg-btn ${view.reviewMode === 'all' ? 'is-active' : ''}">${en ? 'Practice' : '常规练习'}</button>
          <button type="button" data-review="mistakes" class="seg-btn ${view.reviewMode === 'mistakes' ? 'is-active' : ''}" ${mistakes ? '' : 'disabled'}>${en ? 'Mistakes' : '错题本'} · ${mistakes}</button>
          <button type="button" data-review="due" class="seg-btn ${view.reviewMode === 'due' ? 'is-active' : ''}" ${due ? '' : 'disabled'}>${en ? 'Due' : '到期复习'} · ${due}</button>
        </div>
        ${view.reviewMode === 'lesson' ? `<span>${en ? 'Lesson practice' : '本课练习'} · ${lessons.length} ${en ? 'questions' : '题'}</span>` : ''}
        ${finished ? `<strong role="status">${en ? 'Review complete' : '本轮复习完成'}</strong>` : ''}
      </div>
      <div class="practice-layout">
        <section class="card practice-main-card">
          <div class="practice-topbar">
            <span>${escapeHtml(view.mode === 'choice' ? t.practicePromptChoice : t.practicePromptInput)}</span>
            <strong>${escapeHtml(t.practiceScore(view.correct, view.total))}</strong>
          </div>

          <div class="practice-prompt">
            <div>
              <span class="level-badge level-badge--${q.level}">${escapeHtml(t.levelLabel[q.level])}</span>
            </div>
            <div class="practice-sentence">${renderBlankPrompt(q.item.prompt, view.answered, q.answerText, isDone)}</div>
            <div class="practice-meta">${escapeHtml(lang === 'en' ? q.item.hintEn : q.item.hintZh)}</div>
            <div class="practice-target">${escapeHtml(t.practiceTargetPrefix)}${escapeHtml(q.targetLabel)}</div>
          </div>

          ${
            view.mode === 'choice'
              ? `
            <div class="practice-options">
              ${q.options
                .map((opt) => {
                  let cls = 'practice-opt';
                  if (isDone) {
                    if (opt === q.answerText) cls += ' is-correct';
                    else if (opt === view.answered) cls += ' is-wrong';
                  }
                  return `<button class="${cls}" type="button" data-practice-opt="${escapeHtml(opt)}" ${isDone ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
                })
                .join('')}
            </div>`
              : `
            ${q.item.wordBank ? `<div class="practice-meta">${en ? 'Type a choice from this word bank' : '请从词库中选一项输入'} · ${q.options.map(escapeHtml).join(' / ')}</div>` : ''}
            <form class="practice-input-form" id="practiceInputForm">
              <input
                class="practice-input ${isDone ? (view.isCorrect ? 'is-correct' : 'is-wrong') : ''}"
                id="practiceAnswerInput" maxlength="160"
                type="text"
                value="${escapeHtml(view.answered ?? '')}"
                placeholder="${escapeHtml(t.practicePlaceholder)}"
                autocomplete="off"
                ${isDone ? 'disabled' : ''}
              />
              <button class="btn btn--primary" type="submit" style="flex:0 0 auto;justify-content:center;" ${isDone ? 'disabled' : ''}>
                <span>${escapeHtml(t.practiceCheck)}</span>
              </button>
            </form>`
          }

          ${
            isDone
              ? `
            <div class="practice-feedback">
              <div>
                <strong>${escapeHtml(view.isCorrect ? t.practiceCorrect : t.practiceWrong(q.answerText))}</strong>
                <div style="margin-top:4px;color:var(--ink-2);">${escapeHtml(q.explanation)}</div>
              </div>
              <div class="practice-feedback__actions">
                <button class="btn" type="button" data-speak-text="${escapeHtml(q.fullSentence)}">
                  ${speakerIcon}
                  <span>${escapeHtml(t.practiceSpeakAnswer)}</span>
                </button>
                <button class="btn" type="button" id="practiceAskAiBtn">
                  ${sparkIcon}
                  <span>${escapeHtml(t.aiPracticeExplainBtn)}</span>
                </button>
                <button class="btn" type="button" data-jump-slug="${escapeHtml(q.lessonSlug)}">
                  <span>${escapeHtml(t.practiceReviewBtn)}</span>
                </button>
                <button class="btn btn--primary" type="button" id="practiceNextBtn" style="flex:0 0 auto;">
                  <span>${finished ? (en ? 'Back to practice' : '回到常规练习') : escapeHtml(t.practiceNext)}</span>
                </button>
              </div>
            </div>`
              : ''
          }
        </section>

        <aside class="practice-side">
          <section class="card practice-stats-card">
            <div class="card__head">
              <h2 class="card__title">${escapeHtml(t.practiceStatsTitle)}</h2>
            </div>
            <div class="practice-kpi-grid">
              <div class="practice-kpi">
                <span class="practice-kpi__label">${escapeHtml(t.practiceAccuracy)}</span>
                <span class="practice-kpi__val">${accuracy}%</span>
              </div>
              <div class="practice-kpi">
                <span class="practice-kpi__label">${escapeHtml(t.practiceStreakLabel)}</span>
                <span class="practice-kpi__val">${view.streak}</span>
              </div>
              <div class="practice-kpi">
                <span class="practice-kpi__label">${escapeHtml(t.practiceBestStreakLabel)}</span>
                <span class="practice-kpi__val">${view.bestStreak}</span>
              </div>
            </div>
          </section>

          <section class="card practice-stats-card">
            <div class="card__head">
              <h2 class="card__title">${en ? 'Mastered questions' : '已掌握题目'}</h2>
              <strong>${mastered} / ${total}</strong>
            </div>
            <progress class="mastery-bar" value="${mastered}" max="${total}" aria-label="${en ? 'Mastery' : '掌握度'}"></progress>
            <div class="review-note">${en ? 'Answer a question correctly twice in a row to master it. Review after 1, 3, 7, 14 and 30 days.' : '每题连续答对两次记为掌握。答对后按 1、3、7、14、30 天的间隔复习。'}</div>
          </section>

          <section class="card practice-history-card">
            <div class="card__head">
              <h2 class="card__title">${escapeHtml(t.practiceHistoryTitle)}</h2>
            </div>
            ${
              view.history.length === 0
                ? `<div class="practice-history-empty">${escapeHtml(t.practiceHistoryEmpty)}</div>`
                : `<div class="practice-history-list">
                    ${view.history
                      .map(
                        (item) => `
                      <div class="practice-history-item">
                        <div class="practice-history-item__main">
                          <span class="practice-history-badge ${item.isCorrect ? 'is-ok' : 'is-err'}">${item.isCorrect ? '✓' : '✕'}</span>
                          <span class="en" style="font-weight:700;font-size:12px;">${escapeHtml(item.answerText)}</span>
                          <span style="color:var(--ink-3);font-size:11px;">${escapeHtml(item.targetLabel)}</span>
                        </div>
                        <div class="practice-history-item__right">
                          <button class="speak-btn" type="button" data-speak-text="${escapeHtml(item.prompt.replace('___', item.answerText))}" style="padding:2px 6px;">
                            ${speakerIcon}
                          </button>
                        </div>
                      </div>`
                      )
                      .join('')}
                  </div>`
            }
          </section>
        </aside>
      </div>
    </div>
  `;
}
