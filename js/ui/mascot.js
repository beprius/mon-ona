/* En Marrac, el dragonet: mascota original personalitzable (color, barret i complement). */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;

  const COLORS = {
    'color-green': ['#3ccf91', '#22a86f'], 'color-blue': ['#4aa3ff', '#2a7de0'], 'color-purple': ['#9b6bff', '#7446e0'],
    'color-pink': ['#ff86bd', '#e45c9a'], 'color-orange': ['#ffa24a', '#e57b1c'], 'color-yellow': ['#ffd447', '#e0ad12'],
    'color-red': ['#ff6464', '#d93c3c'], 'color-teal': ['#2fd1c6', '#159d94'], 'color-rainbow': ['url(#rb)', '#7446e0'],
  };

  const HATS = {
    'hat-crown': '<g transform="translate(100 38)"><polygon points="-30,10 -30,-18 -15,-4 0,-26 15,-4 30,-18 30,10" fill="#ffd23f" stroke="#c99a17" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-2" r="5" fill="#ff5d8f"/><circle cx="-18" cy="2" r="3.5" fill="#4aa3ff"/><circle cx="18" cy="2" r="3.5" fill="#3ccf91"/></g>',
    'hat-party': '<g transform="translate(100 34)"><polygon points="0,-44 -24,10 24,10" fill="#ff7fb6" stroke="#d94f8c" stroke-width="3" stroke-linejoin="round"/><path d="M-16,-8 L14,-14 M-20,2 L20,-4" stroke="#ffe066" stroke-width="5"/><circle cx="0" cy="-46" r="7" fill="#ffd23f"/></g>',
    'hat-cap': '<g transform="translate(100 40)"><path d="M-34,6 C-34,-30 34,-30 34,6 Z" fill="#ff5d5d" stroke="#c93c3c" stroke-width="3"/><path d="M24,4 L62,10 L60,16 L22,12 Z" fill="#c93c3c"/><circle cx="0" cy="-22" r="4" fill="#fff"/></g>',
    'hat-flower': '<g transform="translate(100 34)">' + [-30, -15, 0, 15, 30].map((x, i) => '<g transform="translate(' + x + ' ' + (Math.abs(x) / 4) + ')">' + [0, 72, 144, 216, 288].map((a) => '<ellipse cx="0" cy="-7" rx="5" ry="7" fill="' + ['#ff86bd', '#ffd447', '#9b6bff', '#4aa3ff', '#ff9f43'][i] + '" transform="rotate(' + a + ')"/>').join('') + '<circle r="4" fill="#fff6c2"/></g>').join('') + '</g>',
    'hat-wizard': '<g transform="translate(100 36)"><path d="M-36,10 Q0,0 36,10 L4,-54 Z" fill="#5b4bdb" stroke="#3b2fa8" stroke-width="3" stroke-linejoin="round"/><text x="-6" y="-8" font-size="16" fill="#ffe066">★</text><text x="-14" y="6" font-size="10" fill="#ffe066">✦</text><ellipse cx="0" cy="10" rx="40" ry="7" fill="#3b2fa8"/></g>',
    'hat-bow': '<g transform="translate(130 36)"><path d="M0,0 L-20,-14 L-20,14 Z M0,0 L20,-14 L20,14 Z" fill="#ff5d8f" stroke="#c93c6c" stroke-width="3" stroke-linejoin="round"/><circle r="6" fill="#ff86ad"/></g>',
    'hat-top': '<g transform="translate(100 34)"><rect x="-22" y="-40" width="44" height="44" rx="4" fill="#2b2b3a"/><rect x="-22" y="-12" width="44" height="8" fill="#ff5d5d"/><ellipse cx="0" cy="4" rx="38" ry="7" fill="#2b2b3a"/></g>',
    'hat-headphones': '<g transform="translate(100 70)"><path d="M-58,0 C-58,-62 58,-62 58,0" fill="none" stroke="#33334a" stroke-width="9"/><rect x="-68" y="-8" width="20" height="30" rx="8" fill="#4aa3ff"/><rect x="48" y="-8" width="20" height="30" rx="8" fill="#4aa3ff"/></g>',
    'hat-astro': '<g transform="translate(100 92)"><circle r="78" fill="rgba(200,230,255,.35)" stroke="#dfe8f5" stroke-width="7"/><path d="M-50,-40 Q-40,-60 -18,-66" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/></g>',
  };
  const ACCS = {
    'acc-scarf': '<g><path d="M62,128 Q100,146 138,128 L136,142 Q100,160 64,142 Z" fill="#ff5d5d"/><path d="M118,138 L126,176 L110,176 L106,142 Z" fill="#e04848"/><path d="M70,134 L130,134" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/></g>',
    'acc-glasses': '<g fill="rgba(255,255,255,.25)" stroke="#2b2b3a" stroke-width="5"><circle cx="78" cy="88" r="17"/><circle cx="122" cy="88" r="17"/><path d="M95,88 L105,88" fill="none"/></g>',
    'acc-bowtie': '<g transform="translate(100 134)"><path d="M0,0 L-18,-11 L-18,11 Z M0,0 L18,-11 L18,11 Z" fill="#4aa3ff" stroke="#2a7de0" stroke-width="3" stroke-linejoin="round"/><circle r="5" fill="#2a7de0"/></g>',
    'acc-necklace': '<g>' + [0, 1, 2, 3, 4, 5, 6].map((i) => '<circle cx="' + (70 + i * 10) + '" cy="' + (132 + Math.sin(i / 6 * Math.PI) * 10) + '" r="5" fill="' + ['#ff86bd', '#ffd447', '#9b6bff', '#4aa3ff', '#3ccf91', '#ff9f43', '#ff5d5d'][i] + '"/>').join('') + '</g>',
    'acc-wand': '<g transform="translate(160 150) rotate(-25)"><rect x="-3" y="-4" width="6" height="44" rx="3" fill="#8b5a2b"/><text x="-15" y="-2" font-size="30" fill="#ffd23f">★</text></g>',
    'acc-cape': '<path d="M58,118 Q30,170 46,198 L154,198 Q170,170 142,118 Z" fill="#9b6bff" opacity=".85"/>',
    'acc-medal': '<g transform="translate(100 150)"><path d="M-8,-22 L0,-4 L8,-22" stroke="#4aa3ff" stroke-width="6" fill="none"/><circle r="12" fill="#ffd23f" stroke="#c99a17" stroke-width="3"/><text x="-5" y="5" font-size="13" fill="#c99a17">1</text></g>',
  };

  /** Retorna l'SVG de la mascota. mood: happy | talk | think | cheer | sad-soft */
  function svg(opts) {
    opts = opts || {};
    const pet = opts.pet || (OM.store.state ? OM.store.state.inventory.pet : { color: 'color-green' });
    const [c1, c2] = COLORS[pet.color] || COLORS['color-green'];
    const mood = opts.mood || 'happy';
    const mouth = mood === 'think' ? '<path d="M90,112 Q100,108 110,112" stroke="#3a2340" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : mood === 'soft' ? '<path d="M88,114 Q100,108 112,114" stroke="#3a2340" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : '<path class="m-mouth" d="M84,106 Q100,124 116,106 Z" fill="#7a2840"/><path d="M92,114 Q100,120 108,114" fill="#ff8fab"/>';
    const accBack = pet.acc === 'acc-cape' ? ACCS['acc-cape'] : '';
    const accFront = pet.acc && pet.acc !== 'acc-cape' ? (ACCS[pet.acc] || '') : '';
    return '<svg class="mascot-svg mood-' + mood + '" viewBox="0 -24 200 234" aria-hidden="true">' +
      '<defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".35" stop-color="#ffd447"/><stop offset=".65" stop-color="#3ccf91"/><stop offset="1" stop-color="#4aa3ff"/></linearGradient>' +
      '<radialGradient id="shine" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="100" cy="202" rx="52" ry="7" fill="rgba(0,0,0,.15)"/>' + accBack +
      '<g class="m-tail"><path d="M140,170 Q182,168 186,138 Q192,150 184,162 Q176,184 140,182 Z" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/><polygon points="184,136 196,128 190,146" fill="#ffd447"/></g>' +
      '<g class="m-wing l"><path d="M56,120 Q14,96 22,64 Q38,86 60,92 Z" fill="#ffd9f0" stroke="' + c2 + '" stroke-width="3" stroke-linejoin="round"/></g>' +
      '<g class="m-wing r"><path d="M144,120 Q186,96 178,64 Q162,86 140,92 Z" fill="#ffd9f0" stroke="' + c2 + '" stroke-width="3" stroke-linejoin="round"/></g>' +
      '<g class="m-body">' +
      '<ellipse cx="100" cy="150" rx="50" ry="46" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="160" rx="30" ry="30" fill="#fff4c9"/>' +
      '<path d="M84,150 Q100,154 116,150 M84,162 Q100,166 116,162 M86,174 Q100,178 114,174" stroke="#f0d98a" stroke-width="3" fill="none"/>' +
      '<ellipse cx="72" cy="192" rx="14" ry="9" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/><ellipse cx="128" cy="192" rx="14" ry="9" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/>' +
      '<g class="m-head">' +
      '<polygon points="66,40 58,12 82,32" fill="#ffd447" stroke="#e0ad12" stroke-width="3" stroke-linejoin="round"/><polygon points="134,40 142,12 118,32" fill="#ffd447" stroke="#e0ad12" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="86" rx="58" ry="50" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="86" rx="58" ry="50" fill="url(#shine)"/>' +
      '<g class="m-eyes"><ellipse cx="78" cy="84" rx="11" ry="13" fill="#2b1d33"/><ellipse cx="122" cy="84" rx="11" ry="13" fill="#2b1d33"/>' +
      '<circle cx="82" cy="79" r="4.5" fill="#fff"/><circle cx="126" cy="79" r="4.5" fill="#fff"/><circle cx="75" cy="89" r="2" fill="#fff"/><circle cx="119" cy="89" r="2" fill="#fff"/></g>' +
      '<ellipse cx="62" cy="104" rx="9" ry="6" fill="#ff9ab8" opacity=".7"/><ellipse cx="138" cy="104" rx="9" ry="6" fill="#ff9ab8" opacity=".7"/>' +
      '<circle cx="94" cy="98" r="2" fill="' + c2 + '"/><circle cx="106" cy="98" r="2" fill="' + c2 + '"/>' +
      mouth + '</g>' + accFront + '</g>' +
      (pet.hat ? '<g class="m-hat">' + (HATS[pet.hat] || '') + '</g>' : '') +
      '</svg>';
  }

  const PRAISE_CA = ['Molt bé, {n}!', 'Ho has aconseguit!', '{gran}', 'Fantàstic, {n}!', 'Genial!', 'Bravo, {n}!', 'Que bé ho fas!', 'Increïble!', 'Perfecte!', 'Molt ben fet!'];
  const PRAISE_EN = ['Great job, {n}!', 'Awesome!', 'You did it!', 'Excellent!', 'Super!', 'Well done, {n}!', 'Fantastic!', 'Way to go!'];
  const ENCOURAGE = ['Gairebé! Torna-ho a provar.', 'Pensa-hi una mica més, {n}.', 'Ups! Prova una altra vegada.', 'No passa res, tornem-hi!', 'Quasi, quasi! Una altra vegada.', 'Tu pots, {n}!'];
  const ENCOURAGE_EN = ['Almost! Try again.', 'Think a little more, {n}.', 'Oops! Try one more time.', 'That\'s okay, let\'s try again!', 'So close! One more time.', 'You can do it, {n}!'];
  const fill = (s) => s.replace('{n}', OM.store.name).replace('{gran}', OM.G('Ets una gran exploradora!', 'Ets un gran explorador!'));

  const mascot = {
    COLORS, HATS, ACCS, svg,
    el: null, bubble: null, _hideT: null,
    mount(dock) {
      this.dock = dock;
      dock.innerHTML = '<div class="mascot" id="mascot" role="button" tabindex="0" aria-label="' + U.esc(OM.PetArt()) + ': torna a dir la instrucció">' + svg() + '</div><div class="bubble" id="bubble" aria-live="polite"></div>';
      this.el = dock.querySelector('.mascot');
      this.bubble = dock.querySelector('.bubble');
      this.el.addEventListener('click', () => { OM.ui.repeat(); this.mood('cheer', 900); });
      OM.bus.on('speech:start', (d) => this.show(d.text, d.lang, d.missing));
      OM.bus.on('speech:end', () => { this.el.classList.remove('talking'); this._hideT = setTimeout(() => this.bubble.classList.remove('on'), 3500); });
      OM.bus.on('state', () => this.refresh());
    },
    refresh() { if (this.el) { const m = (this.el.querySelector('svg').className.baseVal.match(/mood-(\w+)/) || [])[1]; this.el.innerHTML = svg({ mood: m || 'happy' }); } },
    show(text, lang, missing) {
      if (!this.bubble) return;
      clearTimeout(this._hideT);
      this.bubble.innerHTML = '<span class="' + (lang === 'en' ? 'en' : '') + '">' + U.esc(text) + '</span>' + (missing ? '<small class="novoice">🔇</small>' : '');
      this.bubble.classList.add('on');
      this.el.classList.add('talking');
    },
    mood(m, ms) {
      if (!this.el) return;
      this.el.innerHTML = svg({ mood: m });
      this.el.classList.remove('jump'); void this.el.offsetWidth;
      if (m === 'cheer') this.el.classList.add('jump');
      clearTimeout(this._moodT);
      if (ms) this._moodT = setTimeout(() => { this.el.innerHTML = svg({ mood: 'happy' }); this.el.classList.remove('jump'); }, ms);
    },
    praise(english) { english = english || OM.isEn(); const list = english ? PRAISE_EN : PRAISE_CA; return { text: fill(U.pick(list)), lang: english ? 'en' : 'ca' }; },
    encourage() { const e = OM.isEn(); return { text: fill(U.pick(e ? ENCOURAGE_EN : ENCOURAGE)), lang: e ? 'en' : 'ca' }; },
  };

  OM.mascot = mascot;
})();
