// ShoeLab news: members who said yes get updates from the studio by email
// (and on their phones, if they use the app) — reopening dates, new
// treatments, news from the Vault.
//
// Consent the German way (§ 7 UWG, Art. 6(1)(a) GDPR): the box at sign-up is
// never ticked in advance, and a new member's "yes" only counts once they
// click the confirmation link in their welcome email (double opt-in). A member
// whose address is already confirmed switches it on in their account. Every
// news email carries a one-click unsubscribe link (List-Unsubscribe).
//
//   users.news     null (never asked) · 'pending' (ticked, email not confirmed yet) · 'on' · 'off'
//   users.news_at  when that last changed — the record of consent
import { ensureCore, siteUrl } from './core.js';
import { renderMail, sendMail } from './mail.js';
import { sessionSecret, notifyAddress, mailFailed, mailSent } from './util.js';

const nowIso = () => new Date().toISOString();

// ── consent ────────────────────────────────────────────────────────────────
export async function setNews(env, userId, state) {
  await ensureCore(env);
  await env.DB.prepare('UPDATE users SET news = ?, news_at = ? WHERE id = ?').bind(state, nowIso(), userId).run();
}

// the confirmation link was clicked: a "yes" given at sign-up now counts
export async function confirmPendingNews(env, userId) {
  await ensureCore(env);
  await env.DB.prepare("UPDATE users SET news = 'on', news_at = ? WHERE id = ? AND news = 'pending'").bind(nowIso(), userId).run();
}

export async function newsOf(env, userId) {
  await ensureCore(env);
  const r = await env.DB.prepare('SELECT news FROM users WHERE id = ?').bind(userId).first();
  return (r && r.news) || null;
}

// ── the unsubscribe link: signed, so nobody can unsubscribe someone else ───
async function sign(env, text) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(sessionSecret(env)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(mac).slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('');
}
export async function unsubscribeUrl(env, userId) {
  return siteUrl(env) + '/api/news/unsubscribe?u=' + userId + '&s=' + await sign(env, 'news-off:' + userId);
}
export async function checkUnsubscribe(env, userId, sig) {
  if (!/^\d+$/.test(String(userId)) || !/^[0-9a-f]{32}$/.test(String(sig))) return false;
  return (await sign(env, 'news-off:' + userId)) === sig;
}

// a short "you're in" email when a confirmed member switches news on
export async function sendNewsWelcome(env, user) {
  return sendMail(env, {
    to: user.email, lang: user.lang, key: 'newsWelcome', keep: false, unsub: await unsubscribeUrl(env, user.id),
    params: { name: firstName(user.name), url: '/account.html' },
  });
}

// ── sending (the console's News tab) ───────────────────────────────────────
const firstName = (n) => String(n || '').trim().split(/\s+/)[0] || '';
const BATCH = 100;   // Resend sends up to 100 emails per call

export async function newsStats(env) {
  await ensureCore(env);
  const c = await env.DB.prepare(
    `SELECT SUM(CASE WHEN news = 'on' THEN 1 ELSE 0 END) AS on_, SUM(CASE WHEN news = 'pending' THEN 1 ELSE 0 END) AS pending,
       SUM(CASE WHEN news = 'off' THEN 1 ELSE 0 END) AS off FROM users WHERE COALESCE(status, '') NOT IN ('banned', 'deleted')`
  ).first();
  const last = (await env.DB.prepare('SELECT id, subject, sent, failed, pushed, created_at FROM news_log ORDER BY id DESC LIMIT 10').all()).results || [];
  return { subscribers: (c && c.on_) || 0, pending: (c && c.pending) || 0, unsubscribed: (c && c.off) || 0, sent: last };
}

