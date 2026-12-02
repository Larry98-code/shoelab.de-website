// ShoeLab test server — runs the website exactly as Cloudflare Pages would,
// on this machine, with nothing leaving it.
//
//   node tests/server.mjs            (PORT=8799 by default; HOLD=1 keeps the "on hold" switch on)
//
// · static files from shoelab-netlify/, with Pages' own address rules:
//   /page.html → 308 /page, /page serves page.html, _redirects applied first,
//   unknown paths → 404.html with status 404
// · functions/ (Pages Functions): /api/a/b → functions/api/a/b.js,
//   [[route]].js catches the rest, onRequestGet/Post/… or onRequest
// · env.DB is a D1 stand-in on SQLite (node:sqlite), created from docs/schema.sql
// · outgoing calls are caught, never sent: Resend (→ /__outbox), Expo push
//   (→ /__pushbox), Anthropic (an echo), Stripe (refused)
// · helpers for tests: POST /__sql {sql,args,write}, GET /__outbox, GET /__pushbox, POST /__reset
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = path.join(ROOT, 'shoelab-netlify');
const PORT = +process.env.PORT || 8799;
const BASE = 'http://127.0.0.1:' + PORT;

// ── D1 on SQLite ────────────────────────────────────────────────────────────
let db;
function freshDb() {
  db = new DatabaseSync(':memory:');
  db.exec(fs.readFileSync(path.join(ROOT, 'docs/schema.sql'), 'utf8'));
}
freshDb();
const val = (v) => (v === undefined ? null : typeof v === 'boolean' ? (v ? 1 : 0) : v);
class Stmt {
  constructor(sql, args) { this.sql = sql; this.args = args || []; }
  bind(...a) { return new Stmt(this.sql, a.map(val)); }
  _st() { return db.prepare(this.sql); }
  async first(col) { const r = this._st().get(...this.args); if (!r) return null; const o = { ...r }; return col ? o[col] : o; }
  async all() { return { results: this._st().all(...this.args).map((r) => ({ ...r })), success: true, meta: {} }; }
  async run() { const r = this._st().run(...this.args); return { success: true, meta: { last_row_id: Number(r.lastInsertRowid), changes: r.changes } }; }
  async raw() { return this._st().all(...this.args).map((r) => Object.values(r)); }
}
const DB = {
  prepare: (sql) => new Stmt(sql),
  batch: async (list) => { const out = []; for (const s of list) out.push(await s.run()); return out; },
  exec: async (sql) => { db.exec(sql); return { count: 1 }; },
};

// ── the outside world, caught ───────────────────────────────────────────────
let outbox = [], pushbox = [], ai = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = typeof input === 'string' ? input : input.url;
  const body = () => { try { return JSON.parse(init.body || '{}'); } catch { return {}; } };
  const ok = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });
  if (url === 'https://api.resend.com/emails') {
    const b = body(); for (const to of [].concat(b.to)) outbox.push({ to, subject: b.subject, text: b.text, html: b.html, headers: b.headers || {}, from: b.from, at: Date.now() });
    return ok({ id: 'em_' + outbox.length });
  }
  if (url === 'https://api.resend.com/emails/batch') {
    const list = body(); if (!Array.isArray(list) || list.length > 100) return ok({ message: 'batch must be 1–100 emails' }, 422);
    for (const b of list) for (const to of [].concat(b.to)) outbox.push({ to, subject: b.subject, text: b.text, html: b.html, headers: b.headers || {}, from: b.from, at: Date.now(), batch: true });
    return ok({ data: list.map((_, i) => ({ id: 'emb_' + i })) });
  }
  if (url.startsWith('https://exp.host/')) {
    const list = [].concat(body()); pushbox.push(...list);
    return ok({ data: list.map(() => ({ status: 'ok', id: 'tk' })) });
  }
  if (url.startsWith('https://api.anthropic.com/')) {
    const b = body(); ai.push(b);
    const last = (b.messages || []).slice(-1)[0] || {}; const q = typeof last.content === 'string' ? last.content : '';
    return ok({ id: 'msg', type: 'message', role: 'assistant', model: b.model, stop_reason: 'end_turn', content: [{ type: 'text', text: 'Wesley: you asked "' + q.slice(0, 60) + '"' }] });
  }
  if (url.startsWith('https://api.stripe.com/')) return ok({ error: { message: 'Stripe is not reachable in tests' } }, 400);
  if (url.startsWith(BASE)) return realFetch(input, init);
  return ok({ error: 'blocked in tests: ' + url }, 599);
};

