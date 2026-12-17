import './styles/tokens.css';
import './styles/layout.css';
import './styles/stage.css';
import './styles/review.css';

import { CHAPTER_READING } from './data/course/reading';
import { STAGES } from './data/course';
import { ALL_LESSONS, CHAPTERS, findLesson, getSample } from './data/curriculum';
import { chapterTitle, lessonTitle, localizeLesson } from './data/englishLessons';
import { getTenseCell } from './data/tenses';
import { UI_STRINGS } from './i18n';
import { playStage } from './engine/stageMotion';
import { renderStageSvg } from './engine/stageRenderer';
import { renderFinderResults } from './components/modals';
import {
  createPracticeQuestion, isPracticeInputCorrect, questionPool, localizeQuestion,
  loadProgress, recordResult, masteredCount, type ReviewMode,
} from './practice';
import {
  renderTenseMatrixPageHtml,
  type TenseFilterLevel,
  type TenseMatrixViewState,
} from './components/tenseMatrixPage';
import {
  renderPracticePageHtml,
  type PracticeMode,
  type PracticeViewState,
} from './components/practicePage';
import {
  renderChartContentHtml,
  renderChartPageHtml,
  type ChartLevelFilter,
  type ChartTab,
  type ChartViewState,
} from './components/chartPage';
import {
  CHALLENGE_DURATION_SEC,
  renderChallengePageHtml,
  type ChallengeViewState,
} from './components/challengePage';
import { createAiDrawerController } from './components/aiDrawer';
import {
  canNativeInstall,
  initPwaInstall,
  isPwaStandalone,
  renderPwaGuideHtml,
  triggerNativeInstall,
} from './pwa/installGuide';
import type { AiExtraContext } from './shared/aiTypes';
import type { FormulaLine, GrammarLevel, GrammarTopic, Lang, Theme } from './types';
import { readLocal, writeLocal } from './utils/storage';
import { escapeHtml } from './utils/html';

/* ==========================================================================
   State & Persistence
   ========================================================================== */
const STORAGE_PROGRESS = 'syntaxlab_done_v1';
const STORAGE_THEME = 'syntaxlab_theme_v1';
const STORAGE_LANG = 'syntaxlab_lang_v1';
const STORAGE_BEST_SCORE = 'syntaxlab_best_score_v1';

type PageId = 'learn' | 'tenses' | 'practice' | 'chart' | 'challenge';

interface AppState {
  activePage: PageId;
  lessonSlug: string;
  stepIndex: number;
  sampleId: string;
  lang: Lang;
  theme: Theme;
  openChapters: Set<string>;
  completedSlugs: Set<string>;
  sidebarOpen: boolean;
  lastNavDir: 'forward' | 'back';
  tenses: TenseMatrixViewState;
  practice: PracticeViewState;
  chart: ChartViewState;
  challenge: ChallengeViewState;
}

function loadCompleted(): Set<string> {
  try {
    const saved = JSON.parse(readLocal(STORAGE_PROGRESS) ?? '[]');
    if (!Array.isArray(saved)) return new Set();
    return new Set(ALL_LESSONS.map((l) => l.slug).filter((slug) => saved.includes(slug)));
  } catch {
    return new Set();
  }
}

function loadBestScore(): number {
  const score = Number.parseInt(readLocal(STORAGE_BEST_SCORE) ?? '0', 10);
  return Number.isFinite(score) && score > 0 ? score : 0;
}

function parseHash(): { page: PageId; slug: string; stepIndex: number } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'tenses' || hash === 'practice' || hash === 'chart' || hash === 'challenge') {
    return { page: hash, slug: ALL_LESSONS[0].slug, stepIndex: 0 };
  }
  const [rawSlug, rawStep] = hash.split('/');
  const { lesson } = findLesson(rawSlug || ALL_LESSONS[0].slug);
  const parsed = Number.parseInt(rawStep || '1', 10);
  const clampedStep = Number.isFinite(parsed)
    ? Math.max(0, Math.min(lesson.steps.length - 1, parsed - 1))
    : 0;
  return { page: 'learn', slug: lesson.slug, stepIndex: clampedStep };
}

const initialRoute = parseHash();
const initialLessonInfo = findLesson(initialRoute.slug);
const initialLang: Lang = readLocal(STORAGE_LANG) === 'en' ? 'en' : 'zh';

const state: AppState = {
  activePage: initialRoute.page,
  lessonSlug: initialLessonInfo.lesson.slug,
  stepIndex: initialRoute.stepIndex,
  sampleId: initialLessonInfo.lesson.sampleIds[0],
  lang: initialLang,
  theme: readLocal(STORAGE_THEME) === 'dark' ? 'dark' : 'light',
  openChapters: new Set([initialLessonInfo.chapter.id]),
  completedSlugs: loadCompleted(),
  sidebarOpen: false,
  lastNavDir: 'forward',
  tenses: {
    filter: 'all',
    selectedTime: 'present',
    selectedAspect: 'simple',
  },
  practice: {
    mode: 'choice',
    levelFilter: 'all',
    topicFilter: 'all',
    reviewMode: 'all',
    progress: loadProgress(),
    question: createPracticeQuestion(initialLang),
    answered: null,
    isCorrect: false,
    total: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    history: [],
  },
  chart: {
    tab: 'irregular',
    level: 'all',
    query: '',
  },
  challenge: {
    status: 'running',
    timeLeft: CHALLENGE_DURATION_SEC,
    score: 0,
    total: 0,
    streak: 0,
    maxStreak: 0,
    best: loadBestScore(),
    question: createPracticeQuestion(initialLang),
    lastResult: null,
  },
};

document.documentElement.dataset.theme = state.theme;
document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';

function syncMetaThemeColor(): void {
  const meta = document.getElementById('metaThemeColor');
  if (meta) {
    meta.setAttribute('content', state.theme === 'dark' ? '#111827' : '#ffffff');
  }
}
syncMetaThemeColor();

/* ==========================================================================
   Icons & SVG Helpers
   ========================================================================== */
