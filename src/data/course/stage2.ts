import type { ChapterSpec } from './types';

export const stage2: ChapterSpec[] = [
  {
    zh: "动词用法与形式", en: "Verb forms and patterns", topic: "foundation",
    lessons: [
      {
        slug: "transitivity", zh: "及物与不及物用法", en: "Objects and verbs",
        examples: [
          {
            prompt: "They ___ the gate yesterday.", answer: "arrived at", wrong: ["arrived","reached at","arrive to"],
            zh: "arrive 表示到达时，地点前常用 at 或 in。reach 表示到达时可直接接地点。",
            en: "Arrive at a point or in an area. Reach takes the place directly.",
          },
          {
            prompt: "They ___ the gate at six.", answer: "reached", wrong: ["reached to","arrived","reaching"],
            zh: "reach 后直接接宾语 the gate。有些动词可兼有两种用法，如 I read 与 I read books。",
            en: "Reach takes a direct object. Other verbs such as read work with or without an object.",
          },
        ],
      },
      {
        slug: "verb-forms", zh: "原形、过去式与过去分词", en: "Three principal forms",
        examples: [
          {
            prompt: "Lia ___ to me yesterday.", answer: "wrote", wrong: ["written","write","writing"],
            zh: "write 的过去式是 wrote。规则动词的过去式和过去分词往往相同，不规则动词要分别记。",
            en: "Wrote is the past form of write. A completed event yesterday takes the simple past here.",
          },
          {
            prompt: "Lia has ___ to me twice.", answer: "written", wrong: ["wrote","write","writing"],
            zh: "完成助动词 has 后用过去分词 written。记为 write、wrote、written，即 V₁、V₂、V₃。",
            en: "Has selects the past participle written. Compare write, wrote and written.",
          },
        ],
      },
    ],
  },
  {
    zh: "句子成分", en: "Parts of a clause", topic: "foundation",
    lessons: [
      {
        slug: "subject-object", zh: "谁做了什么？", en: "Subjects and objects",
        examples: [
          {
            prompt: "___ saw Ben.", answer: "She", wrong: ["Her","Hers","Herself"],
            zh: "中性陈述句里主语通常在限定动词之前。人称代词作主语用主格。",
            en: "She is the subject of saw. Use the subject form of the pronoun.",
          },
          {
            prompt: "Ben saw ___.", answer: "her", wrong: ["she","herself","they"],
            zh: "Ben 是主语，her 是 saw 的直接宾语。代词的形式由在句中的作用决定。",
            en: "Here Ben is the subject. “Her” is the object form used for the person Ben saw.",
          },
        ],
      },
      {
        slug: "complement-adjunct", zh: "补足成分与附加信息", en: "Complements and adjuncts",
        examples: [
          {
            prompt: "Mia put the bag ___.", answer: "on the desk", wrong: ["quickly","yesterday","carefully"],
            zh: "put 表示放置时，通常还要交代放到哪里。只说明速度或时间不能补足这个意思。",
            en: "In this sense put needs a location or direction. Quickly only adds manner.",
          },
          {
            prompt: "Mia smiled ___ at her guest.", answer: "warmly", wrong: ["warmth","warmness","the warmth"],
            zh: "Mia smiled 已能独立成句。warmly 增加方式信息，是可省略的状语。",
            en: "Mia smiled is already complete. Warmly adds optional information about manner.",
          },
        ],
      },
    ],
  },
  {
    zh: "基本句型与扩展", en: "Basic patterns and extensions", topic: "foundation",
    lessons: [
      "five-patterns",
      {
        slug: "two-objects", zh: "双宾语与介词结构", en: "Two objects and alternatives",
        examples: [
          {
            prompt: "I gave the key ___ Ben.", answer: "to", wrong: ["at","on","of"],
            zh: "give Ben the key 也可说 give the key to Ben。to 引出接收者。",
            en: "With give, the recipient can come first or follow the object in a to-phrase.",
          },
          {
            prompt: "She explained the rule ___ me.", answer: "to", wrong: ["at","of","on"],
            zh: "explain 通常用 explain something to someone。不能照搬 give 的双宾语结构。",
            en: "Use explain something to someone. The pattern for give does not transfer to every verb.",
          },
        ],
      },
    ],
  },
  {
    zh: "系动词与存在句", en: "Linking verbs and existence", topic: "foundation",
    lessons: [
      "be-there-be",
      {
        slug: "linking-change", zh: "状态与变化", en: "State and change",
        examples: [
          {
            prompt: "The sky became ___.", answer: "dark", wrong: ["darkly","darken","to dark"],
            zh: "became 后的形容词 dark 描写主语变化后的状态。",
            en: "Became links the sky to its new state. Dark is a subject complement.",
          },
          {
            prompt: "The door remained ___ all night.", answer: "open", wrong: ["openly","openness","opens"],
            zh: "remain 表示保持某状态。这里 open 是形容词，说明门一直开着。",
            en: "Remained describes a continuing state. Open describes the door.",
          },
        ],
      },
    ],
  },
  {
    zh: "助动词与否定", en: "Auxiliaries and negatives", topic: "foundation",
    lessons: [
      "questions-negatives",
      {
        slug: "aux-negation", zh: "否定位置与范围", en: "Negation",
        examples: [
          {
            prompt: "She has ___ arrived yet.", answer: "not", wrong: ["does not","do not","no"],
            zh: "已有完成助动词 has，在它后面放 not，无需再加 does。",
            en: "Negate the first auxiliary has directly. There is no need to add does.",
          },
          {
            prompt: "___ all seats are free.", answer: "Not", wrong: ["No","None","Never of"],
            zh: "not all 表示并非全部。若要明确说一个空座都没有，可用 No seats are free. ",
            en: "Not all denies that every seat is free. No seats are free rules out every seat.",
          },
        ],
      },
    ],
  },
  {
    zh: "疑问句与附加问句", en: "Questions and tags", topic: "foundation",
    lessons: [
      {
        slug: "wh-subject", zh: "主语提问与宾语提问", en: "Who called whom?",
        examples: [
          {
            prompt: "Who ___ you yesterday?", answer: "called", wrong: ["calling","call did","was call"],
            zh: "who 是打电话的人，作主语。普通过去时问句直接用 called。",
            en: "Who is the subject. In a neutral affirmative question it needs no extra do.",
          },
          {
            prompt: "Who did you ___?", answer: "call", wrong: ["called","calls","calling"],
            zh: "主语是 you，who 问的是宾语。did 已表示过去，后面接原形。",
            en: "“You” is the subject and who is the object. Did carries past tense.",
          },
        ],
      },
      {
        slug: "tag-questions", zh: "确认信息的附加问句", en: "Question tags",
        examples: [
          {
            prompt: "Eva is here, ___?", answer: "isn't she", wrong: ["doesn't she","isn’t it","wasn't it"],
            zh: "想确认对方同意时，肯定陈述后常接否定附加问句。沿用 is，用 she 指 Eva。",
            en: "For a typical confirmation tag, repeat is in negative form and replace Eva with she.",
          },
          {
            prompt: "You don't drive, ___?", answer: "do you", wrong: ["did you","are you","does it"],
            zh: "前面已有否定助动词，常规确认式附加问句用肯定形式 do you。",
            en: "A negative statement usually takes a positive confirmation tag with the same auxiliary.",
          },
        ],
      },
    ],
  },
  {
    zh: "祈使句与感叹句", en: "Commands and exclamations", topic: "foundation",
    lessons: [
      {
        slug: "imperatives", zh: "发出指令与邀请", en: "Imperatives",
        examples: [
          {
            prompt: "Please ___ the door.", answer: "close", wrong: ["closes","closed","to close"],
            zh: "祈使句的听话人通常省略，动词用原形。please 可以缓和语气。",
            en: "An imperative normally starts with a base verb. The listener is understood.",
          },
          {
            prompt: "Please don't ___ the glass.", answer: "touch", wrong: ["touches","touched","touching"],
            zh: "否定祈使句用 do not 或 don’t 加原形。Let’s go 是包含说话人的提议。",
            en: "Use the base form after do not. Compare the inclusive suggestion Let’s go.",
          },
        ],
      },
      {
        slug: "exclamatives", zh: "what 和 how 感叹句", en: "What and how",
        examples: [
          {
            prompt: "___ a lovely day it is!", answer: "What", wrong: ["How","Which","Very"],
            zh: "what 引出名词短语。day 是单数可数名词，保留 a。",
            en: "What introduces the noun phrase a lovely day. Keep the article before this singular noun.",
          },
          {
            prompt: "___ quickly she runs!", answer: "How", wrong: ["What","Which","Such"],
            zh: "how 直接修饰副词 quickly，随后是主语和谓语。",
            en: "How intensifies quickly. The clause keeps subject before verb.",
          },
        ],
      },
    ],
  },
  {
    zh: "主谓一致", en: "Subject–verb agreement", topic: "foundation",
    lessons: [
      {
        slug: "agreement-head", zh: "中心词决定单复数", en: "Finding the head",
        examples: [
          {
            prompt: "Each of the rooms ___ a window.", answer: "has", wrong: ["have","having","to have"],
            zh: "主语中心是 each。不要让介词 of 后的复数 rooms 干扰判断。",
            en: "Each is singular even though the of-phrase contains plural rooms.",
          },
          {
            prompt: "The keys to this room ___ missing.", answer: "are", wrong: ["is","be","being"],
            zh: "中心词 keys 是复数。to this room 只补充说明是哪一组钥匙。",
            en: "Keys controls agreement. The singular noun room belongs to a modifier.",
          },
        ],
      },
      {
        slug: "agreement-amount", zh: "数量与整体", en: "Amounts and units",
        examples: [
          {
            prompt: "Ten miles ___ a long way to walk.", answer: "is", wrong: ["being","be","to be"],
            zh: "十英里作为一段总距离看待时，通常用单数谓语。",
            en: "The distance is treated as one amount, so a singular verb is natural.",
          },
          {
            prompt: "The ten runners ___ ready.", answer: "are", wrong: ["is","be","being"],
            zh: "这里数的是十个独立的人，复数 runners 与 are 搭配。",
            en: "Ten separate people form a plural subject. The number alone does not determine agreement.",
          },
        ],
      },
    ],
  },
  {
    zh: "短语动词与搭配", en: "Multi-word verbs", topic: "foundation",
    lessons: [
      {
        slug: "phrasal-order", zh: "代词放在哪里？", en: "Particle placement",
        examples: [
          {
            prompt: "The light is on. Turn ___.", answer: "it off", wrong: ["off it","it to off","off to it"],
            zh: "turn off 表示关闭时可分开。普通代词 it 放在动词和小品词之间。",
            en: "Turn off is separable. Put the object pronoun between the verb and the particle.",
          },
          {
            prompt: "My cat needs care. Please look ___.", answer: "after it", wrong: ["it after","it to after","after to it"],
            zh: "look after 意为照料，宾语放在 after 之后。",
            en: "Look after stays together. Its object follows after.",
          },
        ],
      },
      {
        slug: "fixed-prepositions", zh: "固定介词搭配", en: "Dependent prepositions",
        examples: [
          {
            prompt: "We depend ___ you.", answer: "on", wrong: ["at","for","with"],
            zh: "depend on 表示依靠。把动词与所搭配的介词连同例句一起记。",
            en: "Learn depend on as a unit. On introduces the person you rely on.",
          },
          {
            prompt: "Sam is interested ___ music.", answer: "in", wrong: ["to","at","of"],
            zh: "形容词也有固定搭配。interested in 后可接名词或动名词，如 in playing music。",
            en: "Interested takes in before a noun or an -ing form such as playing music.",
          },
        ],
      },
    ],
  },
];
