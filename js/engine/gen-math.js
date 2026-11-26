/* Generadors d'exercicis de matemàtiques. Tots generen quantitats i situacions noves cada vegada,
 * escalades pel nivell (1..5) que decideix el motor adaptatiu per a cada concepte. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const M = () => OM.content.math;
  const ca = (text, extra) => Object.assign({ text, lang: 'ca' }, extra || {});

  const quant = (o, n) => (o.g === 'f' ? 'Quantes ' : 'Quants ') + o.pl;
  const numOpt = (n, extra) => Object.assign({ value: n, html: '<span class="num">' + n + '</span>', key: String(n).length === 1 ? String(n) : null }, extra || {});
  const numChoice = (answer, n, lo, hi) => U.numOptions(answer, n, lo, hi).map((v) => numOpt(v));
  const obj = () => U.pick(M().objects);

  /** Exercici numèric: elecció als nivells baixos i, a vegades, escriptura amb el teclat als alts. */
  function numericEx(ctx, base, answer, lo, hi) {
    const typing = ctx.level >= 3 && Math.random() < (ctx.level >= 5 ? 0.6 : 0.35);
    if (typing) return Object.assign(base, { kind: 'type', answer: String(answer), numeric: true });
    return Object.assign(base, { kind: 'choice', layout: 'nums', options: numChoice(answer, ctx.level <= 1 ? 3 : 4, lo, hi), answer, keys: true });
  }

  const G = {};

  G['m.count'] = (ctx) => {
    const L = ctx.level, o = obj();
    const max = [5, 10, 15, 20, 30][L - 1];
    const n = U.rand(L <= 1 ? 1 : 3, max);
    return numericEx(ctx, {
      say: [ca(quant(o, n) + ' hi ha? Compta-les tocant cada dibuix.')],
      prompt: { html: '<div class="countbox">' + V.group(o.e, n) + '</div>' }, countable: true,
      hint: [ca('Toca cada ' + o.sg + ' i compta en veu alta: u, dos, tres...')],
      praise: [ca('N\'hi ha ' + n + '!')],
    }, n, 0, max + 3);
  };

  G['m.numrec'] = (ctx) => {
    const L = ctx.level;
    const max = [10, 20, 50, 100, 100][L - 1];
    const n = U.rand(L <= 1 ? 0 : 1, max);
    if (L >= 4 && Math.random() < 0.5) {
      return { kind: 'type', numeric: true, say: [ca('Escriu el número ' + n + ' amb el teclat.')], prompt: { html: '<button class="bigsay" data-say="1">🔊</button>', sayBtn: [ca(String(n))] }, answer: String(n), hint: [ca('Primer les desenes, després les unitats.')] };
    }
    const opts = U.numOptions(n, L <= 1 ? 3 : L <= 3 ? 4 : 6, 0, max).map((v) => numOpt(v));
    return { kind: 'choice', layout: 'nums', keys: max <= 10, say: [ca('On és el número'), ca(String(n))], prompt: { html: '<button class="bigsay" data-say="1">🔊</button>', sayBtn: [ca(String(n))] }, options: opts, answer: n, hint: [ca(n >= 10 ? 'Fixa\'t en el primer número: són les desenes.' : 'Escolta-ho una altra vegada.'), ca(String(n))] };
  };

  G['m.match'] = (ctx) => {
    const L = ctx.level, o = obj();
    const n = U.rand(L <= 1 ? 1 : 2, [5, 8, 10, 15, 20][L - 1]);
    return {
      kind: 'tap', target: n, emoji: o.e, max: Math.max(10, n + 5),
      say: [ca('Posa ' + n + ' ' + (n === 1 ? o.sg : o.pl) + ' a la cistella. Quan acabis, prem el botó verd o la tecla Enter.')],
      prompt: { html: '<div class="bigq"><span class="num">' + n + '</span> ' + V.emo(o.e) + '</div>' },
      hint: [ca('Compta mentre en poses. Si en sobra algun, toca\'l per treure\'l.')],
      praise: [ca('Molt bé, hi ha ' + n + ' ' + (n === 1 ? o.sg : o.pl) + '!')],
    };
  };

  G['m.order'] = (ctx) => {
    const L = ctx.level;
    const k = [3, 4, 4, 5, 5][L - 1];
    let nums;
    if (L <= 2) { const s = U.rand(1, (L === 1 ? 10 : 20) - k + 1); nums = Array.from({ length: k }, (_, i) => s + i); }
    else { const set = new Set(); const hi = [0, 0, 30, 100, 100][L - 1]; while (set.size < k) set.add(U.rand(1, hi)); nums = Array.from(set).sort((a, b) => a - b); }
    const desc = L >= 5 && Math.random() < 0.5;
    if (desc) nums.reverse();
    return {
      kind: 'build', style: 'train',
      say: [ca(desc ? 'Ordena els vagons del més gran al més petit.' : 'Ordena els vagons del tren del més petit al més gran.')],
      prompt: { html: '' },
      target: nums.map(String), tiles: U.shuffle(nums.map(String)), joiner: ' ',
      hint: [ca(desc ? 'Comença pel número més gran.' : 'Comença pel número més petit.')],
    };
  };

  G['m.missing'] = (ctx) => {
    const L = ctx.level;
    let step = 1, start, len = 5;
    if (L === 1) start = U.rand(1, 6);
    else if (L === 2) start = U.rand(1, 15);
    else if (L === 3) { step = U.pick([1, -1, 2]); start = step < 0 ? U.rand(6, 20) : U.rand(0, 12); }
    else if (L === 4) { step = U.pick([2, 5, 10]); start = step * U.rand(0, 4); }
    else { step = U.pick([2, 3, 5, 10, -2, -10]); start = step < 0 ? U.rand(30, 100) : U.rand(0, 40); }
    const seq = Array.from({ length: len }, (_, i) => start + i * step);
    const gap = U.rand(1, len - 2);
    const ans = seq[gap];
    const html = seq.map((v, i) => i === gap ? '<span class="seq gap">?</span>' : '<span class="seq">' + v + '</span>').join('');
    return numericEx(ctx, {
      say: [ca('Quin número falta?')],
      prompt: { html: '<div class="seqrow">' + html + '</div>' },
      hint: [ca(step === 1 ? 'Compta endavant: un, dos, tres...' : step === -1 ? 'Compta enrere.' : 'Mira quant salta cada número: de ' + Math.abs(step) + ' en ' + Math.abs(step) + '.')],
      praise: [ca('Sí, és el ' + ans + '!')],
    }, ans, 0, Math.max(...seq) + 10);
  };

  G['m.compare'] = (ctx) => {
    const L = ctx.level;
    if (L <= 2) {
      const o = obj(), o2 = L === 1 ? o : obj();
      let a = U.rand(1, L === 1 ? 6 : 10), b = U.rand(1, L === 1 ? 6 : 10);
      if (L === 1) while (a === b) b = U.rand(1, 6);
      const askLess = L === 2 && Math.random() < 0.4;
      const equalOk = L === 2 && a === b;
      const opts = [
        { value: 'a', html: '<span class="cmpgroup">' + V.group(o.e, a) + '</span>' },
        { value: 'b', html: '<span class="cmpgroup">' + V.group(o2.e, b) + '</span>' },
      ];
      if (L === 2) opts.push({ value: '=', html: '<span class="eqbtn">=</span><span class="opt-word">Iguals</span>', say: [ca('Iguals')] });
      const ans = equalOk ? '=' : (askLess ? (a < b ? 'a' : 'b') : (a > b ? 'a' : 'b'));
      return { kind: 'choice', layout: 'row', say: [ca(askLess ? 'On n\'hi ha menys?' : 'On n\'hi ha més?' + (L === 2 ? ' Si n\'hi ha els mateixos, toca iguals.' : ''))], prompt: { html: '' }, options: opts, answer: ans, countable: true, hint: [ca('Compta els dos grups i compara.')] };
    }
    const hi = [0, 0, 20, 50, 100][L - 1];
    const a = U.rand(0, hi);
    let b = Math.random() < 0.15 ? a : U.rand(0, hi);
    if (L === 3) {
      while (b === a) b = U.rand(0, hi);
      return { kind: 'choice', layout: 'row', say: [ca('Quin número és més gran?')], prompt: { html: '' }, options: [numOpt(a), numOpt(b)].map((o) => Object.assign(o, { key: null })), answer: Math.max(a, b), hint: [ca('El més gran és el que està més lluny quan comptes.')] };
    }
    const sign = a > b ? '>' : a < b ? '<' : '=';
    return {
      kind: 'choice', layout: 'row', say: [ca('Tria el signe: més gran, més petit o igual.')],
      prompt: { html: '<div class="seqrow"><span class="seq">' + a + '</span><span class="seq gap">?</span><span class="seq">' + b + '</span></div>' },
      options: [['>', 'més gran que'], ['<', 'més petit que'], ['=', 'igual a']].map(([s, w]) => ({ value: s, html: '<span class="num">' + U.esc(s) + '</span>', say: [ca(w)] })),
      answer: sign, hint: [ca('La boca del cocodril sempre s\'obre cap al número més gran: >.')],
    };
  };

  function addSub(ctx, op) {
    const L = ctx.level, o = obj();
    const max = [5, 10, 10, 20, 100][L - 1];
    let a, b;
    if (op === '+') {
      if (L === 5) { if (Math.random() < 0.5) { a = U.rand(1, 8) * 10; b = U.rand(1, 9 - a / 10) * 10; } else { a = U.rand(11, 89); b = U.rand(1, 9 - (a % 10) || 1); } }
      else { a = U.rand(0, max - 1); b = U.rand(1, max - a); }
    } else {
      if (L === 5) { a = U.rand(20, 99); b = U.rand(1, a % 10 || 1); if (Math.random() < 0.5) { a = U.rand(3, 9) * 10; b = U.rand(1, a / 10 - 1) * 10; } }
      else { a = U.rand(1, max); b = U.rand(0, a); }
    }
    const ans = op === '+' ? a + b : a - b;
    const visual = L <= 2;
    let html;
    if (visual) {
      html = op === '+'
        ? '<div class="opvis">' + V.group(o.e, a) + '<span class="opsign">+</span>' + V.group(o.e, b) + '</div>'
        : '<div class="opvis">' + V.group(o.e, a - b) + '<span class="crossed">' + V.group(o.e, b) + '</span></div>';
    } else html = '';
    html += '<div class="equation"><span>' + a + '</span><span>' + (op === '+' ? '+' : '−') + '</span><span>' + b + '</span><span>=</span><span class="gap">?</span></div>';
    const say = op === '+' ? (a + ' més ' + b + '. Quant fa?') : (a + ' menys ' + b + '. Quant en queden?');
    return numericEx(ctx, {
      say: [ca(say)], prompt: { html }, countable: visual,
      hint: [ca(op === '+' ? (visual ? 'Compta tots els dibuixos junts.' : 'Comença pel ' + Math.max(a, b) + ' i compta endavant ' + Math.min(a, b) + '.') : (visual ? 'Els dibuixos ratllats ja no hi són. Compta els que queden.' : 'Comença pel ' + a + ' i compta enrere ' + b + '.'))],
      praise: [ca(a + (op === '+' ? ' més ' : ' menys ') + b + ' fa ' + ans + '.')],
    }, ans, 0, max + (op === '+' ? 5 : 0));
  }
  G['m.add'] = (ctx) => addSub(ctx, '+');
  G['m.sub'] = (ctx) => addSub(ctx, '-');

  G['m.tens'] = (ctx) => {
    const L = ctx.level;
    let t, u;
    if (L === 1) { t = U.rand(1, 3); u = 0; }
    else if (L === 2) { t = U.rand(1, 3); u = U.rand(0, 9); }
    else { t = U.rand(1, 9); u = U.rand(0, 9); }
    const n = t * 10 + u;
    if (L >= 4 && Math.random() < 0.5) {
      const askT = Math.random() < 0.5;
      return { kind: 'choice', layout: 'nums', keys: true, say: [ca('Quantes ' + (askT ? 'desenes' : 'unitats') + ' té el número ' + n + '?')], prompt: { html: '<div class="bigq"><span class="num tens">' + t + '</span><span class="num units">' + u + '</span></div>' }, options: numChoice(askT ? t : u, 4, 0, 9), answer: askT ? t : u, hint: [ca('El primer número són les desenes, el segon les unitats.')] };
    }
    return numericEx(ctx, { say: [ca('Cada barra és una desena: deu cubs. Quin número és?')], prompt: { html: '<div class="countbox">' + V.base10(t, u) + '</div>' }, hint: [ca(t + ' desenes són ' + t * 10 + '. Després suma els cubs solts.')], praise: [ca(t + ' desenes i ' + u + ' unitats fan ' + n + '.')] }, n, 0, 99);
  };

  G['m.double'] = (ctx) => {
    const L = ctx.level, o = obj();
    const half = L === 3 || (L === 5 && Math.random() < 0.5);
    if (!half) {
      const n = U.rand(1, [5, 10, 10, 20, 25][L - 1]);
      const vis = L <= 2;
      return numericEx(ctx, { say: [ca('Quin és el doble de ' + n + '? El doble vol dir dues vegades.')], prompt: { html: vis ? '<div class="opvis mirror">' + V.group(o.e, n) + '<span class="mirrorline"></span>' + V.group(o.e, n) + '</div>' : '<div class="equation"><span>' + n + '</span><span>+</span><span>' + n + '</span><span>=</span><span class="gap">?</span></div>' }, countable: vis, hint: [ca('Suma ' + n + ' més ' + n + '.')], praise: [ca('El doble de ' + n + ' és ' + 2 * n + '.')] }, 2 * n, 0, 4 * n + 4);
    }
    const n = U.rand(1, L === 3 ? 5 : 20) * 2;
    return numericEx(ctx, { say: [ca('Repartim ' + n + ' ' + o.pl + ' entre dos amics. Quants en té cadascun? És la meitat.')], prompt: { html: '<div class="countbox">' + V.group(o.e, n) + '</div><div class="bigq">👧 👦</div>' }, countable: true, hint: [ca('Dona\'n un a cada amic per torns.')], praise: [ca('La meitat de ' + n + ' és ' + n / 2 + '.')] }, n / 2, 0, n);
  };

  G['m.shapes'] = (ctx) => {
    const L = ctx.level, S = M().shapes, C = M().colors;
    const avail = S.slice(0, [3, 6, 8, 8, 10][L - 1]);
    if (L >= 4 && Math.random() < 0.5) {
      const poly = avail.filter((s) => [3, 4, 5, 6].includes(s.sides));
      const s = U.pick(poly);
      return { kind: 'choice', layout: 'nums', keys: true, say: [ca('Quants costats té aquesta figura?')], prompt: { html: '<div class="pic-big">' + V.shape(s.id, U.pick(C).hex, 170) + '</div>' }, options: numChoice(s.sides, 4, 3, 8), answer: s.sides, hint: [ca('Toca cada costat i compta.')], praise: [ca('El ' + s.ca + ' té ' + s.sides + ' costats.')] };
    }
    const t = U.pick(avail);
    const n = L <= 1 ? 3 : 4;
    const opts = U.shuffle([t].concat(U.sample(avail.filter((s) => s !== t), n - 1)));
    const art = t.g === 'f' ? 'l\'' : 'el ';
    return { kind: 'choice', say: [ca('Toca ' + art + t.ca + '.')], prompt: { html: '' }, options: opts.map((s) => ({ value: s.id, html: V.shape(s.id, U.pick(C).hex, 110), say: [ca(s.ca)] })), answer: t.id, hint: [ca(t.sides ? 'Té ' + t.sides + ' puntes.' : 'No té cap punta.')], praise: [ca('Això és ' + (t.g === 'f' ? 'una ' : 'un ') + t.ca + '!')] };
  };

  G['m.patterns'] = (ctx) => {
    const L = ctx.level, C = M().colors, S = M().shapes;
    if (L === 5 && Math.random() < 0.5) {
      const st = U.pick([1, 2, 3, 5]), a = U.rand(0, 10);
      const seq = [0, 1, 2, 3].map((i) => a + i * st);
      return numericEx(ctx, { say: [ca('Què ve després?')], prompt: { html: '<div class="seqrow">' + seq.map((v) => '<span class="seq">' + v + '</span>').join('') + '<span class="seq gap">?</span></div>' }, hint: [ca('Cada número augmenta ' + st + '.')] }, a + 4 * st, 0, a + 6 * st);
    }
    const tmpl = { 1: ['AB'], 2: ['AB', 'ABC'], 3: ['ABC', 'AAB', 'ABB'], 4: ['AABB', 'ABB', 'ABCD'], 5: ['AABC', 'ABAC', 'AABB'] }[L];
    const pat = U.pick(tmpl);
    const letters = Array.from(new Set(pat.split('')));
    const useShape = L >= 2 && Math.random() < 0.5;
    const elems = U.sample(useShape ? S.slice(0, 6) : C, letters.length);
    const col = U.pick(C);
    const draw = (k) => { const e = elems[letters.indexOf(k)]; return useShape ? V.shape(e.id, col.hex, 64) : V.shape('circle', e.hex, 64); };
    const full = [];
    while (full.length < 9) full.push(...pat.split(''));
    const shown = full.slice(0, L <= 2 ? 6 : 8);
    const next = full[shown.length];
    const optsK = letters.slice();
    if (optsK.length < 3) { const extra = useShape ? S.find((s) => !elems.includes(s)) : C.find((c) => !elems.includes(c)); elems.push(extra); letters.push('Z'); optsK.push('Z'); }
    return { kind: 'choice', layout: 'row', say: [ca('Què ve després a la sèrie?')], prompt: { html: '<div class="seqrow pat">' + shown.map((k) => '<span class="patcell">' + draw(k) + '</span>').join('') + '<span class="patcell gap">?</span></div>' }, options: U.shuffle(optsK).map((k) => ({ value: k, html: draw(k) })), answer: next, hint: [ca('Digues la sèrie en veu alta i escolta com es repeteix.')] };
  };

  // Orientació espacial: posicions relatives a una capsa.
  const POS = [
    { id: 'sobre', ca: 'a sobre de la capsa', css: 'p-top' }, { id: 'sota', ca: 'a sota de la capsa', css: 'p-bottom' },
    { id: 'dins', ca: 'dins de la capsa', css: 'p-in' }, { id: 'costat', ca: 'al costat de la capsa', css: 'p-side' },
    { id: 'esquerra', ca: 'a l\'esquerra de la capsa', css: 'p-left' }, { id: 'dreta', ca: 'a la dreta de la capsa', css: 'p-right' },
  ];
  G['m.space'] = (ctx) => {
    const L = ctx.level;
    if (L >= 3 && Math.random() < 0.4) return G.arrowsCommon(ctx, 'ca');
    const avail = { 1: ['sobre', 'sota'], 2: ['sobre', 'sota', 'dins'], 3: ['sobre', 'sota', 'dins', 'costat'], 4: ['sobre', 'sota', 'dins', 'esquerra', 'dreta'], 5: ['sobre', 'sota', 'dins', 'esquerra', 'dreta'] }[L];
    const t = U.pick(avail);
    const pet = U.pick(['🐱', '🐶', '🐰', '🐭', '🐥']);
    const opts = U.shuffle([t].concat(U.sample(avail.filter((x) => x !== t), Math.min(L <= 1 ? 1 : 2, avail.length - 1))));
    const p = POS.find((x) => x.id === t);
    return { kind: 'choice', layout: 'row', say: [ca('On és l\'animal ' + p.ca + '?')], prompt: { html: '' }, options: opts.map((id) => ({ value: id, html: '<span class="scene ' + POS.find((x) => x.id === id).css + '"><span class="s-box">📦</span><span class="s-pet">' + pet + '</span></span>' })), answer: t, hint: [ca(t === 'esquerra' ? 'L\'esquerra és la mà amb què no escrius, si ets dretana.' : 'Mira bé on és l\'animal.')] };
  };

  /** Fletxes: seguir direccions (català o anglès) o anar fins a l'objectiu. */
  G.arrowsCommon = (ctx, lang) => {
    const L = ctx.level;
    const words = lang === 'en' ? { up: 'Go up!', down: 'Go down!', left: 'Go left!', right: 'Go right!' } : { up: 'Amunt!', down: 'Avall!', left: 'Cap a l\'esquerra!', right: 'Cap a la dreta!' };
    const w = 6, h = 4;
    const start = { x: 0, y: U.rand(0, h - 1) };
    const steps = [];
    let p = Object.assign({}, start);
    const nSteps = U.clamp(2 + L, 3, 7);
    const dirs = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    while (steps.length < nSteps) {
      const d = U.pick(L <= 1 ? ['right', 'right', 'up', 'down'] : ['right', 'up', 'down', 'left', 'right']);
      const nx = p.x + dirs[d][0], ny = p.y + dirs[d][1];
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      if (steps.length && ((steps[steps.length - 1] === 'left' && d === 'right') || (steps[steps.length - 1] === 'right' && d === 'left') || (steps[steps.length - 1] === 'up' && d === 'down') || (steps[steps.length - 1] === 'down' && d === 'up'))) continue;
      steps.push(d); p = { x: nx, y: ny };
    }
    return {
      kind: 'arrows', mode: 'follow', w, h, start, goal: p, steps, words, lang,
      hero: '🐰', target: '🥕',
      say: lang === 'en' ? [ca('Escolta les ordres en anglès i prem la fletxa del teclat.'), { text: words[steps[0]], lang: 'en' }] : [ca('Escolta i mou el conill amb les fletxes del teclat.'), ca(words[steps[0]])],
      hint: [ca('Les fletxes són a baix a la dreta del teclat.')],
    };
  };

  G['m.clock'] = (ctx) => {
    const L = ctx.level, T = M();
    const mins = { 1: [0], 2: [0, 30], 3: [0, 30, 15], 4: [0, 15, 30, 45], 5: [0, 15, 30, 45] }[L];
    const h = U.rand(1, 12), m = U.pick(mins);
    const fmt = (hh, mm) => hh + ':' + String(mm).padStart(2, '0');
    const cands = new Set([fmt(h, m)]);
    while (cands.size < (L <= 1 ? 3 : 4)) { const hh = U.rand(1, 12), mm = U.pick(mins); cands.add(fmt(hh, mm)); }
    const list = U.shuffle(Array.from(cands));
    if (L === 5 && Math.random() < 0.5) {
      const three = U.shuffle([fmt(h, m)].concat(list.filter((s) => s !== fmt(h, m)).slice(0, 2)));
      return { kind: 'choice', layout: 'row', say: [ca('Quin rellotge marca ' + T.timeName(h, m) + '?')], prompt: { html: '' }, options: three.map((s) => { const [hh, mm] = s.split(':').map(Number); return { value: s, html: V.clock(hh, mm, 130) }; }), answer: fmt(h, m), hint: [ca('L\'agulla llarga marca els minuts i la curta, les hores.')] };
    }
    return { kind: 'choice', say: [ca('Quina hora és?')], prompt: { html: '<div class="pic-big">' + V.clock(h, m, 230) + '</div>' }, options: list.map((s) => { const [hh, mm] = s.split(':').map(Number); return { value: s, html: '<span class="num">' + s + '</span>', say: [ca(T.timeName(hh, mm))] }; }), answer: fmt(h, m), hint: [ca(m === 0 ? 'Quan l\'agulla llarga apunta al 12, és en punt.' : m === 30 ? 'Quan l\'agulla llarga apunta al 6, són dos quarts.' : m === 15 ? 'Quan l\'agulla llarga apunta al 3, és un quart.' : 'Quan l\'agulla llarga apunta al 9, són tres quarts.')], praise: [ca('Són ' + T.timeName(h, m) + '.')] };
  };

  G['m.money'] = (ctx) => {
    const L = ctx.level, C = M().coins;
    if (L === 1) {
      const set = U.sample(C, 3), t = set[0];
      return { kind: 'choice', layout: 'row', say: [ca('Toca la moneda de ' + (t.v >= 100 ? (t.v / 100) + (t.v === 100 ? ' euro' : ' euros') : t.v + (t.v === 1 ? ' cèntim' : ' cèntims')) + '.')], prompt: { html: '' }, options: U.shuffle(set).map((c) => ({ value: c.v, html: V.coin(c, 96) })), answer: t.v, hint: [ca('Mira el número escrit a la moneda.')] };
    }
    if (L === 2) {
      const pool = C.filter((c) => c.v <= 5);
      const coins = Array.from({ length: U.rand(2, 4) }, () => U.pick(pool));
      const sum = coins.reduce((a, c) => a + c.v, 0);
      return numericEx(ctx, { say: [ca('Quants cèntims hi ha en total?')], prompt: { html: '<div class="coinrow">' + coins.map((c) => V.coin(c, 80)).join('') + '</div>' }, hint: [ca('Suma el valor de cada moneda.')], praise: [ca('Hi ha ' + sum + ' cèntims.')] }, sum, 0, 25);
    }
    const item = U.pick(M().shopItems);
    let price;
    if (L === 3) price = U.rand(3, 20);
    else if (L === 4) price = U.rand(2, 10) * 10;
    else price = U.pick([120, 150, 200, 250, 300, 350]);
    const avail = L === 3 ? C.filter((c) => c.v <= 10) : L === 4 ? C.filter((c) => c.v >= 10 && c.v <= 50) : C.filter((c) => c.v >= 10);
    const label = price >= 100 ? (price / 100).toString().replace('.', ',') + ' €' : price + ' cèntims';
    const sayP = price >= 100 ? (Math.floor(price / 100) + (price >= 200 ? ' euros' : ' euro') + (price % 100 ? ' i ' + (price % 100) + ' cèntims' : '')) : label;
    return {
      kind: 'coins', price, coins: avail, item,
      say: [ca('Botiga! ' + item.ca.charAt(0).toUpperCase() + item.ca.slice(1) + ' val ' + sayP + '. Paga amb les monedes justes i prem el botó verd.')],
      prompt: { html: '<div class="shopitem">' + V.emo(item.e, 'xl') + '<span class="pricetag">' + U.esc(label) + '</span></div>' },
      hint: [ca('Comença per les monedes més grans sense passar-te.')],
    };
  };

  G['m.problems'] = (ctx) => {
    const L = ctx.level, T = M();
    const o = U.pick(T.objects.filter((x) => !['🚗'].includes(x.e)));
    const who = U.pick(T.names);
    const Who = who.charAt(0).toUpperCase() + who.slice(1);
    const max = [5, 10, 15, 20, 30][L - 1];
    const type = L >= 5 ? U.pick(['add', 'sub', 'mul']) : L >= 2 ? U.pick(['add', 'sub']) : 'add';
    let text, ans, html;
    if (type === 'add') {
      const a = U.rand(1, max - 1), b = U.rand(1, max - a);
      text = Who + ' té ' + a + ' ' + (a === 1 ? o.sg : o.pl) + ' i en troba ' + b + ' més. ' + quant(o) + ' té ara?';
      ans = a + b; html = L <= 3 ? V.group(o.e, a) + '<span class="opsign">+</span>' + V.group(o.e, b) : '';
    } else if (type === 'sub') {
      const a = U.rand(2, max), b = U.rand(1, a - 1);
      text = Who + ' té ' + a + ' ' + o.pl + ' i en regala ' + b + '. ' + quant(o) + ' li queden?';
      ans = a - b; html = L <= 3 ? V.group(o.e, a - b) + '<span class="crossed">' + V.group(o.e, b) + '</span>' : '';
    } else {
      const g = U.rand(2, 5), k = U.pick([2, 3, 5]);
      text = 'Hi ha ' + g + ' cistelles i a cada cistella hi ha ' + k + ' ' + o.pl + '. ' + quant(o) + ' hi ha en total?';
      ans = g * k; html = Array.from({ length: g }, () => '<span class="basket">' + V.group(o.e, k) + '</span>').join('');
    }
    return numericEx(ctx, { say: [ca(text)], prompt: { html: '<div class="story-q">' + U.esc(text) + '</div><div class="opvis">' + html + '</div>' }, countable: L <= 3, hint: [ca(type === 'add' ? 'Si en troba més, en té més: suma.' : type === 'sub' ? 'Si en regala, en té menys: resta.' : 'Suma les cistelles una a una.')] }, ans, 0, ans + 10);
  };

  G['m.mult'] = (ctx) => {
    const L = ctx.level, o = obj();
    const table = { 1: [2], 2: [2, 5, 10], 3: [2, 5, 10], 4: [2, 3, 5, 10], 5: [3, 4, 5] }[L];
    const k = U.pick(table), g = U.rand(1, L <= 2 ? 5 : 10);
    const vis = L <= 3;
    const html = vis ? Array.from({ length: g }, () => '<span class="basket">' + V.group(o.e, k) + '</span>').join('') : '';
    return numericEx(ctx, { say: [ca(vis ? g + ' grups de ' + k + '. Quants n\'hi ha en total?' : g + ' per ' + k + '. Quant fa?')], prompt: { html: '<div class="opvis">' + html + '</div><div class="equation"><span>' + g + '</span><span>×</span><span>' + k + '</span><span>=</span><span class="gap">?</span></div>' }, countable: vis, hint: [ca('Compta de ' + k + ' en ' + k + ': ' + Array.from({ length: Math.min(g, 4) }, (_, i) => (i + 1) * k).join(', ') + '...')], praise: [ca(g + ' per ' + k + ' fa ' + g * k + '.')] }, g * k, 0, g * k + 12);
  };

  OM.gen = OM.gen || {};
  Object.assign(OM.gen, G);
})();
