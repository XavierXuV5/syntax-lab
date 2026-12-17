// Further reading for each chapter. These are references, not sources of copied exercises.
const sources = {
  class: {"name":"Words and phrases","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/word-classes-and-phrase-classes"},
  command: {"name":"Clause types","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/clause-types"},
  word: {"name":"Countability","publisher":"Cambridge","url":"https://dictionary.cambridge.org/uk/grammar/british-grammar/nouns-countable"},
  article: {"name":"Articles","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the"},
  pron: {"name":"Reflexive pronouns","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/pronouns-reflexive-myself-themselves"},
  number: {"name":"Numbers","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/number"},
  quant: {"name":"Few and little","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/little"},
  adjective: {"name":"Adverb position","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/adverbs-and-adverb-phrases-position"},
  compare: {"name":"Comparatives","publisher":"Cambridge","url":"https://dictionary.cambridge.org/uk/grammar/british-grammar/comparison-adjectives-bigger"},
  prep: {"name":"Time prepositions","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/prepositions-of-time-at-in-on"},
  adverb: {"name":"In and into","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/turn"},
  clause: {"name":"Conjunctions","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/conjunctions"},
  basic: {"name":"Verb forms","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/verbs-forms"},
  sentence: {"name":"Complements","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/complements"},
  order: {"name":"Objects","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/objects"},
  agree: {"name":"There is / are","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/there-is-there-s-and-there-are"},
  negative: {"name":"Negation","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/questions-and-negative-"},
  q: {"name":"Wh-questions","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/questions-wh-questions"},
  tag: {"name":"Question tags","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/tags"},
  agreement: {"name":"Agreement","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/subject-verb-agreement"},
  phrase: {"name":"Phrasal verbs","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs"},
  time: {"name":"Tenses and time","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/tenses"},
  cont: {"name":"Stative verbs","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/stative-verbs"},
  perfect: {"name":"Present perfect","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect"},
  past: {"name":"Past perfect","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-perfect"},
  ft: {"name":"Future forms","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-continuous-future-perfect"},
  fut: {"name":"Going to","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/going-"},
  future: {"name":"Would","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/would"},
  passive: {"name":"Get passive","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/passive"},
  mod: {"name":"Modality","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/modal-verbs"},
  modal2: {"name":"Deductions","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-present"},
  reported: {"name":"Reported speech","publisher":"Cambridge","url":"https://dictionary.cambridge.org/uk/grammar/british-grammar/reported-speech-indirect-speech"},
  it: {"name":"Anticipatory it","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/it-as-empty-subject"},
  rel2: {"name":"Relative clauses","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/defining-and-non-defining"},
  if: {"name":"Conditionals","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second"},
  inf: {"name":"Infinitives","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/verbs-followed-infinitive"},
  verb: {"name":"Verb patterns","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning"},
  part: {"name":"Participle clauses","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/c1/participle-clauses"},
  modifier: {"name":"Dangling modifiers","publisher":"Purdue OWL","url":"https://owl.purdue.edu/owl/general_writing/mechanics/dangling_modifiers_and_how_to_correct_them.html"},
  wishes: {"name":"Wish","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/wish%3A/"},
  cond: {"name":"Conditional inversion","publisher":"British Council","url":"https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals"},
  inv: {"name":"Inversion","publisher":"Cambridge","url":"https://dictionary.cambridge.org/grammar/british-grammar/inversion"},
  cleft: {"name":"It and clefts","publisher":"Cambridge","url":"https://dictionary.cambridge.org/us/grammar/british-grammar/it-as-empty-subject"},
  substitute: {"name":"Substitution","publisher":"Cambridge","url":"https://dictionary.cambridge.org/uk/grammar/british-grammar/substitution"},
  comma: {"name":"Linking clauses","publisher":"Purdue OWL","url":"https://owl.purdue.edu/owl/general_writing/punctuation/commas/commas_vs_semicolons.html"},
};

export const CHAPTER_READING: Record<string, { name: string; publisher: string; url: string }[]> = {
  ch01: [sources.class, sources.command], // 词性与句子
  ch02: [sources.word], // 名词与所有格
  ch03: [sources.article], // 冠词与限定词
  ch04: [sources.pron], // 代词与指代
  ch05: [sources.number, sources.quant], // 数词与数量表达
  ch06: [sources.adjective], // 形容词与副词
  ch07: [sources.compare], // 比较结构
  ch08: [sources.prep, sources.adverb], // 介词与介词短语
  ch09: [sources.clause], // 连词与感叹词
  ch10: [sources.basic], // 动词用法与形式
  ch11: [sources.sentence, sources.order], // 句子成分
  ch12: [sources.order, sources.sentence], // 基本句型与扩展
  ch13: [sources.agree], // 系动词与存在句
  ch14: [sources.negative], // 助动词与否定
  ch15: [sources.q, sources.tag], // 疑问句与附加问句
  ch16: [sources.command], // 祈使句与感叹句
  ch17: [sources.agreement], // 主谓一致
  ch18: [sources.phrase], // 短语动词与搭配
  ch19: [sources.time], // 时间与体
  ch20: [sources.time, sources.basic], // 一般时态
  ch21: [sources.cont], // 进行体与状态
  ch22: [sources.perfect, sources.past], // 完成体与参照点
  ch23: [sources.perfect, sources.ft], // 完成进行体
  ch24: [sources.fut, sources.future], // 将来时间的表达
  ch25: [sources.ft, sources.past], // 时态对比与呼应
  ch26: [sources.passive], // 被动语态
  ch27: [sources.mod], // 情态动词
  ch28: [sources.modal2], // 推测与过去情态
  ch29: [sources.clause], // 并列与主从关系
  ch30: [sources.reported, sources.it], // 名词性从句
  ch31: [sources.rel2], // 定语从句
  ch32: [sources.clause, sources.if], // 状语从句
  ch33: [sources.reported], // 直接引语与转述
  ch34: [sources.inf], // 动词不定式
  ch35: [sources.verb], // 动名词与动词搭配
  ch36: [sources.part], // 现在分词与过去分词
  ch37: [sources.part, sources.modifier], // 独立主格与 with 结构
  ch38: [sources.if], // 开放条件与假设
  ch39: [sources.wishes], // 愿望与建议
  ch40: [sources.cond], // 混合条件与条件倒装
  ch41: [sources.inv], // 部分与完全倒装
  ch42: [sources.cleft], // 强调与焦点
  ch43: [sources.substitute], // 省略与替代
  ch44: [sources.it], // 形式主语与形式宾语
  ch45: [sources.compare, sources.negative], // 否定与特殊比较
  ch46: [sources.rel2, sources.part], // 长句与层次
  ch47: [sources.comma, sources.rel2], // 标点与连接
  ch48: [sources.article, sources.comma], // 语篇衔接与信息组织
  ch49: [sources.word, sources.modifier], // 常见错误诊断
  ch50: [sources.reported, sources.passive], // 综合阅读与改写
};
