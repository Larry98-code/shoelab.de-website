// Booking consent (§ 356 Abs. 4 BGB) and "Verträge hier kündigen" (§ 312k BGB).
//   node tests/server.mjs &   then   node tests/legal.mjs
import { createRequire } from 'node:module';
const B = 'http://127.0.0.1:' + (process.env.PORT || 8799);
let fails = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; };
const sql = async (q, args = [], write = false) => (await fetch(B + '/__sql', { method: 'POST', body: JSON.stringify({ sql: q, args, write }) })).json();
const outbox = async () => (await fetch(B + '/__outbox')).json();
async function post(path, body) {
  const r = await fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  let j = null; try { j = await r.json(); } catch { /* not json */ }
  return { status: r.status, body: j };
}
const booking = (extra) => Object.assign({
  firstName: 'Anna', lastName: 'Test', email: 'anna@example.com', phone: '', type: 'onetime',
  service: 'The ShoeLab Refresh', plan: '', amount: '18', date: '2027-01-12', time: '11:00', notes: '', lang: 'de', payMode: 'studio',
}, extra);

await fetch(B + '/__reset', { method: 'POST' });

console.log('booking consent');
let r = await post('/api/booking', booking());
ok(r.status === 400 && r.body.code === 'consent_required', 'no consent → refused (' + r.status + ')');
r = await post('/api/booking', booking({ earlyStart: 'yes' }));
ok(r.status === 400, 'only a real true counts');
ok((await sql('SELECT COUNT(*) AS n FROM bookings'))[0].n === 0, 'nothing stored without consent');
r = await post('/api/booking', booking({ earlyStart: true }));
ok(r.status === 200 && r.body.ok, 'with consent → booked (' + r.status + ')');
const row = (await sql('SELECT early_start_at FROM bookings WHERE id=?', [r.body.id]))[0];
ok(row && /^\d{4}-\d\d-\d\dT/.test(row.early_start_at || ''), 'consent time stored: ' + (row && row.early_start_at));
let box = await outbox();
const conf = box.find((m) => m.to === 'anna@example.com');
ok(conf && /vor Ablauf der 14-tägigen Widerrufsfrist/.test(conf.text), 'German confirmation repeats the consent');
ok(conf && /shoelabonline\.de\/agb\.html/.test(conf.text) && /widerruf\.html/.test(conf.text), 'confirmation links AGB and Widerrufsbelehrung');
ok(conf && !/\{consent\}|\{termsLine\}/.test(conf.text + conf.html), 'no raw placeholders');
r = await post('/api/booking', booking({ earlyStart: true, email: 'ben@example.com', lang: 'en', payMode: 'online' }));
box = await outbox();
const en = box.find((m) => m.to === 'ben@example.com');
ok(en && /before the 14-day withdrawal period ends/.test(en.text), 'English confirmation too');

console.log('cancellation form');
r = await post('/api/cancel-contract', { name: '', email: 'x' });
ok(r.status === 400 && r.body.code === 'fields', 'missing name/email → 400');
r = await post('/api/cancel-contract', { name: 'Anna Test', email: 'anna@example.com', contract: 'nope' });
ok(r.status === 400 && r.body.code === 'contract', 'unknown contract → 400');
r = await post('/api/cancel-contract', { name: 'Anna Test', email: 'anna@example.com', contract: 'plan', kind: 'extraordinary' });
ok(r.status === 400 && r.body.code === 'reason', 'extraordinary without reason → 400');
r = await post('/api/cancel-contract', { name: 'Anna Test', email: 'Anna@Example.com', contract: 'plan', contractRef: 'Refresh monatlich', kind: 'ordinary', effective: 'next', lang: 'de' });
ok(r.status === 200 && r.body.ok && /^KD-\d{5}$/.test(r.body.ref), 'ordinary plan cancellation accepted: ' + (r.body && r.body.ref));
ok(r.body && r.body.auto === false && r.body.at, 'no Stripe here → handled by hand, receipt time ' + (r.body && r.body.at));
const crow = (await sql('SELECT * FROM contract_cancellations ORDER BY id DESC LIMIT 1'))[0];
ok(crow && crow.email === 'anna@example.com' && crow.kind === 'ordinary' && crow.contract === 'plan', 'stored with lower-cased email');
box = await outbox();
const cm = box.filter((m) => m.to === 'anna@example.com').pop();
ok(cm && /Kündigung ist eingegangen/.test(cm.subject) && cm.subject.includes(r.body.ref), 'customer gets German confirmation: ' + (cm && cm.subject));
ok(cm && cm.text.includes(r.body.at) && /Monatsabo/.test(cm.text) && /Ordentliche Kündigung/.test(cm.text), 'confirmation shows time, contract and type');
ok(cm && /zwei Werktagen/.test(cm.text), 'tells them when the end date follows');
const sm = box.filter((m) => m.to === 'studio@shoelab.test').pop();
ok(sm && /CANCELLATION|KÜNDIGUNG/.test(sm.subject), 'studio is told: ' + (sm && sm.subject));
ok(sm && /by hand|von Hand/.test(sm.text), 'studio note says to handle it');
r = await post('/api/cancel-contract', { name: 'Ben', email: 'ben@example.com', contract: 'other', kind: 'extraordinary', reason: 'Umzug', effective: '2027-02-01', lang: 'en' });
ok(r.status === 200, 'extraordinary with reason and date accepted');
box = await outbox();
const bm = box.filter((m) => m.to === 'ben@example.com').pop();
ok(bm && /Extraordinary cancellation/.test(bm.text) && /Umzug/.test(bm.text) && /1 February 2027/.test(bm.text), 'English confirmation lists reason and date');
r = await post('/api/cancel-contract', { name: 'Bot', email: 'bot@example.com', contract: 'plan', company: 'ACME' });
ok(r.status === 200 && (await sql("SELECT COUNT(*) AS n FROM contract_cancellations WHERE email='bot@example.com'"))[0].n === 0, 'honeypot: accepted, nothing stored');
for (let i = 0; i < 5; i++) r = await post('/api/cancel-contract', { name: 'Cara', email: 'cara@example.com', contract: 'booking' });
const sixth = await post('/api/cancel-contract', { name: 'Cara', email: 'cara@example.com', contract: 'booking' });
ok(r.status === 200 && sixth.status === 429, 'flood limit after five a day (' + sixth.status + ')');

