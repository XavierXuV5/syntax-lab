import type { GrammarTopic } from '../../types';

export interface WorkedExample {
  prompt: string;
  answer: string;
  wrong: [string, string, string];
  zh: string;
  en: string;
}

export interface Contrast {
  slug: string;
  zh: string;
  en: string;
  examples: [WorkedExample, WorkedExample];
}

export interface ChapterSpec {
  zh: string;
  en: string;
  topic: GrammarTopic;
  // A slug points to an existing interactive lesson, keeping saved links stable.
  lessons: (string | Contrast)[];
}
