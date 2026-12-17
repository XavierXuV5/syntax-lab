// Run against the actual Node build and Vite middleware, with a loopback-only AI fixture.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { createServer as createViteServer } from 'vite';

const attempts = [];
const host = '127.0.0.1';
const upstream = createServer(async (req, res) => {
  let data = '';
  for await (const chunk of req) data += chunk;
  const body = JSON.parse(data);
  attempts.push(body);
  if (body.model === 'primary') {
    res.writeHead(503).end();
  } else {
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    res.end('data: {"choices":[{"delta":{"content":"fallback ok"}}]}\n\ndata: [DONE]\n\n');
  }
});
upstream.listen(0, host);
await once(upstream, 'listening');
Object.assign(process.env, {
  HOST: host, PORT: '0', DIST_DIR: 'dist',
  AI_PROVIDER_BASE_URL: `http://${host}:${upstream.address().port}`,
  AI_PROVIDER_API_KEY: 'local-fixture',
  AI_ALLOWED_MODELS: 'primary,backup',
  AI_DEFAULT_MODEL: 'primary', AI_FALLBACK_MODEL: 'backup',
  AI_SITE_ACCESS_CODE: '', AI_REQUESTS_PER_MINUTE: '1',
});

async function verify(base) {
  attempts.length = 0;
  const chat = (body, extra = {}) => fetch(base + '/api/ai/chat', {
    method: 'POST', body, signal: AbortSignal.timeout(5000), ...extra,
  });
  const oversized = 'a'.repeat(65537);
  assert.equal((await chat(oversized)).status, 413);
  const chunks = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(oversized));
      controller.close();
    },
  });
  assert.equal((await chat(chunks, { duplex: 'half' })).status, 413);
  const body = JSON.stringify({
    page: 'practice', lessonSlug: 'present-perfect', sampleId: 'art-book', stepIndex: 0.5,
    extraContext: { questionPrompt: 'Practice example' },
    messages: [{ role: 'user', content: 'explain' }],
  });
  const response = await chat(body);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /fallback ok/);
  assert.equal((await chat(body)).status, 429);
  assert.deepEqual(attempts.map((r) => r.model), ['primary', 'backup']);
  const [system, user] = attempts[0].messages;
  assert.match(system.content, /present-perfect/);
  assert.doesNotMatch(system.content, /Practice example|a book/);
  assert.match(user.content, /Practice example/);
}

const child = spawn(process.execPath, ['dist-server/standalone.mjs'], { stdio: ['ignore', 'pipe', 'inherit'] });
let vite;
try {
  const [output] = await once(child.stdout, 'data', { signal: AbortSignal.timeout(5000) });
  const base = String(output).match(/http:\/\/127\.0\.0\.1:\d+/)[0];
  assert.equal((await fetch(base + '/healthz')).status, 200);
  const html = await (await fetch(base)).text();
  const worker = await (await fetch(base + '/sw.js')).text();
  const assets = Array.from(html.matchAll(/"(\/assets\/[^"]+\.(?:css|js))"/g), (m) => m[1]);
  assert.ok(assets.length >= 2);
  for (const url of assets) assert.ok(worker.includes(url));
  await verify(base);
  console.log('Standalone AI and offline manifest passed');
  vite = await createViteServer({ server: { host, port: 0, open: false } });
  await vite.listen();
  await verify(`http://${host}:${vite.httpServer.address().port}`);
  console.log('Vite AI passed');
} finally {
  child.kill();
  upstream.close();
  await vite?.close();
}
