/* ShoeLab Vault — the specialist console (vault-lab.html).
 * The review queue (approve or reject new listings from their photos), every
 * order that needs the lab (manual payments, parcels arriving for inspection,
 * the pass/fail call, shipping on, reported problems, payouts to retry), and
 * the support requests Wesley or the help form handed over, and the Lab Check:
 * the AI authenticity check's verdict on each listing, started here for any
 * listing that has no current result.
 * Access is decided by the server (VAULT_SPECIALISTS); this page only asks. */
(function (w, d) {
  'use strict';
  var S = w.SLV, t = S.t, esc = S.esc, money = S.money;
  var $ = function (id) { return d.getElementById(id); };
  // tabs by address: #orders, #members/12 (a member's page), …
  var TABS = ['overview', 'review', 'legit', 'orders', 'support', 'reviews', 'members', 'listings', 'reports', 'activity', 'controls', 'news'];
  var ADMIN_TABS = ['members', 'listings', 'reports', 'activity', 'controls', 'news'];
  function fromHash() {
    var h = (w.location.hash || '').slice(1).split('/');
    return { tab: TABS.indexOf(h[0]) !== -1 ? h[0] : null, id: h[1] ? +h[1] : null };
  }
  var data = null, tab = fromHash().tab || 'overview', timer = null;
  var ordersMode = 'queue';  // the console's queue, or every order (admins)
  var shown = null;          // the admin view on screen, so the minute refresh leaves it alone
  var rv = null;            // reviews, satisfaction and ideas (reviews/queue)
  var drafts = {};   // answers being written survive the minute-by-minute refresh

  function load() {
    return S.market('queue').then(function (res) {
      if (res.status === 401) { gate('lock', 'gateT', 'gateLab', true); return; }
      // on the list, but the address is not confirmed yet (the bar above offers the link)
      if (res.status === 403 && res.data.code === 'verify_email') { gate('alert', 'verifyT', null, false, t('verifyLead', { email: (S.me() || {}).email || '' })); return; }
      if (res.status === 403) { gate('shield', 'labOnlyT', 'labOnly', false); return; }
      if (!res.ok) { gate('alert', 'emptyErrorT', null, false, S.errText(res)); return; }
      keepDrafts();
      data = res.data;
      render(true);
      S.market('reviews/queue').then(function (r2) { if (r2.ok) { rv = r2.data; keepDrafts(); render(true); } });
      clearTimeout(timer);
      timer = setTimeout(function () { if (!d.hidden) load(); }, 60000);
    });
  }
  function gate(icon, tk, pk, signIn, text) {
    searchText();
    $('labBody').innerHTML = '<div class="v-empty">' + S.ico(icon) + '<h3>' + esc(t(tk)) + '</h3><p>' + esc(text || t(pk)) + '</p>' +
      (signIn ? '<div class="v-btn-row"><button type="button" class="v-btn" id="labSignIn">' + esc(t('signIn')) + '</button></div>' : '') + '</div>';
    if (signIn) $('labSignIn').onclick = function () { S.requireAuth().then(function (u) { if (u) load(); }); };
  }

  /* ── pieces ───────────────────────────────────────────────────────── */
  function stat(label, value) { return '<div class="v-stat"><small>' + esc(label) + '</small><b>' + value + '</b></div>'; }
  function kv(k, v) { return v == null || v === '' ? '' : '<dt>' + esc(k) + '</dt><dd>' + v + '</dd>'; }
  function checklist(key) {
    return '<details class="v-faq" style="margin:0.8rem 0;"><summary>' + esc(t('labChecklist')) + '</summary><div><ul class="v-flow" style="margin-top:0;">' +
      [1, 2, 3, 4, 5, 6].map(function (i) { return '<li><i>' + i + '</i><span>' + esc(t(key + i)) + '</span></li>'; }).join('') +
      '</ul></div></details>';
  }
  // The seller's photos, numbered as the Lab Check numbers them, with a dot
  // where it noted something; each opens the photo viewer.
  function photosHtml(l) {
    var list = l.photos || [], VW = w.SLVViewer, mk = VW ? VW.marks(l.check, list.length) : [], key = (l.isLegit ? 'g' : '') + l.id;
    return '<div class="v-rp-head"><b>' + esc(t('vwPhotos')) + '<small>' + S.num(list.length) + '</small></b>' +
        (list.length ? '<button type="button" class="v-btn ghost xs" data-view="' + key + ':1">' + S.ico('search') + esc(t('vwViewAll')) + '</button>' : '') + '</div>' +
      '<div class="v-review-photos">' + list.map(function (p, i) {
        var label = p.kind === 'extra' ? (p.note || t('kind_extra')) : t('kind_' + p.kind);
        return '<button type="button" class="v-rp-tile' + (p.kind === 'extra' ? ' extra' : '') + '" data-view="' + key + ':' + (i + 1) + '" aria-label="' + esc(t('vwCount', { n: i + 1, total: list.length }) + ': ' + label) + '">' +
          '<img src="' + esc(p.url) + '&amp;s=t" alt="" loading="lazy"/><b>' + (i + 1) + '</b><span>' + esc(label) + '</span>' +
          (mk[i] ? '<em class="v-dot ' + mk[i] + '"></em>' : '') + '<i>' + S.ico('search') + '</i></button>';
      }).join('') + '</div>';
  }
  // "Photo 4" in the Lab Check's text opens that photo
  function refs(html, l) { return w.SLVViewer ? w.SLVViewer.linkRefs(html, (l.isLegit ? 'g' : '') + l.id, (l.photos || []).length) : html; }
  function openViewer(key) {
    var legit = key.charAt(0) === 'g', id = +key.split(':')[0].replace(/^g/, ''), n = +key.split(':')[1];
    var l = data && (legit ? data.legit || [] : data.review).filter(function (x) { return x.id === id; })[0];
    if (!l || !w.SLVViewer) return;
    w.SLVViewer.open({ photos: l.photos, index: n - 1, title: l.title, id: l.id, check: l.check });
  }

  function sellerChips(sl) {
    var c = '<span class="v-chip ' + (sl.emailVerified ? 'ok' : 'warn') + '">' + esc(t(sl.emailVerified ? 'chipEmailOk' : 'chipEmailNo')) + '</span>';
    if (data.stats && data.stats.connect) c += '<span class="v-chip ' + (sl.verifiedSeller ? 'ok' : 'warn') + '">' + esc(t(sl.verifiedSeller ? 'chipStripeOk' : 'chipStripeNo')) + '</span>';
    return c;
  }
  function reviewHtml(l) {
    var auction = l.format === 'auction';
    return '<article class="v-review" id="rv-' + l.id + '">' +
      '<div>' + photosHtml(l) + '</div>' +
      '<div>' +
        '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">' + S.tierBadge(l.tier) +
          '<span class="v-chip">' + esc(t(auction ? 'fAuction1' : 'fFixed')) + '</span>' +
          '<span class="v-note">' + esc(t('submitted', { when: S.ago(l.createdAt) })) + '</span></div>' +
        '<h2 class="v-h3" style="margin-top:0.7rem;font-size:1.45rem;">' + esc(l.title) + '</h2>' +
        '<dl class="v-kv">' +
          kv(t('fSize'), 'EU ' + esc(l.size)) + kv(t('fCond'), esc(S.condLabel(l.cond))) +
          (auction ? kv(t('startPrice'), money(l.startPrice, true)) + kv(t('duration'), esc(S.tn('days', l.duration || 0))) : kv(t('price'), money(l.buyNow, true))) +
          (l.buyNow && auction ? kv(t('binOptional'), money(l.buyNow, true)) : '') +
          (l.minOffer ? kv(t('minOffer'), money(l.minOffer, true)) : '') +
          kv(t('seller'), esc((l.seller && l.seller.name) || '') + (l.seller && l.seller.email ? ' · <a href="mailto:' + esc(l.seller.email) + '">' + esc(l.seller.email) + '</a>' : '') +
            '<span style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-top:0.35rem;">' + sellerChips(l.seller || {}) + '</span>') +
          kv(t('itemNo'), '#' + l.id) +
        '</dl>' +
        (l.description ? '<p class="v-desc" style="font-size:0.82rem;">' + esc(l.description) + '</p>' : '') +
        labCheckHtml(l) +
        checklist(l.tier === 'lab' ? 'ckQuick' : 'ckPhoto') +
        '<div class="v-field"><label class="v-label" for="note' + l.id + '"><span>' + esc(t('noteSeller')) + '</span><small>' + esc(t('noteSellerHint')) + '</small></label>' +
          '<textarea class="v-textarea" id="note' + l.id + '" rows="2" maxlength="500"></textarea></div>' +
        '<div class="v-btn-row"><button type="button" class="v-btn ok sm" data-review="approve" data-id="' + l.id + '">' + esc(t('approve')) + '</button>' +
          '<button type="button" class="v-btn danger sm" data-review="reject" data-id="' + l.id + '">' + esc(t('reject')) + '</button></div>' +
      '</div></article>';
  }

  /* ── Lab Check ───────────────────────────────────────────────────────── */
  var VD_TONE = { authentic: 'ok', likely_authentic: 'ok', inconclusive: 'warn', likely_counterfeit: 'bad', counterfeit: 'bad' };
  var CS = { pass: ['ok', 'check'], concern: ['warn', 'alert'], fail: ['bad', 'x'], not_visible: ['', 'eye'] };
  var checking = {}, tried = {};          // listing id → a run in progress / started from this page
  function labCheckHtml(l) {
    var st = (data.stats && data.stats.labCheck) || {}, c = l.check, q = l.request;
    var head = '<div class="v-lc-head">' + S.ico('sparkle') + '<b>' + esc(t('lcTitle')) + '</b><small>' + esc(t('lcAi')) + '</small></div>';
    if (!st.on) return '<section class="v-lc">' + head + '<p class="v-note">' + esc(t('lcOff')) + '</p></section>';
    if (checking[(l.isLegit ? 'g' : '') + l.id] || (c && c.status === 'running')) {
      return '<section class="v-lc">' + head + '<div class="v-lc-run"><span class="v-lc-spin"></span>' + esc(t('lcRunning')) + '</div></section>';
    }
    var lg = l.isLegit ? ' data-legit="1"' : '';
    var again = '<button type="button" class="v-btn ghost xs" data-lc="again"' + lg + ' data-id="' + l.id + '">' + S.ico('refresh') + esc(t('lcAgain')) + '</button>';
    if (!c) return '<section class="v-lc">' + head + '<p class="v-note">' + esc(t('lcNone')) + '</p><div class="v-btn-row">' + again + '</div></section>';
    if (c.status === 'error' || !c.result) {
      return '<section class="v-lc">' + head + '<div class="v-state bad">' + S.ico('alert') + '<div>' + esc(t('lcError', { reason: c.error || '' })) + '</div></div><div class="v-btn-row">' + again + '</div></section>';
    }
    var r = c.result, id = r.identified || {}, suspicious = r.verdict === 'likely_counterfeit' || r.verdict === 'counterfeit';
    var ident = [id.brand, id.model, id.colorway].filter(Boolean).join(' · ');
    var html = '<section class="v-lc v-lc-' + (VD_TONE[r.verdict] || 'warn') + '">' + head +
      '<div class="v-lc-verdict"><span class="v-chip ' + (VD_TONE[r.verdict] || '') + '">' + esc(t('vd_' + r.verdict)) + '</span>' +
        '<div class="v-lc-meter" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + r.confidence + '" aria-label="' + esc(t('lcConf', { n: r.confidence })) + '"><i style="width:' + r.confidence + '%;"></i></div>' +
        '<b class="v-lc-pct">' + esc(t('lcConf', { n: r.confidence })) + '</b></div>' +
      (r.summary ? '<p class="v-lc-sum">' + refs(esc(r.summary), l) + '</p>' : '') +
      '<dl class="v-kv v-lc-id">' +
        kv(t('lcIdent'), esc(ident || '—') + ' <span class="v-chip ' + (id.matches_listing ? 'ok' : 'bad') + '">' + esc(t(id.matches_listing ? 'lcMatch' : 'lcNoMatch')) + '</span>') +
        kv(t('lcStyle'), id.style_code ? '<code>' + esc(id.style_code) + '</code>' : '') +
        kv(t('lcTagSize'), esc(id.size_on_tag || '')) +
        kv(t('lcCond'), '<span class="v-chip ' + (r.condition.matches ? 'ok' : 'warn') + '">' + esc(t(r.condition.matches ? 'lcCondOk' : 'lcCondOff')) + '</span> ' + refs(esc(r.condition.note || ''), l)) +
      '</dl>' +
      (r.red_flags.length ? '<div class="v-state bad v-lc-flags">' + S.ico('flag') + '<div><b>' + esc(t('lcFlags')) + '</b><ul>' + r.red_flags.map(function (f) { return '<li>' + refs(esc(f), l) + '</li>'; }).join('') + '</ul></div></div>' : '') +
      '<ul class="v-lc-checks">' + r.checks.map(function (k) {
        var cs = CS[k.status] || CS.not_visible;
        return '<li class="' + cs[0] + '">' + S.ico(cs[1]) + '<div><b>' + esc(t('ar_' + k.area)) + '</b> <span class="v-chip ' + cs[0] + '">' + esc(t('cs_' + k.status)) + '</span><p>' + refs(esc(k.finding), l) + '</p></div></li>';
      }).join('') + '</ul>';
    if (r.requests.length) {
      // q is the listing's latest request; it belongs to this run only if this run made it
      var old = q && q.checkId !== c.id ? q : null;
      if (old) q = null;
      html += '<div class="v-lc-req"><b>' + esc(t('lcNeeds')) + '</b><ol>' + r.requests.map(function (x, i) {
        var a = q && q.status === 'answered' ? (q.answers || []).filter(function (y) { return y.i === i; })[0] : null;
        return '<li><span>' + S.ico(x.type === 'photo' ? 'camera' : 'chat') + esc(x.title_en) + '</span>' +
          (x.instructions_en ? '<small>' + esc(x.instructions_en) + '</small>' : '') + (x.why ? '<small class="why">' + refs(esc(x.why), l) + '</small>' : '') +
          (a ? '<small class="ans">' + esc(a.none ? t('lcCant') : a.text ? '“' + a.text + '”' : t('lcSentPhoto')) + '</small>' : '') + '</li>';
      }).join('') + '</ol>' +
        (q && q.status === 'open' ? '<p class="v-note">' + esc(t('lcAsked', { when: S.ago(q.at) })) + '</p>'
          : q && q.status === 'answered' ? '<p class="v-note">' + esc(t('lcAnswered', { when: S.ago(q.answeredAt) })) + '</p>'
          : '<div class="v-btn-row" style="justify-content:flex-start;"><button type="button" class="v-btn gold xs" data-lc="ask"' + lg + ' data-id="' + l.id + '">' + esc(t('lcAsk')) + '</button></div>' +
            (old && old.status === 'open' ? '<p class="v-note">' + esc(t('lcAskedOld', { when: S.ago(old.at) })) + '</p>' : '') +
            (suspicious ? '<p class="v-note">' + esc(t('lcAskHint')) + '</p>' : '')) +
        '</div>';
    }
    html += '<div class="v-lc-foot"><small>' + esc([c.model, c.cost != null ? t('lcCost', { usd: '$' + (c.cost / 100).toFixed(2) }) : '', S.ago(c.doneAt || c.at)].filter(Boolean).join(' · ')) + '</small>' + again + '</div></section>';
    return html;
  }
  // Starts the check for listings without a current result, one at a time.
  function autoCheck() {
    var st = (data.stats && data.stats.labCheck) || {};
    if (!st.on || Object.keys(checking).length) return;
    var next = data.review.filter(function (l) {
      if (tried[l.id]) return false;
      var c = l.check, q = l.request;
      if (!c) return true;
      if (c.status !== 'done') return false;
      var ids = l.photos.map(function (p) { return p.id; }).join(','), seen = (c.photoIds || []).join(',');
      return ids !== seen || !!(q && q.status === 'answered' && q.answeredAt > c.at);
    })[0];
    if (next) { runCheck(next.id, false); return; }
    var lg = (data.legit || []).filter(function (g) {
      return !tried['g' + g.id] && g.status === 'checking' && !(g.check && g.check.status === 'running');
    })[0];
    if (lg) runLegit(lg.id, false);
  }
  function runLegit(id, force) {
    checking['g' + id] = true; tried['g' + id] = true;
    if (tab === 'legit') { keepDrafts(); render(); }
    S.market('legit/run', { body: { id: id, force: !!force } }).then(function (res) {
      delete checking['g' + id];
      if (!res.ok) S.toast(S.errText(res), 'bad');
      if (res.ok && res.data.outcome === 'running') setTimeout(function () { load(); }, 8000);
      else load();
    });
  }

  /* ── reviews: satisfaction, moderation, ideas ─────────────────────── */
  function rvStars(n) { var h = ''; for (var i = 1; i <= 5; i++) h += i <= n ? '★' : '☆'; return '<span class="lab-rv-stars">' + h + '</span>'; }
  function reviewsHtml() {
    if (!rv) return '<div class="v-empty"><span class="v-lc-spin"></span></div>';
    var s = rv.stats;
    var head = '<div class="v-stats" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:1rem;">' +
      stat(t('rvLabSat'), s.avg != null ? esc(S.num(s.avg)) + ' ★' : '—') +
      stat(t('rvLabNps'), s.nps != null ? (s.nps > 0 ? '+' : '') + s.nps : '—') +
      stat(t('rvLabAnswers'), S.num(s.n)) + stat(t('rvLabIdeas'), S.num(s.newIdeas)) + '</div>' +
      (Object.keys(s.topics).length ? '<p class="v-note" style="margin:-0.3rem 0 1.2rem;">' + Object.keys(s.topics).map(function (k) {
        return esc(t('rvT_' + k)) + ' ' + esc(S.num(s.topics[k].avg)) + ' ★ (' + s.topics[k].n + ')';
      }).join(' · ') + ' · <a href="/reviews.html" target="_blank" rel="noopener">' + esc(t('rvLabOpenPage')) + ' ↗</a></p>' : '');
    var card = function (r, done) {
      var asp = Object.keys(r.aspects || {});
      var act = '';
      if (!done) {
        act = r.publish
          ? '<div class="v-field" style="margin:0.8rem 0 0.5rem;"><label class="v-label" for="rvrep' + r.id + '"><span>' + esc(t('rvLabReply')) + '</span><small>' + esc(t('optional')) + '</small></label>' +
              '<textarea class="v-textarea" id="rvrep' + r.id + '" rows="2" maxlength="1500"></textarea></div>' +
            '<div class="v-btn-row"><button type="button" class="v-btn ok sm" data-rvm="publish" data-id="' + r.id + '">' + esc(t('rvLabPublish')) + '</button>' +
              '<select class="v-select" id="rvwhy' + r.id + '" style="flex:1;min-width:150px;"><option value="">' + esc(t('rvLabRejectWhy')) + '</option>' +
                ['spam', 'offensive', 'personal', 'offtopic', 'duplicate'].map(function (k) { return '<option value="' + k + '">' + esc(t('rvRej_' + k)) + '</option>'; }).join('') + '</select>' +
              '<button type="button" class="v-btn danger sm" data-rvm="reject" data-id="' + r.id + '">' + esc(t('rvLabReject')) + '</button></div>'
          : '<div class="v-btn-row"><button type="button" class="v-btn ghost sm" data-rvm="archive" data-id="' + r.id + '">' + esc(t('rvLabArchive')) + '</button></div>';
      } else if (r.status === 'published') {
        act = '<div class="v-btn-row" style="justify-content:flex-start;"><button type="button" class="v-btn ghost xs" data-rvm="unpublish" data-id="' + r.id + '">' + esc(t('rvLabUnpublish')) + '</button></div>';
      }
      return '<article class="v-ticket lab-rv" id="rv-' + r.id + '">' +
        '<div class="lab-rv-top">' + rvStars(r.rating) + '<b>' + esc(t('rvT_' + r.topic)) + '</b>' +
          (r.verified ? '<span class="v-chip ok">' + esc(t('rvVerifiedShort')) + '</span>' : '<span class="v-chip">' + esc(t('rvUnverified')) + '</span>') +
          (!r.publish ? '<span class="v-chip gold">' + esc(t('rvLabPrivate')) + '</span>' : '') +
          (done ? '<span class="v-chip ' + (r.status === 'published' ? 'ok' : '') + '">' + esc(t('rvSt_' + r.status)) + (r.rejectReason ? ' · ' + esc(t('rvRej_' + r.rejectReason)) : '') + '</span>' : '') +
          '<span class="v-note">' + esc(S.ago(r.createdAt)) + '</span></div>' +
        '<p class="v-note" style="margin:0.35rem 0 0.6rem;">' + esc(r.name || '') + (r.email ? ' · <a href="mailto:' + esc(r.email) + '">' + esc(r.email) + '</a>' : '') +
          (r.refLabelAny ? ' · ' + esc(r.refLabelAny) : '') + (r.nps != null ? ' · ' + esc(t('rvLabNpsOne', { n: r.nps })) : '') + '</p>' +
        (r.title ? '<b class="lab-rv-title">' + esc(r.title) + '</b>' : '') +
        (r.body ? '<p class="lab-rv-body">' + esc(r.body) + '</p>' : '') +
        (asp.length ? '<p class="v-note">' + asp.map(function (a) { return esc(t('rvA_' + a)) + ' ' + r.aspects[a] + '/5'; }).join(' · ') + '</p>' : '') +
        (r.photos && r.photos.length ? '<div class="lab-rv-ph">' + r.photos.map(function (p, i) {
          return '<a href="' + esc(p.url) + '" target="_blank" rel="noopener"><img src="' + esc(p.url) + '&amp;s=t" alt=""/></a>';
        }).join('') + '</div>' : '') +
        (r.note ? '<div class="lab-rv-note">' + S.ico('lock') + '<div><b>' + esc(t('rvLabNote')) + '</b><p>' + esc(r.note) + '</p></div></div>' : '') +
        (r.reply ? '<div class="rv-reply"><b>' + esc(t('rvReplyFrom')) + '</b><p>' + esc(r.reply) + '</p></div>' : '') +
        act + '</article>';
    };
    var ideas = rv.ideas.map(function (i) {
      return '<div class="lab-idea' + (i.status === 'new' ? ' new' : '') + '"><div><b>' + esc(t('rvIT_' + i.topic)) + '</b><span class="v-note"> · ' + esc(S.ago(i.at)) + (i.name ? ' · ' + esc(i.name) : '') +
        (i.email ? ' · <a href="mailto:' + esc(i.email) + '">' + esc(i.email) + '</a>' : '') + '</span><p>' + esc(i.body) + '</p></div>' +
        (i.status !== 'done' ? '<button type="button" class="v-btn ghost xs" data-idea="' + i.id + '">' + esc(t('rvLabIdeaDone')) + '</button>' : '<span class="v-chip ok">' + esc(t('rvLabIdeaIsDone')) + '</span>') + '</div>';
    }).join('');
    return head +
      '<h3 class="v-h3" style="margin:0.4rem 0 0.8rem;">' + esc(t('rvLabWaiting')) + '</h3>' +
      (rv.pending.length ? rv.pending.map(function (r) { return card(r, false); }).join('') : '<p class="v-note" style="margin-bottom:1.2rem;">' + esc(t('rvLabNone')) + '</p>') +
      '<h3 class="v-h3" style="margin:1.4rem 0 0.8rem;">' + esc(t('rvLabIdeasT')) + '</h3>' +
      (ideas || '<p class="v-note">' + esc(t('rvLabNoIdeas')) + '</p>') +
      (rv.recent.length ? '<details class="v-faq" style="margin-top:1.4rem;"><summary>' + esc(t('rvLabRecent')) + '</summary><div>' + rv.recent.map(function (r) { return card(r, true); }).join('') + '</div></details>' : '') +
      '<p class="v-note" style="margin-top:1.2rem;">' + esc(t('rvLabRule')) + '</p>';
  }
  function moderateRv(btn, id, action) {
    var body = { id: id, action: action };
    if (action === 'publish') body.reply = (($('rvrep' + id) || {}).value || '').trim();
    if (action === 'reject') {
      body.reason = ($('rvwhy' + id) || {}).value;
      if (!body.reason) { $('rvwhy' + id).classList.add('err'); S.toast(t('rvLabRejectWhy'), 'bad'); return; }
    }
    S.busy(btn, true);
    S.market('reviews/moderate', { body: body }).then(function (res) {
      S.busy(btn, false);
      if (!res.ok) { S.toast(S.errText(res), 'bad'); return; }
      delete drafts['rvrep' + id];
      S.toast(t('rvLabDone_' + action), 'ok');
      load();
    });
  }

  /* ── Legit Checks ─────────────────────────────────────────────────── */
  var LG_TONE = { awaiting_payment: 'warn', checking: 'gold', needs_info: 'warn', review: 'gold', done: '' };
  var LV_TONE = { authentic: 'ok', not_authentic: 'bad', inconclusive: 'warn' };
  function legitHtml(g) {
    g.isLegit = true;
    var c = g.customer || {}, open = ['checking', 'needs_info', 'review'].indexOf(g.status) !== -1;
    var chips = (g.status === 'done' ? '<span class="v-chip ' + (LV_TONE[g.verdict] || '') + '">' + esc(t('lv_' + g.verdict)) + '</span>'
      : '<span class="v-chip ' + (LG_TONE[g.status] || '') + '">' + esc(t('ls_' + g.status)) + '</span>') +
      '<span class="v-chip ' + (g.mode === 'sell' ? 'gold' : '') + '">' + esc(t(g.mode === 'sell' ? 'lgModeSell' : 'lgModeBuy')) + '</span>' +
      '<span class="v-note">' + esc(g.ref + ' · ' + S.ago(g.createdAt)) + '</span>';
    var link = g.link ? '<a href="' + esc(g.link) + '" target="_blank" rel="noopener noreferrer nofollow">' + esc(g.platform || g.link) + ' ↗</a>' : esc(g.platform || '');
    var act = '';
    if (g.status === 'awaiting_payment') {
      act = '<div class="v-state gold" style="margin-top:0.9rem;">' + S.ico('euro') + '<div>' + esc(t('lgLabManual', { amount: money(g.fee, true), email: c.email || '' })) + '</div></div>' +
        '<div class="v-btn-row"><button type="button" class="v-btn ok sm" data-lgpaid="' + g.id + '">' + esc(t('markPaid')) + '</button></div>';
    } else if (open) {
      act = '<div class="v-field" style="margin-top:0.9rem;"><label class="v-label" for="lgnote' + g.id + '"><span>' + esc(t('lgNoteCustomer')) + '</span><small>' + esc(t('lgNoteHint')) + '</small></label>' +
          '<textarea class="v-textarea" id="lgnote' + g.id + '" rows="2" maxlength="800"></textarea></div>' +
        '<div class="v-btn-row">' +
          '<button type="button" class="v-btn ok sm" data-lgd="authentic" data-id="' + g.id + '">' + esc(t('lgDecAuth')) + '</button>' +
          '<button type="button" class="v-btn danger sm" data-lgd="not_authentic" data-id="' + g.id + '">' + esc(t('lgDecNot')) + '</button>' +
          '<button type="button" class="v-btn ghost sm" data-lgd="inconclusive" data-id="' + g.id + '">' + esc(t('lgDecUnsure')) + '</button>' +
        '</div>';
    } else if (g.status === 'done') {
      act = '<div class="v-lg-result ' + (LV_TONE[g.verdict] || '') + '" style="margin-top:0.9rem;"><b>' + esc(t('lv_' + g.verdict)) + '</b>' +
        (g.resultNote ? '<p>' + esc(g.resultNote) + '</p>' : '') + (g.refunded ? '<small>' + esc(t('lgRefunded')) + '</small>' : '') + '</div>' +
        (g.cert ? '<p class="v-note" style="margin-top:0.6rem;">' + esc(t('lgCertT')) + ': <a href="/verified.html?c=' + encodeURIComponent(g.cert) + '" target="_blank" rel="noopener">' + esc(g.cert) + '</a>' +
          (g.certRevoked ? ' · ' + esc(t('lgRevokedShort')) : !g.certPublic ? ' · ' + esc(t('lgHiddenShort')) : '') + '</p>' +
          '<div class="v-btn-row" style="justify-content:flex-start;"><button type="button" class="v-btn ' + (g.certRevoked ? 'ghost' : 'danger') + ' xs" data-lgrevoke="' + (g.certRevoked ? 0 : 1) + '" data-id="' + g.id + '">' +
            esc(t(g.certRevoked ? 'lgRestore' : 'lgRevoke')) + '</button></div>' : '');
    }
    return '<article class="v-review" id="lg-' + g.id + '">' +
      '<div>' + photosHtml(g) + '</div>' +
      '<div>' +
        '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">' + chips + '</div>' +
        '<h2 class="v-h3" style="margin-top:0.7rem;font-size:1.45rem;">' + esc(g.title) + '</h2>' +
        '<dl class="v-kv">' +
          kv(t('fSize'), 'EU ' + esc(g.size)) +
          kv(t('lgListing'), link) +
          kv(t('lgAskedShort'), g.askedPrice ? money(g.askedPrice, true) : '') +
          kv(t('lgCustomer'), esc(c.name || '') + (c.email ? ' · <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '')) +
          kv(t('lgPaid'), g.paidAt ? esc(S.fmtShort(g.paidAt)) + (g.payMode ? ' · ' + esc(g.payMode) : '') : '') +
        '</dl>' +
        (g.note ? '<p class="v-desc" style="font-size:0.82rem;">“' + esc(g.note) + '”</p>' : '') +
        (g.status !== 'awaiting_payment' ? labCheckHtml(g) : '') +
        act +
      '</div></article>';
  }
  function runCheck(id, force) {
    checking[id] = true; tried[id] = true;
    if (tab === 'review') { keepDrafts(); render(); }
    S.market('check', { body: { id: id, force: !!force } }).then(function (res) {
      delete checking[id];
      if (!res.ok) S.toast(S.errText(res), 'bad');
      else if (res.data.outcome === 'approved') S.toast(t('lcAutoToast'), 'ok');
      if (res.ok && res.data.running) setTimeout(function () { load(); }, 8000);
      else load();
    });
  }

  var TONE = { awaiting_payment: 'warn', paid: 'gold', to_lab: 'gold', in_lab: 'gold', verified: 'ok', disputed: 'bad', delivered: 'ok' };
  function orderHtml(o) {
    var a = o.address, addr = a && a.line1 ? [a.name, a.line1, a.line2, [a.postal, a.city].filter(Boolean).join(' '), a.country].filter(Boolean).join('\n') : '';
    var problem = (o.events || []).filter(function (e) { return e.kind === 'disputed'; }).pop();
    var act = '', note = function (ph) {
      return '<textarea class="v-textarea" id="lnote' + o.id + '" rows="2" maxlength="500" placeholder="' + esc(t(ph)) + '"></textarea>';
    };
    var btn = function (action, label, cls) { return '<button type="button" class="v-btn ' + (cls || '') + ' sm" data-lab="' + action + '" data-id="' + o.id + '">' + esc(t(label)) + '</button>'; };
    switch (o.status) {
      case 'awaiting_payment':
        act = '<p class="v-note">' + esc(t('labManualPay', { amount: money(o.total, true), email: (o.buyer && o.buyer.email) || '' })) + '</p><div class="row">' + btn('paid', 'markPaid', 'ok') + '</div>';
        break;
      case 'paid':
        act = '<p class="v-note">' + esc(t(o.tier === 'lab' ? 'labWaitSellerLab' : 'labWaitSeller')) + '</p>';
        break;
      case 'to_lab':
        act = '<p class="v-note">' + esc(t('labInbound', { code: o.trackingIn || '—' })) + '</p><div class="row">' + btn('received', 'markReceived', 'gold') + '</div>';
        break;
      case 'in_lab':
        act = checklist('ckLab') + note('labNotePh') + '<div class="row">' + btn('pass', 'passAuth', 'ok') + btn('fail', 'failAuth', 'danger') + '</div>';
        break;
      case 'verified':
        act = '<div class="row"><input class="v-input" id="ltrk' + o.id + '" maxlength="80" placeholder="' + esc(t('trackingPh')) + '"/>' + btn('shipped', 'shippedToBuyer', 'gold') + '</div>';
        break;
      case 'disputed':
        act = '<div class="v-state bad">' + S.ico('flag') + '<div><b>' + esc(t('buyerSays')) + '</b> ' + esc(problem ? problem.note : '') + '</div></div>' +
          note('resolveNotePh') + '<div class="row">' + btn('release', 'releasePayout', 'ok') + btn('refund', 'refundBuyer', 'danger') + '</div>';
        break;
      case 'delivered':
        // only here when the payout to the seller still has to go out
        act = '<div class="v-state ' + (o.payoutStatus === 'failed' ? 'bad' : 'warn') + '">' + S.ico(o.payoutStatus === 'failed' ? 'alert' : 'clock') + '<div>' +
          esc(t(o.payoutStatus === 'failed' ? 'labPayoutFailed' : 'labPayoutWaiting')) + '</div></div><div class="row">' + btn('payout', 'retryPayout', 'gold') + '</div>';
        break;
    }
    return '<article class="v-order" id="lo-' + o.id + '">' +
      '<div class="v-order-top">' +
        '<a class="thumb" href="/vault-item.html?id=' + o.listingId + '" aria-label="' + esc(o.title) + '">' + (o.photo ? '<img src="' + esc(o.photo) + '" alt="" loading="lazy"/>' : '') + '</a>' +
        '<div style="min-width:0;"><b>' + esc(o.title) + '</b><small>EU ' + esc(o.size || '') + ' · ' + esc(t('orderNo', { n: o.id })) + ' · ' + esc(S.fmtDate(o.createdAt)) + '</small>' +
          '<div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-top:0.45rem;"><span class="v-chip ' + (TONE[o.status] || '') + '">' + esc(t('os_' + o.status)) + '</span>' + S.tierBadge(o.tier) + '</div></div>' +
        '<div class="side"><span class="amt">' + money(o.total, true) + '</span><span class="v-note">' + esc(t('payoutShort', { amount: money(o.payout, true) })) + '</span></div>' +
      '</div>' +
      (act ? '<div class="v-order-act">' + act + '</div>' : '') +
      (isAdmin() && w.SLVAdmin ? w.SLVAdmin.orderTools(o) : '') +
      '<details class="v-order-more"><summary>' + esc(t('orderDetails')) + '</summary><div class="in">' +
        '<div><dl class="v-kv" style="margin-top:0;">' +
          kv(t('buyer'), o.buyer ? esc(o.buyer.name) + ' · <a href="mailto:' + esc(o.buyer.email) + '">' + esc(o.buyer.email) + '</a>' : '') +
          kv(t('seller'), o.seller ? esc(o.seller.name) + ' · <a href="mailto:' + esc(o.seller.email) + '">' + esc(o.seller.email) + '</a>' : '') +
          kv(t('lineItem'), money(o.itemPrice, true)) + kv(t('lineAuth'), money(o.authFee, true)) + kv(t('lineShip'), money(o.shipFee, true)) +
          kv(t('commission'), money(o.commission, true)) + kv(t('payMode'), esc(o.payMode || '—') + (o.stripePaid ? ' · Stripe ✓' : '')) +
          kv(t('payoutStatusL'), o.payoutStatus ? esc(t('ps_' + o.payoutStatus)) + (o.payoutRef ? ' · <code>' + esc(o.payoutRef) + '</code>' : '') : '') +
          kv(t('refundL'), o.refundRef ? '<code>' + esc(o.refundRef) + '</code>' : '') +
          kv(t('trackingIn'), o.trackingIn ? esc(o.trackingIn) : '') + kv(t('trackingOut'), o.trackingOut ? esc(o.trackingOut) : '') +
        '</dl></div>' +
        '<div>' + (addr ? '<p class="v-label">' + esc(t('deliveryTo')) + '</p><p class="v-addr">' + esc(addr) + '</p>' : '') +
          '<p class="v-label" style="margin-top:0.8rem;">' + esc(t('history')) + '</p><ul class="v-events">' + (o.events || []).map(function (e) {
            return '<li><time>' + esc(S.fmtShort(e.at)) + '</time><span>' + esc(t('ev_' + e.kind)) + (e.note ? ' — ' + esc(e.note) : '') + '</span></li>';
          }).join('') + '</ul></div>' +
      '</div></details></article>';
  }

  var TK_TONE = { open: 'warn', answered: 'gold', closed: '' };
  function ticketHtml(k) {
    var lang = (k.lang || 'en').toUpperCase();
    var transcript = (k.transcript || []).map(function (m) {
      return '<div class="' + (m.role === 'user' ? '' : 'spec') + '"><em>' + esc(m.role === 'user' ? t('thMember') : 'Wesley') + '</em>' + esc(m.text) + '</div>';
    }).join('');
    var thread = (k.messages || []).map(function (m) {
      return '<div class="' + (m.from === 'specialist' ? 'spec' : '') + '"><em>' + esc(t(m.from === 'specialist' ? 'thSpecialist' : 'thMember')) + ' · ' + esc(S.fmtShort(m.at)) + '</em>' + esc(m.body) + '</div>';
    }).join('');
    var closed = k.status === 'closed';
    return '<article class="v-ticket ' + (k.status === 'open' ? 'open' : '') + '" id="tk-' + k.id + '">' +
      '<div class="v-ticket-head"><div><b>#' + k.id + ' · ' + esc(t('topic_' + (k.topic || 'other'))) + '</b>' +
        '<small>' + esc(k.name || '—') + ' · <a href="mailto:' + esc(k.email) + '">' + esc(k.email) + '</a> · ' + esc(lang) + ' · ' + esc(S.ago(k.createdAt)) + '</small>' +
        (k.page ? '<small>' + esc(t('ticketPage')) + ': ' + esc(k.page) + '</small>' : '') + '</div>' +
        '<span class="v-chip ' + (TK_TONE[k.status] || '') + '">' + esc(t('tk_' + k.status)) + '</span></div>' +
      (k.summary ? '<p style="font-size:0.86rem;line-height:1.55;">' + esc(k.summary) + '</p>' : '') +
      (transcript ? '<details class="v-faq"><summary>' + esc(t('ticketTranscript')) + '</summary><div class="v-thread">' + transcript + '</div></details>' : '') +
      (thread ? '<div class="v-thread">' + thread + '</div>' : '') +
      (closed ? '' :
        '<textarea class="v-textarea" id="tans' + k.id + '" rows="3" maxlength="4000" placeholder="' + esc(t('ticketReplyPh')) + '"></textarea>' +
        '<p class="v-note">' + esc(t('ticketReplyNote', { email: k.email, lang: lang })) + '</p>' +
        '<div class="v-btn-row" style="justify-content:flex-start;">' +
          '<button type="button" class="v-btn gold sm" data-ticket="send" data-id="' + k.id + '">' + esc(t('ticketSend')) + '</button>' +
          '<button type="button" class="v-btn ghost sm" data-ticket="sendclose" data-id="' + k.id + '">' + esc(t('ticketSendClose')) + '</button>' +
          '<button type="button" class="v-btn ghost sm" data-ticket="close" data-id="' + k.id + '">' + esc(t('ticketClose')) + '</button></div>') +
    '</article>';
  }
  function keepDrafts() {
    d.querySelectorAll('[id^="tans"], [id^="lnote"], [id^="note"], [id^="lgnote"], [id^="rvrep"]').forEach(function (el) { if (el.value) drafts[el.id] = el.value; else delete drafts[el.id]; });
  }
  function restoreDrafts() {
    Object.keys(drafts).forEach(function (id) { var el = $(id); if (el) el.value = drafts[id]; });
  }

  /* ── photo storage ────────────────────────────────────────────────── */
  var DB_ROOM = 500 * 1024 * 1024;   // a free D1 database holds 500 MB
  function storageHtml(s) {
    if (s.r2 && !s.photos_in_db) return '';
    var used = s.photo_bytes || 0, pct = Math.min(100, Math.round(used / DB_ROOM * 1000) / 10);
    var mb = (used / 1048576).toFixed(used < 10485760 ? 1 : 0) + ' MB';
    return '<div class="v-card-box" style="margin-bottom:1.2rem;"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center;">' +
      '<div><b style="font-weight:600;">' + esc(t('storageT')) + '</b><p class="v-note" style="margin-top:0.2rem;">' +
        esc(s.r2 ? t('storageLeft', { n: S.num(s.photos_in_db) }) : t('storageDb', { used: mb, pct: pct })) + '</p></div>' +
      (s.r2 ? '<button type="button" class="v-btn gold sm" id="labToR2">' + esc(t('storageMove')) + '</button>' : '') + '</div>' +
      (s.r2 ? '' : '<div class="v-meter" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(t('storageT')) + '"><i style="width:' + Math.max(pct, 1) + '%;"></i></div>' +
        '<p class="v-note" style="margin-top:0.6rem;">' + esc(t('storageR2Hint')) + '</p>') +
    '</div>';
  }
  function moveToR2(btn) {
    S.busy(btn, true);
    var step = function () {
      S.market('lab/photos-to-r2', { body: {} }).then(function (res) {
        if (!res.ok) { S.busy(btn, false); S.toast(S.errText(res), 'bad'); return; }
        if (res.data.left > 0 && res.data.moved > 0) { btn.lastChild.textContent = t('storageMoving', { n: S.num(res.data.left) }); step(); return; }
        S.busy(btn, false);
        S.toast(t(res.data.left ? 'e_generic' : 'storageDone'), res.data.left ? 'bad' : 'ok');
        load();
      });
    };
    step();
  }


  /* ── the console's look: sidebar, number cards, Overview, search ──── */
  var RM = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lastTab = null, kpiSeen = false, ovRange = 30;
  var ST_COLOR = { delivered: '#22c55e', shipped: '#c9d4e2', verified: '#f3d77a', in_lab: '#d4af37', to_lab: '#9c7a1e', paid: '#5b8def',
    awaiting_payment: '#6b6b6b', disputed: '#ff2a2a', failed: '#b31b1b', cancelled: '#444', refunded: '#8c8c8c' };
  function initials(n) { return String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0); }).join('').toUpperCase() || '?'; }
  function kpi(o) {
    var el = o.k ? 'button' : 'div', num = typeof o.n === 'number';
    return '<' + el + (o.k ? ' type="button" data-tab="' + o.k + '"' : '') + ' class="lab-kpi' + (o.alert ? ' alert' + (o.bad ? ' bad' : '') : '') + '">' +
      '<span class="ic ' + (o.c || '') + '">' + S.ico(o.i) + '</span>' + (o.tag ? '<span class="tag ' + (o.tc || '') + '">' + esc(o.tag) + '</span>' : '') +
      '<b' + (num ? ' data-n="' + o.n + '"' : '') + '>' + (num ? S.num(o.n) : o.n) + '</b><span>' + esc(o.label) + '</span></' + el + '>';
  }
  function countUp(root) {
    if (RM || !root) return;
    root.querySelectorAll('b[data-n]').forEach(function (b) {
      var n = +b.getAttribute('data-n'); if (!(n > 1)) return;
      var t0 = w.performance.now();
      (function f(now) { var p = Math.min(1, (now - t0) / 700); b.textContent = S.num(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) w.requestAnimationFrame(f); })(t0);
    });
  }
  function sideHtml(c) {
    var me = S.me() || {};
    var nb = function (k, icon, label, n, hot) {
      return '<button type="button" data-tab="' + k + '" class="' + (tab === k ? 'on' : '') + '"' + (tab === k ? ' aria-current="page"' : '') + '>' + S.ico(icon) +
        '<span>' + esc(label) + '</span>' + (n ? '<b class="' + (hot ? 'hot' : '') + '">' + S.num(n) + '</b>' : '') + '</button>';
    };
    return '<p class="lab-side-h">' + esc(t('ovGroupLab')) + '</p>' +
      nb('overview', 'grid', t('tabOverview'), 0) + nb('review', 'eye', t('tabReview'), c.review, true) + nb('legit', 'shield', t('tabLegit'), c.legit, true) +
      nb('orders', 'box', t('tabOrders'), c.orders, true) + nb('support', 'chat', t('tabSupport'), c.support, true) + nb('reviews', 'star', t('tabReviews'), c.reviews) +
      (w.SLVAdmin ? nb('reports', 'flag', t('tabReports'), c.reports, true) : '') +
      (w.SLVAdmin && isAdmin() ? '<p class="lab-side-h">' + esc(t('ovGroupAdmin')) + '</p>' + nb('members', 'user', t('tabMembers'), 0) + nb('listings', 'tag', t('tabListings'), 0) +
        nb('activity', 'clock', t('tabActivity'), 0) + nb('controls', 'settings', t('tabControls'), 0) + nb('news', 'bolt', t('tabNews'), 0) : '') +
      '<div class="lab-who"><span class="lab-av" aria-hidden="true">' + esc(initials(me.name)) + '</span><div><b>' + esc(me.name || me.email || '') + '</b><small>' +
        esc(t(isAdmin() ? 'ovRoleAdmin' : 'ovRoleSpec')) + '</small></div></div>';
  }
  function smooth(p) {
    if (p.length < 3) return 'M' + p.map(function (q) { return q[0] + ',' + q[1]; }).join(' L');
    var dd = 'M' + p[0][0] + ',' + p[0][1];
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      dd += ' C' + (b[0] + (c[0] - a[0]) / 6).toFixed(1) + ',' + Math.min(170, b[1] + (c[1] - a[1]) / 6).toFixed(1) + ' ' +
        (c[0] - (e[0] - b[0]) / 6).toFixed(1) + ',' + Math.min(170, c[1] - (e[1] - b[1]) / 6).toFixed(1) + ' ' + c[0].toFixed(1) + ',' + c[1].toFixed(1);
    }
    return dd;
  }
  function drawChart() {
    var el = $('ovChart'), s = (data && data.stats) || {};
    if (!el) return;
    if (!s.days) { el.innerHTML = '<p class="v-note">' + esc(t('ovNoData')) + '</p>'; return; }
    var pick = function (list, k) { var f = (list || []).filter(function (x) { return x.d === k; })[0]; return f ? f.n : 0; };
    var days = [];
    for (var i = ovRange - 1; i >= 0; i--) { var k = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); days.push({ d: k, o: pick(s.days.orders, k), l: pick(s.days.listings, k) }); }
    var sum = days.reduce(function (a, x) { return a + x.o; }, 0);
    $('ovSum').textContent = S.num(sum); $('ovSub').textContent = t('ovSum', { n: ovRange });
    d.querySelectorAll('#ovSeg button').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-ovr') === ovRange); });
    var W = el.clientWidth && el.clientWidth < 520 ? 360 : 600, H = 200, T = 14, B = 170, n = days.length;
    var max = Math.max(4, Math.max.apply(null, days.map(function (x) { return Math.max(x.o, x.l); })));
    max = Math.ceil(max / 2) * 2;
    var px = function (j) { return n < 2 ? W / 2 : j * W / (n - 1); }, py = function (v) { return B - v / max * (B - T); };
    var po = days.map(function (x, j) { return [px(j), py(x.o)]; }), pl = days.map(function (x, j) { return [px(j), py(x.l)]; });
    var lo = smooth(po), ll = smooth(pl), lab = function (j) { var p = days[j].d.split('-'); return p[2] + '.' + p[1] + '.'; };
    var grid = [0, 0.5, 1].map(function (f) { var y = py(max * f); return '<line x1="0" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="rgba(255,255,255,.07)" stroke-dasharray="3 5"/><text x="4" y="' + (y - 5) + '">' + Math.round(max * f) + '</text>'; }).join('');
    var xl = [0, Math.floor((n - 1) / 2), n - 1].map(function (j, q) { return '<text x="' + px(j) + '" y="' + (H - 4) + '" text-anchor="' + ['start', 'middle', 'end'][q] + '">' + lab(j) + '</text>'; }).join('');
    var anim = function (dur) { return RM ? '' : ' style="stroke-dasharray:1;animation:lab-draw ' + dur + 's cubic-bezier(.2,.75,.2,1) both"'; };
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t('ovChartT')) + '"><defs>' +
      '<linearGradient id="ovGa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2020" stop-opacity=".35"/><stop offset="1" stop-color="#ff2020" stop-opacity="0"/></linearGradient></defs>' +
      grid + xl + '<path d="' + lo + ' L' + W + ',' + B + ' L0,' + B + ' Z" fill="url(#ovGa)"' + (RM ? '' : ' style="animation:lab-fade .9s ease both"') + '/>' +
      '<path d="' + ll + '" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5" opacity=".9"/>' +
      '<path d="' + lo + '" fill="none" stroke="#ff2a2a" stroke-width="2.6" stroke-linecap="round" pathLength="1"' + anim(1.2) + '/>' +
      '<line id="ovG" y1="' + T + '" y2="' + B + '" stroke="rgba(255,255,255,.3)" stroke-dasharray="2 3" opacity="0"/>' +
      '<circle id="ovD" r="5" fill="#0a0a0a" stroke="#ff2a2a" stroke-width="2.5" opacity="0"/></svg><div class="lab-tip" id="ovT"></div>';
    var svg = el.querySelector('svg'), tip = $('ovT'), g = $('ovG'), dot = $('ovD');
    var move = function (cx) {
      var r = svg.getBoundingClientRect(), j = Math.max(0, Math.min(n - 1, Math.round((cx - r.left) / r.width * (n - 1))));
      g.setAttribute('x1', po[j][0]); g.setAttribute('x2', po[j][0]); g.setAttribute('opacity', 1);
      dot.setAttribute('cx', po[j][0]); dot.setAttribute('cy', po[j][1]); dot.setAttribute('opacity', 1);
      tip.style.left = (po[j][0] / W * r.width) + 'px'; tip.style.top = (po[j][1] / H * r.height) + 'px'; tip.style.opacity = 1;
      tip.textContent = t('ovTip', { date: lab(j), o: days[j].o, l: days[j].l });
    };
    svg.addEventListener('mousemove', function (e) { move(e.clientX); });
    svg.addEventListener('touchstart', function (e) { move(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener('mouseleave', function () { tip.style.opacity = 0; g.setAttribute('opacity', 0); dot.setAttribute('opacity', 0); });
  }
  function donutHtml(list) {
    list = (list || []).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; });
    var tot = list.reduce(function (a, x) { return a + x.n; }, 0);
    if (!tot) return '<p class="v-note">' + esc(t('ovStatesNone')) + '</p>';
    var R = 52, C = 2 * Math.PI * R, off = 0, gap = list.length > 1 ? 3 : 0;
    var arcs = list.map(function (x) {
      var len = x.n / tot * C, col = ST_COLOR[x.status] || '#777';
      var s = '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="' + col + '" stroke-width="15" stroke-linecap="round" stroke-dasharray="' + Math.max(0.1, len - gap).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 70 70)"/>';
      off += len; return s;
    }).join('');
    return '<div class="lab-donut"><svg viewBox="0 0 140 140" role="img" aria-label="' + esc(t('ovStatesT')) + '"><circle cx="70" cy="70" r="' + R + '" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="15"/>' + arcs +
      '<text x="70" y="70" text-anchor="middle" font-size="30" fill="#fff" font-family="Bebas Neue, Arial Black, sans-serif">' + S.num(tot) + '</text>' +
      '<text x="70" y="88" text-anchor="middle" font-size="10" fill="#8c8c8c" font-family="Inter, sans-serif" letter-spacing="1.5">' + esc(t('ovOrdersShort')) + '</text></svg>' +
      '<div class="lab-lg">' + list.map(function (x) {
        return '<div><i style="background:' + (ST_COLOR[x.status] || '#777') + '"></i><span>' + esc(t('os_' + x.status)) + '</span><b>' + S.num(x.n) + ' <small style="color:#8c8c8c;font-weight:400;">' + Math.round(x.n / tot * 100) + '%</small></b></div>';
      }).join('') + '</div></div>';
  }
  function overviewHtml(s, c) {
    var me = S.me() || {}, first = String(me.name || '').split(' ')[0], h = new Date().getHours();
    var hi = first ? t(h >= 5 && h < 12 ? 'ovMorning' : h >= 12 && h < 18 ? 'ovAfternoon' : 'ovEvening', { name: first }) : t('labTitle');
    var row = function (k, icon, label, n) { return '<button type="button" data-tab="' + k + '">' + S.ico(icon) + '<span>' + esc(label) + '</span>' + (n ? '<b class="hot">' + S.num(n) + '</b>' : '<em>0</em>') + '</button>'; };
    var any = c.review + c.legit + c.orders + c.support + c.reviews + (w.SLVAdmin ? c.reports : 0);
    return '<h2 class="lab-hi">' + esc(hi) + '</h2><p>' + esc(any ? t('ovWaiting', { n: S.num(any) }) : t('ovAllDone')) + '</p>' +
      '<div class="lab-ov">' +
        '<section class="lab-card"><div class="lab-card-h"><div><h3>' + esc(t('ovChartT')) + '</h3><div class="lab-big"><b id="ovSum">0</b><span id="ovSub"></span></div>' +
          '<div class="lab-legend"><span><i style="background:#ff2a2a"></i>' + esc(t('ovOrders')) + '</span><span><i style="background:#d4af37"></i>' + esc(t('ovListings')) + '</span></div></div><span class="sp"></span>' +
          '<div class="lab-seg" id="ovSeg">' + [7, 14, 30].map(function (k) { return '<button type="button" data-ovr="' + k + '">' + esc(t('ovDays', { n: k })) + '</button>'; }).join('') + '</div></div>' +
          '<div class="lab-chart" id="ovChart"></div></section>' +
        '<section class="lab-card"><h3 style="margin-bottom:1rem;">' + esc(t('ovStatesT')) + '</h3>' + donutHtml(s.orderStates) + '</section>' +
        '<section class="lab-card"><h3>' + esc(t('ovWorkT')) + '</h3><div class="lab-work">' +
          row('review', 'eye', t('tabReview'), c.review) + row('legit', 'shield', t('tabLegit'), c.legit) + row('orders', 'box', t('tabOrders'), c.orders) +
          row('support', 'chat', t('tabSupport'), c.support) + row('reviews', 'star', t('tabReviews'), c.reviews) + (w.SLVAdmin ? row('reports', 'flag', t('tabReports'), c.reports) : '') +
        '</div></section>' +
        '<section class="lab-card"><h3 style="margin-bottom:.6rem;">' + esc(t('lcTitle')) + '</h3>' + labStateHtml(s) + '</section>' +
      '</div>';
  }
  function goTab(k) {
    keepDrafts(); tab = k; shown = null;
    try { w.history.replaceState(null, '', w.location.pathname + '#' + k); } catch (e) {}
    render();
    var b = $('labBody'); if (b && b.getBoundingClientRect().top < 0) w.scrollTo({ top: b.getBoundingClientRect().top + w.scrollY - 100, behavior: RM ? 'auto' : 'smooth' });
  }
  function palItems() {
    var it = [], pg = function (k, icon, label) { it.push({ k: k, i: icon, l: label, kind: t('ovPage') }); };
    pg('overview', 'grid', t('tabOverview')); pg('review', 'eye', t('tabReview')); pg('legit', 'shield', t('tabLegit')); pg('orders', 'box', t('tabOrders'));
    pg('support', 'chat', t('tabSupport')); pg('reviews', 'star', t('tabReviews'));
    if (w.SLVAdmin && data) pg('reports', 'flag', t('tabReports'));
    if (w.SLVAdmin && data && isAdmin()) { pg('members', 'user', t('tabMembers')); pg('listings', 'tag', t('tabListings')); pg('activity', 'clock', t('tabActivity')); pg('controls', 'settings', t('tabControls')); pg('news', 'bolt', t('tabNews')); }
    it.push({ a: 'refresh', i: 'refresh', l: t('refresh'), kind: t('ovAction') });
    it.push({ h: '/vault.html', i: 'vault', l: t('ovOpenVault'), kind: t('ovAction') });
    it.push({ h: '/account.html', i: 'settings', l: t('ovAccount'), kind: t('ovAction') });
    return it;
  }
  function searchText() { var q = $('labQ'); if (q) { q.placeholder = t('ovSearch'); q.setAttribute('aria-label', t('ovSearch')); } }
  function initSearch() {
    var q = $('labQ'), pal = $('labPal'), kb = $('labKbd'); if (!q) return;
    var cur = 0, list = [];
    searchText();
    if (kb) kb.textContent = /Mac|iPhone|iPad/.test(w.navigator.platform || w.navigator.userAgent) ? '⌘ K' : 'Ctrl K';
    var close = function () { pal.hidden = true; cur = 0; };
    var pick = function (x) {
      if (!x) return; q.value = ''; close(); q.blur();
      if (x.k) { if (data) goTab(x.k); } else if (x.a === 'refresh') load(); else if (x.h) w.location.href = x.h;
    };
    var draw = function () {
      var s = q.value.trim().toLowerCase();
      list = palItems().filter(function (x) { return !s || x.l.toLowerCase().indexOf(s) !== -1; });
      if (cur >= list.length) cur = 0;
      pal.innerHTML = list.length ? list.map(function (x, i) {
        return '<a role="option" data-i="' + i + '" class="' + (i === cur ? 'on' : '') + '" aria-selected="' + (i === cur) + '">' + S.ico(x.i) + '<span>' + esc(x.l) + '</span><small>' + esc(x.kind) + '</small></a>';
      }).join('') : '<div class="none">' + esc(t('ovNone', { q: q.value })) + '</div>';
      pal.hidden = false;
    };
    q.addEventListener('focus', draw);
    q.addEventListener('input', function () { cur = 0; draw(); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (list.length) { cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length; draw(); } }
      else if (e.key === 'Enter') { e.preventDefault(); pick(list[cur]); }
      else if (e.key === 'Escape') { q.value = ''; close(); q.blur(); }
    });
    pal.addEventListener('mousedown', function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); pick(list[+a.getAttribute('data-i')]); });
    q.addEventListener('blur', function () { setTimeout(close, 120); });
    d.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K') && q.offsetParent) { e.preventDefault(); q.focus(); q.select(); }
    });
  }

  function isAdmin() { return !!(data && data.stats && data.stats.admin); }
  function adminView() { return ADMIN_TABS.indexOf(tab) !== -1 || (tab === 'orders' && ordersMode === 'all'); }
  function render(quiet) {
    searchText();
    var s = data.stats || {};
    // only specialists who are admins see the admin tabs (reports: every specialist)
    if (ADMIN_TABS.indexOf(tab) !== -1 && tab !== 'reports' && !isAdmin()) tab = 'review';
    if (!w.SLVAdmin && adminView()) tab = 'review';
    var tickets = data.tickets || [];
    var needs = data.orders.filter(function (o) { return ['awaiting_payment', 'to_lab', 'in_lab', 'verified', 'disputed', 'delivered'].indexOf(o.status) !== -1; }).length;
    var openTickets = tickets.filter(function (k) { return k.status === 'open'; }).length;
    var legits = data.legit || [], legitOpen = legits.filter(function (g) { return g.status !== 'done'; }).length;
    var tb = function (k, label, n) {
      return '<button type="button" role="tab" data-tab="' + k + '" class="' + (tab === k ? 'on' : '') + '" aria-selected="' + (tab === k ? 'true' : 'false') + '">' + esc(label) + (n ? '<span class="n">' + n + '</span>' : '') + '</button>';
    };
    var mf = s.mail_failures && s.mail_failure_last;
    var cnt = { review: data.review.length, legit: legitOpen, orders: needs, support: openTickets, reviews: rv ? rv.pending.length + rv.stats.newIdeas : 0, reports: s.reports || 0 };
    var calm = !!quiet && lastTab === tab;   // the minute refresh: new numbers, no replayed animations
    if (!$('labHead')) {
      $('labBody').innerHTML = '<div class="lab-shell"><aside class="lab-side" id="labSide" aria-label="' + esc(t('labTitle')) + '"></aside><div class="lab-pane"><div id="labHead"></div><div id="labMain"></div></div></div>';
      kpiSeen = false;
    }
    $('labSide').innerHTML = sideHtml(cnt);
    $('labHead').innerHTML =
      // emails that did not go out this week: hard to miss until it is fixed
      (mf ? '<div class="v-state bad" role="alert" style="margin-bottom:1.2rem;">' + S.ico('alert') + '<div><b>' + esc(t('mailFailT')) + '</b> ' +
        esc(t('mailFailP', { n: S.num(s.mail_failures), when: S.fmtShort(s.mail_failure_last.created_at), reason: s.mail_failure_last.reason })) +
        '<br><small>' + esc(t('mailFailHint')) + '</small></div></div>' : '') +
      '<div class="lab-kpis' + (kpiSeen ? ' still' : '') + '">' +
        kpi({ k: 'review', i: 'eye', c: 'red', n: s.review || 0, label: t('statReview'), alert: s.review, tag: s.review ? t('kpiAct') : '', tc: 'act' }) +
        kpi({ i: 'tag', c: 'gold', n: s.live || 0, label: t('statLive') }) +
        kpi({ k: 'orders', i: 'box', c: 'silver', n: s.open_orders || 0, label: t('statOpen'), alert: needs, tag: needs ? t('kpiAct') : '', tc: 'act' }) +
        kpi({ k: 'orders', i: 'alert', c: s.disputes ? 'red' : '', n: s.disputes || 0, label: t('statDisputes'), alert: s.disputes, bad: true, tag: s.disputes ? t('kpiCheck') : '', tc: 'bad' }) +
        kpi({ i: 'euro', c: 'gold', n: money(s.revenue || 0), label: t('statRevenue') }) +
        kpi({ k: 'support', i: 'chat', n: openTickets, label: t('statTickets'), alert: openTickets, tag: openTickets ? t('kpiAct') : '', tc: 'act' }) +
      '</div>' +
      storageHtml(s) +
      '<div class="v-tabs" role="tablist">' + tb('overview', t('tabOverview'), 0) + tb('review', t('tabReview'), data.review.length) + tb('legit', t('tabLegit'), legitOpen) + tb('orders', t('tabOrders'), needs) + tb('support', t('tabSupport'), openTickets) +
        tb('reviews', t('tabReviews'), rv ? rv.pending.length + rv.stats.newIdeas : 0) +
        (w.SLVAdmin ? tb('reports', t('tabReports'), s.reports || 0) : '') +
        (w.SLVAdmin && isAdmin() ? '<span class="v-tabs-sep" aria-hidden="true"></span>' + tb('members', t('tabMembers'), 0) + tb('listings', t('tabListings'), 0) +
          tb('activity', t('tabActivity'), 0) + tb('controls', t('tabControls'), 0) + tb('news', t('tabNews'), 0) : '') + '</div>';
    // an admin view draws itself (SLVAdmin); the minute refresh only updates the numbers above
    if (adminView()) {
      var view = tab + (tab === 'members' ? '/' + (fromHash().id || '') : '');
      if (quiet && shown === view && $('admPane')) return;
      shown = view;
      $('labMain').innerHTML = (tab === 'orders' ? ordersSwitch() : '') + '<div id="admPane" class="adm"></div>';
      if (tab === 'members') w.SLVAdmin.member(fromHash().id);
      w.SLVAdmin.show(tab === 'orders' ? 'orders' : tab, $('admPane'), { renderOrder: orderHtml });
      afterRender(calm);
      return;
    }
    shown = null;
    if (tab === 'overview') {
      $('labMain').innerHTML = overviewHtml(s, cnt);
      afterRender(calm);
      drawChart();
      return;
    }
    $('labMain').innerHTML =
      (tab === 'review' ? labStateHtml(s) : '') +
      (tab === 'orders' ? ordersSwitch() : '') +
      '<div class="v-rows">' + (tab === 'review'
        ? (data.review.length ? data.review.map(reviewHtml).join('') : '<div class="v-empty">' + S.ico('check') + '<h3>' + esc(t('queueEmptyT')) + '</h3><p>' + esc(t('queueEmpty')) + '</p></div>')
        : tab === 'reviews'
        ? reviewsHtml()
        : tab === 'legit'
        ? (legits.length ? legits.map(legitHtml).join('') : '<div class="v-empty">' + S.ico('shield') + '<h3>' + esc(t('lgLabEmptyT')) + '</h3><p>' + esc(t('lgLabEmpty')) + '</p></div>')
        : tab === 'orders'
        ? (data.orders.length ? data.orders.map(orderHtml).join('') : '<div class="v-empty">' + S.ico('box') + '<h3>' + esc(t('ordersEmptyT')) + '</h3><p>' + esc(t('ordersEmpty')) + '</p></div>')
        : (tickets.length ? tickets.map(ticketHtml).join('') : '<div class="v-empty">' + S.ico('chat') + '<h3>' + esc(t('ticketsEmptyT')) + '</h3><p>' + esc(t('ticketsEmpty')) + '</p></div>')) +
      '</div>';
    if (w.SLVAdmin) w.SLVAdmin.seeOrders(data.orders);
    restoreDrafts();
    autoCheck();
    var r2 = $('labToR2');
    if (r2) r2.onclick = function () { moveToR2(r2); };
    afterRender(calm);
  }
  function afterRender(calm) {
    var m = $('labMain');
    m.classList.remove('lab-in');
    if (!calm && !RM) { void m.offsetWidth; m.classList.add('lab-in'); }
    if (!kpiSeen) { countUp($('labHead')); kpiSeen = true; }
    lastTab = tab;
    var r2 = $('labToR2');
    if (r2) r2.onclick = function () { moveToR2(r2); };
  }

  function ordersSwitch() {
    if (!isAdmin() || !w.SLVAdmin) return '';
    var b = function (k, label) { return '<button type="button" class="' + (ordersMode === k ? 'on' : '') + '" data-omode="' + k + '" aria-pressed="' + (ordersMode === k) + '">' + esc(t(label)) + '</button>'; };
    return '<div class="adm-seg">' + b('queue', 'adOrdersQueue') + b('all', 'adOrdersAll') + '</div>';
  }
  function labStateHtml(s) {
    var st = s.labCheck || {};
    var line = '<p class="v-note v-lc-state">' + S.ico('sparkle') + esc(t('lcTitle')) + ': ' + esc(t(st.on ? 'lcStateOn' : 'lcStateOff')) +
      (st.on ? ' · ' + esc(st.auto ? t('lcAutoOn', { n: st.min }) : t('lcAutoOff')) : '') + '</p>';
    var auto = s.autoApproved || [];
    if (!auto.length) return line;
    return line + '<details class="v-faq" style="margin:0 0 1rem;"><summary>' + esc(t('lcAutoList', { n: auto.length })) + '</summary><div><ul class="v-events">' +
      auto.map(function (x) { return '<li><time>' + esc(S.fmtShort(x.at)) + '</time><span><a href="/vault-item.html?id=' + x.id + '">' + esc(x.title) + '</a> · EU ' + esc(x.size) + (x.confidence != null ? ' · ' + esc(t('lcConf', { n: x.confidence })) : '') + '</span></li>'; }).join('') +
      '</ul></div></details>';
  }

  /* ── actions ──────────────────────────────────────────────────────── */
  function retryPayout(btn, body) {
    S.busy(btn, true);
    S.market('lab', { body: body }).then(function (res) {
      S.busy(btn, false);
      if (!res.ok) { S.toast(S.errText(res), 'bad'); return; }
      var r = res.data.payout;
      S.toast(t(r === 'sent' ? 'payoutRetrySent' : r === 'waiting' ? 'payoutRetryWaiting' : r === 'manual' ? 'payoutRetryManual' : 'payoutRetryFailed'), r === 'sent' ? 'ok' : 'bad');
      load();
    });
  }
  function answer(btn, how, id) {
    var box = $('tans' + id), text = box ? box.value.trim() : '';
    if (how !== 'close' && !text) { box.classList.add('err'); box.focus(); S.toast(t('e_note_needed'), 'bad'); return; }
    S.busy(btn, true);
    S.market('support/answer', { body: { ticketId: id, message: how === 'close' ? '' : text, close: how !== 'send' } }).then(function (res) {
      S.busy(btn, false);
      if (!res.ok) { S.toast(S.errText(res), 'bad'); return; }
      delete drafts['tans' + id];
      if (box) box.value = '';
      S.toast(t(how === 'close' ? 'ticketClosedToast' : 'ticketSentToast'), 'ok');
      load();
    });
  }
  function post(btn, route, body, okKey) {
    S.busy(btn, true);
    S.market(route, { body: body }).then(function (res) {
      S.busy(btn, false);
      if (!res.ok) { S.toast(S.errText(res), 'bad'); return; }
      S.toast(t(okKey), 'ok');
      if (shown && w.SLVAdmin) w.SLVAdmin.reload();   // an order moved on in "All orders"
      load();
    });
  }
  d.addEventListener('click', function (e) {
    if (!$('labBody').contains(e.target)) return;
    var el = e.target.closest('button');
    if (!el) return;
    var ovr = el.getAttribute('data-ovr');
    if (ovr) { ovRange = +ovr; drawChart(); return; }
    var tb = el.getAttribute('data-tab');
    if (tb) {
      goTab(tb);
      return;
    }
    var om = el.getAttribute('data-omode');
    if (om) { keepDrafts(); ordersMode = om; shown = null; render(); return; }
    var vw = el.getAttribute('data-view');
    if (vw) { openViewer(vw); return; }
    var id = +el.getAttribute('data-id');
    var tk = el.getAttribute('data-ticket');
    if (tk) { answer(el, tk, id); return; }
    var lc = el.getAttribute('data-lc');
    if (lc && el.getAttribute('data-legit')) {
      if (lc === 'again') { runLegit(id, true); return; }
      S.confirm(t('lcAskT'), t('lgAskQ'), t('lcAsk'), false).then(function (y) { if (y) post(el, 'legit/ask', { id: id }, 'lcAskedToast'); });
      return;
    }
    if (lc === 'again') { runCheck(id, true); return; }
    if (lc === 'ask') {
      S.confirm(t('lcAskT'), t('lcAskQ'), t('lcAsk'), false).then(function (y) { if (y) post(el, 'check/ask', { id: id }, 'lcAskedToast'); });
      return;
    }
    if (el.getAttribute('data-rvm')) { moderateRv(el, id, el.getAttribute('data-rvm')); return; }
    if (el.getAttribute('data-idea')) {
      S.market('reviews/idea-status', { body: { id: +el.getAttribute('data-idea'), status: 'done' } }).then(function (res) { if (res.ok) load(); else S.toast(S.errText(res), 'bad'); });
      return;
    }
    if (el.getAttribute('data-lgpaid')) { post(el, 'legit/paid', { id: +el.getAttribute('data-lgpaid') }, 'lgPaidMarked'); return; }
    if (el.getAttribute('data-lgrevoke')) {
      var rk = el.getAttribute('data-lgrevoke') === '1';
      var doRev = function () { post(el, 'legit/cert', { id: id, revoke: rk }, rk ? 'lgRevokedToast' : 'lgRestoredToast'); };
      if (rk) S.confirm(t('lgRevokeT'), t('lgRevokeQ'), t('lgRevoke'), true).then(function (y) { if (y) doRev(); }); else doRev();
      return;
    }
    var lgd = el.getAttribute('data-lgd');
    if (lgd) {
      var ln = $('lgnote' + id), lnote = (ln.value || '').trim();
      if (lgd !== 'authentic' && !lnote) { ln.classList.add('err'); ln.focus(); S.toast(t('e_note_needed'), 'bad'); return; }
      var lgx = (data.legit || []).filter(function (x) { return x.id === id; })[0] || {};
      var q = lgd === 'authentic' ? (lgx.mode === 'sell' ? 'lgDecAuthQSell' : 'lgDecAuthQ') : lgd === 'not_authentic' ? 'lgDecNotQ' : 'lgDecUnsureQ';
      S.confirm(t('lv_' + lgd), t(q), t('confirm'), lgd !== 'authentic').then(function (y) {
        if (!y) return;
        S.busy(el, true);
        S.market('legit/decide', { body: { id: id, verdict: lgd, note: lnote } }).then(function (res) {
          S.busy(el, false);
          if (!res.ok) { S.toast(S.errText(res), 'bad'); return; }
          delete drafts['lgnote' + id];
          S.toast(t(res.data.refund === 'manual' ? 'lgRefundManualToast' : 'lgDecidedToast'), 'ok');
          load();
        });
      });
      return;
    }
    var rv = el.getAttribute('data-review');
    if (rv) {
      var note = ($('note' + id).value || '').trim();
      if (rv === 'reject' && !note) { $('note' + id).classList.add('err'); $('note' + id).focus(); S.toast(t('e_note_needed'), 'bad'); return; }
      post(el, 'review', { id: id, decision: rv, note: note }, rv === 'approve' ? 'approvedToast' : 'rejectedToast');
      return;
    }
    var lab = el.getAttribute('data-lab');
    if (!lab) return;
    var body = { orderId: id, action: lab };
    var ln = $('lnote' + id);
    if (ln) body.note = ln.value.trim();
    if ((lab === 'fail' || lab === 'refund') && !body.note) { ln.classList.add('err'); ln.focus(); S.toast(t('e_note_needed'), 'bad'); return; }
    if (lab === 'shipped') {
      var trk = $('ltrk' + id);
      body.tracking = trk.value.trim();
      if (!body.tracking) { trk.classList.add('err'); trk.focus(); S.toast(t('e_tracking'), 'bad'); return; }
    }
    var ask = { fail: ['failAuthT', 'failAuthQ'], refund: ['refundT', 'refundQ'], release: ['releaseT', 'releaseQ'], paid: ['markPaidT', 'markPaidQ'] }[lab];
    if (lab === 'payout') { retryPayout(el, body); return; }
    var go = function () { post(el, 'lab', body, 'labDone'); };
    if (ask) S.confirm(t(ask[0]), t(ask[1]), t('confirm'), lab === 'fail' || lab === 'refund').then(function (y) { if (y) go(); });
    else go();
  });
  $('labRefresh').addEventListener('click', function () { load(); });
  initSearch();
  w.addEventListener('hashchange', function () {
    var h = fromHash();
    if (h.tab && data) { keepDrafts(); tab = h.tab; shown = null; render(); }
  });
  // what the admin views (vault-admin.js) ask of the console
  w.SLVLab = {
    reload: function () { return load(); },
    setTab: function (name) { if (!data) return; keepDrafts(); tab = name; shown = null; render(); },
    ordersAll: function () { ordersMode = 'all'; shown = null; if (data) render(); }
  };
  d.addEventListener('visibilitychange', function () { if (!d.hidden && data) load(); });

  S.boot({
    key: 'lab',
    title: 'pageLab',
    init: function (me) { if (!me) gate('lock', 'gateT', 'gateLab', true); else load(); },
    onLang: function () { searchText(); if (data) render(); },
    onAuth: function () { load(); }
  });
})(window, document);
