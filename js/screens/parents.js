/* Panell per als pares: estadístiques, configuració, veus i còpies de seguretat.
 * El PIN és una barrera infantil, no un mecanisme de seguretat. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;
  const C = () => OM.curriculum;
  const AREAS = ['read', 'math', 'en'];
  const COL = { read: '#1fa36b', math: '#f08c1a', en: '#2f7cf6', play: '#9b6bff' };
  const NAME = { read: 'Lectura', math: 'Matemàtiques', en: 'Anglès', play: 'Repte i jocs' };

  /* ---------- Accés amb PIN ---------- */
  async function askPin() {
    const st = OM.store.state.settings;
    const a = U.rand(3, 9), b = U.rand(2, 9);
    const ok = await OM.ui.modal({
      title: '🔒 Zona per als pares', cls: 'pin',
      html: '<p>Introduïu el PIN per entrar.</p><input id="pin-in" class="pin-input" type="password" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="PIN">' +
        (!st.pinChanged ? '<p class="muted">PIN inicial: <b>1234</b>. Canvieu-lo a Configuració.</p>' : '') +
        '<p class="muted small">Si no recordeu el PIN, resoleu: ' + a + ' × ' + b + ' = <input id="pin-math" class="pin-math" inputmode="numeric" maxlength="3" aria-label="Resultat"></p><p class="pin-err" aria-live="polite"></p>',
      buttons: [{ label: 'Cancel·lar', value: false }, { label: 'Entrar', value: 'try', cls: 'primary' }], cancelValue: false,
    });
    if (!ok) return false;
    return checkPin(null, a * b);
  }
  function checkPin(_, prod) {
    const st = OM.store.state.settings;
    const v = OM.ui.modalValues || {};
    const pin = v['pin-in'] || '', m = v['pin-math'] || '';
    if (pin === st.pin || (m && +m === prod)) return true;
    OM.ui.toast('PIN incorrecte');
    return false;
  }

  /* ---------- Gràfics SVG senzills ---------- */
  function barChart(rows, keys, opts) {
    opts = opts || {};
    const W = 640, H = 220, P = { l: 40, r: 10, t: 14, b: 34 };
    const max = Math.max(1, ...rows.map((r) => keys.reduce((a, k) => a + (r.v[k] || 0), 0)));
    const nice = Math.ceil(max / 5) * 5 || 5;
    const bw = (W - P.l - P.r) / rows.length;
    let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(opts.label || '') + '">';
    for (let i = 0; i <= 4; i++) { const y = P.t + (H - P.t - P.b) * (1 - i / 4); s += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="' + (P.l - 6) + '" y="' + (y + 4) + '" class="ax" text-anchor="end">' + Math.round(nice * i / 4) + '</text>'; }
    rows.forEach((r, i) => {
      let y = H - P.b;
      keys.forEach((k) => {
        const v = r.v[k] || 0; if (!v) return;
        const h = (v / nice) * (H - P.t - P.b);
        y -= h;
        s += '<rect x="' + (P.l + i * bw + bw * 0.15) + '" y="' + y + '" width="' + bw * 0.7 + '" height="' + h + '" fill="' + COL[k] + '" rx="3"><title>' + U.esc(r.label + ' · ' + NAME[k] + ': ' + Math.round(v) + (opts.unit || '')) + '</title></rect>';
      });
      if (rows.length <= 14 || i % 2 === 0) s += '<text x="' + (P.l + i * bw + bw / 2) + '" y="' + (H - 12) + '" class="ax" text-anchor="middle">' + U.esc(r.label) + '</text>';
    });
    return s + '</svg>';
  }
  function lineChart(points, opts) {
    opts = opts || {};
    const W = 640, H = 200, P = { l: 40, r: 10, t: 14, b: 30 };
    const n = points.length;
    let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(opts.label || '') + '">';
    for (let i = 0; i <= 4; i++) { const y = P.t + (H - P.t - P.b) * (1 - i / 4); s += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="' + (P.l - 6) + '" y="' + (y + 4) + '" class="ax" text-anchor="end">' + (i * 25) + '%</text>'; }
    const X = (i) => P.l + (n <= 1 ? 0 : (i / (n - 1)) * (W - P.l - P.r)), Y = (v) => P.t + (1 - v / 100) * (H - P.t - P.b);
    const valid = points.map((p, i) => [i, p]).filter(([, p]) => p.v != null);
    if (valid.length) {
      s += '<path class="line" d="' + valid.map(([i, p], k) => (k ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1)).join(' ') + '"/>';
      valid.forEach(([i, p]) => { s += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p.v).toFixed(1) + '" r="4" class="dot"><title>' + U.esc(p.label + ': ' + Math.round(p.v) + '%') + '</title></circle>'; });
    }
    points.forEach((p, i) => { if (i % Math.ceil(n / 8) === 0) s += '<text x="' + X(i) + '" y="' + (H - 10) + '" class="ax" text-anchor="middle">' + U.esc(p.label) + '</text>'; });
    return s + '</svg>';
  }
  function heatmap(weeks) {
    const daily = OM.store.state.stats.daily;
    const today = new Date(); today.setHours(12);
    const start = new Date(today); start.setDate(start.getDate() - (weeks * 7 - 1) - ((today.getDay() + 6) % 7 === 6 ? 0 : 0));
    // Alineem a dilluns
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    let s = '<div class="heat" style="--w:' + (weeks + 1) + '">';
    ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'].forEach((d) => { s += '<span class="hl">' + d + '</span>'; });
    const d = new Date(start);
    const cells = [];
    while (d <= today) {
      const k = U.dayKey(d), rec = daily[k];
      const ms = rec ? Object.values(rec.ms).reduce((a, b) => a + b, 0) : 0;
      const m = Math.round(ms / 60000);
      const lvl = m === 0 ? 0 : m < 5 ? 1 : m < 12 ? 2 : m < 25 ? 3 : 4;
      cells.push({ dow: (d.getDay() + 6) % 7, html: '<span class="hc l' + lvl + '" title="' + k + ': ' + m + ' min"></span>' });
      d.setDate(d.getDate() + 1);
    }
    // Disposició per columnes (setmanes)
    s += '<div class="hgrid">' + cells.map((c) => c.html).join('') + '</div></div>';
    return s;
  }

  /* ---------- Agregacions ---------- */
  function sumDays(keys) {
    const d = OM.store.state.stats.daily, out = { en: 0, math: 0, read: 0, play: 0, acts: 0, ex: 0, first: 0 };
    keys.forEach((k) => { const r = d[k]; if (!r) return; Object.keys(r.ms).forEach((a) => { out[a] = (out[a] || 0) + r.ms[a]; }); out.acts += r.acts; out.ex += r.ex; out.first += r.first; });
    out.total = out.en + out.math + out.read + out.play;
    return out;
  }
  function lastDays(n) { const out = []; for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); out.push(U.dayKey(d)); } return out; }

  function csvEscape(v) { v = String(v == null ? '' : v); return /[";\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function buildCSV() {
    const s = OM.store.state;
    const rows = [['data', 'hora', 'area', 'activitat', 'tipus', 'concepte', 'nivell', 'durada_s', 'exercicis', 'encerts_primer_intent', 'pistes', 'errors', 'estrelles']];
    s.history.forEach((h) => {
      const d = new Date(h.t), u = C().unit(h.unit);
      rows.push([U.dayKey(d), d.toTimeString().slice(0, 5), NAME[h.area] || h.area, u ? u.title : h.unit, h.kind, h.concept, h.lv || '', Math.round(h.dur / 1000), h.n, h.first, h.hints, h.errors, h.stars]);
    });
    rows.push([]);
    rows.push(['dia', 'minuts_lectura', 'minuts_matematiques', 'minuts_angles', 'minuts_jocs', 'activitats', 'exercicis', 'encerts_primer_intent', 'pistes', 'errors']);
    Object.keys(s.stats.daily).sort().forEach((k) => { const r = s.stats.daily[k]; rows.push([k, (r.ms.read / 60000).toFixed(1), (r.ms.math / 60000).toFixed(1), (r.ms.en / 60000).toFixed(1), ((r.ms.play || 0) / 60000).toFixed(1), r.acts, r.ex, r.first, r.hints, r.errors]); });
    rows.push([]);
    rows.push(['concepte', 'nivell', 'domini_%', 'exercicis', 'primer_intent', 'amb_pistes', 'no_resolts', 'estat']);
    Object.entries(s.mastery).forEach(([k, m]) => rows.push([k, m.level, Math.round(m.p * 100), m.n, m.first, m.hinted, m.fails, OM.adaptive.status(k)]));
    return '﻿' + rows.map((r) => r.map(csvEscape).join(';')).join('\n');
  }

  async function offerText(title, text, filename) {
    await OM.ui.modal({ title, cls: 'wide', html: '<p>Si la descàrrega no ha començat (per exemple, dins de la previsualització), copieu aquest text i deseu-lo en un fitxer <code>' + U.esc(filename) + '</code>.</p><textarea class="copybox" readonly>' + U.esc(text) + '</textarea>',
      buttons: [{ label: '📋 Copiar', value: 'copy' }, { label: 'Tancar', value: true, cls: 'primary' }], onOpen: (ov) => { const b = ov.querySelector('[data-i="0"]'); b.onclick = (e) => { e.stopPropagation(); try { navigator.clipboard.writeText(text).then(() => OM.ui.toast('Copiat!')); } catch (er) { ov.querySelector('textarea').select(); document.execCommand('copy'); OM.ui.toast('Copiat!'); } }; } });
  }

  /* ---------- Ajuda per configurar les veus a macOS ---------- */
  function voiceHelp() {
    const vs = OM.speech.refresh();
    return OM.ui.modal({
      parent: true,
      title: '🗣️ Veus de l\'aplicació', cls: 'wide',
      html: '<p><b>Català (ca-ES):</b> ' + (vs.ca ? '✅ ' + U.esc(vs.caName) : '❌ No s\'ha trobat cap veu catalana') + '<br><b>Anglès americà (en-US):</b> ' + (vs.en ? '✅ ' + U.esc(vs.enName) : '❌ No s\'ha trobat cap veu en-US') + '</p>' +
        (!vs.supported ? '<p>Aquest navegador no ofereix síntesi de veu. Feu servir Safari o Google Chrome a macOS.</p>' : '') +
        '<p>Quan falta una veu, l\'aplicació <b>no</b> la substitueix per una altra llengua: mostra el text a la bombolla de la mascota.</p>' +
        '<h3>Com instal·lar les veus a macOS</h3><ol>' +
        '<li>Obriu <b>Configuració del Sistema</b> → <b>Accessibilitat</b> → <b>Contingut parlat</b>.</li>' +
        '<li>A <b>Veu del sistema</b>, trieu <b>Gestionar veus…</b>.</li>' +
        '<li>Busqueu <b>Català</b> i baixeu <b>Montse</b> (si hi és, la versió «millorada»).</li>' +
        '<li>Busqueu <b>Anglès (Estats Units)</b> i baixeu, per exemple, <b>Samantha</b> o <b>Ava (millorada)</b>. Eviteu les veus del Regne Unit.</li>' +
        '<li>Tanqueu i torneu a obrir el navegador. Després, al panell de pares → Veus, podeu triar la veu i provar-la.</li></ol>' +
        '<p class="muted">A Chrome per a Mac apareixen les veus del sistema i algunes de Google; Safari utilitza les veus del sistema. La disponibilitat pot variar segons la versió de macOS.</p>',
    });
  }

  /* ---------- Panell ---------- */
  OM.screens.parents = {
    noMascot: true,
    render(root, p) {
      if (!p.ok) {
        root.innerHTML = '<div class="parents-lock"><p>🔒</p></div>';
        askPin().then((ok) => { if (ok) OM.ui.go('parents', { ok: true, tab: p.tab }); else OM.ui.go('home'); });
        return {};
      }
      let tab = p.tab || 'summary';
      OM.ui.setTitle('👪 Panell per als pares');
      const TABS = [['summary', '📊 Resum'], ['concepts', '🧠 Conceptes'], ['history', '🗓️ Historial'], ['settings', '⚙️ Configuració'], ['voices', '🗣️ Veus'], ['backup', '💾 Còpies de seguretat'], ['about', 'ℹ️ Privacitat']];
      function draw() {
        root.innerHTML = '<div class="parents"><nav class="ptabs">' + TABS.map(([k, l]) => '<button class="ptab ' + (k === tab ? 'on' : '') + '" data-t="' + k + '">' + l + '</button>').join('') +
          '<button class="ptab exit" data-t="exit">↩ Tornar al joc</button></nav><section class="pbody"></section></div>';
        U.$$('.ptab', root).forEach((b) => { b.onclick = () => { if (b.dataset.t === 'exit') return OM.ui.go('home'); tab = b.dataset.t; draw(); }; });
        const body = U.$('.pbody', root);
        ({ summary, concepts, history, settings, voices, backup, about })[tab](body);
      }

      function summary(b) {
        const s = OM.store.state;
        const today = sumDays([U.dayKey()]), week = sumDays(lastDays(7)), month = sumDays(lastDays(30));
        const hist = s.history;
        const n = hist.reduce((a, h) => a + h.n, 0), f = hist.reduce((a, h) => a + h.first, 0);
        const weeks = [];
        for (let w = 7; w >= 0; w--) {
          const keys = []; for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - w * 7 - i); keys.push(U.dayKey(d)); }
          const t = sumDays(keys);
          const d0 = new Date(); d0.setDate(d0.getDate() - w * 7 - 6);
          weeks.push({ label: d0.getDate() + '/' + (d0.getMonth() + 1), v: { read: t.read / 60000, math: t.math / 60000, en: t.en / 60000, play: t.play / 60000 } });
        }
        const trend = lastDays(30).map((k) => { const r = s.stats.daily[k]; const d = new Date(k + 'T12:00'); return { label: d.getDate() + '/' + (d.getMonth() + 1), v: r && r.ex ? (r.first / r.ex) * 100 : null }; });
        const recs = OM.adaptive.recommend(6);
        b.innerHTML = '<h2>Resum de l\'aprenentatge ' + U.esc(OM.deName()) + '</h2>' +
          '<div class="kpis">' +
          kpi('Avui', U.fmtMin(today.total)) + kpi('Últims 7 dies', U.fmtMin(week.total)) + kpi('Últims 30 dies', U.fmtMin(month.total)) +
          kpi('Encerts al primer intent', n ? Math.round((f / n) * 100) + '%' : '—') + kpi('Activitats fetes', hist.length) + kpi('Dies d\'aprenentatge', s.meta.days.length) +
          kpi('Última sessió', U.fmtDate(s.meta.lastSession)) + kpi('Última còpia exportada', s.meta.lastExport ? U.fmtDate(s.meta.lastExport) : '⚠️ Mai') + '</div>' +
          '<div class="areas">' + AREAS.map((a) => {
            const units = C().units(a), done = units.filter((u) => C().unitProgress(u).plays).length;
            const lv = OM.adaptive.areaLevel(a), mp = OM.adaptive.areaMastery(a);
            const cs = C().concepts(a).map((u) => OM.adaptive.status(u.concept));
            return '<div class="acard" style="--c:' + COL[a] + '"><h3>' + C().worlds[a].icon + ' ' + NAME[a] + '</h3>' +
              '<p>Nivell mitjà <b>' + lv.toFixed(1).replace('.', ',') + '</b> / 5 · Domini <b>' + Math.round(mp * 100) + '%</b></p>' +
              '<div class="meter"><i style="width:' + Math.round((done / units.length) * 100) + '%"></i></div><p class="muted">' + done + ' de ' + units.length + ' parades del mapa</p>' +
              '<p class="chips"><span class="chip ok">' + cs.filter((x) => x === 'assolit').length + ' assolits</span><span class="chip mid">' + cs.filter((x) => x === 'aprenent').length + ' en curs</span><span class="chip warn">' + cs.filter((x) => x === 'reforçar').length + ' a reforçar</span></p></div>';
          }).join('') + '</div>' +
          '<div class="charts"><div class="cbox"><h3>Minuts per setmana i àrea</h3>' + barChart(weeks, ['read', 'math', 'en', 'play'], { unit: ' min', label: 'Minuts per setmana' }) + legend() + '</div>' +
          '<div class="cbox"><h3>Encerts al primer intent (30 dies)</h3>' + lineChart(trend, { label: 'Encerts al primer intent' }) + '</div></div>' +
          '<div class="cbox"><h3>Calendari d\'activitat (últimes 20 setmanes)</h3>' + heatmap(20) + '<p class="muted small">Més intens = més minuts aquell dia.</p></div>' +
          '<div class="cbox"><h3>Recomanacions automàtiques</h3><ul class="recs">' + recs.map((r) => '<li><span class="dot" style="background:' + COL[r.area] + '"></span><b>' + U.esc(r.unit.title) + '</b> (' + NAME[r.area] + ') — ' + U.esc(r.reason) + '</li>').join('') + '</ul>' +
          weakList() + '</div>';
      }
      function weakList() {
        const weak = Object.entries(OM.store.state.mastery).filter(([k]) => OM.adaptive.status(k) === 'reforçar');
        if (!weak.length) return '<p class="muted">Cap concepte marcat per reforçar ara mateix.</p>';
        return '<p><b>Conceptes a reforçar:</b> ' + weak.map(([k]) => U.esc(conceptName(k))).join(', ') + '</p>';
      }
      const kpi = (l, v) => '<div class="kpi"><span>' + U.esc(l) + '</span><b>' + U.esc(String(v)) + '</b></div>';
      const legend = () => '<p class="legend">' + ['read', 'math', 'en', 'play'].map((a) => '<span><i style="background:' + COL[a] + '"></i>' + NAME[a] + '</span>').join('') + '</p>';
      function conceptName(k) {
        const u = AREAS.flatMap((a) => C().worlds[a].units).find((x) => x.concept === k && x.kind === 'lesson');
        if (u) return u.title;
        return ({ 'en.talk': 'Converses en anglès', 'en.stories': 'Contes i cançons en anglès', 'read.stories': 'Comprensió de contes', 'math.games': 'Jocs de números', 'read.games': 'Jocs de lletres', 'en.games': 'Jocs d\'anglès', 'math.review': 'Repassos (portes)', 'read.review': 'Repassos (portes)', 'en.review': 'Repassos (portes)' })[k] || k;
      }

      function concepts(b) {
        const s = OM.store.state;
        b.innerHTML = '<h2>Progrés per concepte</h2><p class="muted">Cada concepte té el seu propi nivell (1-5). «Domini» és l\'estimació del motor adaptatiu; «primer intent» compta els exercicis resolts sense pistes ni errors.</p>' +
          AREAS.map((a) => {
            const list = C().concepts(a);
            const extra = Object.keys(s.mastery).filter((k) => k.startsWith(a + '.') && !list.some((u) => u.concept === k));
            const rows = list.map((u) => [u.concept, u.icon + ' ' + u.title]).concat(extra.map((k) => [k, conceptName(k)]));
            return '<h3 style="color:' + COL[a] + '">' + C().worlds[a].icon + ' ' + NAME[a] + '</h3><div class="scroll"><table class="tbl"><thead><tr><th>Concepte</th><th>Estat</th><th class="r">Nivell</th><th class="r">Domini</th><th class="r">Exercicis</th><th class="r">Primer intent</th><th class="r">Amb ajuda</th><th>Últim cop</th></tr></thead><tbody>' +
              rows.map(([k, title]) => {
                const m = s.mastery[k]; const st = OM.adaptive.status(k);
                return '<tr><td>' + U.esc(title) + '</td><td><span class="chip ' + ({ assolit: 'ok', aprenent: 'mid', 'reforçar': 'warn', nou: '' })[st] + '">' + st + '</span></td><td class="r">' + (m ? m.level : '—') + '</td><td class="r">' + (m ? Math.round(m.p * 100) + '%' : '—') + '</td><td class="r">' + (m ? m.n : 0) + '</td><td class="r">' + (m && m.n ? Math.round((m.first / m.n) * 100) + '%' : '—') + '</td><td class="r">' + (m ? m.hinted + m.fails : 0) + '</td><td>' + (m && m.lastSeen ? U.fmtDate(m.lastSeen) : '—') + '</td></tr>';
              }).join('') + '</tbody></table></div>';
          }).join('') +
          '<h3>Vocabulari i lletres (repetició espaiada)</h3>' + srsSummary();
      }
      function srsSummary() {
        const s = OM.store.state.srs, today = U.dayNumber();
        const groups = { 'en:': 'Paraules d\'anglès', 'ca:w:': 'Paraules en català', 'ca:l:': 'Lletres', 'ca:s:': 'Síl·labes' };
        return '<div class="scroll"><table class="tbl"><thead><tr><th>Grup</th><th class="r">Vistos</th><th class="r">Consolidats (caixa ≥ 4)</th><th class="r">Repassos pendents avui</th></tr></thead><tbody>' +
          Object.entries(groups).map(([p, n]) => { const it = Object.entries(s).filter(([k, v]) => k.startsWith(p) && v.seen); return '<tr><td>' + n + '</td><td class="r">' + it.length + '</td><td class="r">' + it.filter(([, v]) => v.box >= 4).length + '</td><td class="r">' + it.filter(([, v]) => v.due <= today).length + '</td></tr>'; }).join('') + '</tbody></table></div>';
      }

      function history(b) {
        const s = OM.store.state;
        const h = s.history.slice(-300).reverse();
        b.innerHTML = '<h2>Historial d\'activitats</h2><div class="cbox">' + heatmap(26) + '</div>' +
          '<div class="scroll"><table class="tbl"><thead><tr><th>Data</th><th>Àrea</th><th>Activitat</th><th class="r">Durada</th><th class="r">Exercicis</th><th class="r">1r intent</th><th class="r">Pistes</th><th class="r">Errors</th><th class="r">★</th></tr></thead><tbody>' +
          (h.length ? h.map((x) => { const u = C().unit(x.unit); return '<tr><td>' + U.fmtDate(x.t) + '</td><td><span class="dot" style="background:' + (COL[x.area] || '#999') + '"></span>' + (NAME[x.area] || x.area) + '</td><td>' + U.esc(u ? u.icon + ' ' + u.title : x.kind === 'daily' ? '🎁 Repte del dia' : x.unit) + '</td><td class="r">' + Math.max(1, Math.round(x.dur / 60000)) + ' min</td><td class="r">' + x.n + '</td><td class="r">' + x.first + '</td><td class="r">' + x.hints + '</td><td class="r">' + x.errors + '</td><td class="r">' + '★'.repeat(x.stars) + '</td></tr>'; }).join('') : '<tr><td colspan="9" class="muted">Encara no hi ha activitats.</td></tr>') +
          '</tbody></table></div>';
      }

      function settings(b) {
        const st = OM.store.state.settings;
        b.innerHTML = '<h2>Configuració</h2><form class="pform" onsubmit="return false">' +
          '<fieldset><legend>Perfil</legend><label>Nom <input id="s-name" maxlength="30" value="' + U.esc(OM.store.state.profile.name) + '"></label>' +
          '<label>És <select id="s-gender"><option value="f"' + (OM.store.state.profile.gender !== 'm' ? ' selected' : '') + '>una nena</option><option value="m"' + (OM.store.state.profile.gender === 'm' ? ' selected' : '') + '>un nen</option></select></label>' +
          '<p class="muted small">En Fumet ho fa servir per dir, per exemple, «exploradora» o «explorador».</p><p class="muted small">Només es desa en aquest dispositiu.</p></fieldset>' +
          '<fieldset><legend>Idioma d\'en Fumet</legend>' +
          '<label>En Fumet parla en <select id="s-fumetlang"><option value="ca"' + (st.fumetLang !== 'en' ? ' selected' : '') + '>Català</option><option value="en"' + (st.fumetLang === 'en' ? ' selected' : '') + '>Anglès americà (English)</option></select></label>' +
          '<label>Al món de l\'anglès <select id="s-eninstr"' + (st.fumetLang === 'en' ? ' disabled' : '') + '>' + [['auto', 'Automàtic: més anglès a mesura que avança (recomanat)'], ['ca', 'Sempre en català'], ['en', 'Sempre en anglès (les pistes, en català)']].map(([v, l]) => '<option value="' + v + '"' + (st.enInstr === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></label>' +
          '<p class="muted small">L\'idioma d\'en Fumet canvia les instruccions, pistes, felicitacions i missatges de tota l\'aplicació (lletres, números, anglès, botiga i jocs). El que s\'aprèn no canvia: les lletres, paraules i contes de lectura continuen en català, i el vocabulari d\'anglès, en anglès. Els menús i aquest panell es mantenen en català. Quan en Fumet parla en anglès, el món de l\'anglès també és sempre en anglès.</p>' +
          '<button class="btn sm" id="s-lang-test" type="button">▶ Escoltar un exemple</button></fieldset>' +
          '<fieldset><legend>PIN dels pares</legend><label>PIN nou (4-8 xifres) <input id="s-pin" inputmode="numeric" maxlength="8" placeholder="••••"></label><button class="btn" id="s-pin-save">Desar PIN</button></fieldset>' +
          '<fieldset><legend>Temps de joc</legend><label>Temps màxim diari <select id="s-max">' + [0, 10, 15, 20, 30, 45, 60, 90].map((m) => '<option value="' + m + '"' + (st.maxDailyMinutes === m ? ' selected' : '') + '>' + (m ? m + ' minuts' : 'Sense límit') + '</option>').join('') + '</select></label><p class="muted small">En arribar al límit, quan acabi l\'activitat en curs, en Fumet proposa descansar.</p></fieldset>' +
          '<fieldset><legend>So</legend>' + chk('s-sfx', 'Efectes sonors', st.sfx) + chk('s-music', 'Música ambiental', st.music) + chk('s-auto', 'Llegir les instruccions automàticament', st.autoInstructions) +
          range('s-vol', 'Volum', st.volume, 0, 1, 0.05) + range('s-rca', 'Velocitat de la veu catalana', st.rateCa, 0.6, 1.3, 0.02) + range('s-ren', 'Velocitat de la veu anglesa', st.rateEn, 0.6, 1.3, 0.02) + '</fieldset>' +
          '<fieldset><legend>Tipus de lletra</legend><label>Lletra <select id="s-case">' +
          [['auto', 'Automàtic: lletra de pal fins a superar la parada «Majúscules i minúscules»'], ['upper', 'Lletra de pal (MAJÚSCULES)'], ['lower', 'Majúscules i minúscules']].map(([v, l]) => '<option value="' + v + '"' + (st.letterCase === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></label>' +
          '<p class="muted small">S\'aplica a tot el que veu l\'infant: botons, menús, la bombolla d\'en Fumet, exercicis, contes i paraules en anglès. Aquest panell no canvia. Els exercicis que ensenyen les minúscules les continuen mostrant.</p></fieldset>' +
          '<fieldset><legend>Dificultat per assignatura</legend><p class="muted small">L\'adaptació és automàtica. Aquest ajust suma o resta nivells a tots els exercicis de l\'àrea.</p>' +
          AREAS.map((a) => '<label>' + NAME[a] + ' <select data-off="' + a + '">' + [-2, -1, 0, 1, 2].map((v) => '<option value="' + v + '"' + (st.areaOffset[a] === v ? ' selected' : '') + '>' + (v > 0 ? '+' + v + ' (més difícil)' : v < 0 ? v + ' (més fàcil)' : 'Automàtic') + '</option>').join('') + '</select></label>').join('') + '</fieldset>' +
          '<fieldset><legend>Mapa</legend>' + chk('s-unlock', 'Desbloquejar totes les parades del mapa', st.unlockAll) + '</fieldset>' +
          '<fieldset><legend>Reconeixement de veu (opcional)</legend>' + chk('s-sr', 'Activar el micròfon a «Escolta i repeteix»', st.speechRecognition) +
          '<p class="muted small">' + (OM.listen.supported ? 'Disponible en aquest navegador.' : 'Aquest navegador no ofereix reconeixement de veu.') + ' Atenció: a Chrome l\'àudio s\'envia als servidors de Google per transcriure\'l, i a Safari als d\'Apple. L\'aplicació no grava ni desa la veu, i el resultat <b>no</b> és una avaluació fiable de la pronunciació.</p></fieldset>' +
          '<fieldset><legend>Activitats actives</legend><p class="muted small">Desmarqueu les parades que no vulgueu que apareguin al mapa.</p>' +
          AREAS.map((a) => '<details><summary>' + C().worlds[a].icon + ' ' + NAME[a] + '</summary><div class="unitlist">' + C().worlds[a].units.map((u) => '<label class="ul"><input type="checkbox" data-unit="' + u.id + '"' + (st.disabled.includes(u.id) ? '' : ' checked') + '> ' + u.icon + ' ' + U.esc(u.title) + (u.kind !== 'lesson' ? ' <small>(' + u.kind + ')</small>' : '') + '</label>').join('') + '</div></details>').join('') + '</fieldset>' +
          '</form>';
        const save = (fn) => { OM.store.change(fn, { now: true, reason: 'configuració' }); OM.ui.toast('Desat ✔'); };
        U.$('#s-name', b).onchange = (e) => { save((s) => { s.profile.name = e.target.value.replace(/[<>]/g, '').trim().slice(0, 30) || 'Ona'; s.profile.nameSet = true; }); OM.setDocTitle(); };
        U.$('#s-gender', b).onchange = (e) => { save((s) => { s.profile.gender = e.target.value; }); OM.setDocTitle(); };
        U.$('#s-pin-save', b).onclick = () => { const v = U.$('#s-pin', b).value.replace(/\D/g, ''); if (v.length < 4) return OM.ui.toast('El PIN ha de tenir com a mínim 4 xifres'); save((s) => { s.settings.pin = v; s.settings.pinChanged = true; }); U.$('#s-pin', b).value = ''; };
        U.$('#s-max', b).onchange = (e) => save((s) => { s.settings.maxDailyMinutes = +e.target.value; });
        U.$('#s-sfx', b).onchange = (e) => save((s) => { s.settings.sfx = e.target.checked; });
        U.$('#s-music', b).onchange = (e) => { save((s) => { s.settings.music = e.target.checked; }); OM.sound.music(e.target.checked); };
        U.$('#s-auto', b).onchange = (e) => save((s) => { s.settings.autoInstructions = e.target.checked; });
        U.$('#s-vol', b).onchange = (e) => save((s) => { s.settings.volume = +e.target.value; });
        U.$('#s-rca', b).onchange = (e) => { save((s) => { s.settings.rateCa = +e.target.value; }); OM.speech.ca('Hola, ' + OM.store.name + '! Així parlo en català.'); };
        U.$('#s-ren', b).onchange = (e) => { save((s) => { s.settings.rateEn = +e.target.value; }); OM.speech.en('Hello! This is how I speak English.'); };
        U.$('#s-case', b).onchange = (e) => { save((s) => { s.settings.letterCase = e.target.value; }); OM.text.apply(); };
        const langSample = () => {
          const L = Math.round(OM.adaptive.areaLevel('en'));
          OM.speech.say([OM.L('Hola, ' + OM.store.name + '! Quantes pomes hi ha?', 'Hi, ' + OM.store.name + '! How many apples are there?')]
            .concat(OM.gen._enInstr(L, 'Escolta i toca el dibuix correcte.', 'Listen and find it.'), [{ text: 'apple', lang: 'en' }, OM.mascot.praise(OM.enLang.english(L))]));
        };
        U.$('#s-fumetlang', b).onchange = (e) => { save((s) => { s.settings.fumetLang = e.target.value; }); U.$('#s-eninstr', b).disabled = e.target.value === 'en'; langSample(); };
        U.$('#s-eninstr', b).onchange = (e) => { save((s) => { s.settings.enInstr = e.target.value; }); langSample(); };
        U.$('#s-lang-test', b).onclick = langSample;
        U.$('#s-unlock', b).onchange = (e) => save((s) => { s.settings.unlockAll = e.target.checked; });
        U.$('#s-sr', b).onchange = (e) => save((s) => { s.settings.speechRecognition = e.target.checked; });
        U.$$('[data-off]', b).forEach((sel) => { sel.onchange = () => save((s) => { s.settings.areaOffset[sel.dataset.off] = +sel.value; }); });
        U.$$('[data-unit]', b).forEach((c) => { c.onchange = () => save((s) => { const id = c.dataset.unit; s.settings.disabled = s.settings.disabled.filter((x) => x !== id); if (!c.checked) s.settings.disabled.push(id); }); });
      }
      const chk = (id, l, v) => '<label class="chk"><input type="checkbox" id="' + id + '"' + (v ? ' checked' : '') + '> ' + l + '</label>';
      const range = (id, l, v, a, b2, s) => '<label>' + l + ' <input type="range" id="' + id + '" min="' + a + '" max="' + b2 + '" step="' + s + '" value="' + v + '"></label>';

      function voices(b) {
        const vs = OM.speech.refresh();
        const st = OM.store.state.settings;
        const opts = (list, cur) => '<option value="">Automàtica (la millor disponible)</option>' + list.map((n) => '<option' + (n === cur ? ' selected' : '') + '>' + U.esc(n) + '</option>').join('');
        b.innerHTML = '<h2>Veus</h2>' +
          '<div class="vgrid"><div class="cbox"><h3>Català (ca-ES) ' + (vs.ca ? '✅' : '❌') + '</h3>' + (vs.caList.length ? '<label>Veu <select id="v-ca">' + opts(vs.caList, st.voiceCa) + '</select></label>' : '<p>No s\'ha trobat cap veu catalana. L\'aplicació mostrarà el text en pantalla i no farà servir cap veu d\'una altra llengua.</p>') + '<button class="btn" id="t-ca">▶ Provar</button></div>' +
          '<div class="cbox"><h3>Anglès americà (en-US) ' + (vs.en ? '✅' : '❌') + '</h3>' + (vs.enList.length ? '<label>Veu <select id="v-en">' + opts(vs.enList, st.voiceEn) + '</select></label>' : '<p>No s\'ha trobat cap veu en-US.</p>') + '<button class="btn" id="t-en">▶ Provar</button> <button class="btn" id="t-en-s">🐢 Provar lent</button></div></div>' +
          '<p><button class="btn" id="v-refresh">🔄 Tornar a buscar veus</button> <button class="btn primary" id="v-help">❓ Com instal·lar veus a macOS</button></p>' +
          '<p class="muted">La pronunciació depèn de la veu del sistema. La síntesi de veu no pronuncia bé fonemes aïllats; per això l\'aplicació ensenya el so de les lletres amb síl·labes i paraules.</p>';
        const sv = (k, v) => OM.store.change((s) => { s.settings[k] = v; }, { now: true });
        if (U.$('#v-ca', b)) U.$('#v-ca', b).onchange = (e) => { sv('voiceCa', e.target.value); OM.speech.ca('Hola, ' + OM.store.name + '! Sóc en Fumet.'); };
        if (U.$('#v-en', b)) U.$('#v-en', b).onchange = (e) => { sv('voiceEn', e.target.value); OM.speech.en('Hello, ' + OM.store.name + '! My favorite color is purple.'); };
        U.$('#t-ca', b).onclick = () => OM.speech.ca('Hola, ' + OM.store.name + '! Avui aprendrem lletres, números i paraules noves.');
        U.$('#t-en', b).onclick = () => OM.speech.en('Hello, ' + OM.store.name + '! Let\'s play with colors, animals and trucks.');
        U.$('#t-en-s', b).onclick = () => OM.speech.say([{ text: 'elevator, candy, soccer', lang: 'en', slow: true }]);
        U.$('#v-refresh', b).onclick = () => { OM.speech.refresh(); draw(); };
        U.$('#v-help', b).onclick = voiceHelp;
      }

      async function backup(b) {
        const s = OM.store.state, sm = OM.store.storage;
        const snaps = await sm.listSnapshots();
        const est = await sm.estimate();
        b.innerHTML = '<h2>Còpies de seguretat</h2>' +
          '<div class="kpis">' + kpi('Magatzem principal', sm.primary + (sm.ls.ok ? ' + mirall localStorage' : '')) + kpi('Emmagatzematge persistent', sm.persisted ? 'Sí' : 'No garantit') +
          kpi('Últim desament', U.fmtDate(sm.lastSaved)) + kpi('Última còpia exportada', s.meta.lastExport ? U.fmtDate(s.meta.lastExport) : '⚠️ Mai') + kpi('Versió de dades', 'v' + s.schemaVersion + ' (app ' + OM.VERSION + ')') + (est ? kpi('Espai utilitzat', (est.usage / 1024).toFixed(0) + ' KB') : '') + '</div>' +
          (!s.meta.lastExport || Date.now() - s.meta.lastExport > 30 * 864e5 ? '<p class="warnbox">Us recomanem exportar una còpia com a mínim un cop al mes i guardar-la fora de l\'ordinador (per exemple, al núvol personal). Esborrar les dades del navegador també esborra el progrés.</p>' : '') +
          '<div class="bkbtns"><button class="btn primary big" id="b-exp">⬇️ Exportar progrés (JSON)</button><button class="btn big" id="b-imp">⬆️ Importar còpia</button><input type="file" id="b-file" accept=".json,application/json" hidden>' +
          '<button class="btn big" id="b-csv">📈 Exportar estadístiques (CSV)</button><button class="btn big" id="b-snap">📸 Crear instantània ara</button></div>' +
          '<h3>Instantànies locals automàtiques</h3><p class="muted small">Es creen en obrir l\'app, després d\'activitats (com a màxim cada 30 min), abans d\'importar, de restablir i de migrar dades. Es conserven les 15 últimes.</p>' +
          '<div class="scroll"><table class="tbl"><thead><tr><th>Data</th><th>Motiu</th><th class="r">Mida</th><th></th></tr></thead><tbody>' +
          (snaps.length ? snaps.map((x) => '<tr><td>' + U.fmtDate(x.t) + '</td><td>' + U.esc(x.reason) + '</td><td class="r">' + (x.size / 1024).toFixed(1) + ' KB</td><td><button class="btn sm" data-snap="' + x.id + '">Restaurar</button></td></tr>').join('') : '<tr><td colspan="4" class="muted">Encara no n\'hi ha.</td></tr>') + '</tbody></table></div>' +
          '<h3>Sincronització al núvol</h3><p class="muted">Aquesta versió funciona només amb dades locals. L\'arquitectura està preparada per afegir una sincronització privada (Supabase o Firebase) amb accés dels pares; vegeu <code>docs/NUVOL.md</code>.</p>' +
          '<h3>Zona perillosa</h3><button class="btn danger" id="b-reset">🗑️ Restablir tot el progrés</button>';
        U.$('#b-exp', b).onclick = async () => {
          const txt = sm.exportBackup(s);
          const name = 'el-mon-de-lona-' + U.dayKey() + '.json';
          const ok = U.download(name, txt, 'application/json');
          OM.store.change((st) => { st.meta.lastExport = Date.now(); }, { now: true });
          OM.ui.toast(ok ? 'Còpia exportada ✔' : 'No s\'ha pogut descarregar');
          if (window.self !== window.top || !ok) await offerText('Còpia de seguretat', txt, name);
          draw();
        };
        U.$('#b-csv', b).onclick = async () => {
          const txt = buildCSV(); const name = 'el-mon-de-lona-estadistiques-' + U.dayKey() + '.csv';
          const ok = U.download(name, txt, 'text/csv;charset=utf-8');
          OM.ui.toast(ok ? 'CSV exportat ✔' : 'No s\'ha pogut descarregar');
          if (window.self !== window.top || !ok) await offerText('Estadístiques (CSV)', txt, name);
        };
        U.$('#b-imp', b).onclick = () => U.$('#b-file', b).click();
        U.$('#b-file', b).onchange = async (e) => {
          const f = e.target.files[0]; if (!f) return;
          if (f.size > 20 * 1024 * 1024) return OM.ui.toast('El fitxer és massa gran');
          const text = await f.text();
          let parsed;
          try { parsed = sm.parseBackup(text); } catch (err) { await OM.ui.modal({ title: '❌ No s\'ha pogut importar', html: '<p>' + U.esc(err.message) + '</p>' }); return; }
          const ps = parsed.state;
          const ok = await OM.ui.modal({ title: 'Importar còpia?', html: '<p>Nom: <b>' + U.esc(ps.profile.name) + '</b><br>Activitats: <b>' + ps.history.length + '</b> · Estrelles: <b>' + ps.wallet.stars + '</b><br>Creada: ' + U.fmtDate(ps.createdAt) + ' · Desada: ' + U.fmtDate(ps.updatedAt) + '</p>' + (parsed.warnings.length ? '<p class="warnbox">' + parsed.warnings.map(U.esc).join('<br>') + '</p>' : '') + '<p>El progrés actual es substituirà. Abans es desarà una instantània per poder tornar enrere.</p>', buttons: [{ label: 'Cancel·lar', value: false }, { label: 'Importar', value: true, cls: 'primary' }], cancelValue: false });
          if (!ok) return;
          await OM.store.replace(ps, 'importació');
          OM.ui.toast('Còpia importada ✔');
          draw();
        };
        U.$('#b-snap', b).onclick = async () => { await OM.store.snapshot('manual'); OM.ui.toast('Instantània creada ✔'); draw(); };
        U.$$('[data-snap]', b).forEach((x) => {
          x.onclick = async () => {
            const ok = await OM.ui.modal({ title: 'Restaurar instantània?', html: '<p>El progrés actual es substituirà per aquesta instantània (abans se\'n desarà una del moment actual).</p>', buttons: [{ label: 'Cancel·lar', value: false }, { label: 'Restaurar', value: true, cls: 'primary' }], cancelValue: false });
            if (!ok) return;
            try { const st = await sm.restoreSnapshot(+x.dataset.snap); await OM.store.replace(st, 'restauració'); OM.ui.toast('Restaurat ✔'); draw(); }
            catch (err) { OM.ui.modal({ title: 'Error', html: '<p>' + U.esc(err.message) + '</p>' }); }
          };
        });
        U.$('#b-reset', b).onclick = async () => {
          const ok = await OM.ui.modal({ title: '⚠️ Restablir el progrés', html: '<p>S\'esborraran estrelles, monedes, nivells, historial i compres. La configuració i el nom es mantindran. Abans es desarà una instantània.</p><p>Escriviu <b>ESBORRAR</b> per confirmar:</p><input id="reset-in" autocomplete="off">', buttons: [{ label: 'Cancel·lar', value: false }, { label: 'Restablir', value: true, cls: 'danger' }], cancelValue: false });
          if (!ok || String((OM.ui.modalValues || {})['reset-in'] || '').trim().toUpperCase() !== 'ESBORRAR') { if (ok) OM.ui.toast('No s\'ha restablert: cal escriure ESBORRAR'); return; }
          const fresh = OM.schema.defaultState();
          fresh.settings = U.clone(s.settings); fresh.profile = U.clone(s.profile); fresh.meta.lastExport = s.meta.lastExport;
          await OM.store.replace(fresh, 'restabliment');
          OM.ui.toast('Progrés restablert');
          draw();
        };
      }

      function about(b) {
        b.innerHTML = '<h2>Privacitat i seguretat</h2><ul class="plist">' +
          '<li>Tot el progrés es desa <b>només en aquest navegador</b> (IndexedDB i localStorage). No s\'envia a cap servidor.</li>' +
          '<li>No hi ha publicitat, rastrejadors, analítica externa, compres, subscripcions ni funcions socials.</li>' +
          '<li>No es demana cap dada personal més enllà del nom, que podeu canviar.</li>' +
          '<li>La veu de la nena no es grava ni es desa. El reconeixement de veu és opcional i està desactivat per defecte (vegeu Configuració).</li>' +
          '<li>Les tipografies i tots els recursos són locals: l\'aplicació no fa peticions a tercers.</li>' +
          '<li>El PIN és una barrera infantil, no una protecció de seguretat.</li>' +
          '<li>Les dades d\'aprenentatge només sortiran del dispositiu si exporteu una còpia o si en el futur activeu explícitament una sincronització privada.</li></ul>' +
          '<p class="muted">El món de l\'Ona · versió ' + OM.VERSION + ' · esquema de dades v' + OM.schema.SCHEMA_VERSION + '</p>';
      }

      draw();
      return {};
    },
  };

  OM.parents = { askPin, voiceHelp, buildCSV };
})();
