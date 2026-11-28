import { createReadStream } from 'node:fs';
import { access, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./dist', import.meta.url));
const port = Number(process.env.PORT || 4000);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
};

function filePath(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname);
  const relativePath = normalize(pathname).replace(/^([.][.][/\\])+/, '');
  return join(root, relativePath);
}

async function serve(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }

  let requestedPath;
  try {
    requestedPath = filePath(request.url);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  let target = requestedPath;
  try {
    const details = await stat(target);
    if (details.isDirectory()) target = join(target, 'index.html');
  } catch {
    target = join(root, 'index.html');
  }

  try {
    await access(target);
    const type = contentTypes[extname(target)] || 'application/octet-stream';
    response.writeHead(200, { 'Content-Type': type });
    if (request.method === 'HEAD') response.end();
    else createReadStream(target).pipe(response);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}

createServer((request, response) => {
  serve(request, response).catch(() => {
    if (!response.headersSent) response.writeHead(500);
    response.end();
  });
}).listen(port, '0.0.0.0', () => {
  console.log(`Serving ${root} on port ${port}`);
});
