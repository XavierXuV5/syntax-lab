import type { Chapter, Lang, Lesson } from '../types';

import { CONTRASTS, contrastLesson } from './course';

const pairs = new Map(CONTRASTS.map((unit) => [unit.slug, unit]));

interface EnglishLesson {
  title: string;
  steps: [label: string, explanation: string, example: string][];
}

const lessons: Record<string, EnglishLesson> = {
  'nouns-articles': {
    title: "Nouns and articles",
    steps: [
      ["Countability", "A singular countable noun usually needs a determiner. Use a plural or an uncountable noun to talk about a whole category.", "I need a pen. Pens are useful. Water is essential."],
      ["First sounds", "Listen to the first sound of the next word. Use an before a vowel sound and a before a consonant sound.", "an hour · a university · an old book"],
      ["Reference", "Use the when your listener can identify the noun. Mentioning it earlier is one way to make it identifiable.", "I saw a dog. The dog followed me."],
    ],
  },
  'pronouns-cases': {
    title: "Pronouns and possession",
    steps: [
      ["Case", "Use a subject form for the person doing the action. Use an object form after a verb or preposition.", "She called me. I spoke to her."],
      ["Possession", "A possessive determiner goes before a noun. A possessive pronoun can replace the whole noun phrase.", "That is her bag. The bag is hers."],
      ["Reflexives", "Use a reflexive pronoun when the subject and object refer to the same person. A reflexive can also emphasize who did something, as in They built it themselves.", "I taught myself. They built it themselves."],
    ],
  },
  'adj-adv-comp': {
    title: "Adjectives and adverbs",
    steps: [
      ["Modifiers", "Choose the form by asking what it describes. An adjective describes a noun, while an adverb can describe an action or another modifier.", "a careful driver · drives very carefully"],
      ["Comparatives", "Compare two things using -er with many short adjectives or more with most long adjectives. Use than to introduce the second item.", "This path is shorter but more difficult than that one."],
      ["Superlatives", "Use a superlative to single out one member of a group. Many short adjectives take -est, while longer ones usually take most.", "It is the shortest route and the most popular one."],
    ],
  },
  'five-patterns': {
    title: "Five basic sentence patterns",
    steps: [
      ["Core patterns", "Find the subject and verb first. The verb determines whether you need an object, a complement or both.", "Birds fly. Birds eat seeds. Birds are quiet."],
      ["Word order", "Put the subject before the verb in a typical statement. Place the object after the verb, then look for any required complement.", "They painted the door blue."],
      ["Two objects", "With two objects, one usually receives the other. An object complement describes or names the object.", "She gave him a key. They elected him captain."],
    ],
  },
  'be-there-be': {
    title: "Be and there is / are",
    steps: [
      ["Forms of be", "Match be to its subject. Use am with I, is with a singular third-person subject, and are with you or a plural subject.", "I am ready. She is ready. We are ready."],
      ["Existence", "Use there plus be to introduce something. Match the verb to the following noun. With a list, the first item often guides agreement in conversation.", "There is a desk. There are two chairs."],
    ],
  },
  'questions-negatives': {
    title: "Questions and negatives",
    steps: [
      ["Do support", "For simple present and simple past questions with a main verb, move do, does or did before the subject. Keep the main verb in its base form.", "She works here. Does she work here?"],
      ["Negatives", "Place not after the first auxiliary. If a simple present or past sentence needs an auxiliary, add do in the appropriate form.", "He does not drive. They did not travel."],
      ["Wh-questions", "Put the question word before the auxiliary when asking about an object, place or time. When asking for the subject, keep statement order.", "Where does she work? Who works here?"],
    ],
  },
  'present-simple': {
    title: "Simple present",
    steps: [
      ["Habits", "Use the simple present for routines, regular events and general truths. Look for a pattern that repeats over time.", "We walk to school every morning."],
      ["Verb endings", "With he, she or it, usually add -s. Some endings take -es. Change consonant plus y to -ies, and remember irregular forms.", "works · watches · studies · has"],
      ["Build a sentence", "Check the subject, choose the matching verb form and add details about when or how often the action happens.", "My sister studies French every evening."],
    ],
  },
  'present-continuous': {
    title: "Present continuous",
    steps: [
      ["In progress", "Use am, is or are plus an -ing form for an activity happening around the present moment.", "The children are playing outside."],
      ["Spelling", "Usually add -ing. Drop a silent final e. Double the final consonant in forms such as running, where a stressed short vowel precedes a single consonant.", "read → reading · write → writing · run → running"],
      ["Include be", "The auxiliary carries tense and agrees with the subject. Make sure you can find it before the -ing form.", "I am reading. She is reading. They are reading."],
    ],
  },
  'past-future-simple': {
    title: "Past and future",
    steps: [
      ["Past events", "Use the simple past for completed events at a finished time. Regular verbs take -ed. Irregular verbs have their own past forms.", "We visited Kyoto and wrote postcards yesterday."],
      ["Plans", "Will often expresses a decision made while speaking. Be going to often describes an existing plan or a prediction based on present evidence.", "I will get the phone. We are going to travel in June."],
      ["Future events", "Choose a future reference point and put the base verb after will. The form stays the same for every subject.", "She will arrive tomorrow."],
    ],
  },
  'present-perfect': {
    title: "Present perfect",
    steps: [
      ["Present results", "Use have or has plus a past participle to connect a past event with a present result or experience.", "I have lost my key. I cannot get in."],
      ["Finished time", "Use the simple past for an event located yesterday. Since yesterday gives a starting point for a period extending to now, as in I have felt ill since yesterday.", "I lost it yesterday. I have already replaced it."],
      ["Duration", "Use “since” for a starting point and “for” for a duration. To describe an ongoing state, choose a verb that can extend through time.", "She has lived here since May. She has been here for months."],
    ],
  },
  'past-perfect-cont': {
    title: "Past perfect and past continuous",
    steps: [
      ["Earlier events", "Choose a reference point in the past. Use had plus a past participle to make clear that another event happened earlier.", "The train had left before we arrived."],
      ["Background", "Use was or were plus an -ing form to describe an action in progress when a shorter event happened.", "We were cooking when the lights went out."],
      ["Sequence", "Compare the timing. The continuous describes the background at that moment. The perfect looks back at an earlier event.", "I was eating when he arrived. I had eaten before he arrived."],
    ],
  },
  'tense-system-map': {
    title: "The tense matrix",
    steps: [
      ["Time and aspect", "Pick a time reference, then choose how to view the action. The grid combines four time perspectives with four patterns. English verbs inflect for present and past. Future reference can also use a present form.", "She works. She is working. She has worked. She has been working."],
      ["Verb chains", "Read the chain from left to right. A modal takes a base verb, perfect have takes a past participle, and continuous be takes an -ing form.", "will + have + been + working"],
    ],
  },
  'passive-voice': {
    title: "Passive voice",
    steps: [
      ["Change the focus", "Make the receiver of the action the subject. Add a by-phrase if the person or thing responsible matters.", "Mia painted the door. The door was painted by Mia."],
      ["Tense in passives", "Use the appropriate form of be and keep the main verb in its past participle form.", "is written · was written · will be written"],
    ],
  },
  'modals-core': {
    title: "Modal verbs",
    steps: [
      ["Base form", "Core modals such as can and must stay the same with every subject. Follow them with the base form of the main verb.", "She can swim. They can swim."],
      ["Prohibition", "Must not means an action is forbidden. Do not have to means the action is optional.", "You must not enter. You do not have to wait."],
    ],
  },
  'modals-deduction': {
    title: "Modal deductions",
    steps: [
      ["Certainty", "Use must for a strong positive inference, might for a possibility and cannot when the evidence rules something out.", "The lights are on. Someone might be home."],
      ["Past deductions", "To make a deduction about an earlier event, use a modal followed by have and a past participle.", "The streets are wet. It must have rained."],
    ],
  },
  'compound-noun-clause': {
    title: "Coordination and noun clauses",
    steps: [
      ["Clause roles", "Coordinating conjunctions can join equal clauses. A noun clause can instead fill a subject or object position inside another clause.", "I called and she answered. I know that she answered."],
      ["That and what", "That introduces a statement. In what she bought, what can mean the thing that or ask which thing. It is the object of bought.", "I know that she bought a book. I know what she bought."],
    ],
  },
  'relative-clauses': {
    title: "Relative clauses",
    steps: [
      ["Find the noun", "Locate the noun being described. Attach the relative clause to it and check which person or thing the clause refers to.", "The book that you lent me was excellent."],
      ["Which or where", "Look inside the relative clause. Which can fill an object position. Where expresses a location and can often be replaced by in which.", "the town which I visited · the town where I lived"],
    ],
  },
  'adverbial-clauses': {
    title: "Adverbial clauses",
    steps: [
      ["Connect ideas", "A subordinate clause can explain when, why or under what condition the main event happens. Choose a conjunction that matches the relationship.", "We stayed inside because it was raining."],
      ["Future conditions", "Use the simple present for a future condition after if or a future time after when. Avoid pairing although with but in the same construction.", "If it stops raining, we will leave."],
    ],
  },
  'infinitive-to-do': {
    title: "To-infinitives",
    steps: [
      ["Infinitive roles", "Find the finite verb first. An infinitive can express a purpose or complete the meaning of another verb.", "She decided to leave. She left to catch a train."],
      ["For or of", "Use for to introduce the person affected by a situation. Use of when the adjective judges the person's behavior.", "It is hard for me to wait. It was kind of you to help."],
    ],
  },
  'participles-gerund': {
    title: "Gerunds and participles",
    steps: [
      ["Verb forms", "An infinitive can show purpose. An -ing participle often describes an active process. A past participle often has a passive meaning.", "a tool to cut glass · a growing tree · a broken window"],
      ["Roles and feelings", "An -ing form can act as a noun. With emotion adjectives, -ing often describes the cause and -ed the person experiencing the feeling.", "Reading is relaxing. I feel relaxed."],
    ],
  },
  'absolute-construction': {
    title: "Participles and absolute phrases",
    steps: [
      ["Shared subject", "The implied subject of an opening participle phrase normally matches the main subject. Check who is doing the action.", "Walking home, I saw a fox."],
      ["Own subject", "If the introductory phrase has a different subject, include it explicitly. The resulting absolute phrase sets the scene.", "Weather permitting, we will go hiking."],
    ],
  },
  'subjunctive-if': {
    title: "Unreal conditions",
    steps: [
      ["Time shift", "Use a past form for a remote present possibility. Use the past perfect to imagine a different past.", "If I knew, I would tell you. If I had known, I would have told you."],
      ["Unreal were", "In formal hypothetical conditions, were can be used with every subject, including I and she.", "If I were you, I would wait."],
    ],
  },
  'subjunctive-mixed-inv': {
    title: "Inverted and mixed conditions",
    steps: [
      ["Omit if", "In formal conditional clauses beginning with had, were or should, move that verb before the subject and omit if.", "Had I known, I would have helped."],
      ["Mixed times", "Choose the time of the condition and the time of the result separately. A different past decision can have a present consequence.", "If I had slept earlier, I would feel better now."],
    ],
  },
  'subjunctive-special': {
    title: "Suggestions and demands",
    steps: [
      ["Recommendations", "After verbs expressing a demand or recommendation, a that-clause can use the base form for every subject. Should plus the base form is also possible.", "They suggested that he leave early."],
      ["Check meaning", "Suggest can mean indicate. Insist can mean maintain that a claim is true. In these meanings, choose a tense appropriate to the facts.", "The evidence suggests that he was there."],
    ],
  },
  'inversion-rules': {
    title: "Inversion",
    steps: [
      ["Move the auxiliary", "After a fronted negative expression, place the auxiliary before the subject. In some location patterns, the whole verb comes first.", "Never have I seen this. Here comes the bus."],
      ["Exceptions", "Keep normal order when only modifies the subject. In location patterns, a pronoun usually stays before the verb.", "Only Mia knew. Here it comes."],
    ],
  },
  'cleft-agreement': {
    title: "Emphasis and agreement",
    steps: [
      ["Cleft sentences", "Identify the emphasized phrase between it was and that or who. Rebuild the basic statement to check the structure.", "It was Sam who called. Sam called."],
      ["Agreement", "Find the head of the subject. Phrases introduced by along with do not change its number. With either … or, the nearer subject often controls agreement.", "The teacher, along with two students, is here."],
    ],
  },
  'long-sentence-lab': {
    title: "Reading complex sentences",
    steps: [
      ["Find the core", "Temporarily set aside modifiers. Find the main subject and its finite verb, then locate any object or complement.", "The report that we read yesterday contains errors. → The report contains errors."],
      ["Attach modifiers", "Restore each relative clause or participle phrase next to the noun it describes. Track the subject of each verb separately.", "In “the report that we read”, the subject of “read” is “we”."],
      ["Rebuild meaning", "Read the core statement first, then add the details in small groups. Check that each detail still refers to the right person or thing.", "The report contains errors. Which report? The one we read yesterday."],
    ],
  },
};

export function chapterTitle(chapter: Chapter, lang: Lang): string {
  return lang === 'en' ? chapter.titleEn : chapter.title;
}

export function lessonTitle(lesson: Lesson, lang: Lang): string {
  return lang === 'en' ? pairs.get(lesson.slug)?.en ?? lessons[lesson.slug]?.title ?? lesson.title : lesson.title;
}

export function localizeLesson(lesson: Lesson, lang: Lang): Lesson {
  const pair = pairs.get(lesson.slug);
  if (pair && lang === 'en') return contrastLesson(pair, lesson.level, lang);
  const copy = lessons[lesson.slug];
  if (lang !== 'en' || !copy) return lesson;
  return {
    ...lesson,
    title: copy.title,
    subtitle: copy.steps.map(([label]) => label).join(' · '),
    steps: lesson.steps.map((step, index) => {
      if (!copy.steps[index]) return step;
      const [title, explanation, example] = copy.steps[index];
      return {
        ...step, title, shortLabel: title, paragraphs: [explanation],
        note: { label: 'Example', text: example },
      };
    }),
  };
}
