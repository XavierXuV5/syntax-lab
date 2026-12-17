import { serveAiRequest } from './server/ai/nodeAdapter.ts';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';

interface AiHandlerModule {
  handleAiConfig(request: Request, env?: Record<string, string | undefined>): Promise<Response>;
  handleAiChat(request: Request, env?: Record<string, string | undefined>): Promise<Response>;
}

function localAiMiddlewarePlugin(env: Record<string, string>): Plugin {
  return {
    name: 'syntaxlab-local-ai-bff',
    configureServer(server) {
      server.middlewares.use(async (rawReq, rawRes, next) => {
        const req = rawReq as unknown as import('node:http').IncomingMessage;
        const res = rawRes as unknown as import('node:http').ServerResponse;
        const pathname = (req.url || '').split('?')[0];
        if (pathname !== '/api/ai/config' && pathname !== '/api/ai/chat') {
          next();
          return;
        }

        try {
          const { handleAiConfig, handleAiChat } = (await server.ssrLoadModule(
            '/server/ai/handler.ts'
          )) as AiHandlerModule;
          const handler = pathname === '/api/ai/config' ? handleAiConfig : handleAiChat;
          await serveAiRequest(req, res, (request) => handler(request, env));
        } catch {
          if (!res.writableEnded) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'LOCAL_BFF_ERROR' }));
          }
        }
      });
    },
  };
}

function precacheApp(): Plugin {
  return {
    name: 'syntaxlab-precache',
    apply: 'build',
    async writeBundle(options, bundle) {
      const root = options.dir || 'dist';
      const assets = Object.keys(bundle).filter((name) => /\.(js|css)$/.test(name)).sort();
      if (!assets.length) throw new Error('Missing app assets for offline use');
      const template = await readFile('public/sw.js', 'utf8');
      const html = await readFile(resolve(root, 'index.html'), 'utf8');
      const urls = JSON.stringify(assets.map((name) => '/' + name));
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(template + html + urls));
      const version = Array.from(new Uint8Array(digest).slice(0, 10), (b) => b.toString(16).padStart(2, '0')).join('');
      await writeFile(resolve(root, 'sw.js'), template.replace('__VERSION__', version).replace('/* assets */ []', urls));
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [localAiMiddlewarePlugin(env), precacheApp()],
  };
});
