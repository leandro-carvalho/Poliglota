// Servidor simples (SÓ Node, sem dependências):
//  - serve os arquivos estáticos (index.html, css, js, imagem)
//  - /api/chat  : proxy para OpenAI ou Anthropic (bate-papo livre com a Charlotte)
//  - /events + /send : sala em tempo real (SSE) para usar o CELULAR como microfone
//    enquanto o PC espelha na TV via Chromecast.
//
// Como rodar:
//   node server.js
//   (opcional) OPENAI_API_KEY=sk-... node server.js   ou   ANTHROPIC_API_KEY=sk-ant-... node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg'
};

// ---------- Salas em tempo real (SSE) ----------
const rooms = new Map(); // code -> Set<response>
function broadcast(code, obj) {
  const s = rooms.get(code);
  if (!s) return;
  const data = 'data: ' + JSON.stringify(obj) + '\n\n';
  for (const r of s) { try { r.write(data); } catch (e) {} }
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (req.method === 'POST' && u.pathname === '/api/chat') return chat(req, res);
  if (req.method === 'POST' && u.pathname === '/api/talk') return talk(req, res);
  if (req.method === 'POST' && u.pathname === '/send') return sendMsg(req, res, u);
  if (req.method === 'GET' && u.pathname === '/events') return sse(req, res, u);
  if (req.method === 'GET' && u.pathname === '/api/health') { res.writeHead(200); return res.end('ok'); }

  let p = decodeURIComponent(u.pathname);
  if (p === '/') p = '/index.html';
  const fp = path.join(ROOT, path.normalize(p));
  if (!fp.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(fp, (e, d) => {
    if (e) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' });
    res.end(d);
  });
});

function sse(req, res, u) {
  const code = String(u.searchParams.get('code') || 'MAIN').toUpperCase();
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });
  res.write('retry: 2000\n\n');
  if (!rooms.has(code)) rooms.set(code, new Set());
  const set = rooms.get(code);
  set.add(res);
  broadcast(code, { type: 'peer', count: set.size });
  req.on('close', () => { set.delete(res); broadcast(code, { type: 'peer', count: set.size }); });
}

function sendMsg(req, res, u) {
  let b = '';
  req.on('data', c => b += c);
  req.on('end', () => {
    const code = String(u.searchParams.get('code') || 'MAIN').toUpperCase();
    try { broadcast(code, JSON.parse(b || '{}')); } catch (e) {}
    res.writeHead(200); res.end('ok');
  });
}

// ---------- Proxy de IA (bate-papo livre) ----------
async function chat(req, res) {
  let b = '';
  req.on('data', c => b += c);
  req.on('end', async () => {
    try {
      const { messages, provider } = JSON.parse(b || '{}');
      const openai = process.env.OPENAI_API_KEY;
      const anthropic = process.env.ANTHROPIC_API_KEY;
      if (!openai && !anthropic) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'NO_KEY' }));
      }
      const useAnt = provider === 'anthropic' || (!provider && anthropic && !openai);
      let reply;
      if (useAnt) {
        const sys = messages.find(m => m.role === 'system')?.content || '';
        const r = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-api-key': anthropic, 'anthropic-version': '2023-06-01' },
          body: JSON.stringify({ model: 'claude-3-5-sonnet-20241022', max_tokens: 500, messages: messages.filter(m => m.role !== 'system'), system: sys })
        });
        const j = await r.json();
        reply = j.content?.[0]?.text || '';
      } else {
        const r = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'authorization': 'Bearer ' + openai },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages, temperature: 0.7 })
        });
        const j = await r.json();
        reply = j.choices?.[0]?.message?.content || '';
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ reply }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: String(e) }));
    }
  });
}

// ---------- Proxy D-ID (vídeo real da Charlotte falando) ----------
async function talk(req, res) {
  let b = '';
  req.on('data', (c) => (b += c));
  req.on('end', async () => {
    try {
      const { text, apiKey, src } = JSON.parse(b || '{}');
      if (!apiKey || !src) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'NEED_KEY' }));
      }
      const auth = 'Basic ' + Buffer.from(apiKey + ':').toString('base64');
      const create = await fetch('https://api.d-id.com/talks', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: auth },
        body: JSON.stringify({
          source_url: src,
          script: { type: 'text', input: text, provider: { type: 'microsoft', voice_id: 'fr-FR-DeniseNeural' } },
          config: { fluent: true, max_seconds: 30 }
        })
      });
      if (!create.ok) {
        const e = await create.text();
        res.writeHead(502, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'DID_CREATE', detail: e }));
      }
      const cj = await create.json();
      const id = cj.id;
      let url = null;
      for (let i = 0; i < 40; i++) {
        await new Promise((r) => setTimeout(r, 1500));
        const g = await fetch('https://api.d-id.com/talks/' + id, { headers: { authorization: auth } });
        const j = await g.json();
        if (j.status === 'done' && j.result_url) { url = j.result_url; break; }
        if (j.status === 'error') {
          res.writeHead(502, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'DID_ERR', detail: JSON.stringify(j) }));
        }
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ videoUrl: url }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: String(e) }));
    }
  });
}

server.listen(PORT, '0.0.0.0', () => console.log('Charlotte course rodando em http://localhost:' + PORT));
