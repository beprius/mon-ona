/* Recompenses de la v2.13: cel d'estrelles (constel·lacions), ous que es desclouen, calendari setmanal del repte del dia,
 * premis pactats amb els pares, reptes de la setmana i cartes (3r–6è) i una celebració més viva als resultats.
 * La lògica (què es guanya i quan) és a js/core/rewards.js; aquí només hi ha les pantalles i els trossos d'HTML. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;
  const R = () => OM.rewards;
  const RD = () => OM.content.rewards;

  /* ---------- Ous ---------- */
  /** Ou amb taques del color de la criatura i esquerdes segons el que falta per desclogui (n de HATCH). */
  function eggSvg(color, n) {
    const H = R().HATCH, k = n / H;
    const crack = k >= 0.6 ? '<path d="M14,40 L22,34 L27,42 L34,33 L40,41 L46,35" stroke="#7a5a2a" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M27,42 L25,50 M40,41 L43,48" stroke="#7a5a2a" stroke-width="2" fill="none"/>'
      : k >= 0.3 ? '<path d="M22,30 L27,36 L32,29 L37,35" stroke="#7a5a2a" stroke-width="2.2" fill="none" stroke-linejoin="round"/>' : '';
    return '<svg class="egg-svg' + (k >= 0.8 ? ' shaky' : '') + '" viewBox="0 0 60 76" aria-hidden="true"><ellipse cx="30" cy="72" rx="18" ry="3.5" fill="rgba(0,0,0,.14)"/>' +
      '<path d="M30,3 C46,3 56,28 56,46 C56,62 45,72 30,72 C15,72 4,62 4,46 C4,28 14,3 30,3 Z" fill="#fffaf0" stroke="#d9c7a0" stroke-width="2.5"/>' +
      '<circle cx="20" cy="24" r="5" fill="' + color + '"/><circle cx="38" cy="18" r="3.5" fill="' + color + '"/><circle cx="42" cy="52" r="6" fill="' + color + '"/><circle cx="16" cy="54" r="4" fill="' + color + '"/><circle cx="30" cy="38" r="3" fill="' + color + '"/>' +
      '<ellipse cx="20" cy="18" rx="5" ry="8" fill="#fff" opacity=".6"/>' + crack + '</svg>';
  }
  function eggNow() {
    const e = OM.store.state.egg, c = R().creature(e.cur);
    return { color: c ? c.egg : '#ffe066', n: e.n || 0 };
  }

  /* ---------- Calendari del repte del dia ---------- */
  const DAYS = { ca: ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'], en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] };
  function weekStrip() {
    const s = OM.store.state, wk = R().weekKey(), days = R().weekDays(wk), today = U.dayKey();
    const n = days.filter((d) => s.dailyLog[d]).length, full = !!s.weeks[wk];
    return '<div class="wk-strip' + (full ? ' full' : '') + '">' + days.map((d, i) => '<span class="wk-day' + (s.dailyLog[d] ? ' on' : '') + (d === today ? ' today' : '') + '"><small>' + (OM.isEn() ? DAYS.en : DAYS.ca)[i] + '</small><b>' + (s.dailyLog[d] ? '🎁' : '') + '</b></span>').join('') +
      '<span class="wk-txt">' + (full ? '⭐ ' + U.esc(OM.Lt('Setmana completa!', 'Full week!')) : Math.min(n, R().WEEK_GOAL) + '/' + R().WEEK_GOAL + ' ' + U.esc(OM.Lt('dies', 'days')) + ' → 🪙 30 + 🎁') + '</span></div>';
  }
  /** Punts de la setmana per al botó del repte del dia de l'inici. */
  function weekDots() {
    const s = OM.store.state, today = U.dayKey();
    return '<i class="wk-dots">' + R().weekDays().map((d) => '<i class="' + (s.dailyLog[d] ? 'on' : '') + (d === today ? ' today' : '') + '"></i>').join('') + '</i>';
  }

  /* ---------- Premis pactats amb els pares ---------- */
  const activeGoals = () => (OM.store.state.goals || []).filter((g) => !g.given);
  function goalCard(g, cls) {
    const have = R().goalHave(g), pct = Math.round((have / g.stars) * 100);
    return '<button class="goal-card nav-item ' + (g.reached ? 'reached ' : '') + (cls || '') + '" data-goal="' + U.esc(g.id) + '"><span class="gc-ic">' + U.esc(g.emoji || '🎁') + '</span><span class="gc-tx"><b>' + U.esc(g.text) + '</b>' +
      (g.reached ? '<small>🎉 ' + U.esc(OM.Lt('Ho has aconseguit! Demana-ho a la família.', 'You did it! Ask your family for it.')) + '</small>'
        : '<span class="gc-bar"><i style="width:' + pct + '%"></i></span><small>⭐ ' + have + '/' + g.stars + '</small>') + '</span></button>';
  }
  function goalSay(g) {
    const have = R().goalHave(g);
    return g.reached ? [OM.L('Ho has aconseguit! Ja pots demanar a la família el premi:', 'You did it! Now you can ask your family for your reward:'), { text: g.text, lang: 'ca' }]
      : [OM.L('Et falten ' + (g.stars - have) + ' estrelles per al premi:', 'You need ' + (g.stars - have) + ' more stars for your reward:'), { text: g.text, lang: 'ca' }];
  }
  function bindGoals(root) {
    U.$$('[data-goal]', root).forEach((b) => { b.onclick = () => { const g = (OM.store.state.goals || []).find((x) => x.id === b.dataset.goal); if (g) OM.speech.say(goalSay(g)); }; });
  }

  /* ---------- Inici: premi pactat i reptes de la setmana ---------- */
  function homePills() {
    const g = activeGoals()[0];
    const big = R().isBig();
    const ws = big ? R().weeklyStatus() : [];
    const nd = ws.filter((w) => w.done).length;
    if (!g && !big) return '';
    return '<div class="home-pills">' + (g ? goalCard(g, 'pill') : '') +
      (big ? '<button class="week-pill nav-item" id="week-pill">🗓️ ' + U.esc(OM.Lt('Reptes de la setmana', 'Weekly challenges')) + ' <b>' + nd + '/3</b></button>' : '') + '</div>';
  }
  function bindHome(root) {
    bindGoals(root);
    const w = U.$('#week-pill', root);
    if (w) w.onclick = () => OM.ui.go('trophies', { tab: 'week' });
  }

  /* ---------- Trofeus: pestanya de la setmana ---------- */
  function weekPanel() {
    const big = R().isBig(), goals = OM.store.state.goals || [];
    let h = '<div class="week-panel"><h3>🎁 ' + U.esc(OM.Lt('El repte del dia aquesta setmana', 'The daily challenge this week')) + '</h3>' + weekStrip() +
      '<p class="alb-help">' + U.esc(OM.Lt('Si fas el repte del dia 5 dies de la setmana, guanyes 30 monedes i un cofre.', 'Do the daily challenge on 5 days of the week to win 30 coins and a chest.')) + '</p>';
    if (big) {
      h += '<h3>🗓️ ' + U.esc(OM.Lt('Reptes de la setmana', 'Weekly challenges')) + '</h3><div class="weekly">' + R().weeklyStatus().map((w) =>
        '<div class="wk-ch ' + (w.done ? 'done' : '') + '"><span class="wc-ic">' + (w.done ? '✅' : w.ch.icon) + '</span><span class="wc-tx"><b>' + U.esc(OM.Lt(w.ch.ca, w.ch.en)) + '</b><span class="gc-bar"><i style="width:' + Math.round((w.have / w.ch.n) * 100) + '%"></i></span></span><span class="wc-n">' + w.have + '/' + w.ch.n + '</span></div>').join('') +
        '</div><p class="alb-help">' + U.esc(OM.Lt('Cada repte superat dona un cofre. Els reptes canvien cada dilluns.', 'Each challenge you complete gives you a chest. New challenges every Monday.')) + '</p>';
    }
    if (goals.some((g) => !g.given)) h += '<h3>🎯 ' + U.esc(OM.Lt('Premis pactats amb la família', 'Rewards agreed with your family')) + '</h3><div class="goals">' + goals.filter((g) => !g.given).map((g) => goalCard(g)).join('') + '</div>';
    return h + '</div>';
  }

  /* ---------- Àlbum: cartes de curiositats (3r–6è) ---------- */
  const showCards = () => R().isBig() || Object.keys(OM.store.state.cards || {}).length > 0;
  function cardsPanel() {
    const s = OM.store.state, all = RD().CARDS, got = all.filter((c) => s.cards[c.id]).length;
    return '<div class="alb-page cards"><h3>🃏 ' + U.esc(OM.Lt('Cartes de curiositats', 'Fact cards')) + ' <small>' + got + '/' + all.length + '</small></h3>' +
      '<p class="alb-help">' + U.esc(OM.Lt('Surten dels cofres sorpresa. Toca una carta per escoltar-la.', 'They come out of surprise chests. Tap a card to hear it.')) + '</p><div class="cardgrid">' +
      all.map((c) => s.cards[c.id] ? '<button class="fcard nav-item" data-card="' + c.id + '"><span class="fc-ic">' + c.icon + '</span><b>' + U.esc(OM.Lt(c.ca, c.en)) + '</b><small>' + U.esc(OM.Lt(c.fca, c.fen)) + '</small></button>'
        : '<span class="fcard no"><span class="fc-ic">❔</span></span>').join('') + '</div></div>';
  }
  function bindCards(root) {
    U.$$('[data-card]', root).forEach((b) => { b.onclick = () => { const c = RD().CARDS.find((x) => x.id === b.dataset.card); OM.sound.play('flip'); OM.speech.say([OM.L(c.ca + '. ' + c.fca, c.en + '. ' + c.fen)]); }; });
  }
  const cardHtml = (c) => '<span class="fcard big"><span class="fc-ic">' + c.icon + '</span><b>' + U.esc(OM.Lt(c.ca, c.en)) + '</b><small>' + U.esc(OM.Lt(c.fca, c.fen)) + '</small></span>';

  /* ---------- El cel d'estrelles ---------- */
  function skySvg(s) {
    const SKY = RD().SKY, next = SKY.find((c) => !s.sky[c.id]);
    let seed = 7, bg = '';
    for (let i = 0; i < 90; i++) { seed = (seed * 1103515245 + 12345) >>> 0; const x = seed % 1000; seed = (seed * 1103515245 + 12345) >>> 0; const y = seed % 600; bg += '<circle cx="' + x + '" cy="' + y + '" r="' + (1 + (i % 3) * 0.6) + '" fill="#fff" opacity="' + (0.25 + (i % 4) * 0.12) + '"/>'; }
    const parts = SKY.map((c, i) => {
      const ox = 40 + (i % 5) * 190, oy = 50 + Math.floor(i / 5) * 290, k = 1.45;
      const P = (p) => (ox + p[0] * k).toFixed(1) + ',' + (oy + p[1] * k).toFixed(1);
      const pts = [...new Map(c.lines.flat().map((p) => [p.join(','), p])).values()];
      const lit = !!s.sky[c.id], isNext = next && next.id === c.id;
      if (lit) {
        return '<g class="cst lit" data-c="' + c.id + '">' + c.lines.map((l) => '<polyline points="' + l.map(P).join(' ') + '" fill="none" stroke="#ffe38a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>').join('') +
          pts.map((p, j) => '<circle class="tw" style="--d:' + ((j % 5) * 0.4) + 's" cx="' + P(p).split(',')[0] + '" cy="' + P(p).split(',')[1] + '" r="6" fill="#fffbe6"/>').join('') +
          '<text x="' + (ox + 72) + '" y="' + (oy + 178) + '" text-anchor="middle" class="cst-n">' + U.esc(OM.Lt(c.ca, c.en)) + '</text><rect x="' + ox + '" y="' + oy + '" width="150" height="150" fill="transparent"/></g>';
      }
      return '<g class="cst ' + (isNext ? 'next' : 'off') + '" data-c="' + c.id + '">' + pts.map((p) => '<circle cx="' + P(p).split(',')[0] + '" cy="' + P(p).split(',')[1] + '" r="' + (isNext ? 4 : 2.5) + '" fill="#fff" opacity="' + (isNext ? 0.5 : 0.18) + '"/>').join('') +
        (isNext ? '<text x="' + (ox + 72) + '" y="' + (oy + 178) + '" text-anchor="middle" class="cst-n next">⭐ ' + c.stars + '</text>' : '') + '<rect x="' + ox + '" y="' + oy + '" width="150" height="150" fill="transparent"/></g>';
    }).join('');
    return '<svg class="sky-svg" viewBox="0 0 1000 620" role="img" aria-label="' + U.esc(OM.Lt('El cel d\'estrelles', 'The starry sky')) + '"><defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b2e"/><stop offset="1" stop-color="#2d2378"/></linearGradient></defs>' +
      '<rect width="1000" height="620" rx="28" fill="url(#skyg)"/>' + bg + parts + '</svg>';
  }
  OM.screens.sky = {
    // v2.13.2: botó «Tornar» al lloc d'on s'ha vingut (Trofeus, la casa o el resultat); p = { from, back }.
    render(root, p) {
      OM.ui.setTitle('🌌 ' + OM.Lt('El cel d\'estrelles', 'The starry sky'));
      const s = OM.store.state, SKY = RD().SKY, next = SKY.find((c) => !s.sky[c.id]), lit = SKY.filter((c) => s.sky[c.id]).length;
      const prev = next ? (SKY[SKY.indexOf(next) - 1] || { stars: 0 }).stars : 0;
      root.innerHTML = '<div class="starsky"><div class="sky-head"><button class="btn nav-item sky-back">⬅️ ' + U.esc(OM.Lt('Tornar', 'Back')) + '</button><span class="wallet">⭐ ' + s.wallet.stars + '</span><span class="sky-sum">' + lit + '/' + SKY.length + ' ' + U.esc(OM.Lt('constel·lacions', 'constellations')) + '</span>' +
        (next ? '<div class="xpbar sky-bar"><span style="width:' + Math.round(U.clamp((s.wallet.stars - prev) / (next.stars - prev), 0, 1) * 100) + '%"></span><b>' + U.esc(OM.Lt('Pròxima a les ', 'Next at ') + next.stars + ' ⭐') + '</b></div>' : '') +
        '</div>' + skySvg(s) + '<p class="alb-help">' + U.esc(OM.Lt('Cada estrella que guanyes jugant ajuda a encendre el cel. Cada constel·lació nova dona un cofre.', 'Every star you win helps light up the sky. Each new constellation gives you a chest.')) + '</p></div>';
      U.$('.sky-back', root).onclick = () => { OM.sound.play('click'); OM.ui.go((p && p.from) || 'trophies', (p && p.back) || {}); };
      U.$$('.cst', root).forEach((g) => {
        g.addEventListener('click', () => {
          const c = SKY.find((x) => x.id === g.dataset.c);
          if (s.sky[c.id]) { OM.sound.play('star'); OM.speech.say([OM.L(c.ca, c.en)]); return; }
          const left = c.stars - s.wallet.stars;
          OM.sound.play('click');
          OM.speech.say([OM.L('Aquesta constel·lació s\'encendrà quan tinguis ' + c.stars + ' estrelles. Et falten ' + left + '.', 'This constellation will light up when you have ' + c.stars + ' stars. You need ' + left + ' more.')]);
        });
      });
      OM.ui.say([lit ? OM.L('Mira el teu cel! Ja has encès ' + lit + (lit === 1 ? ' constel·lació.' : ' constel·lacions.'), 'Look at your sky! You have lit up ' + lit + (lit === 1 ? ' constellation.' : ' constellations.'))
        : OM.L('Aquest és el cel d\'estrelles. Amb les estrelles que guanyes s\'encendran constel·lacions.', 'This is the starry sky. The stars you win will light up constellations.')]);
      return {};
    },
  };

  /* ---------- Resultats ---------- */
  function resultHtml(res) {
    let h = '';
    if (res.levelUp) h += '<div class="rlevel">🎉 ' + U.esc(OM.Lt('Nivell ', 'Level ') + res.levelUp) + '!</div>';
    if (res.hatched) h += '<div class="rhatch"><span class="rh-ic">' + res.hatched.icon + '</span><b>' + U.esc(OM.Lt('Ha nascut ' + res.hatched.ca + '!', 'Out came ' + res.hatched.en + '!')) + '</b><small>' + U.esc(OM.Lt('Viurà a la teva casa.', 'It will live in your house.')) + '</small></div>';
    if (res.sky.length) h += '<button class="rsky nav-item" id="rsky">🌌 ' + U.esc(OM.Lt('Constel·lació nova: ', 'New constellation: ') + res.sky.map((c) => OM.Lt(c.ca, c.en)).join(', ')) + ' ' + res.sky.map((c) => c.icon).join('') + '</button>';
    if (res.dailyWeek) h += '<div class="rweek">' + weekStrip() + '</div>';
    res.goals.forEach((g) => { h += '<div class="rgoal">🎯 ' + goalCard(g) + '</div>'; });
    res.weekly.forEach((ch) => { h += '<div class="rweekly">✅ ' + U.esc(OM.Lt('Repte de la setmana: ', 'Weekly challenge: ') + OM.Lt(ch.ca, ch.en)) + '</div>'; });
    return h;
  }
  /** Xip de l'ou (dins dels guanys), quan no ha nascut res. */
  function eggGain(res) {
    if (res.hatched || !res.egg) return '';
    const e = eggNow();
    return '<span class="gain egg" title="' + U.esc(OM.Lt('Ou', 'Egg')) + '">' + eggSvg(e.color, e.n) + ' ' + e.n + '/' + R().HATCH + '</span>';
  }
  function resultLines(res) {
    const L = [];
    if (res.hatched) L.push(OM.L('Mira! Ha nascut ' + res.hatched.ca + ' de l\'ou. Viurà a la teva casa.', 'Look! ' + res.hatched.en.charAt(0).toUpperCase() + res.hatched.en.slice(1) + ' came out of the egg. It will live in your house.'));
    res.sky.forEach((c) => L.push(OM.L('S\'ha encès una constel·lació al cel: ' + c.ca.toLowerCase() + '!', 'A constellation lit up in the sky: ' + c.en.toLowerCase() + '!')));
    if (res.week) L.push(OM.L('Has fet el repte del dia cinc dies aquesta setmana! Tens 30 monedes més i un cofre.', 'You did the daily challenge five days this week! You get 30 more coins and a chest.'));
    res.goals.forEach((g) => goalSay(g).forEach((x) => L.push(x)));
    res.weekly.forEach((ch) => L.push(OM.L('Has superat un repte de la setmana: ' + ch.ca.toLowerCase() + '.', 'You completed a weekly challenge: ' + ch.en.toLowerCase() + '.')));
    return L;
  }
  /** H: celebració més viva. Les monedes i les estrelles volen fins als comptadors, el drac balla i les medalles brillen. */
  function celebrate(root, res) {
    const coinEl = U.$('.rgains .gain', root);
    if (coinEl) for (let i = 0; i < Math.min(6, 2 + Math.round(res.coins / 4)); i++) setTimeout(() => { OM.fx.fly(coinEl, '#pill-coins', '🪙'); if (i % 2 === 0) OM.sound.play('coin'); }, 900 + i * 140);
    U.$$('.rstar.on', root).forEach((el, i) => setTimeout(() => OM.fx.fly(el, '#pill-stars', '⭐'), 1700 + i * 200));
    OM.mascot.dance(2600);
    U.$$('.rmedals .medal', root).forEach((m, i) => setTimeout(() => { const r = m.getBoundingClientRect(); OM.fx.burst(r.left + r.width / 2, r.top + r.height / 2, '✨'); OM.sound.play('star'); }, 1400 + i * 500));
    const lv = U.$('.rlevel', root);
    if (lv) setTimeout(() => { const r = lv.getBoundingClientRect(); OM.fx.burst(r.left + r.width / 2, r.top + r.height / 2, '🎉'); OM.sound.play('unlock'); }, 700);
    const hb = U.$('.rhatch', root);
    if (hb) setTimeout(() => { const r = hb.getBoundingClientRect(); OM.fx.burst(r.left + r.width / 2, r.top + 30, res.hatched.icon); }, 900);
    const sk = U.$('#rsky', root);
    if (sk) sk.onclick = () => OM.ui.go('sky', { from: 'home' });
    bindGoals(root);
  }

  /* ---------- Panell de pares: premis pactats ---------- */
  function parentsGoals(b) {
    const s = OM.store.state, E = RD().GOAL_EMOJI;
    let emoji = E[0];
    const act = (s.goals || []).filter((g) => !g.given);
    b.innerHTML = '<h2>🎯 Premis pactats</h2>' +
      '<p class="muted">Pacteu amb ' + U.esc(OM.artName()) + ' un premi de veritat (no cal que es compri: anar al parc, triar el conte de la nit, fer un pastís junts...) i quantes estrelles calen. ' +
      'Les estrelles compten des que el creeu. Cada activitat en dona d\'1 a 3 (unes 2,5 de mitjana), així que 50 estrelles són unes 20 activitats. Quan hi arribi, ' + U.esc(OM.PetArt()) + ' l\'avisarà i aquí sortirà per marcar-lo com a lliurat.</p>' +
      '<div class="pgoals">' + ((s.goals || []).length ? (s.goals || []).slice().reverse().map((g) => {
        const have = R().goalHave(g);
        return '<div class="pgoal ' + (g.given ? 'given' : g.reached ? 'reached' : '') + '"><span class="gc-ic">' + U.esc(g.emoji) + '</span><span class="pg-tx"><b>' + U.esc(g.text) + '</b><small>' +
          (g.given ? '✔ Lliurat el ' + U.fmtDate(g.given) : g.reached ? '🎉 Aconseguit el ' + U.fmtDate(g.reached) + ': pendent de lliurar' : '⭐ ' + have + ' de ' + g.stars + ' estrelles · creat el ' + U.fmtDate(g.t)) + '</small></span>' +
          (g.reached && !g.given ? '<button class="btn sm primary" data-give="' + U.esc(g.id) + '">✔ Lliurat</button>' : '') +
          '<button class="btn sm" data-del="' + U.esc(g.id) + '">🗑️ Esborrar</button></div>';
      }).join('') : '<p class="muted small">Encara no hi ha cap premi.</p>') + '</div>' +
      (act.length < 3 ? '<form class="pform" onsubmit="return false"><fieldset><legend>Premi nou</legend>' +
        '<div class="g-emojis">' + E.map((e, i) => '<button type="button" class="g-emo ' + (i === 0 ? 'on' : '') + '" data-e="' + e + '">' + e + '</button>').join('') + '</div>' +
        '<label>Premi <input id="g-text" maxlength="60" placeholder="Per exemple: anar al parc"></label>' +
        '<label>Estrelles <select id="g-stars">' + [15, 25, 50, 75, 100, 150, 200, 300].map((n) => '<option value="' + n + '"' + (n === 50 ? ' selected' : '') + '>' + n + ' estrelles</option>').join('') + '</select></label>' +
        '<button class="btn primary" id="g-add">➕ Afegir el premi</button></fieldset></form>'
        : '<p class="muted small">Com a màxim hi pot haver 3 premis en marxa alhora.</p>');
    U.$$('.g-emo', b).forEach((x) => { x.onclick = () => { emoji = x.dataset.e; U.$$('.g-emo', b).forEach((y) => y.classList.toggle('on', y === x)); }; });
    const add = U.$('#g-add', b);
    if (add) add.onclick = () => {
      const text = U.$('#g-text', b).value.replace(/[<>]/g, '').trim().slice(0, 60);
      if (!text) { OM.ui.toast('Escriviu quin és el premi.'); return; }
      const stars = +U.$('#g-stars', b).value;
      OM.store.change((st) => { st.goals.push({ id: 'g' + Date.now().toString(36), emoji, text, stars, base: st.wallet.stars, t: Date.now(), reached: 0, given: 0 }); }, { now: true });
      OM.ui.toast('🎯 Premi afegit'); parentsGoals(b);
    };
    U.$$('[data-give]', b).forEach((x) => { x.onclick = () => { OM.store.change((st) => { const g = st.goals.find((y) => y.id === x.dataset.give); if (g) g.given = Date.now(); }, { now: true }); parentsGoals(b); }; });
    U.$$('[data-del]', b).forEach((x) => {
      x.onclick = async () => {
        const ok = await OM.ui.modal({ parent: true, title: 'Esborrar el premi?', html: '<p>Es treu de la llista. Les estrelles no es perden.</p>', buttons: [{ label: 'Cancel·lar', value: false }, { label: '🗑️ Esborrar', value: true, cls: 'primary' }], cancelValue: false });
        if (!ok) return;
        OM.store.change((st) => { st.goals = st.goals.filter((y) => y.id !== x.dataset.del); }, { now: true }); parentsGoals(b);
      };
    });
  }

  OM.bonus = { eggSvg, eggNow, weekStrip, weekDots, homePills, bindHome, weekPanel, showCards, cardsPanel, bindCards, cardHtml, skySvg, resultHtml, eggGain, resultLines, celebrate, parentsGoals, bindGoals };
})();
