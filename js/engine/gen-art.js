/* Generadors del món de l'art i la música (v2.8, I3–6è): colors i barreges, colors càlids i freds, línies,
 * instruments i famílies, notes musicals, ritmes i artistes. Reaprofiten choice, sort, pairs i build. Nivells 1..5. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;
  const T = (c, e) => OM.L(c, e);
  const H = () => OM.content.high;
  const G = {};
  const nOpts = (L) => [2, 3, 3, 4, 4][L - 1];
  const blob = (hex, size) => '<span style="display:inline-block;width:' + (size || 64) + 'px;height:' + (size || 64) + 'px;border-radius:50%;background:' + hex + ';border:4px solid #334155;vertical-align:middle"></span>';
  const effect = (e, txt) => '<span class="effect"><span class="emo">' + e + '</span><small>' + U.esc(txt) + '</small></span>';
  const binLbl = (e, c, e2) => '<span class="bin-lbl"><span class="emo">' + e + '</span><b>' + U.esc(OM.Lt(c, e2)) + '</b></span>';
  const colOpt = (k) => { const c = H().colors[k]; return { value: k, html: blob(c[2], 58), say: [T(c[0], c[1])] }; };

  /* ---------- Colors ---------- */
  G['ar.colors'] = (ctx) => {
    const L = ctx.level, C = H().colors;
    const keys = ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown', 'black', 'white'];
    const k = U.pick(keys.slice(0, L <= 1 ? 4 : L <= 2 ? 6 : 10));
    const opts = U.shuffle([k].concat(U.sample(keys.filter((x) => x !== k), nOpts(L) - 1 + (L >= 3 ? 1 : 0))));
    return { kind: 'choice', layout: 'row', say: [T('Toca el color ' + C[k][0] + '.', 'Touch the color ' + C[k][1] + '.')], prompt: { html: '<div class="bigq">🎨</div>' },
      options: opts.map(colOpt), answer: k, hint: [T('Busca el ' + C[k][0] + ' a la teva habitació.', 'Look for something ' + C[k][1] + ' in your room.')], praise: [T(C[k][0] + '!', C[k][1] + '!')] };
  };
  G['ar.mix'] = (ctx) => {
    const L = ctx.level, C = H().colors;
    const m = U.pick(H().mixes.slice(0, L <= 2 ? 3 : 5));
    const opts = U.shuffle([m[2]].concat(U.sample(['orange', 'green', 'purple', 'pink', 'gray', 'brown'].filter((x) => x !== m[2]), nOpts(L) - 1)));
    return { kind: 'choice', layout: 'row', say: [T('Si barregem ' + C[m[0]][0] + ' i ' + C[m[1]][0] + ', quin color surt?', 'If we mix ' + C[m[0]][1] + ' and ' + C[m[1]][1] + ', what color do we get?')],
      prompt: { html: '<div class="bigq" style="display:flex;gap:14px;align-items:center;justify-content:center">' + blob(C[m[0]][2]) + '<b style="font-size:40px">+</b>' + blob(C[m[1]][2]) + '<b style="font-size:40px">=</b><span style="font-size:48px">❓</span></div>' },
      options: opts.map(colOpt), answer: m[2], hint: [T('Pensa en el que passa quan barreges pintures.', 'Think about what happens when you mix paints.')], praise: [T(C[m[0]][0] + ' i ' + C[m[1]][0] + ' fan ' + C[m[2]][0] + '.', C[m[0]][1] + ' and ' + C[m[1]][1] + ' make ' + C[m[2]][1] + '.')] };
  };
  G['ar.warm'] = (ctx) => {
    const L = ctx.level, C = H().colors;
    const per = L <= 2 ? 2 : 3;
    const items = U.sample(H().warm, per).map((k) => ({ k, bin: 'w' })).concat(U.sample(H().cool, per).map((k) => ({ k, bin: 'c' })));
    return { kind: 'sort', bins: [{ key: 'w', html: binLbl('🔥', 'Càlids', 'Warm') }, { key: 'c', html: binLbl('❄️', 'Freds', 'Cool') }],
      items: U.shuffle(items).map((x) => ({ html: blob(C[x.k][2], 52), bin: x.bin, say: [T(C[x.k][0], C[x.k][1])] })),
      say: [T('Classifica els colors: càlids com el foc o freds com l\'aigua.', 'Sort the colors: warm like fire or cool like water.')], hint: [T('El vermell i el taronja són càlids; el blau i el verd, freds.', 'Red and orange are warm; blue and green are cool.')], praise: [T('Molt bé!', 'Great!')] };
  };
  /* ---------- Línies ---------- */
  const LINE_SVG = {
    straight: 'M10 40 L170 40', curve: 'M10 60 Q90 -10 170 60', zigzag: 'M10 60 L40 20 L70 60 L100 20 L130 60 L160 20',
    spiral: 'M90 40 m0 0 a6 6 0 1 1 6 6 a12 12 0 1 1 -12 -12 a18 18 0 1 1 18 18 a24 24 0 1 1 -24 -24', wave: 'M10 40 Q30 10 50 40 T90 40 T130 40 T170 40',
  };
  const lineSvg = (k) => '<svg viewBox="0 -10 180 90" width="160" height="80" style="width:clamp(64px, 17vw, 160px);height:auto" aria-hidden="true"><path d="' + LINE_SVG[k] + '" fill="none" stroke="#7c3aed" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  G['ar.lines'] = (ctx) => {
    const L = ctx.level, LN = H().lines;
    const l = U.pick(LN.slice(0, L <= 1 ? 3 : 5));
    const opts = U.shuffle([l].concat(U.sample(LN.filter((x) => x !== l), nOpts(L) - 1)));
    return { kind: 'choice', layout: 'row', say: [T('Toca la línia ' + l[1].toLowerCase() + '.', 'Touch the ' + l[2].toLowerCase() + ' line.')], prompt: { html: '<div class="bigq">✏️</div>' },
      options: opts.map((x) => ({ value: x[0], html: lineSvg(x[0]), say: [T('Línia ' + x[1].toLowerCase(), x[2] + ' line')] })), answer: l[0],
      hint: [T('Resegueix cada línia amb el dit.', 'Trace each line with your finger.')], praise: [T('Línia ' + l[1].toLowerCase() + '!', l[2] + ' line!')] };
  };
  /* ---------- Instruments ---------- */
  G['ar.instr'] = (ctx) => {
    const L = ctx.level, I = H().instruments, F = H().families;
    if (L >= 3 && (ctx.unit.mode === 'fam' || L >= 4)) {
      const list = I.map((x) => ({ ca: x[0], en: x[1], e: x[2], bin: x[3] }));
      const keys = Object.keys(F);
      const pick = keys.flatMap((k) => U.sample(list.filter((x) => x.bin === k), L >= 5 ? 3 : 2));
      return { kind: 'sort', bins: keys.map((k) => ({ key: k, html: binLbl(F[k][0], F[k][1], F[k][2]) })), items: U.shuffle(pick).map((x) => ({ html: effect(x.e, OM.Lt(x.ca, x.en)), bin: x.bin, say: [T(x.ca, x.en)] })),
        say: [T('Classifica els instruments: de corda, de vent o de percussió.', 'Sort the instruments: strings, wind or percussion.')], hint: [T('Els de corda es pessiguen o es freguen, els de vent es bufen i els de percussió es piquen.', 'Strings are plucked or bowed, wind instruments are blown and percussion is hit.')], praise: [T('Una orquestra ben ordenada!', 'A well-organized orchestra!')] };
    }
    const it = U.pick(I);
    const opts = U.shuffle([it].concat(U.sample(I.filter((x) => x !== it), nOpts(L) - 1)));
    return { kind: 'choice', layout: 'row', say: [T('On és ' + it[0].toLowerCase() + '?', 'Where is ' + it[1].toLowerCase() + '?')], prompt: { html: '<div class="bigq">🎶</div>' },
      options: opts.map((x) => ({ value: x[0], html: '<span class="emo" style="font-size:clamp(48px, 8vh, 72px)">' + x[2] + '</span>', say: [T(x[0], x[1])] })), answer: it[0],
      hint: [T('Pensa com es toca.', 'Think about how it is played.')], praise: [T(it[0] + '!', it[1] + '!')] };
  };
  /* ---------- Notes musicals ---------- */
  const NOTE_COL = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7'];
  const noteHtml = (i) => '<span class="letter syl" style="background:' + NOTE_COL[i] + ';color:#fff;border-radius:14px;padding:4px 12px;text-transform:none">' + H().notes[i] + '</span>';
  G['ar.notes'] = (ctx) => {
    const L = ctx.level, N = H().notes;
    if (L >= 3) {
      const len = L >= 5 ? 7 : L >= 4 ? 5 : 4, s = U.rand(0, 7 - len);
      const target = N.slice(s, s + len);
      let tiles = U.shuffle(target.slice()); let g = 0; while (tiles.join() === target.join() && g++ < 10) tiles = U.shuffle(target.slice());
      return { kind: 'build', style: 'train', lang: 'ca', joiner: ' ', say: [T('Ordena les notes musicals, de la més greu a la més aguda.', 'Put the musical notes in order, from lowest to highest.')], prompt: { html: '<div class="bigq">🎼</div>' },
        target, tiles, sayTiles: true, hint: [{ text: N.join(', '), lang: 'ca', slow: true }], praise: [{ text: target.join(', '), lang: 'ca' }] };
    }
    const i = U.rand(0, 5);
    const opts = U.shuffle([i + 1].concat(U.sample([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== i + 1 && x !== i), nOpts(L) - 1)));
    return { kind: 'choice', layout: 'row', say: [T('Quina nota ve després de', 'Which note comes after'), { text: N[i], lang: 'ca' }], prompt: { html: '<div class="bigq">' + noteHtml(i) + ' <b style="font-size:40px">→ ?</b></div>' },
      options: opts.map((k) => ({ value: k, html: noteHtml(k), say: [{ text: N[k], lang: 'ca' }] })), answer: i + 1,
      hint: [{ text: N.join(', '), lang: 'ca', slow: true }], praise: [{ text: N[i] + ', ' + N[i + 1], lang: 'ca' }] };
  };
  /* ---------- Ritmes ---------- */
  G['ar.rhythm'] = (ctx) => {
    const L = ctx.level;
    const unitsP = L <= 2 ? [['👏'], ['👏', '🤫']] : [['👏', '👏', '🤫'], ['👏', '🦶'], ['🥁', '🥁', '👏'], ['👏', '🦶', '🦶']];
    const unit = U.pick(unitsP);
    const reps = L <= 2 ? 3 : 2;
    const seq = Array.from({ length: reps }, () => unit).flat();
    const shown = seq.concat(unit.slice(0, unit.length - 1));
    const ans = unit[unit.length - 1];
    const sym = Array.from(new Set(['👏', '🤫', '🦶', '🥁'].concat(unit)));
    const opts = U.shuffle([ans].concat(U.sample(sym.filter((x) => x !== ans), nOpts(L) - 1)));
    return { kind: 'choice', layout: 'row', say: [T('Segueix el ritme. Què toca ara?', 'Follow the rhythm. What comes next?')], prompt: { html: '<div class="countbox" style="font-size:clamp(34px, 5vw, 52px);letter-spacing:.08em">' + shown.join(' ') + ' ❓</div>' },
      options: opts.map((e) => ({ value: e, html: '<span class="emo" style="font-size:52px">' + e + '</span>' })), answer: ans,
      hint: [T('Fes el ritme amb les mans: es repeteix sempre igual.', 'Clap the rhythm: it always repeats the same way.')], praise: [T('Quin bon ritme!', 'Great rhythm!')] };
  };
  /* ---------- Artistes i cultura ---------- */
  G['ar.quiz'] = (ctx) => {
    const L = ctx.level;
    const list = H().artQuiz;
    const f = list.filter((q) => !ctx.used.has('aq:' + q[0])); const q = U.pick(f.length ? f : list); ctx.used.add('aq:' + q[0]);
    const opts = U.shuffle([q[2]].concat(U.sample(q[3], nOpts(L) - 1)));
    return { kind: 'choice', layout: 'grid', say: [T(q[0], q[1])],
      prompt: { html: '<div class="bigq"><span class="emo" style="font-size:clamp(56px, 10vh, 90px)">' + q[4] + '</span></div><div class="readword" style="font-size:clamp(18px, 2.4vw, 28px);max-width:min(900px, 92vw);text-transform:none">' + U.esc(OM.Lt(q[0], q[1])) + '</div>' },
      options: opts.map((o) => ({ value: o[0], html: '<span class="letter syl" style="font-size:clamp(17px, 2.2vw, 26px);text-transform:none">' + U.esc(OM.Lt(o[0], o[1])) + '</span>', say: [T(o[0], o[1])] })), answer: q[2][0],
      hint: [T('Pensa en els artistes i les tradicions que coneixes.', 'Think of the artists and traditions you know.')], praise: [T(q[2][0] + '!', q[2][1] + '!')] };
  };

  Object.assign(OM.gen, G);
})();
