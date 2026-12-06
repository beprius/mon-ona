/* Il·lustracions generades: emoji grans, mostres de color, figures SVG, rellotge, monedes,
 * blocs de desenes i unitats. Tot és SVG/HTML propi (sense imatges externes). */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;

  const V = {
    emo(e, cls) { return '<span class="emo ' + (cls || '') + '" aria-hidden="true">' + e + '</span>'; },
    swatch(hex) { return '<span class="swatch" style="--c:' + hex + '"></span>'; },
    card(text, cls) { return '<span class="txtcard ' + (cls || '') + '">' + U.esc(text) + '</span>'; },

    /** n objectes agrupats de 5 en 5 (com un marc de deu) per facilitar el recompte. */
    group(e, n, cls) {
      let out = '<span class="objgroup ' + (n <= 6 ? 'few ' : '') + (cls || '') + '">';
      for (let i = 0; i < n; i++) {
        if (i && i % 5 === 0) out += '<span class="gsep"></span>';
        out += '<span class="obj" style="--i:' + i + '">' + e + '</span>';
      }
      return out + '</span>';
    },
    dots(n) {
      let s = '<span class="dots">';
      for (let i = 0; i < n; i++) s += '<i></i>';
      return s + '</span>';
    },

    shapePath(id) {
      switch (id) {
        case 'circle': return '<circle cx="50" cy="50" r="40"/>';
        case 'square': return '<rect x="12" y="12" width="76" height="76" rx="6"/>';
        case 'triangle': return '<polygon points="50,10 92,88 8,88"/>';
        case 'rectangle': return '<rect x="5" y="25" width="90" height="50" rx="6"/>';
        case 'star': return '<polygon points="50,6 61,38 95,38 67,58 78,91 50,71 22,91 33,58 5,38 39,38"/>';
        case 'heart': return '<path d="M50 88 C10 60 4 38 18 22 C30 9 46 14 50 28 C54 14 70 9 82 22 C96 38 90 60 50 88Z"/>';
        case 'oval': return '<ellipse cx="50" cy="50" rx="44" ry="30"/>';
        case 'rhombus': return '<polygon points="50,6 92,50 50,94 8,50"/>';
        case 'pentagon': return '<polygon points="50,6 94,38 77,90 23,90 6,38"/>';
        case 'hexagon': return '<polygon points="27,10 73,10 96,50 73,90 27,90 4,50"/>';
        default: return '';
      }
    },
    shape(id, hex, size) {
      return '<svg class="shape" viewBox="0 0 100 100" width="' + (size || 90) + '" height="' + (size || 90) + '" aria-hidden="true">' +
        '<g fill="' + hex + '" stroke="rgba(0,0,0,.25)" stroke-width="3" stroke-linejoin="round">' + V.shapePath(id) + '</g></svg>';
    },

    /** Rellotge analògic. */
    clock(h, m, size) {
      size = size || 220;
      let ticks = '';
      for (let i = 1; i <= 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180;
        ticks += '<text x="' + (100 + Math.cos(a) * 74).toFixed(1) + '" y="' + (100 + Math.sin(a) * 74 + 7).toFixed(1) + '" text-anchor="middle" class="ck-n" fill="#2b2350" font-size="20" font-weight="700" font-family="Fredoka, Andika, sans-serif">' + i + '</text>';
      }
      for (let i = 0; i < 60; i++) {
        const a = (i * 6) * Math.PI / 180, r1 = i % 5 ? 88 : 84;
        ticks += '<line x1="' + (100 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (100 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (100 + Math.cos(a) * 92).toFixed(1) + '" y2="' + (100 + Math.sin(a) * 92).toFixed(1) + '" class="ck-t" stroke="' + (i % 5 ? '#b9b3d9' : '#5b5287') + '" stroke-width="' + (i % 5 ? 1.5 : 3) + '" stroke-linecap="round"/>';
      }
      const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
      return '<svg class="clock" viewBox="0 0 200 200" width="' + size + '" height="' + size + '" aria-hidden="true">' +
        '<circle cx="100" cy="100" r="96" class="ck-bg" fill="#ffffff" stroke="#7b6cf6" stroke-width="6"/>' + ticks +
        '<line x1="100" y1="100" x2="100" y2="58" class="ck-h" stroke="#2b2350" stroke-width="8" stroke-linecap="round" transform="rotate(' + ha + ' 100 100)"/>' +
        '<line x1="100" y1="100" x2="100" y2="36" class="ck-m" stroke="#ff5d8f" stroke-width="5" stroke-linecap="round" transform="rotate(' + ma + ' 100 100)"/>' +
        '<circle cx="100" cy="100" r="6" class="ck-c" fill="#2b2350"/></svg>';
    },

    /** Moneda genèrica d'euro (no reprodueix el disseny oficial). */
    coin(c, size) {
      size = size || 72;
      const fills = { copper: ['#e08e45', '#b8612a'], gold: ['#f6cf4a', '#c99a17'], bi: ['#f6cf4a', '#c0c4cc'], bi2: ['#c0c4cc', '#f6cf4a'] }[c.kind];
      const r = c.v >= 100 ? 46 : c.v >= 10 ? 42 : 36;
      const inner = c.kind.startsWith('bi') ? '<circle cx="50" cy="50" r="' + (r - 12) + '" fill="' + fills[1] + '"/>' : '';
      return '<svg class="coin" viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true">' +
        '<circle cx="50" cy="52" r="' + r + '" fill="rgba(0,0,0,.18)"/>' +
        '<circle cx="50" cy="50" r="' + r + '" fill="' + (c.kind.startsWith('bi') ? fills[0] : fills[0]) + '" stroke="' + fills[1] + '" stroke-width="4"/>' + inner +
        '<text x="50" y="' + (c.v >= 100 ? 60 : 58) + '" text-anchor="middle" class="coin-t" font-size="' + (c.v >= 100 ? 30 : 24) + '">' + c.label + '</text></svg>';
    },

    /** Blocs de base 10: barres de deu i cubs d'unitat. */
    base10(t, u) {
      let s = '<span class="b10">';
      for (let i = 0; i < t; i++) { s += '<span class="b10-bar">'; for (let k = 0; k < 10; k++) s += '<i></i>'; s += '</span>'; }
      s += '<span class="b10-units">';
      for (let i = 0; i < u; i++) s += '<i></i>';
      return s + '</span></span>';
    },

    /** Il·lustració d'una paraula d'anglès segons el seu tipus. */
    enItem(wd, big) {
      if (wd.color) return V.swatch(wd.color);
      if (wd.num) return '<span class="numcard"><b>' + wd.num + '</b>' + (wd.num <= 10 ? V.dots(wd.num) : '') + '</span>';
      if (wd.text) return V.card(wd.text, 'daycard d' + wd.order);
      return V.emo(wd.e, big ? 'xl' : '');
    },
    enKey(wd) { return wd.color || (wd.num ? 'n' + wd.num : '') || wd.text || wd.e; },
  };

  /* Presentació del text de lectura: lletra de pal (majúscules) al principi i minúscules després. */
  OM.text = {
    mode() {
      const st = OM.store.state;
      const pref = st.settings.letterCase;
      if (pref === 'upper' || pref === 'lower') return pref;
      // Automàtic: lletra de pal fins que superi la parada «Majúscules i minúscules» (des de 2n, sempre minúscules).
      const C = OM.curriculum;
      if (C && C.GRADES && C.GRADES.indexOf(C.gradeOf('read')) >= C.GRADES.indexOf('p2')) return 'lower';
      const p = st.progress.read['r-case'];
      return p && p.stars > 0 ? 'lower' : 'upper';
    },
    /** Aplica la lletra de pal (majúscules) a tot el que veu l'infant, amb una classe al <body>. */
    apply() { try { document.body.classList.toggle('case-upper', OM.text.mode() === 'upper'); } catch (e) { /* res */ } },
    ca(s, forceMode) {
      const m = forceMode || OM.text.mode();
      return m === 'upper' ? String(s).toLocaleUpperCase('ca') : String(s);
    },
  };

  OM.viz = V;
})();
