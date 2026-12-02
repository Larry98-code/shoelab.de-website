// ShoeLab news: opt-in at sign-up, double opt-in, account switch, unsubscribe, console send.
//   node tests/server.mjs &   then   node tests/news.mjs
const B = 'http://127.0.0.1:' + (process.env.PORT || 8799);
let fails = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; };
const sql = async (q, args = [], write = false) => (await fetch(B + '/__sql', { method: 'POST', body: JSON.stringify({ sql: q, args, write }) })).json();
const outbox = async () => (await fetch(B + '/__outbox')).json();
async function call(path, { method = 'GET', body, cookie, lang = 'en' } = {}) {
  const r = await fetch(B + path, { method, redirect: 'manual', headers: Object.assign({ 'Content-Type': 'application/json', Cookie: 'shoelab_lang=' + lang + (cookie ? '; ' + cookie : '') }), body: body ? JSON.stringify(body) : undefined });
  let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch { j = t; }
  return { status: r.status, body: j, cookie: (r.headers.get('set-cookie') || '').split(';')[0], location: r.headers.get('location') };
}
async function signup(name, email, news, lang) {
  const r = await call('/api/account/signup', { method: 'POST', lang, body: { name, email, password: 'longpassword123', news, next: '/account.html' } });
  return r;
}
const verifyLink = (mail) => (mail.text.match(/\/api\/account\/verify\?t=[\w-]+/) || [])[0];

await fetch(B + '/__reset', { method: 'POST' });
console.log('sign-up');
const a = await signup('Anna Test', 'anna@example.com', true, 'de');
ok(a.status === 200 && a.body.user.news === 'pending', 'ticked box → pending (' + a.status + ')');
const b = await signup('Ben Test', 'ben@example.com', undefined, 'en');
ok(b.status === 200 && !b.body.user.news, 'unticked box → nothing');
const c = await signup('Cara Test', 'cara@example.com', 'yes', 'en');
ok(!c.body.user.news, 'only a real true counts');
let box = await outbox();
const am = box.find((m) => m.to === 'anna@example.com'), bm = box.find((m) => m.to === 'ben@example.com');
ok(am && /News/i.test(am.text), 'Anna\'s confirmation email mentions the news');
ok(bm && !/news/i.test(bm.text.replace(/newsletter/gi, '')), 'Ben\'s does not');

console.log('double opt-in');
const v = await call(verifyLink(am));
ok([301, 302, 303].includes(v.status), 'verify link redirects (' + v.status + ')');
ok((await sql('SELECT news FROM users WHERE email=?', ['anna@example.com']))[0].news === 'on', 'Anna is subscribed after confirming');
await call(verifyLink(bm));
ok((await sql('SELECT news FROM users WHERE email=?', ['ben@example.com']))[0].news === null, 'Ben stays unsubscribed');

console.log('account switch');
const bl = await call('/api/account/login', { method: 'POST', body: { email: 'ben@example.com', password: 'longpassword123' } });
const ben = bl.cookie;
ok(bl.status === 200 && ben, 'Ben logs in');
let me = await call('/api/account/me', { cookie: ben });
ok(me.body.user.news === null, 'me shows news: null');
let n = await call('/api/account/news', { method: 'POST', cookie: ben, body: { on: true } });
ok(n.body.news === 'on', 'confirmed member switches on → on');
box = await outbox();
ok(box.some((m) => m.to === 'ben@example.com' && m.headers['List-Unsubscribe']), 'welcome email with List-Unsubscribe');
n = await call('/api/account/news', { method: 'POST', cookie: ben, body: { on: false } });
ok(n.body.news === 'off', 'switch off → off');
ok((await call('/api/account/news', { method: 'POST', body: { on: true } })).status === 401, 'signed out → 401');
const cl = await call('/api/account/login', { method: 'POST', body: { email: 'cara@example.com', password: 'longpassword123' } });
n = await call('/api/account/news', { method: 'POST', cookie: cl.cookie, body: { on: true } });
ok(n.body.news === 'pending', 'unconfirmed member → pending');

