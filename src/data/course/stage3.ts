import type { ChapterSpec } from './types';

export const stage3: ChapterSpec[] = [
  {
    zh: "时间与体", en: "Time and aspect", topic: "tense",
    lessons: [
      "tense-system-map",
      {
        slug: "time-view", zh: "语法形式和实际时间", en: "Form versus time",
        examples: [
          {
            prompt: "Our train ___ tomorrow at six.", answer: "leaves", wrong: ["leave","leaving","to leave"],
            zh: "列车时刻表中的将来事件也可用一般现在时。tomorrow 提供时间，leaves 与单数主语一致。",
            en: "A timetable can use a present form for a future event. Train takes leaves.",
          },
          {
            prompt: "If I ___ the answer now, I would tell you.", answer: "knew", wrong: ["knowing","to know","have knew"],
            zh: "knew 在这里表示与现在事实有距离的假设。过去形式不一定指过去时间。",
            en: "Knew expresses distance from reality now. The past form need not locate an event in the past.",
          },
        ],
      },
    ],
  },
  {
    zh: "一般时态", en: "Simple forms", topic: "tense",
    lessons: [
      "present-simple",
      "past-future-simple",
    ],
  },
  {
    zh: "进行体与状态", en: "Progressive forms and states", topic: "tense",
    lessons: [
      "present-continuous",
      {
        slug: "stative-verbs", zh: "同一动词的不同含义", en: "States and activities",
        examples: [
          {
            prompt: "I ___ you are right.", answer: "think", wrong: ["thinking","am think","thinks"],
            zh: "think 表示持有看法时，通常用一般形式。还要看动词在该句中的含义。",
            en: "Think expresses an opinion here. This meaning usually takes a simple form.",
          },
          {
            prompt: "I am ___ about your offer.", answer: "thinking", wrong: ["think","thought","thinks"],
            zh: "think about 可表示正在考虑的活动，可以用进行体。am 后用 thinking。",
            en: "Thinking about the offer describes an activity in progress. Am takes the -ing form here.",
          },
        ],
      },
    ],
  },
  {
    zh: "完成体与参照点", en: "Perfect forms", topic: "tense",
    lessons: [
      "present-perfect",
      "past-perfect-cont",
    ],
  },
  {
    zh: "完成进行体", en: "Perfect continuous", topic: "tense",
    lessons: [
      {
        slug: "perfect-progress", zh: "持续到现在或过去", en: "Ongoing activities",
        examples: [
          {
            prompt: "It has been ___ for hours.", answer: "raining", wrong: ["rained","rain","rains"],
            zh: "从现在回看数小时的下雨过程。雨可能仍在下，也可能刚停，需看语境。",
            en: "The rain continued for hours up to now or just before now. It may have stopped recently.",
          },
          {
            prompt: "She had been ___ for an hour when I arrived.", answer: "waiting", wrong: ["wait","waits","waited"],
            zh: "参照点是我到达的过去时刻。had been waiting 强调在那之前等待了多久。",
            en: "Had been waiting measures the activity up to a past reference point, my arrival.",
          },
        ],
      },
      {
        slug: "future-duration", zh: "从将来的时点回看", en: "Duration at a later point",
        examples: [
          {
            prompt: "By May, I will have been ___ here for a year.", answer: "teaching", wrong: ["teach","teaches","to teach"],
            zh: "站在未来的五月回看，强调到那时教书的累计时长。will 后接 have，have 后接 been。",
            en: "Look back from May at the duration of the teaching. Will takes have and have takes been.",
          },
          {
            prompt: "He said that by May he would have been ___ here for a year.", answer: "living", wrong: ["live","lives","to live"],
            zh: "said 把视角放到过去。would 表示从那时看向后来的五月，未必是假设。",
            en: "Would marks a future seen from the past report. The duration is measured up to May.",
          },
        ],
      },
    ],
  },
  {
    zh: "将来时间的表达", en: "Future reference", topic: "tense",
    lessons: [
      {
        slug: "future-plans", zh: "计划、预测与安排", en: "Plans and predictions",
        examples: [
          {
            prompt: "Look at those clouds. It is going ___.", answer: "to rain", wrong: ["raining","rains","rained"],
            zh: "be going to 可根据当前迹象作预测，也可表示已有打算。后面接动词原形。",
            en: "The clouds provide present evidence for a prediction. Going to also expresses intentions.",
          },
          {
            prompt: "I am ___ my tutor tomorrow.", answer: "meeting", wrong: ["meet","met","meets"],
            zh: "现在进行时可表达已安排好的将来活动。tomorrow 说明见面不在此刻。",
            en: "The present continuous can describe a future arrangement. Tomorrow locates the meeting.",
          },
        ],
      },
      {
        slug: "future-in-past", zh: "过去视角中的将来", en: "Future in the past",
        examples: [
          {
            prompt: "He promised he would ___ later.", answer: "call", wrong: ["called","calls","calling"],
            zh: "从答应的时刻看，打电话发生在之后。would 后用原形，这里不表示反事实。",
            en: "The call is later than the promise. Would takes a base verb in a report of a plan.",
          },
          {
            prompt: "She was going ___, but her phone died.", answer: "to call", wrong: ["called","calls","to calling"],
            zh: "was going to 提及当时的打算。后半句说明为什么计划没能实现。",
            en: "Was going to introduces an earlier intention. The second clause explains why the plan failed.",
          },
        ],
      },
    ],
  },
  {
    zh: "时态对比与呼应", en: "Contrasting time frames", topic: "tense",
    lessons: [
      {
        slug: "future-completion", zh: "将来进行与将来完成", en: "Progress or completion?",
        examples: [
          {
            prompt: "This time tomorrow I will be ___ home.", answer: "flying", wrong: ["fly","flies","to fly"],
            zh: "把镜头放在明天此刻，will be flying 描写那时正在进行的活动。",
            en: "Will be flying places us inside a journey at a particular future moment.",
          },
          {
            prompt: "By then I will have ___ home.", answer: "flown", wrong: ["flew","fly","flies"],
            zh: "从那时回看返程，强调已经飞回。完成助动词 have 选择过去分词 flown。",
            en: "Will have flown looks back at a completed flight. Have takes flown, not the past form flew.",
          },
        ],
      },
      {
        slug: "past-sequence", zh: "过去叙述中的先后", en: "Sequencing past events",
        examples: [
          {
            prompt: "The film had ___ before we arrived.", answer: "begun", wrong: ["began","begins","begin"],
            zh: "had begun 从到达的时刻回看开始的动作。before 已说明先后时，也常可用一般过去时。",
            en: "The past perfect highlights the earlier event. Before can also make the order clear with two simple past verbs.",
          },
          {
            prompt: "We ___ the film when Jo called.", answer: "were watching", wrong: ["was watching","are watch","watching"],
            zh: "过去进行时把看电影作为背景。电话发生在这段时间内，并不说明看电影一定中止。",
            en: "The call took place during the viewing. The continuous form alone does not say whether we stopped.",
          },
        ],
      },
    ],
  },
  {
    zh: "被动语态", en: "Passive constructions", topic: "voice",
    lessons: [
      "passive-voice",
      {
        slug: "passive-variants", zh: "情态被动与 get 被动", en: "Modal and get passives",
        examples: [
          {
            prompt: "The form must be ___ today.", answer: "signed", wrong: ["sign","signs","to sign"],
            zh: "must 后用 be 原形，signed 是过去分词。需要签署的是表格，执行者可不说。",
            en: "Must takes bare be. Signed describes what must happen to the form.",
          },
          {
            prompt: "My phone got ___ yesterday.", answer: "stolen", wrong: ["stole","steal","steals"],
            zh: "口语中 get 加过去分词可表示被动，常突出当事者的遭遇。更中性的说法是 was stolen。",
            en: "Got stolen is a conversational passive. Was stolen is a more neutral alternative.",
          },
        ],
      },
    ],
  },
  {
    zh: "情态动词", en: "Modal meanings", topic: "voice",
    lessons: [
      "modals-core",
      {
        slug: "ability-permission", zh: "能力与许可", en: "Ability and permission",
        examples: [
          {
            prompt: "When I was six, I could ___.", answer: "swim", wrong: ["swam","swims","swimming"],
            zh: "could 表过去的一般能力。描述某次成功完成的事，常用 managed to 或 was able to。",
            en: "Could describes a general ability in childhood. Managed to often highlights a particular success.",
          },
          {
            prompt: "May I ___ here?", answer: "sit", wrong: ["sat","sitting","to sit"],
            zh: "may I 用于较正式地请求许可。日常也可以问 Can I sit here? ",
            en: "May I is a polite way to ask permission. Can I is common in everyday conversation.",
          },
        ],
      },
    ],
  },
  {
    zh: "推测与过去情态", en: "Deductions and past modals", topic: "voice",
    lessons: [
      "modals-deduction",
      {
        slug: "past-modals", zh: "遗憾与不必做的事", en: "Regret and necessity",
        examples: [
          {
            prompt: "I should have ___ first, but I forgot.", answer: "checked", wrong: ["check","checking","checks"],
            zh: "should have checked 表达事后的反思。but I forgot 明确说明并未检查。",
            en: "Should have checked expresses regret here. The final clause confirms that I forgot.",
          },
          {
            prompt: "We needn't have ___. Admission was free.", answer: "paid", wrong: ["pay","paying","pays"],
            zh: "needn’t have paid 表示付了钱，后来发现不必付。didn’t need to pay 本身只说明没有必要。",
            en: "Needn’t have paid implies we paid unnecessarily. Didn’t need to pay alone leaves the action open.",
          },
        ],
      },
    ],
  },
];
