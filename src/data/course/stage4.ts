import type { ChapterSpec } from './types';

export const stage4: ChapterSpec[] = [
  {
    zh: "并列与主从关系", en: "Joining clauses", topic: "clause",
    lessons: [
      {
        slug: "parallel-verbs", zh: "共用主语的并列动作", en: "Coordinated verbs",
        examples: [
          {
            prompt: "Jo opened the door and ___ out.", answer: "walked", wrong: ["walks","walking","to walk"],
            zh: "同一段过去叙述中，opened 和 walked 由 and 并列，共用 Jo。不要把第二个动词机械地改成不定式。",
            en: "Opened and walked describe successive past actions with one shared subject.",
          },
          {
            prompt: "Jo opened the door ___ us in.", answer: "to let", wrong: ["letting to","let to","to letting"],
            zh: "换成 to let us in 时，第二部分说明开门的目的。let 后的 us 是宾语。",
            en: "To let us in gives the purpose of opening the door. It answers why.",
          },
        ],
      },
      {
        slug: "clause-links", zh: "并列分句与从属分句", en: "Coordination and subordination",
        examples: [
          {
            prompt: "We were tired, ___ we kept going.", answer: "but", wrong: ["in spite of","despite","because of"],
            zh: "两个分句各自都能独立成句。but 并列连接它们，表示转折。",
            en: "But joins two independent clauses and marks a contrast between them.",
          },
          {
            prompt: "___ we were tired, we kept going.", answer: "Although", wrong: ["Despite","Because of","In spite of"],
            zh: "although 后接完整分句，使它成为让步状语。despite 后可接名词，如 despite our fatigue。",
            en: "Although introduces a dependent clause. Despite normally takes a noun phrase or an -ing form.",
          },
        ],
      },
    ],
  },
  {
    zh: "名词性从句", en: "Noun clauses", topic: "clause",
    lessons: [
      "compound-noun-clause",
      {
        slug: "embedded-questions", zh: "宾语从句与表语从句", en: "Embedded questions",
        examples: [
          {
            prompt: "Do you know where ___?", answer: "she lives", wrong: ["does she live","lives she","she live"],
            zh: "where she lives 作 know 的宾语，内部使用陈述语序。do 只属于外层问句。",
            en: "The embedded question is the object of know. Only the outer question uses do here.",
          },
          {
            prompt: "The question is ___ we can afford it.", answer: "whether", wrong: ["what","which","whose"],
            zh: "whether 引出表示是否的从句，放在 is 后说明问题的内容，传统语法称为表语从句。",
            en: "Whether introduces a yes–no issue. The clause after is explains what the question is.",
          },
        ],
      },
    ],
  },
  {
    zh: "定语从句", en: "Relative clauses", topic: "clause",
    lessons: [
      "relative-clauses",
      {
        slug: "relative-extra", zh: "限定与补充说明", en: "Defining and non-defining",
        examples: [
          {
            prompt: "My uncle, ___ lives nearby, called.", answer: "who", wrong: ["that","which","whom"],
            zh: "逗号中的内容是补充说明。who 作 lives 的主语，不能省略，也不能换成 that。",
            en: "The commas mark extra information. Who is the subject of lives and cannot be omitted.",
          },
          {
            prompt: "The book I ___ yesterday is here.", answer: "bought", wrong: ["buying","to buy","buys"],
            zh: "限定性从句中，关系词作 bought 的宾语，可以省略。补全是 the book that I bought。",
            en: "The object relative can be omitted in this defining clause. “I” is still its subject.",
          },
        ],
      },
      {
        slug: "relative-preposition", zh: "介词前置与关系词", en: "Fronted prepositions",
        examples: [
          {
            prompt: "The chair on ___ I sat broke.", answer: "which", wrong: ["that","what","where"],
            zh: "把 on 放到关系词前面时，指物用 which。口语常说 the chair I sat on。",
            en: "After a fronted preposition use which for a thing. The chair I sat on is also natural.",
          },
          {
            prompt: "The woman to ___ I spoke agreed.", answer: "whom", wrong: ["that","whose","which"],
            zh: "正式书面语中，介词前置且指人时常用 whom。口语可说 the client I spoke to。",
            en: "Formal writing often uses to whom for a person. In conversation the preposition often stays at the end.",
          },
        ],
      },
    ],
  },
  {
    zh: "状语从句", en: "Adverbial clauses", topic: "clause",
    lessons: [
      "adverbial-clauses",
      {
        slug: "reason-result", zh: "原因和结果", en: "Cause and result",
        examples: [
          {
            prompt: "I stayed home ___ I was ill.", answer: "because", wrong: ["because of","despite","due to"],
            zh: "because 引出原因分句。because of 后接名词短语，如 because of my illness。",
            en: "Because introduces the clause I was ill. Because of would take a noun phrase here.",
          },
          {
            prompt: "I was ___ tired that I fell asleep.", answer: "so", wrong: ["such","very","too"],
            zh: "so 加形容词，再用 that 引出结果。such 通常要有名词中心，如 such a long day。",
            en: "So modifies tired and the that-clause gives the result. Such normally introduces a noun phrase.",
          },
        ],
      },
      {
        slug: "purpose-place", zh: "目的与地点", en: "Purpose and place",
        examples: [
          {
            prompt: "I whispered so that nobody ___ hear us.", answer: "could", wrong: ["can to","would to","was"],
            zh: "这里 so that 引出目的。could 与过去语境呼应，没有断言目的已经实现。",
            en: "So that introduces an intended outcome. Could matches the past setting without proving success.",
          },
          {
            prompt: "Leave the bag ___ I can see it.", answer: "where", wrong: ["which","what","whose"],
            zh: "where 从句指定放包的地点。这里没有被修饰的地点名词。",
            en: "The where-clause supplies a location for leave. No preceding place noun is needed.",
          },
        ],
      },
    ],
  },
  {
    zh: "直接引语与转述", en: "Reporting speech", topic: "clause",
    lessons: [
      {
        slug: "report-statements", zh: "转述陈述与时态后移", en: "Reporting statements",
        examples: [
          {
            prompt: "Mia ___ that she was tired.", answer: "said", wrong: ["told","spoke","asked to"],
            zh: "Mia said, “I am tired.” 转述时 I 改指 Mia，am 常后移为 was。若情况仍成立，可以保留现在时。",
            en: "When reporting Mia’s words, I becomes she. Backshift is common but can be optional if the fact still holds.",
          },
          {
            prompt: "Mia ___ me that she was tired.", answer: "told", wrong: ["said","spoke","explained"],
            zh: "tell 常直接接听话人。say 若列出听话人通常加 to，如 said to me。",
            en: "Tell takes the listener as an object. With say use a to-phrase for the listener.",
          },
        ],
      },
      {
        slug: "report-questions", zh: "转述问题与请求", en: "Reporting questions and requests",
        examples: [
          {
            prompt: "He asked whether ___ ready.", answer: "I was", wrong: ["was I","am I","I were"],
            zh: "把 Are you ready? 转成间接问句，可用 whether 或 if，内部用陈述语序。",
            en: "Whether introduces a reported yes–no question. Keep the subject before the verb.",
          },
          {
            prompt: "He asked me ___ outside.", answer: "to wait", wrong: ["waited","wait","to waiting"],
            zh: "转述请求常用 ask 加人加 to do。否定请求可用 ask someone not to do something。",
            en: "Report a request with ask plus a person and a to-infinitive. Put not before to for a negative request.",
          },
        ],
      },
    ],
  },
  {
    zh: "动词不定式", en: "Infinitives", topic: "nonfinite",
    lessons: [
      "infinitive-to-do",
      {
        slug: "bare-infinitive", zh: "带 to 与不带 to", en: "Bare infinitives",
        examples: [
          {
            prompt: "They made me ___.", answer: "wait", wrong: ["to wait","waited","waits"],
            zh: "主动使役结构 make someone do 中动词用原形。let someone do 也常见。",
            en: "Active causative make takes an object followed by a bare infinitive.",
          },
          {
            prompt: "I was made ___.", answer: "to wait", wrong: ["wait","waited","to waiting"],
            zh: "同一个 make 改为被动后，用 be made to do。不要把主动句形式直接搬过来。",
            en: "The passive of this causative pattern restores to before the infinitive.",
          },
        ],
      },
    ],
  },
  {
    zh: "动名词与动词搭配", en: "Gerunds and verb patterns", topic: "nonfinite",
    lessons: [
      {
        slug: "gerund-roles", zh: "主语和介词宾语", en: "Gerunds as nouns",
        examples: [
          {
            prompt: "___ helps me relax.", answer: "Reading", wrong: ["Read","Reads","To reading"],
            zh: "Reading 在这里表示阅读这项活动，作主语时按单数处理。",
            en: "Reading names an activity and acts as the subject. The verb helps is singular.",
          },
          {
            prompt: "I look forward to ___ you.", answer: "seeing", wrong: ["see","saw","seen"],
            zh: "look forward to 中的 to 是介词，可接名词或动名词。比较 I hope to see you. ",
            en: "To is a preposition in look forward to. Compare the infinitive in hope to see.",
          },
        ],
      },
      {
        slug: "stop-meaning", zh: "停止做还是停下来做", en: "Stop doing or stop to do?",
        examples: [
          {
            prompt: "I quit the habit. I stopped ___.", answer: "smoking", wrong: ["to smoke","smoke","smoked"],
            zh: "stop doing 表示停止这个活动。前文说戒掉习惯，停止的是吸烟。",
            en: "The habit ended. Smoking is the activity that stopped.",
          },
          {
            prompt: "We stopped ___ because our legs were tired.", answer: "to rest", wrong: ["rest","rested","to resting"],
            zh: "to rest 说明停下来的目的。对比 stopped resting（不再休息），看停止的是哪个活动。",
            en: "The infinitive explains the purpose of the pause. Stopped resting would mean the rest ended.",
          },
        ],
      },
    ],
  },
  {
    zh: "现在分词与过去分词", en: "Participles", topic: "nonfinite",
    lessons: [
      "participles-gerund",
      {
        slug: "participle-nouns", zh: "名词后的分词短语", en: "Participles after nouns",
        examples: [
          {
            prompt: "The girl ___ a kite is Jo.", answer: "holding", wrong: ["holds","hold","hold to"],
            zh: "holding a kite 修饰 girl，女孩主动拿着风筝。主句的限定动词是 is。",
            en: "Holding a kite describes the girl as the person holding it. Is belongs to the main clause.",
          },
          {
            prompt: "The letter ___ by Jo arrived.", answer: "written", wrong: ["wrote","writes","write"],
            zh: "written by Jo 修饰 letter。信是被写的，主句谓语是 arrived。",
            en: "The letter received the action. Written by Jo corresponds to that was written by Jo.",
          },
        ],
      },
    ],
  },
  {
    zh: "独立主格与 with 结构", en: "Absolute constructions", topic: "nonfinite",
    lessons: [
      "absolute-construction",
      {
        slug: "with-phrases", zh: "with 后的逻辑关系", en: "With and a noun phrase",
        examples: [
          {
            prompt: "With the baby ___, we whispered.", answer: "sleeping", wrong: ["sleeps","slept","is sleeping"],
            zh: "baby 是 sleep 的逻辑主语。with 引出一个背景情况，内部不再用限定谓语。",
            en: "The baby is doing the sleeping. The with-phrase gives background to the whispering.",
          },
          {
            prompt: "With the door ___, we needed a key.", answer: "locked", wrong: ["locks","was locked","lock"],
            zh: "locked 描写 door 所处的状态。门被锁着，主句说明这种情况的后果。",
            en: "Locked gives the state of the door. The main clause has the subject “we”.",
          },
        ],
      },
    ],
  },
];
