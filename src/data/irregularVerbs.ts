import type { GrammarLevel } from '../types';

export interface IrregularVerbRow {
  base: string;
  past: string;
  participle: string;
  pattern: 'AAA' | 'ABB' | 'ABA' | 'ABC';
  meaningZh: string;
  level: GrammarLevel;
}

export const IRREGULAR_VERBS: IrregularVerbRow[] = [
  { base: 'cut', past: 'cut', participle: 'cut', pattern: 'AAA', meaningZh: '切；剪', level: 'beginner' },
  { base: 'put', past: 'put', participle: 'put', pattern: 'AAA', meaningZh: '放；放置', level: 'beginner' },
  { base: 'read', past: 'read', participle: 'read', pattern: 'AAA', meaningZh: '阅读（读音变 /red/）', level: 'beginner' },
  { base: 'cost', past: 'cost', participle: 'cost', pattern: 'AAA', meaningZh: '花费', level: 'beginner' },
  { base: 'buy', past: 'bought', participle: 'bought', pattern: 'ABB', meaningZh: '购买', level: 'beginner' },
  { base: 'bring', past: 'brought', participle: 'brought', pattern: 'ABB', meaningZh: '带来', level: 'beginner' },
  { base: 'think', past: 'thought', participle: 'thought', pattern: 'ABB', meaningZh: '思考；认为', level: 'beginner' },
  { base: 'teach', past: 'taught', participle: 'taught', pattern: 'ABB', meaningZh: '教；讲授', level: 'beginner' },
  { base: 'catch', past: 'caught', participle: 'caught', pattern: 'ABB', meaningZh: '抓住；赶上', level: 'beginner' },
  { base: 'make', past: 'made', participle: 'made', pattern: 'ABB', meaningZh: '制作；使', level: 'beginner' },
  { base: 'find', past: 'found', participle: 'found', pattern: 'ABB', meaningZh: '发现；找到', level: 'beginner' },
  { base: 'have', past: 'had', participle: 'had', pattern: 'ABB', meaningZh: '有；吃', level: 'beginner' },
  { base: 'build', past: 'built', participle: 'built', pattern: 'ABB', meaningZh: '建造', level: 'intermediate' },
  { base: 'spend', past: 'spent', participle: 'spent', pattern: 'ABB', meaningZh: '花费（时间/金钱）', level: 'beginner' },
  { base: 'keep', past: 'kept', participle: 'kept', pattern: 'ABB', meaningZh: '保持', level: 'intermediate' },
  { base: 'feel', past: 'felt', participle: 'felt', pattern: 'ABB', meaningZh: '感觉', level: 'beginner' },
  { base: 'leave', past: 'left', participle: 'left', pattern: 'ABB', meaningZh: '离开；留下', level: 'beginner' },
  { base: 'come', past: 'came', participle: 'come', pattern: 'ABA', meaningZh: '来', level: 'beginner' },
  { base: 'become', past: 'became', participle: 'become', pattern: 'ABA', meaningZh: '变成', level: 'intermediate' },
  { base: 'run', past: 'ran', participle: 'run', pattern: 'ABA', meaningZh: '跑；运行', level: 'beginner' },
  { base: 'go', past: 'went', participle: 'gone', pattern: 'ABC', meaningZh: '去', level: 'beginner' },
  { base: 'do', past: 'did', participle: 'done', pattern: 'ABC', meaningZh: '做；助动词', level: 'beginner' },
  { base: 'see', past: 'saw', participle: 'seen', pattern: 'ABC', meaningZh: '看见', level: 'beginner' },
  { base: 'write', past: 'wrote', participle: 'written', pattern: 'ABC', meaningZh: '写', level: 'beginner' },
  { base: 'speak', past: 'spoke', participle: 'spoken', pattern: 'ABC', meaningZh: '说（语言）', level: 'beginner' },
  { base: 'take', past: 'took', participle: 'taken', pattern: 'ABC', meaningZh: '拿；带走', level: 'beginner' },
  { base: 'give', past: 'gave', participle: 'given', pattern: 'ABC', meaningZh: '给予', level: 'beginner' },
  { base: 'know', past: 'knew', participle: 'known', pattern: 'ABC', meaningZh: '知道', level: 'beginner' },
  { base: 'begin', past: 'began', participle: 'begun', pattern: 'ABC', meaningZh: '开始（i-a-u 律）', level: 'intermediate' },
  { base: 'drink', past: 'drank', participle: 'drunk', pattern: 'ABC', meaningZh: '喝（i-a-u 律）', level: 'intermediate' },
  { base: 'sing', past: 'sang', participle: 'sung', pattern: 'ABC', meaningZh: '唱（i-a-u 律）', level: 'intermediate' },
  { base: 'choose', past: 'chose', participle: 'chosen', pattern: 'ABC', meaningZh: '选择', level: 'intermediate' },
  { base: 'break', past: 'broke', participle: 'broken', pattern: 'ABC', meaningZh: '打破；损坏', level: 'intermediate' },
  { base: 'forbid', past: 'forbade', participle: 'forbidden', pattern: 'ABC', meaningZh: '禁止', level: 'advanced' },
  { base: 'arise', past: 'arose', participle: 'arisen', pattern: 'ABC', meaningZh: '出现；产生', level: 'advanced' },
  { base: 'bear', past: 'bore', participle: 'borne', pattern: 'ABC', meaningZh: '忍受；承担', level: 'advanced' },
];

