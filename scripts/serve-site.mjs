import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const types = new Map([
  ['html', 'text/html; charset=utf-8'], ['css', 'text/css; charset=utf-8'],
  ['js', 'text/javascript; charset=utf-8'], ['json', 'application/json'],
  ['jpg', 'image/jpeg'], ['svg', 'image/svg+xml'],
  ['png', 'image/png'], ['webp', 'image/webp'], ['mp3', 'audio/mpeg'],
  ['woff', 'font/woff'], ['woff2', 'font/woff2'],
]);
const port = Number(process.env.PORT || 4180);

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  const file = path === '/' ? 'index.html' : path.slice(1);
  const allowed = /^(?:index\.html|gallery\/[\w-]+\.(?:css|js|json|svg)|assets\/screenshots\/[\w-]+\.jpg|play\/(?:[\w-]+\/)+[\w.-]+\.[\w]+)$/.test(file);
  try {
    if (!allowed) throw new Error('File is outside the gallery');
    const body = await readFile(new URL(file, root));
    response.writeHead(200, { 'Content-Type': types.get(file.split('.').at(-1)) || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/'));
