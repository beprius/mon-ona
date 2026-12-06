/* Generadors del món de la gent i els llocs (v2.6, 1r–2n). Reaprofiten choice, sort, pairs i build (vinyetes i tren).
 * Textos bilingües amb OM.L; noms de mesos en català com a contingut fix. Nivells 1..5 del motor adaptatiu. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const S = () => OM.content.society;
  const T = (c, e) => OM.L(c, e);
  const isEn = () => OM.isEn();
  const emo = (e) => V.emo(e);
  const big = (e) => '<span class="emo" aria-hidden="true" style="font-size:clamp(64px, 12vh, 110px)">' + e + '</span>';
  const tx = (o) => (isEn() ? o.en : o.ca);
  const G = {};

  function fresh(ctx, list, tag) {
    const f = list.filter((x) => !ctx.used.has(tag + ':' + (x.ca || x.e || JSON.stringify(x))));
    const it = U.pick(f.length ? f : list);
    ctx.used.add(tag + ':' + (it.ca || it.e || JSON.stringify(it)));
    return it;
  }
  const lbl = (e, ca, en) => '<span class="bin-lbl"><span class="emo">' + e + '</span><b>' + U.esc(OM.Lt(ca, en)) + '</b></span>';
  const card = (e, txt) => '<span class="effect"><span class="emo">' + e + '</span><small>' + U.esc(txt) + '</small></span>';
  const picOpt = (value, e, txt, say) => ({ value, html: card(e, txt), say: say ? [say] : undefined });
  // Contraccions catalanes: «de el» → «del», «a el» → «al».
  const dc = (s) => s.replace(/\bde el /g, 'del ').replace(/\ba el /g, 'al ');
  const nOpts = (L) => [2, 3, 3, 4, 4][L - 1];
  function choiceOf(ctx, list, tag, L) {
    const t = fresh(ctx, list, tag);
    return { t, opts: U.shuffle([t].concat(U.sample(list.filter((x) => x !== t && x.e !== t.e), nOpts(L) - 1))) };
  }
  function sortEx(list, binOf, bins, n, say, hint, praise) {
    const keys = Object.keys(bins);
    const per = Math.max(1, Math.floor(n / keys.length));
    let pick = [];
    keys.forEach((k) => { pick = pick.concat(U.sample(list.filter((x) => binOf(x) === k), per)); });
    return {
      kind: 'sort', bins: keys.map((k) => ({ key: k, html: lbl(bins[k][0], bins[k][1], bins[k][2]) })),
      items: U.shuffle(pick).map((x) => ({ html: card(x.e, tx(x)), bin: binOf(x), say: [T(x.ca, x.en)] })),
      say: [say], hint: [hint], praise: [praise],
    };
  }

  /* ---------- La família ---------- */
  G['so.family'] = (ctx) => {
    const L = ctx.level;
    const f = fresh(ctx, S().family, 'fa');
    const opts = U.shuffle([f.a].concat(U.sample(S().kin.filter((k) => k.ca !== f.a.ca), nOpts(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T(f.q[0], f.q[1])], prompt: { html: '<div class="bigq">👨‍👩‍👧‍👦</div>' },
      options: opts.map((k) => picOpt(k.ca, k.e, tx(k), T(k.ca, k.en))), answer: f.a.ca,
      hint: [T('Pensa en la teva família. Qui és qui?', 'Think about your own family. Who is who?')], praise: [T('Sí, ' + f.a.ca + '!', 'Yes, ' + f.a.en + '!')],
    };
  };

  /* ---------- Els oficis ---------- */
  G['so.jobs'] = (ctx) => {
    const L = ctx.level, J = S().jobs;
    if (L >= 4 || ctx.unit.mode === 'tools') {
      const ps = U.sample(J, [3, 3, 3, 4, 5][L - 1]);
      return {
        kind: 'pairs', left: ps.map((p, i) => ({ key: 'k' + i, html: card(p.e, tx(p)) })), right: U.shuffle(ps.map((p, i) => ({ key: 'k' + i, html: card(p.tool[0], OM.Lt(p.tool[1], p.tool[2])) }))),
        say: [T('Uneix cada ofici amb el que fa servir per treballar.', 'Match each job with what they use at work.')],
        hint: [T('Imagina la persona treballant. Què té a les mans?', 'Imagine the person working. What is in their hands?')], praise: [T('Coneixes molts oficis!', 'You know lots of jobs!')],
      };
    }
    const { t, opts } = choiceOf(ctx, J, 'jb', L);
    return {
      kind: 'choice', layout: 'row', say: [T('Qui ' + t.job[0] + '?', 'Who ' + t.job[1] + '?')], prompt: { html: '' },
      options: opts.map((x) => picOpt(x.ca, x.e, tx(x), T(x.ca, x.en))), answer: t.ca,
      hint: [T('Pensa on treballa cada persona.', 'Think about where each person works.')], praise: [T('Sí, ' + t.ca + ' ' + t.job[0] + '.', 'Yes, ' + t.en + ' ' + t.job[1] + '.')],
    };
  };

  /* ---------- El barri ---------- */
  G['so.places'] = (ctx) => {
    const L = ctx.level;
    const { t, opts } = choiceOf(ctx, S().places, 'pc', L);
    return {
      kind: 'choice', layout: 'row', say: [T('On anem ' + t.do[0] + '?', 'Where do we go ' + t.do[1] + '?')], prompt: { html: '' },
      options: opts.map((x) => picOpt(x.ca, x.e, tx(x), T(x.ca, x.en))), answer: t.ca,
      hint: [T('Quin lloc del barri és?', 'Which place in the neighborhood is it?')], praise: [T(dc('Sí, a ' + t.ca + '!'), 'Yes, ' + t.en + '!')],
    };
  };

  /* ---------- Senyals i normes del carrer ---------- */
  G['so.signs'] = (ctx) => {
    const L = ctx.level;
    if (L >= 3 && Math.random() < 0.5) {
      return sortEx(S().street, (x) => (x.ok ? 'y' : 'n'), { y: ['👍', 'Ho fem bé', 'Safe and kind'], n: ['👎', 'No s\'ha de fer', 'Not OK'] }, [4, 4, 6, 6, 8][L - 1],
        T('Pel carrer: què fem bé i què no s\'ha de fer?', 'Out on the street: what is safe and what is not OK?'),
        T('Pensa: és segur? Cuida el carrer i les persones?', 'Think: is it safe? Does it take care of the street and people?'),
        T('Ja saps anar pel carrer!', 'You know how to stay safe on the street!'));
    }
    const { t, opts } = choiceOf(ctx, S().signs, 'sg', L);
    return {
      kind: 'choice', layout: 'row', say: [T(t.means[0] + ' Quin senyal és?', t.means[1] + ' Which sign is it?')], prompt: { html: '' },
      options: opts.map((x) => ({ value: x.e, html: '<span class="opt-pic">' + emo(x.e) + '</span>', say: [T(x.ca, x.en)] })), answer: t.e,
      hint: [T('Fixa\'t en els colors i en els dibuixos del senyal.', 'Look at the colors and pictures on the sign.')], praise: [T('Sí, ' + t.ca + '. ' + t.means[0], 'Yes, ' + t.en + '. ' + t.means[1])],
    };
  };

  /* ---------- Els transports ---------- */
  G['so.transport'] = (ctx) => {
    const L = ctx.level, TR = S().transport;
    if (ctx.unit.mode === 'public' || L >= 5) {
      return sortEx(TR, (x) => (x.pub ? 'p' : 'o'), { p: ['🎫', 'Transport públic', 'Public transportation'], o: ['🔑', 'Transport privat', 'Private transportation'] }, [6, 6, 6, 8, 8][L - 1],
        T('El transport públic el pot agafar tothom pagant un bitllet. Posa cada transport a la seva caixa.', 'Anyone can ride public transportation with a ticket. Put each one in its box.'),
        T('L\'autobús, el tren i el metro són públics. El cotxe i la bici de casa són privats.', 'Buses, trains and the subway are public. The family car and your bike are private.'),
        T('Molt bé!', 'Well done!'));
    }
    const W = S().ways;
    return sortEx(TR, (x) => x.way, L <= 1 ? { land: W.land, air: W.air } : W, [4, 6, 6, 8, 8][L - 1],
      T('Per on va cada transport? Per terra, per mar o per l\'aire?', 'Where does each one go? On land, on water or in the air?'),
      T('Toca cada dibuix per escoltar el nom.', 'Click each picture to hear its name.'), T('Bon viatge!', 'Have a good trip!'));
  };

  /* ---------- El pas del temps ---------- */
  G['so.past'] = (ctx) => {
    const L = ctx.level, P = S().past;
    if (L >= 3) {
      const ps = U.sample(P, L === 3 ? 3 : 4);
      const items = []; ps.forEach((p) => { items.push(Object.assign({ k: 'b' }, p[0])); items.push(Object.assign({ k: 'a' }, p[1])); });
      return {
        kind: 'sort', bins: [{ key: 'b', html: lbl('⏳', 'Abans', 'Long ago') }, { key: 'a', html: lbl('🆕', 'Ara', 'Today') }],
        items: U.shuffle(items).map((x) => ({ html: card(x.e, tx(x)), bin: x.k, say: [T(x.ca, x.en)] })),
        say: [T('Què es feia servir fa molts anys i què fem servir ara?', 'What did people use long ago and what do we use today?')],
        hint: [T('Els avis dels teus avis no tenien electricitat ni mòbils.', 'Your great-great-grandparents had no electricity or phones.')], praise: [T('Ets una persona que coneix la història!', 'You know your history!')],
      };
    }
    const p = fresh(ctx, P, 'ps');
    const old = Math.random() < 0.5;
    const t = old ? p[0] : p[1];
    return {
      kind: 'choice', layout: 'row', say: [old ? T('Quin es feia servir fa molts anys?', 'Which one did people use long ago?') : T('Quin fem servir ara?', 'Which one do we use today?')], prompt: { html: '' },
      options: U.shuffle(p.slice()).map((x) => picOpt(x.ca, x.e, tx(x), T(x.ca, x.en))), answer: t.ca,
      hint: [T('Què tens a casa teva?', 'What do you have at home?')], praise: [T('Sí, ' + t.ca + '.', 'Yes, ' + t.en + '.')],
    };
  };
  G['so.life'] = (ctx) => {
    const L = ctx.level, LS = S().lifeStages;
    const n = [3, 3, 4, 5, 5][L - 1];
    const steps = n === 5 ? LS : n === 4 ? [LS[0], LS[1], LS[3], LS[4]] : [LS[0], LS[2], LS[4]];
    const keys = steps.map((_, i) => 's' + i);
    let order = U.shuffle(keys.map((_, i) => i)); if (order.every((v, i) => v === i)) order.reverse();
    return {
      kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((i) => keys[i]), tilesHtml: order.map((i) => card(steps[i].e, tx(steps[i]))),
      say: [T('Les persones creixem. Ordena de més petit a més gran.', 'People grow up. Put them in order from youngest to oldest.')],
      hint: [T('Primer som nadons...', 'First we are babies...')], praise: [T('Així és la vida!', 'That is how life goes!')],
    };
  };
  G['so.months'] = (ctx) => {
    const L = ctx.level, M = S().months;
    const ca = (t) => ({ text: t, lang: 'ca' });
    if (L >= 4) {
      const s = U.rand(0, 8), seq = M.slice(s, s + (L === 4 ? 3 : 4));
      return {
        kind: 'build', style: 'train', lang: 'ca', joiner: ' ', target: seq.map((d) => OM.text.ca(d)), tiles: U.shuffle(seq.map((d) => OM.text.ca(d))), sayTiles: true,
        say: [T('Ordena els mesos de l\'any. Comença pel', 'Put the months in order. Start with'), ca(seq[0])], prompt: { html: '' },
        hint: [T('Digues els mesos en veu alta:', 'Say the months out loud:'), ca(M.join(', '))],
      };
    }
    const after = L === 1 || Math.random() < 0.5;
    const j = after ? U.rand(0, 10) : U.rand(1, 11);
    const ans = M[after ? j + 1 : j - 1];
    const opts = U.shuffle([ans].concat(U.sample(M.filter((m) => m !== ans), L === 1 ? 2 : 3)));
    return {
      kind: 'choice', layout: 'grid', say: [after ? T('Quin mes ve després de', 'Which month comes after') : T('Quin mes va abans de', 'Which month comes before'), ca(M[j])], prompt: { html: '<div class="bigq">🗓️</div>' },
      options: opts.map((m) => ({ value: m, html: '<span class="letter syl" style="font-size:clamp(18px, 4.4vw, 38px)">' + U.esc(OM.text.ca(m)) + '</span>', say: [ca(m)] })), answer: ans,
      hint: [T('Digues els mesos en ordre:', 'Say the months in order:'), ca(M.join(', '))], praise: [ca(ans)],
    };
  };

  /* ---------- Festes i tradicions ---------- */
  G['so.festes'] = (ctx) => {
    const L = ctx.level, F = S().festes, M = S().months;
    const { t, opts } = choiceOf(ctx, F, 'fs', L);
    if (L >= 4 && Math.random() < 0.5) {
      const ans = M[t.m];
      const mo = U.shuffle([ans].concat(U.sample(M.filter((m) => m !== ans), 3)));
      return {
        kind: 'choice', layout: 'grid', say: [T('En quin mes celebrem ' + t.ca + '?', 'In which month do we celebrate ' + t.en + '?')], prompt: { html: '<div class="bigq">' + big(t.e) + '</div>' },
        options: mo.map((m) => ({ value: m, html: '<span class="letter syl" style="font-size:clamp(18px, 4.4vw, 38px)">' + U.esc(OM.text.ca(m)) + '</span>', say: [{ text: m, lang: 'ca' }] })), answer: ans,
        hint: [T('Pensa-hi: ' + t.what[0] + '. Fa fred o fa calor?', 'Think: ' + t.what[1] + '. Is it cold or hot?')], praise: [T('Celebrem ' + t.ca + ' al ' + (/^[aeiou]/.test(ans) ? 'mes d\'' : 'mes de ') + ans + '.', 'We celebrate ' + t.en + ' in ' + ans + '.')],
      };
    }
    return {
      kind: 'choice', layout: 'row', say: [T('Quina festa és? ' + U.cap(t.what[0]) + '.', 'Which celebration is it? ' + U.cap(t.what[1]) + '.')], prompt: { html: '' },
      options: opts.map((x) => picOpt(x.ca, x.e, tx(x), T(x.ca, x.en))), answer: t.ca,
      hint: [T('Pensa en què fem a cada festa.', 'Think about what we do at each celebration.')], praise: [T('Sí, ' + t.ca + '!', 'Yes, ' + t.en + '!')],
    };
  };

  /* ---------- Paisatges ---------- */
  G['so.landscape'] = (ctx) => {
    const L = ctx.level;
    if (ctx.unit.mode === 'natural' || L >= 4) {
      return sortEx(S().landscape, (x) => (x.nat ? 'n' : 'h'), { n: ['🌿', 'Natural', 'Natural'], h: ['🧱', 'Fet per les persones', 'Made by people'] }, [4, 4, 6, 6, 8][L - 1],
        T('Què és natural i què han fet les persones?', 'What is natural and what was made by people?'),
        T('Les muntanyes, els rius i el mar ja hi eren. Les cases i els ponts els hem construït nosaltres.', 'Mountains, rivers and the sea were already there. People built houses and bridges.'),
        T('Molt bé!', 'Well done!'));
    }
    const SC = S().sceneries;
    const s = fresh(ctx, SC, 'sc');
    const th = U.pick(s.has);
    const opts = U.shuffle([s].concat(U.sample(SC.filter((x) => x !== s), nOpts(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T('On hi trobem ' + th[1] + '?', 'Where do we find ' + th[2] + '?')], prompt: { html: '<div class="bigq">' + big(th[0]) + '</div>' },
      options: opts.map((x) => picOpt(x.ca, x.e, tx(x), T(x.ca, x.en))), answer: s.ca,
      hint: [T('Imagina que hi vas d\'excursió.', 'Imagine going there on a trip.')], praise: [T(dc('Sí, a ' + s.ca + '!'), 'Yes, in ' + s.en + '!')],
    };
  };

  /* ---------- El plànol ---------- */
  const DIRS = { up: ['a dalt de', 'above'], down: ['a sota de', 'below'], left: ['a l\'esquerra de', 'to the left of'], right: ['a la dreta de', 'to the right of'] };
  G['so.map'] = (ctx) => {
    const L = ctx.level;
    const icons = U.sample(S().mapIcons, 9);
    const r = U.rand(0, 2), c = U.rand(0, 2);
    const ref = icons[r * 3 + c];
    const avail = Object.keys(DIRS).filter((d) => (d === 'up' ? r > 0 : d === 'down' ? r < 2 : d === 'left' ? c > 0 : c < 2)).filter((d) => L >= 3 || d === 'up' || d === 'down');
    const d = U.pick(avail.length ? avail : Object.keys(DIRS).filter((x) => (x === 'up' ? r > 0 : x === 'down' ? r < 2 : x === 'left' ? c > 0 : c < 2)));
    const tr = r + (d === 'up' ? -1 : d === 'down' ? 1 : 0), tc = c + (d === 'left' ? -1 : d === 'right' ? 1 : 0);
    const target = icons[tr * 3 + tc];
    const grid = '<div style="display:grid;grid-template-columns:repeat(3,auto);gap:10px;padding:14px;border-radius:22px;background:#ecfccb;box-shadow:var(--shadow)">' +
      icons.map((x) => '<span class="emo" style="font-size:54px" aria-hidden="true">' + x.e + '</span>').join('') + '</div>';
    const opts = U.shuffle([target].concat(U.sample(icons.filter((x) => x !== target), nOpts(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T(dc('Mira el plànol del barri. Què hi ha ' + DIRS[d][0] + ' ' + ref.ca + '?'), 'Look at the neighborhood map. What is ' + DIRS[d][1] + ' ' + ref.en + '?')],
      prompt: { html: grid }, options: opts.map((x) => ({ value: x.e, html: '<span class="opt-pic">' + emo(x.e) + '</span>', say: [T(x.ca, x.en)] })), answer: target.e,
      hint: [T(dc('Troba primer ' + ref.ca) + ' al plànol i després mira ' + DIRS[d][0].replace(/ de$/, '') + '.', 'First find ' + ref.en + ' on the map, then look ' + DIRS[d][1].replace(/ of$/, '') + '.')],
      praise: [T('Sí, ' + target.ca + '!', 'Yes, ' + target.en + '!')],
    };
  };

  Object.assign(OM.gen, G);
})();
