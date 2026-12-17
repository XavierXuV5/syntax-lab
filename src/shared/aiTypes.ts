import type { GrammarLevel, Lang } from '../types';

export type AiPageContext = 'learn' | 'tenses' | 'practice' | 'chart' | 'challenge';

export interface AiChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AiExtraContext {
  questionPrompt?: string;
  userAnswer?: string;
  correctAnswer?: string;
  tenseCoord?: string;
  tenseFormula?: string;
  level?: GrammarLevel;
}

export interface AiChatRequestBody {
  page: AiPageContext;
  lessonSlug?: string;
  stepIndex?: number;
  sampleId?: string;
  lang: Lang;
  extraContext?: AiExtraContext;
  messages: AiChatMessage[];
}

export interface AiConfigResponse {
  enabled: boolean;
  requiresAccessCode: boolean;
}