console.log('pages');
for (const p of ['/agb', '/impressum', '/datenschutz', '/widerruf']) {
  const h = await (await fetch(B + p)).text();
  ok(/kuendigen/.test(h), p + ' links "Verträge hier kündigen"');
}
const agb = await (await fetch(B + '/agb')).text();
ok(/Eliezer Wesley/.test(agb) && /§ 19\s+UStG/.test(agb) && /wesentlicher\s+Vertragspflichten/.test(agb), 'AGB: owner, § 19, essential duties');
const imp = await (await fetch(B + '/impressum')).text();
ok(/Eliezer Wesley/.test(imp) && !/consumers\/odr/.test(imp) && !/Vor- und Nachname/.test(imp), 'Impressum: name in, EU ODR link out');

console.log('browser');
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript(() => { window.__SL_NO_HOLD = true; try { localStorage.setItem('shoelab_consent', JSON.stringify({ v: 1, ads: false, at: Date.now() })); } catch (e) {} });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => { if (!/ViewTransition|Transition was aborted/.test(String(e))) errors.push(String(e)); });
await page.goto(B + '/booking?lang=de');
await page.evaluate(() => sessionStorage.setItem('shoelab_order', JSON.stringify({
  serviceName: 'The ShoeLab Refresh', plan: 'onetime', amount: 18, date: '2027-01-14', time: '12:00',
  first: 'Dora', last: 'Test', email: 'dora@example.com', phone: '', notes: '',
})));
await page.goto(B + '/checkout?lang=de');
await page.waitForSelector('#payBtn');
const payText = await page.textContent('#payBtn');
ok(/Zahlungspflichtig buchen/.test(payText), 'pay button: ' + payText.trim());
ok(/Zahlungspflichtig buchen – im Studio bezahlen/.test(await page.textContent('#studioBtn')), 'studio button says it is binding');
ok(/Widerrufsfrist/.test(await page.textContent('#coConsentRow')), 'consent box in German');
await page.click('#studioBtn');
await page.waitForTimeout(400);
ok(await page.isVisible('#coConsentErr'), 'without the tick: error shown');
ok(/\/checkout/.test(page.url()), 'and we stay on checkout');
ok((await sql("SELECT COUNT(*) AS n FROM bookings WHERE email='dora@example.com'"))[0].n === 0, 'nothing booked');
await page.check('#coConsent');
ok(!(await page.isVisible('#coConsentErr')), 'ticking clears the error');
await Promise.all([page.waitForURL(/thank-you/, { timeout: 8000 }), page.click('#studioBtn')]);
ok(/thank-you/.test(page.url()), 'with the tick: booked, on to thank-you');
ok((await sql("SELECT early_start_at FROM bookings WHERE email='dora@example.com'"))[0]?.early_start_at, 'consent stored from the browser');

await page.goto(B + '/kuendigen');
ok(/Jetzt kündigen/.test(await page.textContent('#kdSubmit')), 'cancel page button: "Jetzt kündigen"');
await page.click('#kdSubmit');
ok(await page.isVisible('#kdErr'), 'empty form → error');
await page.fill('#kdName', 'Dora Test');
await page.fill('#kdEmail', 'dora@example.com');
await page.selectOption('#kdContract', 'plan');
await page.click('#kdSubmit');
await page.waitForSelector('#kdDone.on', { timeout: 8000 });
const done = await page.textContent('#kdDone');
ok(/Deine Kündigung ist eingegangen/.test(done) && /KD-\d{5}/.test(done) && /Eingegangen am/.test(done), 'confirmation shown with reference and time');
await page.click('.kd-lang button[data-lang="en"]');
ok(/Cancel/.test(await page.textContent('h1')), 'switches to English');
const sizes = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
ok(sizes, 'no sideways scroll at 390px');
ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
await page.screenshot({ path: process.env.SHOT || '/tmp/kuendigen.png', fullPage: true });
await browser.close();

console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
