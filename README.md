# Syntax Lab · 英语语法可视化实验室

一个采用**纯原生 TypeScript + 等距 SVG + CSS** 打造的英语语法交互可视化学习平台。无需 React / Vue 等前端框架，通过等距词块语序动画、时态时间轴、句法树拆解与分步推导公式，覆盖**初级（Beginner）/ 中级（Intermediate）/ 高级（Advanced）**完整英语语法体系。

## 核心特性

- **5 模式零依赖 SVG 可视化舞台（`src/engine/stageRenderer.ts`）**：
  - `strip`：3D 等距词块滑轨，通过稳定 `slot.id` 实现主宾换位、助动词移位、否定插槽与弧线箭头提示。
  - `timeline`：Past / Now / Future 基准时间轴，绘制动作点、持续波浪区间、完成时桥梁弧线与截止锚点。
  - `classify`：2~4 卡等距对比台（如五大句型对比、非谓语三态对比、倒装例外对比）。
  - `matrix`：2×2 规则矩阵（如 `a/an/the/∅` 判定、If 条件句四级对照、情态动词推测概率谱）。
  - `tree`：句法主干积木与虚线抬升的嵌套从句 / 非谓语短语树状拆解。
- **5 大核心交互视图**：
  - **交互课程（`#/<slug>/<step>`）**：左栏按初级/中级/高级分组手风琴目录（9 章 27 课）+ `localStorage` 进度条；中栏动态舞台与例句切换；右栏步骤讲解、同步高亮语法公式与结构拆解，支持 Web Speech API（`en-US`）即时朗读与 `←` / `→` 键盘翻步。
  - **16 时态纵横矩阵（`#/tenses`）**：4 时间（Present / Past / Future / Past Future）× 4 体（Simple / Continuous / Perfect / Perfect Continuous）十字准星联动，展示公式、标志词、迷你时间轴与课程跳转。
  - **分级专项练习（`#/practice`）**：支持按难度（全部/初级/中级/高级）与专题筛选，提供四选一与拼写填空双模式（支持 `don't` / `do not` 等缩写等价与大小写/标点容错）、错题解析及「问问 AI 为什么」。
  - **语法速查总表（`#/chart`）**：支持切换**不规则动词三态表**、**16 时态总表**与**句型与连词矩阵**，支持搜索与分级过滤，点击英文即可发音。
  - **60 秒限时挑战（`#/challenge`）**：倒计时进度条（最后 10 秒高亮）、连击计数与最高分本地持久化。
- **上下文感知 AI 语法导师 + 多端部署**：
  - 右侧可拖拽宽度的 AI 助教抽屉（移动端自动切换为底部抽屉），自动注入当前级别、章节误区提醒、步骤公式与错题上下文。
  - 完整 BFF 架构：开发期通过 Vite 中间件提供 `/api/ai/config` 与 `/api/ai/chat`，生产支持 Vercel Edge Functions（`api/ai/`）与自托管 Node 服务（`server/standalone.ts`），API Key 仅保存在服务端环境变量。
- **双语界面与 PWA 支持**：支持 `zh`（简体中文讲解）/ `en`（全英文界面）切换、浅色/深色主题切换、`Ctrl/Cmd+K` 全局检索，以及完整的 `manifest.webmanifest` / `sw.js` 离线安装支持。

## 目录结构

