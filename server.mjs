import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { restaurants, ngos, vehicles, events, recommendNgo, optimiseRoutes, optimiseHubs, simulate } from './src/engine.mjs';

const types = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript', '.css':'text/css', '.json':'application/json', '.svg':'image/svg+xml' };
const root = process.cwd();
const json = body => JSON.stringify(body, null, 2);
async function parse(req) { let raw=''; for await (const c of req) raw += c; return raw ? JSON.parse(raw) : {}; }
const api = async (req, res, path) => {
  const body = req.method === 'POST' ? await parse(req) : {};
  const result = path === '/api/restaurants' ? restaurants : path === '/api/ngos' ? ngos : path === '/api/surplus' ? events :
    path === '/api/matching/recommend' ? recommendNgo(body.event || events[0], ngos, vehicles, body.now || '2026-08-10T21:05:00') :
    path === '/api/routes/optimize' ? optimiseRoutes(body.events || events, vehicles, body.now || '2026-08-10T21:05:00') :
    path === '/api/hubs/optimize' ? optimiseHubs(restaurants, Number(body.k || 3)) :
    path === '/api/simulation/run' ? simulate(body) : { error: 'Not found' };
  res.writeHead(result.error ? 404 : 200, {'Content-Type':'application/json'}); res.end(json(result));
};
createServer(async (req,res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname.startsWith('/api/')) { try { await api(req,res,pathname); } catch(e) { res.writeHead(400); res.end(json({error:e.message})); } return; }
  const file = pathname === '/' ? '/index.html' : pathname;
  const target = normalize(join(root, file));
  if (!target.startsWith(root)) { res.writeHead(403); res.end(); return; }
  try { await stat(target); res.writeHead(200, {'Content-Type':types[extname(target)] || 'application/octet-stream'}); res.end(await readFile(target)); }
  catch { res.writeHead(404); res.end('Not found'); }
}).listen({ port: Number(process.env.PORT || 5173), host: '127.0.0.1' }, () => console.log('ReRoute running at http://127.0.0.1:5173'));
