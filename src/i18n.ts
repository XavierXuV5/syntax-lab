import type { GrammarLevel, GrammarTopic, Lang } from './types';

export interface UiStrings {
  brandSub: string;
  navLearn: string;
  navTenses: string;
  navPractice: string;
  navChart: string;
  navChallenge: string;
  searchPlaceholder: string;
  sidebarTitle: string;
  lessonsCount: (n: number) => string;
  progressLabel: string;
  lessonCounter: (cur: number, total: number) => string;
  levelLabel: Record<GrammarLevel, string>;
  stepsTitle: string;
  kbdHint: string;
  stepCounter: (cur: number, total: number) => string;
  stepEyebrow: (cur: number, total: number) => string;
  prevBtn: string;
  nextPrefix: string;
  nextLessonPrefix: string;
  courseComplete: string;
  formulaTitle: string;
  breakdownTitle: string;
  speakBtn: string;
  replayBtn: string;
  toastSpeechUnsupported: string;
  finderPlaceholder: string;
  finderEmpty: string;
  finderSteps: (n: number) => string;
  finderKbdHint: string;
  tenseTitle: string;
  tenseSub: string;
  tenseCornerX: string;
  tenseCornerY: string;
  tenseFormulaLabel: string;
  tenseMarkersLabel: string;
  tenseUsageLabel: string;
  tenseExampleTitle: string;
  tenseSpeakExample: string;
  tenseJumpLesson: (title: string) => string;
  practiceTitle: string;
  practiceSub: string;
  practiceModeChoice: string;
  practiceModeInput: string;
  practiceLevelAll: string;
  practiceTopicAll: string;
  practiceTopicLabel: Record<GrammarTopic, string>;
  practiceCheck: string;
  practiceNext: string;
  practicePlaceholder: string;
  practiceScore: (ok: number, total: number) => string;
  practicePromptChoice: string;
  practicePromptInput: string;
  practiceTargetPrefix: string;
  practiceCorrect: string;
  practiceWrong: (ans: string) => string;
  practiceReviewBtn: string;
  practiceSpeakAnswer: string;
  practiceStatsTitle: string;
  practiceAccuracy: string;
  practiceStreakLabel: string;
  practiceBestStreakLabel: string;
  practiceHistoryTitle: string;
  practiceHistoryEmpty: string;
  chartTitle: string;
  chartHint: string;
  chartTabIrregular: string;
  chartTabTenses: string;
  chartTabPatterns: string;
  chartSearchPlaceholder: string;
  chartFilterAll: (n: number) => string;
  chartEmpty: string;
  chartColVerb: string;
  chartColPast: string;
  chartColParticiple: string;
  chartColPattern: string;
  chartColMeaning: string;
  chartColTense: string;
  chartColFormula: string;
  chartColMarkers: string;
  chartColExample: string;
  chartJumpTitle: string;
  challengeTitle: string;
  challengeDesc: string;
  challengeStart: string;
  challengeRestart: string;
  challengeTimeLeft: (sec: number) => string;
  challengeStreak: (n: number) => string;
  challengeBest: (n: number) => string;
  challengeOver: string;
  challengeFinalScore: (ok: number, total: number) => string;
  pwaInstallBtn: string;
  pwaModalTitle: string;
  pwaBenefitDesc: string;
  pwaAlreadyInstalledTitle: string;
  pwaAlreadyInstalledDesc: string;
  pwaInstalledToast: string;
  pwaNativeReadyDesc: string;
  pwaInstallNowBtn: string;
  pwaPlatformIos: string;
  pwaPlatformAndroid: string;
  pwaPlatformDesktop: string;
  pwaInAppWarn: string;
  pwaInAppStep1: string;
  pwaInAppStep2: string;
  pwaInAppStep3: string;
  pwaIosStep1Prefix: string;
  pwaIosStep1Suffix: string;
  pwaShareLabel: string;
  pwaIosStep2Prefix: string;
  pwaAddHomeLabel: string;
  pwaIosStep3: string;
  pwaAndroidStep1Prefix: string;
  pwaAndroidStep2: string;
  pwaAndroidStep3: string;
  pwaDesktopStep1: string;
  pwaDesktopStep2: string;
  aiTriggerLabel: string;
  aiStepAskBtn: string;
  aiPracticeExplainBtn: string;
  aiDrawerTitle: string;
  aiClearChat: string;
  aiStopBtn: string;
  aiSendBtn: string;
  aiInputPlaceholder: string;
  aiWelcomeHint: string;
  aiNotConfiguredTitle: string;
  aiNotConfiguredDesc: string;
  aiAccessCodeLabel: string;
  aiAccessCodePlaceholder: string;
  aiAccessCodeSave: string;
  aiAccessCodeInvalid: string;
  aiRateLimited: string;
  aiErrorGeneric: string;
  aiContextBadge: (chapterNum: string, lessonTitle: string, sampleTitle: string) => string;
}