console.log('console');
await signup('Studio', 'studio@shoelab.test', false, 'en');
box = await outbox();
await call(verifyLink(box.find((m) => m.to === 'studio@shoelab.test')));
const sl = await call('/api/account/login', { method: 'POST', body: { email: 'studio@shoelab.test', password: 'longpassword123' } });
const st = await call('/api/market/admin/news', { cookie: sl.cookie });
ok(st.status === 200 && st.body.subscribers === 1 && st.body.pending === 1 && st.body.unsubscribed === 1, 'stats: 1 on, 1 pending, 1 off ' + JSON.stringify(st.body));
ok((await call('/api/market/admin/news', { cookie: ben })).status === 403, 'a member cannot open it');
ok((await call('/api/market/admin/news', { method: 'POST', cookie: sl.cookie, body: { subject: 'x', message: 'short' } })).status === 400, 'empty message refused');
await fetch(B + '/__sql', { method: 'POST', body: JSON.stringify({ sql: 'SELECT 1' }) });
const before = (await outbox()).length;
let s = await call('/api/market/admin/news', { method: 'POST', cookie: sl.cookie, body: { subject: 'We reopen on Monday', message: 'Good news: the studio\nreopens on Monday.', url: '/booking', test: true } });
box = await outbox();
ok(s.status === 200 && s.body.sent === 1 && box.length === before + 1 && box[box.length - 1].to === 'studio@shoelab.test' && /^\[TEST\]/.test(box[box.length - 1].subject), 'test send goes only to me');
s = await call('/api/market/admin/news', { method: 'POST', cookie: sl.cookie, body: { subject: 'We reopen on Monday', message: 'Good news: the studio\nreopens on Monday.', url: '/booking' } });
box = await outbox();
const news = box.filter((m) => m.subject === 'We reopen on Monday');
ok(s.body.sent === 1 && news.length === 1 && news[0].to === 'anna@example.com', 'real send reaches only subscribers');
ok(/reopens on Monday/.test(news[0].text) && /Hallo Anna/.test(news[0].text), 'in Anna\'s language with the message');
const unsub = news[0].headers['List-Unsubscribe'].slice(1, -1);
ok(news[0].headers['List-Unsubscribe-Post'] === 'List-Unsubscribe=One-Click' && news[0].html.includes(unsub.replace(/&/g, '&amp;')) , 'one-click header and link in the footer');
const log = await call('/api/market/admin/news', { cookie: sl.cookie });
ok(log.body.sent.length === 1 && log.body.sent[0].sent === 1, 'the send is logged');

console.log('unsubscribe');
const bad = await call(unsub.replace(/s=[0-9a-f]+/, 's=' + '0'.repeat(32)).replace(B, ''));
ok(bad.status === 400, 'forged link refused');
const other = await call(unsub.replace(/u=\d+/, 'u=2').replace(B, ''));
ok(other.status === 400, 'another member\'s id refused');
const g = await call(unsub.replace(B, ''));
ok(g.status === 200 && /abgemeldet/.test(g.body), 'link unsubscribes, page in German');
ok((await sql('SELECT news FROM users WHERE email=?', ['anna@example.com']))[0].news === 'off', 'Anna is off');
await call('/api/account/news', { method: 'POST', cookie: ben, body: { on: true } });
const one = await fetch(B + '/api/news/unsubscribe?' + new URL(unsub).search.slice(1).replace(/u=\d+/, 'u=X'), { method: 'POST' });
ok(one.status === 400, 'one-click POST with bad id refused');
s = await call('/api/market/admin/news', { method: 'POST', cookie: sl.cookie, body: { subject: 'Second', message: 'Another update for everyone.' } });
ok(s.body.sent === 1 && (await outbox()).filter((m) => m.subject === 'Second').every((m) => m.to === 'ben@example.com'), 'next send skips the unsubscribed');

console.log(fails ? '\n' + fails + ' FAILED' : '\nall passed');
process.exit(fails ? 1 : 0);
