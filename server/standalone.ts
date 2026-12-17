import { serveAiRequest } from './ai/nodeAdapter';
import { createServer, type ServerResponse } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { handleAiChat, handleAiConfig } from './ai/handler';

const MIME_MAP: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

function cacheControlFor(pathname: string): string {
  if (pathname === '/sw.js' || pathname === '/index.html' || pathname === '/') {
    return 'no-cache, no-store, must-revalidate';
  }
  if (pathname.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  return 'public, max-age=3600';
}

async function loadEnvFileIfPresent(filename: string): Promise<void> {
  try {
    const raw = await readFile(resolve(process.cwd(), filename), 'utf8');
    for (const rawLine of raw.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIdx = line.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch {
    // ignore missing env file
  }
}

function resolveStaticCandidate(distRoot: string, pathname: string): string | null {
  try {
    const decoded = decodeURIComponent(pathname);
    if (decoded.includes('\0')) return null;
    const rel = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
    const resolved = resolve(distRoot, rel);
    if (resolved !== distRoot && !resolved.startsWith(distRoot + sep)) {
      return null;
    }
    return resolved;
  } catch {
    return null;
  }
}

async function tryServeFile(
  res: ServerResponse,
  filePath: string,
  cacheHeader: string
): Promise<boolean> {
  try {
    const st = await stat(filePath);
    if (!st.isFile()) return false;
    const content = await readFile(filePath);
    const ext = extname(filePath).toLowerCase();
    res.statusCode = 200;
    res.setHeader('Content-Type', MIME_MAP[ext] || 'application/octet-stream');
    res.setHeader('Cache-Control', cacheHeader);
    res.end(content);
    return true;
  } catch {
    return false;
  }
}

async function start(): Promise<void> {
  await loadEnvFileIfPresent('.env.local');
  await loadEnvFileIfPresent('.env');

  const distRoot = resolve(process.cwd(), process.env.DIST_DIR || 'dist');
  const port = Number.parseInt(process.env.PORT || '3000', 10);
  const host = process.env.HOST || '0.0.0.0';

  const server = createServer((req, res) => {
    void (async () => {
      const reqUrl = req.url || '/';
      const parsed = new URL(reqUrl, `http://127.0.0.1:${port}`);
      const { pathname } = parsed;

      if (pathname === '/healthz') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('ok');
        return;
      }

      if (pathname === '/api/ai/config' || pathname === '/api/ai/chat') {
        const handler = pathname === '/api/ai/config' ? handleAiConfig : handleAiChat;
        await serveAiRequest(req, res, (request) => handler(request, process.env));
        return;
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.statusCode = 405;
        res.end('Method Not Allowed');
        return;
      }

      const candidate = resolveStaticCandidate(distRoot, pathname);
      if (candidate && (await tryServeFile(res, candidate, cacheControlFor(pathname)))) {
        return;
      }

      const fallback = resolve(distRoot, 'index.html');
      if (await tryServeFile(res, fallback, 'no-cache, no-store, must-revalidate')) {
        return;
      }

      res.statusCode = 404;
      res.end('Not Found');
    })().catch(() => {
      if (!res.writableEnded) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'INTERNAL_SERVER_ERROR' }));
      }
    });
  });

  server.listen(port, host, () => {
    const address = server.address();
    const actualPort = address && typeof address === 'object' ? address.port : port;
    console.log(`Syntax Lab standalone server listening on http://${host}:${actualPort}`);
  });
}

void start();