export const UI_STRINGS: Record<Lang, UiStrings> = {
  zh: {
    brandSub: 'Lab',
    navLearn: '学习',
    navTenses: '时态矩阵',
    navPractice: '练习',
    navChart: '速查表',
    navChallenge: '挑战',
    searchPlaceholder: '搜索语法点、时态、从句或例句...',
    sidebarTitle: '课程目录',
    lessonsCount: (n) => `${n} 课`,
    progressLabel: '已读课程',
    lessonCounter: (cur, total) => `第 ${cur}/${total} 课`,
    levelLabel: {
      beginner: '初级',
      intermediate: '中级',
      advanced: '高级',
    },
    stepsTitle: '本课步骤',
    kbdHint: '切换步骤',
    stepCounter: (cur, total) => `步骤 ${cur}/${total}`,
    stepEyebrow: (cur, total) => `步骤 ${cur} / ${total}`,
    prevBtn: '上一步',
    nextPrefix: '下一步：',
    nextLessonPrefix: '下一课：',
    courseComplete: '已完成全部课程',
    formulaTitle: '语法推导公式',
    breakdownTitle: '实时结构拆解',
    speakBtn: '朗读例句',
    replayBtn: '重播动画',
    toastSpeechUnsupported: '当前浏览器不支持语音合成朗读。',
    finderPlaceholder: '搜索语法规则、时态或关键词（如：被动、完成时、定语从句、虚拟、倒装）...',
    finderEmpty: '没有找到匹配的语法课程或例句。',
    finderSteps: (n) => `${n} 步`,
    finderKbdHint: '↑↓ 选择 · Enter 跳转 · Esc 关闭',
    tenseTitle: '英语时间与体 · 16 格对照',
    tenseSub: '四种时间视角 × 四组常用形式。时间词是线索，具体用法取决于语境。',
    tenseCornerX: '体 Aspect →',
    tenseCornerY: '↓ 时间 Time',
    tenseFormulaLabel: '核心结构公式',
    tenseMarkersLabel: '常见时间标志词',
    tenseUsageLabel: '核心语义场景',
    tenseExampleTitle: '典型例句与时间轴示意',
    tenseSpeakExample: '朗读例句',
    tenseJumpLesson: (title) => `前往「${title}」可视化课`,
    practiceTitle: '分级语法专项练习',
    practiceSub: '支持按初/中/高难度与语法专题出题，四选一或改写填空，即时发音与 AI 错题解析',
    practiceModeChoice: '四选一',
    practiceModeInput: '拼写填空',
    practiceLevelAll: '全部等级',
    practiceTopicAll: '全部专题',
    practiceTopicLabel: {
      writing: '阅读与写作',
      foundation: '词法与基础句式',
      tense: '时态系统',
      voice: '被动与情态',
      clause: '三大从句',
      nonfinite: '非谓语动词',
      subjunctive: '虚拟与倒装',
    },
    practiceCheck: '检查答案',
    practiceNext: '下一题',
    practicePlaceholder: '输入完整答案（支持缩写等价如 don\'t / do not）',
    practiceScore: (ok, total) => `已答对 ${ok} / ${total} 题`,
    practicePromptChoice: '选择最恰当的语法填空 / 改写形式',
    practicePromptInput: '输入正确的单词或语法形式',
    practiceTargetPrefix: '考察语法：',
    practiceCorrect: '回答正确！',
    practiceWrong: (ans) => `正确答案是：${ans}`,
    practiceReviewBtn: '回看对应课程',
    practiceSpeakAnswer: '朗读完整句',
    practiceStatsTitle: '练习统计',
    practiceAccuracy: '正确率',
    practiceStreakLabel: '当前连对',
    practiceBestStreakLabel: '最高连对',
    practiceHistoryTitle: '最近作答记录',
    practiceHistoryEmpty: '作答后将在这里显示最近题目与正误记录。',
    chartTitle: '英语语法速查总表',
    chartHint: '支持切换不规则动词、16 时态标志词、句型与连词矩阵；点击英文词句可即时发音。',
    chartTabIrregular: '不规则动词三态',
    chartTabTenses: '16 时态总表',
    chartTabPatterns: '句型与连词矩阵',
    chartSearchPlaceholder: '搜索动词、时态或句型关键词...',
    chartFilterAll: (n) => `全部 (${n})`,
    chartEmpty: '没有匹配的速查条目。',
    chartColVerb: '原形 (V1)',
    chartColPast: '过去式 (V2)',
    chartColParticiple: '过去分词 (V3)',
    chartColPattern: '变化规律',
    chartColMeaning: '中文释义',
    chartColTense: '时态名称',
    chartColFormula: '结构公式',
    chartColMarkers: '高频标志词',
    chartColExample: '例句（点击发音）',
    chartJumpTitle: '查看动画课',
    challengeTitle: '60 秒语法限时挑战',
    challengeDesc: '在 60 秒内完成尽可能多的语法辨析题，连续答对触发连击并刷新最高纪录！',
    challengeStart: '开始挑战',
    challengeRestart: '再来一局',
    challengeTimeLeft: (sec) => `剩余 ${sec}s`,
    challengeStreak: (n) => `连击 ×${n}`,
    challengeBest: (n) => `最高分 ${n}`,
    challengeOver: '时间到！挑战结束',
    challengeFinalScore: (ok, total) => `共作答 ${total} 题，答对 ${ok} 题`,
    pwaInstallBtn: '安装应用',
    pwaModalTitle: '添加到桌面（PWA）',
    pwaBenefitDesc: '全屏沉浸学语法、桌面图标直达，静态课程支持离线访问。',
    pwaAlreadyInstalledTitle: '已安装为桌面应用',
    pwaAlreadyInstalledDesc: '你当前正在独立应用窗口中运行 Syntax Lab。',
    pwaInstalledToast: 'Syntax Lab 已成功添加到桌面！',
    pwaNativeReadyDesc: '当前浏览器支持一键安装，点击下方按钮即可将 Syntax Lab 添加到桌面或应用启动器。',
    pwaInstallNowBtn: '立即添加到桌面',
    pwaPlatformIos: 'iOS / iPadOS Safari 安装指引',
    pwaPlatformAndroid: 'Android 浏览器安装指引',
    pwaPlatformDesktop: '桌面浏览器安装指引',
    pwaInAppWarn: '检测到你正在内置浏览器中访问，微信/QQ 等内置窗口无法直接添加到桌面。',
    pwaInAppStep1: '点击右上角「⋯」更多菜单',
    pwaInAppStep2: '选择「在 Safari 中打开」或「在默认浏览器中打开」',
    pwaInAppStep3: '在新打开的浏览器中再次点击顶部安装图标即可',
    pwaIosStep1Prefix: '点击 Safari 工具栏中的',
    pwaIosStep1Suffix: '图标（iPhone 在底部，iPad 在顶部）',
    pwaShareLabel: '分享',
    pwaIosStep2Prefix: '向上滑动菜单并选择',
    pwaAddHomeLabel: '添加到主屏幕',
    pwaIosStep3: '点击右上角「添加」，即可从主屏幕全屏打开',
    pwaAndroidStep1Prefix: '点击浏览器右上角菜单图标',
    pwaAndroidStep2: '选择「安装应用」或「添加到主屏幕」',
    pwaAndroidStep3: '确认安装后，桌面将自动生成应用图标',
    pwaDesktopStep1: '点击浏览器地址栏右侧的「安装」图标（或右上角菜单 → 安装 Syntax Lab）',
    pwaDesktopStep2: '在弹窗中点击「安装」，即可作为独立窗口使用',
    aiTriggerLabel: 'AI 助教',
    aiStepAskBtn: '问问 AI',
    aiPracticeExplainBtn: '问问 AI 为什么',
    aiDrawerTitle: 'Syntax AI 导师',
    aiClearChat: '清空',
    aiStopBtn: '停止',
    aiSendBtn: '发送',
    aiInputPlaceholder: '输入你对语序、时态、从句或错题的疑问...',
    aiWelcomeHint: '已自动注入当前语法等级、章节重点与例句拆解上下文，直接点击快捷问题或输入疑问即可。',
    aiNotConfiguredTitle: '服务端尚未接入 AI 模型',
    aiNotConfiguredDesc: '请在部署环境变量中配置 AI_PROVIDER_BASE_URL 与 AI_PROVIDER_API_KEY（兼容 OpenAI / CPA 接口），密钥仅保留在服务端。',
    aiAccessCodeLabel: '访问口令',
    aiAccessCodePlaceholder: '请输入站长设置的 AI 访问口令',
    aiAccessCodeSave: '确认',
    aiAccessCodeInvalid: '访问口令无效，请重新输入。',
    aiRateLimited: '提问次数已达上限，请稍后再试。',
    aiErrorGeneric: 'AI 服务暂时不可用，请稍后重试。',
    aiContextBadge: (chapterNum, lessonTitle, sampleTitle) => `${chapterNum} · ${lessonTitle} · ${sampleTitle}`,
  },
  en: {
    brandSub: 'Lab',
    navLearn: 'Learn',
    navTenses: 'Tenses 4×4',
    navPractice: 'Practice',
    navChart: 'Reference',
    navChallenge: 'Challenge',
    searchPlaceholder: 'Search lessons, tenses, clauses...',
    sidebarTitle: 'Curriculum',
    lessonsCount: (n) => `${n} lessons`,
    progressLabel: 'Lessons read',
    lessonCounter: (cur, total) => `Lesson ${cur}/${total}`,
    levelLabel: {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
    },
    stepsTitle: 'Lesson Steps',
    kbdHint: 'Step nav',
    stepCounter: (cur, total) => `Step ${cur}/${total}`,
    stepEyebrow: (cur, total) => `Step ${cur} / ${total}`,
    prevBtn: 'Back',
    nextPrefix: 'Next: ',
    nextLessonPrefix: 'Next lesson: ',
    courseComplete: 'All lessons completed',
    formulaTitle: 'Grammar Formula',
    breakdownTitle: 'Live Breakdown',
    speakBtn: 'Speak',
    replayBtn: 'Replay',
    toastSpeechUnsupported: 'Web Speech synthesis is not supported in this browser.',
    finderPlaceholder: 'Search grammar rules, tenses, or examples (e.g. passive, subjunctive)...',
    finderEmpty: 'No matching lessons or examples found.',
    finderSteps: (n) => `${n} steps`,
    finderKbdHint: '↑↓ Select · Enter Open · Esc Close',
    tenseTitle: 'Time and aspect (4×4)',
    tenseSub: 'Four time perspectives and four patterns. Time expressions are clues, not rules.',
    tenseCornerX: 'Aspect →',
    tenseCornerY: '↓ Time',
    tenseFormulaLabel: 'Core Structure',
    tenseMarkersLabel: 'Time Markers',
    tenseUsageLabel: 'Core Usage',
    tenseExampleTitle: 'Example & Mini Timeline',
    tenseSpeakExample: 'Listen',
    tenseJumpLesson: (title) => `Open "${title}" Lesson`,
    practiceTitle: 'Leveled Grammar Practice',
    practiceSub: 'Filter by level & topic. Switch between multiple-choice and typed fill-in with instant feedback.',
    practiceModeChoice: 'Multiple Choice',
    practiceModeInput: 'Type Answer',
    practiceLevelAll: 'All Levels',
    practiceTopicAll: 'All Topics',
    practiceTopicLabel: {
      writing: 'Reading and writing',
      foundation: 'Foundations & Word Order',
      tense: 'Tense System',
      voice: 'Passive & Modals',
      clause: 'Clauses',
      nonfinite: 'Non-finite Verbs',
      subjunctive: 'Subjunctive & Inversion',
    },
    practiceCheck: 'Check',
    practiceNext: 'Next Question',
    practicePlaceholder: "Type your answer (contractions like don't / do not accepted)",
    practiceScore: (ok, total) => `Score ${ok} / ${total}`,
    practicePromptChoice: 'Choose the grammatically accurate option',
    practicePromptInput: 'Type the missing or transformed phrase',
    practiceTargetPrefix: 'Focus: ',
    practiceCorrect: 'Correct!',
    practiceWrong: (ans) => `Correct answer: ${ans}`,
    practiceReviewBtn: 'Review Lesson',
    practiceSpeakAnswer: 'Speak Full Sentence',
    practiceStatsTitle: 'Session Stats',
    practiceAccuracy: 'Accuracy',
    practiceStreakLabel: 'Streak',
    practiceBestStreakLabel: 'Best Streak',
    practiceHistoryTitle: 'Recent Attempts',
    practiceHistoryEmpty: 'Your recent answers will appear here.',
    chartTitle: 'English Grammar Quick Reference',
    chartHint: 'Switch between irregular verbs, 16 tenses, and core sentence patterns. Click English items to hear pronunciation.',
    chartTabIrregular: 'Irregular Verbs',
    chartTabTenses: '16 Tenses & Markers',
    chartTabPatterns: 'Patterns & Connectors',
    chartSearchPlaceholder: 'Filter verbs, tenses, or patterns...',
    chartFilterAll: (n) => `All (${n})`,
    chartEmpty: 'No matching reference entries.',
    chartColVerb: 'Base (V1)',
    chartColPast: 'Past (V2)',
    chartColParticiple: 'Past Participle (V3)',
    chartColPattern: 'Pattern',
    chartColMeaning: 'Meaning',
    chartColTense: 'Tense',
    chartColFormula: 'Formula',
    chartColMarkers: 'Signal Words',
    chartColExample: 'Example (Click to speak)',
    chartJumpTitle: 'Open Lesson',
    challengeTitle: '60s Grammar Sprint',
    challengeDesc: 'Answer as many grammar questions as possible in 60 seconds. Chain streaks to set a new personal best!',
    challengeStart: 'Start Sprint',
    challengeRestart: 'Play Again',
    challengeTimeLeft: (sec) => `${sec}s left`,
    challengeStreak: (n) => `Streak ×${n}`,
    challengeBest: (n) => `Best ${n}`,
    challengeOver: "Time's Up!",
    challengeFinalScore: (ok, total) => `Answered ${total}, correct ${ok}`,
    pwaInstallBtn: 'Install App',
    pwaModalTitle: 'Install Syntax Lab (PWA)',
    pwaBenefitDesc: 'Distraction-free fullscreen study, home screen launch, and offline access to static lessons.',
    pwaAlreadyInstalledTitle: 'Already Installed',
    pwaAlreadyInstalledDesc: 'Syntax Lab is currently running in standalone app mode.',
    pwaInstalledToast: 'Syntax Lab has been added to your home screen!',
    pwaNativeReadyDesc: 'Your browser supports one-click installation. Click below to add Syntax Lab.',
    pwaInstallNowBtn: 'Install Now',
    pwaPlatformIos: 'iOS / iPadOS Safari Guide',
    pwaPlatformAndroid: 'Android Browser Guide',
    pwaPlatformDesktop: 'Desktop Browser Guide',
    pwaInAppWarn: 'In-app browsers (WeChat/QQ) cannot install PWAs directly.',
    pwaInAppStep1: 'Tap the top-right "⋯" menu',
    pwaInAppStep2: 'Choose "Open in Safari" or "Open in Browser"',
    pwaInAppStep3: 'Tap the Install button again in the system browser',
    pwaIosStep1Prefix: 'Tap the',
    pwaIosStep1Suffix: 'button in Safari toolbar',
    pwaShareLabel: 'Share',
    pwaIosStep2Prefix: 'Scroll down and select',
    pwaAddHomeLabel: 'Add to Home Screen',
    pwaIosStep3: 'Tap "Add" in the top-right corner',
    pwaAndroidStep1Prefix: 'Tap the browser menu icon',
    pwaAndroidStep2: 'Choose "Install app" or "Add to Home screen"',
    pwaAndroidStep3: 'Confirm installation to add the launcher icon',
    pwaDesktopStep1: 'Click the Install icon in the address bar (or browser menu → Install Syntax Lab)',
    pwaDesktopStep2: 'Click "Install" in the prompt to run in a standalone window',
    aiTriggerLabel: 'AI Tutor',
    aiStepAskBtn: 'Ask AI',
    aiPracticeExplainBtn: 'Ask AI Why',
    aiDrawerTitle: 'Syntax AI Tutor',
    aiClearChat: 'Clear',
    aiStopBtn: 'Stop',
    aiSendBtn: 'Send',
    aiInputPlaceholder: 'Ask about word order, tenses, clauses, or mistakes...',
    aiWelcomeHint: 'Current grammar level, lesson step, and sentence breakdown are loaded. Pick a quick prompt or ask your question.',
    aiNotConfiguredTitle: 'AI Service Not Configured',
    aiNotConfiguredDesc: 'Set AI_PROVIDER_BASE_URL and AI_PROVIDER_API_KEY in server environment variables (OpenAI/CPA compatible).',
    aiAccessCodeLabel: 'Access Code',
    aiAccessCodePlaceholder: 'Enter the site access code',
    aiAccessCodeSave: 'Unlock',
    aiAccessCodeInvalid: 'Invalid access code. Please try again.',
    aiRateLimited: 'Too many requests. Please try again in a minute.',
    aiErrorGeneric: 'AI service is temporarily unavailable. Please try again later.',
    aiContextBadge: (chapterNum, lessonTitle, sampleTitle) => `${chapterNum} · ${lessonTitle} · ${sampleTitle}`,
  },
};
