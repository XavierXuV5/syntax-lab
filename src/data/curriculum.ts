import { SYLLABUS, contrastLesson } from './course';
import { GRAMMAR_SAMPLES } from './grammarSamples';
import type {
  Chapter,
  FormulaLine,
  FormulaToken,
  GrammarSample,
  Lesson,
} from '../types';

const kw = (text: string): FormulaToken => ({ kind: 'kw', text });
const op = (text: string): FormulaToken => ({ kind: 'op', text });
const com = (text: string): FormulaToken => ({ kind: 'com', text });
const val = (text: string): FormulaToken => ({ kind: 'val', text });
const plain = (text: string): FormulaToken => ({ kind: 'plain', text });
const line = (...tokens: FormulaToken[]): FormulaLine => ({ tokens });

function m(sample: GrammarSample, key: string, fallback = ''): string {
  return sample.meta?.[key] ?? fallback;
}

const ORIGINAL_CHAPTERS: Omit<Chapter, 'stage' | 'titleEn'>[] = [
  /* ========================================================================
     STAGE 1: BEGINNER (Ch01 - Ch03)
     ======================================================================== */
  {
    id: 'ch01',
    level: 'beginner',
    number: '01',
    title: '词性与句子基石',
    lessons: [
      {
        slug: 'nouns-articles',
        level: 'beginner',
        title: '名词单复数与冠词判定',
        subtitle: 'a / an / the / ∅ 判定矩阵与可数规则',
        sampleIds: ['art-book', 'art-hour', 'art-water'],
        steps: [
          {
            shortLabel: '可数判定',
            tag: 'Step 1 · Countability',
            title: '先判断名词是否可数',
            paragraphs: [
              '英语名词第一关是区分<span class="inline-en">可数名词</span>与<span class="inline-en">不可数名词</span>。',
              '单数可数普通名词单独指称一个事物时通常需要冠词（<span class="inline-coral">a / an / the</span>）或限定词保护。',
            ],
            note: {
              label: '核心直觉',
              text: 'water、advice、information 表示物质或抽象信息时通常不可数。表示份数或种类时，有些名词可转为可数，如 two coffees（两杯咖啡）。',
            },
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: `冠词判定 · ${m(s, 'noun')}`,
              matrix: {
                title: 'a / an / the / ∅ 四格判定矩阵',
                tiles: [
                  { endings: '辅音音素开头 (单数)', target: 'a + N', example: 'a book / a university', active: m(s, 'article') === 'a', tag: '泛指' },
                  { endings: '元音音素开头 (单数)', target: 'an + N', example: 'an hour / an apple', active: m(s, 'article') === 'an', tag: '泛指' },
                  { endings: '双方已知 / 再次提及', target: 'the + N', example: m(s, 'specific'), active: false, tag: '特指' },
                  { endings: '不可数 / 复数泛指', target: '∅ (零冠词)', example: 'Drink water / Books help', active: m(s, 'article') === '∅', tag: '零冠词' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('classify'), op('('), val(m(s, 'noun')), op(') → '), val(m(s, 'sound'))),
              line(kw('if '), plain('indefinite'), op(' → '), val(`${m(s, 'article')} ${m(s, 'noun')}`)),
              line(kw('if '), plain('definite'), op(' → '), val(m(s, 'specific'))),
            ],
            buildBreakdown: (s) => [
              { key: '核心名词', value: m(s, 'noun') },
              { key: '语音特征', value: m(s, 'sound'), highlight: true },
              { key: '泛指冠词', value: m(s, 'article'), changed: true },
              { key: '复数形式', value: m(s, 'plural') },
            ],
          },
          {
            shortLabel: '听音选 a/an',
            tag: 'Step 2 · Sound Rule',
            title: '看“读音音素”，不看拼写字母',
            paragraphs: [
              '选择 <span class="inline-coral">a</span> 还是 <span class="inline-coral">an</span>，取决于单词首字母的<strong>实际发音</strong>，而非拼写。',
              '例如 <span class="inline-en">hour</span> 的 h 不发音，首音为元音 /aʊ/，故用 <span class="inline-coral">an hour</span>；而 <span class="inline-en">university</span> 读 /juː/，实为辅音 /j/，用 <span class="inline-coral">a university</span>。',
            ],
            activeLines: [2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `语音触发 · ${m(s, 'article')} + ${m(s, 'noun')}`,
              slots: [
                { id: 'art', label: '冠词槽', value: m(s, 'article'), raised: true, highlight: 'coral', pin: m(s, 'sound') },
                { id: 'noun', label: '名词核心', value: m(s, 'noun'), raised: true, highlight: 'dark' },
              ],
              arrow: { from: 1, to: 0, label: '首音素决定冠词' },
            }),
            buildFormula: (s) => [
              line(kw('classify'), op('('), val(m(s, 'noun')), op(') → '), val(m(s, 'sound'))),
              line(kw('selectArticle'), op('() → '), val(`${m(s, 'article')} ${m(s, 'noun')}`), com(`  // ${m(s, 'rule')}`)),
              line(kw('definite'), op('() → '), val(m(s, 'specific'))),
            ],
            buildBreakdown: (s) => [
              { key: '冠词选择', value: m(s, 'article'), highlight: true, changed: true },
              { key: '完整搭配', value: `${m(s, 'article') === '∅' ? '' : m(s, 'article') + ' '}${m(s, 'noun')}` },
              { key: '判定依据', value: m(s, 'rule') },
            ],
          },
          {
            shortLabel: '语境成句',
            tag: 'Step 3 · Definite vs Generic',
            title: '从泛指到特指：the 的锁定作用',
            paragraphs: [
              '首次引入不特定事物时常用泛指（<span class="inline-en">a / an / ∅</span>），再次提及或双方心知肚明时切换为定冠词 <span class="inline-coral">the</span>。',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '完整语境成句',
              slots: [
                { id: 'art2', label: '特指', value: 'The', raised: true, highlight: 'teal' },
                { id: 'noun2', label: '名词', value: m(s, 'noun'), raised: true, highlight: 'dark' },
                { id: 'res2', label: '谓语及其余部分', value: m(s, 'specific').split(' ').slice(2).join(' '), raised: true, highlight: 'coral', pin: s.meaningZh },
              ],
            }),
            buildFormula: (s) => [
              line(kw('firstMention'), op(' → '), val(s.targetSentence)),
              line(kw('secondMention'), op(' → '), val(m(s, 'specific'))),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '特指变体', value: m(s, 'specific') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'pronouns-cases',
        level: 'beginner',
        title: '人称代词格位与反身代词',
        subtitle: '主格 / 宾格 / 形容词性物主 / 名词性物主 / 反身',
        sampleIds: ['pro-she', 'pro-they'],
        steps: [
          {
            shortLabel: '主宾格定位',
            tag: 'Step 1 · Subject vs Object',
            title: '看代词在句中作主语还是宾语',
            paragraphs: [
              '代词在句中位置不同，形态会切换：<span class="inline-coral">主格</span>（she / they）放动词前作主语；<span class="inline-en">宾格</span>（her / them）放及物动词或介词后作宾语。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `格位切换 · ${m(s, 'subj')} ↔ ${m(s, 'obj')}`,
              slots: [
                { id: 's', label: '主语位置', value: m(s, 'subj'), raised: true, highlight: 'teal', pin: '主格' },
                { id: 'v', label: '动词 / 介词', value: 'saw / for', raised: true, highlight: 'dark' },
                { id: 'o', label: '宾语位置', value: m(s, 'obj'), raised: true, highlight: 'coral', pin: '宾格' },
              ],
              arrow: { from: 0, to: 2, label: '动作指向宾格' },
            }),
            buildFormula: (s) => [
              line(kw('subjectPos'), op(' → '), val(m(s, 'subj')), com(`  // ${m(s, 'exSubj')}`)),
              line(kw('objectPos'), op(' → '), val(m(s, 'obj')), com(`  // ${m(s, 'exObj')}`)),
              line(kw('possessive'), op(' → '), val(`${m(s, 'adjPoss')} + N  |  ${m(s, 'nounPoss')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '主格 (Subject)', value: m(s, 'subj'), highlight: true },
              { key: '宾格 (Object)', value: m(s, 'obj'), changed: true },
              { key: '主格例句', value: m(s, 'exSubj') },
              { key: '宾格例句', value: m(s, 'exObj') },
            ],
          },
          {
            shortLabel: '两类物主代词',
            tag: 'Step 2 · Possessive Split',
            title: '形容词性物主 vs 名词性物主',
            paragraphs: [
              '<span class="inline-en">形容词性物主代词</span>（her / their）后面<strong>必须接名词</strong>；<span class="inline-coral">名词性物主代词</span>（hers / theirs）本身已包含名词，后面<strong>绝不再加名词</strong>。',
            ],
            note: {
              label: '快速公式',
              text: '名词性物主代词 = 形容词性物主代词 + 名词（如 hers = her book）。',
            },
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '代词四大功能对比',
              classify: {
                cards: [
                  { title: '主格 / 宾格', example: `${m(s, 'subj')} / ${m(s, 'obj')}`, reading: '作主语或宾语', rule: m(s, 'exSubj'), active: false },
                  { title: '形物代 (+名词)', example: `${m(s, 'adjPoss')} book`, reading: '必须修饰名词', rule: '不可独立作主/宾', active: true },
                  { title: '名物代 (独立)', example: m(s, 'nounPoss'), reading: '= 形物代 + 名词', rule: m(s, 'exPoss'), active: true },
                ],
                footer: `记忆口诀：有名则形（${m(s, 'adjPoss')} book），无名则名（${m(s, 'nounPoss')}）`,
              },
            }),
            buildFormula: (s) => [
              line(kw('adjPossessive'), op(' → '), val(`${m(s, 'adjPoss')} + Noun`)),
              line(kw('nounPossessive'), op(' → '), val(m(s, 'nounPoss')), com('  // 独立使用，不接名词')),
              line(kw('reflexive'), op(' → '), val(m(s, 'refl'))),
            ],
            buildBreakdown: (s) => [
              { key: '形物代 (+N)', value: `${m(s, 'adjPoss')} + N` },
              { key: '名物代 (独立)', value: m(s, 'nounPoss'), highlight: true, changed: true },
              { key: '反身代词', value: m(s, 'refl') },
            ],
          },
          {
            shortLabel: '反身代词',
            tag: 'Step 3 · Reflexive',
            title: '动作回到主语自身：-self / -selves',
            paragraphs: [
              'She taught herself 中 herself 作宾语，和主语指同一人。They built it themselves 中宾语是 it，themselves 强调“亲自”，去掉后句子仍成立。',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `反身回指 · ${m(s, 'refl')}`,
              slots: [
                { id: 's', label: '发出者', value: m(s, 'subj'), raised: true, highlight: 'teal' },
                { id: 'v', label: '动作', value: s.id === 'pro-they' ? 'built it' : 'taught', raised: true, highlight: 'dark' },
                { id: 'r', label: s.id === 'pro-they' ? '强调亲自' : '回指自身', value: m(s, 'refl'), raised: true, highlight: 'coral', pin: s.id === 'pro-they' ? '强调' : '同一人' },
              ],
              arrow: { from: 2, to: 0, label: '回指主语自身' },
            }),
            buildFormula: (s) => [
              line(kw('if '), plain(s.id === 'pro-they' ? 'emphasis' : 'subject = object'), op(' → '), val(m(s, 'refl'))),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '反身代词', value: m(s, 'refl'), highlight: true, changed: true },
              { key: '完整例句', value: s.targetSentence },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'adj-adv-comp',
        level: 'beginner',
        title: '形容词、副词与比较级',
        subtitle: '定表修饰定位 + -er/-est 与 more/most 规则',
        sampleIds: ['comp-fast', 'comp-careful', 'comp-good'],
        steps: [
          {
            shortLabel: '修饰对象定位',
            tag: 'Step 1 · Adj vs Adv',
            title: '形容词修名词，副词修动词/形容词',
            paragraphs: [
              '<span class="inline-en">形容词 (Adj.)</span> 用于修饰名词或作系动词后的表语；<span class="inline-coral">副词 (Adv.)</span> 用于修饰动词、形容词或整句话。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'classify',
              badge: `词性分工 · ${m(s, 'base')}`,
              classify: {
                cards: [
                  { title: '形容词 Adj.', example: 'careful / good', reading: '修饰名词 / 作表语', rule: 'a careful driver', active: true },
                  { title: '副词 Adv.', example: 'carefully / well', reading: '修饰动词 / 形容词', rule: 'drive carefully', active: true },
                  { title: '双面词 / 特例', example: 'fast / hard / late', reading: '同形兼作形/副', rule: m(s, 'advNote'), active: false },
                ],
                footer: m(s, 'advNote'),
              },
            }),
            buildFormula: (s) => [
              line(kw('adj'), op(' → '), plain('modify Noun / after Linking Verb')),
              line(kw('adv'), op(' → '), plain('modify Verb / Adj / Sentence')),
              line(kw('compare'), op(' → '), val(`${m(s, 'comp')} / ${m(s, 'sup')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '原级', value: m(s, 'base') },
              { key: '词性提示', value: m(s, 'advNote'), highlight: true },
              { key: '变形规则', value: m(s, 'pattern') },
            ],
          },
          {
            shortLabel: '比较级拼接',
            tag: 'Step 2 · Comparative',
            title: '短词加 -er，长词前加 more',
            paragraphs: [
              '二者比较用比较级 + <span class="inline-coral">than</span>：单音节及部分双音节词在词尾加 <span class="inline-en">-er</span>；多音节词或 -ly 副词在前面加 <span class="inline-coral">more</span>。',
            ],
            activeLines: [2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `比较级构造 · ${m(s, 'comp')}`,
              slots: [
                { id: 'base', label: '原级', value: s.id === 'comp-careful' ? 'carefully' : m(s, 'base').split('/')[0].trim(), raised: true, highlight: 'dark' },
                { id: 'comp', label: '比较级', value: m(s, 'comp'), raised: true, highlight: 'coral', pin: m(s, 'pattern') },
                { id: 'than', label: '基准词', value: 'than', raised: true, highlight: 'teal' },
              ],
              arrow: { from: 0, to: 1, label: '升级为比较级' },
            }),
            buildFormula: (s) => [
              line(kw('base'), op(' = '), val(m(s, 'base'))),
              line(kw('comparative'), op(' → '), val(m(s, 'comp')), com(`  // ${m(s, 'pattern')}`)),
              line(kw('superlative'), op(' → '), val(m(s, 'sup'))),
            ],
            buildBreakdown: (s) => [
              { key: '原级', value: m(s, 'base') },
              { key: '比较级', value: m(s, 'comp'), highlight: true, changed: true },
              { key: '最高级', value: m(s, 'sup') },
            ],
          },
          {
            shortLabel: '最高级与例句',
            tag: 'Step 3 · Superlative',
            title: '用最高级在一组事物中作比较',
            paragraphs: [
              '在一组对象中突出某一项，通常用最高级（<span class="inline-en">-est</span> 或 <span class="inline-en">most</span>），形容词最高级前通常加定冠词 <span class="inline-coral">the</span>。',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: '三级阶梯总览',
              matrix: {
                title: `${m(s, 'base')} 三级变形卡片`,
                tiles: [
                  { endings: '原级 Positive', target: m(s, 'base'), example: '基础描述', active: false },
                  { endings: '比较级 Comparative', target: m(s, 'comp'), example: s.targetSentence, active: true, tag: '+ than' },
                  { endings: '最高级 Superlative', target: m(s, 'sup'), example: 'in the class / of all', active: true, tag: 'the ...' },
                  { endings: '同级比较', target: `as ${s.id === 'comp-careful' ? 'carefully' : m(s, 'base').split('/')[0].trim()} as`, example: '与…一样', active: false },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('positive'), op(' → '), val(m(s, 'base'))),
              line(kw('comparative'), op(' → '), val(m(s, 'comp'))),
              line(kw('superlative'), op(' → '), val(m(s, 'sup')), com(`  // ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '最高级', value: m(s, 'sup'), highlight: true },
              { key: '目标例句', value: s.targetSentence, changed: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ch02',
    level: 'beginner',
    number: '02',
    title: '五大基本句型与基本句式',
    lessons: [
      {
        slug: 'five-patterns',
        level: 'beginner',
        title: '英语五大基本句型',
        subtitle: 'SV / SVP / SVO / SVOO / SVOC 核心骨架',
        sampleIds: ['pat-svo', 'pat-svoo', 'pat-svoc'],
        steps: [
          {
            shortLabel: '主干积木',
            tag: 'Step 1 · Core Spine',
            title: '用五种常见结构分析简单句',
            paragraphs: [
              '先看动词在本句中的用法，再找主语、宾语和补语。SV、SVP、SVO、SVOO、SVOC 是常用入门框架。She put the book on the desk 中还要说明放在哪里，有的体系把这种结构单列为 SVOA。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'classify',
              badge: `句型骨架 · ${m(s, 'pattern')}`,
              classify: {
                cards: [
                  { title: 'SV / SVP', example: 'Birds fly / It is good', reading: '不及物 / 系表结构', rule: '无需动作承受者', active: false },
                  { title: 'SVO (主谓宾)', example: 'Alice reads books', reading: '及物动词 + 单宾语', rule: '最常见基础语序', active: m(s, 'pattern') === 'SVO' },
                  { title: 'SVOO (双宾)', example: 'He gave me a key', reading: '人(IO) + 物(DO)', rule: 'give/send/buy sb. sth.', active: m(s, 'pattern') === 'SVOO' },
                  { title: 'SVOC (宾补)', example: 'We made him happy', reading: '宾语 + 宾语补足语', rule: 'O 与 C 有逻辑主谓关系', active: m(s, 'pattern') === 'SVOC' },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('pattern'), op(' = '), val(m(s, 'pattern'))),
              line(kw('trunk'), op(' = '), val(['s', 'v', 'o', 'c'].map((key) => m(s, key)).filter((v) => v !== '—').join(' + '))),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '当前句型', value: m(s, 'pattern'), highlight: true },
              { key: '主语 (S)', value: m(s, 's') },
              { key: '谓语 (V)', value: m(s, 'v') },
              { key: '宾语 / 补语', value: m(s, 'c') !== '—' ? `${m(s, 'o')} + ${m(s, 'c')}` : m(s, 'o') },
            ],
          },
          {
            shortLabel: '语序积木槽',
            tag: 'Step 2 · Word Order',
            title: '按固定槽位排列主谓宾补',
            paragraphs: [
              '先在普通主动陈述句里找主语和谓语，再判断动词后面是宾语、补语还是状语。问句、倒装句和被动句要结合结构判断，不能只看左右位置。',
            ],
            activeLines: [2],
            buildStage: (s) => {
              const slots = [
                { id: 's', label: 'S 主语', value: m(s, 's'), raised: true, highlight: 'teal' as const },
                { id: 'v', label: 'V 谓语', value: m(s, 'v'), raised: true, highlight: 'dark' as const },
                { id: 'o', label: m(s, 'pattern') === 'SVOO' ? 'IO 间宾' : 'O 宾语', value: m(s, 'o').replace(' (IO)', ''), raised: true, highlight: 'coral' as const },
              ];
              if (m(s, 'c') !== '—') {
                slots.push({
                  id: 'c',
                  label: m(s, 'pattern') === 'SVOO' ? 'DO 直宾' : 'C 宾补',
                  value: m(s, 'c').replace(' (DO)', '').replace(' (OC)', ''),
                  raised: true,
                  highlight: 'coral' as const,
                });
              }
              return {
                mode: 'strip',
                badge: `槽位拆解 · ${m(s, 'pattern')}`,
                slots,
              };
            },
            buildFormula: (s) => [
              line(kw('pattern'), op(' = '), val(m(s, 'pattern'))),
              line(kw('slots'), op(' → '), val(s.targetSentence)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '完整句子', value: s.targetSentence, highlight: true, changed: true },
              { key: '结构判定', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
          {
            shortLabel: 'SVOO vs SVOC',
            tag: 'Step 3 · Distinction',
            title: '如何区分双宾语与宾语补足语',
            paragraphs: [
              'He gave me a key. 中 me 是接收者，a key 是物品。We made him happy. 中 happy 描写 him 的状态，换成独立句要变格，得到 He was happy.',
            ],
            note: {
              label: '黄金检验法',
              text: '问自己，第二项是在描述第一项，还是被给予、展示或传递的另一件事物？还要核对动词允许的搭配。',
            },
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: 'SVOO vs SVOC 试金石',
              matrix: {
                title: '比较接收者、物品与宾语状态',
                tiles: [
                  { endings: 'He gave me a key', target: 'me ← a key', example: 'me 接收物品，a key 是物品', active: m(s, 'pattern') === 'SVOO', tag: 'SVOO' },
                  { endings: 'We made him happy', target: 'He was happy.', example: '他是开心的！通顺 → 宾补 SVOC', active: m(s, 'pattern') === 'SVOC', tag: 'SVOC' },
                ],
              },
            }),
            buildFormula: () => [
              line(kw('SVO'), op(' → '), val('Alice reads English books.')),
              line(kw('SVOO'), op(' → '), val('He gave me a key.')),
              line(kw('SVOC'), op(' → '), val('We made him happy.')),
            ],
            buildBreakdown: (s) => [
              { key: '判定结果', value: m(s, 'pattern'), highlight: true },
              { key: '核心规则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'be-there-be',
        level: 'beginner',
        title: 'be 动词与 There be 存在句',
        subtitle: 'am/is/are 一致律与就近原则',
        sampleIds: ['be-student', 'there-pen'],
        steps: [
          {
            shortLabel: 'be 动词三态',
            tag: 'Step 1 · am / is / are',
            title: '根据主语人称锁定 am / is / are',
            paragraphs: [
              '现在时中 <span class="inline-en">be</span> 动词随主语切换形态：I 配 <span class="inline-coral">am</span>；单数/不可数配 <span class="inline-coral">is</span>；you/复数配 <span class="inline-coral">are</span>。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'classify',
              badge: `be 动词选择 · ${m(s, 'beForm')}`,
              classify: {
                cards: [
                  { title: 'I → am', example: 'I am ready.', reading: '第一人称单数专用', rule: '否定：I\'m not', active: false },
                  { title: '单数 / 不可数 → is', example: 'She is / There is a pen', reading: 'he / she / it / 单数名', rule: '否定：isn\'t', active: m(s, 'beForm').includes('is') },
                  { title: 'you / 复数 → are', example: 'They are here.', reading: 'you / we / they / 复数', rule: '否定：aren\'t', active: m(s, 'beForm').includes('are') },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('subject'), op(' = '), val(m(s, 'subj'))),
              line(kw('beForm'), op(' → '), val(m(s, 'beForm')), com(`  // ${m(s, 'rule')}`)),
              line(kw('negative'), op(' → '), val(m(s, 'neg'))),
            ],
            buildBreakdown: (s) => [
              { key: '关键主语', value: m(s, 'subj') },
              { key: 'be 动词', value: m(s, 'beForm'), highlight: true, changed: true },
              { key: '后续部分', value: m(s, 'rest') },
            ],
          },
          {
            shortLabel: '存在句',
            tag: 'Step 2 · Proximity Rule',
            title: 'There be 引出某人或某物',
            paragraphs: [
              '存在句用 there 引出后面的名词短语。单数常用 There is，复数常用 There are。',
              '列举多项时，口语中常按第一项选 be 的形式。正式写作可把复数项放在前面，或分成两句，避开有争议的搭配。',
            ],
            note: {
              label: '常见陷阱',
              text: '表示“有”还可随时间换形式，如 There was a delay. 和 There have been delays. 后一句的 have 是完成时助动词。',
            },
            activeLines: [2],
            buildStage: (s) => s.id === 'be-student' ? {
              mode: 'classify', badge: '描述属性或位置，与存在句对比',
              classify: { cards: [
                { title: 'She + is', example: 'She is ready.', reading: '她准备好了。', rule: '说明状态', active: true },
                { title: 'There + are', example: 'There are two chairs.', reading: '有两把椅子。', rule: '引入新事物', active: true },
              ] },
            } : ({
              mode: 'strip',
              badge: 'There be 列举用法',
              slots: [
                { id: 'th', label: '引导词', value: 'There', raised: true, highlight: 'dark' },
                { id: 'be', label: '谓语', value: m(s, 'beForm').split('/')[0].trim(), raised: true, highlight: 'coral', pin: '看紧邻第一项' },
                { id: 'n1', label: '紧邻主语', value: m(s, 'subj').replace(' (就近单数)', ''), raised: true, highlight: 'teal' },
                { id: 'rest', label: '后续延伸', value: m(s, 'rest').slice(0, 14), raised: false },
              ],
              arrow: { from: 2, to: 1, label: '列举时常看第一项' },
            }),
            buildFormula: (s) => [
              line(kw('thereBe'), op(' = '), plain('There + be + 名词短语')),
              line(kw('agreeWith'), op('('), val(m(s, 'subj')), op(') → '), val(m(s, 'beForm'))),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标句子', value: s.targetSentence, highlight: true, changed: true },
              { key: '否定变形', value: m(s, 'neg') },
              { key: '核心法则', value: m(s, 'rule') },
            ],
          },
        ],
      },
      {
        slug: 'questions-negatives',
        level: 'beginner',
        title: '助动词 do/does/did 语序移位',
        subtitle: '陈述句变否定与一般/特殊疑问句',
        sampleIds: ['qn-like', 'qn-works', 'qn-went'],
        steps: [
          {
            shortLabel: '召唤助动词',
            tag: 'Step 1 · Auxiliary Spawn',
            title: '一般现在时和一般过去时的 do 支持',
            paragraphs: [
              '没有其他助动词的普通肯定陈述句，改成一般疑问句时通常加 do、does 或 did。系动词 be 可直接移到主语前，如 Is she ready?',
              '三单与过去时态由 <span class="inline-coral">does / did</span> 吸走，实义动词立刻打回<strong>原形</strong>！',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `助动词插入 · ${m(s, 'aux')}`,
              slots: [
                { id: 'aux', label: '助动词', value: m(s, 'aux'), raised: true, highlight: 'coral', pin: '吸走时态/人称' },
                { id: 'subj', label: '主语', value: m(s, 'subj').toLowerCase(), raised: true, highlight: 'teal' },
                { id: 'verb', label: '动词原形', value: m(s, 'verbBase').split(' ')[0], raised: true, highlight: 'dark', pin: '还原 V₁' },
                { id: 'obj', label: '宾语/状语', value: m(s, 'obj'), raised: true, highlight: 'none' },
              ],
              arrow: { from: 2, to: 0, label: '时态转移给助动词' },
            }),
            buildFormula: (s) => [
              line(kw('statement'), op(' = '), val(s.baseSentence)),
              line(kw('spawnAux'), op('() → '), val(m(s, 'aux')), com(` + ${m(s, 'verbBase')}`)),
              line(kw('question'), op(' → '), val(`${m(s, 'aux')} ${m(s, 'subj').toLowerCase()} ${m(s, 'verbBase').split(' ')[0]} ${m(s, 'obj')}?`)),
            ],
            buildBreakdown: (s) => [
              { key: '原陈述句', value: s.baseSentence },
              { key: '召唤助动词', value: m(s, 'aux'), highlight: true, changed: true },
              { key: '实义动词', value: m(s, 'verbBase') },
            ],
          },
          {
            shortLabel: '否定句插槽',
            tag: 'Step 2 · Negation',
            title: '在助动词后紧贴 not',
            paragraphs: [
              '否定句只需将 <span class="inline-coral">do / does / did + not</span>（缩写为 <span class="inline-en">don\'t / doesn\'t / didn\'t</span>）插入主语与动词原形之间。',
            ],
            activeLines: [2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '否定结构语序',
              slots: [
                { id: 'subj', label: '主语', value: m(s, 'subj'), raised: true, highlight: 'teal' },
                { id: 'aux', label: '助动词+not', value: `${m(s, 'aux').toLowerCase()}n't`, raised: true, highlight: 'amber', pin: '否定标记' },
                { id: 'verb', label: '动词原形', value: m(s, 'verbBase').split(' ')[0], raised: true, highlight: 'dark' },
                { id: 'obj', label: '后续', value: m(s, 'obj'), raised: true, highlight: 'none' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('negative'), op(' = '), plain('Subject + '), val(`${m(s, 'aux').toLowerCase()}n't`), plain(' + V₁')),
              line(kw('result'), op(' → '), val(m(s, 'neg'))),
              line(kw('whQuestion'), op(' → '), val(m(s, 'wh'))),
            ],
            buildBreakdown: (s) => [
              { key: '否定句', value: m(s, 'neg'), highlight: true, changed: true },
              { key: '实义动词', value: m(s, 'verbBase') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
          {
            shortLabel: '特殊疑问句',
            tag: 'Step 3 · Wh-Fronting',
            title: '疑问词问的是主语还是其他成分？',
            paragraphs: [
              '询问宾语或状语时，常把疑问词放在一般疑问句语序之前，如 What did Ben buy? 若疑问词本身作主语，普通肯定问句无需额外加 do，如 Who bought the book?',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: 'Wh- 疑问词前置',
              slots: [
                { id: 'wh', label: '疑问词', value: m(s, 'wh').split(' ')[0], raised: true, highlight: 'coral', pin: '句首聚焦' },
                { id: 'aux', label: '助动词', value: m(s, 'aux').toLowerCase(), raised: true, highlight: 'dark' },
                { id: 'subj', label: '主语', value: m(s, 'subj').toLowerCase(), raised: true, highlight: 'teal' },
                { id: 'verb', label: '谓语部分', value: m(s, 'wh').split(' ').slice(3).join(' '), raised: true, highlight: 'none' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('whRule'), op(' = '), val('Wh-word + Aux + Subject + V₁?')),
              line(kw('whResult'), op(' → '), val(m(s, 'wh'))),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '特殊疑问句', value: m(s, 'wh'), highlight: true, changed: true },
              { key: '一般疑问句', value: `${m(s, 'aux')} ${m(s, 'subj').toLowerCase()} ${m(s, 'verbBase').split(' ')[0]} ${m(s, 'obj')}?` },
              { key: '否定句', value: m(s, 'neg') },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ch03',
    level: 'beginner',
    number: '03',
    title: '四大基础时态',
    lessons: [
      {
        slug: 'present-simple',
        level: 'beginner',
        title: '一般现在时与三单变形',
        subtitle: '习惯惯性时间轴 + 第三人称单数词尾拼写',
        sampleIds: ['ps-play', 'ps-study', 'ps-watch'],
        steps: [
          {
            shortLabel: '时间轴惯性',
            tag: 'Step 1 · Habitual Timeline',
            title: '横跨过去、现在、未来的经常性动作',
            paragraphs: [
              '一般现在时并非只指“此时此刻”，而是表达<span class="inline-coral">反复出现的习惯、规律或客观真理</span>，时间跨度覆盖过去、现在与未来。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: `一般现在时 · ${m(s, 'marker')}`,
              timeline: {
                focusPoint: 0,
                range: [-1.4, 1.4],
                style: 'wave',
                label: m(s, 'marker'),
                auxFormula: 'S + V / V-(e)s',
                result: s.targetSentence,
                note: '周期性习惯或真理，覆盖 Past → Now → Future',
              },
            }),
            buildFormula: (s) => [
              line(kw('habitual'), op(' → '), plain('Past ⋯ Now ⋯ Future')),
              line(kw('if '), plain('3rdSingular(he/she/it)'), op(' → '), val(`${m(s, 'baseV')} → ${m(s, 'v3rd')}`)),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '主语', value: m(s, 'subj') },
              { key: '时间标志词', value: m(s, 'marker'), highlight: true },
              { key: '动词三单', value: m(s, 'v3rd') },
            ],
          },
          {
            shortLabel: '三单词尾拼接',
            tag: 'Step 2 · 3rd Person -s/-es',
            title: '第三人称单数词尾四大变形规则',
            paragraphs: [
              '主语为第三人称单数（he / she / it / 单数名词）时，肯定句谓语动词需加词尾：<span class="inline-coral">-s</span>、<span class="inline-coral">-es</span> 或 <span class="inline-coral">-ies</span>。',
            ],
            activeLines: [2],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: `词尾规律 · ${m(s, 'v3rd')}`,
              matrix: {
                title: '一般现在时三单动词拼写规则',
                tiles: [
                  { endings: '一般 / 元音+y 结尾', target: '+ s', example: 'play → plays / work → works', active: m(s, 'baseV') === 'play', tag: '最常见' },
                  { endings: '辅音 + y 结尾', target: '去 y 改 ies', example: 'study → studies / try → tries', active: m(s, 'baseV') === 'study', tag: '变体' },
                  { endings: '如 watch / fix / go', target: '+ es', example: 'watch → watches / go → goes', active: m(s, 'baseV') === 'watch', tag: '加 es' },
                  { endings: '特殊动词 have', target: 'has', example: 'She has a plan.', active: false, tag: '特例' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('baseVerb'), op(' = '), val(m(s, 'baseV'))),
              line(kw('apply3rdRule'), op('() → '), val(m(s, 'v3rd')), com(`  // ${m(s, 'rule')}`)),
              line(kw('result'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '动词原形', value: m(s, 'baseV') },
              { key: '三单形式', value: m(s, 'v3rd'), highlight: true, changed: true },
              { key: '拼写规则', value: m(s, 'rule') },
            ],
          },
          {
            shortLabel: '完整句子组装',
            tag: 'Step 3 · Sentence',
            title: '积木组装与朗读验证',
            paragraphs: [
              '将主语、三单动词、宾语与时间标志词依次落槽，组成完整的一般现在时陈述句。',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '一般现在时组装完成',
              slots: [
                { id: 's', label: '三单主语', value: m(s, 'subj'), raised: true, highlight: 'teal' },
                { id: 'v', label: '谓语和宾语', value: m(s, 'v3rd') + ' ' + m(s, 'object'), raised: true, highlight: 'coral', pin: m(s, 'rule').slice(0, 10) },
                { id: 'm', label: '频率状语', value: m(s, 'marker'), raised: true, highlight: 'dark' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('subject'), op(' + '), kw('V-(e)s'), op(' + '), kw('Marker')),
              line(val(m(s, 'subj')), plain(' + '), val(m(s, 'v3rd')), plain(' + '), val(m(s, 'marker'))),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'present-continuous',
        level: 'beginner',
        title: '现在进行时与 -ing 拼写',
        subtitle: 'be + V-ing 动态进行区间与双写/去e规则',
        sampleIds: ['pc-read', 'pc-write', 'pc-run'],
        steps: [
          {
            shortLabel: '此刻进行区间',
            tag: 'Step 1 · Action in Progress',
            title: '聚焦“此刻正在发生”的动态波浪',
            paragraphs: [
              '现在进行时由 <span class="inline-coral">am / is / are + V-ing</span> 构成，在时间轴上表现为跨越 Now 点的动态持续区间。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: '现在进行时 · Right Now',
              timeline: {
                focusPoint: 0,
                range: [-0.45, 0.45],
                style: 'wave',
                label: 'Now (进行中)',
                auxFormula: `${m(s, 'be')} + ${m(s, 'ving')}`,
                result: s.targetSentence,
                note: '动作在说话瞬间正在持续进行，尚未结束',
              },
            }),
            buildFormula: (s) => [
              line(kw('tense'), op(' = '), plain('Present Continuous')),
              line(kw('formula'), op(' = '), val(`${m(s, 'be')} + ${m(s, 'ving')}`)),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '助动词 be', value: m(s, 'be'), highlight: true },
              { key: '现在分词', value: m(s, 'ving') },
              { key: '时间信号', value: 'now / at the moment / right now' },
            ],
          },
          {
            shortLabel: '-ing 拼写规则',
            tag: 'Step 2 · V-ing Spelling',
            title: '直加 / 去哑音 e / 重读闭音节双写',
            paragraphs: [
              '多数动词直接加 -ing。末尾不发音的 e 通常去掉，see 则写 seeing。重读末音节以一个短元音字母加一个辅音字母结尾时常双写末字母，如 run → running，但 w、x、y 通常不双写，如 fix → fixing。',
            ],
            activeLines: [2],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: `分词拼写 · ${m(s, 'ving')}`,
              matrix: {
                title: '现在分词 V-ing 拼写规则矩阵',
                tiles: [
                  { endings: '一般词尾', target: '+ ing', example: 'read → reading', active: m(s, 'baseV') === 'read', tag: '直接加' },
                  { endings: '以不发音 e 结尾', target: '去 e + ing', example: 'write → writing / make → making', active: m(s, 'baseV') === 'write', tag: '去 e' },
                  { endings: '重读闭音节 (辅+元+辅)', target: '双写尾字母 + ing', example: 'run → running / swim → swimming', active: m(s, 'baseV') === 'run', tag: '双写' },
                  { endings: '以 ie 结尾', target: '变 ie 为 y + ing', example: 'lie → lying / die → dying', active: false, tag: '特例' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('baseVerb'), op(' = '), val(m(s, 'baseV'))),
              line(kw('makeVing'), op('() → '), val(m(s, 'ving')), com(`  // ${m(s, 'rule')}`)),
              line(kw('combine'), op(' → '), val(`${m(s, 'subj')} ${m(s, 'be')} ${m(s, 'ving')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '原形', value: m(s, 'baseV') },
              { key: 'V-ing 形式', value: m(s, 'ving'), highlight: true, changed: true },
              { key: '拼写规则', value: m(s, 'rule') },
            ],
          },
          {
            shortLabel: '缺 be 陷阱警示',
            tag: 'Step 3 · No Bare V-ing',
            title: '绝不能漏掉助动词 be！',
            paragraphs: [
              '中式英语最常见错误是写成 <span class="inline-en">She reading a book (×)</span>。单独的 V-ing 不能作谓语，必须有 <span class="inline-coral">am / is / are</span> 支撑！',
            ],
            note: {
              label: '状态动词提示',
              text: 'know, like, want, belong 等表示心理/归属的静态动词通常不用于进行时。',
            },
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '双引擎协作：be + V-ing',
              slots: [
                { id: 's', label: '主语', value: m(s, 'subj'), raised: true, highlight: 'teal' },
                { id: 'be', label: '助动词(必选)', value: m(s, 'be'), raised: true, highlight: 'coral', pin: '不可省略' },
                { id: 'ving', label: '现在分词', value: m(s, 'ving'), raised: true, highlight: 'dark' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('mustHaveBe'), op(' → '), val(`${m(s, 'subj')} + ${m(s, 'be')} + ${m(s, 'ving')}`)),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'past-future-simple',
        level: 'beginner',
        title: '一般过去时与一般将来时',
        subtitle: '规则 -ed / 不规则过去式 与 will vs be going to',
        sampleIds: ['pf-visited', 'pf-wrote'],
        steps: [
          {
            shortLabel: '过去时间锚点',
            tag: 'Step 1 · Past Simple',
            title: '一般过去时表达过去的事件或状态',
            paragraphs: [
              '一般过去时表示在过去某个明确时间点发生并已彻底结束的动作，常与 <span class="inline-en">yesterday / last year / ago</span> 连用。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: `一般过去时 · ${m(s, 'pastMarker')}`,
              timeline: {
                focusPoint: -1,
                style: 'point',
                label: m(s, 'pastMarker'),
                auxFormula: `S + ${m(s, 'pastV')}`,
                result: `${m(s, 'subj')} ${m(s, 'pastV')} ... (${m(s, 'pastMarker')})`,
                note: '动作发生并终止于过去某一点，与现在无直接延续',
              },
            }),
            buildFormula: (s) => [
              line(kw('pastSimple'), op(' → '), val(`${m(s, 'subj')} + ${m(s, 'pastV')}`), com(` (${m(s, 'pastMarker')})`)),
              line(kw('futureWill'), op(' → '), val(`${m(s, 'subj')} + will + V₁`)),
              line(kw('futurePlan'), op(' → '), val(`${m(s, 'subj')} + ${m(s, 'futureV')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '过去式', value: m(s, 'pastV'), highlight: true },
              { key: '过去标志词', value: m(s, 'pastMarker') },
              { key: '将来形式', value: m(s, 'futureV') },
            ],
          },
          {
            shortLabel: 'will vs be going to',
            tag: 'Step 2 · Future Split',
            title: '临时决定用 will，早有计划/迹象用 be going to',
            paragraphs: [
              '指向将来（<span class="inline-en">tomorrow / next year</span>）有两大常用表达：说话瞬间临时起意或客观预测用 <span class="inline-coral">will + V₁</span>；提前计划好或有明显征兆用 <span class="inline-coral">be going to + V₁</span>。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '一般将来时双路径',
              classify: {
                cards: [
                  { title: 'will + 动词原形', example: 'I will help you!', reading: '临时决定 / 承诺 / 预测', rule: '无主语人称变化', active: m(s, 'futureV').startsWith('will') },
                  { title: 'be going to + 原形', example: 'It is going to rain.', reading: '事先计划 / 眼前征兆', rule: '随主语变 am/is/are', active: m(s, 'futureV').includes('going') },
                ],
                footer: '两者都接动词原形 (V₁)，绝不再加 -s 或 -ed',
              },
            }),
            buildFormula: (s) => [
              line(kw('pastSimple'), op(' → '), val(m(s, 'pastV'))),
              line(kw('spontaneousFuture'), op(' → '), plain('will + V₁')),
              line(kw('plannedFuture'), op(' → '), val(m(s, 'futureV'))),
            ],
            buildBreakdown: (s) => [
              { key: '将来结构', value: m(s, 'futureV'), highlight: true, changed: true },
              { key: '将来场景', value: m(s, 'futureMarker') },
              { key: '目标例句', value: s.targetSentence },
            ],
          },
          {
            shortLabel: '时间轴对称对比',
            tag: 'Step 3 · Future Anchor',
            title: '将时间锚点推进到未来 (t > 0)',
            paragraphs: [
              '对比一般过去时（t = -1）与一般将来时（t = +1），两者的动词结构都只负责把动作定位在“过去”或“将来”的单点上。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: '一般将来时 · t > 0',
              timeline: {
                focusPoint: 1,
                style: 'point',
                label: m(s, 'futureMarker'),
                auxFormula: m(s, 'futureV'),
                result: `${m(s, 'subj')} ${m(s, 'futureV')} ...`,
                note: s.meaningZh,
              },
            }),
            buildFormula: (s) => [
              line(kw('past'), op(' ← '), val(m(s, 'pastV'))),
              line(kw('future'), op(' → '), val(m(s, 'futureV'))),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '对比句子', value: s.targetSentence, highlight: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  /* ========================================================================
     STAGE 2: INTERMEDIATE (Ch04 - Ch06)
     ======================================================================== */
  {
    id: 'ch04',
    level: 'intermediate',
    number: '04',
    title: '完成时与进阶时态拼图',
    lessons: [
      {
        slug: 'present-perfect',
        level: 'intermediate',
        title: '现在完成时 vs 一般过去时',
        subtitle: 'have/has + done 的“过去到现在的桥梁”本质',
        sampleIds: ['pp-finish', 'pp-live'],
        steps: [
          {
            shortLabel: '过去到现在的桥',
            tag: 'Step 1 · Bridge to Now',
            title: '现在完成时连接“过去动作”与“现在结果”',
            paragraphs: [
              '很多学习者把现在完成时当成“过去发生的事”。其实它的核心落脚点在<span class="inline-coral">现在</span>：过去做了某事，所以<strong>现在</strong>处于某种结果或状态中。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: `现在完成时 · ${m(s, 'aux')} + ${m(s, 'v3').split(' ')[0]}`,
              timeline: {
                focusPoint: 0,
                range: [-1.2, 0],
                style: 'bridge',
                label: '影响/持续至 Now',
                auxFormula: `have/has + V₃ (${m(s, 'aux')} ${m(s, 'v3').split(' ')[0]})`,
                result: s.targetSentence,
                note: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('presentPerfect'), op(' = '), val(`${m(s, 'aux')} + ${m(s, 'v3')}`)),
              line(kw('timeline'), op(' = '), plain('Past ──────▶ Now (Result/State)')),
              line(kw('forbid'), op('('), val('yesterday / in 2020'), op(') → '), plain('use Past Simple!')),
            ],
            buildBreakdown: (s) => [
              { key: '助动词', value: m(s, 'aux') },
              { key: '过去分词 (V₃)', value: m(s, 'v3'), highlight: true },
              { key: '一般过去对比', value: m(s, 'pastContrast') },
            ],
          },
          {
            shortLabel: '时间与起点',
            tag: 'Step 2 · Trap Alert',
            title: '区分过去的发生时间和延续至今的起点',
            paragraphs: [
              '说清某事发生在已经结束的过去时段时，通常用一般过去时，如 I finished it yesterday. 但 since yesterday 指从昨天到现在，可以和现在完成时搭配。',
            ],
            note: {
              label: '中式英语重灾区',
              text: 'I have felt ill since yesterday. 这里 yesterday 是 since 的起点，不是给一次完成的动作标注日期。',
            },
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: '完成时 vs 一般过去时界限',
              matrix: {
                title: '时间状语分水岭',
                tiles: [
                  { endings: 'yesterday / ago / in 2020', target: '一般过去时', example: m(s, 'pastContrast'), active: false, tag: '纯过去点' },
                  { endings: 'already / yet / so far', target: '现在完成时', example: s.targetSentence, active: true, tag: '影响现在' },
                  { endings: 'since + 过去点', target: 'have/has + V₃', example: 'since 2020 / since this morning', active: true, tag: '持续至今' },
                  { endings: 'for + 一段时间', target: 'have/has + V₃', example: 'for three years', active: true, tag: '时长' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('presentPerfect'), op(' → '), val(s.targetSentence)),
              line(kw('pastSimple'), op(' → '), val(m(s, 'pastContrast'))),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '完成时例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '过去时对比', value: m(s, 'pastContrast') },
              { key: '核心禁区', value: m(s, 'rule') },
            ],
          },
          {
            shortLabel: '延续性动词规则',
            tag: 'Step 3 · Durative Verbs',
            title: 'for 表时长，since 表起点',
            paragraphs: [
              '若强调持续拥有，通常说 I have had this bike for a year. 单次购买说 I bought it a year ago. 短动作也可以反复发生，如 I have bought three books since Monday. 一段时间内没有发生也可以说 I haven’t seen her for weeks.',
            ],
            activeLines: [1, 2],
            buildStage: () => ({
              mode: 'strip',
              badge: '瞬间动词 → 延续状态转换',
              slots: [
                { id: 'v1', label: '瞬间动作(禁用for)', value: 'bought / left', raised: true, highlight: 'amber', pin: '瞬间' },
                { id: 'eq', label: '转换', value: '→', raised: false },
                { id: 'v2', label: '延续状态(配for/since)', value: 'have had / been away', raised: true, highlight: 'teal', pin: '可延续' },
              ],
              arrow: { from: 0, to: 2, label: '替换成延续动词' },
            }),
            buildFormula: (s) => [
              line(kw('momentary'), op(' → '), plain('buy / arrive / die  (single event)')),
              line(kw('durative'), op(' → '), val('have / be here / be dead  (+ for/since)')),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'past-perfect-cont',
        level: 'intermediate',
        title: '过去进行时与过去完成时',
        subtitle: '“过去的过去”双时间锚点与过去背景动作',
        sampleIds: ['ppc-leave', 'ppc-read'],
        steps: [
          {
            shortLabel: '过去的过去',
            tag: 'Step 1 · Past of the Past',
            title: '寻找“过去参照点”与更早发生的动作',
            paragraphs: [
              '过去完成时（<span class="inline-coral">had + V₃</span>）不会凭空出现，它需要一个<strong>过去参照点</strong>（如 <span class="inline-en">before we arrived</span>），表示在此之前已经完成。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: '过去完成时 · Past Perfect (t = -2 → -1)',
              timeline: {
                focusPoint: -1.7,
                range: [-1.7, -0.9],
                style: 'bridge',
                label: '更早发生 (had + V₃)',
                auxFormula: 'had + V₃ (Past Perfect)',
                result: m(s, 'hadV3'),
                note: `参照锚点：${m(s, 'pastAnchor')}`,
              },
            }),
            buildFormula: (s) => [
              line(kw('earlierPast'), op(' = '), val('had + V₃'), com('  // 先发生 (t = -2)')),
              line(kw('pastAnchor'), op(' = '), val(m(s, 'pastAnchor')), com('  // 后发生 (t = -1)')),
              line(kw('pastContinuous'), op(' = '), val('was/were + V-ing')),
            ],
            buildBreakdown: (s) => [
              { key: '先发生 (had done)', value: m(s, 'hadV3'), highlight: true },
              { key: '过去参照点', value: m(s, 'pastAnchor') },
              { key: '核心法则', value: m(s, 'rule') },
            ],
          },
          {
            shortLabel: '过去背景进行时',
            tag: 'Step 2 · Background Action',
            title: '长动作正在进行 (was doing)，短动作切入 (did)',
            paragraphs: [
              '过去进行时（<span class="inline-coral">was / were + V-ing</span>）常描绘故事背景：“当某件短动作发生时，另一个长动作正在持续进行”。',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'timeline',
              badge: '过去进行时 · Past Continuous',
              timeline: {
                focusPoint: -1,
                range: [-1.5, -0.5],
                style: 'wave',
                label: '当时正在进行',
                auxFormula: 'was/were + V-ing',
                result: m(s, 'continuousSentence'),
                note: m(s, 'wasVing'),
              },
            }),
            buildFormula: (s) => [
              line(kw('background'), op(' → '), val(m(s, 'wasVing'))),
              line(kw('interruption'), op(' → '), val(m(s, 'pastAnchor'))),
              line(kw('result'), op(' → '), val(m(s, 'continuousSentence'))),
            ],
            buildBreakdown: (s) => [
              { key: '进行背景', value: m(s, 'wasVing'), highlight: true, changed: true },
              { key: '切入点', value: m(s, 'pastAnchor') },
              { key: '中文释义', value: m(s, 'continuousZh') },
            ],
          },
          {
            shortLabel: '时间先后对比',
            tag: 'Step 3 · Sequence Check',
            title: '同时进行 vs 一先一后',
            paragraphs: [
              '强调在过去某时之前已经发生，可用过去完成时。强调当时正在进行，用过去进行时。按时间顺序讲述两个先后发生的事件，也可以都用一般过去时，如 I came home and ate dinner.',
            ],
            activeLines: [1, 3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '过去双时态精准区分',
              classify: {
                cards: [
                  { title: '过去完成时 had done', example: 'had left before we arrived', reading: '一先一后 · 先完成', rule: 't = -2 早于 t = -1', active: s.id === 'ppc-leave' },
                  { title: '过去进行时 was doing', example: 'was reading when you called', reading: '长短交织 · 正进行', rule: 't = -1 正在持续', active: s.id === 'ppc-read' },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('completedBefore'), op(' → '), plain('had + V₃')),
              line(kw('inProgressAt'), op(' → '), plain('was/were + V-ing')),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'tense-system-map',
        level: 'intermediate',
        title: '时态与体的 16 格学习表',
        subtitle: '4 时间 × 4 体的助动词积木拼装引擎',
        sampleIds: ['tsm-build', 'tsm-write'],
        steps: [
          {
            shortLabel: '时间 × 体积木',
            tag: 'Step 1 · Time and aspect',
            title: '用四个时间视角和四组形式整理常见表达',
            paragraphs: [
              '这张表是学习工具。英语动词有现在和过去的限定形式，表达未来可用 will、be going to 或现在时。进行和完成可以叠加。would 也有假设等用法，需结合语境判断。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '助动词链式拼装槽',
              slots: [
                { id: 'time', label: '1. 时间槽', value: m(s, 'timeAux').split(' ')[0], raised: true, highlight: 'coral', pin: '定时间' },
                { id: 'perf', label: '2. 完成槽', value: 'have', raised: true, highlight: 'teal', pin: '后接过去分词' },
                ...(s.id === 'tsm-build' ? [{ id: 'cont', label: '进行助动词', value: 'been', raised: true, highlight: 'dark' as const, pin: '后接现在分词' }] : []),
                { id: 'verb', label: '实义动词', value: m(s, 'combined').split(' ').pop()!, raised: true, highlight: 'none' },
              ],
              arrow: { from: 1, to: 2, label: '前一个助动词决定后一个词形' },
            }),
            buildFormula: (s) => [
              line(kw('tense'), op(' = '), plain('TimeAux + [have + V₃] + [be + V-ing]')),
              line(kw('chain'), op(' → '), val(m(s, 'combined'))),
              line(com(`// ${s.targetSentence}`)),
            ],
            buildBreakdown: (s) => [
              { key: '时间助动词', value: m(s, 'timeAux'), highlight: true },
              { key: '完成体块', value: m(s, 'perfAux') },
              { key: '进行体块', value: m(s, 'contAux') },
              { key: '拼装结果', value: m(s, 'combined'), changed: true },
            ],
          },
          {
            shortLabel: '向右传递链',
            tag: 'Step 2 · Domino Chain',
            title: '多米诺骨牌法则：前词决定后词形态',
            paragraphs: [
              '为什么完成进行时是 <span class="inline-coral">will have been building</span>？因为 <span class="inline-en">will</span> 要求后面接原形 <span class="inline-en">have</span>；<span class="inline-en">have</span> 要求后面接过去分词 <span class="inline-en">been</span>；<span class="inline-en">be</span> 要求后面接 <span class="inline-en">-ing</span>！',
            ],
            note: {
              label: '常见顺序',
              text: '记住顺序：Modal(will/would) → Perfect(have) → Continuous(be) → Main Verb。',
            },
            activeLines: [2, 3],
            buildStage: () => ({
              mode: 'classify',
              badge: '助动词与后续动词形式',
              classify: {
                cards: [
                  { title: '情态 will / would', example: 'will + have / be', reading: '后必接动词原形', rule: '后接动词原形', active: true },
                  { title: '完成助动词 have', example: 'have + been / written', reading: '后必接过去分词 V₃', rule: 'be 变 been', active: true },
                  { title: '进行助动词 be', example: 'be + building / writing', reading: '后必接现在分词 V-ing', rule: '若是被动则接 V₃', active: true },
                ],
                footer: '顺序不可颠倒：Time → Perfect → Continuous → Passive → Main Verb',
              },
            }),
            buildFormula: () => [
              line(kw('will'), op(' → '), plain('V₁ (have)')),
              line(kw('have'), op(' → '), plain('V₃ (been / written)')),
              line(kw('be'), op(' → '), val('V-ing (building / writing)')),
            ],
            buildBreakdown: (s) => [
              { key: '组合公式', value: m(s, 'combined'), highlight: true },
              { key: '完整例句', value: s.targetSentence },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ch05',
    level: 'intermediate',
    number: '05',
    title: '语态与情态动词',
    lessons: [
      {
        slug: 'passive-voice',
        level: 'intermediate',
        title: '被动语态与助动词链',
        subtitle: '主宾交叉换位动画 + be + V₃ 时态变形',
        sampleIds: ['pas-letter', 'pas-bridge', 'pas-report'],
        steps: [
          {
            shortLabel: '主宾交叉换位',
            tag: 'Step 1 · S ↔ O Swap',
            title: '让原来的宾语成为被动句主语',
            paragraphs: [
              '当“谁做的”不重要或想聚焦“承受者”时，将原句<span class="inline-coral">宾语</span>前移作新主语，原主语可放在 by 后，代词用宾格，如 She → by her。无需指出执行者时可省略整个 by 短语。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `被动换位 · ${m(s, 'tense')}`,
              slots: [
                { id: 'subj', label: '新主语 (原宾语)', value: m(s, 'activeO'), raised: true, highlight: 'coral', pin: '前移聚焦' },
                { id: 'be', label: 'be 助动词', value: m(s, 'beAux'), raised: true, highlight: 'teal', pin: '承担时态' },
                { id: 'v3', label: '过去分词 V₃', value: m(s, 'v3'), raised: true, highlight: 'dark' },
                { id: 'by', label: '施动者(可省)', value: `by ${m(s, 'agent')}`, raised: false },
              ],
              arrow: { from: 3, to: 0, label: '主宾交叉换位' },
            }),
            buildFormula: (s) => [
              line(kw('active'), op(' = '), val(s.baseSentence)),
              line(kw('passive'), op(' = '), val(`${m(s, 'activeO')} + ${m(s, 'beAux')} + ${m(s, 'v3')}`)),
              line(com(`// ${s.targetSentence}`)),
            ],
            buildBreakdown: (s) => [
              { key: '原主动句', value: s.baseSentence },
              { key: '新主语', value: m(s, 'activeO'), highlight: true },
              { key: '被动核心', value: `${m(s, 'beAux')} ${m(s, 'v3')}`, changed: true },
            ],
          },
          {
            shortLabel: 'be 承担常见时态',
            tag: 'Step 2 · Tense on be',
            title: '常见 be 被动和过去分词',
            paragraphs: [
              '常见被动结构是 be + 过去分词，助动词链表示时间、体或情态，如 was built、is being built、has been built。口语中还可用 get，如 My bike got stolen.',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: '被动语态常见时态对照',
              matrix: {
                title: '助动词链与不变的过去分词',
                tiles: [
                  { endings: '一般过去时被动', target: 'was/were + V₃', example: 'was written', active: m(s, 'tense') === '一般过去时', tag: 'Past' },
                  { endings: '现在进行时被动', target: 'am/is/are + being + V₃', example: 'is being built', active: m(s, 'tense') === '现在进行时', tag: 'Continuous' },
                  { endings: '现在完成时被动', target: 'have/has + been + V₃', example: 'has been finished', active: m(s, 'tense') === '现在完成时', tag: 'Perfect' },
                  { endings: '情态/将来被动', target: 'will/can + be + V₃', example: 'will be done', active: false, tag: 'Modal' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('tense'), op(' = '), val(m(s, 'tense'))),
              line(kw('beForm'), op(' → '), val(m(s, 'beAux')), com('  // 助动词链表示时态和体')),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '所属时态', value: m(s, 'tense') },
              { key: 'be 形态', value: m(s, 'beAux'), highlight: true, changed: true },
              { key: '完整被动句', value: s.targetSentence },
            ],
          },
        ],
      },
      {
        slug: 'modals-core',
        level: 'intermediate',
        title: '情态动词核心用法',
        subtitle: 'can / may / must / should 的能力、许可与义务梯度',
        sampleIds: ['mod-must', 'mod-can'],
        steps: [
          {
            shortLabel: '情态动词形式',
            tag: 'Step 1 · Modal Rules',
            title: '无人称变化 + 后接动词原形',
            paragraphs: [
              'can、could、may、must、should 不加第三人称单数词尾。它们后面的第一个动词用原形，中间可以有 not 或副词，如 She may already know.',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '情态动词三大功能梯度',
              classify: {
                cards: [
                  { title: '能力 & 请求', example: 'can / could', reading: '能力、委婉请求', rule: 'Could you...? 最客气', active: m(s, 'modal') === 'could' },
                  { title: '许可 & 祝愿', example: 'may / might', reading: '征求许可 / 也许', rule: 'May I...? 正式礼貌', active: false },
                  { title: '义务 & 禁止', example: 'must / should', reading: '必须 / 应该', rule: 'mustn\'t = 绝对禁止', active: m(s, 'modal') === 'must' },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('modalRule'), op(' = '), plain('Subject + Modal + V₁ (no -s, no to)')),
              line(kw('focus'), op(' → '), val(`${m(s, 'modal')}  vs  ${m(s, 'negModal')}`)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '核心情态词', value: m(s, 'modal'), highlight: true },
              { key: '否定用法', value: m(s, 'negModal') },
              { key: '易错对照', value: m(s, 'altNeg') },
            ],
          },
          {
            shortLabel: '否定语义分叉',
            tag: 'Step 2 · Trap Split',
            title: 'mustn\'t (禁止) ≠ don\'t have to (不必)',
            paragraphs: [
              '在规则或指令里，mustn’t 常表示禁止。don’t have to 和 needn’t 表示没有必要，通常仍允许这样做。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '肯定与否定语义分叉',
              slots: [
                { id: 'pos', label: '肯定', value: m(s, 'modal'), raised: true, highlight: 'teal' },
                { id: 'neg1', label: '强否定', value: m(s, 'negModal').split(' ')[0], raised: true, highlight: 'amber', pin: '语义剧变' },
                { id: 'neg2', label: '替代否定', value: m(s, 'altNeg').split('(')[0].trim(), raised: true, highlight: 'coral' },
              ],
            }),
            buildFormula: (s) => [
              line(kw(s.id === 'mod-can' ? 'inability' : 'prohibit'), op(' → '), val(m(s, 'negModal'))),
              line(kw(s.id === 'mod-can' ? 'permissionOrPossibility' : 'unnecessary'), op(' → '), val(m(s, 'altNeg'))),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '例句示范', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心规则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'modals-deduction',
        level: 'intermediate',
        title: '情态动词推测与 + have done',
        subtitle: '推测的语气强弱 + 对过去的推断与悔恨',
        sampleIds: ['ded-must-have', 'ded-should-have'],
        steps: [
          {
            shortLabel: '推测语气',
            tag: 'Step 1 · Probability Ladder',
            title: '根据证据表达确信、可能和排除',
            paragraphs: [
              'must 常表示根据证据推断极有可能，may、might、could 表示存在可能，can’t 常表示说话人认为不可能。这些词没有固定的概率值。may not 表示可能不，和 can’t 的语气不同。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: '情态动词推测强度矩阵',
              matrix: {
                title: '情态动词推测与评价（对现在 vs 对过去）',
                tiles: [
                  { endings: 'must (强推断)', target: 'must be / must have V₃', example: 'He must have missed the bus.', active: m(s, 'modal') === 'must have', tag: '肯定推测' },
                  { endings: 'may / might (可能)', target: 'may/might have V₃', example: 'She may have left early.', active: false, tag: '委婉推测' },
                  { endings: 'can\'t / couldn\'t (排除)', target: 'can\'t/couldn\'t have V₃', example: 'He couldn\'t have done that!', active: false, tag: '否定推测' },
                  { endings: 'should / ought to (评价)', target: 'should have V₃', example: 'I should have studied harder.', active: m(s, 'modal') === 'should have', tag: '本该而未做' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('pastDeduction'), op(' = '), val(`${m(s, 'modal')} + ${m(s, 'v3')}`)),
              line(kw('negative'), op(' = '), val(m(s, 'negForm'))),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '情态 + have', value: m(s, 'modal'), highlight: true },
              { key: '过去分词', value: m(s, 'v3') },
              { key: '反面对比', value: m(s, 'negForm') },
            ],
          },
          {
            shortLabel: '回溯过去 have done',
            tag: 'Step 2 · Past Backshift',
            title: '把时间指针拉回过去：Modal + have + V₃',
            paragraphs: [
              '情态动词本身没有过去分词变化，因此要表达对“过去事情”的推断或遗憾，就在情态动词后面挂上 <span class="inline-coral">have + 过去分词 (V₃)</span>！',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `回溯过去 · ${m(s, 'modal')} ${m(s, 'v3')}`,
              slots: [
                { id: 'subj', label: '主语', value: m(s, 'subj'), raised: true, highlight: 'teal' },
                { id: 'mod', label: '情态+have', value: m(s, 'modal'), raised: true, highlight: 'coral', pin: '回溯过去' },
                { id: 'v3', label: '过去分词', value: m(s, 'v3'), raised: true, highlight: 'dark' },
              ],
              arrow: { from: 1, to: 2, label: 'have 锁定完成过去态' },
            }),
            buildFormula: (s) => [
              line(kw('structure'), op(' = '), plain('Subject + '), val(m(s, 'modal')), plain(' + '), val(m(s, 'v3'))),
              line(kw('output'), op(' → '), val(s.targetSentence)),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '规则提醒', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ch06',
    level: 'intermediate',
    number: '06',
    title: '并列句与三大从句',
    lessons: [
      {
        slug: 'compound-noun-clause',
        level: 'intermediate',
        title: '并列句与名词性从句',
        subtitle: 'FANBOYS 并列连词与主语/宾语/表语/同位语从句',
        sampleIds: ['nc-what', 'nc-that'],
        steps: [
          {
            shortLabel: '主干槽位识别',
            tag: 'Step 1 · Clause as Noun',
            title: '把一整句话塞进“名词槽位”',
            paragraphs: [
              '并列句用 <span class="inline-en">FANBOYS</span>（for/and/nor/but/or/yet/so）平级连接两句话；而<span class="inline-coral">名词性从句</span>则是把完整句子打包当成一个名词，充当主语、宾语、表语或同位语。',
            ],
            activeLines: [1],
            buildStage: (s) => {
              const toks = m(s, 'clauseTokens').split(' | ').map((t, idx) => ({
                role: idx === 0 ? 'S' : idx === 1 ? 'V' : 'O',
                text: t,
              }));
              return {
                mode: 'tree',
                badge: `句法树 · ${m(s, 'role')}`,
                tree: {
                  mainClause: [
                    { id: 'slot', role: s.id === 'nc-what' ? '主语槽' : '主语 The news', text: s.id === 'nc-what' ? '[ 从句充当 ]' : 'The news', active: true },
                    { id: 'mv', role: '主句谓语', text: m(s, 'mainVerb') },
                    { id: 'mo', role: '宾/表语', text: m(s, 'mainObj') },
                  ],
                  connector: m(s, 'connector'),
                  subClause: {
                    attachToIndex: 0,
                    label: m(s, 'role'),
                    tokens: toks,
                    highlight: 'coral',
                  },
                },
              };
            },
            buildFormula: (s) => [
              line(kw('connector'), op(' = '), val(m(s, 'connector'))),
              line(kw('clauseRole'), op(' → '), val(m(s, 'role'))),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '引导词', value: m(s, 'connector'), highlight: true },
              { key: '从句成分', value: m(s, 'role') },
              { key: '主句谓语', value: `${m(s, 'mainVerb')} ${m(s, 'mainObj')}` },
            ],
          },
          {
            shortLabel: 'that vs what',
            tag: 'Step 2 · Connector Test',
            title: 'that 引出内容，what 可充当句中成分',
            paragraphs: [
              '在 I know that she bought a book. 中，that 引出陈述内容，在从句中不作宾语。What she bought was expensive. 中，what 指她买的东西，作 bought 的宾语。选词还要看意思，如 I wonder whether she came. 表示不确定她是否来了。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: 'that vs what 黄金对比',
              matrix: {
                title: '名词性从句两大高频引导词对比',
                tiles: [
                  { endings: 'that (纯连接词)', target: '不作成分，无实义', example: 'that we won the game (完整)', active: m(s, 'connector') === 'that', tag: '从句完整' },
                  { endings: 'what he said', target: 'what 作 said 的宾语', example: 'what he said (said 缺宾语)', active: m(s, 'connector') === 'What', tag: '从句缺成分' },
                  { endings: 'whether / if', target: '表示“是否”', example: 'Whether he comes matters.', active: false, tag: '句首用whether' },
                  { endings: '间接问句语序', target: '引导词 + S + V', example: 'Tell me where he lives.', active: true, tag: '常规语序' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('checkGap'), op('('), val(m(s, 'clauseTokens')), op(')') ),
              line(kw('select'), op(' → '), val(m(s, 'connector')), com(`  // ${m(s, 'rule')}`)),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '完整句子', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心法则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'relative-clauses',
        level: 'intermediate',
        title: '定语从句与关系词桥梁',
        subtitle: 'that / which / who / whose 与 where / when / why',
        sampleIds: ['rel-which', 'rel-where'],
        steps: [
          {
            shortLabel: '先行词挂载',
            tag: 'Step 1 · Antecedent Mount',
            title: '把定语从句挂载到“先行词”上方',
            paragraphs: [
              '定语从句紧跟在名词（<span class="inline-coral">先行词</span>）后面，像便利贴一样补充说明“什么样的……”。关系词就是连接主句先行词与从句的桥梁。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'tree',
              badge: `定语从句树 · 修饰 ${m(s, 'antecedent')}`,
              tree: {
                mainClause: [
                  { id: 'ant', role: '先行词', text: m(s, 'antecedent'), active: true },
                  { id: 'rest', role: '主句其余', text: m(s, 'mainRest') },
                ],
                connector: m(s, 'connector').split(' ')[0],
                subClause: {
                  attachToIndex: 0,
                  label: m(s, 'clauseLabel'),
                  tokens: [
                    { role: '从句主语', text: m(s, 'subS') },
                    { role: '从句谓语', text: m(s, 'subV') },
                  ],
                  highlight: 'teal',
                },
              },
            }),
            buildFormula: (s) => [
              line(kw('antecedent'), op(' = '), val(m(s, 'antecedent'))),
              line(kw('bridge'), op(' = '), val(m(s, 'connector'))),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '先行词', value: m(s, 'antecedent'), highlight: true },
              { key: '关系词', value: m(s, 'connector') },
              { key: '从句内部', value: `${m(s, 'subS')} ${m(s, 'subV')}` },
            ],
          },
          {
            shortLabel: '代词 vs 副词',
            tag: 'Step 2 · Gap Diagnosis',
            title: '看从句缺“主宾”还是缺“状语”',
            paragraphs: [
              '比较 the city which I visited 和 the city where I lived。visit 直接接地点作宾语，而 live 表示居住时通常用 in 加地点，所以第二句也可以写成 the city in which I lived。',
            ],
            note: {
              label: '限制 vs 非限制',
              text: '逗号隔开的非限制性定语从句（, which ...）不能用 that 引导！',
            },
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '关系词判定两步法',
              classify: {
                cards: [
                  { title: '关系代词 (缺主/宾)', example: 'which / that / who', reading: '在从句中作主语或宾语', rule: 'The book (which) I bought', active: s.id === 'rel-which' },
                  { title: '关系副词 (缺状语)', example: 'where / when / why', reading: '从句主谓宾已完整', rule: 'the city where I grew up', active: s.id === 'rel-where' },
                  { title: '所属关系 (缺定语)', example: 'whose + 名词', reading: '表示“…的”', rule: 'the boy whose bike...', active: false },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('if '), plain('missing S/O'), op(' → '), val('that / which / who')),
              line(kw('if '), plain('missing Adv'), op(' → '), val('where / when / why')),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心辨析', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'adverbial-clauses',
        level: 'intermediate',
        title: '状语从句挂载与主将从现',
        subtitle: '时间 / 条件（主将从现）/ 让步 / 原因 / 结果',
        sampleIds: ['adv-if', 'adv-although'],
        steps: [
          {
            shortLabel: '主从句挂载',
            tag: 'Step 1 · Subordination',
            title: '从属连词带领从句修饰整个主句',
            paragraphs: [
              '状语从句通过 <span class="inline-coral">when / if / although / because</span> 等连词，说明主句动作发生的时间、条件、让步或原因。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'tree',
              badge: `状语从句 · ${m(s, 'connector')}`,
              tree: {
                mainClause: [
                  { id: 'ms', role: '主句主语', text: m(s, 'mainS'), active: true },
                  { id: 'mv', role: '主句谓语', text: m(s, 'mainV'), active: true },
                ],
                connector: m(s, 'connector'),
                subClause: {
                  attachToIndex: 1,
                  label: m(s, 'clauseLabel'),
                  tokens: [
                    { role: '从句主语', text: m(s, 'subS') },
                    { role: '从句谓语', text: m(s, 'subV') },
                  ],
                  highlight: 'coral',
                },
              },
            }),
            buildFormula: (s) => [
              line(kw('subordinator'), op(' = '), val(m(s, 'connector'))),
              line(kw('mainClause'), op(' = '), val(`${m(s, 'mainS')} ${m(s, 'mainV')}`)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '从属连词', value: m(s, 'connector'), highlight: true },
              { key: '从句谓语', value: m(s, 'subV') },
              { key: '主句谓语', value: m(s, 'mainV') },
            ],
          },
          {
            shortLabel: '时间与条件',
            tag: 'Step 2 · Golden Rules',
            title: '用时间或条件从句谈未来',
            paragraphs: [
              '谈论未来事件时，时间从句和开放条件从句常用现在形式。主句可用 will、其他情态动词或祈使句，如 Call me when you arrive. 在 I wonder when he will arrive. 中，when 引出的是间接问句。',
              '在同一对分句间，标准英语通常不把 although 和 but 或 because 和 so 成对使用。它们可以在同一句中分别连接不同层次的内容。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: '状语从句常见模式',
              matrix: {
                title: '状语从句必考避坑规则',
                tiles: [
                  { endings: '条件 / 时间状语从句', target: '常见搭配：will + 现在时从句', example: 'If it rains, we will stay home.', active: s.id === 'adv-if', tag: '主将从现' },
                  { endings: '让步状语从句', target: 'although ≠ but', example: 'Although it rained, we went out.', active: s.id === 'adv-although', tag: '二选一' },
                  { endings: '原因状语从句', target: 'because ≠ so', example: 'Because I was tired, I slept early.', active: false, tag: '二选一' },
                  { endings: '结果状语从句', target: 'so + adj. + that ...', example: 'so tired that I fell asleep', active: false, tag: '程度结果' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('ifTimeRule'), op(' → '), plain('Main(will) + Sub(Present)')),
              line(kw('noDouble'), op(' → '), plain('although ≠ but  |  because ≠ so')),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心法则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  /* ========================================================================
     STAGE 3: ADVANCED (Ch07 - Ch09)
     ======================================================================== */
  {
    id: 'ch07',
    level: 'advanced',
    number: '07',
    title: '非谓语动词体系',
    lessons: [
      {
        slug: 'infinitive-to-do',
        level: 'advanced',
        title: '动词不定式 to do 体系',
        subtitle: '主/宾/定/状功能与逻辑主语 for/of sb. to do',
        sampleIds: ['inf-purpose', 'inf-logic'],
        steps: [
          {
            shortLabel: '不定式的作用',
            tag: 'Step 1 · Non-finite Role',
            title: '并列动作和目的不定式有什么区别？',
            paragraphs: [
              'He opened the door and walked outside. 两个并列的动词短语共用主语 He。换成 He opened the door to let the cat in. 时，to let the cat in 说明开门的目的。另一些不定式由前面的词决定，如 want to leave。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'tree',
              badge: '不定式模块挂载',
              tree: {
                mainClause: [
                  { id: 'ms', role: '主语', text: m(s, 'mainS'), active: true },
                  { id: 'mv', role: '主干谓语', text: m(s, 'mainV') },
                ],
                connector: m(s, 'connector'),
                subClause: {
                  attachToIndex: 1,
                  label: '不定式短语 (非谓语)',
                  tokens: [
                    { role: '不定式', text: m(s, 'phraseV') },
                    { role: '宾语', text: m(s, 'phraseO') },
                  ],
                  highlight: 'coral',
                },
              },
            }),
            buildFormula: (s) => [
              line(kw('mainPredicate'), op(' = '), val(`${m(s, 'mainS')} ${m(s, 'mainV')}`)),
              line(kw('infinitive'), op(' = '), val(`${m(s, 'connector')} ${m(s, 'phraseV')} ${m(s, 'phraseO')}`)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '主干谓语', value: m(s, 'mainV') },
              { key: '连接/逻辑主语', value: m(s, 'connector'), highlight: true },
              { key: '不定式动作', value: `${m(s, 'phraseV')} ${m(s, 'phraseO')}` },
            ],
          },
          {
            shortLabel: 'for sb. vs of sb.',
            tag: 'Step 2 · Logical Subject',
            title: '事物的属性用 for，人的品质用 of',
            paragraphs: [
              '在 <span class="inline-en">It is + adj. + ___ sb. to do</span> 句型中：形容词评价“事情本身”（important, easy, necessary）用 <span class="inline-coral">for sb.</span>；评价“人的性格品质”（kind, wise, careless）用 <span class="inline-coral">of sb.</span>。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: 'to do 高频句式与逻辑主语',
              classify: {
                cards: [
                  { title: '目的状语 to do', example: 'got up early to catch...', reading: '表“为了…”或将要发生', rule: '也可放句首：To catch...', active: s.id === 'inf-purpose' },
                  { title: 'for sb. to do', example: 'important for us to learn', reading: '形容词修饰“这件事”', rule: 'easy / hard / necessary', active: s.id === 'inf-logic' },
                  { title: 'of sb. to do', example: 'kind of you to help', reading: '形容词修饰“这个人”', rule: 'kind / wise / polite / silly', active: false },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('aboutThing'), op(' → '), plain('It is + adj. + '), val('for sb.'), plain(' + to do')),
              line(kw('aboutPerson'), op(' → '), plain('It is + adj. + '), val('of sb.'), plain(' + to do')),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心辨析', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'participles-gerund',
        level: 'advanced',
        title: '动名词、现在分词与过去分词',
        subtitle: 'to do / doing / done 三态主被动与情感分词对比',
        sampleIds: ['part-bridge', 'part-interest'],
        steps: [
          {
            shortLabel: '非谓语三态对比',
            tag: 'Step 1 · 3 Non-finites',
            title: '从形式和句法作用辨认非谓语动词',
            paragraphs: [
              '先看这个形式在句中的作用。to do 可说明目的，也可补充动词的意义。-ing 形式可作主语或修饰名词。过去分词常有被动含义，但 fallen leaves 指已经落下的树叶，并没有被动含义。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '非谓语动词三形式对比台',
              classify: {
                cards: [
                  { title: '不定式 to do', example: 'a bridge to be built', reading: '尚未发生 / 将来 / 目的', rule: '未做之事', active: false },
                  { title: '现在分词 V-ing', example: m(s, 'activeExample'), reading: '主动关系 / 正在进行', rule: '或作动名词充当主/宾', active: s.id === 'part-interest' },
                  { title: '过去分词 V₃', example: s.id === 'part-interest' ? 'an excited child' : 'a bridge built in 1990', reading: '被动关系 / 已经完成', rule: s.id === 'part-interest' ? '感到兴奋的' : '桥是被建造的', active: s.id === 'part-bridge' },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('activeOrOngoing'), op(' → '), val('V-ing')),
              line(kw('passiveOrDone'), op(' → '), val('V₃')),
              line(kw('example'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '中心名词/主语', value: m(s, 'headNoun') },
              { key: '分词形态', value: m(s, 'participle'), highlight: true },
              { key: '主动/动名词例', value: m(s, 'activeExample') },
            ],
          },
          {
            shortLabel: '情感分词与动名词',
            tag: 'Step 2 · -ing vs -ed',
            title: '动名词作主宾 vs 情感分词令人/感到',
            paragraphs: [
              '动名词 <span class="inline-en">V-ing</span> 具有名词性质，可作主语或介词宾语（如 <span class="inline-en">Reading books is fun</span>）；情感类动词（excite, interest, surprise）的 <span class="inline-coral">-ing</span> 指“令人……”，<span class="inline-teal">-ed</span> 指“人感到……”。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '主被动与动名词词块',
              slots: s.id === 'part-interest' ? [
                { id: 'cause', label: '引起感受', value: 'The story is exciting.', highlight: 'teal' },
                { id: 'feeling', label: '体验感受', value: 'We feel excited.', highlight: 'coral' },
              ] : [
                { id: 'n', label: '被修饰词', value: m(s, 'headNoun'), raised: true, highlight: 'teal' },
                { id: 'p', label: '分词', value: m(s, 'participle').split('/')[0].trim(), raised: true, highlight: 'coral', pin: m(s, 'rule').slice(0, 14) },
                { id: 'g', label: '动名词对照', value: m(s, 'gerundExample').split(' (')[0], raised: false },
              ],
            }),
            buildFormula: (s) => [
              line(kw('gerund'), op(' → '), val(m(s, 'gerundExample'))),
              line(kw('participle'), op(' → '), val(s.targetSentence)),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心辨析', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'absolute-construction',
        level: 'advanced',
        title: '分词状语与独立主格结构',
        subtitle: '逻辑主语一致检验与 S₁ + V-ing/V₃ 独立主格',
        sampleIds: ['abs-seen', 'abs-weather'],
        steps: [
          {
            shortLabel: '逻辑主语一致',
            tag: 'Step 1 · Subject Alignment',
            title: '没有明示主语的分词状语通常与主句共用主语',
            paragraphs: [
              '句首分词短语（如 <span class="inline-en">Seen from the hill, ...</span>）省去了自身主语，默认由<strong>主句主语</strong>充当其动作发出者或承受者。',
              '如果两者不一致，就会产生严重的“悬垂分词”语法错误！',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'tree',
              badge: `逻辑主语校验 · ${m(s, 'connector')}`,
              tree: {
                mainClause: [
                  { id: 'ms', role: '主句主语', text: m(s, 'mainS'), active: true },
                  { id: 'mv', role: '主句谓语', text: m(s, 'mainV') },
                ],
                connector: m(s, 'connector').slice(0, 14),
                subClause: {
                  attachToIndex: 0,
                  label: s.id === 'abs-seen' ? '分词状语 (共享主语)' : '独立主格 (自带主语)',
                  tokens: [
                    { role: '状语模块', text: m(s, 'subPart').slice(0, 22) },
                  ],
                  highlight: s.id === 'abs-seen' ? 'teal' : 'coral',
                },
              },
            }),
            buildFormula: (s) => [
              line(kw('checkSubject'), op('('), val(m(s, 'subPart')), op(', '), val(m(s, 'mainS')), op(')') ),
              line(kw('if '), plain('sameSubject'), op(' → '), plain('drop sub-subject (V-ing / V₃)')),
              line(kw('if '), plain('diffSubject'), op(' → '), val('keep S₁ + V-ing/V₃ (独立主格)')),
            ],
            buildBreakdown: (s) => [
              { key: '状语结构', value: m(s, 'subPart'), highlight: true },
              { key: '主句主语', value: m(s, 'mainS') },
              { key: '主语关系', value: m(s, 'connector') },
            ],
          },
          {
            shortLabel: '独立主格构建',
            tag: 'Step 2 · Absolute Phrase',
            title: '前后主语不同？保留各自小主语！',
            paragraphs: [
              '当状语的主语（如 <span class="inline-coral">Weather</span>）和主句主语（<span class="inline-en">we</span>）不是同一个时，在分词前面保留自己的小主语，就构成了高阶书面语必备的<span class="inline-coral">独立主格</span>：<span class="inline-en">Weather permitting, ...</span>',
            ],
            note: {
              label: 'with 复合结构',
              text: '独立主格也可以加上介词 with 构成：With the work finished, we went home.',
            },
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '分词状语 vs 独立主格',
              classify: {
                cards: [
                  { title: '同主语 · 分词状语', example: 'Seen from the hill, the city...', reading: 'the city 被看见 (被动)', rule: '省去主语，直接分词开头', active: s.id === 'abs-seen' },
                  { title: '异主语 · 独立主格', example: 'Weather permitting, we will go.', reading: 'Weather ≠ we', rule: '保留小主语 + 分词/形容词', active: s.id === 'abs-weather' },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('absolute'), op(' = '), plain('[with] + Noun₁ + V-ing / V₃ / Adj.')),
              line(kw('sentence'), op(' → '), val(s.targetSentence)),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心规则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ch08',
    level: 'advanced',
    number: '08',
    title: '虚拟语气与条件体系',
    lessons: [
      {
        slug: 'subjunctive-if',
        level: 'advanced',
        title: 'if 条件句与假设时间',
        subtitle: '真实条件 vs 非真实假设与不同时间的表达',
        sampleIds: ['sub-now', 'sub-past'],
        steps: [
          {
            shortLabel: '过去形式与假设',
            tag: 'Step 1 · Tense Backshift',
            title: '过去形式也可以表达假设的距离',
            paragraphs: [
              '说话人觉得事情不太可能，或设想与事实不同的情况时，过去形式可以表示这种距离，并不一定表示过去时间。',
              '与<strong>现在</strong>事实相反 → 退至<span class="inline-coral">一般过去 (did / were)</span>；与<strong>过去</strong>事实相反 → 退至<span class="inline-coral">过去完成 (had done)</span>！',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: `If 虚拟条件 · ${m(s, 'timeRef')}`,
              matrix: {
                title: 'If 条件句四级对比矩阵（0/1 真实 vs 2/3 虚拟）',
                tiles: [
                  { endings: '真实条件 (Type 1)', target: 'If + S + 现在时, S + will do', example: 'If it rains, I will stay.', active: false, tag: '可能实现' },
                  { endings: '与现在相反 (Type 2)', target: 'If + S + 过去式, S + would do', example: 'If I were a bird, I would fly.', active: s.id === 'sub-now', tag: '退一格' },
                  { endings: '与过去相反 (Type 3)', target: 'If + S + had V₃, S + would have V₃', example: 'If you had asked, I would have helped.', active: s.id === 'sub-past', tag: '退至过去完成' },
                  { endings: '较远的将来假设', target: 'If + S + were to do, S + would do', example: 'If it were to rain, we would cancel.', active: false, tag: '较远假设' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('counterfactual'), op(' = '), val(m(s, 'timeRef'))),
              line(kw('ifClause'), op(' → '), val(m(s, 'ifClause'))),
              line(kw('mainClause'), op(' → '), val(m(s, 'mainClause'))),
            ],
            buildBreakdown: (s) => [
              { key: '假设时间', value: m(s, 'timeRef') },
              { key: 'If 从句动词', value: m(s, 'ifClause'), highlight: true },
              { key: '主句动词', value: m(s, 'mainClause'), changed: true },
            ],
          },
          {
            shortLabel: '假设中的 were',
            tag: 'Step 2 · Always Were',
            title: '假设中的 were 和 was',
            paragraphs: [
              '正式的非真实假设中，各人称都可以用 were，如 If I were you。口语中 I、he、she 等也常搭配 was。If he was at home yesterday 则还可能是在核实真实的过去情况。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '主从句搭配锁',
              slots: [
                { id: 'if', label: '引导词', value: 'If', raised: true, highlight: 'dark' },
                { id: 'sub', label: '从句动词', value: s.id === 'sub-now' ? 'were / did' : 'had V₃', raised: true, highlight: 'coral', pin: m(s, 'timeRef') },
                { id: 'main', label: '主句助动词', value: s.id === 'sub-now' ? 'would + V₁' : 'would have V₃', raised: true, highlight: 'teal' },
              ],
              arrow: { from: 1, to: 2, label: '分别判断条件和结果的时间' },
            }),
            buildFormula: (s) => [
              line(kw('fact'), op(' = '), val(s.baseSentence)),
              line(kw('subjunctive'), op(' → '), val(s.targetSentence)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '虚拟例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '真实背景', value: s.baseSentence },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'subjunctive-mixed-inv',
        level: 'advanced',
        title: '错综时间虚拟与省略 if 倒装',
        subtitle: 'Had I / Were I / Should I 倒装与跨时间搭配',
        sampleIds: ['smi-had', 'smi-were'],
        steps: [
          {
            shortLabel: '删去 if 倒装',
            tag: 'Step 1 · Omitting If',
            title: '把 were / had / should 推至句首，删掉 if',
            paragraphs: [
              '正式表达可用 Had I known、Were I you 或 Should you need help 开头。这里 had 是过去完成时助动词，不能把表示“拥有”的 had 任意提前。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `虚拟倒装 · ${m(s, 'auxFront')} ${m(s, 'subj')}`,
              slots: [
                { id: 'aux', label: '提前词(替if)', value: m(s, 'auxFront'), raised: true, highlight: 'coral', pin: '省去 if' },
                { id: 'subj', label: '主语', value: m(s, 'subj'), raised: true, highlight: 'teal' },
                { id: 'rest', label: '从句剩余', value: m(s, 'restClause'), raised: true, highlight: 'dark' },
              ],
              arrow: { from: 1, to: 0, label: 'Were/Had/Should 移至主语前' },
            }),
            buildFormula: (s) => [
              line(kw('full'), op(' = '), val(s.baseSentence)),
              line(kw('dropIfAndInvert'), op('() → '), val(`${m(s, 'auxFront')} ${m(s, 'subj')} ${m(s, 'restClause')}`)),
              line(kw('mainClause'), op(' → '), val(m(s, 'mainClause'))),
            ],
            buildBreakdown: (s) => [
              { key: '句首倒装词', value: m(s, 'auxFront'), highlight: true, changed: true },
              { key: '主语', value: m(s, 'subj') },
              { key: '主句部分', value: m(s, 'mainClause') },
            ],
          },
          {
            shortLabel: '错综时间虚拟',
            tag: 'Step 2 · Mixed Time',
            title: '从句管过去，主句管现在：各自按实际时间倒退',
            paragraphs: [
              '如果“条件发生在过去”（如 <span class="inline-en">Had I known...</span>），而“结果影响现在”（带 <span class="inline-coral">now / today</span>），主句不必死守 would have done，而是直接用 <span class="inline-coral">would + V₁</span>！',
            ],
            note: {
              label: '否定倒装注意',
              text: '否定句省略 if 时，not 留在主语后面，绝不能把 Hadn\'t 一起提前（Had I not known ✓）。',
            },
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '错综时间 & 倒装对照',
              classify: {
                cards: [
                  { title: '从句 (过去假定)', example: `${m(s, 'auxFront')} ${m(s, 'subj')} ${m(s, 'restClause')}`, reading: '若当时… / 若我是…', rule: '只需删 if 并提前 Had/Were/Should', active: true },
                  { title: '主句 (现在结果)', example: m(s, 'mainClause'), reading: '现在就会…', rule: '看 now/today 决定用 would do 还是 would have done', active: true },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('subTime'), op(' → '), plain('Past (had V₃) or Present (were)')),
              line(kw('mainTime'), op(' → '), val(m(s, 'mainClause'))),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '完整倒装句', value: s.targetSentence, highlight: true, changed: true },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'subjunctive-special',
        level: 'advanced',
        title: '隐含虚拟与 wish / as if 句型',
        subtitle: 'suggest/insist + (should) do 与 wish / would rather',
        sampleIds: ['ssp-suggest', 'ssp-wish'],
        steps: [
          {
            shortLabel: '隐含虚拟触发词',
            tag: 'Step 1 · Should-Subjunctive',
            title: '表示“建议 / 命令 / 要求”，从句用 (should) + 动词原形',
            paragraphs: [
              '表示建议或要求时，that 从句可用动词原形，如 I suggest that he leave. 英式英语中也常用 should leave。表示暗示、陈述事实时要根据实际时间选动词形式。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: `特殊虚拟 · ${m(s, 'trigger')}`,
              matrix: {
                title: '非 If 类的两大特殊虚拟家族',
                tiles: [
                  { endings: 'suggest / insist / demand', target: '(should) + V₁', example: 'I suggest that he finish it.', active: s.id === 'ssp-suggest', tag: '原形虚拟' },
                  { endings: 'wish + 宾语从句', target: 'did / were / had done', example: 'I wish I knew the answer.', active: s.id === 'ssp-wish', tag: '时态倒退' },
                  { endings: 'would rather + 从句', target: 'did (现在/将来) / had done (过去)', example: 'I\'d rather you stayed here.', active: false, tag: '宁愿' },
                  { endings: 'as if / as though', target: 'did / had done (假装/仿佛)', example: 'He talks as if he knew everything.', active: false, tag: '仿佛' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('trigger'), op(' = '), val(m(s, 'trigger'))),
              line(kw('clauseRule'), op(' → '), val(m(s, 'clauseForm'))),
              line(com(`// 陷阱：${m(s, 'trap')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '触发词', value: m(s, 'trigger'), highlight: true },
              { key: '从句规则', value: m(s, 'clauseForm') },
              { key: '核心示例', value: m(s, 'example'), changed: true },
            ],
          },
          {
            shortLabel: '语义区分陷阱',
            tag: 'Step 2 · Meaning Trap',
            title: 'suggest 表“暗示”、insist 表“坚持认为”时不用虚拟！',
            paragraphs: [
              '当 <span class="inline-en">suggest</span> 意为“表明/暗示”，或 <span class="inline-en">insist</span> 意为“坚持说某个客观事实”时，后面从句使用<strong>正常陈述时态</strong>，不再用 <span class="inline-en">(should) do</span>！',
            ],
            note: {
              label: '经典对比',
              text: 'His pale face suggested that he was ill. (表情暗示生病=事实，用 was)；I suggested he see a doctor. (建议=用原形 see)。',
            },
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'strip',
              badge: '特殊虚拟语义锁',
              slots: [
                { id: 'tr', label: '触发动词', value: m(s, 'trigger').split('/')[0].trim(), raised: true, highlight: 'teal' },
                { id: 'sb', label: '从句主语', value: s.id === 'ssp-suggest' ? 'he' : 'I', raised: true, highlight: 'dark' },
                { id: 'fm', label: '虚拟形态', value: s.id === 'ssp-suggest' ? '(should) finish' : 'knew (退一格)', raised: true, highlight: 'coral', pin: '不受三单限制' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('subjunctive'), op(' → '), val(s.targetSentence)),
              line(kw('trapAlert'), op(' → '), val(m(s, 'trap'))),
              line(com(`// ${s.meaningZh}`)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '陷阱提醒', value: m(s, 'trap') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'ch09',
    level: 'advanced',
    number: '09',
    title: '特殊句式与长难句实战',
    lessons: [
      {
        slug: 'inversion-rules',
        level: 'advanced',
        title: '完全倒装与部分倒装',
        subtitle: '方位/Here 完全倒装 与 否定词/Only 部分倒装',
        sampleIds: ['inv-never', 'inv-only', 'inv-full'],
        steps: [
          {
            shortLabel: '部分倒装移位',
            tag: 'Step 1 · Partial vs Full',
            title: '部分倒装只提“助动词”，完全倒装提“整个谓语”',
            paragraphs: [
              '当否定副词（<span class="inline-coral">Never / Seldom / Hardly / Not only</span>）或 <span class="inline-coral">Only + 状语</span> 放到句首强调时，句子触发<strong>部分倒装</strong>：把 <span class="inline-coral">be / 情态动词 / 助动词</span> 提到主语前，实义动词留在后面！',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `倒装移位 · ${m(s, 'type')}`,
              slots: [
                { id: 'fr', label: '句首前置词', value: m(s, 'front'), raised: true, highlight: 'amber', pin: '触发倒装' },
                { id: 'ax', label: s.id === 'inv-full' ? '完整谓语' : '助动词/情态', value: m(s, 'aux').split(' ')[0], raised: true, highlight: 'coral', pin: '提前至此' },
                { id: 'sb', label: '主语', value: m(s, 'subj').split(' (')[0], raised: true, highlight: 'teal' },
                ...(m(s, 'mainV') !== '—' ? [{ id: 'mv', label: '剩余动词', value: m(s, 'mainV'), raised: true, highlight: 'dark' as const }] : []),
              ],
              arrow: { from: 2, to: 1, label: 'Aux/V 越过主语提前' },
            }),
            buildFormula: (s) => [
              line(kw('inversionType'), op(' = '), val(m(s, 'type'))),
              line(kw('order'), op(' = '), val(`${m(s, 'front')} + ${m(s, 'aux').split(' ')[0]} + ${m(s, 'subj').split(' (')[0]} ...`)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '倒装类型', value: m(s, 'type'), highlight: true },
              { key: '句首触发词', value: m(s, 'front') },
              { key: '提前词', value: m(s, 'aux'), changed: true },
              { key: '主语', value: m(s, 'subj') },
            ],
          },
          {
            shortLabel: '两大倒装禁区',
            tag: 'Step 2 · Exceptions',
            title: 'only 修饰主语和 here 后接代词的情况',
            paragraphs: [
              '① <span class="inline-en">Only you can help me.</span> 这里的 Only 修饰主语 you（不是状语），故<strong>不倒装</strong>。',
              '② 表示某人或某物来了，名词作主语可说 Here comes the bus! 换成人称代词通常说 Here it comes!',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '倒装触发 vs 不倒装例外',
              classify: {
                cards: [
                  { title: '部分倒装 (Aux + S + V)', example: 'Never have I seen...', reading: '否定词 / Only+状语 放句首', rule: '一般疑问句语序', active: s.id !== 'inv-full' },
                  { title: '完全倒装 (V + 名词S)', example: 'Here comes the bus!', reading: '方位副词/介词短语 放句首', rule: '主语为代词时不倒装', active: s.id === 'inv-full' },
                ],
                footer: m(s, 'rule'),
              },
            }),
            buildFormula: (s) => [
              line(kw('partial'), op(' → '), plain('Negative/Only+Adv + Aux + S + V')),
              line(kw('full'), op(' → '), plain('Adv/Prep + Vi + NounSubject')),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心规则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'cleft-agreement',
        level: 'advanced',
        title: '强调句判定与主谓一致疑难',
        subtitle: '强调结构还原与主谓一致',
        sampleIds: ['cleft-it', 'cleft-agree'],
        steps: [
          {
            shortLabel: '强调句 vs 主语从句',
            tag: 'Step 1 · Deletion Test',
            title: '还原基本句，判断强调焦点',
            paragraphs: [
              '<span class="inline-coral">It is/was + 被强调部分 + that/who + 剩余部分</span> 可以强调主语、宾语或状语（不能强调谓语动词）。',
              '先把强调部分放回它在基本句中的位置，查看能否恢复原意。如 It was the key that I lost. 还原为 I lost the key. 对比 It is clear that he left.，clear 表示评价，不能照此还原。',
            ],
            activeLines: [1, 2],
            buildStage: (s) => ({
              mode: 'strip',
              badge: `结构拆解 · ${m(s, 'frame')}`,
              slots: s.id === 'cleft-agree' ? [
                { id: 'subject', label: '主语', value: 'The teacher', raised: true },
                { id: 'aside', label: '附加成分', value: 'as well as the students' },
                { id: 'verb', label: '系表结构', value: 'is excited', highlight: 'coral' },
              ] : [
                { id: 'it', label: '强调框架', value: 'It was', raised: true, highlight: 'dark' },
                { id: 'foc', label: '焦点核心', value: m(s, 'focused'), raised: true, highlight: 'coral', pin: '被聚焦/主语' },
                { id: 'rest', label: '后续成分', value: 'who ' + m(s, 'rest'), raised: true, highlight: 'teal' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('pattern'), op(' = '), val(m(s, 'frame'))),
              line(kw('test'), op(' → '), val(m(s, 'testResult'))),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '结构框架', value: m(s, 'frame') },
              { key: '核心焦点', value: m(s, 'focused'), highlight: true },
              { key: '检验结论', value: m(s, 'testResult'), changed: true },
            ],
          },
          {
            shortLabel: '附加成分与并列选项',
            tag: 'Step 2 · Agreement Rules',
            title: '主谓一致要先找主语的中心词',
            paragraphs: [
              '先区分主语的中心词与附加成分，再看是否为并列选项。',
              '① <span class="inline-coral">with / as well as / together with</span> 是介词插入语，遵循<strong>就远原则</strong>（看最前面的主语）。',
              '② neither … nor、either … or 连接单复数不同的主语时，谓语常与靠近它的那一项一致。若搭配生硬，可以重排或拆句。',
            ],
            activeLines: [3],
            buildStage: (s) => ({
              mode: 'matrix',
              badge: '强调句与主谓一致决策矩阵',
              matrix: {
                title: '两大高阶句法判别卡片',
                tiles: [
                  { endings: 'It is/was ... that/who', target: '把焦点放回基本句', example: 'It was Tom who broke the cup.', active: s.id === 'cleft-it', tag: '强调句' },
                  { endings: 'A + as well as / with + B', target: '谓语随 A (就远原则)', example: 'The teacher, as well as students, is...', active: s.id === 'cleft-agree', tag: '就远' },
                  { endings: 'neither A nor B / not only A but also B', target: '谓语随 B (就近原则)', example: 'Neither he nor I am wrong.', active: false, tag: '就近' },
                  { endings: 'the number of vs a number of', target: 'the → 单数 | a → 复数', example: 'The number of students is 40.', active: false, tag: '高频考点' },
                ],
              },
            }),
            buildFormula: (s) => [
              line(kw('farRule'), op(' → '), plain('A + with/as well as + B  ⇒  agree(A)')),
              line(kw('nearRule'), op(' → '), plain('neither A nor B  ⇒  agree(B)')),
              line(kw('output'), op(' → '), val(s.targetSentence)),
            ],
            buildBreakdown: (s) => [
              { key: '目标例句', value: s.targetSentence, highlight: true, changed: true },
              { key: '核心法则', value: m(s, 'rule') },
              { key: '中文释义', value: s.meaningZh },
            ],
          },
        ],
      },
      {
        slug: 'long-sentence-lab',
        level: 'advanced',
        title: '综合长难句降维剥离实战',
        subtitle: '主干提取 + 从句/非谓语多层树状拆解',
        sampleIds: ['long-1', 'long-2'],
        steps: [
          {
            shortLabel: '第一步：抓主干谓语',
            tag: 'Step 1 · Find Trunk',
            title: '绕开修饰层，直取主句主谓宾 (S + V + C/O)',
            paragraphs: [
              '先标记各分句中的限定动词，暂时放下插入语和修饰部分，再找主句的主语与谓语。注意保留并列谓语和结构必需的补语。',
            ],
            activeLines: [1],
            buildStage: (s) => ({
              mode: 'strip',
              badge: 'Step 1 · 提取主干骨架',
              slots: [
                { id: 'ts', label: '主干主语', value: m(s, 'trunkS'), raised: true, highlight: 'teal' },
                { id: 'tv', label: '核心谓语', value: m(s, 'trunkV'), raised: true, highlight: 'coral', pin: '主干核心' },
                { id: 'tc', label: '表语/宾语', value: m(s, 'trunkC'), raised: true, highlight: 'dark' },
              ],
            }),
            buildFormula: (s) => [
              line(kw('step1_Trunk'), op(' → '), val(`${m(s, 'trunkS')} + ${m(s, 'trunkV')} + ${m(s, 'trunkC')}`)),
              line(kw('step2_Layer1'), op(' → '), val(m(s, 'layer1'))),
              line(kw('step3_Layer2'), op(' → '), val(m(s, 'layer2'))),
            ],
            buildBreakdown: (s) => [
              { key: '主干提取', value: `${m(s, 'trunkS')} ${m(s, 'trunkV')} ${m(s, 'trunkC')}`, highlight: true },
              { key: '剥离修饰层 1', value: m(s, 'layer1') },
              { key: '剥离修饰层 2', value: m(s, 'layer2') },
            ],
          },
          {
            shortLabel: '第二步：树状挂接修饰层',
            tag: 'Step 2 · Tree Unpack',
            title: '把定语从句与非谓语层挂回主干节点',
            paragraphs: [
              '找到主干后，顺着引导词（<span class="inline-coral">that / what / which</span>）和分词（<span class="inline-teal">-ing / -ed</span>），将各修饰分支准确挂回对应的先行词或主句节点。',
            ],
            activeLines: [2, 3],
            buildStage: (s) => ({
              mode: 'tree',
              badge: 'Step 2 · 多层修饰树状剥离',
              tree: {
                mainClause: [
                  { id: 'ts', role: '主干 S', text: m(s, 'trunkS'), active: true },
                  { id: 'tv', role: '主干 V', text: m(s, 'trunkV') },
                  { id: 'tc', role: '主干 C/O', text: m(s, 'trunkC') },
                ],
                connector: s.id === 'long-1' ? 'that / V₃' : 'that / what',
                subClause: {
                  attachToIndex: 0,
                  label: '嵌套修饰层',
                  tokens: [
                    { role: '分支 1', text: m(s, 'layer1').split(' (')[0] },
                    { role: '分支 2', text: m(s, 'layer2').split(' (')[0] },
                  ],
                  highlight: 'coral',
                },
              },
            }),
            buildFormula: (s) => [
              line(kw('trunk'), op(' = '), val(`${m(s, 'trunkS')} ${m(s, 'trunkV')} ${m(s, 'trunkC')}`)),
              line(kw('attach'), op(' → '), val(m(s, 'layer1'))),
              line(kw('append'), op(' → '), val(m(s, 'layer2'))),
            ],
            buildBreakdown: (s) => [
              { key: '分支 1', value: m(s, 'layer1'), highlight: true },
              { key: '分支 2', value: m(s, 'layer2'), changed: true },
              { key: '核心方法', value: m(s, 'rule') },
            ],
          },
          {
            shortLabel: '第三步：顺译还原全句',
            tag: 'Step 3 · Full Synthesis',
            title: '先主干后分支，精准重构语义',
            paragraphs: [
              '回到完整句子，核对每个修饰语指向谁、每个动作的主语是谁，再用自己的话概括。',
            ],
            activeLines: [1, 2, 3],
            buildStage: (s) => ({
              mode: 'classify',
              badge: '长难句拆解三步闭环',
              classify: {
                cards: [
                  { title: '1. 提主干', example: `${m(s, 'trunkS')} ${m(s, 'trunkV')} ${m(s, 'trunkC')}`, reading: '确定句子核心骨架', rule: '先找主谓宾', active: true },
                  { title: '2. 拆分支', example: m(s, 'layer1').split(' (')[0], reading: '剥离从句与非谓语', rule: '找引导词与逗号', active: true },
                  { title: '3. 合全意', example: m(s, 'layer2').split(' (')[0], reading: '按汉语习惯重排定状语', rule: '先修饰后中心', active: true },
                ],
                footer: s.meaningZh,
              },
            }),
            buildFormula: (s) => [
              line(kw('fullSentence'), op(' → '), val(s.targetSentence)),
              line(kw('meaning'), op(' → '), val(s.meaningZh)),
              line(com(`// ${m(s, 'rule')}`)),
            ],
            buildBreakdown: (s) => [
              { key: '完整长难句', value: s.targetSentence, highlight: true, changed: true },
              { key: '中文精准译文', value: s.meaningZh },
            ],
          },
        ],
      },
    ],
  },
];

const originals = new Map(ORIGINAL_CHAPTERS.flatMap((ch) => ch.lessons.map((l) => [l.slug, l] as const)));

export const CHAPTERS: Chapter[] = SYLLABUS.map(({ id, number, stage, level, zh, en, lessons }) => ({
  id, number, stage, level, title: zh, titleEn: en,
  lessons: lessons.map((unit) => {
    if (typeof unit !== 'string') return contrastLesson(unit, level, 'zh');
    const lesson = originals.get(unit);
    if (!lesson) throw new Error('Unknown lesson: ' + unit);
    return { ...lesson, level };
  }),
}));

export const ALL_LESSONS: Lesson[] = CHAPTERS.flatMap((c) => c.lessons);

export function findLesson(slug: string): { chapter: Chapter; lesson: Lesson } {
  for (const chapter of CHAPTERS) {
    const found = chapter.lessons.find((l) => l.slug === slug);
    if (found) return { chapter, lesson: found };
  }
  return { chapter: CHAPTERS[0], lesson: CHAPTERS[0].lessons[0] };
}

export function getSample(id: string): GrammarSample {
  return GRAMMAR_SAMPLES[id] ?? Object.values(GRAMMAR_SAMPLES)[0];
}
