import type { IncomingMessage, ServerResponse } from 'node:http';
import { Readable } from 'node:stream';

type Handler = (request: Request) => Promise<Response>;

// A completed request body also emits 'close'. Only an unfinished response
// closing means the client stopped waiting for the AI stream.
export async function serveAiRequest(
  req: IncomingMessage,
  res: ServerResponse,
  handle: Handler
): Promise<void> {
  const controller = new AbortController();
  res.on('close', () => {
    if (!res.writableEnded) controller.abort();
  });
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
  }
  const init: RequestInit & { duplex: 'half' } = {
    method: req.method,
    headers,
    signal: controller.signal,
    duplex: 'half',
  };
  if (req.method === 'POST') init.body = Readable.toWeb(req);
  const response = await handle(new Request(new URL(req.url || '/', 'http://localhost'), init));
  if (controller.signal.aborted) return;
  res.statusCode = response.status;
  response.headers.forEach((value, key) => res.setHeader(key, value));
  if (response.body) {
    const reader = response.body.getReader();
    try {
      while (!controller.signal.aborted) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    } catch (error) {
      if (res.headersSent) {
        res.destroy();
        return;
      }
      throw error;
    } finally {
      reader.releaseLock();
    }
  }
  if (!controller.signal.aborted) res.end();
}
