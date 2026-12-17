import type { PracticeBankItem } from './practiceBank';

const exercises: Omit<PracticeBankItem, 'fullTemplate'>[] = [
  {
    id: "q-reflexive",
    lessonSlug: "pronouns-cases",
    level: "beginner",
    topic: "foundation",
    prompt: "Without a teacher, Mia taught ___ to play chess.",
    answer: "herself",
    distractors: [
      "she",
      "herselves",
      "hers"
    ],
    focusLabelZh: "反身代词",
    focusLabelEn: "Reflexive pronouns",
    hintZh: "主语与宾语指同一人。",
    hintEn: "Mia is both subject and object.",
    explanationZh: "teach oneself 表示自学，Mia 对应 herself。",
    explanationEn: "Use herself when Mia teaches herself a skill."
  },
  {
    id: "q-faster",
    lessonSlug: "adj-adv-comp",
    level: "beginner",
    topic: "foundation",
    prompt: "This train is ___ than the old one.",
    answer: "faster",
    distractors: [
      "fast",
      "fastest",
      "more faster"
    ],
    focusLabelZh: "比较级",
    focusLabelEn: "Comparatives",
    hintZh: "比较两列车的速度。",
    hintEn: "Compare two trains using fast.",
    explanationZh: "than 引出比较对象，fast 加 -er，不再加 more。",
    explanationEn: "Add -er to fast before than. Do not add more as well."
  },
  {
    id: "q-carefully",
    lessonSlug: "adj-adv-comp",
    level: "beginner",
    topic: "foundation",
    prompt: "The nurse checked each label ___.",
    answer: "carefully",
    distractors: [
      "careful",
      "carefulness",
      "care"
    ],
    focusLabelZh: "副词",
    focusLabelEn: "Adverbs",
    hintZh: "用 careful 的适当形式修饰检查动作。",
    hintEn: "Modify checked with a form of careful.",
    explanationZh: "修饰动词 checked 需要副词 carefully。",
    explanationEn: "The adverb carefully describes how the nurse checked the labels."
  },
  {
    id: "q-linking",
    lessonSlug: "five-patterns",
    level: "beginner",
    topic: "foundation",
    prompt: "After the long walk, we felt ___.",
    answer: "tired",
    distractors: [
      "tiredly",
      "tiredness",
      "to tire"
    ],
    focusLabelZh: "主系表",
    focusLabelEn: "Subject complement",
    hintZh: "描述我们当时的状态。",
    hintEn: "Describe our state after the walk.",
    explanationZh: "felt 作系动词，后接形容词 tired 作表语。",
    explanationEn: "Felt links the subject we to the adjective tired."
  },
  {
    id: "q-object-complement",
    lessonSlug: "five-patterns",
    level: "beginner",
    topic: "foundation",
    prompt: "The news made everyone ___.",
    answer: "happy",
    distractors: [
      "happily",
      "happiness",
      "are happy"
    ],
    focusLabelZh: "宾语补足语",
    focusLabelEn: "Object complement",
    hintZh: "描述消息带来的心情。",
    hintEn: "Describe how everyone felt.",
    explanationZh: "make + 宾语 + 形容词，happy 说明宾语的状态。",
    explanationEn: "Happy is an adjective describing the object everyone after made."
  },
  {
    id: "q-there-many",
    lessonSlug: "be-there-be",
    level: "beginner",
    topic: "foundation",
    prompt: "There ___ three tickets left right now.",
    answer: "are",
    distractors: [
      "is",
      "was",
      "has"
    ],
    focusLabelZh: "存在句",
    focusLabelEn: "There be",
    hintZh: "注意 tickets 的数。",
    hintEn: "Check the number of tickets.",
    explanationZh: "three tickets 是复数，现在时用 are。",
    explanationEn: "Three tickets is plural, so the present form is are."
  },
  {
    id: "q-goes",
    lessonSlug: "present-simple",
    level: "beginner",
    topic: "tense",
    prompt: "Leo ___ to school by bike every day.",
    answer: "goes",
    distractors: [
      "go",
      "going",
      "gos"
    ],
    focusLabelZh: "三单变化",
    focusLabelEn: "Third person singular",
    hintZh: "用 go 的一般现在时。",
    hintEn: "Use the simple present of go.",
    explanationZh: "Leo 为第三人称单数，go 加 -es。",
    explanationEn: "Leo takes the third-person singular form goes."
  },
  {
    id: "q-writing",
    lessonSlug: "present-continuous",
    level: "beginner",
    topic: "tense",
    prompt: "Please be quiet. I ___ a report right now.",
    answer: "am writing",
    distractors: [
      "am write",
      "am writeing",
      "is writing"
    ],
    focusLabelZh: "进行时拼写",
    focusLabelEn: "Present continuous",
    hintZh: "用 write 的现在进行时。",
    hintEn: "Use write in the present continuous.",
    explanationZh: "I 搭配 am，write 去掉末尾 e 再加 -ing。",
    explanationEn: "Use am with I and drop the final e of write before adding -ing."
  },
  {
    id: "q-will-call",
    lessonSlug: "past-future-simple",
    level: "beginner",
    topic: "tense",
    prompt: "I will ___ you when I arrive.",
    answer: "call",
    distractors: [
      "called",
      "calling",
      "calls"
    ],
    focusLabelZh: "一般将来时",
    focusLabelEn: "Simple future",
    hintZh: "观察 will 后的动词。",
    hintEn: "Check the verb after will.",
    explanationZh: "will 后接动词原形 call。",
    explanationEn: "Will takes the base form call."
  },
  {
    id: "q-has-not",
    lessonSlug: "present-perfect",
    level: "intermediate",
    topic: "tense",
    prompt: "My brother has never ___ a horse.",
    answer: "ridden",
    distractors: [
      "rode",
      "ride",
      "riding"
    ],
    focusLabelZh: "现在完成时",
    focusLabelEn: "Present perfect",
    hintZh: "选 ride 的正确形式。",
    hintEn: "Choose a form of ride.",
    explanationZh: "has 后用过去分词，ride 的三态是 ride、rode、ridden。",
    explanationEn: "Use the past participle ridden after has."
  },
  {
    id: "q-was-cooking",
    lessonSlug: "past-perfect-cont",
    level: "intermediate",
    topic: "tense",
    prompt: "At eight last night, I was ___ dinner.",
    answer: "cooking",
    distractors: [
      "cook",
      "cooked",
      "to cook"
    ],
    focusLabelZh: "过去进行时",
    focusLabelEn: "Past continuous",
    hintZh: "当时正在做饭。",
    hintEn: "The action was in progress.",
    explanationZh: "过去进行时由 was 或 were 加现在分词构成。",
    explanationEn: "The past continuous combines was with cooking."
  },
  {
    id: "q-future-progress",
    lessonSlug: "tense-system-map",
    level: "intermediate",
    topic: "tense",
    prompt: "At noon tomorrow, we will be ___ over the Alps.",
    answer: "flying",
    distractors: [
      "fly",
      "flew",
      "flies"
    ],
    focusLabelZh: "将来进行时",
    focusLabelEn: "Future continuous",
    hintZh: "表示届时正在飞行，用 fly。",
    hintEn: "Use fly for an action in progress.",
    explanationZh: "将来进行时的结构是 will be + 现在分词。",
    explanationEn: "Use will be flying for an action in progress at a future time."
  },
  {
    id: "q-was-sent",
    lessonSlug: "passive-voice",
    level: "intermediate",
    topic: "voice",
    prompt: "The invitation was ___ by email yesterday.",
    answer: "sent",
    distractors: [
      "send",
      "sending",
      "sends"
    ],
    focusLabelZh: "一般过去时被动",
    focusLabelEn: "Past passive",
    hintZh: "请柬是被发送的。",
    hintEn: "The invitation received the action.",
    explanationZh: "被动语态由 be 加过去分词构成，send 的过去分词是 sent。",
    explanationEn: "Was takes the past participle sent in this passive sentence."
  },
  {
    id: "q-can-swim",
    lessonSlug: "modals-core",
    level: "intermediate",
    topic: "voice",
    prompt: "My little sister can ___ across the pool.",
    answer: "swim",
    distractors: [
      "swims",
      "swimming",
      "to swim"
    ],
    focusLabelZh: "情态动词",
    focusLabelEn: "Modal verbs",
    hintZh: "表示能力。",
    hintEn: "Express ability using swim.",
    explanationZh: "情态动词 can 后接动词原形。",
    explanationEn: "Can takes the base form swim even with a singular subject."
  },
  {
    id: "q-must-left",
    lessonSlug: "modals-deduction",
    level: "intermediate",
    topic: "voice",
    prompt: "I must have ___ my keys at home.",
    answer: "left",
    distractors: [
      "leave",
      "leaving",
      "leaves"
    ],
    focusLabelZh: "过去推测",
    focusLabelEn: "Past deduction",
    hintZh: "用 leave 表达对过去的推测。",
    hintEn: "Use leave to infer what happened.",
    explanationZh: "must have 后接过去分词，leave 变为 left。",
    explanationEn: "Must have left expresses a strong conclusion about the past."
  },
  {
    id: "q-embedded",
    lessonSlug: "compound-noun-clause",
    level: "intermediate",
    topic: "clause",
    prompt: "Could you tell me where ___?",
    answer: "the station is",
    distractors: [
      "is the station",
      "does the station",
      "the station be"
    ],
    focusLabelZh: "宾语从句语序",
    focusLabelEn: "Embedded questions",
    hintZh: "注意从句内部的语序。",
    hintEn: "Check word order inside the clause.",
    explanationZh: "宾语从句用陈述语序，主语 the station 在 is 前。",
    explanationEn: "Use subject before verb in the embedded question where the station is."
  },
  {
    id: "q-whose",
    lessonSlug: "relative-clauses",
    level: "intermediate",
    topic: "clause",
    prompt: "I met a writer ___ novels have won several prizes.",
    answer: "whose",
    distractors: [
      "who",
      "which",
      "whom"
    ],
    focusLabelZh: "关系限定词",
    focusLabelEn: "Possessive relative",
    hintZh: "小说属于这位作家。",
    hintEn: "The novels belong to the writer.",
    explanationZh: "whose 修饰 novels，表示所属关系。",
    explanationEn: "Whose links the writer to the novels they wrote."
  },
  {
    id: "q-when-arrives",
    lessonSlug: "adverbial-clauses",
    level: "intermediate",
    topic: "clause",
    prompt: "I will text you as soon as the plane ___.",
    answer: "lands",
    distractors: [
      "will land",
      "land",
      "landing"
    ],
    focusLabelZh: "时间状语从句",
    focusLabelEn: "Time clauses",
    hintZh: "飞机降落后我就发消息。",
    hintEn: "Use land in the time clause.",
    explanationZh: "表示将来的时间状语从句用一般现在时，单数主语搭配 lands。",
    explanationEn: "Use the simple present lands after as soon as for future time."
  },
  {
    id: "q-decided",
    lessonSlug: "infinitive-to-do",
    level: "advanced",
    topic: "nonfinite",
    prompt: "They decided ___ the meeting until Friday.",
    answer: "to postpone",
    distractors: [
      "postponing",
      "postpone",
      "postponed"
    ],
    focusLabelZh: "不定式作宾语",
    focusLabelEn: "Infinitive complement",
    hintZh: "观察 decide 的搭配。",
    hintEn: "Check the pattern after decide.",
    explanationZh: "decide 后用 to do 表示决定做某事。",
    explanationEn: "Decide takes a to-infinitive, here to postpone."
  },
  {
    id: "q-enjoy",
    lessonSlug: "participles-gerund",
    level: "advanced",
    topic: "nonfinite",
    prompt: "Nora enjoys ___ bread on Sundays.",
    answer: "baking",
    distractors: [
      "to bake",
      "bake",
      "baked"
    ],
    focusLabelZh: "动名词作宾语",
    focusLabelEn: "Gerund object",
    hintZh: "观察 enjoy 的搭配。",
    hintEn: "Check the pattern after enjoy.",
    explanationZh: "enjoy 后用动名词，bake 去 e 加 -ing。",
    explanationEn: "Enjoy takes a gerund. Drop the final e of bake to form baking."
  },
  {
    id: "q-with-closed",
    lessonSlug: "absolute-construction",
    level: "advanced",
    topic: "nonfinite",
    prompt: "With all the windows ___, the room became quiet.",
    answer: "closed",
    distractors: [
      "closes",
      "to close",
      "were closed"
    ],
    focusLabelZh: "独立结构",
    focusLabelEn: "With construction",
    hintZh: "窗户已经被关上。",
    hintEn: "All the windows had been shut.",
    explanationZh: "with 后的名词与关窗动作是被动关系，用 closed 表示完成的状态。",
    explanationEn: "Closed describes the resulting state of the windows after with."
  },
  {
    id: "q-if-past",
    lessonSlug: "subjunctive-if",
    level: "advanced",
    topic: "subjunctive",
    prompt: "If we had left earlier, we would have ___ the train.",
    answer: "caught",
    distractors: [
      "catch",
      "catching",
      "catches"
    ],
    focusLabelZh: "过去虚拟条件",
    focusLabelEn: "Past unreal condition",
    hintZh: "用 catch 表示与过去相反的结果。",
    hintEn: "Use catch for an unreal past result.",
    explanationZh: "过去虚拟条件句的主句用 would have 加过去分词。",
    explanationEn: "Would have takes the past participle caught."
  },
  {
    id: "q-were-inversion",
    lessonSlug: "subjunctive-mixed-inv",
    level: "advanced",
    topic: "subjunctive",
    prompt: "___ I in your position, I would ask for help.",
    answer: "Were",
    distractors: [
      "Had",
      "Should",
      "Am"
    ],
    focusLabelZh: "虚拟倒装",
    focusLabelEn: "Conditional inversion",
    hintZh: "省略 If I were 中的 if。",
    hintEn: "Omit if from If I were.",
    explanationZh: "省略 if 时把 were 提到主语前。",
    explanationEn: "Move were before I when omitting if from If I were."
  },
  {
    id: "q-wish",
    lessonSlug: "subjunctive-special",
    level: "advanced",
    topic: "subjunctive",
    prompt: "I wish I ___ more free time right now.",
    answer: "had",
    distractors: [
      "have",
      "will have",
      "having"
    ],
    focusLabelZh: "愿望虚拟",
    focusLabelEn: "Wish about the present",
    hintZh: "表达与现在事实相反的愿望。",
    hintEn: "Express an unreal wish about now.",
    explanationZh: "wish 后用过去式 had 表示与现在事实相反。",
    explanationEn: "Use the past form had after wish for an unreal present situation."
  },
  {
    id: "q-only-then",
    lessonSlug: "inversion-rules",
    level: "advanced",
    topic: "subjunctive",
    prompt: "Only then did I ___ my mistake.",
    answer: "realize",
    distractors: [
      "realized",
      "realizing",
      "realizes"
    ],
    focusLabelZh: "部分倒装",
    focusLabelEn: "Partial inversion",
    hintZh: "时态由 did 承担。",
    hintEn: "Did already carries the tense.",
    explanationZh: "Only then 前置引起部分倒装，did 后接动词原形。",
    explanationEn: "After inversion with did, keep realize in the base form."
  },
  {
    id: "q-agreement",
    lessonSlug: "cleft-agreement",
    level: "advanced",
    topic: "subjunctive",
    prompt: "The list of names ___ on my desk right now.",
    answer: "is",
    distractors: [
      "are",
      "were",
      "be"
    ],
    focusLabelZh: "主谓一致",
    focusLabelEn: "Subject agreement",
    hintZh: "找到主语的中心词。",
    hintEn: "Find the head of the subject.",
    explanationZh: "主语中心词是单数 list，介词短语 of names 不影响谓语的数。",
    explanationEn: "The singular head list controls agreement, even though names is plural."
  },
  {
    id: "q-report",
    lessonSlug: "long-sentence-lab",
    level: "advanced",
    topic: "clause",
    prompt: "The report that the students submitted yesterday ___ two major errors.",
    answer: "contains",
    distractors: [
      "contain",
      "containing",
      "to contain"
    ],
    focusLabelZh: "长句主干",
    focusLabelEn: "Main clause",
    hintZh: "用 contain 的一般现在时，先去掉定语从句。",
    hintEn: "Use present simple contain. Set aside the relative clause.",
    explanationZh: "主干是 The report contains two major errors，students 是从句主语。",
    explanationEn: "The report is the singular subject of contains. The word students belongs to the relative clause."
  },
  {
    id: "q-bridges",
    lessonSlug: "long-sentence-lab",
    level: "advanced",
    topic: "clause",
    prompt: "The bridges built across the river in 1980 ___ still in use today.",
    answer: "are",
    distractors: [
      "is",
      "was",
      "being"
    ],
    focusLabelZh: "长句修饰语",
    focusLabelEn: "Reduced relative clause",
    hintZh: "找出 built 短语修饰的名词。",
    hintEn: "Find the noun modified by built.",
    explanationZh: "built 引导的过去分词短语修饰 bridges，主句的复数主语搭配 are。",
    explanationEn: "Built across the river in 1980 modifies bridges. The plural subject takes are."
  }
];

export const LESSON_EXERCISES = exercises.map((item) => ({ ...item, fullTemplate: item.prompt }));