const ENV = {
  DB, SESSION_SECRET: 'test-secret-0123456789abcdef', RESEND_API_KEY: 're_test', MAIL_FROM: 'ShoeLab <hello@mail.shoelabonline.de>',
  NOTIFY_EMAIL: 'studio@shoelab.test', VAULT_SPECIALISTS: 'studio@shoelab.test', VAULT_ADMINS: 'studio@shoelab.test',
  ANTHROPIC_API_KEY: 'sk-test', DROPOFF_ADDRESS: 'Musterweg 12, 28217 Bremen', SITE_URL: BASE,
  SITE_HOLD: process.env.HOLD ? 'on' : 'off',
};

// ── Pages Functions ─────────────────────────────────────────────────────────
const FN = path.join(SITE, 'functions');
const modCache = new Map();
async function load(file) {
  if (!modCache.has(file)) modCache.set(file, await import(pathToFileURL(file).href));
  return modCache.get(file);
}
function findFunction(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const exact = path.join(FN, ...parts) + '.js';
  if (fs.existsSync(exact)) return { file: exact, params: {} };
  for (let i = parts.length - 1; i >= 0; i--) {
    const dir = path.join(FN, ...parts.slice(0, i));
    const cat = path.join(dir, '[[route]].js');
    if (fs.existsSync(cat)) return { file: cat, params: { route: parts.slice(i) } };
  }
  return null;
}

// ── static files, the way Pages serves them ─────────────────────────────────
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml' };
const redirects = () => fs.readFileSync(path.join(SITE, '_redirects'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/));
function staticResponse(u) {
  const p = decodeURIComponent(u.pathname);
  for (const [from, to, code] of redirects()) if (from === p) return new Response(null, { status: +code || 301, headers: { Location: to + u.search } });
  if (p.endsWith('.html')) return new Response(null, { status: 308, headers: { Location: (p === '/index.html' ? '/' : p.slice(0, -5)) + u.search } });
  const file = (q) => { const f = path.join(SITE, q); return f.startsWith(SITE) && fs.existsSync(f) && fs.statSync(f).isFile() ? f : null; };
  const f = p === '/' ? file('index.html') : file(p) || file(p + '.html') || (p.endsWith('/') ? file(p + 'index.html') : null);
  if (f && !f.includes(path.sep + 'functions' + path.sep)) return new Response(fs.readFileSync(f), { status: 200, headers: { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' } });
  return new Response(fs.readFileSync(path.join(SITE, '404.html')), { status: 404, headers: { 'Content-Type': TYPES['.html'] } });
}

// ── the server ──────────────────────────────────────────────────────────────
async function handle(req, res) {
  const u = new URL(req.url, BASE);
  const chunks = []; for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks);
  const send = async (r) => { res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer())); };
  const json = (o, s = 200) => send(new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } }));
  if (u.pathname === '/__sql') { const b = JSON.parse(raw.toString() || '{}'); const st = db.prepare(b.sql); return json(b.write ? st.run(...(b.args || []).map(val)) : st.all(...(b.args || []).map(val)).map((r) => ({ ...r }))); }
  if (u.pathname === '/__outbox') return json(outbox);
  if (u.pathname === '/__pushbox') return json(pushbox);
  if (u.pathname === '/__ai') return json({ log: ai });
  // empty every table but keep the schema: the functions add columns once per run and remember that they did
  if (u.pathname === '/__reset') {
    for (const { name } of db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all()) db.exec('DELETE FROM "' + name + '"');
    try { db.exec('DELETE FROM sqlite_sequence'); } catch { /* no AUTOINCREMENT tables yet */ }
    outbox = []; pushbox = []; ai = []; return json({ ok: true });
  }
  const request = new Request(u, { method: req.method, headers: Object.entries(req.headers).filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, v]), body: ['GET', 'HEAD'].includes(req.method) ? undefined : raw });
  const fn = u.pathname.startsWith('/api/') ? findFunction(u.pathname) : null;
  if (!fn) return send(staticResponse(u));
  const mod = await load(fn.file);
  const m = req.method.charAt(0) + req.method.slice(1).toLowerCase();
  const h = mod['onRequest' + m] || mod.onRequest;
  if (!h) return json({ error: 'Method not allowed' }, 405);
  try {
    const r = await h({ request, env: ENV, params: fn.params, waitUntil: () => {}, next: async () => staticResponse(u), data: {} });
    return send(r);
  } catch (e) { console.error(e); return json({ error: String(e && e.message || e) }, 500); }
}
http.createServer((q, s) => handle(q, s).catch((e) => { console.error(e); s.writeHead(500); s.end(String(e)); }))
  .listen(PORT, '127.0.0.1', () => console.log('shoelab test server on ' + BASE + (process.env.HOLD ? ' (on hold)' : '')));
