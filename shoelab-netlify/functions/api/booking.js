import { json, preflight, clean, validEmail, currentUser } from '../_shared/util.js';
import { pickLang, requestLang, ensureCore, onHold } from '../_shared/core.js';
import { sendMail, sendStudio, LANG_NAMES } from '../_shared/mail.js';

export async function onRequestOptions() {
  return preflight();
}

// Appointments arrive here whether or not the customer is paying online.
//   payMode 'online' -> they are being sent to Stripe next; status 'pending'
//                       until the webhook confirms the money landed.
//   payMode 'studio' -> they are paying on drop-off; status 'unpaid'.
// Either way the studio gets an email immediately, so a booking is never
// lost just because someone abandoned the card form.
export async function onRequestPost(context) {
  const { request, env } = context;

  // ShoeLab is on a short pause: no new bookings (see core.js)
  if (onHold(env)) return json({ error: 'ShoeLab is taking a short pause, so we are not taking bookings right now. We will be back soon.', code: 'on_hold' }, 503);

  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'Invalid JSON' }, 400); }

  const first = clean(body.firstName, 80);
  const last = clean(body.lastName, 80);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 40);
  const type = clean(body.type, 20) || 'onetime';
  const service = clean(body.service, 80);
  const plan = clean(body.plan, 80);
  const amount = clean(body.amount, 20);
  const date = clean(body.date, 20);
  const time = clean(body.time, 40);
  const notes = clean(body.notes, 1000);
  // the language the booking page was in, else the browser's own setting
  const lang = pickLang(body.lang) || requestLang(request);

  const payMode = clean(body.payMode, 10) === 'studio' ? 'studio' : 'online';
  // they ticked "ask me for feedback after my appointment" (an invitation is
  // advertising under German law, so only with this consent)
  const feedbackOk = body.feedbackOk === true ? 1 : 0;
  const status = payMode === 'studio' ? 'unpaid' : 'pending';
  // § 356 Abs. 4 BGB: the customer asks us to start within the 14-day
  // withdrawal period and confirms they know the right ends once the work is
  // fully done. Without it we could not start on the booked date, so it is
  // required; the confirmation email repeats it (durable medium, § 312f BGB).
  const earlyStart = body.earlyStart === true;
  if (!earlyStart) {
    return json({ error: 'Please confirm that we may start before the withdrawal period ends.', code: 'consent_required' }, 400);
  }
  const consentAt = new Date().toISOString();

  if (!first || !validEmail(email)) {
    return json({ error: 'Name and a valid email are required' }, 400);
  }
  if (!date || !time) {
    return json({ error: 'Please choose a date and time slot' }, 400);
  }

  let bookingId = null;
  if (env.DB) {
    await ensureCore(env);
    const user = await currentUser(request, env);
    const res = await env.DB.prepare(
      `INSERT INTO bookings
       (user_id, first_name, last_name, email, phone, type, service, plan, amount, date, time_slot, notes, status, lang, feedback_ok, early_start_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      user ? user.id : null, first, last, email, phone, type, service, plan,
      amount, date, time, notes, status, lang, feedbackOk, consentAt
    ).run();
    bookingId = res.meta.last_row_id;
  }

  const ref = bookingId ? 'SL-' + String(bookingId).padStart(5, '0') : '(no id)';
  const cents = Math.round(parseFloat(amount) * 100);
  const money = Number.isFinite(cents) && cents > 0 ? { m: cents } : 'n/a';
  const base = { ref, date: { d: date }, time, when: { k: 'whenAt' }, service: service || plan || '—' };

  // ── to the studio, in the studio's language ─────────────────────────────
  await sendStudio(env, 'sBookingNew', Object.assign({}, base, {
    tag: payMode === 'studio' ? '[UNPAID]' : '[AWAITING PAYMENT]', customer: first + ' ' + last, message: notes,
    rows: [['when', { k: 'whenAt' }], ['service', service || plan || '—'], ['plan', { k: type === 'subscription' ? 'monthly' : 'oneTime' }],
      ['amount', money], ['payment', { k: payMode === 'studio' ? 'atStudio' : 'online' }],
      ['name', first + ' ' + last], ['email', email], ['phone', phone || '—'], ['language', LANG_NAMES[lang] || lang]],
  }), email, false);

  // ── to the customer, in theirs ──────────────────────────────────────────
  await sendMail(env, {
    to: email, lang, key: payMode === 'studio' ? 'bookingReserved' : 'bookingRequested',
    params: Object.assign({}, base, {
      name: first, dropoff: String(env.DROPOFF_ADDRESS || '').trim(), consent: { k: 'earlyStart' },
      rows: [['ref', ref], ['when', { k: 'whenAt' }], ['service', service || plan || '—'], [payMode === 'studio' ? 'toPay' : 'amount', money]],
    }),
  });

  return json({ ok: true, id: bookingId, ref: ref, status: status }, 200);
}

export async function onRequest() {
  return json({ error: 'Method not allowed' }, 405);
}
