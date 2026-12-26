import { json, preflight, clean, validEmail, stripeApi, stripeGet } from '../_shared/util.js';
import { pickLang, requestLang, ensureCore } from '../_shared/core.js';
import { sendMail, sendStudio, LANG_NAMES } from '../_shared/mail.js';

// "Verträge hier kündigen" (§ 312k BGB): anyone can cancel a contract made on
// this site without signing in. /kuendigen.html posts here. We confirm
// receipt at once, by email, with the date and time it arrived; that email
// is also how the real owner of the address learns of it if someone else
// sent it. Monthly plans found in Stripe under that email are set to end at
// the end of the paid period (reversible in Stripe); everything else goes to
// the studio to handle by hand. Works while ShoeLab is on hold, too.

const CONTRACTS = ['plan', 'booking', 'vault', 'other'];
const LOCALE = { en: 'en-IE', de: 'de-DE', pl: 'pl-PL', ru: 'ru-RU', uk: 'uk-UA', it: 'it-IT', es: 'es-ES', fr: 'fr-FR' };

export async function onRequestOptions() {
  return preflight();
}

function stamp(date, lang) {
  try {
    return new Intl.DateTimeFormat(LOCALE[lang] || 'de-DE', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin',
    }).format(date);
  } catch (e) { return date.toISOString().replace('T', ' ').slice(0, 16) + ' UTC'; }
}

// Set every running monthly plan under this email to end. An ordinary
// cancellation ends a plan at the end of the period already paid for, or
// later if the customer asked for a later date.
async function endPlans(env, email, wanted, cancelId) {
  if (!env.STRIPE_SECRET_KEY) return { status: 'no_stripe', ends: [] };
  const out = { status: 'none', ends: [], ids: [] };
  const customers = await stripeGet(env, 'customers?limit=10&email=' + encodeURIComponent(email));
  for (const c of (customers && customers.data) || []) {
    const subs = await stripeGet(env, 'subscriptions?status=all&limit=20&customer=' + encodeURIComponent(c.id));
    for (const s of (subs && subs.data) || []) {
      if (!['active', 'trialing', 'past_due'].includes(s.status)) continue;
      const item = s.items && s.items.data && s.items.data[0];
      const periodEnd = s.current_period_end || (item && item.current_period_end) || null;
      let end = s.cancel_at || null;
      if (!end) {
        const later = wanted && periodEnd && wanted > periodEnd;
        const res = await stripeApi(env, 'subscriptions/' + s.id,
          later ? { cancel_at: wanted } : { cancel_at_period_end: 'true' },
          { idem: 'kuendigung-' + cancelId + '-' + s.id });
        if (res && res.error) { out.status = 'error'; out.error = res.error.message; continue; }
        end = (res && res.cancel_at) || (later ? wanted : periodEnd);
      }
      out.ids.push(s.id);
      if (end) out.ends.push(new Date(end * 1000).toISOString());
      out.status = 'cancelled';
    }
  }
  return out;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'Invalid JSON' }, 400); }

  // Honeypot: bots fill hidden fields; accept and drop.
  if (clean(body.company, 100)) return json({ ok: true, ref: 'KD-00000', at: '', ends: null, auto: false }, 200);

  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const contract = CONTRACTS.includes(body.contract) ? body.contract : '';
  const contractRef = clean(body.contractRef, 160);
  const kind = body.kind === 'extraordinary' ? 'extraordinary' : 'ordinary';
  const effective = /^\d{4}-\d{2}-\d{2}$/.test(String(body.effective || '')) ? body.effective : 'next';
  const reason = clean(body.reason, 1000);
  const lang = pickLang(body.lang) || requestLang(request);

  if (!name || !validEmail(email)) return json({ error: 'Please enter your name and a valid email address.', code: 'fields' }, 400);
  if (!contract) return json({ error: 'Please choose which contract you want to cancel.', code: 'contract' }, 400);
  if (kind === 'extraordinary' && !reason) return json({ error: 'Please give the reason for an extraordinary cancellation.', code: 'reason' }, 400);

  const now = new Date();
  let id = null;
  if (env.DB) {
    await ensureCore(env);
    // a handful per address and day is plenty; this only stops floods
    const since = new Date(now.getTime() - 86400000).toISOString();
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM contract_cancellations WHERE email = ? AND created_at > ?').bind(email, since).first();
    if (n && n.n >= 5) return json({ error: 'We already received several cancellations for this address today. Please email Shoelab.de@gmail.com.', code: 'limit' }, 429);
    const res = await env.DB.prepare(
      `INSERT INTO contract_cancellations (name, email, contract, contract_ref, kind, effective, reason, lang, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(name, email, contract, contractRef, kind, effective, reason, lang, now.toISOString()).run();
    id = res.meta.last_row_id;
  }
  const ref = 'KD-' + String(id || Math.floor(now.getTime() / 1000) % 100000).padStart(5, '0');

  // Monthly plans end on their own; anything else is for the studio.
  let plans = { status: 'skipped', ends: [] };
  if (contract === 'plan' && kind === 'ordinary') {
    const wanted = effective !== 'next' ? Math.floor(Date.parse(effective + 'T23:59:59+01:00') / 1000) : null;
    try { plans = await endPlans(env, email, wanted, id || ref); }
    catch (e) { plans = { status: 'error', ends: [], error: String(e && e.message || e) }; }
  }
  const auto = plans.status === 'cancelled' && plans.ends.length > 0;
  const ends = auto ? plans.ends.slice().sort().pop() : null;

  if (env.DB && id) {
    await env.DB.prepare('UPDATE contract_cancellations SET ends_at = ?, stripe_result = ? WHERE id = ?')
      .bind(ends, JSON.stringify({ status: plans.status, ids: plans.ids || [], error: plans.error || null }), id).run();
  }

  const rows = [
    ['cxRef', ref], ['name', name], ['email', email],
    ['cxContract', { k: 'cx_' + contract }], ['cxDetail', contractRef || '—'],
    ['cxKind', { k: kind === 'extraordinary' ? 'cxExtra' : 'cxOrdinary' }],
    ['cxWhen', effective === 'next' ? { k: 'cxNext' } : { d: effective }],
    ['cxReason', reason || ''],
    ['cxReceived', stamp(now, lang)],
    ['cxEnds', ends ? { d: ends } : ''],
  ];

  await sendMail(env, {
    to: email, lang, key: 'cancelReceived',
    params: { ref, name, at: stamp(now, lang), rows, outcome: { k: auto ? 'cxAuto' : 'cxManual' } },
  });

  const studioRows = rows.concat([
    ['cxStripe', plans.status + (plans.error ? ' — ' + plans.error : '') + (plans.ids && plans.ids.length ? ' (' + plans.ids.join(', ') + ')' : '')],
    ['language', LANG_NAMES[lang] || lang],
  ]);
  await sendStudio(env, 'sCancel', {
    ref, customer: name, at: stamp(now, 'de'), rows: studioRows,
    studioNote: { k: auto ? 'cxStudioAuto' : 'cxStudioTodo' },
  }, email, false);

  return json({ ok: true, ref, at: stamp(now, lang), ends, auto }, 200);
}

export async function onRequest() {
  return json({ error: 'Method not allowed' }, 405);
}