const ICONS = {
  brand: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 3L21 7.5L12 12L3 7.5L12 3Z" fill="#38bdf8"/>
    <path d="M3 12L12 16.5L21 12" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M3 16.5L12 21L21 16.5" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
  </svg>`,
  learn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  tenses: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>`,
  practice: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  chart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
  challenge: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  globe: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  chevRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  chevLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  doc: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  checkCircle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`,
  bulb: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`,
  formula: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>`,
  speaker: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  replay: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  install: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/></svg>`,
  spark: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>`,
  send: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
};

function renderStairsSvg(currentIndex: number, totalInChapter: number): string {
  const steps = Math.max(2, Math.min(4, totalInChapter));
  const activeStep = Math.min(steps - 1, currentIndex);
  const parts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const x = 6 + i * 11;
    const y = 26 - i * 6;
    const isCur = i === activeStep;
    parts.push(
      `<polygon points="${x},${y} ${x + 11},${y - 5} ${x + 21},${y} ${x + 10},${y + 5}" fill="${isCur ? 'var(--coral)' : 'var(--paper-raised)'}" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`,
      `<polygon points="${x},${y} ${x + 10},${y + 5} ${x + 10},${y + 12} ${x},${y + 7}" fill="${isCur ? 'var(--coral-deep)' : 'var(--paper-sunk)'}" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`,
      `<polygon points="${x + 10},${y + 5} ${x + 21},${y} ${x + 21},${y + 7} ${x + 10},${y + 12}" fill="${isCur ? 'var(--coral-200)' : 'var(--paper-sunk-strong)'}" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`
    );
  }
  return `<svg class="stairs" viewBox="0 0 58 40" aria-hidden="true">${parts.join('')}</svg>`;
}

function renderFormulaHtml(lines: FormulaLine[], activeLines: number[]): string {
  return lines
    .map((line, idx) => {
      const lineNo = idx + 1;
      const isActive = activeLines.includes(lineNo);
      const tokensHtml = line.tokens
        .map((t) => {
          const safe = escapeHtml(t.text);
          if (t.kind === 'plain') return safe;
          return `<span class="tok-${t.kind}">${safe}</span>`;
        })
        .join('');
      return `<div class="code__line ${isActive ? 'is-active' : ''}">
        <span class="code__gutter">${lineNo}</span>
        <span class="code__text">${tokensHtml}</span>
      </div>`;
    })
    .join('');
}

/* ==========================================================================
   Toast & English Speech Synthesis (Web Speech API)
   ========================================================================== */
let toastTimer: number | undefined;
function showToast(message: string): void {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

function speakEnglish(text: string, triggerBtn?: HTMLElement | null): void {
  const t = UI_STRINGS[state.lang];
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    showToast(t.toastSpeechUnsupported);
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const enVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  if (enVoice) utter.voice = enVoice;

  if (triggerBtn) triggerBtn.classList.add('is-speaking');
  const clear = () => {
    if (triggerBtn) triggerBtn.classList.remove('is-speaking');
  };
  utter.onend = clear;
  utter.onerror = clear;
  window.speechSynthesis.speak(utter);
}

/* ==========================================================================
   AI Tutor Drawer Controller
   ========================================================================== */
const aiDrawer = createAiDrawerController(
  () => {
    let extraContext: AiExtraContext | undefined;
    let linkedLesson: string | undefined;
    if (state.activePage === 'tenses') {
      const cell = getTenseCell(state.tenses.selectedTime, state.tenses.selectedAspect);
      linkedLesson = cell.lessonSlug;
      extraContext = {
        tenseCoord: `${cell.nameZh} (${cell.nameEn})`,
        tenseFormula: cell.formula,
        level: cell.level,
      };
    } else if (state.activePage === 'practice') {
      const q = state.practice.question;
      linkedLesson = q.lessonSlug;
      extraContext = {
        level: q.level,
        questionPrompt: `${q.item.prompt} [${q.targetLabel}]`,
        userAnswer: state.practice.answered ?? undefined,
        correctAnswer: q.answerText,
      };
    }

    const lesson = linkedLesson ? findLesson(linkedLesson).lesson : undefined;
    return {
      page: state.activePage,
      lessonSlug: lesson?.slug ?? state.lessonSlug,
      stepIndex: lesson ? 0 : state.stepIndex,
      sampleId: lesson?.sampleIds[0] ?? state.sampleId,
      lang: state.lang,
      extraContext,
    };
  },
  {
    spark: ICONS.spark,
    close: ICONS.close,
    send: ICONS.send,
    trash: ICONS.trash,
  }
);

/* ==========================================================================
   App Shell & DOM Mounting
   ========================================================================== */
const appRoot = document.getElementById('app')!;

function mountShell(): void {
  appRoot.innerHTML = `
    <div class="app" id="appRoot">
      <header class="topbar">
        <div class="topbar__left">
          <button class="topbar__menu" type="button" id="mobileMenuBtn" aria-label="Menu">${ICONS.menu}</button>
          <a class="brand" href="#/nouns-articles/1">
            <span class="brand__tile">${ICONS.brand}</span>
            <span class="brand__word">Syntax <span class="brand__mark" id="brandSub">Lab</span></span>
          </a>
          <nav class="nav" id="primaryNav">
            <button class="nav__item is-active" type="button" data-nav-page="learn">${ICONS.learn}<span data-i18n="navLearn">学习</span></button>
            <button class="nav__item" type="button" data-nav-page="tenses">${ICONS.tenses}<span data-i18n="navTenses">时态矩阵</span></button>
            <button class="nav__item" type="button" data-nav-page="practice">${ICONS.practice}<span data-i18n="navPractice">练习</span></button>
            <button class="nav__item" type="button" data-nav-page="chart">${ICONS.chart}<span data-i18n="navChart">速查表</span></button>
            <button class="nav__item" type="button" data-nav-page="challenge">${ICONS.challenge}<span data-i18n="navChallenge">挑战</span></button>
          </nav>
        </div>
        <div class="topbar__tools">
          <button class="search-btn" type="button" id="openFinderBtn">
            ${ICONS.search}
            <span class="search-btn__text" id="searchBtnText">搜索语法点、时态、从句或例句...</span>
            <span class="search-btn__kbd">⌘K</span>
          </button>
          <button class="tool-btn pwa-install-btn" type="button" id="pwaInstallBtn" title="安装应用" aria-label="安装应用">
            ${ICONS.install}
            <span class="pwa-install-btn__text" id="pwaInstallBtnText">安装应用</span>
            <span class="pwa-install-btn__dot" aria-hidden="true"></span>
          </button>
          <div class="lang-wrap">
            <button class="tool-btn" type="button" id="langBtn">${ICONS.globe}<span id="langCode">中</span></button>
            <div class="lang-popover" id="langPopover">
              <button class="lang-opt" type="button" data-set-lang="zh"><span>简体中文</span><span>ZH</span></button>
              <button class="lang-opt" type="button" data-set-lang="en"><span>English</span><span>EN</span></button>
            </div>
          </div>
          <button class="tool-btn tool-btn--icon" type="button" id="themeBtn" aria-label="Toggle theme">${ICONS.moon}</button>
        </div>
      </header>

      <main class="workspace" id="workspaceRoot">
        <aside class="sidebar" id="sidebar">
          <div class="mobile-drawer-head">
            <span class="brand__word">Syntax <span class="brand__mark">Lab</span></span>
            <button class="modal-close" type="button" id="closeDrawerBtn" aria-label="Close">${ICONS.close}</button>
          </div>
          <div class="mobile-nav" id="mobileNav">
            <button class="nav__item is-active" type="button" data-nav-page="learn">${ICONS.learn}<span data-i18n="navLearn">学习</span></button>
            <button class="nav__item" type="button" data-nav-page="tenses">${ICONS.tenses}<span data-i18n="navTenses">时态矩阵</span></button>
            <button class="nav__item" type="button" data-nav-page="practice">${ICONS.practice}<span data-i18n="navPractice">练习</span></button>
            <button class="nav__item" type="button" data-nav-page="chart">${ICONS.chart}<span data-i18n="navChart">速查表</span></button>
            <button class="nav__item" type="button" data-nav-page="challenge">${ICONS.challenge}<span data-i18n="navChallenge">挑战</span></button>
          </div>
          <div class="sidebar__head">
            <div class="sidebar__head-left">
              <span id="sidebarTitle">课程目录</span>
              <span class="sidebar__count" id="sidebarCount"></span>
            </div>
          </div>
          <div class="tree" id="sidebarTree"></div>
          <div class="progress-pill">
            <span id="progressLabel">学习进度</span>
            <div class="meter"><div class="meter__fill" id="progressFill"></div></div>
            <span class="progress-pill__num" id="progressNum"></span>
          </div>
        </aside>

        <section class="lesson" id="learnCenter">
          <div class="lesson__head">
            <div class="lesson__title-wrap">
              <span class="level-badge" id="lessonLevelBadge"></span>
              <h1 class="lesson__title" id="lessonTitle"></h1>
            </div>
            <div class="trail">
              <div class="trail__meta">
                <div class="trail__chap"><span class="trail__num" id="trailChapNum"></span><span id="trailChapTitle"></span></div>
                <div class="trail__sub" id="trailLessonCount"></div>
              </div>
              <div id="stairsWrap"></div>
            </div>
          </div>

          <div class="panel system-view">
            <div class="stage-bar">
              <div class="stage-bar__left">
                <div class="stage-badge">
                  <span class="stage-badge__dot"></span>
                  <span id="stageBadgeText"></span>
                </div>
                <button class="stage-replay-btn" type="button" id="stageReplayBtn">
                  ${ICONS.replay}
                  <span id="stageReplayText">重播动画</span>
                </button>
              </div>
              <div class="sample-pills" id="samplePills"></div>
            </div>
            <div class="stage-svg-wrap">
              <svg class="stage-svg" id="stageSvg" preserveAspectRatio="xMidYMid meet"></svg>
            </div>
            <div class="stage-guide" id="stageGuide">
              <button class="stage-toggle" type="button" aria-controls="stageSvg"></button>
              <span></span>
              <button type="button" data-phase="1">1</button>
              <button type="button" data-phase="2">2</button>
              <button type="button" data-phase="3">3</button>
            </div>
          </div>

          <div class="card steps">
            <div class="steps__head">
              <span class="steps__title" id="stepsTitle">本课步骤</span>
              <div class="steps__meta">
                <span class="kbd-hint"><kbd>←</kbd><kbd>→</kbd><span id="kbdHintText">切换步骤</span></span>
                <span class="steps__counter" id="stepsCounter"></span>
              </div>
            </div>
            <div class="steps__track">
              <button class="steps__arrow" type="button" id="railPrevBtn" aria-label="Previous step">${ICONS.chevLeft}</button>
              <div class="steps__rail" id="stepsRail"></div>
              <button class="steps__arrow" type="button" id="railNextBtn" aria-label="Next step">${ICONS.chevRight}</button>
            </div>
          </div>
        </section>

        <aside class="rail" id="learnRail">
          <section class="card step-card">
            <div class="step-card__top">
              <span class="step-card__eyebrow" id="stepEyebrow"></span>
              <div class="step-card__top-actions">
                <span class="chip chip--tag" id="stepTag"></span>
                <button class="ai-step-btn" type="button" id="stepAskAiBtn">
                  ${ICONS.spark}
                  <span id="stepAskAiText">问问 AI</span>
                </button>
              </div>
            </div>
            <div class="step-card__body-wrap" id="stepBodyWrap">
              <div class="step-card__content" id="stepContent">
                <h2 class="step-card__title" id="stepTitle"></h2>
                <div class="step-card__text" id="stepParagraphs"></div>
                <div class="note" id="stepNoteBox" style="display:none;">
                  <div class="note__icon">${ICONS.bulb}</div>
                  <div>
                    <div class="note__label" id="stepNoteLabel"></div>
                    <div class="note__text" id="stepNoteText"></div>
                  </div>
                </div>
                <button type="button" class="btn" id="lessonPracticeBtn"></button>
                <div id="chapterReading" class="chapter-reading"></div>
              </div>
            </div>
            <div class="step-card__nav">
              <button class="btn" type="button" id="prevStepBtn">${ICONS.chevLeft}<span id="prevStepLabel">上一步</span></button>
              <button class="btn btn--primary" type="button" id="nextStepBtn"><span id="nextStepLabel"></span>${ICONS.chevRight}</button>
            </div>
          </section>

          <section class="card code-panel">
            <div class="card__head">
              <h2 class="card__title">${ICONS.formula}<span id="formulaTitle">语法推导公式</span></h2>
            </div>
            <div class="code" id="formulaCode"></div>
          </section>

          <section class="card memory">
            <div class="card__head">
              <h2 class="card__title"><span id="breakdownTitle">实时结构拆解</span></h2>
              <button class="speak-btn" type="button" id="speakBtn">
                ${ICONS.speaker}
                <span id="speakBtnText">朗读例句</span>
              </button>
            </div>
            <div class="mem-rows" id="breakdownRows"></div>
          </section>
        </aside>
      </main>

      <main class="tense-view is-hidden" id="tensesPageRoot"></main>
      <main class="subpage-view is-hidden" id="subpageRoot"></main>
    </div>

    <div class="drawer-scrim" id="drawerScrim"></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>

    <div class="modal-backdrop" id="finderModal" aria-hidden="true">
      <div class="modal-box" role="dialog" aria-modal="true">
        <div class="finder-input-wrap">
          ${ICONS.search}
          <input class="finder-input" id="finderInput" type="text" autocomplete="off" />
          <button class="modal-close" type="button" data-close-modal="finderModal">${ICONS.close}</button>
        </div>
        <div class="finder-list" id="finderList"></div>
        <div class="finder-footer" id="finderFooter"></div>
      </div>
    </div>

    <div class="modal-backdrop modal-backdrop--sheet" id="pwaModal" aria-hidden="true">
      <div class="modal-box modal-box--sheet" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h2 class="modal-title">${ICONS.install}<span id="pwaModalTitleText">添加到桌面（PWA）</span></h2>
          <button class="modal-close" type="button" data-close-modal="pwaModal">${ICONS.close}</button>
        </div>
        <div class="modal-body" id="pwaModalBody"></div>
      </div>
    </div>

    <button class="ai-fab" type="button" id="aiFabBtn" aria-label="AI Tutor">
      ${ICONS.spark}
      <span id="aiFabLabel">AI 助教</span>
    </button>
    <div class="ai-drawer-host" id="aiDrawerHost"></div>
  `;
}

mountShell();
aiDrawer.mount(document.getElementById('aiDrawerHost')!);

/* ==========================================================================
   Render Functions
   ========================================================================== */
function syncHash(): void {
  const targetHash =
    state.activePage === 'learn'
      ? `#/${state.lessonSlug}/${state.stepIndex + 1}`
      : `#/${state.activePage}`;
  if (window.location.hash !== targetHash) {
    window.history.replaceState(null, '', targetHash);
  }
}

