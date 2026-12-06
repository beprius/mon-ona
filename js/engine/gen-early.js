/* Generadors de les parades noves d'I3 i I5 (v2.5) als mons de les lletres i dels números.
 * I3: gran o petit (mides, llarg/curt, alt/baix), molts o pocs (quantificadors), els daus (reconèixer quantitats d'un cop d'ull),
 *     com es diu? (vocabulari oral), paraules llargues i curtes (consciència fonològica), troba la igual (discriminació visual).
 * I5: primer, segon, tercer (ordinals), abans i després (anterior i posterior), els dies de la setmana, mesurem (unitats no convencionals).
 * Reaprofiten els components choice i build. Instruccions bilingües amb OM.L; el contingut català té llengua fixa. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const T = (c, e) => OM.L(c, e);
  const ca = (text) => ({ text, lang: 'ca' });
  const M = () => OM.content.math;
  const CAT = () => OM.content.catalan;
  const G = {};

  const sized = (e, px) => '<span class="opt-pic"><span class="emo" aria-hidden="true" style="font-size:' + px + 'px">' + e + '</span></span>';
  const numOpt = (n) => ({ value: n, html: '<span class="num">' + n + '</span>', key: String(n).length === 1 ? String(n) : null });
  const nums = (answer, n, lo, hi) => U.numOptions(answer, n, lo, hi).map(numOpt);
  const animals = () => M().objects.filter((o) => ['🐱', '🐶', '🐟', '🦆', '🐞', '🐣', '🐸', '🦋', '🐑'].includes(o.e));
  const bar = (len, hex, w, h) => '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true"><rect x="2" y="2" width="' + (len - 4) + '" height="' + (h - 4) + '" rx="' + Math.min(18, (h - 4) / 2) + '" fill="' + hex + '"/></svg>';
  const tower = (len, hex) => '<svg viewBox="0 0 70 190" width="70" height="190" aria-hidden="true"><rect x="8" y="' + (188 - len) + '" width="54" height="' + len + '" rx="8" fill="' + hex + '"/></svg>';

  /* ---------- I3 · Gran o petit? ---------- */
  G['m.size'] = (ctx) => {
    const L = ctx.level, C = M().colors;
    const mode = L <= 2 ? 'big' : L === 3 ? 'long' : L === 4 ? 'tall' : U.pick(['big', 'long', 'tall']);
    const n = L === 1 ? 2 : L <= 3 ? 3 : 4;
    const asksMost = L === 1 || Math.random() < 0.6;
    const vals = { big: [44, 70, 100, 130], long: [70, 130, 190, 250], tall: [50, 95, 140, 185] }[mode];
    const idx = L === 1 ? U.pick([[0, 3], [0, 2], [1, 3]]) : U.sample([0, 1, 2, 3], n);
    const ans = asksMost ? Math.max(...idx) : Math.min(...idx);
    const o = U.pick(animals()), col = U.pick(C);
    const words = {
      big: asksMost ? ['el més gran', 'the biggest'] : ['el més petit', 'the smallest'],
      long: asksMost ? ['la serp més llarga', 'the longest snake'] : ['la serp més curta', 'the shortest snake'],
      tall: asksMost ? ['la torre més alta', 'the tallest tower'] : ['la torre més baixa', 'the shortest tower'],
    }[mode];
    const draw = (i) => (mode === 'big' ? sized(o.e, vals[i]) : mode === 'long' ? '<span class="opt-pic">' + bar(vals[i], col.hex, 260, 46) + '</span>' : '<span class="opt-pic">' + tower(vals[i], col.hex) + '</span>');
    const what = T('Toca ' + words[0] + '.', 'Click ' + words[1] + '.');
    return {
      kind: 'choice', layout: mode === 'long' ? 'grid' : 'row', say: [what], prompt: { html: '' },
      options: U.shuffle(idx).map((i) => ({ value: i, html: draw(i) })), answer: ans,
      hint: [T('Compara-les una amb l\'altra. Fixa\'t en la mida.', 'Compare them with each other. Look at the size.')],
      praise: [T('Molt bé! És ' + words[0] + '.', 'Well done! That is ' + words[1] + '.')],
    };
  };

  /* ---------- I3 · Molts o pocs? ---------- */
  G['m.many'] = (ctx) => {
    const L = ctx.level, o = U.pick(M().objects);
    const groups = L <= 2 ? 2 : 3;
    const many = U.rand(L === 1 ? 8 : 6, L === 1 ? 10 : 9), few = U.rand(1, L === 1 ? 2 : 3);
    const sets = groups === 2 ? { many, few } : { many, few, none: 0 };
    const ask = groups === 2 ? U.pick(['many', 'few']) : U.pick(['many', 'few', 'none']);
    const q = { many: ['On n\'hi ha molts?', 'Where are there many?'], few: ['On n\'hi ha pocs?', 'Where are there only a few?'], none: ['On no n\'hi ha cap?', 'Where are there none?'] }[ask];
    const html = (k) => '<span class="cmpgroup">' + V.emo('🧺') + (sets[k] ? V.group(o.e, sets[k]) : '') + '</span>';
    return {
      kind: 'choice', layout: 'row', say: [T(q[0], q[1])], prompt: { html: '' },
      options: U.shuffle(Object.keys(sets)).map((k) => ({ value: k, html: html(k) })), answer: ask,
      hint: [ask === 'none' ? T('Busca la cistella buida.', 'Look for the empty basket.') : T('Mira quina cistella és plena i quina té només un parell.', 'Look at which basket is full and which has just a couple.')],
      praise: [T({ many: 'Sí, aquí n\'hi ha molts!', few: 'Sí, aquí n\'hi ha pocs!', none: 'Sí, aquí no n\'hi ha cap!' }[ask], { many: 'Yes, there are many here!', few: 'Yes, there are only a few here!', none: 'Yes, there are none here!' }[ask])],
    };
  };

  /* ---------- I3 · Els daus ---------- */
  const PIPS = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] };
  const die = (n, size) => '<svg viewBox="0 0 120 120" width="' + size + '" height="' + size + '" aria-hidden="true"><rect x="4" y="4" width="112" height="112" rx="22" fill="#fff" stroke="#334155" stroke-width="5"/>' +
    PIPS[n].map(([x, y]) => '<circle cx="' + (x * 30) + '" cy="' + (y * 30) + '" r="11" fill="#1e293b"/>').join('') + '</svg>';
  G['m.dice'] = (ctx) => {
    const L = ctx.level;
    if (L >= 5) {
      const a = U.rand(1, 6), b = U.rand(1, 6);
      return {
        kind: 'choice', layout: 'nums', keys: true, say: [T('Quants punts hi ha entre els dos daus?', 'How many dots are there on the two dice?')],
        prompt: { html: '<div class="bigq">' + die(a, 130) + die(b, 130) + '</div>' }, options: nums(a + b, 4, 1, 12), answer: a + b, countable: true,
        hint: [T('Mira el primer dau sense comptar i després continua comptant amb l\'altre.', 'Look at the first die without counting, then keep counting with the other one.')],
        praise: [T(a + ' i ' + b + ' fan ' + (a + b) + '.', a + ' and ' + b + ' make ' + (a + b) + '.')],
      };
    }
    const hi = [3, 4, 6, 6][L - 1];
    const n = U.rand(1, hi);
    return {
      kind: 'choice', layout: 'nums', keys: true, say: [T('Quants punts té el dau?', 'How many dots are on the die?')],
      prompt: { html: '<div class="bigq">' + die(n, 170) + '</div>' }, options: nums(n, L === 1 ? 3 : 4, 1, 6), answer: n, countable: true,
      hint: [T('Toca cada punt i compta: u, dos, tres...', 'Point to each dot and count: one, two, three...')],
      praise: [T('Sí, ' + (n === 1 ? 'un punt!' : n + ' punts!'), 'Yes, ' + n + (n === 1 ? ' dot!' : ' dots!'))],
    };
  };

  /* ---------- I3 · Com es diu? (vocabulari oral) ---------- */
  const picOpt = (w, speaker) => ({ value: w.w, html: '<span class="opt-pic">' + V.emo(w.e) + '</span>', say: [ca(w.w)], speaker: !!speaker });
  function wordPool(maxLv) { return CAT().words.filter((w) => w.lv <= maxLv); }
  function otherWords(pool, target, n, test) {
    const out = [], seen = new Set([target.e]);
    U.shuffle(pool).forEach((w) => { if (out.length < n && !seen.has(w.e) && (!test || test(w))) { seen.add(w.e); out.push(w); } });
    return out;
  }
  function freshWord(ctx, pool, tag) {
    const f = pool.filter((w) => !ctx.used.has(tag + w.w));
    const w = U.pick(f.length ? f : pool);
    ctx.used.add(tag + w.w);
    return w;
  }
  G['r.vocab'] = (ctx) => {
    const L = ctx.level;
    const pool = wordPool(Math.min(3, 1 + Math.floor(L / 2)));
    const w = freshWord(ctx, pool, 'vocab:');
    const opts = U.shuffle([w].concat(otherWords(pool, w, [2, 3, 4, 4, 6][L - 1] - 1)));
    return {
      kind: 'choice', layout: opts.length > 4 ? 'grid' : 'row', say: [T('On és', 'Where is'), ca(w.w)],
      prompt: { html: '<button class="bigsay" data-say="1">🔊</button>', sayBtn: [ca(w.w)] },
      options: opts.map((x) => picOpt(x)), answer: w.w,
      hint: [T('Escolta-ho una altra vegada:', 'Listen again:'), ca(w.w)], praise: [ca(w.w)],
    };
  };

  /* ---------- I3 · Paraules llargues i curtes ---------- */
  G['r.long'] = (ctx) => {
    const L = ctx.level;
    const pool = wordPool(3);
    const by = (k) => pool.filter((w) => w.s.length === k);
    const longer = L <= 2 || L === 5 || Math.random() < 0.5;
    let pair;
    if (L <= 2) pair = [U.pick(by(1)), U.pick(by(3).concat(L === 1 ? by(4) : []))];
    else if (L <= 4) pair = U.pick([[U.pick(by(2)), U.pick(by(3).concat(by(4)))], [U.pick(by(1)), U.pick(by(2))]]);
    else pair = [U.pick(by(1)), U.pick(by(2)), U.pick(by(3).concat(by(4)))];
    pair = pair.filter(Boolean);
    const sorted = pair.slice().sort((a, b) => a.s.length - b.s.length);
    const t = longer ? sorted[sorted.length - 1] : sorted[0];
    const opts = U.shuffle(pair);
    return {
      kind: 'choice', layout: 'row',
      say: [T('Escolta:', 'Listen:')].concat(opts.map((w) => ca(w.w))).concat([longer ? T('Quina paraula és més llarga?', 'Which word is longer?') : T('Quina paraula és més curta?', 'Which word is shorter?')]),
      prompt: { html: '' }, options: opts.map((w) => picOpt(w, true)), answer: t.w,
      hint: [T('Pica de mans per cada tros de la paraula.', 'Clap once for each part of the word.')].concat(opts.map((w) => ca(w.s.join('... ')))),
      praise: [ca(t.s.join(', ')), T(t.s.length === 1 ? 'Un sol tros.' : t.s.length + ' trossos.', t.s.length === 1 ? 'Just one part.' : t.s.length + ' parts.')],
    };
  };

  /* ---------- I3 · Troba la igual (discriminació visual) ---------- */
  const LOOK = {
    1: [['🍎', '🍐', '🍊', '🍋'], ['🐱', '🐶', '🐰', '🐭'], ['🚗', '🚌', '🚲', '🚂'], ['⭐', '🌙', '☀️', '☁️']],
    2: [['A', 'O', 'M', 'S'], ['E', 'P', 'L', 'U'], ['I', 'T', 'N', 'O'], ['M', 'A', 'P', 'S']],
    3: [['b', 'd', 'p', 'q'], ['m', 'n', 'u', 'w'], ['E', 'F', 'L', 'T'], ['O', 'C', 'Q', 'G']],
    4: [['ma', 'am', 'na', 'mo'], ['pa', 'ap', 'pe', 'ba'], ['lo', 'ol', 'la', 'le'], ['si', 'is', 'se', 'su']],
    5: [['sol', 'los', 'sal', 'sou'], ['pa', 'pi', 'ap', 'po'], ['mel', 'mal', 'lem', 'mol'], ['nas', 'san', 'nus', 'mas']],
  };
  G['r.same'] = (ctx) => {
    const L = ctx.level;
    const set = U.pick(LOOK[L]);
    const n = L === 1 ? 3 : 4;
    const opts = U.shuffle(set.slice(0, 1).concat(U.sample(set.slice(1), n - 1)));
    const t = set[0];
    const isEmoji = L === 1;
    // Lletres i síl·labes tal com s'escriuen (b/d/p/q han de ser minúscules perquè tinguin sentit).
    const show = (x) => (isEmoji ? V.emo(x, 'xl') : '<span class="letter' + (L === 3 ? ' lower' : L >= 4 ? ' syl' : '') + '">' + U.esc(L === 3 ? x : OM.text.ca(x)) + '</span>');
    return {
      kind: 'choice', layout: 'row',
      say: [isEmoji ? T('Busca el dibuix que és igual que el de dalt.', 'Find the picture that is the same as the one at the top.') : T('Busca el que és igual que el de dalt. Mira-ho molt bé!', 'Find the one that is the same as the one at the top. Look very carefully!')],
      prompt: { html: '<div class="bigq">' + show(t) + '</div>' },
      options: opts.map((x) => ({ value: x, html: isEmoji ? '<span class="opt-pic">' + V.emo(x) + '</span>' : show(x) })), answer: t,
      hint: [T('Mira la forma i cap on gira cada lletra.', 'Look at the shape and which way each letter faces.')],
      praise: [T('Molt bé, són iguals!', 'Great, they are the same!')],
    };
  };

  /* ---------- I5 · Primer, segon, tercer ---------- */
  const ORD = [['primer', 'first'], ['segon', 'second'], ['tercer', 'third'], ['quart', 'fourth'], ['cinquè', 'fifth'], ['sisè', 'sixth'], ['setè', 'seventh']];
  G['m.ordinal'] = (ctx) => {
    const L = ctx.level;
    const n = [3, 4, 5, 6, 7][L - 1];
    const row = U.sample(animals(), n);
    const last = L >= 4 && Math.random() < 0.25;
    const k = last ? n - 1 : U.rand(0, n - 1);
    const word = last ? ['l\'últim', 'the last'] : ['el ' + ORD[k][0], 'the ' + ORD[k][1]];
    return {
      kind: 'choice', layout: 'row',
      say: [T('Els animals fan cua per pujar al tren. La cua comença a l\'esquerra, on hi ha la bandera. Toca ' + word[0] + ' de la cua.', 'The animals are lining up to get on the train. The line starts on the left, next to the flag. Click ' + word[1] + ' in line.')],
      prompt: { html: '<div class="bigq">🚂 🏁 ➡️</div>' },
      options: row.map((o, i) => ({ value: i, html: '<span class="opt-pic">' + V.emo(o.e) + '</span>' })), answer: k,
      hint: [T('Comença per l\'esquerra i compta: primer, segon, tercer...', 'Start on the left and count: first, second, third...')],
      praise: [T('Sí, és ' + word[0] + '!', 'Yes, that is ' + word[1] + '!')],
    };
  };

  /* ---------- I5 · Abans i després ---------- */
  G['m.before'] = (ctx) => {
    const L = ctx.level;
    const hi = [10, 15, 20, 30, 50][L - 1];
    const after = L === 1 || Math.random() < 0.5;
    const n = after ? U.rand(1, hi - 1) : U.rand(2, hi);
    const ans = after ? n + 1 : n - 1;
    const row = after ? '<span class="seq">' + n + '</span><span class="seq gap">?</span>' : '<span class="seq gap">?</span><span class="seq">' + n + '</span>';
    return {
      kind: 'choice', layout: 'nums', keys: ans < 10,
      say: [after ? T('Quin número va just després del ' + n + '?', 'Which number comes right after ' + n + '?') : T('Quin número va just abans del ' + n + '?', 'Which number comes right before ' + n + '?')],
      prompt: { html: '<div class="seqrow">' + row + '</div>' }, options: nums(ans, L === 1 ? 3 : 4, 0, hi + 2), answer: ans,
      hint: [after ? T('Compta endavant des del ' + n + '.', 'Count forward from ' + n + '.') : T('Compta enrere des del ' + n + '.', 'Count backward from ' + n + '.')],
      praise: [after ? T('Després del ' + n + ' ve el ' + ans + '.', 'After ' + n + ' comes ' + ans + '.') : T('Abans del ' + n + ' va el ' + ans + '.', 'Before ' + n + ' comes ' + ans + '.')],
    };
  };

  /* ---------- I5 · Els dies de la setmana ---------- */
  const DAYS = ['dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte', 'diumenge'];
  const dayOpt = (d) => ({ value: d, html: '<span class="letter syl" style="font-size:clamp(18px, 4.4vw, 38px)">' + U.esc(OM.text.ca(d)) + '</span>', say: [ca(d)] });
  G['m.days'] = (ctx) => {
    const L = ctx.level;
    const i = U.rand(0, 6);
    if (L === 4) {
      const s = U.rand(0, 3), seq = DAYS.slice(s, s + 4);
      return {
        kind: 'build', style: 'train', lang: 'ca', joiner: ' ',
        say: [T('Ordena els dies de la setmana. Comença pel', 'Put the days of the week in order. Start with'), ca(seq[0])],
        prompt: { html: '' }, target: seq.map((d) => OM.text.ca(d)), tiles: U.shuffle(seq.map((d) => OM.text.ca(d))), sayTiles: true,
        hint: [T('Digues els dies en veu alta:', 'Say the days out loud:'), ca(DAYS.join(', '))],
      };
    }
    let q, ans;
    if (L === 5) {
      const tomorrow = Math.random() < 0.5;
      ans = DAYS[(i + (tomorrow ? 1 : 6)) % 7];
      q = [T('Avui és', 'Today is'), ca(DAYS[i]), tomorrow ? T('Quin dia serà demà?', 'What day will it be tomorrow?') : T('Quin dia va ser ahir?', 'What day was it yesterday?')];
    } else {
      const after = L <= 2 || Math.random() < 0.5;
      const j = after ? U.rand(0, 5) : U.rand(1, 6);
      ans = DAYS[after ? j + 1 : j - 1];
      q = [after ? T('Quin dia va després de', 'Which day comes after') : T('Quin dia va abans de', 'Which day comes before'), ca(DAYS[j])];
    }
    const opts = U.shuffle([ans].concat(U.sample(DAYS.filter((d) => d !== ans), L === 1 ? 2 : 3)));
    return {
      kind: 'choice', layout: 'grid', say: q, prompt: { html: '<div class="bigq">📅</div>' }, options: opts.map(dayOpt), answer: ans,
      hint: [T('Digues els dies en ordre:', 'Say the days in order:'), ca(DAYS.join(', '))], praise: [ca(ans)],
    };
  };

  /* ---------- I5 · Mesurem ---------- */
  const UNITW = 62;
  const ruler = (n, hex) => '<svg viewBox="0 0 ' + (n * UNITW + 8) + ' 92" width="' + (n * UNITW + 8) + '" height="92" style="max-width:100%;height:auto" aria-hidden="true">' +
    '<rect x="4" y="4" width="' + (n * UNITW) + '" height="34" rx="12" fill="' + hex + '"/>' +
    Array.from({ length: n }, (_, k) => '<rect x="' + (6 + k * UNITW) + '" y="50" width="' + (UNITW - 4) + '" height="36" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>').join('') + '</svg>';
  G['m.measure'] = (ctx) => {
    const L = ctx.level, C = M().colors;
    if (L >= 4) {
      const a = U.rand(3, 9);
      let b = U.rand(2, 9); while (b === a) b = U.rand(2, 9);
      const [c1, c2] = U.sample(C.slice(0, 4), 2);
      const d = Math.abs(a - b), longer = a > b ? c1 : c2;
      return {
        kind: 'choice', layout: 'nums', keys: true,
        say: [T('Quants blocs més llarga és la cinta ' + longer.caf + '?', 'How many blocks longer is the ' + longer.id + ' ribbon?')],
        prompt: { html: '<div class="countbox">' + ruler(a, c1.hex) + '<br>' + ruler(b, c2.hex) + '</div>' }, countable: true,
        options: nums(d, 4, 1, 9), answer: d,
        hint: [T('Compta els blocs de cada cinta i mira quants en sobren.', 'Count the blocks under each ribbon and see how many more there are.')],
        praise: [T('Sí, ' + d + (d === 1 ? ' bloc' : ' blocs') + ' més llarga.', 'Yes, ' + d + (d === 1 ? ' block' : ' blocks') + ' longer.')],
      };
    }
    const n = U.rand(3, [5, 7, 10][L - 1]);
    const col = U.pick(C);
    return {
      kind: 'choice', layout: 'nums', keys: true,
      say: [T('Mesurem la cinta amb blocs. Quants blocs fa de llarg?', 'Let\'s measure the ribbon with blocks. How many blocks long is it?')],
      prompt: { html: '<div class="countbox">' + ruler(n, col.hex) + '</div>' }, countable: true,
      options: nums(n, L === 1 ? 3 : 4, 1, 12), answer: n,
      hint: [T('Compta els blocs grocs de sota la cinta.', 'Count the yellow blocks under the ribbon.')],
      praise: [T('La cinta fa ' + n + ' blocs de llarg.', 'The ribbon is ' + n + ' blocks long.')],
    };
  };

  Object.assign(OM.gen, G);
})();
