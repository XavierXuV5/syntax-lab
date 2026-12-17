import { UI_STRINGS } from '../i18n';
import type { Lang } from '../types';
import { escapeHtml } from '../utils/html';
import type { PracticeQuestion } from '../practice';

export const CHALLENGE_DURATION_SEC = 60;

export interface ChallengeLastResult {
  prompt: string;
  answerText: string;
  isCorrect: boolean;
}

export interface ChallengeViewState {
  status: 'idle' | 'running' | 'finished';
  timeLeft: number;
  score: number;
  total: number;
  streak: number;
  maxStreak: number;
  best: number;
  question: PracticeQuestion;
  lastResult: ChallengeLastResult | null;
}

export function renderChallengePageHtml(
  view: ChallengeViewState,
  replayIcon: string,
  lang: Lang
): string {
  const t = UI_STRINGS[lang];
  const q = view.question;
  const pct = Math.max(0, Math.min(100, Math.round((view.timeLeft / CHALLENGE_DURATION_SEC) * 100)));
  const isUrgent = view.status === 'running' && view.timeLeft <= 10;
  const accuracy = view.total > 0 ? Math.round((view.score / view.total) * 100) : 0;

  return `
    <div class="subpage practice-page challenge-page">
      <div class="subpage-toolbar">
        <div class="subpage-toolbar__left">
          <h1 class="subpage-title">${escapeHtml(t.challengeTitle)}</h1>
          <span class="subpage-sub">${escapeHtml(t.challengeDesc)}</span>
        </div>
        <div class="subpage-toolbar__controls">
          <button class="btn" type="button" id="challengeRestartBtn">
            ${replayIcon}
            <span>${escapeHtml(view.status === 'idle' ? t.challengeStart : t.challengeRestart)}</span>
          </button>
        </div>
      </div>

      <div class="practice-layout">
        <section class="card practice-main-card">
          <div class="challenge-timer-wrap">
            <div class="challenge-timer-head">
              <div class="challenge-stats">
                <span class="challenge-pill is-timer ${isUrgent ? 'is-urgent' : ''}" id="challengeTimerText">
                  ${escapeHtml(t.challengeTimeLeft(view.timeLeft))}
                </span>
                <span class="challenge-pill">${escapeHtml(t.challengeStreak(view.streak))}</span>
              </div>
              <span class="challenge-pill">${escapeHtml(t.challengeBest(view.best))}</span>
            </div>
            <div class="challenge-timer-bar" aria-hidden="true">
              <div class="challenge-timer-fill ${isUrgent ? 'is-urgent' : ''}" style="width:${pct}%"></div>
            </div>
          </div>

          ${
            view.status === 'finished'
              ? `
            <div class="challenge-summary">
              <div style="font-size:15px;font-weight:800;">${escapeHtml(t.challengeOver)}</div>
              <div class="challenge-summary__score">${view.score} / ${view.total}</div>
              <div class="practice-meta">${escapeHtml(t.challengeFinalScore(view.score, view.total))} · ${escapeHtml(t.challengeStreak(view.maxStreak))}</div>
              <button class="btn btn--primary" type="button" id="challengeAgainBtn" style="flex:0 0 auto;min-width:150px;justify-content:center;">
                <span>${escapeHtml(t.challengeRestart)}</span>
              </button>
            </div>`
              : `
            <div class="practice-prompt">
              <div>
                <span class="level-badge level-badge--${q.level}">${escapeHtml(t.levelLabel[q.level])}</span>
              </div>
              <div class="practice-sentence">${escapeHtml(q.item.prompt)}</div>
              <div class="practice-meta">${escapeHtml(lang === 'en' ? q.item.hintEn : q.item.hintZh)}</div>
              <div class="practice-target">${escapeHtml(t.practiceTargetPrefix)}${escapeHtml(q.targetLabel)}</div>
            </div>
            <div class="practice-options">
              ${q.options
                .map(
                  (opt) =>
                    `<button class="practice-opt" type="button" data-challenge-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
                )
                .join('')}
            </div>`
          }

          ${
            view.lastResult
              ? `
            <div class="challenge-last-toast ${view.lastResult.isCorrect ? 'is-ok' : 'is-err'}">
              <strong>${view.lastResult.isCorrect ? '✓' : '✕'}</strong>
              <span class="en" style="font-weight:700;">${escapeHtml(view.lastResult.answerText)}</span>
              <span>${escapeHtml(view.lastResult.isCorrect ? t.practiceCorrect : t.practiceWrong(view.lastResult.answerText))}</span>
            </div>`
              : ''
          }
        </section>

        <aside class="practice-side">
          <section class="card practice-stats-card">
            <div class="card__head">
              <h2 class="card__title">${escapeHtml(t.practiceStatsTitle)}</h2>
            </div>
            <div class="challenge-kpi-grid">
              <div class="practice-kpi">
                <span class="practice-kpi__label">${escapeHtml(t.practiceScore(view.score, view.total))}</span>
                <span class="practice-kpi__val">${view.score}</span>
              </div>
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
                <span class="practice-kpi__val">${view.maxStreak}</span>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  `;
}
