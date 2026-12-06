/* Generadors del cicle mitjà (v2.7, 3r–4t) del món dels números (Decret 175/2022, competència matemàtica):
 * valor de posició fins a 10.000, arrodonir, sumes i restes portant, taules de multiplicar, multiplicar per una xifra,
 * dividir (exacta i amb residu), fraccions (dibuix, d'una quantitat, comparar), hores i minuts, mesures i conversions,
 * angles, perímetre i problemes de dues operacions. Reaprofiten choice, type i build. Nivells 1..5. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const T = (c, e) => OM.L(c, e);
  const G = {};
  const fmt = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n));
  const numOpt = (n) => ({ value: n, html: '<span class="num">' + fmt(n) + '</span>', key: String(n).length === 1 ? String(n) : null });
  /** Opcions numèriques properes (errors típics: ±1, ±10, ±100) sense repetir. */
  function nearOpts(ans, n, steps) {
    const set = new Set([ans]);
    for (const st of U.shuffle((steps || [1, 10, 100]).flatMap((x) => [x, -x]))) { if (set.size >= n) break; if (ans + st >= 0) set.add(ans + st); }
    let k = 2; while (set.size < n) { set.add(ans + k); k++; }
    return Array.from(set).map(numOpt);
  }
  /** Numèric: elecció o, als nivells alts, escriure amb el teclat. */
  function numEx(ctx, base, ans, steps) {
    if (ctx.level >= 4 && Math.random() < 0.4) return Object.assign(base, { kind: 'type', numeric: true, answer: String(ans) });
    const opts = nearOpts(ans, ctx.level <= 1 ? 3 : 4, steps);
    return Object.assign(base, { kind: 'choice', layout: 'nums', keys: false, options: U.shuffle(opts), answer: ans });
  }
  const eq = (parts) => '<div class="equation">' + parts.map((p) => '<span' + (p === '?' ? ' class="gap"' : '') + '>' + p + '</span>').join('') + '</div>';
  const vert = (a, b, op) => '<div class="countbox" style="font:700 clamp(34px, 6vh, 56px)/1.15 var(--ui);text-align:right;letter-spacing:.12em;min-width:170px">' +
    '<div>' + a + '</div><div style="border-bottom:5px solid currentColor">' + op + ' ' + b + '</div><div style="color:#8b5cf6">?</div></div>';

  /* ---------- Valor de posició ---------- */
  const PLACES = [['unitats', 'ones', 1], ['desenes', 'tens', 10], ['centenes', 'hundreds', 100], ['milers', 'thousands', 1000]];
  G['m3.place'] = (ctx) => {
    const L = ctx.level;
    const max = [999, 999, 9999, 9999, 99999][L - 1];
    const n = U.rand(L <= 2 ? 100 : 1000, max);
    const digits = String(n).split('').reverse().map(Number);
    if (L >= 3 && Math.random() < 0.5) {
      // Compondre: 3 milers, 4 centenes, 0 desenes i 7 unitats
      const parts = digits.map((d, i) => [d, PLACES[Math.min(i, 3)]]).reverse().filter((p, i) => i < 4);
      const ca = parts.map(([d, p]) => d + ' ' + p[0]).join(', '), en = parts.map(([d, p]) => d + ' ' + p[1]).join(', ');
      return numEx(ctx, { say: [T('Quin número és? ' + ca + '.', 'Which number is it? ' + en + '.')], prompt: { html: '<div class="bigq" style="font-size:40px">' + parts.map(([d, p]) => '<span class="num">' + d + '</span><small style="font-size:18px">' + U.esc(OM.Lt(p[0], p[1])) + '</small>').join(' ') + '</div>' },
        hint: [T('Escriu les xifres en ordre: milers, centenes, desenes i unitats.', 'Write the digits in order: thousands, hundreds, tens and ones.')], praise: [T('És el ' + fmt(n) + '.', 'It is ' + fmt(n) + '.')] }, n, [1, 10, 100, 1000]);
    }
    const k = U.rand(0, Math.min(digits.length - 1, 3));
    const p = PLACES[k];
    return {
      kind: 'choice', layout: 'nums', keys: true, say: [T('Quantes ' + p[0] + ' té el número ' + fmt(n) + '? Fixa\'t en la xifra de les ' + p[0] + '.', 'How many ' + p[1] + ' are in ' + fmt(n) + '? Look at the ' + p[1] + ' digit.')],
      prompt: { html: '<div class="bigq"><span class="num" style="font-size:72px">' + fmt(n) + '</span></div>' },
      options: U.shuffle(Array.from(new Set([digits[k]].concat(U.sample(digits.filter((d) => d !== digits[k]), 3), [(digits[k] + 1) % 10, (digits[k] + 9) % 10]))).slice(0, 4)).map((d) => ({ value: d, html: '<span class="num">' + d + '</span>', key: String(d) })),
      answer: digits[k],
      hint: [T('Comptant des de la dreta: unitats, desenes, centenes, milers.', 'Counting from the right: ones, tens, hundreds, thousands.')], praise: [T(fmt(n) + ' té ' + digits[k] + ' ' + p[0] + '.', fmt(n) + ' has ' + digits[k] + ' ' + p[1] + '.')],
    };
  };
  G['m3.round'] = (ctx) => {
    const L = ctx.level;
    const to = L <= 2 ? 10 : L <= 4 ? U.pick([10, 100]) : U.pick([100, 1000]);
    let n = U.rand(to === 10 ? 11 : to === 100 ? 101 : 1001, to === 10 ? 99 : to === 100 ? 999 : 9999);
    if (n % to === 0) n += 3;
    const ans = Math.round(n / to) * to;
    const w = { 10: ['desena', 'ten'], 100: ['centena', 'hundred'], 1000: ['miler', 'thousand'] }[to];
    return {
      kind: 'choice', layout: 'nums', keys: false, say: [T('Arrodoneix el ' + fmt(n) + ' a la ' + w[0] + ' més propera.', 'Round ' + fmt(n) + ' to the nearest ' + w[1] + '.')],
      prompt: { html: '<div class="bigq"><span class="num" style="font-size:72px">' + fmt(n) + '</span></div>' },
      options: U.shuffle([ans, ans === Math.floor(n / to) * to ? ans + to : Math.floor(n / to) * to, ans + 2 * to].map(numOpt)), answer: ans,
      hint: [T('Mira la xifra de la dreta: si és 5 o més, puja; si és menys de 5, baixa.', 'Look at the next digit: 5 or more rounds up, less than 5 rounds down.')], praise: [T('Sí, el ' + fmt(n) + ' queda més a prop del ' + fmt(ans) + '.', 'Yes, ' + fmt(n) + ' is closer to ' + fmt(ans) + '.')],
    };
  };

  /* ---------- Sumes i restes portant ---------- */
  G['m3.addsub'] = (ctx) => {
    const L = ctx.level;
    const hi = [99, 999, 999, 9999, 9999][L - 1];
    const sub = Math.random() < 0.5;
    let a = U.rand(Math.floor(hi / 10), hi), b = U.rand(Math.floor(hi / 20), Math.floor(hi / 2));
    if (sub && b > a) [a, b] = [b, a];
    const ans = sub ? a - b : a + b;
    return numEx(ctx, { say: [sub ? T('Resta: ' + a + ' menys ' + b + '. Recorda que de vegades cal portar-ne.', 'Subtract: ' + a + ' minus ' + b + '. Remember you may need to regroup.') : T('Suma: ' + a + ' més ' + b + '. Recorda que de vegades en portem.', 'Add: ' + a + ' plus ' + b + '. Remember you may need to carry.')],
      prompt: { html: vert(a, b, sub ? '−' : '+') }, hint: [T('Comença per les unitats, a la dreta de tot.', 'Start with the ones, on the far right.')], praise: [T('Molt bé, és ' + ans + '!', 'Great, it is ' + ans + '!')] }, ans, [1, 10, 100]);
  };

  /* ---------- Multiplicar i dividir ---------- */
  G['m3.tables'] = (ctx) => {
    const L = ctx.level;
    const tabs = [[2, 5, 10], [2, 3, 4, 5, 10], [3, 4, 6, 7], [6, 7, 8, 9], [2, 3, 4, 5, 6, 7, 8, 9]][L - 1];
    const a = U.pick(tabs), b = U.rand(1, 10);
    const missing = L >= 4 && Math.random() < 0.35;
    if (missing) return numEx(ctx, { say: [T(a + ' per quant fan ' + a * b + '?', a + ' times what equals ' + a * b + '?')], prompt: { html: eq([a, '×', '?', '=', a * b]) }, hint: [T('Recita la taula del ' + a + ' fins arribar a ' + a * b + '.', 'Say the ' + a + ' times table until you reach ' + a * b + '.')] }, b, [1, 2]);
    return numEx(ctx, { say: [T(a + ' per ' + b + '?', a + ' times ' + b + '?')], prompt: { html: eq([a, '×', b, '=', '?']) }, hint: [T('Taula del ' + a + ': compta de ' + a + ' en ' + a + '.', 'The ' + a + ' times table: count by ' + a + 's.')], praise: [T(a + ' per ' + b + ' fan ' + a * b + '.', a + ' times ' + b + ' is ' + a * b + '.')] }, a * b, [a, b, 1]);
  };
  G['m3.mult'] = (ctx) => {
    const L = ctx.level;
    const a = U.rand([11, 12, 21, 101, 201][L - 1], [24, 49, 99, 499, 999][L - 1]), b = U.rand(2, L <= 2 ? 5 : 9);
    return numEx(ctx, { say: [T('Multiplica ' + a + ' per ' + b + '.', 'Multiply ' + a + ' by ' + b + '.')], prompt: { html: vert(a, b, '×') }, hint: [T('Multiplica primer les unitats, després les desenes i després les centenes. Si en portes, suma-les.', 'Multiply the ones first, then the tens and the hundreds. Add what you carry.')], praise: [T('Fa ' + a * b + '.', 'It is ' + a * b + '.')] }, a * b, [b, 10, 1]);
  };
  G['m3.div'] = (ctx) => {
    const L = ctx.level;
    const d = U.rand(2, L <= 2 ? 5 : 9), q = U.rand(2, L <= 3 ? 10 : 25);
    const withRest = L >= 4 && Math.random() < 0.5;
    const r = withRest ? U.rand(1, d - 1) : 0;
    const n = d * q + r;
    const it = U.pick([['caramels', 'candies', '🍬'], ['cromos', 'stickers', '🃏'], ['llapis', 'pencils', '✏️'], ['galetes', 'cookies', '🍪']]);
    if (withRest) {
      return numEx(ctx, { say: [T('Repartim ' + n + ' ' + it[0] + ' entre ' + d + ' amics, tots igual. Quants en sobren?', 'We share ' + n + ' ' + it[1] + ' equally among ' + d + ' friends. How many are left over?')], prompt: { html: '<div class="bigq">' + V.emo(it[2]) + eq([n, ':', d]).replace('<div class="equation">', '<div class="equation" style="display:inline-flex">') + '</div>' },
        hint: [T('Cada amic en rep ' + q + '. ' + d + ' per ' + q + ' fan ' + d * q + '. Quants en falten per arribar a ' + n + '?', 'Each friend gets ' + q + '. ' + d + ' times ' + q + ' is ' + d * q + '. How many more to reach ' + n + '?')], praise: [T('En sobren ' + r + '. És el residu.', r + ' left over. That is the remainder.')] }, r, [1, 2]);
    }
    return numEx(ctx, { say: [T('Repartim ' + n + ' ' + it[0] + ' entre ' + d + ' amics, tots igual. Quants en toca a cadascú?', 'We share ' + n + ' ' + it[1] + ' equally among ' + d + ' friends. How many does each one get?')], prompt: { html: eq([n, ':', d, '=', '?']) },
      hint: [T('Pensa en la taula del ' + d + ': ' + d + ' per quant fan ' + n + '?', 'Think of the ' + d + ' times table: ' + d + ' times what is ' + n + '?')], praise: [T(n + ' entre ' + d + ' fan ' + q + '.', n + ' divided by ' + d + ' is ' + q + '.')] }, q, [1, 2, 10]);
  };

  /* ---------- Fraccions ---------- */
  const fr = (a, b) => '<span class="num" style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;font-size:46px"><span>' + a + '</span><span style="border-top:4px solid currentColor;padding-top:2px">' + b + '</span></span>';
  function pie(k, n, size) {
    const s = size || 150, r = s / 2 - 6, c = s / 2;
    let out = '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true">';
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      const x0 = c + r * Math.cos(a0), y0 = c + r * Math.sin(a0), x1 = c + r * Math.cos(a1), y1 = c + r * Math.sin(a1);
      out += n === 1 ? '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="' + (k ? '#f97316' : '#fff') + '" stroke="#334155" stroke-width="4"/>'
        : '<path d="M' + c + ' ' + c + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (1 / n > 0.5 ? 1 : 0) + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z" fill="' + (i < k ? '#f97316' : '#fff') + '" stroke="#334155" stroke-width="4"/>';
    }
    return out + '</svg>';
  }
  const FRN = { 2: ['meitat', 'half', 'mitjos', 'halves'], 3: ['terç', 'third', 'terços', 'thirds'], 4: ['quart', 'fourth', 'quarts', 'fourths'], 5: ['cinquè', 'fifth', 'cinquens', 'fifths'], 6: ['sisè', 'sixth', 'sisens', 'sixths'], 8: ['vuitè', 'eighth', 'vuitens', 'eighths'], 10: ['desè', 'tenth', 'desens', 'tenths'] };
  const frName = (a, b) => (b === 2 && a === 1 ? ['un mig', 'one half'] : [a + ' ' + (a === 1 ? FRN[b][0] : FRN[b][2]), a + ' ' + (a === 1 ? FRN[b][1] : FRN[b][3])]);
  G['m3.frac'] = (ctx) => {
    const L = ctx.level;
    const dens = [[2, 4], [2, 3, 4], [3, 4, 5, 6], [4, 5, 6, 8], [5, 6, 8, 10]][L - 1];
    const b = U.pick(dens), a = U.rand(1, b - 1);
    if (L >= 3 && Math.random() < 0.45) {
      // Fracció d'una quantitat: 1/4 de 12
      const unit = U.rand(2, L >= 5 ? 9 : 6), tot = b * unit, aa = L >= 4 ? a : 1;
      const nm = frName(aa, b);
      return numEx(ctx, { say: [T('Quant és ' + nm[0] + ' de ' + tot + '?', 'What is ' + nm[1] + ' of ' + tot + '?')], prompt: { html: '<div class="bigq">' + fr(aa, b) + '<span class="num" style="font-size:40px">de ' + tot + '</span></div>' },
        hint: [T('Divideix ' + tot + ' en ' + b + ' parts iguals: cada part és ' + unit + '. Després agafa\'n ' + aa + '.', 'Split ' + tot + ' into ' + b + ' equal parts: each part is ' + unit + '. Then take ' + aa + '.')], praise: [T('Sí, ' + aa * unit + '.', 'Yes, ' + aa * unit + '.')] }, aa * unit, [1, unit]);
    }
    const nm = frName(a, b);
    const cands = [[a, b], [b - a, b], [a, b + 1], [a + 1, b]].filter(([x, y]) => x > 0 && x < y && FRN[y]);
    const uniq = []; cands.forEach((c) => { if (!uniq.some((u) => u[0] === c[0] && u[1] === c[1])) uniq.push(c); });
    return {
      kind: 'choice', layout: 'row', say: [T('Quina fracció del pastís està pintada de taronja?', 'What fraction of the pie is orange?')], prompt: { html: '<div class="bigq">' + pie(a, b, 170) + '</div>' },
      options: U.shuffle(uniq.slice(0, L <= 1 ? 2 : 3)).map(([x, y]) => ({ value: x + '/' + y, html: fr(x, y), say: [T(frName(x, y)[0], frName(x, y)[1])] })), answer: a + '/' + b,
      hint: [T('A sota, el nombre de trossos iguals. A dalt, els trossos pintats.', 'On the bottom, the number of equal pieces. On top, the colored pieces.')], praise: [T('Sí, ' + nm[0] + '.', 'Yes, ' + nm[1] + '.')],
    };
  };
  G['m3.fraccmp'] = (ctx) => {
    const L = ctx.level;
    let a, b, c, d;
    if (L <= 2) { b = d = U.pick([3, 4, 5, 6, 8]); a = U.rand(1, b - 1); do { c = U.rand(1, b - 1); } while (c === a); }
    else { a = c = 1; b = U.pick([2, 3, 4, 5, 6, 8]); do { d = U.pick([2, 3, 4, 5, 6, 8]); } while (d === b); }
    const big = a / b > c / d ? 'a' : 'b';
    return {
      kind: 'choice', layout: 'row', say: [T('Quina fracció és més gran?', 'Which fraction is bigger?')], prompt: { html: '' },
      options: [{ value: 'a', html: '<span style="display:flex;flex-direction:column;align-items:center;gap:8px">' + pie(a, b, 120) + fr(a, b) + '</span>', say: [T(frName(a, b)[0], frName(a, b)[1])] }, { value: 'b', html: '<span style="display:flex;flex-direction:column;align-items:center;gap:8px">' + pie(c, d, 120) + fr(c, d) + '</span>', say: [T(frName(c, d)[0], frName(c, d)[1])] }],
      answer: big,
      hint: [L <= 2 ? T('Si els trossos són iguals, guanya qui en té més.', 'If the pieces are the same size, more pieces is bigger.') : T('Si repartim un pastís entre menys persones, cada tros és més gran.', 'If we share a pie among fewer people, each piece is bigger.')],
      praise: [T('Molt bé!', 'Well done!')],
    };
  };

  /* ---------- Hores i minuts ---------- */
  const MIN_CA = (h, m) => {
    const hh = ((h + 11) % 12) + 1;
    return hh + ':' + String(m).padStart(2, '0');
  };
  G['m3.time'] = (ctx) => {
    const L = ctx.level;
    const step = [15, 5, 5, 5, 1][L - 1];
    const h = U.rand(1, 12), m = U.rand(0, 59 / step | 0) * step;
    const ans = MIN_CA(h, m);
    if (L >= 4 && Math.random() < 0.5) {
      const add = U.pick([15, 20, 30, 45, 50, 90]);
      const tot = h * 60 + m + add, h2 = Math.floor(tot / 60) % 12 || 12, m2 = tot % 60;
      const ans2 = MIN_CA(h2, m2);
      const cands = new Set([ans2, MIN_CA(h2, (m2 + 10) % 60), MIN_CA(h2 % 12 + 1, m2), MIN_CA(h, m2)]);
      return {
        kind: 'choice', layout: 'nums', keys: false, say: [T('Són les ' + ans + '. La pel·lícula dura ' + add + ' minuts. A quina hora s\'acaba?', 'It is ' + ans + '. The movie lasts ' + add + ' minutes. What time does it end?')],
        prompt: { html: '<div class="pic-big">' + V.clock(h, m, 200) + '</div>' }, options: U.shuffle(Array.from(cands).slice(0, 4)).map((s) => ({ value: s, html: '<span class="num">' + s + '</span>' })), answer: ans2,
        hint: [T('Una hora són 60 minuts. Mitja hora, 30.', 'One hour is 60 minutes. Half an hour is 30.')], praise: [T('S\'acaba a les ' + ans2 + '.', 'It ends at ' + ans2 + '.')],
      };
    }
    const cands = new Set([ans]);
    while (cands.size < 4) cands.add(MIN_CA(U.pick([h, h % 12 + 1, ((h + 10) % 12) + 1]), U.rand(0, 59 / step | 0) * step));
    return {
      kind: 'choice', layout: 'nums', keys: false, say: [T('Quina hora marca el rellotge?', 'What time does the clock show?')],
      prompt: { html: '<div class="pic-big">' + V.clock(h, m, 230) + '</div>' }, options: U.shuffle(Array.from(cands)).map((s) => ({ value: s, html: '<span class="num">' + s + '</span>' })), answer: ans,
      hint: [T('Cada número del rellotge són 5 minuts per a l\'agulla llarga.', 'Each number on the clock is 5 minutes for the long hand.')], praise: [T('Sí, les ' + ans + '.', 'Yes, ' + ans + '.')],
    };
  };

  /* ---------- Mesures ---------- */
  const CONV = [
    { from: 'm', to: 'cm', k: 100, ca: ['metres', 'centímetres'], en: ['meters', 'centimeters'] }, { from: 'km', to: 'm', k: 1000, ca: ['quilòmetres', 'metres'], en: ['kilometers', 'meters'] },
    { from: 'kg', to: 'g', k: 1000, ca: ['quilos', 'grams'], en: ['kilograms', 'grams'] }, { from: 'l', to: 'ml', k: 1000, ca: ['litres', 'mil·lilitres'], en: ['liters', 'milliliters'] },
    { from: 'h', to: 'min', k: 60, ca: ['hores', 'minuts'], en: ['hours', 'minutes'] }, { from: 'cm', to: 'mm', k: 10, ca: ['centímetres', 'mil·límetres'], en: ['centimeters', 'millimeters'] },
  ];
  const UNITQ = [
    { e: '🐜', ca: 'una formiga', en: 'an ant', u: 'mm' }, { e: '✏️', ca: 'un llapis', en: 'a pencil', u: 'cm' }, { e: '🏫', ca: 'el pati de l\'escola', en: 'the schoolyard', u: 'm' }, { e: '🚗', ca: 'el viatge a una altra ciutat', en: 'a trip to another city', u: 'km' },
    { e: '🍎', ca: 'una poma', en: 'an apple', u: 'g' }, { e: '🍉', ca: 'una síndria', en: 'a watermelon', u: 'kg' }, { e: '🥄', ca: 'una cullerada de xarop', en: 'a spoonful of syrup', u: 'ml' }, { e: '🪣', ca: 'una galleda d\'aigua', en: 'a bucket of water', u: 'l' },
  ];
  G['m3.measure'] = (ctx) => {
    const L = ctx.level;
    if (L <= 2) {
      const q = U.pick(UNITQ);
      const fam = ['mm', 'cm', 'm', 'km'].includes(q.u) ? ['mm', 'cm', 'm', 'km'] : ['g', 'kg'].includes(q.u) ? ['g', 'kg', 'cm'] : ['ml', 'l', 'kg'];
      return {
        kind: 'choice', layout: 'nums', keys: false, say: [T('Quina unitat fem servir per mesurar ' + q.ca + '?', 'Which unit do we use to measure ' + q.en + '?')], prompt: { html: '<div class="bigq">' + V.emo(q.e) + '</div>' },
        options: U.shuffle([q.u].concat(U.sample(fam.filter((u) => u !== q.u), L === 1 ? 2 : 3))).map((u) => ({ value: u, html: '<span class="num">' + u + '</span>' })), answer: q.u,
        hint: [T('Pensa: és petit o gran? Pesa poc o molt?', 'Think: is it small or big? Light or heavy?')], praise: [T('Sí, en ' + q.u + '.', 'Yes, in ' + q.u + '.')],
      };
    }
    const c = U.pick(CONV.slice(0, L === 3 ? 4 : 6));
    const n = L >= 5 && c.k !== 60 ? U.pick([2, 3, 5]) + 0.5 : U.rand(2, 9);
    const ans = Math.round(n * c.k);
    return numEx(ctx, { say: [T('Quants ' + c.ca[1] + ' són ' + String(n).replace('.', ',') + ' ' + c.ca[0] + '?', 'How many ' + c.en[1] + ' are in ' + n + ' ' + c.en[0] + '?')], prompt: { html: eq([String(n).replace('.', ',') + ' ' + c.from, '=', '? ' + c.to]) },
      hint: [T('1 ' + c.from + ' = ' + c.k + ' ' + c.to + '.', '1 ' + c.from + ' = ' + c.k + ' ' + c.to + '.')], praise: [T(String(n).replace('.', ',') + ' ' + c.from + ' = ' + ans + ' ' + c.to + '.', n + ' ' + c.from + ' = ' + ans + ' ' + c.to + '.')] }, ans, [c.k, 10]);
  };

  /* ---------- Geometria: angles i perímetre ---------- */
  function angleSvg(deg) {
    const r = 90, x = 20 + r * Math.cos(-deg * Math.PI / 180), y = 110 + r * Math.sin(-deg * Math.PI / 180);
    return '<svg viewBox="0 0 140 130" width="230" height="214" aria-hidden="true"><path d="M20 110 L120 110 M20 110 L' + x.toFixed(1) + ' ' + y.toFixed(1) + '" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      (deg === 90 ? '<path d="M20 86 L44 86 L44 110" fill="none" stroke="#f97316" stroke-width="4"/>' : '<path d="M50 110 A30 30 0 0 0 ' + (20 + 30 * Math.cos(-deg * Math.PI / 180)).toFixed(1) + ' ' + (110 + 30 * Math.sin(-deg * Math.PI / 180)).toFixed(1) + '" fill="none" stroke="#f97316" stroke-width="4"/>') + '</svg>';
  }
  const ANG = { acute: ['agut', 'acute', 'més petit que un angle recte'], right: ['recte', 'right', 'com la cantonada d\'un full'], obtuse: ['obtús', 'obtuse', 'més obert que un angle recte'] };
  G['m3.angles'] = (ctx) => {
    const L = ctx.level;
    const t = U.pick(Object.keys(ANG));
    const deg = t === 'acute' ? U.rand(25, 65) : t === 'right' ? 90 : U.rand(115, 160);
    return {
      kind: 'choice', layout: 'row', say: [T('Quin tipus d\'angle és?', 'What kind of angle is it?')], prompt: { html: '<div class="bigq">' + angleSvg(deg) + '</div>' },
      options: (L <= 1 ? U.shuffle(Array.from(new Set([t, 'right']))).concat(t === 'right' ? ['acute'] : []) : Object.keys(ANG)).map((k) => ({ value: k, html: '<span class="letter syl">' + U.esc(OM.Lt(ANG[k][0], ANG[k][1])) + '</span>', say: [T('Angle ' + ANG[k][0], ANG[k][1] + ' angle')] })), answer: t,
      hint: [T('Compara\'l amb la cantonada d\'un full, que és un angle recte.', 'Compare it with the corner of a sheet of paper, which is a right angle.')], praise: [T('Sí, és un angle ' + ANG[t][0] + ': ' + ANG[t][2] + '.', 'Yes, it is ' + (t === 'acute' ? 'an ' : 'a ') + ANG[t][1] + ' angle.')],
    };
  };
  G['m3.perimeter'] = (ctx) => {
    const L = ctx.level;
    const w = U.rand(2, L <= 2 ? 5 : 9), h = U.rand(2, L <= 2 ? 4 : 7);
    const area = L >= 4 && Math.random() < 0.5;
    const cell = 40, W = w * cell, H = h * cell;
    let g = '<svg viewBox="-30 -10 ' + (W + 60) + ' ' + (H + 40) + '" width="' + (W + 60) + '" height="' + (H + 40) + '" style="max-width:100%;height:auto" aria-hidden="true">';
    for (let i = 0; i <= w; i++) g += '<line x1="' + i * cell + '" y1="0" x2="' + i * cell + '" y2="' + H + '" stroke="#cbd5e1" stroke-width="2"/>';
    for (let j = 0; j <= h; j++) g += '<line x1="0" y1="' + j * cell + '" x2="' + W + '" y2="' + j * cell + '" stroke="#cbd5e1" stroke-width="2"/>';
    g += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="' + (area ? 'rgba(249,115,22,.25)' : 'none') + '" stroke="#f97316" stroke-width="6"/>' +
      '<text x="' + W / 2 + '" y="' + (H + 26) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#334155">' + w + ' cm</text>' +
      '<text x="-8" y="' + (H / 2 + 6) + '" text-anchor="end" font-size="20" font-weight="700" fill="#334155">' + h + '</text></svg>';
    const ans = area ? w * h : 2 * (w + h);
    return numEx(ctx, { say: [area ? T('Cada quadradet fa 1 centímetre quadrat. Quina és l\'àrea del rectangle?', 'Each little square is 1 square centimeter. What is the area of the rectangle?') : T('Quin és el perímetre del rectangle? Suma tots els costats.', 'What is the perimeter of the rectangle? Add up all the sides.')],
      prompt: { html: '<div class="countbox">' + g + '</div>' }, hint: [area ? T('Multiplica les files per les columnes: ' + h + ' per ' + w + '.', 'Multiply rows by columns: ' + h + ' times ' + w + '.') : T('Té dos costats de ' + w + ' i dos de ' + h + '.', 'It has two sides of ' + w + ' and two sides of ' + h + '.')],
      praise: [area ? T('L\'àrea és ' + ans + ' centímetres quadrats.', 'The area is ' + ans + ' square centimeters.') : T('El perímetre és ' + ans + ' centímetres.', 'The perimeter is ' + ans + ' centimeters.')] }, ans, [1, 2, w]);
  };

  /* ---------- Problemes de dues operacions ---------- */
  const PROB = [
    (r) => { const p = r(3, 9), n = r(2, 6), pay = Math.ceil(p * n / 5) * 5 + 5; return { ca: 'Compro ' + n + ' llibretes de ' + p + ' euros i pago amb ' + pay + ' euros. Quant em tornen?', en: 'I buy ' + n + ' notebooks at ' + p + ' dollars each and pay with ' + pay + ' dollars. How much change do I get?', a: pay - p * n, h: ['Primer multiplica per saber quant costen. Després resta.', 'First multiply to find the cost. Then subtract.'] }; },
    (r) => { const b = r(3, 8), per = r(4, 9), gone = r(2, b * per - 5); return { ca: 'Hi ha ' + b + ' capses amb ' + per + ' retoladors cadascuna. Se\'n gasten ' + gone + '. Quants en queden?', en: 'There are ' + b + ' boxes with ' + per + ' markers each. ' + gone + ' run out. How many are left?', a: b * per - gone, h: ['Quants n\'hi havia en total? Després treu els gastats.', 'How many were there in total? Then take away the used ones.'] }; },
    (r) => { const a = r(20, 60), b = r(10, 40), k = r(5, 19); return { ca: 'La classe A té ' + a + ' contes i la classe B en té ' + b + '. En tornen ' + k + ' a la biblioteca. Quants contes els queden entre totes dues classes?', en: 'Class A has ' + a + ' books and class B has ' + b + '. They return ' + k + ' to the library. How many books do both classes have left?', a: a + b - k, h: ['Suma les dues classes i després resta els que tornen.', 'Add both classes, then subtract the ones they return.'] }; },
    (r) => { const g = r(3, 6), per = r(4, 8), extra = r(2, 9); return { ca: 'Anem d\'excursió en ' + g + ' grups de ' + per + ' infants i ' + extra + ' mestres. Quantes persones som en total?', en: 'We go on a field trip in ' + g + ' groups of ' + per + ' children plus ' + extra + ' teachers. How many people are there in all?', a: g * per + extra, h: ['Multiplica els grups pels infants i suma-hi els mestres.', 'Multiply groups by children and add the teachers.'] }; },
    (r) => { const tot = r(4, 9) * 6, kids = 6, eat = r(1, 3); return { ca: 'Tenim ' + tot + ' maduixes per a ' + kids + ' amics. Cadascú en menja ' + eat + ' a l\'escola i la resta les guarda. Quantes en guarda cadascú?', en: 'We have ' + tot + ' strawberries for ' + kids + ' friends. Each one eats ' + eat + ' at school and keeps the rest. How many does each one keep?', a: tot / kids - eat, h: ['Primer reparteix entre els ' + kids + ' amics. Després resta les que es mengen.', 'First share among the ' + kids + ' friends. Then subtract the ones they eat.'] }; },
  ];
  G['m3.problems'] = (ctx) => {
    const p = U.pick(PROB.slice(0, ctx.level <= 2 ? 4 : 5))(U.rand);
    const txt = OM.Lt(p.ca, p.en);
    return numEx(ctx, { say: [T(p.ca, p.en)], prompt: { html: '<div class="readword" style="font-size:clamp(18px, 2.3vw, 28px);max-width:min(900px, 92vw);line-height:1.35;text-align:left">🧮 ' + U.esc(txt) + '</div>' }, hint: [T(p.h[0], p.h[1])], praise: [T('La resposta és ' + p.a + '.', 'The answer is ' + p.a + '.')] }, p.a, [1, 2, 10]);
  };

  /* ================= Llengua catalana del cicle mitjà (3r–4t) ================= */
  const M = () => OM.content.mid;
  const ca = (text, extra) => Object.assign({ text, lang: 'ca' }, extra || {});
  const cx = (s) => U.esc(OM.text.ca(s));
  const wordHtml = (s, raw) => '<span class="letter syl" style="font-size:clamp(22px, 3.6vw, 40px);text-transform:none">' + (raw ? U.esc(s) : cx(s)) + '</span>';
  function freshR(ctx, list, tag, keyOf) {
    const k = keyOf || ((x) => JSON.stringify(x));
    const f = list.filter((x) => !ctx.used.has(tag + ':' + k(x)));
    const it = U.pick(f.length ? f : list);
    ctx.used.add(tag + ':' + k(it));
    return it;
  }
  const sentHtml = (s, raw) => '<div class="readword" style="font-size:clamp(22px, 3vw, 36px);max-width:min(900px, 92vw);line-height:1.35;text-transform:none">' + (raw ? U.esc(s) : cx(s)) + '</div>';

  /* ---------- Ortografia: «carro» o «caro»? ---------- */
  function spellForms(pat) {
    const m = pat.match(/^(.*)\[([^\]]*)\](.*)$/);
    const alts = m[2].split('/');
    return alts.map((a) => m[1] + a + m[3]);
  }
  G['r3.spell'] = (ctx) => {
    const groups = (ctx.unit.mode || 'rr,ss,c,bv,gj,h,x,l').split(',');
    const list = M().spell.filter((x) => groups.includes(x[1]));
    const it = freshR(ctx, list, 'sp', (x) => x[0]);
    const forms = spellForms(it[0]), good = forms[0];
    return {
      kind: 'choice', layout: 'row', say: [T('Com s\'escriu?', 'How is it spelled?'), ca(good)], prompt: { html: '<div class="pic-mid">' + V.emo(it[2]) + '</div>', sayBtn: [ca(good)] },
      options: U.shuffle(forms).map((f) => ({ value: f, html: wordHtml(f) })), answer: good,
      hint: [T('Llegeix-les a poc a poc. Quina has vist escrita als llibres?', 'Read them slowly. Which one have you seen in books?')], praise: [ca(good)],
    };
  };

  /* ---------- Accents ---------- */
  G['r3.accent'] = (ctx) => {
    const L = ctx.level;
    const it = freshR(ctx, M().accents, 'ac', (x) => x[0]);
    const forms = [it[0]].concat(it.slice(1, L <= 1 ? 2 : 3));
    return {
      kind: 'choice', layout: 'row', say: [T('Quina està ben escrita?', 'Which one is spelled correctly?'), ca(it[0])], prompt: { html: '<div class="bigq">✍️</div>', sayBtn: [ca(it[0])] },
      options: U.shuffle(forms).map((f) => ({ value: f, html: wordHtml(f, true) })), answer: it[0],
      hint: [T('Escolta on sona més fort la paraula. L\'accent hi va al damunt, si cal.', 'Listen for the loudest part of the word. The accent goes there, if it needs one.'), ca(it[0], { slow: true })], praise: [ca(it[0])],
    };
  };

  /* ---------- Síl·laba tònica ---------- */
  G['r3.stress'] = (ctx) => {
    const it = freshR(ctx, M().stress, 'st', (x) => x[0].join(''));
    const w = it[0].join('');
    return {
      kind: 'choice', layout: 'row', say: [T('Quina és la síl·laba que sona més fort?', 'Which syllable sounds the loudest?'), ca(w)], prompt: { html: '<div class="readword" style="text-transform:none">' + cx(w) + '</div>', sayBtn: [ca(w, { slow: true })] },
      options: it[0].map((s, i) => ({ value: i, html: wordHtml(s), key: String(i + 1) })), answer: it[1],
      hint: [T('Digues la paraula com si cridessis algú de lluny.', 'Say the word as if you were calling someone far away.'), ca(w, { slow: true })], praise: [T('La síl·laba tònica és', 'The stressed syllable is'), ca(it[0][it[1]])],
    };
  };

  /* ---------- Noms, adjectius i verbs ---------- */
  const GRAM = { noun: ['📦', 'Nom', 'Noun'], adj: ['🎨', 'Adjectiu', 'Adjective'], verb: ['🏃', 'Verb', 'Verb'] };
  G['r3.gram'] = (ctx) => {
    const L = ctx.level;
    const keys = L <= 2 ? ['noun', 'verb'] : ['noun', 'adj', 'verb'];
    if (L >= 2) {
      const per = keys.length === 2 ? 3 : 2;
      const items = keys.flatMap((k) => U.sample(M().gram[k], per).map((w) => ({ html: wordHtml(w), bin: k, say: [ca(w)] })));
      return {
        kind: 'sort', bins: keys.map((k) => ({ key: k, html: '<span class="bin-lbl"><span class="emo">' + GRAM[k][0] + '</span><b>' + U.esc(OM.Lt(GRAM[k][1], GRAM[k][2])) + '</b></span>' })), items: U.shuffle(items),
        say: [T('Classifica les paraules: noms, ' + (keys.length === 3 ? 'adjectius ' : '') + 'i verbs.', 'Sort the words: nouns, ' + (keys.length === 3 ? 'adjectives ' : '') + 'and verbs.')],
        hint: [T('Els noms anomenen coses, els adjectius diuen com són i els verbs són accions.', 'Nouns name things, adjectives describe them and verbs are actions.')], praise: [T('Molt bé classificat!', 'Nicely sorted!')],
      };
    }
    const k = U.pick(keys);
    const good = U.pick(M().gram[k]);
    const others = keys.filter((x) => x !== k).map((x) => U.pick(M().gram[x]));
    return {
      kind: 'choice', layout: 'row', say: [k === 'verb' ? T('Quina paraula és una acció, un verb?', 'Which word is an action, a verb?') : T('Quina paraula és un nom?', 'Which word is a noun?')], prompt: { html: '<div class="bigq">' + GRAM[k][0] + '</div>' },
      options: U.shuffle([good].concat(others, [U.pick(M().gram[others.length ? keys.find((x) => x !== k) : 'adj'].filter((w) => w !== others[0]))])).map((w) => ({ value: w, html: wordHtml(w), say: [ca(w)] })), answer: good,
      hint: [k === 'verb' ? T('Pots dir «jo sé ...» davant d\'un verb: jo sé córrer.', 'You can say “I can ...” before a verb: I can run.') : T('Pots posar «el» o «la» davant d\'un nom.', 'You can put “the” before a noun.')], praise: [ca(good)],
    };
  };

  /* ---------- Passat, present i futur ---------- */
  const TENSE = { past: ['⏪', 'Passat', 'Past'], pres: ['▶️', 'Present', 'Present'], fut: ['⏩', 'Futur', 'Future'] };
  G['r3.tense'] = (ctx) => {
    const it = freshR(ctx, M().tenses, 'te', (x) => x[0]);
    return {
      kind: 'choice', layout: 'row', say: [T('Quan passa?', 'When does it happen?'), ca(it[0])], prompt: { html: sentHtml(it[0]), sayBtn: [ca(it[0])] },
      options: Object.keys(TENSE).map((k) => ({ value: k, html: '<span class="effect"><span class="emo">' + TENSE[k][0] + '</span><small>' + U.esc(OM.Lt(TENSE[k][1], TENSE[k][2])) + '</small></span>', say: [T(TENSE[k][1], TENSE[k][2])] })), answer: it[1],
      hint: [T('Busca pistes com «ahir», «ara» o «demà».', 'Look for clues like “yesterday”, “now” or “tomorrow” (ahir, ara, demà).')], praise: [T(OM.Lt(TENSE[it[1]][1], TENSE[it[1]][2]) + '!', OM.Lt(TENSE[it[1]][1], TENSE[it[1]][2]) + '!')],
    };
  };

  /* ---------- Sinònims i contraris ---------- */
  G['r3.synant'] = (ctx) => {
    const L = ctx.level;
    const mode = ctx.unit.mode || (Math.random() < 0.5 ? 'syn' : 'ant');
    const list = mode === 'syn' ? M().syn : M().ant;
    if (L >= 4) {
      const ps = U.sample(list, 4);
      return {
        kind: 'pairs', left: ps.map((p, i) => ({ key: 'k' + i, html: wordHtml(p[0]), say: [ca(p[0])] })), right: U.shuffle(ps.map((p, i) => ({ key: 'k' + i, html: wordHtml(p[1]), say: [ca(p[1])] }))),
        say: [mode === 'syn' ? T('Uneix cada paraula amb la que significa el mateix.', 'Match each word with the one that means the same.') : T('Uneix cada paraula amb el seu contrari.', 'Match each word with its opposite.')],
        hint: [T('Prova-les de dues en dues.', 'Try them two by two.')], praise: [T('Totes unides!', 'All matched!')],
      };
    }
    const p = freshR(ctx, list, mode, (x) => x[0]);
    const others = U.sample(list.filter((x) => x !== p).map((x) => x[1]).filter((w) => w !== p[0] && w !== p[1]), L <= 1 ? 1 : 2);
    return {
      kind: 'choice', layout: 'row', say: [mode === 'syn' ? T('Quina paraula significa el mateix que', 'Which word means the same as') : T('Quin és el contrari de', 'What is the opposite of'), ca(p[0])],
      prompt: { html: '<div class="readword" style="text-transform:none">' + cx(p[0]) + (mode === 'syn' ? ' =' : ' ↔') + '</div>', sayBtn: [ca(p[0])] },
      options: U.shuffle([p[1]].concat(others)).map((w) => ({ value: w, html: wordHtml(w), say: [ca(w)] })), answer: p[1],
      hint: [mode === 'syn' ? T('Prova de canviar una paraula per l\'altra en una frase.', 'Try swapping one word for the other in a sentence.') : T('Pensa en la paraula que diu just el revés.', 'Think of the word that says exactly the reverse.')], praise: [ca(p[0] + (mode === 'syn' ? ', ' : ' i ') + p[1])],
    };
  };

  /* ---------- Famílies de paraules ---------- */
  G['r3.family'] = (ctx) => {
    const f = freshR(ctx, M().families, 'fm', (x) => x[0]);
    const ws = U.sample(f[1], 3).concat([f[2]]);
    return {
      kind: 'choice', layout: 'grid', say: [T('Quina paraula no és de la família de', 'Which word is not in the family of'), ca(f[0])], prompt: { html: '<div class="readword" style="text-transform:none">👨‍👩‍👧 ' + cx(f[0]) + '</div>' },
      options: U.shuffle(ws).map((w) => ({ value: w, html: wordHtml(w), say: [ca(w)] })), answer: f[2],
      hint: [T('Les paraules de la mateixa família comparteixen un tros i tenen a veure amb el mateix.', 'Words in the same family share a part and are about the same thing.')], praise: [ca(f[2]), T('no és de la família.', 'is not in the family.')],
    };
  };

  /* ---------- Ordre alfabètic ---------- */
  G['r3.alpha'] = (ctx) => {
    const L = ctx.level;
    let ws;
    if (L >= 4) ws = U.sample(U.pick(M().alphaSame), L >= 5 ? 4 : 3);
    else ws = U.sample(M().alpha, L <= 1 ? 3 : L <= 2 ? 4 : 5);
    const target = ws.slice().sort((a, b) => a.localeCompare(b, 'ca')).map((w) => OM.text.ca(w));
    let tiles = U.shuffle(target.slice()); let g = 0;
    while (tiles.join() === target.join() && g++ < 10) tiles = U.shuffle(target.slice());
    return {
      kind: 'build', style: 'train', lang: 'ca', joiner: ' ', say: [T('Ordena les paraules per ordre alfabètic.', 'Put the words in alphabetical order.')], prompt: { html: '<div class="bigq">🔤</div>' },
      target, tiles, sayTiles: true,
      hint: [L >= 4 ? T('Comencen igual: mira la segona lletra.', 'They start the same: look at the second letter.') : T('Mira la primera lletra de cada paraula: a, b, c, d...', 'Look at the first letter of each word: a, b, c, d...')],
    };
  };

  /* ---------- Punts, interrogants i exclamacions ---------- */
  const PUNCT = { '.': ['Punt', 'Period'], '?': ['Interrogant', 'Question mark'], '!': ['Exclamació', 'Exclamation mark'] };
  G['r3.punct'] = (ctx) => {
    const it = freshR(ctx, M().punct, 'pu', (x) => x[0]);
    return {
      kind: 'choice', layout: 'row', say: [T('Quin signe hi falta al final?', 'Which mark is missing at the end?'), ca(it[0] + it[1])], prompt: { html: sentHtml(it[0] + ' __'), sayBtn: [ca(it[0] + it[1])] },
      options: Object.keys(PUNCT).map((k) => ({ value: k, html: '<span class="num" style="font-size:56px">' + k + '</span>', say: [T(PUNCT[k][0], PUNCT[k][1])] })), answer: it[1],
      hint: [T('Escolta com ho dic: pregunto, m\'emociono o només explico?', 'Listen to how I say it: am I asking, excited or just telling?'), ca(it[0] + it[1])], praise: [T(PUNCT[it[1]][0] + '!', PUNCT[it[1]][1] + '!')],
    };
  };

  /* ---------- Majúscules: noms propis ---------- */
  G['r3.caps'] = (ctx) => {
    const L = ctx.level;
    const p = freshR(ctx, M().proper, 'cp', (x) => x);
    const ws = U.shuffle([p].concat(U.sample(M().common, L <= 1 ? 2 : 3)));
    return {
      kind: 'choice', layout: 'grid', say: [T('Quina d\'aquestes paraules s\'escriu amb majúscula?', 'Which of these words is written with a capital letter?')], prompt: { html: '<div class="bigq">🔠</div>' },
      options: ws.map((w) => ({ value: w, html: wordHtml(w, true), say: [ca(w)] })), answer: p,
      hint: [T('Els noms de persones, pobles, rius i muntanyes porten majúscula.', 'Names of people, towns, rivers and mountains have a capital letter.')], praise: [ca(p.charAt(0).toUpperCase() + p.slice(1))],
    };
  };

  /* ---------- Concordança de gènere i nombre ---------- */
  G['r3.agree'] = (ctx) => {
    const L = ctx.level;
    const it = freshR(ctx, M().agree, 'ag', (x) => x[0]);
    const forms = [it[1]].concat(it.slice(2, L <= 1 ? 3 : 4));
    return {
      kind: 'choice', layout: 'row', say: [T('Quina paraula hi va bé?', 'Which word fits?'), ca(it[0] + ' ' + it[1])], prompt: { html: sentHtml(it[0] + ' ___') },
      options: U.shuffle(forms).map((w) => ({ value: w, html: wordHtml(w), say: [ca(it[0] + ' ' + w)] })), answer: it[1],
      hint: [T('Mira si és masculí o femení, i si n\'hi ha un o més d\'un.', 'Check if it is masculine or feminine, and if there is one or more.')], praise: [ca(it[0] + ' ' + it[1])],
    };
  };

  /* ---------- Comprensió lectora ---------- */
  G['r3.read'] = (ctx) => {
    const tx = freshR(ctx, M().texts, 'rt', (x) => x.t.slice(0, 20));
    const q = U.pick(tx.q);
    return {
      kind: 'choice', layout: 'grid', say: [T('Llegeix el text i respon:', 'Read the text and answer:'), ca(q[0])],
      prompt: { html: sentHtml(tx.t).replace('font-size:clamp(22px, 3vw, 36px)', 'font-size:clamp(17px, 2.1vw, 26px);text-align:left') + '<div class="readword" style="font-size:clamp(20px, 2.6vw, 30px);text-transform:none">❓ ' + cx(q[0]) + '</div>', sayBtn: [ca(tx.t), ca(q[0])] },
      options: U.shuffle(q.slice(1)).map((w) => ({ value: w, html: wordHtml(w).replace('clamp(22px, 3.6vw, 40px)', 'clamp(17px, 2.2vw, 26px)'), say: [ca(w)] })), answer: q[1],
      hint: [T('Torna a llegir el text i busca-hi la resposta.', 'Read the text again and look for the answer.'), ca(tx.t)], praise: [ca(q[1])],
    };
  };

  /* ================= Anglès del cicle mitjà (3r–4t) ================= */
  const en = (text, extra) => Object.assign({ text, lang: 'en' }, extra || {});
  const enHtml = (t, size) => '<span class="letter syl en" style="font-size:' + (size || 'clamp(18px, 2.6vw, 30px)') + ';text-transform:none">' + U.esc(t) + '</span>';
  const enSentHtml = (t) => '<div class="readword" style="font-size:clamp(22px, 3vw, 36px);max-width:min(900px, 92vw);text-transform:none">' + U.esc(t) + '</div>';
  const kid = () => (OM.store.state.profile.name || 'Ona');
  /** Paraules d'anglès amb dibuix (sense espais) dels temes. */
  function enWords(minLen) {
    return OM.content.english.themes.flatMap((t) => t.words).filter((w) => w.e && !/\s/.test(w.en) && w.en.length >= (minLen || 3) && !/[^a-z]/.test(w.en));
  }
  /** Faltes d'ortografia típiques: lletra doblada, lletra que falta, dues lletres girades, vocal canviada. */
  function misspell(w) {
    const out = new Set();
    for (let g = 0; g < 40 && out.size < 6; g++) {
      const i = U.rand(1, w.length - 2), t = U.rand(0, 3);
      let m = w;
      if (t === 0) m = w.slice(0, i) + w[i] + w.slice(i);
      else if (t === 1) m = w.slice(0, i) + w.slice(i + 1);
      else if (t === 2) m = w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2);
      else { const v = 'aeiou'; if (v.includes(w[i])) m = w.slice(0, i) + U.pick(v.replace(w[i], '').split('')) + w.slice(i + 1); }
      if (m !== w) out.add(m);
    }
    return Array.from(out);
  }
  G['e3.spell'] = (ctx) => {
    const L = ctx.level;
    const pool = enWords(L <= 2 ? 3 : 5);
    const f = pool.filter((w) => !ctx.used.has('es:' + w.en));
    const w = U.pick(f.length ? f : pool); ctx.used.add('es:' + w.en);
    if (L >= 4) {
      const letters = w.en.split('');
      let tiles = U.shuffle(letters.slice()); let g = 0;
      while (tiles.join('') === w.en && g++ < 10) tiles = U.shuffle(letters.slice());
      return { kind: 'build', lang: 'en', say: [T('Escriu la paraula en anglès:', 'Spell the word:'), en(w.en)], prompt: { html: '<div class="pic-mid">' + V.emo(w.e) + '</div>', sayBtn: [en(w.en)] },
        target: letters, tiles, joiner: '', tileClass: 'en', hint: [en(w.en.split('').join(', '), { slow: true })], praise: [en(w.en)] };
    }
    const bad = U.sample(misspell(w.en), L <= 1 ? 1 : 2);
    return {
      kind: 'choice', layout: 'row', say: [T('Quina està ben escrita?', 'Which one is spelled correctly?'), en(w.en)], prompt: { html: '<div class="pic-mid">' + V.emo(w.e) + '</div>', sayBtn: [en(w.en)] },
      options: U.shuffle([w.en].concat(bad)).map((x) => ({ value: x, html: enHtml(x, 'clamp(22px, 3.4vw, 40px)') })), answer: w.en,
      hint: [T('Escolta-la i fixa\'t en cada lletra:', 'Listen and look at each letter:'), en(w.en.split('').join(', '), { slow: true })], praise: [en(w.en)],
    };
  };
  G['e3.read'] = (ctx) => {
    const L = ctx.level;
    const it = freshR(ctx, M().enSent, 'er', (x) => x[0]);
    const others = U.sample(M().enSent.filter((x) => x !== it), L <= 1 ? 1 : L <= 3 ? 2 : 3);
    if (L >= 3 && Math.random() < 0.5) {
      // Al revés: dibuix → frase
      return {
        kind: 'choice', layout: 'grid', say: [T('Quina frase explica el dibuix?', 'Which sentence describes the picture?')], prompt: { html: '<div class="pic-mid">' + V.emo(it[1]) + '</div>' },
        options: U.shuffle([it].concat(others)).map((x) => ({ value: x[0], html: enHtml(x[0]), say: [en(x[0])] })), answer: it[0],
        hint: [T('Llegeix cada frase i mira el dibuix.', 'Read each sentence and look at the picture.')], praise: [en(it[0])],
      };
    }
    return {
      kind: 'choice', layout: 'row', say: [T('Llegeix la frase i tria el dibuix.', 'Read the sentence and choose the picture.')], prompt: { html: enSentHtml(it[0]), sayBtn: [en(it[0])] },
      options: U.shuffle([it].concat(others)).map((x) => ({ value: x[0], html: '<span class="emo" style="font-size:clamp(40px, 7vh, 64px)">' + x[1] + '</span>' })), answer: it[0],
      hint: [en(it[0], { slow: true })], praise: [en(it[0])],
    };
  };
  G['e3.order'] = (ctx) => {
    const it = freshR(ctx, M().enSent, 'eo', (x) => x[0]);
    const words = it[0].replace(/[.!?,]/g, '').split(' ');
    let tiles = U.shuffle(words.slice()); let g = 0;
    while (tiles.join(' ') === words.join(' ') && g++ < 10) tiles = U.shuffle(words.slice());
    return {
      kind: 'build', lang: 'en', say: [T('Ordena les paraules per fer la frase.', 'Put the words in order to make the sentence.'), en(it[0], { pause: 200 })], prompt: { html: '<div class="pic-mid">' + V.emo(it[1]) + '</div>', sayBtn: [en(it[0])] },
      target: words, tiles, joiner: ' ', tileClass: 'en', hint: [en(it[0], { slow: true })], praise: [en(it[0])],
    };
  };
  G['e3.grammar'] = (ctx) => {
    const L = ctx.level;
    const pool = M().enGram.slice(0, L <= 2 ? 12 : M().enGram.length);
    const it = freshR(ctx, pool, 'eg', (x) => x[0]);
    const forms = [it[1]].concat(it.slice(2));
    const full = it[0].replace('___', it[1]);
    return {
      kind: 'choice', layout: 'row', say: [T('Quina paraula hi va?', 'Which word goes in the gap?')], prompt: { html: enSentHtml(it[0].replace('___', '_____')) },
      options: U.shuffle(forms).map((x) => ({ value: x, html: enHtml(x, 'clamp(22px, 3.4vw, 40px)'), say: [en(it[0].replace('___', x))] })), answer: it[1],
      hint: [T('Llegeix la frase amb cada opció. Quina sona bé?', 'Read the sentence with each option. Which one sounds right?')], praise: [en(full)],
    };
  };
  G['e3.qa'] = (ctx) => {
    const L = ctx.level;
    const it = freshR(ctx, M().enQA, 'eq', (x) => x[0]);
    const fix = (t) => t.replace('{name}', kid());
    const opts = [it[1]].concat(it.slice(2, L <= 1 ? 3 : 4)).map(fix);
    return {
      kind: 'choice', layout: 'grid', say: [T('Quina és la resposta bona?', 'Which is the right answer?'), en(it[0])], prompt: { html: enSentHtml('💬 ' + it[0]), sayBtn: [en(it[0])] },
      options: U.shuffle(opts).map((x) => ({ value: x, html: enHtml(x), say: [en(x)] })), answer: fix(it[1]),
      hint: [T('Fixa\'t en la primera paraula de la pregunta.', 'Look at the first word of the question.'), en(it[0], { slow: true })], praise: [en(it[0]), en(fix(it[1]))],
    };
  };
  G['e3.calendar'] = (ctx) => {
    const L = ctx.level;
    const months = L >= 3 || ctx.unit.mode === 'months';
    const list = months ? M().enMonths : M().enDays;
    const i = U.rand(0, list.length - 1);
    if (L >= 4) {
      const s = U.rand(0, list.length - 4), seq = list.slice(s, s + 4);
      let tiles = U.shuffle(seq.slice()); let g = 0;
      while (tiles.join() === seq.join() && g++ < 10) tiles = U.shuffle(seq.slice());
      return { kind: 'build', style: 'train', lang: 'en', joiner: ' ', say: [months ? T('Ordena els mesos en anglès.', 'Put the months in order.') : T('Ordena els dies en anglès.', 'Put the days in order.')], prompt: { html: '<div class="bigq">📅</div>' },
        target: seq, tiles, sayTiles: true, tileClass: 'en', hint: [en(seq.join(', '), { slow: true })], praise: [en(seq.join(', '))] };
    }
    const ans = list[(i + 1) % list.length];
    const opts = U.shuffle([ans].concat(U.sample(list.filter((x) => x !== ans && x !== list[i]), L <= 1 ? 2 : 3)));
    return {
      kind: 'choice', layout: 'grid', say: [T('Què ve després de', 'What comes after'), en(list[i] + '?')], prompt: { html: enSentHtml(list[i] + ' → ?') },
      options: opts.map((x) => ({ value: x, html: enHtml(x), say: [en(x)] })), answer: ans,
      hint: [en(list.join(', '), { slow: true })], praise: [en(list[i] + ', ' + ans)],
    };
  };

  /* ================= Ciència i gent i llocs del cicle mitjà (3r–4t) ================= */
  const effect = (e, txt) => '<span class="effect"><span class="emo">' + e + '</span><small>' + U.esc(txt) + '</small></span>';
  const binLbl = (e, c, en2) => '<span class="bin-lbl"><span class="emo">' + e + '</span><b>' + U.esc(OM.Lt(c, en2)) + '</b></span>';
  const nOptsM = (L) => [2, 3, 3, 4, 4][L - 1];
  /** Classificar fitxes en caixes. list: [{e, ca, en, bin}]; bins: {clau: [emoji, ca, en]} */
  function sortCards(list, bins, per, say, hint, praise) {
    const keys = Object.keys(bins);
    const pick = keys.flatMap((k) => U.sample(list.filter((x) => x.bin === k), per));
    return {
      kind: 'sort', bins: keys.map((k) => ({ key: k, html: binLbl(bins[k][0], bins[k][1], bins[k][2]) })),
      items: U.shuffle(pick).map((x) => ({ html: effect(x.e, OM.Lt(x.ca, x.en)), bin: x.bin, say: [T(x.ca, x.en)] })), say: [say], hint: [hint], praise: [praise],
    };
  }
  const big = (e) => '<div class="bigq"><span class="emo" aria-hidden="true" style="font-size:clamp(64px, 12vh, 110px)">' + e + '</span></div>';

  // Vertebrats i invertebrats; classes de vertebrats
  G['sc3.animals'] = (ctx) => {
    const L = ctx.level;
    const F = M().fauna.map((a) => ({ ca: a[0], en: a[1], e: a[2], g: a[3] }));
    const FG = M().faunaGroups;
    if (L <= 2) {
      const list = F.map((a) => Object.assign({}, a, { bin: a.g === 'inv' ? 'inv' : 'vert' }));
      return sortCards(list, { vert: ['🦴', 'Vertebrats', 'Vertebrates'], inv: ['🐛', 'Invertebrats', 'Invertebrates'] }, L <= 1 ? 2 : 3,
        T('Classifica: tenen esquelet d\'ossos o no?', 'Sort them: do they have a backbone or not?'), T('Els vertebrats tenen columna vertebral, com nosaltres.', 'Vertebrates have a backbone, like us.'), T('Molt bé! Ja saps qui té ossos.', 'Great! You know who has bones.'));
    }
    const a = freshR(ctx, F.filter((x) => x.g !== 'inv'), 'sa', (x) => x.ca);
    const keys = U.shuffle([a.g].concat(U.sample(['mam', 'bird', 'fish', 'rept', 'amph'].filter((k) => k !== a.g), nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T('Quin tipus de vertebrat és?', 'What kind of vertebrate is it?'), T(a.ca, a.en)], prompt: { html: big(a.e) },
      options: keys.map((k) => ({ value: k, html: effect(FG[k][0], OM.Lt(FG[k][1], FG[k][2])), say: [T(FG[k][1], FG[k][2])] })), answer: a.g,
      hint: [T('Pensa: té pèl, plomes, escates o pell molla? Com neix?', 'Think: does it have fur, feathers, scales or wet skin? How is it born?')], praise: [T(a.ca + ': ' + FG[a.g][1].toLowerCase() + '.', 'The ' + a.en + ' is a ' + FG[a.g][2].toLowerCase() + '.')],
    };
  };
  // Cadenes alimentàries
  G['sc3.chain'] = (ctx) => {
    const L = ctx.level;
    const ch = freshR(ctx, M().chains, 'ch', (x) => x[0][1]);
    if (L >= 3) {
      const keys = ['a', 'b', 'c'], order = U.shuffle([0, 1, 2]);
      return {
        kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((i) => keys[i]), tilesHtml: order.map((i) => effect(ch[i][0], OM.Lt(ch[i][1], ch[i][2]))),
        say: [T('Ordena la cadena alimentària: qui es menja qui?', 'Put the food chain in order: who eats whom?')], prompt: { html: '' },
        hint: [T('Comença per la planta, que fa el seu propi aliment.', 'Start with the plant, which makes its own food.')], praise: [T(ch[0][1] + ', ' + ch[1][1] + ', ' + ch[2][1] + '.', ch[0][2] + ', ' + ch[1][2] + ', ' + ch[2][2] + '.')],
      };
    }
    const k = U.rand(0, 2);
    const R = [['Productor', 'Producer', '🌱'], ['Herbívor', 'Herbivore', '🥬'], ['Carnívor', 'Carnivore', '🥩']];
    return {
      kind: 'choice', layout: 'row', say: [T('Què és a la cadena alimentària?', 'What is it in the food chain?'), T(ch[k][1], ch[k][2])], prompt: { html: big(ch[k][0]) },
      options: (L <= 1 ? U.shuffle([k, (k + U.rand(1, 2)) % 3]) : [0, 1, 2]).map((i) => ({ value: i, html: effect(R[i][2], OM.Lt(R[i][0], R[i][1])), say: [T(R[i][0], R[i][1])] })), answer: k,
      hint: [T('Les plantes fan el seu aliment. Els herbívors mengen plantes i els carnívors mengen altres animals.', 'Plants make their own food. Herbivores eat plants and carnivores eat other animals.')], praise: [T(R[k][0] + '!', R[k][1] + '!')],
    };
  };
  // Hàbitats
  G['sc3.habitat'] = (ctx) => {
    const L = ctx.level;
    const H = M().habitats, keys = Object.keys(H);
    if (L >= 3) {
      const ks = U.sample(keys, L >= 5 ? 3 : 2);
      const list = ks.flatMap((k) => H[k][3].map((e) => ({ e, ca: '', en: '', bin: k })));
      const ex = sortCards(list, Object.fromEntries(ks.map((k) => [k, [H[k][2], H[k][0], H[k][1]]])), 2,
        T('On viu cada animal? Posa\'ls al seu hàbitat.', 'Where does each animal live? Put them in their habitat.'), T('Pensa si necessita aigua, fred, calor o arbres.', 'Think about whether it needs water, cold, heat or trees.'), T('Cada animal a casa seva!', 'Every animal is home!'));
      ex.items.forEach((it) => { it.html = '<span class="emo" style="font-size:44px">' + it.html.match(/<span class="emo">(.*?)<\/span>/)[1] + '</span>'; delete it.say; });
      return ex;
    }
    const k = U.pick(keys), e = U.pick(H[k][3]);
    const opts = U.shuffle([k].concat(U.sample(keys.filter((x) => x !== k), nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T('On viu aquest animal?', 'Where does this animal live?')], prompt: { html: big(e) },
      options: opts.map((x) => ({ value: x, html: effect(H[x][2], OM.Lt(H[x][0], H[x][1])), say: [T(H[x][0], H[x][1])] })), answer: k,
      hint: [T('Cada animal està adaptat al seu hàbitat.', 'Each animal is adapted to its habitat.')], praise: [T(H[k][0] + '!', H[k][1] + '!')],
    };
  };
  // Energia renovable i no renovable
  G['sc3.energy'] = (ctx) => {
    const list = M().energy.map((x) => ({ ca: x[0], en: x[1], e: x[2], bin: x[3] ? 'r' : 'n' }));
    return sortCards(list, { r: ['♻️', 'Renovable', 'Renewable'], n: ['⏳', 'No renovable', 'Nonrenewable'] }, ctx.level <= 2 ? 2 : 3,
      T('Classifica les fonts d\'energia: renovables o no renovables?', 'Sort the energy sources: renewable or nonrenewable?'), T('Les renovables no s\'acaben mai: el sol, el vent, l\'aigua.', 'Renewable sources never run out: sun, wind, water.'), T('Molt bé! Les renovables cuiden el planeta.', 'Great! Renewable energy is good for the planet.'));
  };
  // Màquines simples
  G['sc3.machines'] = (ctx) => {
    const L = ctx.level;
    const m = freshR(ctx, M().machines, 'mc', (x) => x[0]);
    if (L >= 4) {
      const ps = U.sample(M().machines, 4);
      return { kind: 'pairs', left: ps.map((p, i) => ({ key: 'k' + i, html: effect(p[2], OM.Lt(p[0], p[1])) })), right: U.shuffle(ps.map((p, i) => ({ key: 'k' + i, html: '<span class="letter syl" style="font-size:clamp(15px, 1.8vw, 20px);text-transform:none">' + U.esc(OM.Lt(p[3], p[4])) + '</span>' }))),
        say: [T('Uneix cada màquina simple amb un exemple.', 'Match each simple machine with an example.')], hint: [T('Pensa com funciona cada objecte.', 'Think about how each object works.')], praise: [T('Totes unides!', 'All matched!')] };
    }
    const opts = U.shuffle([m].concat(U.sample(M().machines.filter((x) => x !== m), nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T('Quina màquina simple és?', 'Which simple machine is it?'), T(m[3], m[4])], prompt: { html: '<div class="readword" style="font-size:clamp(20px, 2.6vw, 30px);text-transform:none">' + U.esc(OM.Lt(m[3], m[4])) + '</div>' },
      options: opts.map((x) => ({ value: x[0], html: effect(x[2], OM.Lt(x[0], x[1])), say: [T(x[0], x[1])] })), answer: m[0],
      hint: [T('Les màquines simples ens ajuden a fer menys força.', 'Simple machines help us use less force.')], praise: [T(m[0] + '!', m[1] + '!')],
    };
  };
  // Aparells del cos
  G['sc3.body'] = (ctx) => {
    const L = ctx.level, SY = M().systems;
    const list = M().organs3.map((o) => ({ ca: o[0], en: o[1], e: o[2], bin: o[3] }));
    if (L >= 3) {
      const ks = U.sample(Object.keys(SY), L >= 5 ? 3 : 2);
      return sortCards(list.filter((o) => ks.includes(o.bin)), Object.fromEntries(ks.map((k) => [k, SY[k]])), 2,
        T('A quin aparell del cos pertany cada part?', 'Which body system does each part belong to?'), T('Pensa què fa cada part: digerir, respirar, moure\'s...', 'Think about what each part does: digest, breathe, move...'), T('Ja coneixes el teu cos!', 'You know your body!'));
    }
    const o = freshR(ctx, list, 'bo', (x) => x.ca);
    const ks = U.shuffle([o.bin].concat(U.sample(Object.keys(SY).filter((k) => k !== o.bin), nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T('De quin aparell forma part?', 'Which system is it part of?'), T(o.ca, o.en)], prompt: { html: big(o.e) },
      options: ks.map((k) => ({ value: k, html: effect(SY[k][0], OM.Lt(SY[k][1], SY[k][2])), say: [T('Aparell ' + SY[k][1].toLowerCase(), SY[k][2] + ' system')] })), answer: o.bin,
      hint: [T('Què fa aquesta part del cos?', 'What does this part of the body do?')], praise: [T(o.ca + ': aparell ' + SY[o.bin][1].toLowerCase() + '.', o.en + ': ' + SY[o.bin][2].toLowerCase() + ' system.')],
    };
  };

  // Catalunya i organització
  G['so3.cat'] = (ctx) => {
    const L = ctx.level;
    const q = freshR(ctx, M().catQuiz, 'cq', (x) => x[0]);
    const opts = U.shuffle([q[2]].concat(U.sample(q[3], nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'grid', say: [T(q[0], q[1])], prompt: { html: big(q[4]) + '<div class="readword" style="font-size:clamp(20px, 2.6vw, 30px);text-transform:none">' + U.esc(OM.Lt(q[0], q[1])) + '</div>' },
      options: opts.map((o) => ({ value: o[0], html: '<span class="letter syl" style="font-size:clamp(17px, 2.2vw, 26px);text-transform:none">' + U.esc(OM.Lt(o[0], o[1])) + '</span>', say: [T(o[0], o[1])] })), answer: q[2][0],
      hint: [T('Pensa en el que has après del teu país.', 'Think about what you have learned about Catalonia.')], praise: [T(q[2][0] + '!', q[2][1] + '!')],
    };
  };
  // Punts cardinals amb una rosa dels vents
  function compass(deg) {
    const r = (a, l) => [100 + l * Math.sin(a * Math.PI / 180), 100 - l * Math.cos(a * Math.PI / 180)];
    const tip = r(deg, 78), b1 = r(deg + 150, 14), b2 = r(deg - 150, 14);
    return '<svg viewBox="0 -30 200 230" width="200" height="230" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#fff7ed" stroke="#c2410c" stroke-width="5"/>' +
      [0, 90, 180, 270].map((a) => { const p = r(a, 86), q = r(a, 70); return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#c2410c" stroke-width="4"/>'; }).join('') +
      '<polygon points="' + tip.join(',') + ' ' + b1.join(',') + ' 100,100 ' + b2.join(',') + '" fill="#dc2626"/><circle cx="100" cy="100" r="8" fill="#334155"/>' +
      '<text x="100" y="-6" text-anchor="middle" font-size="22" font-weight="700" fill="#334155">' + OM.Lt('N', 'N') + '</text></svg>';
  }
  G['so3.compass'] = (ctx) => {
    const L = ctx.level, CD = M().cardinal;
    if (L >= 4 && Math.random() < 0.5) {
      const q = U.pick([['Per on surt el sol?', 'Where does the sun rise?', 1], ['Per on es pon el sol?', 'Where does the sun set?', 3], ['Cap a on assenyala la brúixola?', 'Where does a compass needle point?', 0]]);
      return { kind: 'choice', layout: 'row', say: [T(q[0], q[1])], prompt: { html: big(q[2] === 0 ? '🧭' : q[2] === 1 ? '🌅' : '🌇') },
        options: CD.map((c, i) => ({ value: i, html: '<span class="letter syl">' + U.esc(OM.Lt(c[0], c[1])) + '</span>', say: [T(c[0], c[1])] })), answer: q[2],
        hint: [T('El sol surt per l\'est i es pon per l\'oest.', 'The sun rises in the east and sets in the west.')], praise: [T(CD[q[2]][0] + '!', CD[q[2]][1] + '!')] };
    }
    const k = L <= 1 ? U.pick([0, 2]) : U.rand(0, 3);
    const keys = L <= 1 ? [0, 2] : [0, 1, 2, 3];
    return {
      kind: 'choice', layout: 'row', say: [T('Cap a quin punt cardinal assenyala la fletxa vermella?', 'Which direction does the red arrow point to?')], prompt: { html: '<div class="countbox">' + compass(CD[k][2]) + '</div>' },
      options: keys.map((i) => ({ value: i, html: '<span class="letter syl">' + U.esc(OM.Lt(CD[i][0], CD[i][1])) + '</span>', say: [T(CD[i][0], CD[i][1])] })), answer: k,
      hint: [T('Amunt és el nord. Recorda: nord, est, sud, oest, com les agulles del rellotge.', 'Up is north. Remember: north, east, south, west, clockwise.')], praise: [T(CD[k][0] + '!', CD[k][1] + '!')],
    };
  };
  // Línia del temps: èpoques de la història
  G['so3.history'] = (ctx) => {
    const L = ctx.level, E = M().eras;
    if (L >= 4) {
      const idx = L >= 5 ? [0, 1, 2, 3, 4] : U.sample([0, 1, 2, 3, 4], 3).sort();
      const keys = idx.map((i) => 'e' + i), order = U.shuffle(idx.map((_, j) => j));
      return { kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((j) => keys[j]), tilesHtml: order.map((j) => effect(E[idx[j]][2], OM.Lt(E[idx[j]][0], E[idx[j]][1]))),
        say: [T('Ordena les èpoques de la història, de la més antiga a la més moderna.', 'Put the ages of history in order, from oldest to newest.')], prompt: { html: '' },
        hint: [T('Primer va ser la Prehistòria i ara vivim a l\'Edat Contemporània.', 'Prehistory came first, and now we live in the contemporary era.')], praise: [T('Ja tens la línia del temps!', 'Your timeline is ready!')] };
    }
    const i = U.rand(0, 4), ex = U.pick(E[i][3]);
    const ks = L <= 1 ? U.shuffle([i, (i + 2) % 5]) : U.shuffle([i].concat(U.sample([0, 1, 2, 3, 4].filter((x) => x !== i), nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: [T('A quina època de la història pertany?', 'Which age of history does it belong to?'), T(ex[1], ex[2])], prompt: { html: big(ex[0]) + '<div class="readword" style="font-size:clamp(20px, 2.6vw, 30px);text-transform:none">' + U.esc(OM.Lt(ex[1], ex[2])) + '</div>' },
      options: ks.map((k) => ({ value: k, html: effect(E[k][2], OM.Lt(E[k][0], E[k][1])), say: [T(E[k][0], E[k][1])] })), answer: i,
      hint: [T('Pensa si és de fa moltíssim temps o de fa poc.', 'Think about whether it is from very long ago or quite recent.')], praise: [T(E[i][0] + '!', E[i][1] + '!')],
    };
  };
  // Relleu
  G['so3.relief'] = (ctx) => {
    const L = ctx.level, R = M().relief;
    const r = freshR(ctx, R, 're', (x) => x[0]);
    const byDesc = L >= 3;
    const opts = U.shuffle([r].concat(U.sample(R.filter((x) => x !== r), nOptsM(L) - 1)));
    return {
      kind: 'choice', layout: 'row', say: byDesc ? [T('Com es diu ' + r[3] + '?', 'What do we call ' + r[4] + '?')] : [T('On és ' + r[0].toLowerCase() + '?', 'Which one is the ' + r[1].toLowerCase() + '?')],
      prompt: { html: byDesc ? '<div class="readword" style="font-size:clamp(20px, 2.6vw, 30px);text-transform:none">' + U.esc(OM.Lt(r[3], r[4])) + '</div>' : '<div class="bigq">🗺️</div>' },
      options: opts.map((x) => ({ value: x[0], html: effect(x[2], OM.Lt(x[0], x[1])), say: [T(x[0], x[1])] })), answer: r[0],
      hint: [T('Mira bé els dibuixos.', 'Look carefully at the pictures.')], praise: [T(r[0] + ': ' + r[3] + '.', r[1] + ': ' + r[4] + '.')],
    };
  };
  // Sectors econòmics
  G['so3.sectors'] = (ctx) => {
    const L = ctx.level;
    const list = M().sectors.map((x) => ({ ca: x[0], en: x[1], e: x[2], bin: 's' + x[3] }));
    return sortCards(list, { s1: ['🌾', 'Treu de la natura', 'Takes from nature'], s2: ['🏭', 'Fabrica i construeix', 'Makes and builds'], s3: ['🤝', 'Ofereix serveis', 'Provides services'] }, L <= 2 ? 1 : 2,
      T('Classifica les feines: qui treu coses de la natura, qui fabrica i qui ofereix serveis?', 'Sort the jobs: who takes from nature, who makes things and who provides services?'),
      T('El pagès cultiva, la fusta es transforma a la fusteria i la metgessa ens cuida.', 'Farmers grow food, carpenters make things and doctors take care of us.'), T('Molt bé! Totes les feines són importants.', 'Great! Every job matters.'));
  };

  Object.assign(OM.gen, G);
})();
