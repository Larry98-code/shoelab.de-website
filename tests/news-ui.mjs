// ShoeLab news in the browser: the opt-in boxes, the reopening button, the
// account switch and the console's News tab.   node tests/server.mjs &  then  node tests/news-ui.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const B = 'http://127.0.0.1:' + (process.env.PORT || 8799);
const SHOTS = process.env.SHOTS || '';
let fails = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; };
const sql = async (q, args = []) => (await fetch(B + '/__sql', { method: 'POST', body: JSON.stringify({ sql: q, args }) })).json();
const outbox = async () => (await fetch(B + '/__outbox')).json();
const verify = async (email) => { const m = (await outbox()).filter((x) => x.to === email).pop(); const l = m.text.match(/\/api\/account\/verify\?t=[\w-]+/)[0]; await fetch(B + l, { redirect: 'manual' }); };
await fetch(B + '/__reset', { method: 'POST' });
const br = await chromium.launch();
const errors = [];
async function page(w = 1280, h = 900, lang = 'en') {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, locale: lang });
  await ctx.addCookies([{ name: 'shoelab_lang', value: lang, url: B }]);
  await ctx.addInitScript(() => { try { localStorage.setItem('shoelab_consent', JSON.stringify({ ads: false, at: Date.now(), v: 1 })); } catch (e) {} });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  return p;
}

console.log('homepage: sign-up box');
let p = await page(1280, 900, 'de');
await p.goto(B + '/?lang=de');
await p.click('#accBtn');
await p.click('.acc-tab[data-acc-tab="signup"]');
const box = p.locator('[data-acc-form="signup"] input[name=news]');
ok(await box.isVisible() && !(await box.isChecked()), 'box visible and not ticked');
const deText = await p.locator('[data-acc-form="signup"] .acc-check').innerText();
ok(/ShoeLab-News/.test(deText), 'text in German: ' + deText.slice(0, 50));
const inp = p.locator('[data-acc-form="signup"] input');
await inp.nth(0).fill('Dora Test'); await inp.nth(1).fill('dora@example.com'); await inp.nth(2).fill('longpassword123');
await box.check();
if (SHOTS) await p.screenshot({ path: SHOTS + '/home-signup.png' });
await p.click('[data-acc-form="signup"] .acc-submit');
await p.waitForTimeout(800);
ok((await sql('SELECT news FROM users WHERE email=?', ['dora@example.com']))[0]?.news === 'pending', 'ticked → pending');
await p.context().close();

