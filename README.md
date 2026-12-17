# Syntax Lab · 英语语法可视化实验室

一个采用**纯原生 TypeScript + 等距 SVG + CSS** 打造的英语语法交互可视化学习平台。无需 React / Vue 等前端框架，通过等距词块语序动画、时态时间轴、句法树拆解与分步推导公式，覆盖**初级（Beginner）/ 中级（Intermediate）/ 高级（Advanced）**的常用英语语法与读写应用。

## 核心特性

- **5 模式零依赖 SVG 可视化舞台（`src/engine/stageRenderer.ts`）**：
  - `strip`：3D 等距词块滑轨，通过稳定 `slot.id` 实现主宾换位、助动词移位、否定插槽与弧线箭头提示。
  - `timeline`：Past / Now / Future 基准时间轴，绘制动作点、持续波浪区间、完成时桥梁弧线与截止锚点。
  - `classify`：2~4 卡等距对比台（如五大句型对比、非谓语三态对比、倒装例外对比）。
  - `matrix`：2×2 规则矩阵（如 `a/an/the/∅` 判定、If 条件句四级对照、情态动词推测概率谱）。
  - `tree`：句法主干积木与虚线抬升的嵌套从句 / 非谓语短语树状拆解。
- **5 大核心交互视图**：
  - **交互课程（`#/<slug>/<step>`）**：左栏按六个学习阶段分组（50 章 105 课）+ `localStorage` 进度条；中栏动态舞台与例句切换；右栏步骤讲解、同步高亮语法公式与结构拆解，支持 Web Speech API（`en-US`）即时朗读与 `←` / `→` 键盘翻步。
  - **16 时态纵横矩阵（`#/tenses`）**：4 个时间视角（现在、过去、将来、过去视角下的将来）× 4 组形式（Simple / Continuous / Perfect / Perfect Continuous）十字准星联动，展示公式、标志词、迷你时间轴与课程跳转。
  - **分级专项练习（`#/practice`）**：支持按难度（全部/初级/中级/高级）与专题筛选，提供四选一与拼写填空双模式（支持 `don't` / `do not` 等缩写等价与大小写/标点容错）、错题解析及「问问 AI 为什么」。
  - **语法速查总表（`#/chart`）**：支持切换**不规则动词三态表**、**16 时态总表**与**句型与连词矩阵**，支持搜索与分级过滤，点击英文即可发音。
  - **60 秒限时挑战（`#/challenge`）**：倒计时进度条（最后 10 秒高亮）、连击计数与最高分本地持久化。
- **上下文感知 AI 语法导师 + 多端部署**：
  - 右侧可拖拽宽度的 AI 助教抽屉（移动端自动切换为底部抽屉），自动注入当前级别、章节误区提醒、步骤公式与错题上下文。
  - 完整 BFF 架构：开发期通过 Vite 中间件提供 `/api/ai/config` 与 `/api/ai/chat`，生产支持 Vercel Edge Functions（`api/ai/`）与自托管 Node 服务（`server/standalone.ts`），API Key 仅保存在服务端环境变量。
- **双语界面与 PWA 支持**：支持 `zh`（简体中文讲解）/ `en`（英文界面及 221 步英文讲解，部分图内标签与结构拆解仍为中文）切换、浅色/深色主题切换、`Ctrl/Cmd+K` 全局检索，以及完整的 `manifest.webmanifest` / `sw.js` 离线安装支持。

## 目录结构

```text
syntaxLab/
├── index.html                      # 入口 HTML 与 PWA meta
├── package.json                    # dev / build / test / typecheck:server / build:selfhost
├── tsconfig.json                   # 前端 TypeScript 配置
├── tsconfig.server.json            # 服务端与 API 路由 TypeScript 配置
├── vite.config.ts                  # 本地 AI BFF 开发中间件与离线资源清单生成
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
│   ├── practice.ts                # 练习筛选、判题、错题记录与复习间隔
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
│   │   ├── englishLessons.ts       # 英文课程目录、步骤解说与例句
│   │   ├── lessonExercises.ts      # 补充的分课习题
│   │   ├── practiceBank.ts         # 分级练习题库
│   │   ├── course/                 # 六阶段课程、双语例句、题目与延伸阅读
│   │   ├── curriculum.ts           # 原有交互课及新目录的组装
│   │   └── aiQuickPrompts.ts       # 分章节与分页面快捷提问
│   ├── engine/
│   │   └── stageRenderer.ts        # 5 模式原生 SVG 可视化舞台引擎
│   ├── components/
│   │   ├── tenseMatrixPage.ts      # 16 时态纵横交互矩阵页
│   │   ├── practicePage.ts         # 分级专项练习页
│   │   ├── chartPage.ts            # 多标签语法速查总表页
│   │   ├── challengePage.ts        # 60 秒限时挑战页
│   │   ├── modals.ts               # Cmd+K 全局检索
│   │   └── aiDrawer.ts             # 可拖拽宽度 AI 助教抽屉
│   └── styles/                     # tokens.css / layout.css / stage.css
└── tests/
    ├── accuracy.test.ts           # 例句、结构、答案和难点回归检查
    ├── integration.mjs             # 自托管与 Vite 的 HTTP 集成测试
    ├── review.test.ts              # 分课题库、错题与复习规则
    ├── curriculum.test.ts          # 课程完整性、16 时态矩阵、题库与判题测试
    └── ai.test.ts                  # AI Prompt 注入、鉴权安全与流式降级测试
```

