// The link at the bottom of every ShoeLab news email.
//   GET  /api/news/unsubscribe?u=<id>&s=<signature>  → unsubscribed, with a short page
//   POST (same address)                              → one-click unsubscribe from the mail app
import { ensureCore, pickLang, requestLang } from '../../_shared/core.js';
import { checkUnsubscribe, setNews } from '../../_shared/news.js';

const T = {
  en: ['You are unsubscribed', 'You will not get ShoeLab news any more. Emails about your bookings and orders still arrive as usual.', 'Changed your mind? You can subscribe again in your account.', 'Back to ShoeLab', 'This link is not valid any more.'],
  de: ['Du bist abgemeldet', 'Du bekommst keine ShoeLab-News mehr. E-Mails zu deinen Buchungen und Bestellungen kommen weiterhin wie gewohnt.', 'Doch anders entschieden? In deinem Konto kannst du sie wieder abonnieren.', 'Zurück zu ShoeLab', 'Dieser Link ist nicht mehr gültig.'],
  pl: ['Wypisano Cię', 'Nie będziesz już dostawać newsów ShoeLab. Wiadomości o rezerwacjach i zamówieniach nadal będą przychodzić jak zwykle.', 'Zmiana zdania? Możesz zapisać się ponownie na swoim koncie.', 'Wróć do ShoeLab', 'Ten link nie jest już ważny.'],
  ru: ['Вы отписались', 'Вы больше не будете получать новости ShoeLab. Письма о ваших записях и заказах по-прежнему будут приходить.', 'Передумали? Подписаться снова можно в вашем аккаунте.', 'Вернуться в ShoeLab', 'Эта ссылка больше не действительна.'],
  uk: ['Ви відписалися', 'Ви більше не отримуватимете новини ShoeLab. Листи про ваші записи й замовлення надходитимуть як завжди.', 'Передумали? Підписатися знову можна у вашому акаунті.', 'Повернутися до ShoeLab', 'Це посилання більше не дійсне.'],
  it: ['Disiscrizione completata', 'Non riceverai più le news di ShoeLab. Le email sulle tue prenotazioni e sui tuoi ordini continueranno ad arrivare.', 'Hai cambiato idea? Puoi iscriverti di nuovo dal tuo account.', 'Torna a ShoeLab', 'Questo link non è più valido.'],
  es: ['Te has dado de baja', 'Ya no recibirás las novedades de ShoeLab. Los correos sobre tus reservas y pedidos seguirán llegando como siempre.', '¿Cambiaste de idea? Puedes suscribirte de nuevo en tu cuenta.', 'Volver a ShoeLab', 'Este enlace ya no es válido.'],
  fr: ['Désabonnement effectué', 'Tu ne recevras plus les actus ShoeLab. Les e-mails sur tes réservations et commandes continuent d’arriver normalement.', 'Changé d’avis ? Tu peux te réabonner depuis ton compte.', 'Retour à ShoeLab', 'Ce lien n’est plus valable.'],
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

async function handle(request, env) {
  const u = new URL(request.url);
  const id = u.searchParams.get('u'), sig = u.searchParams.get('s');
  const ok = env.DB && await checkUnsubscribe(env, id, sig);
  if (ok) { await ensureCore(env); await setNews(env, +id, 'off'); }
  let lang = requestLang(request);
  if (ok) { try { const r = await env.DB.prepare('SELECT lang FROM users WHERE id = ?').bind(+id).first(); if (r && pickLang(r.lang)) lang = r.lang; } catch (e) { /* default */ } }
  return { ok, lang };
}

export async function onRequestPost({ request, env }) {
  const { ok } = await handle(request, env);
  return new Response(ok ? 'ok' : 'invalid', { status: ok ? 200 : 400 });
}

export async function onRequestGet({ request, env }) {
  const { ok, lang } = await handle(request, env);
  const t = T[lang] || T.en;
  const page = '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">' +
    '<title>' + esc(ok ? t[0] : t[4]) + ' · ShoeLab</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#080808;color:#f2f2f2;font-family:Inter,-apple-system,Segoe UI,Helvetica,Arial,sans-serif;padding:1.5rem}' +
    'main{max-width:440px;text-align:center}.b{font-family:Impact,"Arial Black",sans-serif;letter-spacing:.08em;font-size:1.6rem}.b span{color:#CC1111}h1{font-size:1.4rem;margin:1.6rem 0 .6rem}p{color:#b4b4b4;line-height:1.65;margin:0 0 .8rem}' +
    'a.btn{display:inline-block;margin-top:1rem;background:#CC1111;color:#fff;text-decoration:none;padding:.85rem 1.6rem;border-radius:10px;font-weight:600}a.l{color:#ff5c5c}</style></head><body><main>' +
    '<div class="b">SHOE<span>LAB</span></div><h1>' + esc(ok ? t[0] : t[4]) + '</h1>' +
    (ok ? '<p>' + esc(t[1]) + '</p><p><a class="l" href="/account">' + esc(t[2]) + '</a></p>' : '') +
    '<a class="btn" href="/">' + esc(t[3]) + '</a></main></body></html>';
  return new Response(page, { status: ok ? 200 : 400, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export async function onRequest() { return new Response('Method not allowed', { status: 405 }); }
