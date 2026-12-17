import type { ChapterSpec } from './types';

export const stage6: ChapterSpec[] = [
  {
    zh: "长句与层次", en: "Reading complex sentences", topic: "clause",
    lessons: [
      "long-sentence-lab",
      {
        slug: "nested-clauses", zh: "在嵌套结构中找主干", en: "Reading nested clauses",
        examples: [
          {
            prompt: "The key that the boys found ___ here.", answer: "is", wrong: ["are","be","being"],
            zh: "先括起 that the boys found。主句的中心词 key 是单数，boys 只作定语从句的主语。",
            en: "Set aside that the boys found. The singular head key controls the main verb.",
          },
          {
            prompt: "What she said ___ surprising.", answer: "was", wrong: ["were","being","be"],
            zh: "What she said 整体作主语，表示她说的内容。said 是从句谓语，was 是主句谓语。",
            en: "The entire clause What she said names one piece of content. Was belongs to the main clause.",
          },
        ],
      },
    ],
  },
  {
    zh: "标点与连接", en: "Punctuation and linking", topic: "writing",
    lessons: [
      {
        slug: "sentence-boundaries", zh: "句号、逗号与分号", en: "Sentence boundaries",
        examples: [
          {
            prompt: "It was late; ___.", answer: "we left", wrong: ["us left","we leaving","we to leave"],
            zh: "分号可连接意义相关且能独立成句的两个分句。we left 本身是完整句。",
            en: "A semicolon can link related independent clauses. We left is a complete clause.",
          },
          {
            prompt: "It was late, ___.", answer: "so we left", wrong: ["we left","us left","so us left"],
            zh: "这里选择标准说明文写法。逗号配合 so 连接两个分句，避免只用逗号拼接完整句。",
            en: "In edited prose, add a coordinating conjunction after the comma or choose a semicolon.",
          },
        ],
      },
      {
        slug: "relative-commas", zh: "逗号怎样改变范围", en: "Commas and reference",
        examples: [
          {
            prompt: "My sisters, ___ live here, cycle.", answer: "who", wrong: ["that","what","whom"],
            zh: "逗号把住在这里标成补充信息。通常理解为语境中的姐妹都住在这里。",
            en: "The commas present the location as extra information about all the sisters in view.",
          },
          {
            prompt: "The sisters who live here ___.", answer: "cycle", wrong: ["cycles","cycling","to cycle"],
            zh: "没有逗号时，从句帮助确定说的是哪些姐妹。主句复数主语与 cycle 搭配。",
            en: "The relative clause identifies the group under discussion. The plural head sisters takes cycle.",
          },
        ],
      },
    ],
  },
  {
    zh: "语篇衔接与信息组织", en: "Cohesion and information flow", topic: "writing",
    lessons: [
      {
        slug: "given-new", zh: "从新信息到已知信息", en: "Introducing a referent",
        examples: [
          {
            prompt: "I saw ___ small dog.", answer: "a", wrong: ["an","these","many"],
            zh: "首次引入一只未特指的狗，small 以辅音音素开头，所以用 a。",
            en: "Introduce one previously unidentified dog with a. Small begins with a consonant sound.",
          },
          {
            prompt: "I saw a dog. ___ dog followed me.", answer: "The", wrong: ["These","Those","An"],
            zh: "仍然指刚才那一只时，读者已能确定所指，使用 the。下一句也可用 it。",
            en: "The second sentence refers to the same identifiable dog. It could also refer back to that dog.",
          },
        ],
      },
      {
        slug: "linking-adverbs", zh: "转折与结果", en: "Linking adverbs",
        examples: [
          {
            prompt: "We were tired; ___, we continued.", answer: "however", wrong: ["although","but because","despite"],
            zh: "however 在这里是连接副词，表达出乎预期的转折。分号隔开两个完整分句。",
            en: "However signals contrast. The semicolon separates the two independent clauses.",
          },
          {
            prompt: "The path was icy; ___, we turned back.", answer: "therefore", wrong: ["because of","despite","so that"],
            zh: "therefore 把折返标为结果。分号也可以换成句号，随后将 Therefore 首字母大写。",
            en: "Therefore presents turning back as a result. A full stop before Therefore would also work.",
          },
        ],
      },
    ],
  },
  {
    zh: "常见错误诊断", en: "Editing common errors", topic: "writing",
    lessons: [
      {
        slug: "advice-information", zh: "不可数名词的计量", en: "Advice and information",
        examples: [
          {
            prompt: "She gave me ___.", answer: "some advice", wrong: ["an advice","advices","many advice"],
            zh: "标准英语中一般把 advice 当作不可数名词。要强调一条建议，可说 a piece of advice。",
            en: "Advice normally behaves as a mass noun. Count individual pieces of advice.",
          },
          {
            prompt: "This information ___ useful.", answer: "is", wrong: ["are","were","be"],
            zh: "information 通常不可数。即使包括多条消息，information 作主语仍用单数谓语。",
            en: "Information takes singular agreement even when several facts are involved.",
          },
        ],
      },
      {
        slug: "modifier-control", zh: "避免悬垂修饰", en: "Avoiding dangling modifiers",
        examples: [
          {
            prompt: "Walking home, ___.", answer: "I saw a fox", wrong: ["the sky grew dark","the rain began","my hat fell off"],
            zh: "句意是我步行回家。开头分词短语的隐含主语要能和主句主语 I 对上。",
            en: "The intended walker is the speaker. Make I the main subject so that the modifier attaches clearly.",
          },
          {
            prompt: "While I was walking home, ___.", answer: "it began to rain", wrong: ["it beginning to rain","began to rain","it begin rain"],
            zh: "改成完整时间从句后，I 明确是步行的人。主句便可另用表示天气的 it 作主语。",
            en: "The time clause supplies its own subject I. The weather clause can now use its own subject it.",
          },
        ],
      },
    ],
  },
  {
    zh: "综合阅读与改写", en: "Reading and rewriting", topic: "writing",
    lessons: [
      {
        slug: "active-rewrite", zh: "改写时保留信息", en: "Preserving meaning",
        examples: [
          {
            prompt: "Ava sent the file. The file ___ by Ava.", answer: "was sent", wrong: ["is sending","has send","was send"],
            zh: "改为被动时，让 file 作主语，保留过去时间和执行者。send 的过去分词是 sent。",
            en: "Keep the past time and the original sender. Was sent is the simple past passive.",
          },
          {
            prompt: "The file was sent by Ava. Yesterday, Ava ___ the file.", answer: "sent", wrong: ["sends","sending","send"],
            zh: "改回主动时，by 后的执行者作主语。复核谁做、做什么和什么时候。",
            en: "Restore the agent as subject. Check that the action, participants and past time all remain the same.",
          },
        ],
      },
      {
        slug: "summary-links", zh: "合并信息与转述", en: "Combining information",
        examples: [
          {
            prompt: "We met a nurse ___ works at night.", answer: "who", wrong: ["whom","whose","what"],
            zh: "把 We met a nurse. 和 She works at night. 合并。who 替代 she，在从句中作主语。",
            en: "Combine the statements by replacing she with a subject relative. Avoid repeating the subject.",
          },
          {
            prompt: "She explained why ___ at night.", answer: "she worked", wrong: ["did she work","she work did","was she work"],
            zh: "把 Why did she work at night? 嵌入 explained 后，去掉疑问句倒装，过去时间由 worked 表达。",
            en: "Embed the question after explained. Restore statement order and put the past tense on worked.",
          },
        ],
      },
    ],
  },
];