## 课程体系

原有 27 课保留路由和进度标识。新增 78 课，每课对照两个例句。总计 50 章、105 课、221 个教学步骤。目录按学习顺序分六个阶段，练习筛选仍用三个难度。

| 阶段 | 章节 | 学习目标 | 课数 |
| --- | --- | --- | ---: |
| 1 词法基础 | 01–09 | 根据句中功能区分词性，处理数量、指代和介词 | 21 |
| 2 动词与基本句法 | 10–18 | 识别句子成分，练习疑问、否定、主谓一致和动词搭配 | 18 |
| 3 时态、语态与情态 | 19–28 | 结合时间参照点和说话意图区分动词形式 | 20 |
| 4 复杂句结构 | 29–37 | 识别从句功能，转述信息，区分不定式和分词 | 20 |
| 5 高级句法 | 38–45 | 解释假设、倒装、焦点、替代和否定范围 | 16 |
| 6 阅读与写作 | 46–50 | 分析长句、选择标点、修正指代并保留改写前的意思 | 10 |

每课讲解下方的「本章参考资料」提供相关英文阅读入口。参考资料按主题选择，不能视作对每道题的逐条认证。详见 [教学口径与校核说明](GRAMMAR.md)。

## 学习记录与复习

- 到达课程最后一步后，目录将课程标记为已读。点击「本课练习」可练习对应课程的两道题，共 105 课、210 题。
- 专项练习答错后，题目进入「错题本」。再次答对后移出错题本，并按连续答对次数安排 1、3、7、14、30 天后的复习。之后每次答对间隔 30 天，答错则重新开始。
- 同一题连续答对两次计为掌握，再次答错会取消掌握标记。练习页显示全题库掌握数，错题本和到期复习的计数随难度、专题筛选变化。限时挑战单独计分。
- 记录保存在当前浏览器的本地存储中。清除站点数据会清除记录。访客禁用本地存储时仍可在当前页面练习。

## 本地开发、测试与部署

```bash
# 安装依赖
bun install

# 启动本地开发服务器（含本地 AI BFF 中间件）
bun run dev

# 运行自动化测试
bun test

# 构建并使用本机模拟上游验证自托管和 Vite 接口，无需真实密钥
bun run test:integration

# 前端 TypeScript 检查与构建
bun run build

# 服务端与 API 路由类型检查
bun run typecheck:server

# 自托管全量构建并启动 Node 服务（默认监听 3000 端口）
bun run build:selfhost
bun run start:standalone
```

> 如需启用 AI 助教，请复制 `.env.example` 为 `.env.local` 并填写服务端环境变量 `AI_PROVIDER_BASE_URL` 与 `AI_PROVIDER_API_KEY`（切勿使用 `VITE_` 前缀）。

### AI 与离线运行

- 每个 AI 对话请求体最多 64 KiB，超限返回 HTTP 413。每个运行实例默认每分钟接受 60 个有效对话请求，超限返回 HTTP 429。可通过 `AI_REQUESTS_PER_MINUTE` 调整。模型重试不额外占用本地请求次数，但上游可能分别计费。
- 多个用户共享实例额度。实例重启后计数清空，多个实例不共享计数。公开部署时建议配置 `AI_SITE_ACCESS_CODE`，并在网关设置跨实例的访问和预算限制。
- 在 HTTPS 或 localhost 首次联网打开生产构建，等待 Service Worker 安装完成后可离线重新打开。构建会把带哈希的 JS 和 CSS 路径写入 `dist/sw.js`。请部署完整的 `dist` 目录。AI 接口仅联网可用。
