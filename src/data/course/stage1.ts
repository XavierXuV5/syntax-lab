import type { ChapterSpec } from './types';

export const stage1: ChapterSpec[] = [
  {
    zh: "词性与句子", en: "Words and clauses", topic: "foundation",
    lessons: [
      {
        slug: "word-roles", zh: "同一个词，两个词性", en: "Noun or verb?",
        examples: [
          {
            prompt: "I need a ___ to read.", answer: "book", wrong: ["books","to book","booked"],
            zh: "a 后的 book 指一本书，是名词。词性要从句法位置和意思一起判断。",
            en: "After a, book names an object you can read.",
          },
          {
            prompt: "Can I ___ a seat?", answer: "book", wrong: ["books","booked","booking"],
            zh: "book 表示预订，在 can 后用动词原形。试把 book 换成 reserve。",
            en: "Here book means reserve. A modal like can takes the base verb.",
          },
        ],
      },
      {
        slug: "phrase-clause", zh: "短语与分句", en: "Phrase or clause?",
        examples: [
          {
            prompt: "The boy in blue ___ daily.", answer: "runs", wrong: ["run","running","to run"],
            zh: "The boy in blue 是名词短语，中心词 boy 是单数。runs 使整句有了限定谓语。",
            en: "The noun phrase ends at blue. Its singular head boy takes runs.",
          },
          {
            prompt: "The boys who ___ daily are here.", answer: "run", wrong: ["runs","running","to run"],
            zh: "who run daily 内部有主语和谓语，整体修饰 boys。主句谓语是 are。",
            en: "Who refers to boys. Run belongs to the relative clause and are to the main clause.",
          },
        ],
      },
    ],
  },
  {
    zh: "名词与所有格", en: "Nouns and possession", topic: "foundation",
    lessons: [
      {
        slug: "noun-number", zh: "规则与不规则复数", en: "Plural nouns",
        examples: [
          {
            prompt: "Two ___ arrived.", answer: "boxes", wrong: ["box","boxs","box's"],
            zh: "box 以 x 结尾，复数通常加 es。撇号不表示普通复数。",
            en: "Add es to box after the final x. A plural normally needs no apostrophe.",
          },
          {
            prompt: "Three ___ waved.", answer: "children", wrong: ["child","childs","childrens"],
            zh: "child 的复数是 children，已经表示多个，不再加 s。",
            en: "Children is already plural. Learn it as a pair with child.",
          },
        ],
      },
      {
        slug: "possessives", zh: "谁的东西？", en: "Possessive nouns",
        examples: [
          {
            prompt: "My only ___ bike is red.", answer: "sister's", wrong: ["sisters","sister","sisters's"],
            zh: "一位姐姐的车，单数名词后加 ’s。这里的 ’s 表示所属。",
            en: "One sister owns the bike. Add apostrophe and s to the singular noun.",
          },
          {
            prompt: "My two ___ bikes are red.", answer: "sisters'", wrong: ["sister's","sister","sisters's"],
            zh: "两位姐姐的车，规则复数 sisters 已有 s，在末尾加撇号。children 则用 children’s。",
            en: "For two sisters, put the apostrophe after the plural s. Compare children’s toys.",
          },
        ],
      },
    ],
  },
  {
    zh: "冠词与限定词", en: "Articles and determiners", topic: "foundation",
    lessons: [
      "nouns-articles",
      {
        slug: "demonstratives", zh: "指示词与远近", en: "Demonstratives",
        examples: [
          {
            prompt: "___ chair here is free.", answer: "This", wrong: ["These","Those","Them"],
            zh: "指近处的一把椅子，用单数 this。指远处的一把可用 that。",
            en: "Choose singular this for one nearby chair. That can point further away.",
          },
          {
            prompt: "___ chairs over there are free.", answer: "Those", wrong: ["That","This","It"],
            zh: "远处的多把椅子用 those，近处的多把用 these。",
            en: "Those points to several distant chairs. Compare these chairs here.",
          },
        ],
      },
    ],
  },
  {
    zh: "代词与指代", en: "Pronouns and reference", topic: "foundation",
    lessons: [
      "pronouns-cases",
      {
        slug: "indefinite-pronouns", zh: "不定代词与单数 they", en: "Indefinite pronouns",
        examples: [
          {
            prompt: "Everyone ___ a ticket.", answer: "has", wrong: ["have","having","to have"],
            zh: "everyone 指所有人，作主语时按语法单数处理。",
            en: "Everyone includes many people but takes a singular verb.",
          },
          {
            prompt: "If anyone calls, ask ___ to wait.", answer: "them", wrong: ["they","their","themselves"],
            zh: "anyone 的身份未知，可用单数意义的 they 回指。ask 后用宾格 them。",
            en: "Singular they can refer back to anyone. Ask takes the object form them.",
          },
        ],
      },
      {
        slug: "other-another", zh: "另一个与其他人", en: "Another and others",
        examples: [
          {
            prompt: "Can I have ___ cup?", answer: "another", wrong: ["others","other","anothers"],
            zh: "想再要一杯，another 直接加单数可数名词。指定两个中的另一个常用 the other。",
            en: "Another cup means one more cup. Use the other for the remaining one of two.",
          },
          {
            prompt: "Some walked. ___ ran.", answer: "Others", wrong: ["Other","Anothers","Each others"],
            zh: "others 独立指其他一些人。若后接 people，则用 other people。",
            en: "Others stands alone for other people. Use other before the plural noun.",
          },
        ],
      },
    ],
  },
  {
    zh: "数词与数量表达", en: "Numbers and quantity", topic: "foundation",
    lessons: [
      {
        slug: "ordinal-numbers", zh: "数量与顺序", en: "Cardinals and ordinals",
        examples: [
          {
            prompt: "We need ___ chairs.", answer: "three", wrong: ["third","thrice","thirdly"],
            zh: "回答多少用基数词 three，后接复数 chairs。",
            en: "Three counts the chairs. Use a plural noun for this quantity.",
          },
          {
            prompt: "It was her ___ visit.", answer: "third", wrong: ["three","thrice","thirdly"],
            zh: "回答第几次用序数词 third。已有 her，前面无需再加 the。",
            en: "Third gives the position in a sequence. Her already determines the noun.",
          },
        ],
      },
      {
        slug: "count-amount", zh: "many 和 much", en: "Counting and measuring",
        examples: [
          {
            prompt: "How ___ chairs fit?", answer: "many", wrong: ["much","little","a little"],
            zh: "chairs 是复数可数名词，用 how many 问数量。",
            en: "Count separate chairs with how many and a plural noun.",
          },
          {
            prompt: "How ___ rice is left?", answer: "much", wrong: ["many","few","a few"],
            zh: "rice 在这里表示米的总量，用 how much。若数碗则问 how many bowls。",
            en: "Measure rice with how much. Count the bowls with how many.",
          },
        ],
      },
      {
        slug: "few-little", zh: "少量与几乎没有", en: "Few and little",
        examples: [
          {
            prompt: "We have ___ minutes left.", answer: "a few", wrong: ["a little","much","a bit"],
            zh: "minutes 可数。a few 强调还有几分钟，few 则强调时间很少。",
            en: "A few minutes suggests some time remains. Few minutes stresses scarcity.",
          },
          {
            prompt: "There is ___ hope left.", answer: "little", wrong: ["few","a few","many"],
            zh: "hope 在这里表示不可数的希望。little 强调希望渺茫，a little 表示还有一点。",
            en: "Little hope stresses scarcity. A little hope would give a more positive message.",
          },
        ],
      },
    ],
  },
  {
    zh: "形容词与副词", en: "Adjectives and adverbs", topic: "foundation",
    lessons: [
      {
        slug: "modifier-position", zh: "动作还是状态？", en: "Action or state?",
        examples: [
          {
            prompt: "The soup smells ___ today.", answer: "good", wrong: ["goodness","more better","best than"],
            zh: "smell 在这里是系动词，good 描写汤的气味，作表语。",
            en: "The verb smells links the soup to a property. Good describes the soup.",
          },
          {
            prompt: "The chef stirred the sauce ___.", answer: "gently", wrong: ["gentle","gentleness","gentlest"],
            zh: "gently 说明怎样搅拌，修饰动词 stirred。许多方式副词以 ly 结尾。",
            en: "Gently describes how the chef stirred. It modifies the action.",
          },
        ],
      },
      {
        slug: "frequency", zh: "频率副词的位置", en: "Frequency adverbs",
        examples: [
          {
            prompt: "She ___ novels.", answer: "often reads", wrong: ["often reading","often read","often to read"],
            zh: "中性的表达常把 often 放在实义动词前。注意 reads 与 she 一致。",
            en: "Often commonly goes before a lexical verb. Reads agrees with she.",
          },
          {
            prompt: "She ___ busy.", answer: "is often", wrong: ["often are","are often","being often"],
            zh: "频率副词通常放在作系动词的 be 后。为强调也可能放在 be 前。",
            en: "With linking be the usual neutral position is after the verb.",
          },
        ],
      },
    ],
  },
  {
    zh: "比较结构", en: "Comparisons", topic: "foundation",
    lessons: [
      "adj-adv-comp",
      {
        slug: "equal-comparison", zh: "同级与不规则比较", en: "Equality and irregular forms",
        examples: [
          {
            prompt: "This is as ___ as mine.", answer: "good", wrong: ["better","best","more good"],
            zh: "as … as 的中间用原级。这里拿两件东西的质量作同等比较。",
            en: "The two occurrences of as surround the base adjective good.",
          },
          {
            prompt: "This works ___ than mine.", answer: "better", wrong: ["gooder","best","more better"],
            zh: "修饰 works 的 well 比较级为 better。good 的比较级也是 better。",
            en: "Well modifies works. Its irregular comparative is better, also used for good.",
          },
        ],
      },
    ],
  },
  {
    zh: "介词与介词短语", en: "Prepositions", topic: "foundation",
    lessons: [
      {
        slug: "time-prepositions", zh: "时间点、日期与月份", en: "At, on and in",
        examples: [
          {
            prompt: "The meeting begins ___ noon on Friday.", answer: "at", wrong: ["on","to","of"],
            zh: "正午看作时间点，用 at。月份和年份通常用 in，如 in May。",
            en: "Noon is a point in time. Use at noon but in May for a month.",
          },
          {
            prompt: "We meet ___ Monday morning.", answer: "on", wrong: ["at","in","of"],
            zh: "具体某天的上午通常用 on。泛指早晨说 in the morning，next Monday 前通常省去介词。",
            en: "A named day makes this a specific morning. Compare in the morning and next Monday.",
          },
        ],
      },
      {
        slug: "place-direction", zh: "位置与移动方向", en: "Place and direction",
        examples: [
          {
            prompt: "The key is ___ the box.", answer: "inside", wrong: ["into","onto","towards"],
            zh: "inside 描述盒子内部的位置。on the box 指在盒子表面。",
            en: "Inside describes a position within the box. On refers to a surface here.",
          },
          {
            prompt: "She stepped ___ the room.", answer: "into", wrong: ["at","of","since"],
            zh: "into 突出从外部进入内部。走到表面上常用 onto。",
            en: "Into marks movement to the interior. Onto often marks movement to a surface.",
          },
        ],
      },
      {
        slug: "duration-deadline", zh: "截止与持续", en: "By and until",
        examples: [
          {
            prompt: "Finish the report ___ noon at the latest.", answer: "by", wrong: ["during","since","on"],
            zh: "by noon 表示最迟中午完成，也可能提前完成。",
            en: "By noon sets the latest finishing time. Earlier is fine.",
          },
          {
            prompt: "We stayed ___ midnight.", answer: "until", wrong: ["during","for","since"],
            zh: "until 指状态持续的终点。for 加时长，during 后面常接事件，如 during lunch。",
            en: "Until marks the end of the stay. For gives its length and during names a period.",
          },
        ],
      },
    ],
  },
  {
    zh: "连词与感叹词", en: "Conjunctions and interjections", topic: "foundation",
    lessons: [
      {
        slug: "connectors", zh: "连接同类成分", en: "Coordination",
        examples: [
          {
            prompt: "Both Jo ___ Kim sing.", answer: "and", wrong: ["or","nor","but"],
            zh: "both … and 连接两个并列主语。两个人一起作主语，谓语用复数形式。",
            en: "Both pairs with and to join two subjects. Together they take a plural verb.",
          },
          {
            prompt: "You can either walk ___ wait.", answer: "or", wrong: ["nor","but","so"],
            zh: "either … or 在这里连接两个动词原形，共用 can。",
            en: "Either pairs with or. Walk and wait share the modal can.",
          },
        ],
      },
      {
        slug: "interjections", zh: "感叹词与说话态度", en: "Interjections",
        examples: [
          {
            prompt: "___! That hurts.", answer: "Ouch", wrong: ["Therefore","Unless","Which"],
            zh: "Ouch 可独立表达突然的疼痛，不是后一句的主语或谓语。",
            en: "Ouch can stand alone as a reaction to pain. The following clause is complete.",
          },
          {
            prompt: "___! What a view!", answer: "Wow", wrong: ["Because","Whether","During"],
            zh: "Wow 表惊叹。后面的 What a view! 是感叹结构，口语中可以没有限定动词。",
            en: "Wow signals surprise or admiration. What a view is a separate exclamation.",
          },
        ],
      },
    ],
  },
];
