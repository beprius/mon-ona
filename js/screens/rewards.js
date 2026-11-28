/* Botiga virtual (sense diners reals), personalització de la mascota, casa decorable i trofeus. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;

  const I = (id, type, name, price, icon) => ({ id, type, name, price, icon });
  const CATALOG = [
    I('color-green', 'color', 'Verd', 0), I('color-blue', 'color', 'Blau', 15), I('color-purple', 'color', 'Lila', 15), I('color-pink', 'color', 'Rosa', 15),
    I('color-orange', 'color', 'Taronja', 20), I('color-yellow', 'color', 'Groc', 20), I('color-red', 'color', 'Vermell', 20), I('color-teal', 'color', 'Turquesa', 25), I('color-rainbow', 'color', 'Arc de Sant Martí', 80),
    I('hat-party', 'hat', 'Barret de festa', 20), I('hat-cap', 'hat', 'Gorra', 25), I('hat-bow', 'hat', 'Llaç', 20), I('hat-flower', 'hat', 'Corona de flors', 35),
    I('hat-crown', 'hat', 'Corona', 50), I('hat-wizard', 'hat', 'Barret de mag', 45), I('hat-top', 'hat', 'Barret de copa', 40), I('hat-headphones', 'hat', 'Auriculars', 40), I('hat-astro', 'hat', 'Casc d\'astronauta', 70),
    I('acc-scarf', 'acc', 'Bufanda', 20), I('acc-glasses', 'acc', 'Ulleres', 25), I('acc-bowtie', 'acc', 'Corbatí', 20), I('acc-necklace', 'acc', 'Collaret', 30),
    I('acc-wand', 'acc', 'Vareta màgica', 40), I('acc-cape', 'acc', 'Capa de superheroïna', 50), I('acc-medal', 'acc', 'Medalla d\'or', 60),
    I('wall-sky', 'wall', 'Cel blau', 0), I('wall-pink', 'wall', 'Rosa', 15), I('wall-mint', 'wall', 'Menta', 15), I('wall-lemon', 'wall', 'Llimona', 15), I('wall-stars', 'wall', 'Estrelles', 40), I('wall-stripes', 'wall', 'Ratlles', 30), I('wall-night', 'wall', 'Nit', 35),
    I('floor-wood', 'floor', 'Fusta', 0), I('floor-grass', 'floor', 'Gespa', 20), I('floor-tiles', 'floor', 'Rajoles', 20), I('floor-carpet', 'floor', 'Catifa', 25),
  ];
  const FURN = [['🛋️', 'Sofà', 30], ['🛏️', 'Llit', 30], ['🪑', 'Cadira', 15], ['🪴', 'Planta', 15], ['🧸', 'Ós de peluix', 20], ['🖼️', 'Quadre', 20], ['📚', 'Llibres', 15],
    ['💡', 'Làmpada', 15], ['🎹', 'Piano', 45], ['🐠', 'Peixet', 30], ['🌈', 'Arc de Sant Martí', 35], ['⏰', 'Rellotge', 15], ['🚀', 'Coet de joguina', 40], ['🦄', 'Unicorn', 50],
    ['🎈', 'Globus', 10], ['🪁', 'Estel', 20], ['🎨', 'Cavallet de pintar', 25], ['⚽', 'Pilota', 10], ['🧁', 'Pastisset', 10], ['🌻', 'Gira-sol', 15], ['🐱', 'Gatet', 60], ['🐶', 'Gosset', 60],
    ['⛺', 'Tenda', 40], ['🪀', 'Io-io', 10], ['🏰', 'Castell de joguina', 55], ['🎄', 'Arbre de Nadal', 30], ['🛝', 'Tobogan', 60], ['🧩', 'Trencaclosques', 15], ['🎁', 'Regal', 20], ['🌙', 'Llum de lluna', 25]];
  FURN.forEach(([e, n, p], i) => CATALOG.push({ id: 'furn-' + i, type: 'furn', name: n, price: p, icon: e }));
  // Noms en anglès (quan en Marrac parla en anglès).
  const EN_NAMES = { 'color-green': 'Green', 'color-blue': 'Blue', 'color-purple': 'Purple', 'color-pink': 'Pink', 'color-orange': 'Orange', 'color-yellow': 'Yellow', 'color-red': 'Red', 'color-teal': 'Teal', 'color-rainbow': 'Rainbow',
    'hat-party': 'Party hat', 'hat-cap': 'Cap', 'hat-bow': 'Bow', 'hat-flower': 'Flower crown', 'hat-crown': 'Crown', 'hat-wizard': 'Wizard hat', 'hat-top': 'Top hat', 'hat-headphones': 'Headphones', 'hat-astro': 'Astronaut helmet',
    'acc-scarf': 'Scarf', 'acc-glasses': 'Glasses', 'acc-bowtie': 'Bow tie', 'acc-necklace': 'Necklace', 'acc-wand': 'Magic wand', 'acc-cape': 'Superhero cape', 'acc-medal': 'Gold medal',
    'wall-sky': 'Blue sky', 'wall-pink': 'Pink', 'wall-mint': 'Mint', 'wall-lemon': 'Lemon', 'wall-stars': 'Stars', 'wall-stripes': 'Stripes', 'wall-night': 'Night',
    'floor-wood': 'Wood', 'floor-grass': 'Grass', 'floor-tiles': 'Tiles', 'floor-carpet': 'Carpet' };
  const FURN_EN = ['Couch', 'Bed', 'Chair', 'Plant', 'Teddy bear', 'Picture', 'Books', 'Lamp', 'Piano', 'Fish', 'Rainbow', 'Clock', 'Toy rocket', 'Unicorn', 'Balloons', 'Kite', 'Easel', 'Ball', 'Cupcake', 'Sunflower', 'Kitten', 'Puppy', 'Tent', 'Yo-yo', 'Toy castle', 'Christmas tree', 'Slide', 'Puzzle', 'Gift', 'Moon light'];
  CATALOG.forEach((it) => { it.en = it.type === 'furn' ? FURN_EN[+it.id.split('-')[1]] : EN_NAMES[it.id]; });
  const nameOf = (it) => OM.Lt(it.name, it.en);

  const WALLS = { 'wall-sky': 'linear-gradient(#bfe6ff,#e8f6ff)', 'wall-pink': 'linear-gradient(#ffd6e8,#fff0f7)', 'wall-mint': 'linear-gradient(#c9f5e1,#eefcf5)', 'wall-lemon': 'linear-gradient(#fff3b0,#fffbe3)',
    'wall-stars': 'radial-gradient(circle at 20% 30%,#fff 2px,transparent 3px),radial-gradient(circle at 70% 20%,#fff 2px,transparent 3px),radial-gradient(circle at 50% 60%,#fff6 2px,transparent 3px),linear-gradient(#6b5bdb,#9b8cff)',
    'wall-stripes': 'repeating-linear-gradient(90deg,#ffe0ef 0 30px,#fff 30px 60px)', 'wall-night': 'linear-gradient(#20235a,#3b3f8f)' };
  const FLOORS = { 'floor-wood': 'repeating-linear-gradient(90deg,#c98b52 0 60px,#b97a44 60px 62px)', 'floor-grass': 'linear-gradient(#7ad27f,#53b15c)', 'floor-tiles': 'repeating-conic-gradient(#f2f2f2 0 25%,#d9e3ee 0 50%) 0 0/50px 50px', 'floor-carpet': 'radial-gradient(#7fb6ff 30%,#5d95f0)' };

  const item = (id) => CATALOG.find((x) => x.id === id);
  const owned = (id) => OM.store.state.inventory.owned.includes(id);

  function preview(it) {
    if (it.type === 'color') return '<span class="pv-pet">' + OM.mascot.svg({ pet: { color: it.id } }) + '</span>';
    if (it.type === 'hat') return '<span class="pv-pet">' + OM.mascot.svg({ pet: { color: OM.store.state.inventory.pet.color, hat: it.id } }) + '</span>';
    if (it.type === 'acc') return '<span class="pv-pet">' + OM.mascot.svg({ pet: { color: OM.store.state.inventory.pet.color, acc: it.id } }) + '</span>';
    if (it.type === 'wall') return '<span class="pv-sw" style="background:' + WALLS[it.id] + '"></span>';
    if (it.type === 'floor') return '<span class="pv-sw" style="background:' + FLOORS[it.id] + '"></span>';
    return '<span class="emo">' + it.icon + '</span>';
  }

  async function buy(it) {
    const s = OM.store.state;
    if (owned(it.id) && it.type !== 'furn') return true;
    if (s.wallet.coins < it.price) {
      OM.sound.play('oops');
      OM.ui.say([OM.L('Et falten ' + (it.price - s.wallet.coins) + ' monedes. Juga una mica més i tornaràs!', 'You need ' + (it.price - s.wallet.coins) + ' more coins. Play a little more and come back!')]);
      return false;
    }
    OM.ui.say([OM.L('T\'agradaria comprar ' + it.name + ' per ' + it.price + ' monedes?', 'Do you want to buy the ' + it.en.toLowerCase() + ' for ' + it.price + ' coins?')]);
    const ok = await OM.ui.modal({ title: OM.Lt('Comprar?', 'Buy it?'), html: '<div class="buy-pv">' + preview(it) + '</div><p class="buy-t">' + U.esc(nameOf(it)) + '<br><b>🪙 ' + it.price + '</b></p>', buttons: [{ label: '❌ No', value: false }, { label: OM.Lt('✔ Sí!', '✔ Yes!'), value: true, cls: 'primary' }], cancelValue: false });
    if (!ok) return false;
    OM.store.change((st) => {
      st.wallet.coins -= it.price;
      if (it.type === 'furn') { st.inventory.house.items.push({ id: it.id, x: 45 + Math.random() * 10, y: 55 + Math.random() * 10, placed: false }); if (!st.inventory.owned.includes(it.id)) st.inventory.owned.push(it.id); }
      else st.inventory.owned.push(it.id);
      if (!st.medals.shop) st.medals.shop = Date.now();
    }, { now: true, reason: 'compra' });
    OM.sound.play('coin'); OM.fx.confetti(60, { emoji: it.icon || '✨' });
    OM.ui.say([OM.L('Ja és teu! Molt bé, ' + OM.store.name + '!', 'It\'s yours! Great job, ' + OM.store.name + '!')]);
    return true;
  }

  /* ---------- Botiga ---------- */
  OM.screens.shop = {
    render(root, p) {
      let tab = (p && p.tab) || 'pet';
      OM.ui.setTitle('🛍️ La botiga');
      function draw() {
        const s = OM.store.state;
        const types = tab === 'pet' ? ['color', 'hat', 'acc'] : ['furn', 'wall', 'floor'];
        const list = CATALOG.filter((x) => types.includes(x.type) && x.price > 0);
        root.innerHTML = '<div class="shop"><div class="shop-head"><div class="tabs"><button class="tab nav-item ' + (tab === 'pet' ? 'on' : '') + '" data-t="pet">🐲 ' + U.esc(OM.perPet().replace(/^p/, 'P')) + '</button><button class="tab nav-item ' + (tab === 'house' ? 'on' : '') + '" data-t="house">🏡 Per a la casa</button></div>' +
          '<span class="wallet">🪙 ' + s.wallet.coins + '</span></div>' +
          '<div class="shopgrid">' + list.map((it) => {
            const own = owned(it.id) && it.type !== 'furn';
            const afford = s.wallet.coins >= it.price;
            return '<button class="shopitem nav-item ' + (own ? 'owned' : afford ? '' : 'pricey') + '" data-id="' + it.id + '">' + preview(it) + '<span class="si-n">' + U.esc(nameOf(it)) + '</span><span class="si-p">' + (own ? '✔ És teu' : '🪙 ' + it.price) + '</span></button>';
          }).join('') + '</div><p class="shop-note">Les monedes s\'aconsegueixen jugant. Aquí no es fan servir diners de veritat.</p></div>';
        U.$$('.tab', root).forEach((b) => { b.onclick = () => { tab = b.dataset.t; OM.sound.play('click'); draw(); }; });
        U.$$('.shopitem', root).forEach((b) => {
          const it = item(b.dataset.id);
          b.onmouseenter = () => { if (!OM.speech.speaking) OM.speech.say([OM.L(it.name + (owned(it.id) && it.type !== 'furn' ? '' : ', ' + it.price + ' monedes'), it.en + (owned(it.id) && it.type !== 'furn' ? '' : ', ' + it.price + ' coins'))]); };
          b.onclick = async () => {
            if (owned(it.id) && it.type !== 'furn') { OM.ui.go(['color', 'hat', 'acc'].includes(it.type) ? 'pet' : 'house'); return; }
            if (await buy(it)) draw();
          };
        });
      }
      draw();
      OM.ui.say([OM.L(OM.G('Benvinguda', 'Benvingut') + ' a la botiga! Amb les monedes que guanyes pots comprar coses ' + OM.perPet() + ' i per a la teva casa.', 'Welcome to the store! With the coins you win, you can buy things for ' + OM.petName() + ' and for your house.')]);
      return {};
    },
  };

  /* ---------- Personalitzar en Marrac ---------- */
  OM.screens.pet = {
    render(root) {
      OM.ui.setTitle('🐲 ' + OM.PetArt());
      function draw() {
        const pet = OM.store.state.inventory.pet;
        const group = (type, title) => {
          const its = CATALOG.filter((x) => x.type === type && owned(x.id));
          return '<h3>' + title + '</h3><div class="petrow">' + (type !== 'color' ? '<button class="petopt nav-item ' + (!pet[type] ? 'on' : '') + '" data-type="' + type + '" data-id="">🚫<small>Res</small></button>' : '') +
            its.map((it) => '<button class="petopt nav-item ' + (pet[type] === it.id ? 'on' : '') + '" data-type="' + type + '" data-id="' + it.id + '">' + preview(it) + '<small>' + U.esc(nameOf(it)) + '</small></button>').join('') +
            '<button class="petopt more nav-item" data-shop="1">🛍️<small>Botiga</small></button></div>';
        };
        root.innerHTML = '<div class="petscr"><div class="pet-stage">' + OM.mascot.svg({ mood: 'happy' }) + '<div class="pet-name">' + U.esc(pet.name) + '</div></div>' +
          '<div class="pet-opts">' + group('color', '🎨 Color') + group('hat', '🎩 Barrets') + group('acc', '✨ Complements') + '</div></div>';
        U.$$('.petopt', root).forEach((b) => {
          b.onclick = () => {
            if (b.dataset.shop) { OM.ui.go('shop', { tab: 'pet' }); return; }
            const type = b.dataset.type === 'color' ? 'color' : b.dataset.type;
            OM.store.change((st) => { st.inventory.pet[type] = b.dataset.id; }, { now: true });
            OM.sound.play('pop'); OM.mascot.mood('cheer', 900);
            draw();
          };
        });
      }
      draw();
      OM.ui.say([OM.L('Aquí pots vestir ' + OM.petArt() + ' amb les coses que has comprat.', 'Here you can dress up ' + OM.petName() + ' with the things you bought.')]);
      return {};
    },
  };

  /* ---------- Casa decorable (clicar objecte i després clicar on posar-lo) ---------- */
  OM.screens.house = {
    render(root) {
      OM.ui.setTitle('🏡 La meva casa');
      let selected = null;
      function draw() {
        const h = OM.store.state.inventory.house;
        const walls = CATALOG.filter((x) => x.type === 'wall' && owned(x.id)), floors = CATALOG.filter((x) => x.type === 'floor' && owned(x.id));
        root.innerHTML = '<div class="house"><div class="room" style="--wall:' + WALLS[h.wall] + ';--floor:' + FLOORS[h.floor] + '"><div class="r-wall"><span class="r-win">🪟</span></div><div class="r-floor"></div>' +
          h.items.map((it, i) => '<button class="furn ' + (selected === i ? 'sel' : '') + (it.placed ? '' : ' unplaced') + '" data-i="' + i + '" style="left:' + it.x + '%;top:' + it.y + '%">' + (item(it.id) || {}).icon + '</button>').join('') +
          '<div class="r-mascot">' + OM.mascot.svg() + '</div></div>' +
          '<div class="house-side"><p class="house-help">' + (h.items.length ? (selected != null ? '👉 Ara toca el lloc on el posaràs.' : '👆 Toca un objecte i després toca el lloc on el posaràs.') : 'Encara no tens mobles. Compra\'n a la botiga!') + '</p>' +
          (selected != null ? '<button class="btn nav-item" id="store-it">📦 Guardar a la capsa</button>' : '') +
          '<h3>Paret</h3><div class="swrow">' + walls.map((w) => '<button class="sw nav-item ' + (h.wall === w.id ? 'on' : '') + '" data-wall="' + w.id + '" style="background:' + WALLS[w.id] + '" aria-label="' + U.esc(w.name) + '"></button>').join('') + '</div>' +
          '<h3>Terra</h3><div class="swrow">' + floors.map((w) => '<button class="sw nav-item ' + (h.floor === w.id ? 'on' : '') + '" data-floor="' + w.id + '" style="background:' + FLOORS[w.id] + '" aria-label="' + U.esc(w.name) + '"></button>').join('') + '</div>' +
          '<button class="btn primary big nav-item" id="to-shop">🛍️ Botiga</button></div></div>';
        const room = U.$('.room', root);
        U.$$('.furn', root).forEach((b) => {
          b.onclick = (e) => { e.stopPropagation(); if (b._suppressClick) return; selected = selected === +b.dataset.i ? null : +b.dataset.i; OM.sound.play('click'); draw(); };
          // També es pot arrossegar.
          let start = null;
          b.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY }; b.setPointerCapture(e.pointerId); });
          b.addEventListener('pointermove', (e) => {
            if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10) return;
            const r = room.getBoundingClientRect();
            b.style.left = U.clamp(((e.clientX - r.left) / r.width) * 100, 3, 92) + '%'; b.style.top = U.clamp(((e.clientY - r.top) / r.height) * 100, 5, 88) + '%';
            b._moved = true;
          });
          b.addEventListener('pointerup', () => {
            if (b._moved) { const i = +b.dataset.i; OM.store.change((st) => { const it = st.inventory.house.items[i]; it.x = parseFloat(b.style.left); it.y = parseFloat(b.style.top); it.placed = true; }); b._suppressClick = true; setTimeout(() => { b._suppressClick = false; }, 50); OM.sound.play('pop'); }
            start = null; b._moved = false;
          });
        });
        room.onclick = (e) => {
          if (selected == null) return;
          const r = room.getBoundingClientRect();
          const x = U.clamp(((e.clientX - r.left) / r.width) * 100 - 3, 2, 92), y = U.clamp(((e.clientY - r.top) / r.height) * 100 - 5, 4, 88);
          OM.store.change((st) => { const it = st.inventory.house.items[selected]; it.x = x; it.y = y; it.placed = true; }, { now: true });
          selected = null; OM.sound.play('pop'); draw();
        };
        U.$$('[data-wall]', root).forEach((b) => { b.onclick = () => { OM.store.change((st) => { st.inventory.house.wall = b.dataset.wall; }, { now: true }); draw(); }; });
        U.$$('[data-floor]', root).forEach((b) => { b.onclick = () => { OM.store.change((st) => { st.inventory.house.floor = b.dataset.floor; }, { now: true }); draw(); }; });
        U.$('#to-shop', root).onclick = () => OM.ui.go('shop', { tab: 'house' });
        const si = U.$('#store-it', root);
        if (si) si.onclick = () => { OM.store.change((st) => { const it = st.inventory.house.items[selected]; it.placed = false; it.x = 4 + (selected % 8) * 5; it.y = 90; }, { now: true }); selected = null; draw(); };
      }
      draw();
      OM.ui.say([OM.L('Aquesta és la teva casa. La pots decorar al teu gust!', 'This is your house. You can decorate it any way you like!')]);
      return {};
    },
  };

  /* ---------- Trofeus, medalles i àlbum d'adhesius ---------- */
  OM.screens.trophies = {
    render(root) {
      OM.ui.setTitle('🏆 Trofeus');
      const s = OM.store.state;
      const lvl = OM.rewards.levelOf(s.wallet.xp);
      const all = ['read', 'math', 'en'].flatMap((a) => OM.curriculum.worlds[a].units);
      root.innerHTML = '<div class="trophies"><div class="tr-top"><div class="tr-lvl"><span>Nivell</span><b>' + lvl + '</b></div>' +
        '<div class="tr-sum"><span>⭐ ' + s.wallet.stars + ' estrelles</span><span>🪙 ' + s.wallet.coins + ' monedes</span><span>✨ ' + s.wallet.xp + ' XP</span><span>🏅 ' + Object.keys(s.medals).length + '/' + OM.rewards.MEDALS.length + ' medalles</span></div></div>' +
        '<h2>🏅 Medalles</h2><div class="medals">' + OM.rewards.MEDALS.map((m) => '<button class="medal nav-item ' + (s.medals[m.id] ? 'got' : 'no') + '" data-id="' + m.id + '"><span>' + (s.medals[m.id] ? m.icon : '❔') + '</span><b>' + U.esc(OM.rewards.medalName(m)) + '</b></button>').join('') + '</div>' +
        '<h2>📒 Àlbum d\'adhesius <small>' + Object.keys(s.stickers).length + '/' + all.length + '</small></h2><div class="album">' + all.map((u) => '<span class="stk ' + (s.stickers[u.id] ? 'got' : '') + '" title="' + U.esc(u.title) + '">' + (s.stickers[u.id] ? u.icon : '') + '</span>').join('') + '</div></div>';
      U.$$('.medal', root).forEach((b) => { b.onclick = () => { const m = OM.rewards.MEDALS.find((x) => x.id === b.dataset.id); OM.speech.say([OM.L(OM.rewards.medalName(m) + '. ' + m.desc, OM.rewards.medalNameEn(m) + '. ' + (m.enDesc || m.desc))]); }; });
      OM.ui.say([OM.L('Aquests són els teus trofeus, ' + OM.store.name + '. ' + OM.G('Ets una gran exploradora!', 'Ets un gran explorador!'), 'These are your trophies, ' + OM.store.name + '. You are a great explorer!')]);
      return {};
    },
  };

  OM.shop = { CATALOG, WALLS, FLOORS, item };
})();