// One email per subscriber, each in their own language around the studio's
// words, with their own unsubscribe link; and a push to their phones.
// test: only to the person sending it, to see how it looks.
export async function sendNews(env, me, input) {
  await ensureCore(env);
  const subject = String(input.subject || '').trim().slice(0, 140);
  const message = String(input.message || '').replace(/\r\n/g, '\n').trim().slice(0, 6000);
  let url = String(input.url || '').trim().slice(0, 300);
  if (url && !/^https:\/\/[^\s]+$/.test(url) && !/^\/[^\s]*$/.test(url)) url = '';
  if (!subject || message.length < 10) return { status: 400, body: { error: 'Write a subject and a message first', code: 'news_empty' } };

  const people = input.test
    ? [{ id: me.id, name: me.name, email: me.email, lang: me.lang }]
    : ((await env.DB.prepare(
        "SELECT id, name, email, lang FROM users WHERE news = 'on' AND email IS NOT NULL AND COALESCE(status, '') NOT IN ('banned', 'deleted')"
      ).all()).results || []);
  if (!people.length) return { status: 400, body: { error: 'Nobody has subscribed yet', code: 'news_nobody' } };

  const site = siteUrl(env);
  const from = env.MAIL_FROM || 'ShoeLab <onboarding@resend.dev>';
  const replyTo = env.REPLY_TO || notifyAddress(env);
  let sent = 0, failed = 0;
  for (let i = 0; i < people.length; i += BATCH) {
    const batch = [];
    for (const p of people.slice(i, i + BATCH)) {
      const unsub = await unsubscribeUrl(env, p.id);
      const out = renderMail(p.lang, 'news', { name: firstName(p.name), subject, message, url }, { site, unsub });
      batch.push({
        from, to: [p.email], subject: (input.test ? '[TEST] ' : '') + out.subject, text: out.text, html: out.html, reply_to: replyTo,
        // one-click unsubscribe in Gmail, Apple Mail and Outlook
        headers: { 'List-Unsubscribe': '<' + unsub + '>', 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
      });
    }
    if (!env.RESEND_API_KEY) { failed += batch.length; await mailFailed(env, batch.map((b) => b.to[0]), subject, 'RESEND_API_KEY is not set'); continue; }
    try {
      const r = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST', headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(batch),
      });
      if (r.ok) { sent += batch.length; await mailSent(env); }
      else {
        failed += batch.length;
        const b = await r.json().catch(() => ({}));
        await mailFailed(env, batch.map((x) => x.to[0]), subject, 'Resend ' + r.status + (b && b.message ? ': ' + b.message : ''));
      }
    } catch (e) {
      failed += batch.length;
      await mailFailed(env, batch.map((x) => x.to[0]), subject, 'network: ' + String(e).slice(0, 200));
    }
  }

  // the app: the same news as a notification on subscribers' phones
  let pushed = 0;
  try {
    const ids = people.map((p) => p.id);
    const rows = [];
    for (let i = 0; i < ids.length; i += 90) {
      const part = ids.slice(i, i + 90);
      rows.push(...(((await env.DB.prepare('SELECT token FROM mk_push WHERE user_id IN (' + part.map(() => '?').join(',') + ')').bind(...part).all()).results) || []));
    }
    const body = message.replace(/\s+/g, ' ');
    const msgs = rows.map((r) => ({ to: r.token, title: subject, body: body.length > 178 ? body.slice(0, 175).replace(/\s+\S*$/, '') + '…' : body, sound: 'default', data: url ? { url } : {}, channelId: 'default' }));
    for (let i = 0; i < msgs.length; i += 100) {
      const r = await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Accept: 'application/json' }, env.EXPO_ACCESS_TOKEN ? { Authorization: 'Bearer ' + env.EXPO_ACCESS_TOKEN } : {}),
        body: JSON.stringify(msgs.slice(i, i + 100)),
      });
      if (r.ok) pushed += Math.min(100, msgs.length - i);
    }
  } catch (e) { /* no app tables yet, or Expo unreachable: the emails went out anyway */ }

  if (!input.test) {
    await env.DB.prepare('INSERT INTO news_log (subject, message, url, sent, failed, pushed, by_user, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(subject, message, url || null, sent, failed, pushed, me.id, nowIso()).run();
  }
  return { status: 200, body: { ok: true, sent, failed, pushed, test: !!input.test } };
}