function updateTopbarAndI18n(): void {
  const t = UI_STRINGS[state.lang];
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  document.title =
    state.lang === 'en'
      ? 'Syntax Lab · Visual English Grammar Laboratory'
      : 'Syntax Lab · 英语语法可视化实验室';

  document.getElementById('brandSub')!.textContent = t.brandSub;
  document.getElementById('searchBtnText')!.textContent = t.searchPlaceholder;
  document.getElementById('langCode')!.textContent = state.lang === 'en' ? 'EN' : '中';
  document.getElementById('sidebarTitle')!.textContent = t.sidebarTitle;
  document.getElementById('sidebarCount')!.textContent = t.lessonsCount(ALL_LESSONS.length);
  document.getElementById('progressLabel')!.textContent = t.progressLabel;
  document.getElementById('stepsTitle')!.textContent = t.stepsTitle;
  document.getElementById('kbdHintText')!.textContent = t.kbdHint;
  document.getElementById('prevStepLabel')!.textContent = t.prevBtn;
  document.getElementById('formulaTitle')!.textContent = t.formulaTitle;
  document.getElementById('breakdownTitle')!.textContent = t.breakdownTitle;
  document.getElementById('speakBtnText')!.textContent = t.speakBtn;
  document.getElementById('stageReplayText')!.textContent = t.replayBtn;
  document.getElementById('finderInput')!.setAttribute('placeholder', t.finderPlaceholder);
  document.getElementById('finderFooter')!.textContent = t.finderKbdHint;
  document.getElementById('pwaInstallBtnText')!.textContent = t.pwaInstallBtn;
  document.getElementById('pwaModalTitleText')!.textContent = t.pwaModalTitle;
  document.getElementById('aiFabLabel')!.textContent = t.aiTriggerLabel;
  document.getElementById('stepAskAiText')!.textContent = t.aiStepAskBtn;

  const pwaBtn = document.getElementById('pwaInstallBtn');
  if (pwaBtn) {
    pwaBtn.classList.toggle('is-hidden', isPwaStandalone());
    pwaBtn.classList.toggle('is-ready', canNativeInstall());
  }

  const navMap: Record<PageId, string> = {
    learn: t.navLearn,
    tenses: t.navTenses,
    practice: t.navPractice,
    chart: t.navChart,
    challenge: t.navChallenge,
  };
  document.querySelectorAll<HTMLElement>('[data-nav-page]').forEach((btn) => {
    const p = btn.dataset.navPage as PageId;
    btn.classList.toggle('is-active', p === state.activePage);
    const labelSpan = btn.querySelector<HTMLElement>('[data-i18n]');
    if (labelSpan && navMap[p]) labelSpan.textContent = navMap[p];
  });

  document.querySelectorAll<HTMLElement>('[data-set-lang]').forEach((opt) => {
    opt.classList.toggle('is-active', opt.dataset.setLang === state.lang);
  });

  const themeBtn = document.getElementById('themeBtn')!;
  themeBtn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
}

