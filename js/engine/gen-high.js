/* Generadors del cicle superior (v2.8, 5è–6è): números (m5.*), llengua (r5.*), anglès (e5.*), ciència (sc5.*),
 * gent i llocs (so5.*) i robots (ro5.*). Reaprofiten choice, sort, pairs, build i type. Textos bilingües amb OM.L. Nivells 1..5. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util, V = OM.viz;
  const T = (c, e) => OM.L(c, e);
  const H = () => OM.content.high;
  const M = () => OM.content.mid;
  const ca = (text, extra) => Object.assign({ text, lang: 'ca' }, extra || {});
  const en = (text, extra) => Object.assign({ text, lang: 'en' }, extra || {});
  const G = {};

  /* ---------- Ajudes ---------- */
  function fresh(ctx, list, tag, keyOf) {
    const k = keyOf || ((x) => JSON.stringify(x).slice(0, 60));
    const f = list.filter((x) => !ctx.used.has(tag + ':' + k(x)));
    const it = U.pick(f.length ? f : list);
    ctx.used.add(tag + ':' + k(it));
    return it;
  }
  const nOpts = (L) => [2, 3, 3, 4, 4][L - 1];
  const effect = (e, txt) => '<span class="effect"><span class="emo">' + e + '</span><small>' + U.esc(txt) + '</small></span>';
  const binLbl = (e, c, e2) => '<span class="bin-lbl"><span class="emo">' + e + '</span><b>' + U.esc(OM.Lt(c, e2)) + '</b></span>';
  const word = (s, size) => '<span class="letter syl" style="font-size:' + (size || 'clamp(17px, 2.2vw, 26px)') + ';text-transform:none">' + U.esc(s) + '</span>';
  const sent = (s, size) => '<div class="readword" style="font-size:' + (size || 'clamp(20px, 2.7vw, 32px)') + ';max-width:min(900px, 92vw);line-height:1.35;text-transform:none">' + U.esc(s) + '</div>';
  const big = (e) => '<div class="bigq"><span class="emo" aria-hidden="true" style="font-size:clamp(60px, 11vh, 100px)">' + e + '</span></div>';
  const num = (n) => '<span class="num">' + U.esc(String(n)) + '</span>';
  const dec = (x, d) => (Math.round(x * 1000) / 1000).toFixed(d == null ? 2 : d).replace(/\.?0+$/, '').replace('.', ',');
  function sortCards(list, bins, per, say, hint, praise) {
    const keys = Object.keys(bins);
    const pick = keys.flatMap((k) => U.sample(list.filter((x) => x.bin === k), per));
    return {
      kind: 'sort', bins: keys.map((k) => ({ key: k, html: binLbl(bins[k][0], bins[k][1], bins[k][2]) })),
      items: U.shuffle(pick).map((x) => ({ html: effect(x.e, OM.Lt(x.ca, x.en)), bin: x.bin, say: [T(x.ca, x.en)] })), say: [say], hint: [hint], praise: [praise],
    };
  }
  /** Pregunta de tipus test bilingüe: q = [ca, en, [bona ca, en], [[dolenta ca, en]...], emoji]. */
  function quiz(ctx, list, tag, L) {
    const q = fresh(ctx, list, tag, (x) => x[0]);
    const opts = U.shuffle([q[2]].concat(U.sample(q[3], nOpts(L) - 1)));
    return {
      kind: 'choice', layout: 'grid', say: [T(q[0], q[1])], prompt: { html: big(q[4]) + sent(OM.Lt(q[0], q[1]), 'clamp(18px, 2.4vw, 28px)') },
      options: opts.map((o) => ({ value: o[0], html: word(OM.Lt(o[0], o[1])), say: [T(o[0], o[1])] })), answer: q[2][0],
      hint: [T('Pensa en el que has après a classe. Descarta les respostes que segur que no són.', 'Think about what you learned in class. Rule out the answers that are surely wrong.')], praise: [T(q[2][0] + '!', q[2][1] + '!')],
    };
  }
  /** Opcions numèriques sense repetir (valors com a text). */
  function numChoice(say, prompt, ans, wrongs, hint, praise) {
    const vals = Array.from(new Set([String(ans)].concat(wrongs.map(String).filter((w) => w !== String(ans))))).slice(0, 4);
    return { kind: 'choice', layout: 'nums', keys: false, say, prompt, options: U.shuffle(vals).map((v) => ({ value: v, html: num(v) })), answer: String(ans), hint, praise };
  }
  function intEx(ctx, say, prompt, ans, hint, praise, steps) {
    if (ctx.level >= 4 && ans >= 0 && Math.random() < 0.4) return { kind: 'type', numeric: true, answer: String(ans), say, prompt, hint, praise };
    const w = U.shuffle((steps || [1, 2, 10]).flatMap((d) => [ans + d, ans - d])).filter((x) => x !== ans && (ans < 0 || x >= 0));
    return numChoice(say, prompt, ans, w, hint, praise);
  }

  /* ================= Números ================= */
  G['m5.decimal'] = (ctx) => {
    const L = ctx.level;
    const t = L <= 1 ? 'place' : L <= 2 ? U.pick(['place', 'cmp']) : L <= 3 ? U.pick(['cmp', 'add']) : U.pick(['add', 'sub', 'cmp']);
    if (t === 'place') {
      const n = U.rand(101, 999) / 100, s = dec(n), dg = s.split(',')[1] || '0';
      const k = U.rand(0, Math.min(1, dg.length - 1));
      const ans = Number(dg[k]);
      return numChoice([T('Quina xifra hi ha a les ' + (k ? 'centèsimes' : 'dècimes') + ' del número ' + s + '?', 'Which digit is in the ' + (k ? 'hundredths' : 'tenths') + ' place of ' + s.replace(',', '.') + '?')],
        { html: '<div class="bigq">' + num(OM.isEn() ? s.replace(',', '.') : s) + '</div>' }, ans, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => s.includes(String(d)) || d === (ans + 1) % 10),
        [T('Després de la coma: primer les dècimes, després les centèsimes.', 'After the point: first tenths, then hundredths.')], [T('És un ' + ans + '.', 'It is ' + ans + '.')]);
    }
    if (t === 'cmp') {
      const a = U.rand(10, 99) / 10, b = U.pick([a + 0.05, a - 0.3, U.rand(100, 999) / 100, a + 0.11]);
      if (Math.abs(a - b) < 1e-9) return G['m5.decimal'](Object.assign({}, ctx, { level: 4 }));
      const fa = OM.isEn() ? dec(a).replace(',', '.') : dec(a), fb = OM.isEn() ? dec(b).replace(',', '.') : dec(b);
      return { kind: 'choice', layout: 'row', say: [T('Quin número és més gran?', 'Which number is bigger?')], prompt: { html: '<div class="bigq">⚖️</div>' },
        options: [{ value: 'a', html: num(fa) }, { value: 'b', html: num(fb) }], answer: a > b ? 'a' : 'b',
        hint: [T('Compara primer les unitats, després les dècimes i després les centèsimes.', 'Compare the ones first, then the tenths, then the hundredths.')], praise: [T((a > b ? fa : fb) + ' és més gran.', (a > b ? fa : fb) + ' is bigger.')] };
    }
    const a = U.rand(11, 99) / 10, b = U.rand(11, L >= 5 ? 99 : 49) / 10;
    const [x, y] = t === 'sub' && b > a ? [b, a] : [a, b];
    const ans = t === 'sub' ? x - y : x + y;
    const f = (v) => (OM.isEn() ? dec(v).replace(',', '.') : dec(v));
    const w = [ans + 0.1, ans - 0.1, ans + 1, ans + 0.01 * 10 * U.pick([2, 3])].filter((v) => v > 0).map(f);
    return numChoice([T('Quant fa ' + dec(x) + (t === 'sub' ? ' menys ' : ' més ') + dec(y) + '?', 'What is ' + f(x) + (t === 'sub' ? ' minus ' : ' plus ') + f(y) + '?')],
      { html: '<div class="equation"><span>' + f(x) + '</span><span>' + (t === 'sub' ? '−' : '+') + '</span><span>' + f(y) + '</span><span>=</span><span class="gap">?</span></div>' }, f(ans), w,
      [T('Posa les comes una sota l\'altra i suma com sempre.', 'Line up the decimal points and work as usual.')], [T('Fa ' + dec(ans) + '.', 'It is ' + f(ans) + '.')]);
  };
  G['m5.percent'] = (ctx) => {
    const L = ctx.level;
    const p = L <= 2 ? U.pick([50, 25, 10]) : U.pick([10, 20, 25, 50, 75, 5]);
    const base = p === 75 || p === 25 ? U.rand(1, 20) * 4 : p === 5 ? U.rand(1, 10) * 20 : U.rand(1, 20) * 10;
    const ans = base * p / 100;
    const kind = L >= 4 && Math.random() < 0.4 ? 'shop' : 'plain';
    const say = kind === 'shop' ? [T('Una samarreta costa ' + base + ' euros i té un ' + p + ' per cent de descompte. Quants euros t\'estalvies?', 'A T-shirt costs ' + base + ' dollars and has ' + p + ' percent off. How many dollars do you save?')]
      : [T('Quant és el ' + p + ' per cent de ' + base + '?', 'What is ' + p + ' percent of ' + base + '?')];
    return intEx(ctx, say, { html: '<div class="bigq">' + (kind === 'shop' ? '🏷️ ' : '') + num(p + '% · ' + base) + '</div>' }, ans,
      [T('El 50% és la meitat, el 25% és la quarta part i el 10% és dividir entre 10.', '50% is half, 25% is a quarter and 10% is dividing by 10.')], [T('El ' + p + '% de ' + base + ' és ' + ans + '.', p + '% of ' + base + ' is ' + ans + '.')], [1, 5, 10]);
  };
  G['m5.fracop'] = (ctx) => {
    const L = ctx.level;
    const d = U.pick([4, 5, 6, 8, 10]);
    if (L >= 3 && Math.random() < 0.5) {
      // Fraccions equivalents
      const a = U.rand(1, 3), b = U.pick([2, 3, 4, 5]), k = U.rand(2, 4);
      const ans = (a * k) + '/' + (b * k);
      if (a >= b) return G['m5.fracop'](Object.assign({}, ctx, { level: 2 }));
      const w = [(a * k + 1) + '/' + (b * k), (a + k) + '/' + (b + k), a + '/' + (b * k)];
      return numChoice([T('Quina fracció és equivalent a ' + a + ' de ' + b + '?', 'Which fraction is equivalent to ' + a + '/' + b + '?')], { html: '<div class="bigq">' + num(a + '/' + b + ' = ?') + '</div>' }, ans, w,
        [T('Multiplica el de dalt i el de baix pel mateix número.', 'Multiply the top and the bottom by the same number.')], [T(a + '/' + b + ' = ' + ans, a + '/' + b + ' = ' + ans)]);
    }
    const x = U.rand(1, d - 2), y = U.rand(1, d - 1 - x), sub = L >= 2 && Math.random() < 0.5;
    const [p, q] = sub ? [x + y, y] : [x, y];
    const ans = (sub ? p - q : p + q) + '/' + d;
    const w = [(sub ? p - q : p + q) + '/' + (d * 2), (sub ? p - q + 1 : p + q + 1) + '/' + d, (sub ? p - q : p + q) + '/' + (sub ? 0 : d + d)].filter((v) => !v.endsWith('/0'));
    return numChoice([T('Quant fa ' + p + '/' + d + (sub ? ' menys ' : ' més ') + q + '/' + d + '?', 'What is ' + p + '/' + d + (sub ? ' minus ' : ' plus ') + q + '/' + d + '?')],
      { html: '<div class="bigq">' + num(p + '/' + d + (sub ? ' − ' : ' + ') + q + '/' + d) + '</div>' }, ans, w,
      [T('Si el de baix és igual, només sumes o restes els de dalt.', 'If the bottom numbers are the same, just add or subtract the top ones.')], [T('Fa ' + ans + '.', 'It is ' + ans + '.')]);
  };
  G['m5.negative'] = (ctx) => {
    const L = ctx.level;
    const t0 = U.rand(L <= 2 ? 1 : -5, 8), ch = U.rand(2, 9) * (Math.random() < 0.7 ? -1 : 1);
    const ans = t0 + ch;
    const svg = '<svg viewBox="0 0 90 240" width="70" height="200" aria-hidden="true"><rect x="35" y="10" width="20" height="190" rx="10" fill="#fff" stroke="#334155" stroke-width="4"/><circle cx="45" cy="210" r="22" fill="#ef4444" stroke="#334155" stroke-width="4"/>' +
      '<rect x="40" y="' + (105 - t0 * 6) + '" width="10" height="' + (100 + t0 * 6) + '" fill="#ef4444"/><line x1="25" y1="105" x2="65" y2="105" stroke="#0ea5e9" stroke-width="3"/><text x="70" y="110" font-size="14" fill="#0ea5e9">0</text></svg>';
    return numChoice([T('El termòmetre marca ' + t0 + ' graus. La temperatura ' + (ch < 0 ? 'baixa ' + (-ch) : 'puja ' + ch) + ' graus. Quina temperatura farà?', 'The thermometer shows ' + t0 + ' degrees. The temperature ' + (ch < 0 ? 'drops ' + (-ch) : 'rises ' + ch) + ' degrees. What will the temperature be?')],
      { html: '<div class="countbox" style="display:flex;align-items:center;gap:20px">' + svg + num(t0 + '° ' + (ch < 0 ? '− ' + (-ch) : '+ ' + ch)) + '</div>' }, ans + '°', [ans + 1, ans - 1, -ans, t0 - ch].map((v) => v + '°'),
      [T('Sota el zero, els números porten el signe menys.', 'Below zero, numbers have a minus sign.')], [T('Farà ' + ans + ' graus.', 'It will be ' + ans + ' degrees.')]);
  };
  const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  G['m5.divisors'] = (ctx) => {
    const L = ctx.level;
    const t = L <= 2 ? 'mult' : L <= 3 ? U.pick(['mult', 'div']) : U.pick(['div', 'prime']);
    if (t === 'prime') {
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37].filter((x) => x > 2), p = U.pick(primes);
      const comp = U.sample([9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51].filter((x) => !isPrime(x)), 3);
      return numChoice([T('Quin d\'aquests números és primer? Només es pot dividir entre 1 i ell mateix.', 'Which of these numbers is prime? It can only be divided by 1 and itself.')], { html: '<div class="bigq">🔍</div>' }, p, comp,
        [T('Prova de dividir cada número entre 3, 5 i 7.', 'Try dividing each number by 3, 5 and 7.')], [T(p + ' és primer.', p + ' is prime.')]);
    }
    if (t === 'div') {
      const n = U.pick([12, 18, 20, 24, 30, 36]);
      const divs = []; for (let i = 2; i < n; i++) if (n % i === 0) divs.push(i);
      const not = U.sample([5, 7, 8, 9, 11, 13, 14, 16].filter((x) => n % x !== 0), 1)[0];
      return numChoice([T('Quin d\'aquests números NO és divisor de ' + n + '?', 'Which of these numbers is NOT a divisor of ' + n + '?')], { html: '<div class="bigq">' + num(n) + '</div>' }, not, U.sample(divs, 3),
        [T('Un divisor divideix el número sense que sobri res.', 'A divisor divides the number with nothing left over.')], [T(n + ' entre ' + not + ' no és exacte.', n + ' divided by ' + not + ' is not exact.')]);
    }
    const k = U.rand(3, 9), m = k * U.rand(3, 9);
    return numChoice([T('Quin d\'aquests números és múltiple de ' + k + '?', 'Which of these numbers is a multiple of ' + k + '?')], { html: '<div class="bigq">✖️ ' + num(k) + '</div>' }, m, [m + 1, m - 1, m + 2, m + k - 1].filter((x) => x % k !== 0),
      [T('Pensa en la taula del ' + k + '.', 'Think of the ' + k + ' times table.')], [T(m + ' = ' + k + ' × ' + (m / k), m + ' = ' + k + ' × ' + (m / k))]);
  };
  G['m5.power'] = (ctx) => {
    const L = ctx.level;
    if (L >= 3 && Math.random() < 0.5) {
      const r = U.rand(2, L >= 5 ? 15 : 10);
      return intEx(ctx, [T('Quina és l\'arrel quadrada de ' + r * r + '? Quin número multiplicat per ell mateix fa ' + r * r + '?', 'What is the square root of ' + r * r + '? Which number times itself is ' + r * r + '?')],
        { html: '<div class="bigq">' + num('√' + r * r) + '</div>' }, r, [T('Prova: 5 per 5, 6 per 6...', 'Try: 5 times 5, 6 times 6...')], [T(r + ' per ' + r + ' fa ' + r * r + '.', r + ' times ' + r + ' is ' + r * r + '.')], [1, 2]);
    }
    const b = U.rand(2, L <= 2 ? 6 : 10), e = L <= 2 ? 2 : U.pick([2, 3]);
    const ans = Math.pow(b, e);
    return intEx(ctx, [T('Quant fa ' + b + ' elevat a ' + e + '?', 'What is ' + b + ' to the power of ' + e + '?')], { html: '<div class="bigq">' + num(b) + '<sup style="font-size:.5em">' + e + '</sup></div>' }, ans,
      [T('Multiplica el ' + b + ' per ell mateix ' + e + ' vegades.', 'Multiply ' + b + ' by itself ' + e + ' times.')], [T(Array(e).fill(b).join(' × ') + ' = ' + ans, Array(e).fill(b).join(' × ') + ' = ' + ans)], [1, b, 10]);
  };
  G['m5.prop'] = (ctx) => {
    const L = ctx.level;
    const items = [['llibretes', 'notebooks', '📒'], ['pomes', 'apples', '🍎'], ['entrades', 'tickets', '🎟️'], ['gelats', 'ice creams', '🍦']];
    const it = U.pick(items), n = U.rand(2, 5), price = U.rand(2, L >= 4 ? 9 : 5), m = U.rand(2, 9);
    const ans = price * m;
    return intEx(ctx, [T(n + ' ' + it[0] + ' costen ' + n * price + ' euros. Quant costen ' + m + ' ' + it[0] + '?', n + ' ' + it[1] + ' cost ' + n * price + ' dollars. How much do ' + m + ' ' + it[1] + ' cost?')],
      { html: sent(it[2] + ' ' + n + ' → ' + n * price + ' · ' + m + ' → ?') }, ans, [T('Primer calcula quant costa una sola: divideix.', 'First work out the price of one: divide.')], [T('Costen ' + ans + ' euros.', 'They cost ' + ans + ' dollars.')], [1, price, 10]);
  };
  G['m5.stats'] = (ctx) => {
    const L = ctx.level;
    const mode = L >= 3 && Math.random() < 0.4;
    let vals;
    if (mode) { const m = U.rand(2, 9); vals = U.shuffle([m, m, m].concat(U.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== m), 3))); }
    else { const n = L <= 2 ? 3 : 4, mean = U.rand(4, 12); vals = Array.from({ length: n - 1 }, () => U.rand(1, mean * 2 - 1)); const last = mean * n - vals.reduce((a, b) => a + b, 0); if (last < 0 || last > 30) return G['m5.stats'](ctx); vals.push(last); vals = U.shuffle(vals); }
    const ans = mode ? vals.sort((a, b) => vals.filter((x) => x === b).length - vals.filter((x) => x === a).length)[0] : vals.reduce((a, b) => a + b, 0) / vals.length;
    const shown = U.shuffle(vals.slice());
    return intEx(ctx, [mode ? T('Quina és la moda? El número que surt més vegades.', 'What is the mode? The number that appears most often.') : T('Quina és la mitjana d\'aquests números? Suma\'ls i divideix entre ' + shown.length + '.', 'What is the mean of these numbers? Add them up and divide by ' + shown.length + '.')],
      { html: '<div class="equation">' + shown.map((v) => '<span>' + v + '</span>').join('') + '</div>' }, ans,
      [mode ? T('Compta quantes vegades surt cada número.', 'Count how many times each number appears.') : T('La suma és ' + vals.reduce((a, b) => a + b, 0) + '.', 'The sum is ' + vals.reduce((a, b) => a + b, 0) + '.')], [T('És ' + ans + '.', 'It is ' + ans + '.')], [1, 2]);
  };
  G['m5.prob'] = (ctx) => {
    const L = ctx.level;
    const cols = [['🔴', 'vermella', 'red'], ['🔵', 'blava', 'blue'], ['🟢', 'verda', 'green'], ['🟡', 'groga', 'yellow']];
    const cs = U.sample(cols, 3), ns = U.shuffle([U.rand(5, 8), U.rand(2, 4), L >= 4 ? 0 : 1]);
    const bag = U.shuffle(cs.flatMap((c, i) => Array(ns[i]).fill(c[0])));
    if (L >= 3) {
      const i = U.rand(0, 2), n = ns[i], tot = bag.length;
      const ans = n === 0 ? 'imp' : n === tot ? 'sure' : n * 2 > tot ? 'likely' : 'unlikely';
      const O = { imp: ['Impossible', 'Impossible'], unlikely: ['Poc probable', 'Unlikely'], likely: ['Molt probable', 'Likely'], sure: ['Segur', 'Certain'] };
      return { kind: 'choice', layout: 'row', say: [T('Traiem una bola sense mirar. Que surti ' + cs[i][1] + ', com és?', 'We take a ball without looking. Getting a ' + cs[i][2] + ' one is...')],
        prompt: { html: '<div class="countbox" style="max-width:420px;font-size:34px;line-height:1.2">' + bag.join('') + '</div><div class="bigq">' + cs[i][0] + '?</div>' },
        options: ['imp', 'unlikely', 'likely'].map((k) => ({ value: k, html: word(OM.Lt(O[k][0], O[k][1])), say: [T(O[k][0], O[k][1])] })), answer: ans === 'sure' ? 'likely' : ans,
        hint: [T('Compta les boles d\'aquest color i compara-les amb totes.', 'Count the balls of that color and compare with all of them.')], praise: [T(O[ans][0] + '!', O[ans][1] + '!')] };
    }
    const most = cs[ns.indexOf(Math.max(...ns))];
    return { kind: 'choice', layout: 'row', say: [T('Traiem una bola sense mirar. De quin color és més probable que surti?', 'We take a ball without looking. Which color is most likely?')],
      prompt: { html: '<div class="countbox" style="max-width:420px;font-size:34px;line-height:1.2">' + bag.join('') + '</div>' },
      options: cs.filter((c, i) => ns[i] > 0).map((c) => ({ value: c[0], html: '<span class="emo" style="font-size:44px">' + c[0] + '</span>' })), answer: most[0],
      hint: [T('El color que té més boles.', 'The color with the most balls.')], praise: [T('El ' + most[1].replace(/a$/, '') + '!', most[2] + '!')] };
  };
  G['m5.coords'] = (ctx) => {
    const L = ctx.level;
    const n = 6, c = 40, x = U.rand(1, n - 1), y = U.rand(1, n - 1);
    let s = '<svg viewBox="-30 -10 ' + (n * c + 50) + ' ' + (n * c + 50) + '" width="' + (n * c + 50) + '" height="' + (n * c + 50) + '" style="max-width:min(88vw, 320px);height:auto" aria-hidden="true">';
    for (let i = 0; i <= n; i++) {
      s += '<line x1="' + i * c + '" y1="0" x2="' + i * c + '" y2="' + n * c + '" stroke="#cbd5e1" stroke-width="2"/><line x1="0" y1="' + i * c + '" x2="' + n * c + '" y2="' + i * c + '" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<text x="' + i * c + '" y="' + (n * c + 24) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#334155">' + i + '</text><text x="-12" y="' + (n * c - i * c + 6) + '" text-anchor="end" font-size="16" font-weight="700" fill="#334155">' + i + '</text>';
    }
    s += '<line x1="0" y1="' + n * c + '" x2="' + n * c + '" y2="' + n * c + '" stroke="#334155" stroke-width="4"/><line x1="0" y1="0" x2="0" y2="' + n * c + '" stroke="#334155" stroke-width="4"/>';
    s += '<text x="' + x * c + '" y="' + (n * c - y * c + 12) + '" text-anchor="middle" font-size="32">⭐</text></svg>';
    const ans = '(' + x + ', ' + y + ')';
    const ex = numChoice([T('Quines són les coordenades de l\'estrella? Primer l\'eix horitzontal i després el vertical.', 'What are the coordinates of the star? First the horizontal axis, then the vertical one.')], { html: '<div class="countbox">' + s + '</div>' }, ans,
      ['(' + y + ', ' + x + ')', '(' + x + ', ' + (y + 1) + ')', '(' + (x - 1) + ', ' + y + ')', '(' + (x + 1) + ', ' + (y - 1) + ')'].filter((v) => v !== ans && !v.includes('-')),
      [T('Ves cap a la dreta i després cap amunt.', 'Go right first, then up.')], [T('L\'estrella és a ' + ans + '.', 'The star is at ' + ans + '.')]);
    ex.options.forEach((o) => { o.html = word(o.value, 'clamp(22px, 3vw, 34px)'); });
    return ex;
  };
  G['m5.volume'] = (ctx) => {
    const L = ctx.level;
    const a = U.rand(2, L <= 2 ? 3 : 5), b = U.rand(2, L <= 2 ? 3 : 4), h = U.rand(1, L <= 2 ? 2 : 4);
    const ans = a * b * h;
    const cube = (x, y, z) => { const X = 30 + x * 26 + z * 13, Y = 140 - y * 26 - z * 13; return '<g transform="translate(' + X + ',' + Y + ')"><polygon points="0,0 26,0 26,26 0,26" fill="#93c5fd" stroke="#1e3a8a"/><polygon points="0,0 13,-13 39,-13 26,0" fill="#bfdbfe" stroke="#1e3a8a"/><polygon points="26,0 39,-13 39,13 26,26" fill="#60a5fa" stroke="#1e3a8a"/></g>'; };
    let g = '';
    for (let z = b - 1; z >= 0; z--) for (let y = 0; y < h; y++) for (let x = 0; x < a; x++) g += cube(x, y, z);
    const W = 60 + a * 26 + b * 13 + 20, Hh = 180;
    return intEx(ctx, [T('Quants cubets té aquest bloc? Fa ' + a + ' de llarg, ' + b + ' de fons i ' + h + ' d\'alt.', 'How many little cubes are in this block? It is ' + a + ' long, ' + b + ' deep and ' + h + ' tall.')],
      { html: '<div class="countbox"><svg viewBox="0 ' + (-b * 13 - h * 26 + 140 - 30) + ' ' + W + ' ' + (h * 26 + b * 13 + 60) + '" width="' + W * 1.8 + '" height="' + Hh * 1.8 + '" style="max-width:80vw;height:auto" aria-hidden="true">' + g + '</svg></div>' }, ans,
      [T('Multiplica llarg per fons per alt: ' + a + ' × ' + b + ' × ' + h + '.', 'Multiply length × depth × height: ' + a + ' × ' + b + ' × ' + h + '.')], [T('El volum és ' + ans + ' cubets.', 'The volume is ' + ans + ' cubes.')], [1, a, b]);
  };
  const POLY = [[3, 'Triangle', 'Triangle'], [4, 'Quadrilàter', 'Quadrilateral'], [5, 'Pentàgon', 'Pentagon'], [6, 'Hexàgon', 'Hexagon'], [8, 'Octàgon', 'Octagon']];
  G['m5.polygon'] = (ctx) => {
    const L = ctx.level;
    if (L >= 4 && Math.random() < 0.5) {
      const b = U.rand(2, 10) * 2, h = U.rand(2, 9);
      const svg = '<svg viewBox="-10 -10 ' + (b * 14 + 20) + ' ' + (h * 14 + 50) + '" width="' + (b * 14 + 20) + '" height="' + (h * 14 + 50) + '" style="max-width:90vw;height:auto" aria-hidden="true"><polygon points="0,' + h * 14 + ' ' + b * 14 + ',' + h * 14 + ' ' + b * 5 + ',0" fill="rgba(249,115,22,.25)" stroke="#f97316" stroke-width="4"/>' +
        '<line x1="' + b * 5 + '" y1="0" x2="' + b * 5 + '" y2="' + h * 14 + '" stroke="#334155" stroke-dasharray="6 5" stroke-width="2"/><text x="' + b * 7 + '" y="' + (h * 14 + 26) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">' + b + ' cm</text><text x="' + (b * 5 + 8) + '" y="' + h * 8 + '" font-size="18" font-weight="700" fill="#334155">' + h + '</text></svg>';
      const ans = b * h / 2;
      return intEx(ctx, [T('Quina és l\'àrea del triangle? Base per altura dividit entre dos.', 'What is the area of the triangle? Base times height divided by two.')], { html: '<div class="countbox">' + svg + '</div>' }, ans,
        [T(b + ' per ' + h + ' fa ' + b * h + '. Ara la meitat.', b + ' times ' + h + ' is ' + b * h + '. Now take half.')], [T('L\'àrea és ' + ans + ' centímetres quadrats.', 'The area is ' + ans + ' square centimeters.')], [1, 2, b]);
    }
    const p = U.pick(POLY), r = 70;
    const pts = Array.from({ length: p[0] }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / p[0] + (p[0] === 4 ? Math.PI / 4 : 0); return (90 + r * Math.cos(a)).toFixed(1) + ',' + (90 + r * Math.sin(a)).toFixed(1); }).join(' ');
    const opts = U.shuffle([p].concat(U.sample(POLY.filter((x) => x !== p), nOpts(L) - 1)));
    return { kind: 'choice', layout: 'row', say: [T('Com es diu aquest polígon? Compta els costats.', 'What is this polygon called? Count the sides.')], prompt: { html: '<div class="countbox"><svg viewBox="0 0 180 180" width="180" height="180" aria-hidden="true"><polygon points="' + pts + '" fill="#c7d2fe" stroke="#4f46e5" stroke-width="5"/></svg></div>' },
      options: opts.map((x) => ({ value: x[0], html: word(OM.Lt(x[1], x[2]), 'clamp(18px, 2.4vw, 28px)'), say: [T(x[1], x[2])] })), answer: p[0],
      hint: [T('Té ' + p[0] + ' costats.', 'It has ' + p[0] + ' sides.')], praise: [T(p[1] + '!', p[2] + '!')] };
  };

  /* ================= Llengua ================= */
  const STRESS = { ag: ['⬜⬜🟦', 'Aguda', 'Last syllable'], pl: ['⬜🟦⬜', 'Plana', 'Second to last'], es: ['🟦⬜⬜', 'Esdrúixola', 'Third to last'] };
  G['r5.stresstype'] = (ctx) => {
    const L = ctx.level;
    const typeOf = (x) => ['ag', 'pl', 'es'][x[0].length - 1 - x[1]];
    const list = M().stress.filter((x) => typeOf(x)).map((x) => ({ w: x[0].join(''), t: typeOf(x) }));
    if (L >= 3) {
      const keys = ['ag', 'pl', 'es'];
      const items = keys.flatMap((k) => U.sample(list.filter((x) => x.t === k), L >= 5 ? 2 : 1)).map((x) => ({ html: word(x.w, 'clamp(18px, 2.4vw, 28px)'), bin: x.t, say: [ca(x.w)] }));
      return { kind: 'sort', bins: keys.map((k) => ({ key: k, html: binLbl(STRESS[k][0], STRESS[k][1], STRESS[k][2]) })), items: U.shuffle(items),
        say: [T('Classifica les paraules: agudes, planes i esdrúixoles.', 'Sort the words by their stressed syllable.')], hint: [T('Compta des del final: l\'última és aguda, la penúltima plana i l\'antepenúltima esdrúixola.', 'Count from the end: last, second to last, third to last.')], praise: [T('Molt bé classificat!', 'Nicely sorted!')] };
    }
    const it = fresh(ctx, list, 'sty', (x) => x.w);
    return { kind: 'choice', layout: 'row', say: [T('Aquesta paraula és aguda, plana o esdrúixola?', 'Is the stress on the last, second-to-last or third-to-last syllable?'), ca(it.w)], prompt: { html: sent(it.w, 'clamp(30px, 5vw, 56px)'), sayBtn: [ca(it.w, { slow: true })] },
      options: ['ag', 'pl', 'es'].map((k) => ({ value: k, html: '<span class="effect"><span style="font-size:clamp(14px, 2.4vw, 26px);letter-spacing:-.1em">' + STRESS[k][0] + '</span><small>' + U.esc(OM.Lt(STRESS[k][1], STRESS[k][2])) + '</small></span>', say: [T(STRESS[k][1], STRESS[k][2])] })), answer: it.t,
      hint: [T('Busca la síl·laba que sona més fort i compta des del final.', 'Find the loudest syllable and count from the end.'), ca(it.w, { slow: true })], praise: [ca(it.w), T('és ' + STRESS[it.t][1].toLowerCase() + '.', 'has the stress on the ' + STRESS[it.t][2].toLowerCase() + ' syllable.')] };
  };
  G['r5.homo'] = (ctx) => {
    const it = fresh(ctx, H().homo, 'ho', (x) => x[0]);
    const full = it[0].replace('___', it[1]);
    return { kind: 'choice', layout: 'row', say: [T('Quina paraula hi va?', 'Which word goes in the gap?'), ca(full)], prompt: { html: sent(it[0].replace('___', '_____')), sayBtn: [ca(full)] },
      options: U.shuffle([it[1], it[2]]).map((w) => ({ value: w, html: word(w, 'clamp(24px, 3.6vw, 42px)') })), answer: it[1],
      hint: [T('Sonen igual però s\'escriuen diferent. Pensa què significa cadascuna.', 'They sound the same but are spelled differently. Think about what each one means.')], praise: [ca(full)] };
  };
  G['r5.dieresi'] = (ctx) => {
    const it = fresh(ctx, H().dieresi, 'di', (x) => x[0]);
    return { kind: 'choice', layout: 'row', say: [T('Quina està ben escrita?', 'Which one is spelled correctly?'), ca(it[0])], prompt: { html: '<div class="bigq">¨</div>', sayBtn: [ca(it[0])] },
      options: U.shuffle(it.slice()).map((w) => ({ value: w, html: word(w, 'clamp(24px, 3.6vw, 42px)') })), answer: it[0],
      hint: [T('La dièresi fa sonar la u de «gü» i «qü», o separa dues vocals: ra-ïm.', 'The diaeresis makes the u sound in “gü” and “qü”, or splits two vowels.')], praise: [ca(it[0])] };
  };
  function typeChoice(ctx, list, names, tag, say, hint) {
    const it = fresh(ctx, list, tag, (x) => x[0]);
    const keys = Object.keys(names);
    const opts = ctx.level <= 2 ? U.shuffle([it[1]].concat(U.sample(keys.filter((k) => k !== it[1]), 2))) : keys;
    return { kind: 'choice', layout: 'row', say: [say, ca(it[0])], prompt: { html: sent('«' + it[0] + '»', 'clamp(18px, 2.4vw, 28px)'), sayBtn: [ca(it[0])] },
      options: opts.map((k) => ({ value: k, html: effect(names[k][0], OM.Lt(names[k][1], names[k][2])), say: [T(names[k][1], names[k][2])] })), answer: it[1], hint: [hint], praise: [T(names[it[1]][1] + '!', names[it[1]][2] + '!')] };
  }
  G['r5.figures'] = (ctx) => typeChoice(ctx, H().figures, H().figNames, 'fg', T('Quin recurs literari fa servir aquesta frase?', 'Which literary device does this sentence use?'),
    T('Comparació: «com». Personificació: una cosa fa coses de persona. Hipèrbole: exagera. Metàfora: diu que una cosa «és» una altra.', 'Simile uses “like”. Personification: a thing acts like a person. Exaggeration. Metaphor: one thing “is” another.'));
  G['r5.texttype'] = (ctx) => typeChoice(ctx, H().textTypes, H().textNames, 'tt', T('Quin tipus de text és?', 'What kind of text is it?'),
    T('Explica una història, descriu, dona instruccions, informa o intenta convèncer?', 'Does it tell a story, describe, give instructions, inform or persuade?'));
  G['r5.syntax'] = (ctx) => {
    const it = fresh(ctx, H().syntax, 'sx', (x) => x[0]);
    const opts = U.shuffle([it[1]].concat(it[2]));
    return { kind: 'choice', layout: 'row', say: [T('Quin és el subjecte de la frase? Qui fa l\'acció?', 'What is the subject of the sentence? Who does the action?'), ca(it[0])], prompt: { html: sent(it[0]), sayBtn: [ca(it[0])] },
      options: opts.map((w) => ({ value: w, html: word(w, 'clamp(18px, 2.4vw, 28px)'), say: [ca(w)] })), answer: it[1],
      hint: [T('Busca el verb i pregunta-li: qui ho fa?', 'Find the verb and ask: who does it?')], praise: [T('El subjecte és', 'The subject is'), ca(it[1])] };
  };
  G['r5.idioms'] = (ctx) => {
    const L = ctx.level;
    const it = fresh(ctx, H().idioms, 'id', (x) => x[0]);
    const opts = U.shuffle([it[1]].concat(it.slice(2, L <= 1 ? 3 : 4)));
    return { kind: 'choice', layout: 'grid', say: [T('Què significa aquesta frase feta?', 'What does this idiom mean?'), ca(it[0])], prompt: { html: sent('💭 ' + it[0]), sayBtn: [ca(it[0])] },
      options: opts.map((w) => ({ value: w, html: word(w), say: [ca(w)] })), answer: it[1],
      hint: [T('No ho entenguis al peu de la lletra.', 'Don\'t take it literally.')], praise: [ca(it[0] + ': ' + it[1].toLowerCase() + '.')] };
  };
  G['r5.read'] = (ctx) => {
    const tx = fresh(ctx, H().textsHigh, 'rh', (x) => x.t.slice(0, 20));
    const q = U.pick(tx.q);
    return { kind: 'choice', layout: 'grid', say: [T('Llegeix el text i respon:', 'Read the text and answer:'), ca(q[0])],
      prompt: { html: sent(tx.t, 'clamp(15px, 1.8vw, 22px)').replace('text-transform:none', 'text-transform:none;text-align:left') + sent('❓ ' + q[0], 'clamp(18px, 2.3vw, 26px)'), sayBtn: [ca(tx.t), ca(q[0])] },
      options: U.shuffle(q.slice(1)).map((w) => ({ value: w, html: word(w), say: [ca(w)] })), answer: q[1],
      hint: [T('Torna a llegir el text i busca-hi la resposta.', 'Read the text again and look for the answer.')], praise: [ca(q[1])] };
  };

  /* ================= Anglès ================= */
  const enS = (s, size) => sent(s, size);
  G['e5.past'] = (ctx) => {
    const L = ctx.level;
    if (L >= 4) {
      const ps = U.sample(H().enPast, 4);
      return { kind: 'pairs', left: ps.map((p, i) => ({ key: 'k' + i, html: word(p[0], 'clamp(20px, 2.8vw, 32px)') })), right: U.shuffle(ps.map((p, i) => ({ key: 'k' + i, html: word(p[1], 'clamp(20px, 2.8vw, 32px)') }))),
        say: [T('Uneix cada verb amb el seu passat.', 'Match each verb with its past form.')], hint: [T('Són verbs irregulars: no acaben en -ed.', 'They are irregular verbs: they don\'t end in -ed.')], praise: [T('Totes unides!', 'All matched!')] };
    }
    const p = fresh(ctx, H().enPast, 'ep', (x) => x[0]);
    const wrong = [p[0] + 'ed', U.pick(H().enPast.filter((x) => x !== p))[1]];
    return { kind: 'choice', layout: 'row', say: [T('Quin és el passat de', 'What is the past of'), en(p[0] + '?')], prompt: { html: enS('Yesterday I ___ (' + p[0] + ')') },
      options: U.shuffle([p[1]].concat(wrong.slice(0, L <= 1 ? 1 : 2))).map((w) => ({ value: w, html: word(w, 'clamp(22px, 3vw, 36px)'), say: [en(w)] })), answer: p[1],
      hint: [T('És un verb irregular.', 'It is an irregular verb.')], praise: [en(p[0] + ', ' + p[1])] };
  };
  function enGap(ctx, list, tag) {
    const it = fresh(ctx, list, tag, (x) => x[0]);
    const full = it[0].replace('___', it[1]);
    return { kind: 'choice', layout: 'row', say: [T('Quina opció hi va?', 'Which option fits?')], prompt: { html: enS(it[0].replace('___', '_____')) },
      options: U.shuffle(it.slice(1, ctx.level <= 1 ? 3 : 4)).map((w) => ({ value: w, html: word(w, 'clamp(18px, 2.6vw, 30px)'), say: [en(it[0].replace('___', w))] })), answer: it[1],
      hint: [T('Llegeix la frase amb cada opció.', 'Read the sentence with each option.')], praise: [en(full)] };
  }
  G['e5.compare'] = (ctx) => enGap(ctx, H().enComp, 'ec');
  G['e5.future'] = (ctx) => enGap(ctx, H().enFuture, 'ef');
  G['e5.read'] = (ctx) => {
    const tx = fresh(ctx, H().enTexts, 'et', (x) => x.t.slice(0, 20));
    const q = U.pick(tx.q);
    return { kind: 'choice', layout: 'grid', say: [T('Llegeix el text i respon:', 'Read the text and answer:'), en(q[0])],
      prompt: { html: sent(tx.t, 'clamp(15px, 1.8vw, 22px)').replace('text-transform:none', 'text-transform:none;text-align:left') + sent('❓ ' + q[0], 'clamp(18px, 2.3vw, 26px)'), sayBtn: [en(tx.t), en(q[0])] },
      options: U.shuffle(q.slice(1)).map((w) => ({ value: w, html: word(w), say: [en(w)] })), answer: q[1],
      hint: [en(tx.t, { slow: true })], praise: [en(q[1])] };
  };

  /* ================= Ciència ================= */
  G['sc5.planets'] = (ctx) => {
    const L = ctx.level, P = H().planets;
    if (L >= 3) {
      const s = L >= 5 ? 0 : U.rand(0, 3), idx = L >= 5 ? [0, 1, 2, 3, 4, 5, 6, 7] : [s, s + 1, s + 2, s + 3, s + 4].slice(0, L >= 4 ? 5 : 4);
      const keys = idx.map((i) => 'p' + i);
      let order = U.shuffle(idx.map((_, j) => j)); let g = 0; while (order.every((v, j) => v === j) && g++ < 10) order = U.shuffle(order);
      return { kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((j) => keys[j]), tilesHtml: order.map((j) => effect(P[idx[j]][2], OM.Lt(P[idx[j]][0], P[idx[j]][1]))),
        say: [T('Ordena els planetes des del més proper al Sol.', 'Put the planets in order from closest to the Sun.')], prompt: { html: '<div class="bigq">☀️</div>' },
        hint: [T('Mercuri, Venus, la Terra, Mart, Júpiter, Saturn, Urà i Neptú.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.')], praise: [T('El sistema solar en ordre!', 'The solar system in order!')] };
    }
    return quiz(ctx, H().sciQuiz.filter((q) => q[5] === 'space'), 'sp', L);
  };
  G['sc5.circuit'] = (ctx) => {
    const list = H().conduct.map((x) => ({ ca: x[0], en: x[1], e: x[2], bin: x[3] ? 'c' : 'a' }));
    return sortCards(list, { c: ['💡', 'Conductor', 'Conductor'], a: ['🚫', 'Aïllant', 'Insulator'] }, ctx.level <= 2 ? 2 : 3,
      T('Quins objectes deixen passar l\'electricitat i quins no?', 'Which objects let electricity through and which don\'t?'), T('Els metalls condueixen l\'electricitat. La fusta, el plàstic i el vidre no.', 'Metals conduct electricity. Wood, plastic and glass do not.'), T('Ja pots fer un circuit!', 'You can build a circuit now!'));
  };
  G['sc5.cells'] = (ctx) => {
    const L = ctx.level, Lv = H().levels;
    if (L >= 2) {
      const keys = Lv.map((_, i) => 'l' + i);
      let order = U.shuffle(keys.map((_, j) => j)); let g = 0; while (order.every((v, j) => v === j) && g++ < 10) order = U.shuffle(order);
      return { kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((j) => keys[j]), tilesHtml: order.map((j) => effect(Lv[j][2], OM.Lt(Lv[j][0], Lv[j][1]))),
        say: [T('Ordena del més petit al més gran: cèl·lula, teixit, òrgan, aparell i organisme.', 'Order from smallest to biggest: cell, tissue, organ, system, organism.')], prompt: { html: '' },
        hint: [T('Moltes cèl·lules fan un teixit; teixits fan un òrgan...', 'Many cells make a tissue; tissues make an organ...')], praise: [T('Molt bé!', 'Great!')] };
    }
    return quiz(ctx, H().sciQuiz.filter((q) => q[5] === 'life'), 'lf', L);
  };
  G['sc5.food'] = (ctx) => {
    const FG = H().foodGroups;
    const list = H().foods.map((x) => ({ ca: x[0], en: x[1], e: x[2], bin: x[3] }));
    return sortCards(list, FG, ctx.level <= 2 ? 1 : 2, T('Classifica els aliments segons el que ens donen.', 'Sort the foods by what they give us.'),
      T('Les proteïnes ens fan créixer, els hidrats ens donen energia i les vitamines ens protegeixen.', 'Proteins help us grow, carbohydrates give energy and vitamins protect us.'), T('Una dieta variada!', 'A balanced diet!'));
  };
  G['sc5.quiz'] = (ctx) => quiz(ctx, H().sciQuiz.filter((q) => !ctx.unit.mode || ctx.unit.mode.split(',').includes(q[5])), 'sq', ctx.level);

  /* ================= Gent i llocs ================= */
  G['so5.quiz'] = (ctx) => quiz(ctx, H().socQuiz.filter((q) => !ctx.unit.mode || ctx.unit.mode.split(',').includes(q[5])), 'sq', ctx.level);
  G['so5.eco'] = (ctx) => {
    const list = H().eco.map((x) => ({ ca: x[0], en: x[1], e: x[2], bin: x[3] ? 'g' : 'b' }));
    return sortCards(list, { g: ['🌍', 'Cuida el planeta', 'Good for the planet'], b: ['⚠️', 'Malbarata', 'Wasteful'] }, ctx.level <= 2 ? 2 : 3,
      T('Què ajuda a cuidar el planeta i què el malmet?', 'What helps the planet and what harms it?'), T('Pensa si estalvia aigua, energia o residus.', 'Think about whether it saves water, energy or waste.'), T('Molt bé! Pots ajudar el planeta cada dia.', 'Great! You can help the planet every day.'));
  };
  G['so5.timeline'] = (ctx) => {
    const ev = [['🏺', 'Els ibers', 'The Iberians'], ['🏛️', 'Els romans funden Barcino', 'Romans found Barcino'], ['🛡️', 'Guifré el Pilós', 'Wilfred the Hairy'], ['⚔️', 'Jaume I conquereix Mallorca', 'James I conquers Majorca'], ['🎗️', 'Setge de Barcelona (1714)', 'Siege of Barcelona (1714)'], ['🏅', 'Jocs Olímpics (1992)', 'Olympic Games (1992)']];
    const n = ctx.level <= 2 ? 3 : ctx.level <= 4 ? 4 : 6;
    const idx = U.sample(ev.map((_, i) => i), n).sort((a, b) => a - b);
    const keys = idx.map((i) => 'h' + i);
    let order = U.shuffle(idx.map((_, j) => j)); let g = 0; while (order.every((v, j) => v === j) && g++ < 10) order = U.shuffle(order);
    return { kind: 'build', style: 'cards', slotNums: true, target: keys, tiles: order.map((j) => keys[j]), tilesHtml: order.map((j) => effect(ev[idx[j]][0], OM.Lt(ev[idx[j]][1], ev[idx[j]][2]))),
      say: [T('Ordena aquests fets de la història de Catalunya, del més antic al més recent.', 'Put these events of Catalan history in order, from oldest to newest.')], prompt: { html: '<div class="bigq">⏳</div>' },
      hint: [T('Primer els ibers i els romans, després l\'edat mitjana i al final l\'època actual.', 'First the Iberians and Romans, then the Middle Ages, and finally modern times.')], praise: [T('Línia del temps completa!', 'Timeline complete!')] };
  };

  /* ================= Robots ================= */
  G['ro5.binary'] = (ctx) => {
    const L = ctx.level, bits = L <= 2 ? 3 : 4;
    const n = U.rand(1, Math.pow(2, bits) - 1);
    const b = n.toString(2).padStart(bits, '0').split('');
    const vals = b.map((_, i) => Math.pow(2, bits - 1 - i));
    const html = '<div class="countbox" style="display:flex;gap:14px;justify-content:center">' + b.map((d, i) => '<div style="text-align:center"><span class="emo" style="font-size:64px">' + (d === '1' ? '💡' : '⚫') + '</span><div style="font:700 18px var(--ui);color:#64748b">' + vals[i] + '</div></div>').join('') + '</div>';
    return intEx(ctx, [T('Cada bombeta encesa val el número de sota. Quin número forma aquest codi binari?', 'Each lit bulb is worth the number below it. Which number does this binary code make?')], { html }, n,
      [T('Suma només els números de les bombetes enceses.', 'Add only the numbers under the lit bulbs.')], [T('És el ' + n + ': ' + b.join('') + ' en binari.', 'It is ' + n + ': ' + b.join('') + ' in binary.')], [1, 2, 4]);
  };
  G['ro5.cipher'] = (ctx) => {
    const L = ctx.level, k = L <= 2 ? 1 : U.rand(1, 3);
    const w = fresh(ctx, H().cipherWords, 'cw', (x) => x);
    const A = 'abcdefghijklmnopqrstuvwxyz';
    const enc = (s, d) => s.split('').map((ch) => A[(A.indexOf(ch) + d + 26) % 26]).join('');
    const code = enc(w, k);
    const wrong = U.shuffle(H().cipherWords.filter((x) => x !== w)).sort((a, b) => Math.abs(a.length - w.length) - Math.abs(b.length - w.length)).slice(0, 3);
    return { kind: 'choice', layout: 'row', say: [T('Missatge secret! Cada lletra s\'ha avançat ' + k + ' posici' + (k > 1 ? 'ons' : 'ó') + ' a l\'abecedari. Quina paraula és?', 'Secret message! Each letter was moved ' + k + ' place' + (k > 1 ? 's' : '') + ' forward in the alphabet. Which word is it?')],
      prompt: { html: sent('🔐 ' + code.toUpperCase() + '   (−' + k + ')', 'clamp(26px, 4vw, 46px)') },
      options: U.shuffle([w].concat(Array.from(new Set(wrong)).slice(0, nOpts(L) - 1))).map((x) => ({ value: x, html: word(x.toUpperCase(), 'clamp(20px, 2.8vw, 32px)') })), answer: w,
      hint: [T('Tira cada lletra ' + k + ' enrere: si veus una B, era una A.', 'Move each letter ' + k + ' back: if you see B, it was A.')], praise: [T('Has desxifrat el codi!', 'You cracked the code!')] };
  };
  G['ro5.data'] = (ctx) => {
    const L = ctx.level;
    const cats = U.sample([['🍎', 'pomes', 'apples'], ['🍌', 'plàtans', 'bananas'], ['🍊', 'taronges', 'oranges'], ['🍓', 'maduixes', 'strawberries'], ['🍐', 'peres', 'pears']], L <= 2 ? 3 : 4);
    let vals = cats.map(() => U.rand(1, 9)); while (new Set(vals).size !== vals.length) vals = cats.map(() => U.rand(1, 9));
    const W = cats.length * 70 + 40, Hh = 9 * 20 + 50;
    let s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W * 1.5 + '" height="' + Hh * 1.5 + '" style="max-width:86vw;height:auto" aria-hidden="true">';
    for (let i = 0; i <= 9; i++) s += '<line x1="30" y1="' + (10 + i * 20) + '" x2="' + W + '" y2="' + (10 + i * 20) + '" stroke="#e2e8f0"/>' + (i % 3 === 0 ? '<text x="22" y="' + (14 + (9 - i) * 20) + '" text-anchor="end" font-size="14" fill="#64748b">' + i + '</text>' : '');
    cats.forEach((c, i) => { s += '<rect x="' + (45 + i * 70) + '" y="' + (190 - vals[i] * 20) + '" width="44" height="' + vals[i] * 20 + '" rx="6" fill="' + ['#ef4444', '#facc15', '#f97316', '#ec4899', '#22c55e'][i] + '"/><text x="' + (67 + i * 70) + '" y="' + (Hh - 8) + '" text-anchor="middle" font-size="26">' + c[0] + '</text>'; });
    s += '</svg>';
    const askMax = Math.random() < 0.5;
    if (L >= 3 && Math.random() < 0.5) {
      const i = U.rand(0, cats.length - 1), j = (i + 1) % cats.length;
      const ans = Math.abs(vals[i] - vals[j]);
      return intEx(ctx, [T('Quantes ' + cats[i][1] + ' més o menys que ' + cats[j][1] + ' hi ha? Calcula la diferència.', 'What is the difference between ' + cats[i][2] + ' and ' + cats[j][2] + '?')], { html: '<div class="countbox">' + s + '</div>' }, ans,
        [T('Mira l\'alçada de cada barra i resta.', 'Look at the height of each bar and subtract.')], [T('La diferència és ' + ans + '.', 'The difference is ' + ans + '.')], [1, 2]);
    }
    const k = vals.indexOf(askMax ? Math.max(...vals) : Math.min(...vals));
    return { kind: 'choice', layout: 'row', say: [askMax ? T('De quina fruita n\'hi ha més?', 'Which fruit is there the most of?') : T('De quina fruita n\'hi ha menys?', 'Which fruit is there the least of?')], prompt: { html: '<div class="countbox">' + s + '</div>' },
      options: cats.map((c) => ({ value: c[0], html: '<span class="emo" style="font-size:44px">' + c[0] + '</span>', say: [T(c[1], c[2])] })), answer: cats[k][0],
      hint: [askMax ? T('Busca la barra més alta.', 'Find the tallest bar.') : T('Busca la barra més baixa.', 'Find the shortest bar.')], praise: [T(cats[k][1] + '!', cats[k][2] + '!')] };
  };

  Object.assign(OM.gen, G);
})();
