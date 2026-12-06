/* Generadors del món de les emocions (v2.3). Reaprofiten els components existents:
 * choice (cares, situacions, dilemes, seguretat, parts del cos), sort (està bé?, menjar), pairs (què necessito?)
 * i build amb vinyetes (seqüències d'autonomia). Nivells 1..5 del motor adaptatiu.
 * Textos bilingües amb OM.L; les emocions de l'infant concorden amb el seu gènere (OM.G). */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const F = () => OM.content.feel;
  const T = (c, e) => OM.L(c, e);
  const isEn = () => OM.isEn();
  const emo = (e) => V.emo(e);
  const G = {};
  const emoOf = (id) => F().emotions.find((x) => x.id === id);
  const kid = (em) => OM.G(em.f, em.m);   // l'emoció dita de l'infant (contenta / content)

  /** Tria un element que no hagi sortit en aquesta sessió (si n'hi ha). */
  function fresh(ctx, list, tag) {
    const f = list.filter((x, i) => !ctx.used.has(tag + ':' + (x.id || x.ca || i)));
    const it = U.pick(f.length ? f : list);
    ctx.used.add(tag + ':' + (it.id || it.ca || list.indexOf(it)));
    return it;
  }
  const pool = (L) => (L <= 2 ? F().basic.map(emoOf) : L === 3 ? F().basic.concat(['surprised']).map(emoOf) : F().emotions);

  /* ---------- Cares i emocions ---------- */
  G['fe.faces'] = (ctx) => {
    const L = ctx.level;
    const n = [2, 3, 4, 4, 5][L - 1];
    const opts = U.sample(L === 1 ? [emoOf('happy'), emoOf('sad')] : pool(L), n);
    const t = U.pick(opts);
    return {
      kind: 'choice', layout: 'row', item: 'fe:' + t.id,
      say: [T('Toca la cara que està ' + t.f + '.', 'Click the ' + t.en + ' face.')],
      prompt: { html: '' },
      options: opts.map((o) => ({ value: o.id, html: '<span class="opt-pic">' + emo(o.e) + '</span>', say: [T('Aquesta cara està ' + o.f + '.', 'This face is ' + o.en + '.')] })), answer: t.id,
      hint: [T('Mira la boca i els ulls de cada cara.', 'Look at the mouth and the eyes of each face.')],
      praise: [T('Sí! Aquesta cara està ' + t.f + '.', 'Yes! This face is ' + t.en + '.')],
    };
  };
  G['fe.name'] = (ctx) => {
    const L = ctx.level;
    const opts = U.sample(F().emotions, L <= 2 ? 3 : 4);
    const t = U.pick(opts);
    return {
      kind: 'choice', layout: 'list', item: 'fe:' + t.id,
      say: [T('Com està aquesta cara? Llegeix i tria la paraula.', 'How does this face feel? Read and choose the word.')],
      prompt: { html: '<div class="bigq"><span class="emo xl">' + t.e + '</span></div>' },
      options: opts.map((o) => ({ value: o.id, html: '<span class="opt-word">' + U.esc(isEn() ? o.en : o.f) + '</span>', say: [isEn() ? { text: o.en, lang: 'en' } : { text: o.f, lang: 'ca' }], speaker: L <= 3 })), answer: t.id,
      hint: [T('Imita la cara amb la teva. Com et sents?', 'Make the same face. How do you feel?')],
      praise: [T('Exacte: està ' + t.f + '!', 'Right: it is ' + t.en + '!')],
    };
  };
  G['fe.situation'] = (ctx) => {
    const L = ctx.level;
    const list = F().situations.filter((s) => s.lvl <= Math.max(1, L - 1));
    const s = fresh(ctx, list.length ? list : F().situations, 'fs');
    const t = emoOf(s.emo);
    const others = U.sample((L <= 2 ? F().basic.map(emoOf) : F().emotions).filter((e) => e.id !== t.id), L <= 1 ? 1 : L <= 3 ? 2 : 3);
    const opts = U.shuffle([t].concat(others));
    return {
      kind: 'choice', layout: 'row',
      say: [T(s.ca + ' Com et sentiries?', s.en + ' How would you feel?')],
      prompt: { html: '<div class="bigq cause"><span class="emo xl">' + s.e + '</span><span class="cause-arrow">➡️</span><span class="seq-q">?</span></div>' },
      options: opts.map((o) => ({ value: o.id, html: '<span class="effect"><span class="emo">' + o.e + '</span>' + (L >= 3 ? '<small>' + U.esc(isEn() ? o.en : kid(o)) + '</small>' : '') + '</span>', say: [T(U.cap(kid(o)) + '.', U.cap(o.en) + '.')] })), answer: t.id,
      hint: [T('Imagina que et passa a tu. Què sentiries?', 'Imagine it happens to you. How would you feel?')],
      praise: [T('És normal sentir-se ' + kid(t) + '. Totes les emocions són importants.', 'It is normal to feel ' + t.en + '. All feelings matter.')],
    };
  };

  /* ---------- Dilemes i seguretat: quina és una bona idea? ---------- */
  function goodIdea(ctx, item) {
    const L = ctx.level;
    const bads = U.sample(item.bad, Math.min(item.bad.length, L <= 2 ? 1 : 2));
    const opts = U.shuffle([item.good].concat(bads));
    const val = (o) => o[0] + o[1];
    return {
      kind: 'choice', layout: L >= 3 || opts.some((o) => o[1].length > 24) ? 'list' : 'row',
      say: [T(item.ca, item.en)],
      prompt: { html: '<div class="bigq"><span class="emo xl">' + item.e + '</span></div>' },
      options: opts.map((o) => ({ value: val(o), html: '<span class="effect"><span class="emo">' + o[0] + '</span><small>' + U.esc(isEn() ? o[2] : o[1]) + '</small></span>', say: [T(o[1], o[2])], speaker: true })),
      answer: val(item.good),
      hint: [T('Toca 🔊 per escoltar cada idea. Quina ajuda i no fa mal a ningú?', 'Click 🔊 to hear each idea. Which one helps and does not hurt anyone?')],
      praise: [T(item.good[1] + ' És una molt bona idea!', item.good[2] + ' That is a great idea!')],
    };
  }
  G['fe.dilemma'] = (ctx) => {
    const L = ctx.level, grp = ctx.unit.grp;
    let list = F().dilemmas.filter((d) => (!grp || d.grp === grp) && d.lvl <= Math.max(1, L - 1));
    if (!list.length) list = F().dilemmas.filter((d) => !grp || d.grp === grp);
    return goodIdea(ctx, fresh(ctx, list, 'fd'));
  };
  G['fe.safety'] = (ctx) => {
    const L = ctx.level;
    let list = F().safety.filter((d) => (d.lvl || 1) <= Math.max(1, L - 1));
    if (!list.length) list = F().safety;
    const ex = goodIdea(ctx, fresh(ctx, list, 'fsa'));
    const it = F().safety.find((x) => x.good[0] + x.good[1] === ex.answer);
    ex.praise = [T(it.good[1] + ' Així anem segurs!', it.good[2] + ' That is how we stay safe!')];
    return ex;
  };

  /* ---------- Classificar ---------- */
  const lbl = (e, ca, en) => '<span class="bin-lbl"><span class="emo">' + e + '</span><b>' + OM.Lt(ca, en) + '</b></span>';
  G['fe.good'] = (ctx) => {
    const L = ctx.level;
    const n = [4, 4, 6, 6, 8][L - 1];
    const A = F().actions;
    const pick = U.shuffle(U.sample(A.filter((a) => a.ok), Math.ceil(n / 2)).concat(U.sample(A.filter((a) => !a.ok), Math.floor(n / 2))));
    return {
      kind: 'sort',
      bins: [{ key: 'y', html: lbl('👍', 'Està bé', 'Good idea') }, { key: 'n', html: lbl('👎', 'No està bé', 'Not OK') }],
      items: pick.map((a) => ({ html: '<span class="effect"><span class="emo">' + a.e + '</span><small>' + U.esc(isEn() ? a.en : a.ca) + '</small></span>', bin: a.ok ? 'y' : 'n', say: [T(a.ca, a.en)] })),
      say: [T('Què està bé i què no està bé quan juguem amb els altres? Toca cada dibuix per escoltar-lo i posa\'l a la seva caixa.', 'What is OK and what is not OK when we play with others? Click each picture to hear it and put it in its box.')],
      hint: [T('Pensa: això fa content o fa mal a algú?', 'Think: does it make someone happy or does it hurt someone?')],
      praise: [T('Ets ' + OM.G('una gran companya', 'un gran company') + '!', 'You are a great friend!')],
    };
  };
  G['fe.food'] = (ctx) => {
    const L = ctx.level;
    const n = [4, 4, 6, 6, 8][L - 1];
    const A = F().foods;
    const pick = U.shuffle(U.sample(A.filter((a) => a.daily), Math.ceil(n / 2)).concat(U.sample(A.filter((a) => !a.daily), Math.floor(n / 2))));
    return {
      kind: 'sort',
      bins: [{ key: 'd', html: lbl('📅', 'Cada dia', 'Every day') }, { key: 's', html: lbl('🎈', 'De tant en tant', 'Once in a while') }],
      items: pick.map((a) => ({ html: emo(a.e), bin: a.daily ? 'd' : 's', say: [isEn() ? { text: a.en, lang: 'en' } : { text: a.ca, lang: 'ca' }] })),
      say: [T('Què podem menjar cada dia i què només de tant en tant? Posa cada cosa a la seva caixa.', 'What can we eat every day and what only once in a while? Put each thing in its box.')],
      hint: [T('La fruita, la verdura i l\'aigua ens fan créixer forts. Els dolços, de tant en tant.', 'Fruit, vegetables and water help us grow strong. Sweets, once in a while.')],
      praise: [T('Així es menja bé!', 'That is how we eat well!')],
    };
  };

  /* ---------- Parelles: què necessito? ---------- */
  G['fe.needs'] = (ctx) => {
    const L = ctx.level;
    const n = [3, 3, 4, 5, 5][L - 1];
    const ps = U.sample(F().needs, n);
    return {
      kind: 'pairs', left: ps.map((p, i) => ({ key: 'k' + i, html: emo(p[0]) })), right: U.shuffle(ps.map((p, i) => ({ key: 'k' + i, html: emo(p[1]) }))),
      say: [T('Què necessitem? Uneix cada dibuix amb el que ens cal. Toca un de l\'esquerra i després un de la dreta.', 'What do we need? Match each picture with what we need. Click one on the left and then one on the right.')],
      hint: [T('Per rentar-nos les dents, què fem servir?', 'What do we use to brush our teeth?')],
      praise: [T('Molt bé! Ja saps cuidar-te.', 'Great! You know how to take care of yourself.')],
    };
  };

  /* ---------- El meu cos ---------- */
  G['fe.body'] = (ctx) => {
    const L = ctx.level;
    const opts = U.sample(F().body, [2, 3, 4, 4, 5][L - 1]);
    const t = U.pick(opts);
    return {
      kind: 'choice', layout: 'row', item: 'feb:' + t.e,
      say: [T('On és ' + t.ca + '? Toca-ho.', 'Where is ' + t.en + '? Click it.')],
      prompt: { html: '' },
      options: opts.map((o) => ({ value: o.e, html: '<span class="opt-pic">' + emo(o.e) + '</span>', say: [T('Això és ' + o.ca + '.', 'This is ' + o.en + '.')] })), answer: t.e,
      hint: [T('Toca\'t ' + t.ca + ' amb el dit. Quin dibuix s\'hi assembla?', 'Touch your own ' + t.en.replace(/^the /, '') + '. Which picture looks like it?')],
      praise: [T('Sí, és ' + t.ca + '!', 'Yes, that is ' + t.en + '!')],
    };
  };

  /* ---------- Pas a pas (seqüències d'autonomia) ---------- */
  G['fe.seq'] = (ctx) => {
    const n = [3, 3, 4, 4, 5][ctx.level - 1];
    const st = fresh(ctx, F().sequences.filter((s) => s.steps.length >= n), 'fq');
    const idx = Array.from({ length: n }, (_, k) => Math.round(k * (st.steps.length - 1) / (n - 1)));
    const steps = Array.from(new Set(idx)).map((i) => st.steps[i]);
    const keys = steps.map((_, i) => 's' + i);
    const order = U.shuffle(keys.map((_, i) => i));
    if (order.every((v, i) => v === i)) order.reverse();
    const card = (s) => '<span class="scard"><span class="emo">' + s.e + '</span><small>' + U.esc(isEn() ? s.en : s.ca) + '</small></span>';
    return {
      kind: 'build', style: 'cards', slotNums: true,
      target: keys, tiles: order.map((i) => keys[i]), tilesHtml: order.map((i) => card(steps[i])),
      say: [T('Pas a pas: «' + st.ca + '». Què fem primer, què fem després i què fem al final?', 'Step by step: "' + st.en + '". What do we do first, next and last?')],
      hint: [T('Pensa com ho fas tu. Què ha d\'anar abans?', 'Think how you do it. What has to come first?')],
      praise: [T('Ho has ordenat pas a pas!', 'You put it in order step by step!')],
    };
  };

  Object.assign(OM.gen, G);
})();