function renderSidebar(): void {
  const treeEl = document.getElementById('sidebarTree')!;


  const htmlParts: string[] = [];
  for (const [index, stage] of STAGES.entries()) {
    const lvl = stage.level;
    const lvlChapters = CHAPTERS.filter((c) => c.stage === index);
    const lvlLessons = lvlChapters.flatMap((c) => c.lessons);
    const lvlDone = lvlLessons.filter((l) => state.completedSlugs.has(l.slug)).length;
    htmlParts.push(`
      <div class="level-group-head">
        <span class="level-badge level-badge--${lvl}">${index + 1} · ${escapeHtml(stage[state.lang])}</span>
        <span class="level-group-head__ratio">${lvlDone}/${lvlLessons.length}</span>
      </div>
    `);

    for (const ch of lvlChapters) {
      const isOpen = state.openChapters.has(ch.id);
      const doneInChap = ch.lessons.filter((l) => state.completedSlugs.has(l.slug)).length;
      htmlParts.push(`
        <div class="chapter-group ${isOpen ? 'is-open' : ''}" data-chapter-id="${escapeHtml(ch.id)}">
          <button class="chapter-btn" type="button" data-toggle-chapter="${escapeHtml(ch.id)}">
            <span class="chapter-btn__chev">${ICONS.chevRight}</span>
            <span class="chapter-btn__title">${escapeHtml(ch.number)}. ${escapeHtml(chapterTitle(ch, state.lang))}</span>
            <span class="chapter-btn__ratio">${doneInChap}/${ch.lessons.length}</span>
          </button>
          <div class="tree__fold">
            <div class="tree__fold-inner">
              ${ch.lessons
                .map((l) => {
                  const isActive = l.slug === state.lessonSlug && state.activePage === 'learn';
                  const isDone = state.completedSlugs.has(l.slug);
                  return `
                    <button class="lesson-link ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" type="button" data-select-lesson="${escapeHtml(l.slug)}">
                      <span class="lesson-link__icon">${isDone ? ICONS.checkCircle : ICONS.doc}</span>
                      <span class="lesson-link__label">${escapeHtml(lessonTitle(l, state.lang))}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      `);
    }
  }

  treeEl.innerHTML = htmlParts.join('');

  const total = ALL_LESSONS.length;
  const doneCount = state.completedSlugs.size;
  const pct = Math.round((doneCount / total) * 100);
  (document.getElementById('progressFill') as HTMLElement).style.width = `${pct}%`;
  document.getElementById('progressNum')!.textContent = `${doneCount} / ${total}`;
}

let stopStage: (() => void) | undefined;

function renderLesson(): void {
  const t = UI_STRINGS[state.lang];
  const { chapter, lesson: original } = findLesson(state.lessonSlug);
  const lesson = localizeLesson(original, state.lang);
  const step = lesson.steps[state.stepIndex];
  const sample = getSample(state.sampleId);
  const globalIdx = ALL_LESSONS.findIndex((l) => l.slug === lesson.slug);
  const lessonNumInChap = chapter.lessons.findIndex((l) => l.slug === lesson.slug);

  const lvlBadge = document.getElementById('lessonLevelBadge')!;
  lvlBadge.className = `level-badge level-badge--${lesson.level}`;
  lvlBadge.textContent = t.levelLabel[lesson.level];

  document.getElementById('lessonTitle')!.textContent = lesson.title;
  document.getElementById('trailChapNum')!.textContent = `Ch${chapter.number}`;
  document.getElementById('trailChapTitle')!.textContent = chapterTitle(chapter, state.lang);
  document.getElementById('trailLessonCount')!.textContent = t.lessonCounter(globalIdx + 1, ALL_LESSONS.length);
  document.getElementById('stairsWrap')!.innerHTML = renderStairsSvg(lessonNumInChap, chapter.lessons.length);

  // Sample switcher pills
  const pillsEl = document.getElementById('samplePills')!;
  pillsEl.innerHTML = lesson.sampleIds
    .map((id) => {
      const sp = getSample(id);
      const active = id === sample.id;
      return `<button class="sample-pill ${active ? 'is-active' : ''}" type="button" data-select-sample="${escapeHtml(id)}" title="${escapeHtml(sp.targetSentence)}">${escapeHtml(sp.title)}</button>`;
    })
    .join('');

  stopStage?.();
  const formula = step.buildFormula(sample);
  const stage = step.buildStage(sample);
  document.getElementById('stageBadgeText')!.textContent = stage.badge;
  const svg = document.querySelector<SVGSVGElement>('#stageSvg')!;
  const motion = renderStageSvg(svg, stage, lesson.slug, sample.baseSentence, formula);
  stopStage = playStage(motion, stage, state.lang, lesson.slug);

  // Bottom step rail
  document.getElementById('stepsCounter')!.textContent = t.stepCounter(state.stepIndex + 1, lesson.steps.length);
  (document.getElementById('railPrevBtn') as HTMLButtonElement).disabled = state.stepIndex === 0;
  const atLastStep = state.stepIndex === lesson.steps.length - 1;
  const reading = CHAPTER_READING[chapter.id] || [];
  document.getElementById('chapterReading')!.innerHTML = [
    state.lang === 'en' ? 'Chapter references' : '本章参考资料',
    ...reading.map(({ name, publisher, url }) =>
      `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${publisher} · ${escapeHtml(name)} ↗</a>`
    ),
  ].join(' ');
  const count = questionPool({ mode: 'lesson', lessonSlug: lesson.slug }).length;
  const mastered = masteredCount(state.practice.progress, lesson.slug);
  document.getElementById('lessonPracticeBtn')!.textContent = state.lang === 'en'
    ? `Practice this lesson · ${mastered}/${count} mastered`
    : `本课练习 · 已掌握 ${mastered}/${count} 题`;
  (document.getElementById('railNextBtn') as HTMLButtonElement).disabled = atLastStep && globalIdx === ALL_LESSONS.length - 1;

  const railEl = document.getElementById('stepsRail')!;
  railEl.innerHTML = lesson.steps
    .map((st, idx) => {
      const isDone = idx < state.stepIndex;
      const isActive = idx === state.stepIndex;
      return `
        <button class="steps__item ${isDone ? 'is-done' : ''} ${isActive ? 'is-active' : ''}" type="button" data-select-step="${idx}">
          <span class="steps__dot">${isDone ? '✓' : idx + 1}</span>
          <span class="steps__label">${escapeHtml(st.shortLabel)}</span>
        </button>
      `;
    })
    .join('');

  const activeItem = railEl.querySelector<HTMLElement>('.steps__item.is-active');
  activeItem?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

  // Right inspector step card
  document.getElementById('stepEyebrow')!.textContent = t.stepEyebrow(state.stepIndex + 1, lesson.steps.length);
  document.getElementById('stepTag')!.textContent = step.tag;

  const contentEl = document.getElementById('stepContent')!;
  contentEl.classList.remove('is-back');
  void contentEl.offsetWidth;
  if (state.lastNavDir === 'back') contentEl.classList.add('is-back');

  document.getElementById('stepTitle')!.textContent = step.title;
  document.getElementById('stepParagraphs')!.innerHTML = step.paragraphs.map((p) => `<p>${p}</p>`).join('');

  const noteBox = document.getElementById('stepNoteBox')!;
  if (step.note) {
    noteBox.style.display = 'flex';
    document.getElementById('stepNoteLabel')!.textContent = step.note.label;
    document.getElementById('stepNoteText')!.innerHTML = step.note.text;
  } else {
    noteBox.style.display = 'none';
  }

  (document.getElementById('prevStepBtn') as HTMLButtonElement).disabled = state.stepIndex === 0;
  const nextBtn = document.getElementById('nextStepBtn') as HTMLButtonElement;
  const nextLabel = document.getElementById('nextStepLabel')!;

  if (!atLastStep) {
    nextBtn.disabled = false;
    nextLabel.textContent = `${t.nextPrefix}${lesson.steps[state.stepIndex + 1].shortLabel}`;
  } else if (globalIdx < ALL_LESSONS.length - 1) {
    nextBtn.disabled = false;
    nextLabel.textContent = `${t.nextLessonPrefix}${lessonTitle(ALL_LESSONS[globalIdx + 1], state.lang)}`;
  } else {
    nextBtn.disabled = true;
    nextLabel.textContent = t.courseComplete;
  }

  // Formula & breakdown
  document.getElementById('formulaCode')!.innerHTML = renderFormulaHtml(
    formula,
    step.activeLines
  );

  const breakdownRows = step.buildBreakdown(sample);
  document.getElementById('breakdownRows')!.innerHTML = breakdownRows
    .map(
      (row) => `
      <div class="mem-row ${row.highlight ? 'is-here' : ''} ${row.changed ? 'is-changed' : ''}">
        <div class="mem-row__left">
          <span class="mem-row__key">${escapeHtml(row.key)}</span>
          ${row.sub ? `<span class="mem-row__sub">${escapeHtml(row.sub)}</span>` : ''}
        </div>
        <span class="mem-row__val">${escapeHtml(row.value)}</span>
      </div>
    `
    )
    .join('');

  if (atLastStep && !state.completedSlugs.has(lesson.slug)) {
    state.completedSlugs.add(lesson.slug);
    writeLocal(STORAGE_PROGRESS, JSON.stringify([...state.completedSlugs]));
    renderSidebar();
  }
}

/* ==========================================================================
   Page Switching & Challenge Timer
   ========================================================================== */
let challengeTimerId: number | null = null;

function stopChallengeTimer(): void {
  if (challengeTimerId !== null) {
    window.clearInterval(challengeTimerId);
    challengeTimerId = null;
  }
}

function startChallengeTimer(): void {
  stopChallengeTimer();
  challengeTimerId = window.setInterval(() => {
    if (state.activePage !== 'challenge' || state.challenge.status !== 'running') return;
    if (state.challenge.timeLeft <= 1) {
      state.challenge.timeLeft = 0;
      state.challenge.status = 'finished';
      if (state.challenge.score > state.challenge.best) {
        state.challenge.best = state.challenge.score;
        writeLocal(STORAGE_BEST_SCORE, String(state.challenge.best));
      }
      stopChallengeTimer();
      renderChallengeView();
      return;
    }
    state.challenge.timeLeft -= 1;
    renderChallengeView();
  }, 1000);
}

function resetChallenge(): void {
  state.challenge = {
    status: 'running',
    timeLeft: CHALLENGE_DURATION_SEC,
    score: 0,
    total: 0,
    streak: 0,
    maxStreak: 0,
    best: loadBestScore(),
    question: createPracticeQuestion(state.lang),
    lastResult: null,
  };
  startChallengeTimer();
  renderChallengeView();
}

function renderTensesView(): void {
  const root = document.getElementById('tensesPageRoot')!;
  root.innerHTML = renderTenseMatrixPageHtml(state.tenses, state.lang, {
    speaker: ICONS.speaker,
    chevRight: ICONS.chevRight,
  });
}

function renderPracticeView(): void {
  const root = document.getElementById('subpageRoot')!;
  root.innerHTML = renderPracticePageHtml(state.practice, ICONS.speaker, state.lang, ICONS.spark);
}

function renderChartView(): void {
  const root = document.getElementById('subpageRoot')!;
  root.innerHTML = renderChartPageHtml(state.chart, state.lang);
}

function renderChallengeView(): void {
  const root = document.getElementById('subpageRoot')!;
  root.innerHTML = renderChallengePageHtml(state.challenge, ICONS.replay, state.lang);
}

function renderActiveView(): void {
  const appEl = document.getElementById('appRoot')!;
  const workspaceEl = document.getElementById('workspaceRoot')!;
  const tensesEl = document.getElementById('tensesPageRoot')!;
  const subpageEl = document.getElementById('subpageRoot')!;

  appEl.classList.toggle('is-tenses-active', state.activePage === 'tenses');
  appEl.classList.toggle('is-chart-active', state.activePage === 'chart');

  workspaceEl.classList.toggle('is-hidden', state.activePage !== 'learn');
  tensesEl.classList.toggle('is-hidden', state.activePage !== 'tenses');
  subpageEl.classList.toggle(
    'is-hidden',
    state.activePage !== 'practice' && state.activePage !== 'chart' && state.activePage !== 'challenge'
  );

  if (state.activePage !== 'learn') {
    stopStage?.();
    stopStage = undefined;
  }
  updateTopbarAndI18n();
  renderSidebar();

  if (state.activePage === 'learn') {
    stopChallengeTimer();
    renderLesson();
  } else if (state.activePage === 'tenses') {
    stopChallengeTimer();
    renderTensesView();
  } else if (state.activePage === 'practice') {
    stopChallengeTimer();
    renderPracticeView();
  } else if (state.activePage === 'chart') {
    stopChallengeTimer();
    renderChartView();
  } else {
    if (state.challenge.status === 'running' && challengeTimerId === null) {
      startChallengeTimer();
    }
    renderChallengeView();
  }

  syncHash();
  aiDrawer.syncContext();
}

/* ==========================================================================
   Navigation & Modal Helpers
   ========================================================================== */
function setMobileSidebar(open: boolean): void {
  state.sidebarOpen = open;
  document.getElementById('sidebar')!.classList.toggle('is-open', open);
  document.getElementById('drawerScrim')!.classList.toggle('is-open', open);
}

function switchPage(page: PageId): void {
  state.activePage = page;
  setMobileSidebar(false);
  renderActiveView();
}

function goToLesson(slug: string, stepIndex = 0): void {
  const { chapter, lesson } = findLesson(slug);
  state.activePage = 'learn';
  state.lessonSlug = lesson.slug;
  state.stepIndex = Math.max(0, Math.min(lesson.steps.length - 1, stepIndex));
  if (!lesson.sampleIds.includes(state.sampleId)) {
    state.sampleId = lesson.sampleIds[0];
  }
  state.openChapters.add(chapter.id);
  setMobileSidebar(false);
  renderActiveView();
}

function stepForward(): void {
  if (state.activePage !== 'learn') return;
  const { lesson } = findLesson(state.lessonSlug);
  state.lastNavDir = 'forward';
  if (state.stepIndex < lesson.steps.length - 1) {
    state.stepIndex += 1;
    renderLesson();
    syncHash();
    aiDrawer.syncContext();
    return;
  }
  const idx = ALL_LESSONS.findIndex((l) => l.slug === lesson.slug);
  if (idx >= 0 && idx < ALL_LESSONS.length - 1) {
    goToLesson(ALL_LESSONS[idx + 1].slug, 0);
  }
}

function stepBackward(): void {
  if (state.activePage !== 'learn') return;
  state.lastNavDir = 'back';
  if (state.stepIndex > 0) {
    state.stepIndex -= 1;
    renderLesson();
    syncHash();
    aiDrawer.syncContext();
  }
}

function openModal(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
}

function closeModal(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
}

function openFinder(): void {
  const input = document.getElementById('finderInput') as HTMLInputElement;
  input.value = '';
  document.getElementById('finderList')!.innerHTML = renderFinderResults('', state.lang);
  openModal('finderModal');
  window.setTimeout(() => input.focus(), 40);
}

function openPwaModal(): void {
  document.getElementById('pwaModalBody')!.innerHTML = renderPwaGuideHtml(state.lang);
  openModal('pwaModal');
}

function recordPracticeAttempt(userAnswer: string, isCorrect: boolean): void {
  const q = state.practice.question;
  recordResult(state.practice.progress, q.item.id, isCorrect);
  state.practice.answered = userAnswer;
  state.practice.isCorrect = isCorrect;
  state.practice.total += 1;
  if (isCorrect) {
    state.practice.correct += 1;
    state.practice.streak += 1;
    state.practice.bestStreak = Math.max(state.practice.bestStreak, state.practice.streak);
  } else {
    state.practice.streak = 0;
  }
  state.practice.history.unshift({
    prompt: q.item.prompt,
    targetLabel: q.targetLabel,
    answerText: q.answerText,
    isCorrect,
  });
  state.practice.history = state.practice.history.slice(0, 12);
  renderPracticeView();
  aiDrawer.syncContext();
}

function nextPracticeQuestion(mode: ReviewMode = state.practice.reviewMode, lessonSlug = state.practice.question.lessonSlug): void {
  const p = state.practice;
  const filters = {
    level: p.levelFilter,
    topic: p.topicFilter,
    mode,
    progress: p.progress,
    lessonSlug,
    excludeId: p.question.item.id,
  };
  if (mode !== 'all' && !questionPool(filters).length) filters.mode = 'all';
  p.reviewMode = filters.mode;
  p.question = createPracticeQuestion(state.lang, filters);
  p.answered = null;
  p.isCorrect = false;
  if (state.activePage !== 'practice') return switchPage('practice');
  renderPracticeView();
  aiDrawer.syncContext();
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  // Navigation & Topbar
  const navBtn = target.closest<HTMLElement>('[data-nav-page]');
  if (navBtn) {
    switchPage(navBtn.dataset.navPage as PageId);
    return;
  }

  if (target.closest('#mobileMenuBtn')) {
    setMobileSidebar(!state.sidebarOpen);
    return;
  }
  if (target.closest('#closeDrawerBtn') || target.closest('#drawerScrim')) {
    setMobileSidebar(false);
    return;
  }

  if (target.closest('#openFinderBtn')) {
    openFinder();
    return;
  }

  if (target.closest('#pwaInstallBtn')) {
    openPwaModal();
    return;
  }

  if (target.closest('#pwaNativeInstallBtn')) {
    void triggerNativeInstall().then((outcome) => {
      if (outcome === 'accepted') {
        closeModal('pwaModal');
      } else {
        openPwaModal();
      }
    });
    return;
  }

  if (target.closest('#langBtn')) {
    document.getElementById('langPopover')!.classList.toggle('is-open');
    return;
  } else if (!target.closest('.lang-wrap')) {
    document.getElementById('langPopover')?.classList.remove('is-open');
  }

  const langOpt = target.closest<HTMLElement>('[data-set-lang]');
  if (langOpt) {
    state.lang = langOpt.dataset.setLang === 'en' ? 'en' : 'zh';
    writeLocal(STORAGE_LANG, state.lang);
    document.getElementById('langPopover')!.classList.remove('is-open');
    state.practice.question = localizeQuestion(state.practice.question, state.lang);
    state.challenge.question = localizeQuestion(state.challenge.question, state.lang);
    renderActiveView();
    return;
  }

  if (target.closest('#themeBtn')) {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    writeLocal(STORAGE_THEME, state.theme);
    syncMetaThemeColor();
    updateTopbarAndI18n();
    return;
  }

  // AI triggers
  if (target.closest('#aiFabBtn')) {
    aiDrawer.open();
    return;
  }
  if (target.closest('#stepAskAiBtn')) {
    const { lesson } = findLesson(state.lessonSlug);
    const step = lesson.steps[state.stepIndex];
    const prompt =
      state.lang === 'en'
        ? `Please explain "${localizeLesson(lesson, state.lang).steps[state.stepIndex].title}" in this step with a clear example.`
        : `请结合当前示例，用通俗易懂的方式帮我再讲一遍「${step.title}」。`;
    aiDrawer.open({ prompt });
    return;
  }
  if (target.closest('#practiceAskAiBtn')) {
    const q = state.practice.question;
    const prompt =
      state.lang === 'en'
        ? `Why is "${q.answerText}" the right answer for "${q.item.prompt}"?`
        : `为什么这题「${q.item.prompt}」的正确答案是「${q.answerText}」？我填的是「${state.practice.answered ?? ''}」。`;
    aiDrawer.open({ prompt });
    return;
  }

  // Sidebar tree
  const chapBtn = target.closest<HTMLElement>('[data-toggle-chapter]');
  if (chapBtn) {
    const chId = chapBtn.dataset.toggleChapter!;
    if (state.openChapters.has(chId)) state.openChapters.delete(chId);
    else state.openChapters.add(chId);
    renderSidebar();
    return;
  }

  const lessonBtn = target.closest<HTMLElement>('[data-select-lesson]');
  if (lessonBtn) {
    goToLesson(lessonBtn.dataset.selectLesson!, 0);
    return;
  }

  const jumpBtn = target.closest<HTMLElement>('[data-jump-slug]');
  if (jumpBtn) {
    closeModal('finderModal');
    goToLesson(jumpBtn.dataset.jumpSlug!, 0);
    return;
  }

  // Stage & Steps
  const sampleBtn = target.closest<HTMLElement>('[data-select-sample]');
  if (sampleBtn) {
    state.sampleId = sampleBtn.dataset.selectSample!;
    renderLesson();
    aiDrawer.syncContext();
    return;
  }

  if (target.closest('#speakBtn')) {
    const sample = getSample(state.sampleId);
    speakEnglish(sample.audioText, target.closest('#speakBtn'));
    return;
  }

  const speakAny = target.closest<HTMLElement>('[data-speak-text]');
  if (speakAny) {
    speakEnglish(speakAny.dataset.speakText || '', speakAny);
    return;
  }

  const stepBtn = target.closest<HTMLElement>('[data-select-step]');
  if (stepBtn) {
    const idx = Number.parseInt(stepBtn.dataset.selectStep || '0', 10);
    state.lastNavDir = idx < state.stepIndex ? 'back' : 'forward';
    state.stepIndex = idx;
    renderLesson();
    syncHash();
    aiDrawer.syncContext();
    return;
  }

  if (target.closest('#prevStepBtn') || target.closest('#railPrevBtn')) {
    stepBackward();
    return;
  }
  if (target.closest('#nextStepBtn') || target.closest('#railNextBtn')) {
    stepForward();
    return;
  }

  // Modal close
  const closeModalBtn = target.closest<HTMLElement>('[data-close-modal]');
  if (closeModalBtn) {
    closeModal(closeModalBtn.dataset.closeModal!);
    return;
  }
  if (target.classList.contains('modal-backdrop')) {
    closeModal(target.id);
    return;
  }

  // Tenses 4x4 Matrix
  const tenseFilterBtn = target.closest<HTMLElement>('[data-tense-filter]');
  if (tenseFilterBtn) {
    state.tenses.filter = tenseFilterBtn.dataset.tenseFilter as TenseFilterLevel;
    renderTensesView();
    return;
  }
  const tenseCellBtn = target.closest<HTMLElement>('[data-tense-time]');
  if (tenseCellBtn) {
    state.tenses.selectedTime = tenseCellBtn.dataset.tenseTime as TenseMatrixViewState['selectedTime'];
    state.tenses.selectedAspect = tenseCellBtn.dataset.tenseAspect as TenseMatrixViewState['selectedAspect'];
    renderTensesView();
    aiDrawer.syncContext();
    return;
  }

  // Practice Page
  if (target.closest('#lessonPracticeBtn')) {
    state.practice.levelFilter = 'all';
    state.practice.topicFilter = 'all';
    nextPracticeQuestion('lesson', state.lessonSlug);
    return;
  }
  const review = target.closest<HTMLElement>('[data-review]');
  if (review) {
    nextPracticeQuestion(review.dataset.review as ReviewMode);
    return;
  }
  const practiceModeBtn = target.closest<HTMLElement>('[data-practice-mode]');
  if (practiceModeBtn) {
    state.practice.mode = practiceModeBtn.dataset.practiceMode as PracticeMode;
    renderPracticeView();
    return;
  }
  const practiceLvlBtn = target.closest<HTMLElement>('[data-practice-level]');
  if (practiceLvlBtn) {
    state.practice.levelFilter = practiceLvlBtn.dataset.practiceLevel as GrammarLevel | 'all';
    const p = state.practice;
    if (!questionPool({ level: p.levelFilter, topic: p.topicFilter }).length) p.topicFilter = 'all';
    nextPracticeQuestion('all');
    return;
  }
  const practiceOpt = target.closest<HTMLElement>('[data-practice-opt]');
  if (practiceOpt && state.practice.answered === null) {
    const chosen = practiceOpt.dataset.practiceOpt!;
    recordPracticeAttempt(chosen, chosen === state.practice.question.answerText);
    return;
  }
  if (target.closest('#practiceNextBtn')) {
    nextPracticeQuestion();
    return;
  }

  // Chart Page
  const chartTabBtn = target.closest<HTMLElement>('[data-chart-tab]');
  if (chartTabBtn) {
    state.chart.tab = chartTabBtn.dataset.chartTab as ChartTab;
    renderChartView();
    return;
  }
  const chartLvlBtn = target.closest<HTMLElement>('[data-chart-level]');
  if (chartLvlBtn) {
    state.chart.level = chartLvlBtn.dataset.chartLevel as ChartLevelFilter;
    renderChartView();
    return;
  }

  // Challenge Page
  if (target.closest('#challengeRestartBtn') || target.closest('#challengeAgainBtn')) {
    resetChallenge();
    return;
  }
  const challengeOpt = target.closest<HTMLElement>('[data-challenge-opt]');
  if (challengeOpt && state.challenge.status === 'running') {
    const chosen = challengeOpt.dataset.challengeOpt!;
    const q = state.challenge.question;
    const isCorrect = chosen === q.answerText;
    state.challenge.total += 1;
    if (isCorrect) {
      state.challenge.score += 1;
      state.challenge.streak += 1;
      state.challenge.maxStreak = Math.max(state.challenge.maxStreak, state.challenge.streak);
    } else {
      state.challenge.streak = 0;
    }
    state.challenge.lastResult = {
      prompt: q.item.prompt,
      answerText: q.answerText,
      isCorrect,
    };
    state.challenge.question = createPracticeQuestion(state.lang, { excludeId: q.item.id });
    renderChallengeView();
  }
});

document.addEventListener('change', (e) => {
  const target = e.target as HTMLElement;
  if (target.id === 'practiceTopicSelect') {
    state.practice.topicFilter = (target as HTMLSelectElement).value as GrammarTopic | 'all';
    nextPracticeQuestion('all');
  }
});

document.addEventListener('input', (e) => {
  const target = e.target as HTMLElement;
  if (target.id === 'finderInput') {
    const query = (target as HTMLInputElement).value;
    document.getElementById('finderList')!.innerHTML = renderFinderResults(query, state.lang);
    return;
  }
  if (target.id === 'chartSearchInput') {
    state.chart.query = (target as HTMLInputElement).value;
    const wrap = document.getElementById('chartScrollWrap');
    if (wrap) wrap.innerHTML = renderChartContentHtml(state.chart, state.lang);
  }
});

document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  if (form.id === 'practiceInputForm' && state.practice.answered === null) {
    e.preventDefault();
    const input = document.getElementById('practiceAnswerInput') as HTMLInputElement | null;
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;
    recordPracticeAttempt(val, isPracticeInputCorrect(val, state.practice.question));
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openFinder();
    return;
  }

  const finderOpen = document.getElementById('finderModal')?.classList.contains('is-open');
  if (finderOpen) {
    const list = document.getElementById('finderList')!;
    const items = Array.from(list.querySelectorAll<HTMLElement>('.finder-item'));
    const curIdx = items.findIndex((el) => el.classList.contains('is-selected'));
    if (e.key === 'Escape') {
      closeModal('finderModal');
    } else if (e.key === 'ArrowDown' && items.length > 0) {
      e.preventDefault();
      items[curIdx]?.classList.remove('is-selected');
      const next = items[(curIdx + 1) % items.length];
      next.classList.add('is-selected');
      next.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp' && items.length > 0) {
      e.preventDefault();
      items[curIdx]?.classList.remove('is-selected');
      const prev = items[(curIdx - 1 + items.length) % items.length];
      prev.classList.add('is-selected');
      prev.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && items.length > 0) {
      e.preventDefault();
      const sel = items[curIdx >= 0 ? curIdx : 0];
      const slug = sel?.dataset.jumpSlug;
      if (slug) {
        closeModal('finderModal');
        goToLesson(slug, 0);
      }
    }
    return;
  }

  if (e.key === 'Escape') {
    closeModal('pwaModal');
    if (aiDrawer.isOpen()) aiDrawer.close();
    if (state.sidebarOpen) setMobileSidebar(false);
    return;
  }

  const activeTag = (document.activeElement?.tagName || '').toLowerCase();
  if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

  if (state.activePage === 'learn') {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepForward();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBackward();
    }
  }
});

window.addEventListener('hashchange', () => {
  const next = parseHash();
  state.activePage = next.page;
  if (next.page === 'learn') {
    const { chapter, lesson } = findLesson(next.slug);
    state.lessonSlug = lesson.slug;
    state.stepIndex = next.stepIndex;
    state.sampleId = lesson.sampleIds[0];
    state.openChapters.add(chapter.id);
  }
  renderActiveView();
});

initPwaInstall({
  onStateChange: () => updateTopbarAndI18n(),
  onInstalled: () => showToast(UI_STRINGS[state.lang].pwaInstalledToast),
});

renderActiveView();
