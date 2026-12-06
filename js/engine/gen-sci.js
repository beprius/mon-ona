/* Generadors del món de la ciència (v2.6, I5–2n). Reaprofiten els components choice, sort, pairs i build (vinyetes).
 * Textos bilingües amb OM.L (en Marrac parla en l'idioma triat pels pares). Nivells 1..5 del motor adaptatiu. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const S = () => OM.content.science;
  const T = (c, e) => OM.L(c, e);
  const isEn = () => OM.isEn();
  const emo = (e) => V.emo(e);
  const big = (e) => '<span class="emo" aria-hidden="true" style="font-size:clamp(64px, 12vh, 110px)">' + e + '</span>';
  const tx = (o) => (isEn() ? o.en : o.ca);
  const G = {};

  /** Tria un element que no hagi sortit en aquesta sessió (si n'hi ha). */
  function fresh(ctx, list, tag) {
    const f = list.filter((x) => !ctx.used.has(tag + ':' + (x.ca || x.e)));
    const it = U.pick(f.length ? f : list);
    ctx.used.add(tag + ':' + (it.ca || it.e));
    return it;
  }
  const lbl = (e, ca, en) => '<span class="bin-lbl"><span class="emo">' + e + '</span><b>' + U.esc(OM.Lt(ca, en)) + '</b></span>';
  const card = (e, txt) => '<span class="effect"><span class="emo">' + e + '</span><small>' + U.esc(txt) + '</small></span>';
  const picOpt = (value, e, txt, say) => ({ value, html: card(e, txt), say: say ? [say] : undefined });
  /** Classificació genèrica: n elements repartits entre les caixes. */
  function sortEx(list, binOf, bins, n, say, hint, praise) {
    const keys = Object.keys(bins);
    const per = Math.max(1, Math.floor(n / keys.length));
    let pick = [];
    keys.forEach((k) => { pick = pick.concat(U.sample(list.filter((x) => binOf(x) === k), per)); });
    pick = U.shuffle(pick);
    return {
      kind: 'sort', bins: keys.map((k) => ({ key: k, html: lbl(bins[k][0], bins[k][1], bins[k][2]) })),
      items: pick.map((x) => ({ html: card(x.e, tx(x)), bin: binOf(x), say: [T(x.ca, x.en)] })),
      say: [say], hint: [hint], praise: [praise],
    };
  }

  /* ---------- Viu o no viu ---------- */
  G['sc.living'] = (ctx) => {
    const L = ctx.level;
    if (L <= 2) {
      const yes = U.sample(S().living.filter((x) => x.alive), 1)[0];
      const no = U.sample(S().living.filter((x) => !x.alive), L === 1 ? 1 : 2);
      const opts = U.shuffle([yes].concat(no));
      return {
        kind: 'choice', layout: 'row', say: [T('Quin és un ésser viu? Neix, creix, s\'alimenta i es reprodueix.', 'Which one is a living thing? It is born, grows, eats and has babies.')], prompt: { html: '' },
        options: opts.map((x) => picOpt(x.e, x.e, tx(x), T(x.ca, x.en))), answer: yes.e,
        hint: [T('Pensa: creix? Menja o beu aigua?', 'Think: does it grow? Does it eat or drink water?')], praise: [T('Sí, ' + yes.ca + ' és un ésser viu.', 'Yes, ' + yes.en + ' is a living thing.')],
      };
    }
    return sortEx(S().living, (x) => (x.alive ? 'y' : 'n'), { y: ['🌱', 'És viu', 'Living'], n: ['🪨', 'No és viu', 'Not living'] }, [4, 4, 6, 6, 8][L - 1],
      T('Posa cada cosa a la seva caixa: és un ésser viu o no?', 'Put each thing in its box: is it a living thing or not?'),
      T('Els éssers vius neixen, creixen, s\'alimenten i es moren. Les plantes també són vives!', 'Living things are born, grow, eat and die. Plants are alive too!'),
      T('Molt bé, ja distingeixes els éssers vius!', 'Great, you can tell living things apart!'));
  };

  /* ---------- Com són els animals ---------- */
  G['sc.animals'] = (ctx) => {
    const L = ctx.level, A = S().animals;
    const mode = ctx.unit.mode || (L <= 2 ? 'move' : L === 3 ? 'skin' : U.pick(['move', 'skin', 'food']));
    if (mode === 'egg') {
      return sortEx(A, (x) => (x.egg ? 'egg' : 'mom'), { egg: ['🥚', 'Neix d\'un ou', 'Hatches from an egg'], mom: ['🤱', 'Neix de la mare', 'Born from its mother'] }, [4, 4, 6, 6, 8][L - 1],
        T('Com neixen aquests animals? D\'un ou o de la panxa de la mare?', 'How are these animals born? From an egg or from their mother\'s belly?'),
        T('Els ocells, els peixos i els rèptils neixen d\'un ou. El gos i el gat, de la mare.', 'Birds, fish and reptiles hatch from eggs. Dogs and cats are born from their mother.'),
        T('Ara ja saps com neixen!', 'Now you know how they are born!'));
    }
    const map = { move: S().moves, skin: S().skins, food: S().foods }[mode];
    const pool = A.filter((x) => x[mode]);
    if (L <= 2 || mode === 'food' && L <= 4) {
      const a = fresh(ctx, pool, 'an' + mode);
      const keys = Object.keys(map);
      const opts = L === 1 ? U.shuffle([a[mode]].concat(U.sample(keys.filter((k) => k !== a[mode]), 1))) : U.shuffle(keys);
      const q = { move: ['Com es mou ' + a.ca + '?', 'How does ' + a.en + ' move?'], skin: ['Què cobreix el cos de' + (/^el /.test(a.ca) ? 'l ' + a.ca.slice(3) : ' ' + a.ca) + '?', 'What covers the body of ' + a.en + '?'], food: ['Què menja ' + a.ca + '?', 'What does ' + a.en + ' eat?'] }[mode];
      return {
        kind: 'choice', layout: 'row', say: [T(q[0], q[1])], prompt: { html: '<div class="bigq">' + big(a.e) + '</div>' },
        options: opts.map((k) => picOpt(k, map[k][0], OM.Lt(map[k][1], map[k][2]), T(map[k][1], map[k][2]))), answer: a[mode],
        hint: [T('Imagina ' + a.ca + ' al seu lloc: a terra, a l\'aigua o a l\'aire?', 'Imagine ' + a.en + ' where it lives: on land, in water or in the air?')],
        praise: [T(map[a[mode]][1] + '! Molt bé.', map[a[mode]][2] + '! Well done.')],
      };
    }
    const keys = Object.keys(map).filter((k) => pool.filter((x) => x[mode] === k).length >= 2);
    const bins = {}; keys.slice(0, L >= 5 ? 4 : 3).forEach((k) => { bins[k] = map[k]; });
    return sortEx(pool.filter((x) => bins[x[mode]]), (x) => x[mode], bins, [6, 6, 6, 8, 8][L - 1],
      { move: T('Com es mou cada animal? Posa\'l a la seva caixa.', 'How does each animal move? Put it in its box.'), skin: T('Pèl, plomes o escates? Posa cada animal a la seva caixa.', 'Fur, feathers or scales? Put each animal in its box.'), food: T('Què menja cada animal? Posa\'l a la seva caixa.', 'What does each animal eat? Put it in its box.') }[mode],
      T('Toca cada animal per escoltar el seu nom i pensa com és.', 'Click each animal to hear its name and think about what it is like.'),
      T('Ets una persona experta en animals!', 'You are an animal expert!'));
  };

  /* ---------- La planta ---------- */
  const PLANT = { root: [80, 205], stem: [80, 135], leaf: [118, 112], flower: [80, 42], fruit: [38, 92] };
  function plantSvg(mark) {
    const m = mark ? PLANT[mark] : null;
    return '<svg viewBox="0 0 160 240" width="190" height="285" aria-hidden="true">' +
      '<rect x="0" y="180" width="160" height="60" rx="10" fill="#a16207"/>' +
      '<path d="M80 182 L80 228 M80 192 L58 220 M80 192 L104 222 M80 204 L66 234 M80 204 L96 236" stroke="#fde68a" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M80 182 L80 60" stroke="#16a34a" stroke-width="9" stroke-linecap="round"/>' +
      '<ellipse cx="118" cy="112" rx="30" ry="14" fill="#22c55e" transform="rotate(-25 118 112)"/><ellipse cx="44" cy="140" rx="28" ry="12" fill="#22c55e" transform="rotate(25 44 140)"/>' +
      '<path d="M80 120 L48 96" stroke="#16a34a" stroke-width="5"/><circle cx="38" cy="92" r="15" fill="#ef4444"/>' +
      [0, 72, 144, 216, 288].map((r) => '<ellipse cx="80" cy="26" rx="10" ry="18" fill="#f472b6" transform="rotate(' + r + ' 80 42)"/>').join('') +
      '<circle cx="80" cy="42" r="10" fill="#facc15"/>' +
      (m ? '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="30" fill="none" stroke="#7c3aed" stroke-width="6" stroke-dasharray="8 6"/>' : '') + '</svg>';
  }
  G['sc.plant'] = (ctx) => {
    const L = ctx.level, P = S().plantParts;
    const t = fresh(ctx, P, 'pl');
    const opts = U.shuffle([t].concat(U.sample(P.filter((p) => p !== t), L === 1 ? 1 : L <= 3 ? 2 : 3)));
    const askJob = L >= 4 && Math.random() < 0.5;
    return {
      kind: 'choice', layout: 'row',
      say: [askJob ? T('Quina part de la planta fa aquesta feina? ' + t.job[0], 'Which part of the plant does this job? ' + t.job[1]) : T('Com es diu la part de la planta que té el cercle?', 'What is the name of the plant part inside the circle?')],
      prompt: { html: '<div class="bigq">' + plantSvg(askJob ? null : t.e) + '</div>' },
      options: opts.map((p) => ({ value: p.e, html: '<span class="letter syl">' + U.esc(OM.Lt(p.ca, p.en)) + '</span>', say: [T(p.ca, p.en)] })), answer: t.e,
      hint: [T(t.job[0], t.job[1])], praise: [T('Sí, és ' + t.ca + '. ' + t.job[0], 'Yes, it is ' + t.en + '. ' + t.job[1])],
    };
  };
  G['sc.needs'] = (ctx) => sortEx(S().plantNeeds, (x) => (x.need ? 'y' : 'n'), { y: ['🌱', 'La planta ho necessita', 'Plants need it'], n: ['🚫', 'No li cal', 'Not needed'] }, [4, 4, 6, 6, 8][ctx.level - 1],
    T('Què necessita una planta per créixer? Posa cada cosa a la seva caixa.', 'What does a plant need to grow? Put each thing in its box.'),
    T('Les plantes necessiten aigua, llum, aire i terra.', 'Plants need water, light, air and soil.'),
    T('Ja saps cuidar les plantes!', 'You know how to take care of plants!'));

  /* ---------- Els sentits ---------- */
  G['sc.senses'] = (ctx) => {
    const L = ctx.level, SE = S().senses;
    const s = fresh(ctx, SE, 'se');
    const act = U.pick(s.acts);
    const opts = U.shuffle([s].concat(U.sample(SE.filter((x) => x !== s), L === 1 ? 1 : L <= 3 ? 2 : 4)));
    return {
      kind: 'choice', layout: 'row', say: [T('Quin sentit fem servir per ' + act[1] + '?', 'Which sense do we use to ' + act[2] + '?')],
      prompt: { html: '<div class="bigq">' + big(act[0]) + '</div>' },
      options: opts.map((x) => picOpt(x.e, x.e, OM.Lt(x.ca, x.en), T(x.ca + ', amb ' + x.org[0], x.en + ', with ' + x.org[1]))), answer: s.e,
      hint: [T('Quina part del cos hi fem servir?', 'Which part of the body do we use?')],
      praise: [T('Sí! ' + U.cap(s.ca) + ', amb ' + s.org[0] + '.', 'Yes! ' + U.cap(s.en) + ', with ' + s.org[1] + '.')],
    };
  };

  /* ---------- Cicles de vida (ordenar) ---------- */
  G['sc.cycle'] = (ctx) => {
    const L = ctx.level;
    const c = fresh(ctx, S().cycles, 'cy');
    const n = L <= 2 ? 3 : 4;
    const steps = n === 4 ? c.steps : [c.steps[0], c.steps[1], c.steps[3]];
    const keys = steps.map((_, i) => 's' + i);
    let order = U.shuffle(keys.map((_, i) => i)); if (order.every((v, i) => v === i)) order.reverse();
    return {
      kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((i) => keys[i]), tilesHtml: order.map((i) => card(steps[i].e, tx(steps[i]))),
      say: [T('Com creix ' + c.ca + '? Ordena els dibuixos de petit a gran.', 'How does ' + c.en + ' grow? Put the pictures in order from small to big.')],
      hint: [T('Què hi ha al principi de tot?', 'What comes at the very beginning?')], praise: [T('Has ordenat el cicle de vida!', 'You put the life cycle in order!')],
    };
  };

  /* ---------- Estacions, temps i dia/nit ---------- */
  G['sc.seasons'] = (ctx) => {
    const L = ctx.level, SS = S().seasons;
    const s = fresh(ctx, SS, 'ss');
    const th = U.pick(s.things);
    const opts = L === 1 ? U.shuffle([s].concat(U.sample(SS.filter((x) => x !== s), 1))) : U.shuffle(SS.slice());
    return {
      kind: 'choice', layout: 'row', say: [T('En quina estació ' + th[1] + '?', 'When ' + th[2] + ', which season is it?')],
      prompt: { html: '<div class="bigq">' + big(th[0]) + '</div>' },
      options: opts.map((x) => picOpt(x.e, x.e, OM.Lt(U.cap(x.ca.replace(/^(la |l')/, '')), U.cap(x.en)), T(x.ca, x.en))), answer: s.e,
      hint: [T('Fa fred o fa calor? Pensa en les flors i en les fulles.', 'Is it cold or hot? Think about flowers and leaves.')], praise: [T('Sí, a ' + s.ca + '!', 'Yes, in ' + s.en + '!')],
    };
  };
  G['sc.weather'] = (ctx) => {
    const L = ctx.level, W = S().weather;
    if (L >= 4) {
      const dn = S().dayNight;
      let items = []; dn.forEach((d, k) => { items = items.concat(U.sample(d.items, L === 4 ? 2 : 3).map((x) => ({ e: x[0], ca: x[1], en: x[2], k: 'k' + k }))); });
      return {
        kind: 'sort', bins: dn.map((d, k) => ({ key: 'k' + k, html: lbl(d.e, U.cap(d.ca), U.cap(d.en)) })),
        items: U.shuffle(items).map((x) => ({ html: card(x.e, tx(x)), bin: x.k, say: [T(x.ca, x.en)] })),
        say: [T('Què passa de dia i què passa de nit?', 'What happens in the daytime and what happens at night?')],
        hint: [T('De nit és fosc i surten la lluna i les estrelles.', 'At night it is dark and the moon and stars come out.')], praise: [T('Molt bé!', 'Well done!')],
      };
    }
    const w = fresh(ctx, W, 'we');
    const askWear = L === 3 || (L >= 2 && Math.random() < 0.4);
    const opts = U.shuffle([w].concat(U.sample(W.filter((x) => x !== w), L === 1 ? 1 : 2)));
    if (askWear) {
      return {
        kind: 'choice', layout: 'row', say: [T(w.ca + '. Què ens va bé?', w.en + '. What is useful?')], prompt: { html: '<div class="bigq">' + big(w.e) + '</div>' },
        options: opts.map((x) => picOpt(x.e, x.wear[0], OM.Lt(x.wear[1], x.wear[2]), T(x.wear[1], x.wear[2]))), answer: w.e,
        hint: [T('Mira el cel del dibuix.', 'Look at the sky in the picture.')], praise: [T('Sí, ' + w.wear[1] + '!', 'Yes, ' + w.wear[2] + '!')],
      };
    }
    return {
      kind: 'choice', layout: 'row', say: [T('Quin temps fa?', 'What is the weather like?'), T(w.ca + '. Toca el dibuix.', w.en + '. Click the picture.')], prompt: { html: '' },
      options: opts.map((x) => ({ value: x.e, html: '<span class="opt-pic">' + emo(x.e) + '</span>', say: [T(x.ca, x.en)] })), answer: w.e,
      hint: [T('Pensa com és el cel quan ' + w.ca.toLowerCase() + '.', 'Think about the sky when ' + w.en.toLowerCase() + '.')], praise: [T(w.ca + '!', w.en + '!')],
    };
  };

  /* ---------- Materials i propietats ---------- */
  G['sc.materials'] = (ctx) => {
    const L = ctx.level, O = S().objects.filter((x) => x.mat), M = S().mats;
    const o = fresh(ctx, O, 'mt');
    const keys = Object.keys(M);
    const opts = U.shuffle([o.mat].concat(U.sample(keys.filter((k) => k !== o.mat), L === 1 ? 1 : L <= 3 ? 2 : 3)));
    return {
      kind: 'choice', layout: 'row', say: [T('De què és fet ' + o.ca + '?', 'What is ' + o.en + ' made of?')], prompt: { html: '<div class="bigq">' + big(o.e) + '</div>' },
      options: opts.map((k) => picOpt(k, M[k][0], OM.Lt(M[k][1], M[k][2]), T(M[k][1], M[k][2]))), answer: o.mat,
      hint: [T('És dur o tou? Es trenca? Pesa?', 'Is it hard or soft? Does it break? Is it heavy?')], praise: [T('Sí, és de ' + M[o.mat][1] + '.', 'Yes, it is made of ' + M[o.mat][2] + '.')],
    };
  };
  G['sc.float'] = (ctx) => sortEx(S().objects.filter((x) => x.float != null), (x) => (x.float ? 'f' : 's'), { f: ['🛟', 'Sura', 'Floats'], s: ['⚓', 'S\'enfonsa', 'Sinks'] }, [4, 4, 6, 6, 8][ctx.level - 1],
    T('Si ho posem en una galleda d\'aigua, sura o s\'enfonsa?', 'If we put it in a bucket of water, does it float or sink?'),
    T('La fusta, el plàstic i el suro suren. El metall, el vidre i les pedres s\'enfonsen.', 'Wood, plastic and cork float. Metal, glass and rocks sink.'),
    T('Molt bé, ' + OM.G('científica', 'científic') + ' de l\'aigua!', 'Great job, water scientist!'));
  G['sc.magnet'] = (ctx) => sortEx(S().objects.filter((x) => x.mag != null), (x) => (x.mag ? 'y' : 'n'), { y: ['🧲', 'L\'imant l\'atrau', 'The magnet pulls it'], n: ['🚫', 'No l\'atrau', 'It does not pull it'] }, [4, 4, 6, 6, 8][ctx.level - 1],
    T('Quines coses enganxa l\'imant? Posa cada cosa a la seva caixa.', 'Which things does the magnet pick up? Put each thing in its box.'),
    T('L\'imant atrau moltes coses de ferro: claus, clips, culleres... La fusta, el plàstic i la roba, no.', 'A magnet pulls many iron things: keys, clips, spoons... Not wood, plastic or fabric.'),
    T('Ho has descobert!', 'You figured it out!'));

  /* ---------- Reciclatge ---------- */
  G['sc.recycle'] = (ctx) => {
    const L = ctx.level, B = S().bins;
    const keys = L <= 2 ? U.sample(Object.keys(B), 2) : L === 3 ? U.sample(Object.keys(B), 3) : Object.keys(B);
    const bins = {}; keys.forEach((k) => { bins[k] = B[k]; });
    return sortEx(S().waste.filter((x) => bins[x.bin]), (x) => x.bin, bins, [4, 4, 6, 8, 8][L - 1],
      T('Reciclem! A quin contenidor va cada cosa?', 'Let\'s recycle! Which bin does each thing go in?'),
      T('Groc: plàstic i llaunes. Blau: paper i cartró. Verd: vidre. Marró: restes de menjar.', 'Yellow: plastic and cans. Blue: paper and cardboard. Green: glass. Brown: food scraps.'),
      T('El planeta et dona les gràcies!', 'The planet says thank you!'));
  };

  /* ---------- L'aigua ---------- */
  G['sc.water'] = (ctx) => {
    const L = ctx.level;
    if (L >= 3 && Math.random() < 0.5) {
      const c = fresh(ctx, S().changes, 'ch');
      const opts = U.shuffle([c.ans].concat(c.no));
      return {
        kind: 'choice', layout: 'row', say: [T(c.ca, c.en)], prompt: { html: '<div class="bigq">' + big(c.from) + ' ➡️ ❓</div>' },
        options: opts.map((x) => picOpt(x[1], x[0], OM.Lt(x[1], x[2]), T(x[1], x[2]))), answer: c.ans[1],
        hint: [T('La calor fon el gel i fa bullir l\'aigua. El fred la gela.', 'Heat melts ice and boils water. Cold freezes it.')], praise: [T(c.ans[1] + '!', c.ans[2] + '!')],
      };
    }
    const st = S().states;
    return sortEx(S().water, (x) => x.st, L <= 2 ? { solid: st.solid, liquid: st.liquid } : st, [4, 4, 6, 6, 8][L - 1],
      T('L\'aigua pot ser sòlida, líquida o gas. Posa cada cosa a la seva caixa.', 'Water can be solid, liquid or gas. Put each thing in its box.'),
      T('El gel és sòlid. L\'aigua que corre és líquida. El vapor és gas.', 'Ice is solid. Running water is liquid. Steam is gas.'),
      T('Ja coneixes els estats de l\'aigua!', 'You know the states of water!'));
  };

  /* ---------- El cos per dins ---------- */
  G['sc.body'] = (ctx) => {
    const L = ctx.level, O = S().organs;
    const o = fresh(ctx, O, 'or');
    const opts = U.shuffle([o].concat(U.sample(O.filter((x) => x !== o), L === 1 ? 1 : L <= 3 ? 2 : 3)));
    const byName = L <= 2 && Math.random() < 0.5, onWhere = /^(els|les) /.test(o.ca) ? 'On són ' : 'On és ';
    return {
      kind: 'choice', layout: 'row', say: [byName ? T(onWhere + o.ca + '? Toca el dibuix.', 'Where ' + (/s$/.test(o.en) ? 'are ' : 'is ') + o.en + '? Click the picture.') : T('Quina part del cos ' + o.job[0] + '?', 'Which part of the body ' + o.job[1] + '?')],
      prompt: { html: '' }, options: opts.map((x) => picOpt(x.e, x.e, OM.Lt(x.ca, x.en), T(x.ca, x.en))), answer: o.e,
      hint: [T('Posa la mà al pit i nota el cor. Respira i nota els pulmons.', 'Put your hand on your chest and feel your heart. Breathe and feel your lungs.')],
      praise: [T(U.cap(o.ca) + ' ' + o.job[0] + '.', U.cap(o.en) + ' ' + o.job[1] + '.')],
    };
  };

  /* ---------- Eines i màquines ---------- */
  G['sc.tools'] = (ctx) => {
    const L = ctx.level, TL = S().tools;
    if (L >= 3) {
      const n = [0, 0, 3, 4, 5][L - 1];
      const ps = U.sample(TL, n);
      return {
        kind: 'pairs', left: ps.map((p, i) => ({ key: 'k' + i, html: card(p.e, tx(p)) })), right: U.shuffle(ps.map((p, i) => ({ key: 'k' + i, html: card(p.job[0], OM.Lt(p.job[1], p.job[2])) }))),
        say: [T('Uneix cada eina o màquina amb la feina que fa. Toca una de l\'esquerra i després una de la dreta.', 'Match each tool or machine with its job. Click one on the left and then one on the right.')],
        hint: [T('Per a què el fem servir a casa o a l\'escola?', 'What do we use it for at home or at school?')], praise: [T('Ets una persona molt traçuda!', 'You are very handy!')],
      };
    }
    const t = fresh(ctx, TL, 'tl');
    const opts = U.shuffle([t].concat(U.sample(TL.filter((x) => x !== t), L === 1 ? 1 : 2)));
    return {
      kind: 'choice', layout: 'row', say: [T('Què fem servir per ' + t.job[1] + '?', 'What do we use to ' + t.job[2] + '?')], prompt: { html: '<div class="bigq">' + big(t.job[0]) + '</div>' },
      options: opts.map((x) => picOpt(x.ca, x.e, tx(x), T(x.ca, x.en))), answer: t.ca,
      hint: [T('Imagina que ho fas. Què tens a la mà?', 'Imagine doing it. What is in your hand?')], praise: [T('Sí, ' + t.ca + '!', 'Yes, ' + t.en + '!')],
    };
  };

  Object.assign(OM.gen, G);
})();
