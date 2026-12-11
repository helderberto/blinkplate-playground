import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const routes = { '/': 'home.html', '/pricing': 'pricing.html', '/checkout': 'checkout.html', '/about': 'about.html', '/docs': 'docs.html' };
createServer(async (req, res) => {
  const file = routes[req.url.split('?')[0]];
  if (!file) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(await readFile(new URL(file, import.meta.url)));
}).listen(Number(process.env.PORT), '127.0.0.1');
