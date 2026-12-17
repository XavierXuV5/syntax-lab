import type { ChapterSpec } from './types';

export const stage5: ChapterSpec[] = [
  {
    zh: "开放条件与假设", en: "Open and remote conditions", topic: "subjunctive",
    lessons: [
      "subjunctive-if",
      {
        slug: "real-conditions", zh: "一般规律与具体条件", en: "General and open conditions",
        examples: [
          {
            prompt: "If the sensor ___ smoke, the alarm sounds.", answer: "detects", wrong: ["detect","detecting","to detect"],
            zh: "这里描述装置的一般工作规律，两边都用一般现在时。主语 sensor 是单数。",
            en: "Both simple present verbs describe how the device normally works. Sensor takes detects.",
          },
          {
            prompt: "If you ___ Kim tomorrow, call me.", answer: "see", wrong: ["sees","seeing","to see"],
            zh: "这是未来可能满足的条件。if 从句用现在形式，主句是祈使句，无需 will。",
            en: "The condition is open. The future time comes from tomorrow and the main clause gives an instruction.",
          },
        ],
      },
    ],
  },
  {
    zh: "愿望与建议", en: "Wishes and recommendations", topic: "subjunctive",
    lessons: [
      "subjunctive-special",
      {
        slug: "wish-time", zh: "现在愿望与过去遗憾", en: "Wishes across time",
        examples: [
          {
            prompt: "I wish I ___ her name now.", answer: "knew", wrong: ["knowing","know to","have knew"],
            zh: "与现在情况相反的愿望常用过去形式。这里的 knew 表明现在不知道。",
            en: "A past form can express an unreal present wish. The speaker does not know the name now.",
          },
          {
            prompt: "I wish I had ___ that job.", answer: "taken", wrong: ["took","take","taking"],
            zh: "对过去没有做的事表示遗憾，用 wish 加过去完成时。take 的过去分词是 taken。",
            en: "The past perfect looks back at a missed opportunity. Taken is the participle of take.",
          },
        ],
      },
    ],
  },
  {
    zh: "混合条件与条件倒装", en: "Mixed and inverted conditions", topic: "subjunctive",
    lessons: [
      "subjunctive-mixed-inv",
      {
        slug: "implicit-condition", zh: "省去 if 的条件含义", en: "Implied conditions",
        examples: [
          {
            prompt: "Without your help, I would have ___.", answer: "failed", wrong: ["fail","fails","failing"],
            zh: "without your help 相当于假设没有得到帮助。would have failed 说的是过去可能出现的另一种结果。",
            en: "Without your help supplies the condition. Would have failed imagines a different past outcome.",
          },
          {
            prompt: "___ you need help, call us.", answer: "Should", wrong: ["Did","Have","Are"],
            zh: "Should you need help 相当于 If you should need help。正式语体中也可对开放条件使用倒装。",
            en: "Should you need help is a formal open condition. Inversion does not by itself imply impossibility.",
          },
        ],
      },
    ],
  },
  {
    zh: "部分与完全倒装", en: "Inversion", topic: "subjunctive",
    lessons: [
      "inversion-rules",
      {
        slug: "inversion-scope", zh: "only 修饰谁？", en: "Scope of only",
        examples: [
          {
            prompt: "Only Sam ___ the code.", answer: "knows", wrong: ["know","does knows","knowing"],
            zh: "only 限制主语 Sam，表示只有他知道。主语仍在谓语之前。",
            en: "Only limits the subject Sam. There is no reason to invert the auxiliary and subject.",
          },
          {
            prompt: "Only after lunch ___.", answer: "did we leave", wrong: ["we left","did we left","we did left"],
            zh: "only 限制句首时间状语，主句用部分倒装。did 后留动词原形 leave。",
            en: "The fronted restriction concerns time. Invert the main clause and use the base form after did.",
          },
        ],
      },
    ],
  },
  {
    zh: "强调与焦点", en: "Focus constructions", topic: "subjunctive",
    lessons: [
      "cleft-agreement",
      {
        slug: "focus-do", zh: "用 do 加强语气", en: "Emphatic do",
        examples: [
          {
            prompt: "I do ___ with you.", answer: "agree", wrong: ["agreed","agrees","agreeing"],
            zh: "肯定句也可用重读的 do 加强语气，表示确实同意。后接动词原形。",
            en: "Stressed do can reinforce a positive assertion. The following verb stays in its base form.",
          },
          {
            prompt: "She did ___ the message.", answer: "send", wrong: ["sent","sends","sending"],
            zh: "did 承担过去时间并加强语气。若去掉强调，普通陈述是 She sent the message. ",
            en: "Emphatic did carries past tense. Compare the neutral statement She sent the message.",
          },
        ],
      },
    ],
  },
  {
    zh: "省略与替代", en: "Ellipsis and substitution", topic: "clause",
    lessons: [
      {
        slug: "ellipsis", zh: "省去重复的动词短语", en: "Verb phrase ellipsis",
        examples: [
          {
            prompt: "Mia can swim, and Leo ___.", answer: "can too", wrong: ["also swim","can swimming","can swims"],
            zh: "第二个 can 后省略了可从前文恢复的 swim。情态动词仍保留。",
            en: "The second can stands before an understood swim. The missing action is recoverable.",
          },
          {
            prompt: "Jo likes jazz, and I ___.", answer: "do too", wrong: ["am too","does too","do likes"],
            zh: "likes 在一般现在时没有独立的助动词，后半句用与 I 一致的 do 代替重复的动词短语。",
            en: "Use do to avoid repeating like jazz. Match the new subject I.",
          },
        ],
      },
      {
        slug: "substitution", zh: "one 与 ones 替代名词", en: "One and ones",
        examples: [
          {
            prompt: "This cup is cracked. Get a new ___.", answer: "one", wrong: ["ones","it","them"],
            zh: "one 替代单数可数名词 cup，指另一个杯子。it 通常回指原物。",
            en: "One replaces the singular count noun cup. The request is for a different cup.",
          },
          {
            prompt: "I prefer the blue ___ to the red shoes.", answer: "ones", wrong: ["they","theirs","them"],
            zh: "ones 代替复数 shoes，保留表示区别的修饰词 blue。",
            en: "Ones stands for the plural shoes. Blue distinguishes one set from the other.",
          },
        ],
      },
    ],
  },
  {
    zh: "形式主语与形式宾语", en: "Anticipatory it", topic: "clause",
    lessons: [
      {
        slug: "dummy-subject", zh: "it 占据主语位置", en: "Anticipatory subjects",
        examples: [
          {
            prompt: "___ is easy to get lost here.", answer: "It", wrong: ["There","They","Its"],
            zh: "it 占据主语位置，后面的不定式说明什么事容易。比较 To get lost here is easy. ",
            en: "It fills the subject position. The later infinitive identifies what is easy.",
          },
          {
            prompt: "___ seems that the train is late.", answer: "It", wrong: ["There","Its","These"],
            zh: "seem 可用 it seems that 引出判断。it 无需指代具体物体。",
            en: "It need not refer to an object. The that-clause supplies the content of the judgment.",
          },
        ],
      },
      {
        slug: "dummy-object", zh: "it 占据宾语位置", en: "Anticipatory objects",
        examples: [
          {
            prompt: "I find ___ hard to focus.", answer: "it", wrong: ["its","there","they"],
            zh: "find it 加形容词，再用不定式说明具体困难。hard 是宾语补足语。",
            en: "It fills the object position. Hard describes the difficulty of focusing.",
          },
          {
            prompt: "The map made ___ easy to navigate.", answer: "it", wrong: ["its","there","they"],
            zh: "make it easy to do 表示让做某事变得容易。it 提前占位，后面再说明做什么。",
            en: "It anticipates the infinitive. The map made the activity of navigating easier.",
          },
        ],
      },
    ],
  },
  {
    zh: "否定与特殊比较", en: "Negation and comparison", topic: "subjunctive",
    lessons: [
      {
        slug: "negative-scope", zh: "部分否定与全部否定", en: "Scope of negation",
        examples: [
          {
            prompt: "___ of the two keys works.", answer: "Neither", wrong: ["No","Not","Every"],
            zh: "neither of the two 表示两个都不。正式表达中通常用单数谓语。",
            en: "Neither of the two rejects both alternatives. A singular verb is common in formal writing.",
          },
          {
            prompt: "___ every seat was taken.", answer: "Not", wrong: ["No","Neither of","None"],
            zh: "not every 表示并非每个座位都有人坐。它并未说明究竟有多少空位。",
            en: "Not every denies that all seats were taken. It gives no exact count.",
          },
        ],
      },
      {
        slug: "paired-comparison", zh: "同步变化与程度修饰", en: "Linked comparisons",
        examples: [
          {
            prompt: "The more you read, ___ it gets.", answer: "the easier", wrong: ["easiest","more easily than","the easily"],
            zh: "the 加比较级重复出现，表示两个量随之变化。这里读得越多，越容易。",
            en: "Two comparative phrases link changes. As the amount of reading increases, the difficulty falls.",
          },
          {
            prompt: "This is much ___ than before.", answer: "easier", wrong: ["easiest","ease","easily than"],
            zh: "much 可以修饰比较级，表示差别很大。easier 已经是比较级，不再加 more。",
            en: "Much strengthens a comparative. Easier already expresses comparison with the earlier state.",
          },
        ],
      },
    ],
  },
];
