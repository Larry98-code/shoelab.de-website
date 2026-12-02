// POST /api/account/news { on: true|false } — ShoeLab news on or off, from the
// account page, the app's settings or the "notify me" button on the hold notice.
// A confirmed address is subscribed at once (and told so); an unconfirmed one
// waits for its confirmation link (double opt-in, see _shared/news.js).
import { json, preflight, currentUser } from '../../_shared/util.js';
import { setNews, newsOf, sendNewsWelcome } from '../../_shared/news.js';

export async function onRequestOptions() { return preflight(); }

export async function onRequestPost({ request, env }) {
  const me = await currentUser(request, env);
  if (!me) return json({ error: 'Please sign in first', code: 'signin' }, 401);
  let b = {};
  try { b = await request.json(); } catch (e) { /* empty */ }
  const before = await newsOf(env, me.id);
  if (b.on !== true) {
    await setNews(env, me.id, 'off');
    return json({ ok: true, news: 'off' });
  }
  if (before === 'on') return json({ ok: true, news: 'on' });
  if (!me.verified) {
    await setNews(env, me.id, 'pending');
    return json({ ok: true, news: 'pending' });
  }
  await setNews(env, me.id, 'on');
  // the welcome email once, not every time the switch is flipped back on
  if (before !== 'off') await sendNewsWelcome(env, me);
  return json({ ok: true, news: 'on' });
}

export async function onRequest() { return json({ error: 'Method not allowed' }, 405); }
