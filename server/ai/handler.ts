import type { AiChatMessage, AiChatRequestBody, AiConfigResponse } from '../../src/shared/aiTypes';
import { fetchCpaModels, requestCpaChatStream, type CpaUpstreamConfig } from './cpaClient';
import { buildTutorSystemPrompt } from './prompts';

export type EnvMap = Record<string, string | undefined>;

const DEFAULT_TIMEOUT_MS = 45000;
const DEFAULT_MAX_TURNS = 8;
const DEFAULT_PRIMARY_MODEL = 'gemini-3-flash';
const DEFAULT_FALLBACK_MODEL = 'gemini-4-hydrogen-xhigh';
const MODEL_CACHE_TTL_MS = 60_000;
const MAX_MESSAGE_CHARS = 2000;
const MAX_TOTAL_CHARS = 12000;
const MAX_REQUEST_BYTES = 64 * 1024;
const requestTimes: number[] = [];

function reserveRequest(limit: number, now = Date.now()): boolean {
  while (requestTimes.length && requestTimes[0] <= now - 60_000) requestTimes.shift();
  if (requestTimes.length >= limit) return false;
  requestTimes.push(now);
  return true;
}

async function readPayload(request: Request): Promise<string | null> {
  if (Number(request.headers.get('content-length')) > MAX_REQUEST_BYTES) return null;
  if (!request.body) return '';
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return text + decoder.decode();
      total += value.byteLength;
      if (total > MAX_REQUEST_BYTES) return null;
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

let cachedModels: { key: string; expiresAt: number; models: string[] } | null = null;

export function clearAiModelCacheForTests(): void {
  cachedModels = null;
}

function readEnv(key: string, env?: EnvMap): string {
  const fromOverride = env?.[key];
  if (typeof fromOverride === 'string') return fromOverride.trim();
  const fromProcess =
    typeof globalThis !== 'undefined' &&
    typeof (globalThis as { process?: { env?: EnvMap } }).process?.env?.[key] === 'string'
      ? (globalThis as { process?: { env?: EnvMap } }).process!.env![key]!
      : '';
  return fromProcess.trim();
}

function parsePositiveInt(raw: string, fallback: number): number {
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export interface ResolvedAiRuntimeConfig {
  enabled: boolean;
  upstream: CpaUpstreamConfig;
  fallbackModel: string;
  allowedModels: string[];
  accessCode: string;
  maxTurns: number;
}

export function resolveAiRuntimeConfig(env?: EnvMap): ResolvedAiRuntimeConfig {
  const baseUrl = readEnv('AI_PROVIDER_BASE_URL', env);
  const apiKey = readEnv('AI_PROVIDER_API_KEY', env);
  const defaultModel = readEnv('AI_DEFAULT_MODEL', env) || DEFAULT_PRIMARY_MODEL;
  const fallbackModel = readEnv('AI_FALLBACK_MODEL', env) || DEFAULT_FALLBACK_MODEL;
  const rawAllowed = readEnv('AI_ALLOWED_MODELS', env);
  const allowedModels = rawAllowed
    ? rawAllowed
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean)
    : [];
  const accessCode = readEnv('AI_SITE_ACCESS_CODE', env);
  const maxTurns = parsePositiveInt(readEnv('AI_MAX_HISTORY_TURNS', env), DEFAULT_MAX_TURNS);
  const timeoutMs = parsePositiveInt(readEnv('AI_UPSTREAM_TIMEOUT_MS', env), DEFAULT_TIMEOUT_MS);

  return {
    enabled: Boolean(baseUrl && apiKey),
    upstream: {
      baseUrl,
      apiKey,
      defaultModel,
      timeoutMs,
    },
    fallbackModel,
    allowedModels,
    accessCode,
    maxTurns,
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function pickPreferredModel(candidates: string[], primaryModel: string, fallbackModel: string): string {
  if (candidates.length === 0) return primaryModel;
  if (candidates.includes(primaryModel)) return primaryModel;
  if (fallbackModel && candidates.includes(fallbackModel)) return fallbackModel;
  return candidates[0];
}

async function resolveServerModel(cfg: ResolvedAiRuntimeConfig): Promise<string> {
  if (cfg.allowedModels.length > 0) {
    return pickPreferredModel(cfg.allowedModels, cfg.upstream.defaultModel, cfg.fallbackModel);
  }

  const cacheKey = cfg.upstream.baseUrl;
  const now = Date.now();
  let probed: string[];
  if (cachedModels && cachedModels.key === cacheKey && cachedModels.expiresAt > now) {
    probed = cachedModels.models;
  } else {
    probed = await fetchCpaModels(cfg.upstream, 3500);
    if (probed.length > 0) {
      cachedModels = { key: cacheKey, expiresAt: now + MODEL_CACHE_TTL_MS, models: probed };
    }
  }

  return pickPreferredModel(probed, cfg.upstream.defaultModel, cfg.fallbackModel);
}

function canFallbackAtRuntime(cfg: ResolvedAiRuntimeConfig, currentModel: string): boolean {
  if (!cfg.fallbackModel || cfg.fallbackModel === currentModel) return false;
  return cfg.allowedModels.length === 0 || cfg.allowedModels.includes(cfg.fallbackModel);
}

async function isUpstreamAuthFailure(res: Response): Promise<boolean> {
  try {
    const err = (await res.clone().json()) as { error?: string; status?: number };
    return err.error === 'UPSTREAM_ERROR' && (err.status === 401 || err.status === 403);
  } catch {
    return false;
  }
}

export async function handleAiConfig(_request: Request, env?: EnvMap): Promise<Response> {
  const cfg = resolveAiRuntimeConfig(env);
  const payload: AiConfigResponse = {
    enabled: cfg.enabled,
    requiresAccessCode: Boolean(cfg.accessCode),
  };
  return jsonResponse(payload, 200);
}

function sanitizeMessages(raw: unknown, maxTurns: number): AiChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const cleaned: AiChatMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== 'user' && role !== 'assistant') return null;
    if (typeof content !== 'string') return null;
    const trimmed = content.trim();
    if (!trimmed) continue;
    if (trimmed.length > MAX_MESSAGE_CHARS) {
      cleaned.push({ role, content: trimmed.slice(0, MAX_MESSAGE_CHARS) });
    } else {
      cleaned.push({ role, content: trimmed });
    }
  }
  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return null;
  }

  const sliced = cleaned.slice(-(maxTurns * 2));
  let totalChars = 0;
  const withinBudget: AiChatMessage[] = [];
  for (let i = sliced.length - 1; i >= 0; i--) {
    const msg = sliced[i];
    if (totalChars + msg.content.length > MAX_TOTAL_CHARS && withinBudget.length > 0) {
      break;
    }
    totalChars += msg.content.length;
    withinBudget.unshift(msg);
  }
  return withinBudget;
}

