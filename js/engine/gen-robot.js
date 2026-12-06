/* Generadors del món dels robots (v2.7, des de 4t): pensament computacional i lògica (Decret 175/2022).
 * Programar un robot en una quadrícula, trobar l'error d'un programa, bucles, condicions, sèries amb regla
 * i deduccions. Reaprofiten choice i build. Textos bilingües amb OM.L. Nivells 1..5. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;
  const T = (c, e) => OM.L(c, e);
  const G = {};
  const DIRS = { R: [1, 0, '➡️'], L: [-1, 0, '⬅️'], U: [0, -1, '⬆️'], D: [0, 1, '⬇️'] };
  const arrows = (p) => p.map((d) => DIRS[d][2]).join('');
  const progHtml = (p) => '<span class="emo" style="font-size:clamp(22px, 3vw, 34px);letter-spacing:.06em;white-space:nowrap">' + arrows(p) + '</span>';

  /** Quadrícula amb robot, estrella i roques. Retorna {n, start, goal, rocks:Set, path:[dirs]} amb un camí sense roques. */
  function makeGrid(L) {
    const n = L <= 2 ? 4 : L <= 4 ? 5 : 6;
    for (let tries = 0; tries < 200; tries++) {
      const start = [U.rand(0, n - 1), U.rand(0, n - 1)];
      const len = [3, 4, 5, 6, 7][L - 1];
      const path = []; let [x, y] = start; const seen = new Set([x + ',' + y]);
      let ok = true;
      for (let i = 0; i < len; i++) {
        const opts = Object.keys(DIRS).filter((d) => { const nx = x + DIRS[d][0], ny = y + DIRS[d][1]; return nx >= 0 && ny >= 0 && nx < n && ny < n && !seen.has(nx + ',' + ny); });
        if (!opts.length) { ok = false; break; }
        const d = U.pick(opts); x += DIRS[d][0]; y += DIRS[d][1]; seen.add(x + ',' + y); path.push(d);
      }
      if (!ok) continue;
      const rocks = new Set();
      const nr = L <= 1 ? 0 : L <= 3 ? 2 : 4;
      for (let g = 0; g < 50 && rocks.size < nr; g++) { const k = U.rand(0, n - 1) + ',' + U.rand(0, n - 1); if (!seen.has(k)) rocks.add(k); }
      return { n, start, goal: [x, y], rocks, path };
    }
    return { n: 4, start: [0, 0], goal: [2, 1], rocks: new Set(), path: ['R', 'R', 'D'] };
  }
  /** Executa un programa: on acaba el robot i si xoca amb una roca o surt de la quadrícula. */
  function run(gr, prog) {
    let [x, y] = gr.start;
    for (const d of prog) { x += DIRS[d][0]; y += DIRS[d][1]; if (x < 0 || y < 0 || x >= gr.n || y >= gr.n || gr.rocks.has(x + ',' + y)) return { ok: false }; }
    return { ok: x === gr.goal[0] && y === gr.goal[1], x, y };
  }
  function gridSvg(gr) {
    const c = gr.n <= 4 ? 62 : gr.n <= 5 ? 54 : 46, W = gr.n * c;
    let s = '<svg viewBox="0 0 ' + W + ' ' + W + '" width="' + W + '" height="' + W + '" style="max-width:min(92vw, 340px);height:auto" aria-hidden="true">';
    for (let i = 0; i < gr.n; i++) for (let j = 0; j < gr.n; j++) s += '<rect x="' + i * c + '" y="' + j * c + '" width="' + c + '" height="' + c + '" fill="' + ((i + j) % 2 ? '#e0e7ff' : '#eef2ff') + '" stroke="#c7d2fe"/>';
    const at = (p, e) => '<text x="' + (p[0] * c + c / 2) + '" y="' + (p[1] * c + c * 0.72) + '" text-anchor="middle" font-size="' + c * 0.62 + '">' + e + '</text>';
    gr.rocks.forEach((k) => { s += at(k.split(',').map(Number), '🪨'); });
    return s + at(gr.goal, '⭐') + at(gr.start, '🤖') + '</svg>';
  }
  /** Programes semblants que NO porten el robot a l'estrella. */
  function wrongProgs(gr, prog, n) {
    const out = new Map();
    const keys = Object.keys(DIRS);
    for (let g = 0; g < 300 && out.size < n; g++) {
      const p = prog.slice(), t = U.rand(0, 3), i = U.rand(0, p.length - 1);
      if (t === 0) p[i] = U.pick(keys.filter((d) => d !== p[i]));
      else if (t === 1 && p.length > 2) p.splice(i, 1);
      else if (t === 2 && p.length > 1) { const j = (i + 1) % p.length; [p[i], p[j]] = [p[j], p[i]]; }
      else p.splice(i, 0, U.pick(keys));
      const k = p.join('');
      if (k !== prog.join('') && !run(gr, p).ok && !out.has(k)) out.set(k, p);
    }
    return Array.from(out.values());
  }

  /* ---------- Programa el robot ---------- */
  G['ro.code'] = (ctx) => {
    const L = ctx.level;
    const gr = makeGrid(L);
    const bad = wrongProgs(gr, gr.path, L <= 1 ? 1 : L <= 2 ? 2 : 3);
    const opts = U.shuffle([gr.path].concat(bad));
    return {
      kind: 'choice', layout: 'grid', say: [T('Quin programa porta el robot fins a l\'estrella sense tocar cap roca?', 'Which program takes the robot to the star without touching any rocks?')],
      prompt: { html: '<div class="countbox">' + gridSvg(gr) + '</div>' },
      options: opts.map((p) => ({ value: p.join(''), html: progHtml(p) })), answer: gr.path.join(''),
      hint: [T('Segueix cada fletxa amb el dit, casella a casella.', 'Follow each arrow with your finger, square by square.')], praise: [T('El robot ha arribat a l\'estrella!', 'The robot reached the star!')],
    };
  };
  /* ---------- Troba l'error ---------- */
  G['ro.debug'] = (ctx) => {
    const L = ctx.level;
    // Només un error i una sola fletxa que l'arregli (cap altre canvi d'una fletxa porta a l'estrella).
    const fixes = (b) => b.flatMap((_, j) => Object.keys(DIRS).filter((d) => d !== b[j] && run(gr0, b.slice(0, j).concat([d], b.slice(j + 1))).ok).map(() => j));
    let gr0, p, i, buggy;
    for (let g = 0; g < 60; g++) {
      gr0 = makeGrid(Math.max(2, L)); p = gr0.path.slice(); i = U.rand(0, p.length - 1);
      const w = U.pick(Object.keys(DIRS).filter((d) => d !== p[i]));
      buggy = p.slice(); buggy[i] = w;
      const f = fixes(buggy);
      if (!run(gr0, buggy).ok && f.length && f.every((j) => j === i)) break;
    }
    const gr = gr0;
    return {
      kind: 'choice', layout: 'row', say: [T('Aquest programa té un error. Quina fletxa està malament?', 'This program has a bug. Which arrow is wrong?')],
      prompt: { html: '<div class="countbox">' + gridSvg(gr) + '</div>' },
      options: buggy.map((d, k) => ({ value: k, html: '<span class="emo" style="font-size:clamp(26px, 3.4vw, 40px)">' + DIRS[d][2] + '</span><small style="display:block;font-size:14px">' + (k + 1) + '</small>', key: String(k + 1) })), answer: i,
      hint: [T('Fes el camí pas a pas. On deixa d\'anar bé?', 'Walk the path step by step. Where does it go wrong?')], praise: [T('Error trobat! Calia ' + DIRS[p[i]][2] + '.', 'Bug found! It needed ' + DIRS[p[i]][2] + '.')],
    };
  };
  /* ---------- Bucles: repeteix ---------- */
  G['ro.loop'] = (ctx) => {
    const L = ctx.level;
    const keys = Object.keys(DIRS);
    const body = U.sample(keys, L <= 2 ? 1 : 2), times = U.rand(2, L <= 3 ? 3 : 4);
    const full = Array.from({ length: times }, () => body).flat();
    const wrongs = new Map();
    for (let g = 0; g < 100 && wrongs.size < (L <= 1 ? 2 : 3); g++) {
      const t = U.rand(0, 2);
      let w;
      if (t === 0) w = Array.from({ length: times + U.pick([-1, 1]) }, () => body).flat();
      else if (t === 1) w = body.slice().reverse().length > 1 ? Array.from({ length: times }, () => body.slice().reverse()).flat() : Array.from({ length: times }, () => [U.pick(keys.filter((d) => d !== body[0]))]).flat();
      else { w = full.slice(); const i = U.rand(0, w.length - 1); w[i] = U.pick(keys.filter((d) => d !== w[i])); }
      if (w.length && w.join('') !== full.join('')) wrongs.set(w.join(''), w);
    }
    const opts = U.shuffle([full].concat(Array.from(wrongs.values())));
    return {
      kind: 'choice', layout: 'grid', say: [T('El robot repeteix ' + times + ' vegades el bloc. Quines fletxes fa en total?', 'The robot repeats the block ' + times + ' times. Which arrows does it do in total?')],
      prompt: { html: '<div class="readword" style="text-transform:none;font-size:clamp(22px, 3vw, 36px)">🔁 ' + U.esc(OM.Lt('Repeteix', 'Repeat')) + ' ' + times + ' × [ ' + arrows(body) + ' ]</div>' },
      options: opts.map((p) => ({ value: p.join(''), html: progHtml(p) })), answer: full.join(''),
      hint: [T('Escriu el bloc ' + times + ' vegades, un darrere l\'altre.', 'Write the block ' + times + ' times, one after the other.')], praise: [T('Això és un bucle: estalvia molta feina!', 'That is a loop: it saves a lot of work!')],
    };
  };
  /* ---------- Condicions: si... aleshores... ---------- */
  const RULES = [
    { ca: 'Si el semàfor és verd, el robot avança. Si és vermell, s\'atura.', en: 'If the light is green, the robot moves. If it is red, it stops.', cases: [['🟢', 'go'], ['🔴', 'stop']] },
    { ca: 'Si plou, el robot obre el paraigua. Si fa sol, es posa ulleres de sol.', en: 'If it rains, the robot opens an umbrella. If it is sunny, it puts on sunglasses.', cases: [['🌧️', 'umb'], ['☀️', 'sun']] },
    { ca: 'Si la bateria és plena, el robot juga. Si és buida, es carrega.', en: 'If the battery is full, the robot plays. If it is empty, it charges.', cases: [['🔋', 'play'], ['🪫', 'charge']] },
    { ca: 'Si troba una poma, la desa a la cistella. Si troba una pedra, la deixa.', en: 'If it finds an apple, it puts it in the basket. If it finds a rock, it leaves it.', cases: [['🍎', 'keep'], ['🪨', 'leave']] },
  ];
  const ACTS = { go: ['➡️', 'Avança', 'Moves'], stop: ['✋', 'S\'atura', 'Stops'], umb: ['☂️', 'Paraigua', 'Umbrella'], sun: ['🕶️', 'Ulleres de sol', 'Sunglasses'],
    play: ['⚽', 'Juga', 'Plays'], charge: ['🔌', 'Es carrega', 'Charges'], keep: ['🧺', 'A la cistella', 'In the basket'], leave: ['🚫', 'La deixa', 'Leaves it'] };
  G['ro.cond'] = (ctx) => {
    const L = ctx.level;
    const r = U.pick(RULES), c = U.pick(r.cases);
    const acts = L <= 2 ? r.cases.map((x) => x[1]) : Array.from(new Set(r.cases.map((x) => x[1]).concat(U.sample(Object.keys(ACTS).filter((k) => !r.cases.some((x) => x[1] === k)), 1))));
    return {
      kind: 'choice', layout: 'row', say: [T(r.ca, r.en), T('Què farà ara?', 'What will it do now?')],
      prompt: { html: '<div class="readword" style="text-transform:none;font-size:clamp(17px, 2.2vw, 26px);max-width:min(900px, 92vw)">🤖 ' + U.esc(OM.Lt(r.ca, r.en)) + '</div><div class="bigq"><span class="emo" style="font-size:clamp(56px, 10vh, 90px)">' + c[0] + '</span></div>' },
      options: U.shuffle(acts).map((k) => ({ value: k, html: '<span class="effect"><span class="emo">' + ACTS[k][0] + '</span><small>' + U.esc(OM.Lt(ACTS[k][1], ACTS[k][2])) + '</small></span>', say: [T(ACTS[k][1], ACTS[k][2])] })), answer: c[1],
      hint: [T('Llegeix la regla i mira el dibuix.', 'Read the rule and look at the picture.')], praise: [T(ACTS[c[1]][1] + '!', ACTS[c[1]][2] + '!')],
    };
  };
  /* ---------- Sèries amb regla ---------- */
  G['ro.series'] = (ctx) => {
    const L = ctx.level;
    const kind = L <= 2 ? 'add' : L <= 3 ? U.pick(['add', 'sub']) : U.pick(['add', 'mul', 'alt']);
    let seq = [], rule;
    if (kind === 'add') { const a = U.rand(1, 20), d = U.rand(2, L <= 1 ? 5 : 12); seq = [0, 1, 2, 3, 4].map((i) => a + i * d); rule = ['+' + d, '+' + d]; }
    else if (kind === 'sub') { const d = U.rand(2, 9), a = d * 5 + U.rand(5, 40); seq = [0, 1, 2, 3, 4].map((i) => a - i * d); rule = ['−' + d, '−' + d]; }
    else if (kind === 'mul') { const a = U.rand(1, 3), m = U.pick([2, 3]); seq = [0, 1, 2, 3, 4].map((i) => a * Math.pow(m, i)); rule = ['×' + m, '×' + m]; }
    else { const a = U.rand(1, 10), p = U.rand(3, 6), q = U.rand(1, p - 1); seq = [a]; for (let i = 1; i < 5; i++) seq.push(seq[i - 1] + (i % 2 ? p : -q)); rule = ['+' + p + ' −' + q, '+' + p + ' −' + q]; }
    const ans = seq[4];
    const set = new Set([ans]); for (const d of U.shuffle([1, -1, 2, -2, 10, -10])) { if (set.size >= (L <= 1 ? 3 : 4)) break; if (ans + d >= 0) set.add(ans + d); }
    return {
      kind: 'choice', layout: 'nums', say: [T('Quin número continua la sèrie? Descobreix la regla.', 'Which number comes next? Find the rule.')],
      prompt: { html: '<div class="equation" style="font-size:clamp(26px, 6vw, 56px);flex-wrap:wrap">' + seq.slice(0, 4).map((n) => '<span>' + n + '</span>').join('') + '<span class="gap">?</span></div>' },
      options: U.shuffle(Array.from(set)).map((n) => ({ value: n, html: '<span class="num">' + n + '</span>' })), answer: ans,
      hint: [T('Mira què passa d\'un número al següent.', 'See what happens from one number to the next.')], praise: [T('La regla és ' + rule[0] + '. Ve el ' + ans + '.', 'The rule is ' + rule[1] + '. Next comes ' + ans + '.')],
    };
  };
  /* ---------- Deduccions ---------- */
  const KIDS = [['la Laia', 'Laia', '👧'], ['en Pol', 'Pol', '👦'], ['la Jana', 'Jana', '👧🏽'], ['en Biel', 'Biel', '👦🏻']];
  G['ro.deduce'] = (ctx) => {
    const L = ctx.level;
    const n = L <= 2 ? 3 : 4;
    const kids = U.sample(KIDS, n); // ordre real: del més alt al més baix
    const facts = [];
    for (let i = 0; i < n - 1; i++) facts.push([kids[i], kids[i + 1]]);
    const shown = U.shuffle(facts);
    const askTall = Math.random() < 0.5;
    const ans = askTall ? kids[0] : kids[n - 1];
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const ca = shown.map((f) => cap(f[0][0]) + ' és més alt' + (f[0][0].startsWith('la') ? 'a' : '') + ' que ' + f[1][0] + '.').join(' ');
    const en = shown.map((f) => f[0][1] + ' is taller than ' + f[1][1] + '.').join(' ');
    return {
      kind: 'choice', layout: 'row', say: [T(ca, en), askTall ? T('Qui és el més alt de tots?', 'Who is the tallest of all?') : T('Qui és el més baix de tots?', 'Who is the shortest of all?')],
      prompt: { html: '<div class="readword" style="text-transform:none;font-size:clamp(17px, 2.2vw, 26px);max-width:min(900px, 92vw);text-align:left">🕵️ ' + U.esc(OM.Lt(ca, en)) + '</div>' },
      options: U.shuffle(kids).map((k) => ({ value: k[1], html: '<span class="effect"><span class="emo">' + k[2] + '</span><small>' + U.esc(k[1]) + '</small></span>', say: [T(k[1], k[1])] })), answer: ans[1],
      hint: [T('Posa\'ls en fila amb el dit, del més alt al més baix.', 'Line them up with your finger, from tallest to shortest.')], praise: [T('És ' + ans[0] + '!', 'It is ' + ans[1] + '!')],
    };
  };

  Object.assign(OM.gen, G);
})();