console.log('homepage: notify me when we reopen');
p = await page(390, 844, 'en');
await p.goto(B + '/');
const nb = p.locator('#holdNotify');
ok(await nb.isVisible(), 'button visible on the closed-studio card (phone)');
await nb.click();
await p.waitForTimeout(400);
ok(await p.locator('[data-acc-form="signup"]').isVisible() && await p.locator('[data-acc-form="signup"] input[name=news]').isChecked(), 'signed out → sign-up form with the box ticked');
await p.keyboard.press('Escape');
await p.context().close();
// signed in and confirmed
await fetch(B + '/api/account/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Eli Test', email: 'eli@example.com', password: 'longpassword123' }) });
await verify('eli@example.com');
p = await page(1280, 900, 'en');
await p.goto(B + '/');
await p.evaluate(async () => { await fetch('/api/account/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'eli@example.com', password: 'longpassword123' }) }); });
await p.reload(); await p.waitForTimeout(600);
await p.locator('#holdNotify').click();
await p.waitForTimeout(600);
ok(/as soon as we reopen/.test(await p.locator('#holdNotifyMsg').innerText()), 'signed in → "we’ll email you"');
ok((await sql('SELECT news FROM users WHERE email=?', ['eli@example.com']))[0].news === 'on', 'Eli subscribed');
if (SHOTS) await p.locator('#holdCard').screenshot({ path: SHOTS + '/hold-card.png' });

console.log('account page');
await p.goto(B + '/account');
await p.waitForSelector('#newsCard:not([hidden])');
ok(await p.locator('#newsOn').isChecked(), 'switch shows on');
if (SHOTS) await p.locator('#newsCard').screenshot({ path: SHOTS + '/account-news.png' });
await p.locator('.switch').click();
await p.waitForTimeout(500);
ok(!(await p.locator('#newsOn').isChecked()) && /Unsubscribed/.test(await p.locator('#newsMsg').innerText()), 'switched off');
ok((await sql('SELECT news FROM users WHERE email=?', ['eli@example.com']))[0].news === 'off', 'stored off');
await p.locator('.switch').click(); await p.waitForTimeout(500);
ok((await sql('SELECT news FROM users WHERE email=?', ['eli@example.com']))[0].news === 'on', 'and back on');
await p.context().close();

console.log('Vault sign-up');
p = await page(390, 844, 'fr');
await p.goto(B + '/vault?lang=fr');
await p.waitForTimeout(800);
await p.evaluate(() => { window.SLV.requireAuth(); });
await p.waitForTimeout(300);
let opened = await p.locator('.v-auth-tabs').count();
if (!opened) { await p.evaluate(() => { const k = Object.keys(window.SLV).find((x) => /auth/i.test(x)); return k; }).then((k) => console.log('   (auth fn: ' + k + ')')); }
await p.locator('.v-auth-tabs button[data-mode="up"]').click();
const vb = p.locator('#vaNews');
ok(await vb.isVisible() && !(await vb.isChecked()), 'box visible, not ticked');
const frText = await p.locator('.v-news-opt').innerText();
ok(/actus ShoeLab/.test(frText), 'text in French: ' + frText.slice(0, 50));
ok(!(await p.locator('.v-auth-tabs button[data-mode="in"]').click().then(() => p.locator('.v-news-opt').isVisible())), 'hidden on sign-in');
await p.locator('.v-auth-tabs button[data-mode="up"]').click();
await p.fill('#vaName', 'Fay Test'); await p.fill('#vaEmail', 'fay@example.com'); await p.fill('#vaPass', 'longpassword123');
await vb.check();
if (SHOTS) await p.screenshot({ path: SHOTS + '/vault-signup.png' });
await p.click('#vaGo'); await p.waitForTimeout(900);
ok((await sql('SELECT news FROM users WHERE email=?', ['fay@example.com']))[0]?.news === 'pending', 'ticked → pending');
await p.context().close();

console.log('console News tab');
await fetch(B + '/api/account/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Studio', email: 'studio@shoelab.test', password: 'longpassword123' }) });
await verify('studio@shoelab.test');
p = await page(1280, 900, 'de');
await p.goto(B + '/vault-lab');
await p.evaluate(async () => { await fetch('/api/account/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'studio@shoelab.test', password: 'longpassword123' }) }); });
await p.goto(B + '/vault-lab?lang=de#news'); await p.reload();
await p.waitForSelector('.adm-news', { timeout: 8000 }).catch(() => {});
ok(await p.locator('.adm-news').isVisible(), 'News tab opens (German)');
ok(/1/.test(await p.locator('.adm-news-count b').innerText()), 'shows 1 subscriber');
await p.fill('#admNewsSubject', 'Wir öffnen wieder');
await p.fill('#admNewsMsg', 'Ab Montag ist das Studio wieder für euch da.');
await p.click('[data-adm-news="test"]'); await p.waitForTimeout(700);
let box2 = await outbox();
ok(box2.some((m) => m.to === 'studio@shoelab.test' && m.subject === '[TEST] Wir öffnen wieder'), 'test email reaches only me');
ok(await p.inputValue('#admNewsSubject') === 'Wir öffnen wieder', 'draft kept after test');
await p.click('[data-adm-news="send"]'); await p.waitForTimeout(300);
if (SHOTS) await p.screenshot({ path: SHOTS + '/console-confirm.png' });
await p.locator('.v-modal [data-go], .v-modal button.danger, .v-modal button:not(.ghost)').last().click();
await p.waitForTimeout(900);
box2 = await outbox();
ok(box2.filter((m) => m.subject === 'Wir öffnen wieder').map((m) => m.to).join() === 'eli@example.com', 'sent to the one subscriber');
ok(await p.locator('.adm-news .adm-log li').count() === 1, 'appears under "Bisher gesendet"');
if (SHOTS) await p.locator('.adm-news').screenshot({ path: SHOTS + '/console-news.png' });
await p.context().close();

ok(!errors.length, 'no script errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
await br.close();
console.log(fails ? '\n' + fails + ' FAILED' : '\nall passed');
process.exit(fails ? 1 : 0);