export interface PatternMatrixCard {
  id: string;
  category: 'pattern' | 'clause' | 'modal';
  level: GrammarLevel;
  titleZh: string;
  titleEn: string;
  formula: string;
  example: string;
  noteZh: string;
  noteEn: string;
  lessonSlug: string;
}

export const PATTERN_MATRIX_CARDS: PatternMatrixCard[] = [
  {
    id: 'sv',
    category: 'pattern',
    level: 'beginner',
    titleZh: '主谓结构 (SV)',
    titleEn: 'Subject + Intransitive Verb',
    formula: 'S + Vi',
    example: 'Birds fly.',
    noteZh: '不及物动词可独立成句，不接宾语。',
    noteEn: 'Intransitive verbs require no direct object.',
    lessonSlug: 'five-patterns',
  },
  {
    id: 'svp',
    category: 'pattern',
    level: 'beginner',
    titleZh: '主系表结构 (SVP)',
    titleEn: 'Subject + Linking Verb + Predicative',
    formula: 'S + V(link) + P',
    example: 'The soup smells delicious.',
    noteZh: '感官/状态系动词（be/seem/look/feel）后接形容词或名词作表语。',
    noteEn: 'Linking verbs connect the subject to an adjective or noun complement.',
    lessonSlug: 'five-patterns',
  },
  {
    id: 'svo',
    category: 'pattern',
    level: 'beginner',
    titleZh: '主谓宾结构 (SVO)',
    titleEn: 'Subject + Transitive Verb + Object',
    formula: 'S + Vt + O',
    example: 'Alice designs bridges.',
    noteZh: 'designs 在这里是及物用法，bridges 是宾语。',
    noteEn: 'Here designs takes bridges as its direct object.',
    lessonSlug: 'five-patterns',
  },
  {
    id: 'svoo',
    category: 'pattern',
    level: 'beginner',
    titleZh: '双宾语结构 (SVOO)',
    titleEn: 'Subject + Verb + IO + DO',
    formula: 'S + V + sb. + sth.',
    example: 'He gave me a book.',
    noteZh: 'give 可接人再接物，或先接物再用 to 引出接收者。不同动词的搭配有别。',
    noteEn: 'Give can also take a direct object followed by a to-phrase for the recipient.',
    lessonSlug: 'five-patterns',
  },
  {
    id: 'svoc',
    category: 'pattern',
    level: 'beginner',
    titleZh: '宾语补足语 (SVOC)',
    titleEn: 'Subject + Verb + O + Complement',
    formula: 'S + V + O + C',
    example: 'We kept the room clean.',
    noteZh: '宾补说明宾语的状态或动作（O 与 C 存在逻辑主谓关系）。',
    noteEn: 'The complement describes the resulting state or action of the object.',
    lessonSlug: 'five-patterns',
  },
  {
    id: 'noun-clause',
    category: 'clause',
    level: 'intermediate',
    titleZh: '名词性从句引导词',
    titleEn: 'Noun Clause Connectors',
    formula: 'that / whether / what / wh-',
    example: 'What he said is true.',
    noteZh: 'that 不作成分；what 兼作主/宾语且含先行词（…的东西）。',
    noteEn: 'that is a pure marker; what acts as a nominal pronoun inside the clause.',
    lessonSlug: 'compound-noun-clause',
  },
  {
    id: 'relative-clause',
    category: 'clause',
    level: 'intermediate',
    titleZh: '定语从句关系词',
    titleEn: 'Relative Pronouns & Adverbs',
    formula: 'that / which / who / whose / where / when',
    example: 'The book that I bought is useful.',
    noteZh: '从句缺主/宾/定语用关系代词；缺时间/地点/原因状语用关系副词。',
    noteEn: 'Use pronouns when subject/object is missing; adverbs for time/place/reason.',
    lessonSlug: 'relative-clauses',
  },
  {
    id: 'adverbial-clause',
    category: 'clause',
    level: 'intermediate',
    titleZh: '状语从句高频连词',
    titleEn: 'Adverbial Clause Subordinators',
    formula: 'when / if / although / because / so...that',
    example: 'Although it rained, we went out.',
    noteZh: '时间与条件状语从句遵循“主将从现”；although 不可与 but 连用。',
    noteEn: 'Use present tense for future in time/if clauses; never pair although with but.',
    lessonSlug: 'adverbial-clauses',
  },
  {
    id: 'modal-deduction',
    category: 'modal',
    level: 'intermediate',
    titleZh: '情态动词推测梯度',
    titleEn: 'Modal Probability Spectrum',
    formula: 'must / may / might / can\'t',
    example: 'He must have missed the bus.',
    noteZh: '对过去肯定推测用 must have done，否定推测用 can\'t/couldn\'t have done。',
    noteEn: 'Use modal + have done for past deductions; use can\'t have done to rule out a past event.',
    lessonSlug: 'modals-deduction',
  },
  {
    id: 'inversion-triggers',
    category: 'pattern',
    level: 'advanced',
    titleZh: '部分倒装触发词',
    titleEn: 'Partial Inversion Triggers',
    formula: 'Never / Seldom / Only + Adv. + Aux + S + V',
    example: 'Never have I seen such a view.',
    noteZh: '否定副词或 Only+状语位于句首时，助动词/情态动词/be 提到主语前。',
    noteEn: 'Fronted negative adverbs or Only+adverbial trigger Aux + Subject inversion.',
    lessonSlug: 'inversion-rules',
  },
];