export async function handleAiChat(request: Request, env?: EnvMap): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'METHOD_NOT_ALLOWED', message: 'Use POST.' }, 405);
  }

  const cfg = resolveAiRuntimeConfig(env);
  if (!cfg.enabled) {
    return jsonResponse(
      {
        error: 'AI_NOT_CONFIGURED',
        message: 'AI service is not configured on the server.',
      },
      503
    );
  }

  if (cfg.accessCode) {
    const provided = (request.headers.get('x-access-code') || '').trim();
    if (!provided) {
      return jsonResponse(
        { error: 'ACCESS_CODE_REQUIRED', message: 'Access code is required.' },
        401
      );
    }
    if (provided !== cfg.accessCode) {
      return jsonResponse(
        { error: 'INVALID_ACCESS_CODE', message: 'Invalid access code.' },
        401
      );
    }
  }

  let body: AiChatRequestBody;
  try {
    const payload = await readPayload(request);
    if (payload === null) return jsonResponse({ error: 'REQUEST_TOO_LARGE' }, 413);
    body = JSON.parse(payload) as AiChatRequestBody;
  } catch {
    return jsonResponse({ error: 'INVALID_JSON', message: 'Request body must be valid JSON.' }, 400);
  }

  if (!body || typeof body !== 'object') {
    return jsonResponse({ error: 'INVALID_BODY', message: 'Invalid request payload.' }, 400);
  }

  const sanitizedMessages = sanitizeMessages(body.messages, cfg.maxTurns);
  if (!sanitizedMessages) {
    return jsonResponse(
      { error: 'INVALID_MESSAGES', message: 'Messages must end with a non-empty user message.' },
      400
    );
  }

  const limit = parsePositiveInt(readEnv('AI_REQUESTS_PER_MINUTE', env), 60);
  if (!reserveRequest(limit)) return jsonResponse({ error: 'RATE_LIMITED' }, 429);
  const resolvedModel = await resolveServerModel(cfg);

  const safeBody: AiChatRequestBody = {
    page: ['learn', 'practice', 'tenses', 'challenge', 'chart'].includes(body.page) ? body.page : 'learn',
    lessonSlug: typeof body.lessonSlug === 'string' ? body.lessonSlug : 'nouns-articles',
    stepIndex: typeof body.stepIndex === 'number' ? body.stepIndex : 0,
    sampleId: typeof body.sampleId === 'string' ? body.sampleId : undefined,
    lang: body.lang === 'en' ? 'en' : 'zh',
    messages: sanitizedMessages,
  };

  const systemPrompt = buildTutorSystemPrompt(safeBody);
  // Client-supplied context belongs to the user message, never the system instructions.
  const extra = body.extraContext;
  if (extra && typeof extra === 'object') {
    const context = Object.fromEntries(
      (['level', 'questionPrompt', 'userAnswer', 'correctAnswer', 'tenseCoord', 'tenseFormula'] as const)
        .filter((key) => typeof extra[key] === 'string')
        .map((key) => [key, extra[key]!.slice(0, 500)])
    );
    const last = sanitizedMessages[sanitizedMessages.length - 1];
    last.content = 'Page context: ' + JSON.stringify(context) + '\n' + last.content;
  }
  const upstreamMessages = [{ role: 'system' as const, content: systemPrompt }, ...sanitizedMessages];

  const primaryRes = await requestCpaChatStream(
    cfg.upstream,
    {
      model: resolvedModel,
      messages: upstreamMessages,
    },
    request.signal
  );

  if (
    !primaryRes.ok &&
    !request.signal?.aborted &&
    canFallbackAtRuntime(cfg, resolvedModel) &&
    !(await isUpstreamAuthFailure(primaryRes))
  ) {
    if (cachedModels?.key === cfg.upstream.baseUrl) {
      cachedModels = null;
    }
    return requestCpaChatStream(
      cfg.upstream,
      {
        model: cfg.fallbackModel,
        messages: upstreamMessages,
      },
      request.signal
    );
  }

  return primaryRes;
}