```text
syntaxLab/
├── index.html                      # 入口 HTML 与 PWA meta
├── package.json                    # dev / build / test / typecheck:server / build:selfhost
├── tsconfig.json                   # 前端 TypeScript 配置
├── tsconfig.server.json            # 服务端与 API 路由 TypeScript 配置
├── vite.config.ts                  # 本地 AI BFF 开发中间件
├── vercel.json                     # Vercel 路由与缓存头配置
├── .env.example                    # 服务端 AI 环境变量模板
├── public/
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   ├── sw.js
│   └── icons/                      # PWA 桌面与应用图标
├── api/ai/                         # Vercel Edge API 路由 (/api/ai/config, /api/ai/chat)
├── server/
│   ├── standalone.ts               # 自托管静态资源 + AI BFF Node 服务
│   └── ai/                         # 上游 OpenAI/CPA 客户端、鉴权降级与语法 Prompt 组装
├── src/
│   ├── main.ts                     # 全局状态、Hash 路由、三栏工作区与事件总线
│   ├── types.ts                    # 核心课程、舞台与语法样本类型定义
│   ├── i18n.ts                     # zh / en 双语 UI 文案
│   ├── shared/aiTypes.ts           # 前后端共享 AI 请求与配置类型
│   ├── utils/html.ts               # escapeHtml 安全转义工具
│   ├── pwa/installGuide.ts         # PWA 安装状态检测与引导弹窗
│   ├── data/
│   │   ├── grammarSamples.ts       # 分级核心示例库
│   │   ├── tenses.ts               # 16 时态 4×4 纵横矩阵数据
│   │   ├── irregularVerbs.ts       # 高频不规则动词三态表与句型矩阵
│   │   ├── practiceBank.ts         # 分级练习题库
│   │   ├── curriculum.ts           # 9 章 27 课交互步骤、公式与拆解逻辑
│   │   └── aiQuickPrompts.ts       # 分章节与分页面快捷提问
│   ├── engine/
│   │   └── stageRenderer.ts        # 5 模式原生 SVG 可视化舞台引擎
│   ├── components/
│   │   ├── tenseMatrixPage.ts      # 16 时态纵横交互矩阵页
│   │   ├── practicePage.ts         # 分级专项练习页
│   │   ├── chartPage.ts            # 多标签语法速查总表页
│   │   ├── challengePage.ts        # 60 秒限时挑战页
│   │   ├── modals.ts               # Cmd+K 全局检索与题目生成/判题
│   │   └── aiDrawer.ts             # 可拖拽宽度 AI 助教抽屉
│   └── styles/                     # tokens.css / layout.css / stage.css
└── tests/
    ├── curriculum.test.ts          # 课程完整性、16 时态矩阵、题库与判题测试
    └── ai.test.ts                  # AI Prompt 注入、鉴权安全与流式降级测试
```

## 课程体系（9 章 / 27 课）

- **第一阶段 · 初级（Beginner）**
  - **01. 词性与句子基石**：名词单复数与冠词判定、人称代词格位与反身代词、形容词/副词与比较级
  - **02. 五大基本句型与基本句式**：英语五大基本句型、be 动词与 There be 存在句、助动词 `do/does/did` 语序移位
  - **03. 四大基础时态**：一般现在时与三单变形、现在进行时与 `-ing` 拼写、一般过去时与一般将来时
- **第二阶段 · 中级（Intermediate）**
  - **04. 完成时与进阶时态拼图**：现在完成时 vs 一般过去时、过去进行时与过去完成时、16 时态通用构造规律
  - **05. 语态与情态动词**：被动语态主宾换位与全时态、情态动词核心用法、情态动词推测与 `+ have done`
  - **06. 并列句与三大从句**：并列句与名词性从句、定语从句与关系词桥梁、状语从句挂载与主将从现
- **第三阶段 · 高级（Advanced）**
  - **07. 非谓语动词体系**：动词不定式 `to do` 体系、动名词/现在分词/过去分词对比、分词状语与独立主格结构
  - **08. 虚拟语气与条件体系**：`If` 虚拟条件句三套时态倒退、错综时间虚拟与省略 `if` 倒装、隐含虚拟与 `wish / as if` 句型
  - **09. 特殊句式与长难句实战**：完全倒装与部分倒装、强调句判定与主谓一致疑难、综合长难句降维剥离实战

## 本地开发、测试与部署

```bash
# 安装依赖
bun install

# 启动本地开发服务器（含本地 AI BFF 中间件）
bun run dev

# 运行自动化测试
bun test

# 前端 TypeScript 检查与构建
bun run build

# 服务端与 API 路由类型检查
bun run typecheck:server

# 自托管全量构建并启动 Node 服务（默认监听 3000 端口）
bun run build:selfhost
bun run start:standalone
```

> 如需启用 AI 助教，请复制 `.env.example` 为 `.env.local` 并填写服务端环境变量 `AI_PROVIDER_BASE_URL` 与 `AI_PROVIDER_API_KEY`（切勿使用 `VITE_` 前缀）。
