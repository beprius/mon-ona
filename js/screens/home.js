/* Pantalles d'inici, menú principal, mapa d'aventures i descans. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;
  const C = () => OM.curriculum;

  const TERRITORIES = {
    en: ['🌳 El parc de Hello', '🏙️ La gran ciutat', '🚢 El port', '🌌 El cel de les estrelles'],
    math: ['🐄 La granja', '🌉 El riu', '🐉 La cova del drac', '🏔️ El cim', '🧊 El país del gel', '🎪 El circ dels números'],
    read: ['🌼 El prat de les vocals', '🌲 El bosc de les síl·labes', '🏰 El castell de les paraules', '🧙‍♀️ La torre dels contes', '🌊 El riu de les rimes'],
    logic: ['🌈 La vall dels colors', '🌲 El bosc dels misteris', '🤖 Les muntanyes dels robots', '🏴‍☠️ L\'illa dels pirates', '🏰 El castell de les estrelles'],
  };

  /* ---------- Pantalla d'inici (desbloqueja l'àudio amb el primer gest) ---------- */
  OM.screens.start = {
    noMascot: true,
    render(root) {
      const st = OM.store.state;
      const CL = OM.cloud;
      const cloudOn = CL.configured;
      const linked = CL.linkedChildId();
      const kids = CL.signedIn ? CL.children : [];
      // Estat de la pantalla
      let mode;
      if (!cloudOn) mode = st.profile.nameSet ? 'play' : 'name';
      else if (!CL.ready) mode = 'wait';
      else if (!CL.signedIn) mode = 'login';
      else if (kids.length > 1) mode = 'pick';
      else if (!kids.length && !linked) mode = 'name';
      else mode = 'play';

      let busy = false;
      const sig = () => [OM.cloud.ready, OM.cloud.signedIn, OM.cloud.children.map((c) => c.id + c.name + c.gender).join('|'), OM.cloud.linkedChildId()].join('#');
      const sig0 = sig();
      const offs = [
        OM.bus.on('cloud', () => { if (!busy && sig() !== sig0) OM.ui.go('start'); }),
        OM.bus.on('replaced', () => { if (!busy) OM.ui.go('start'); }),
      ];
      const destroy = () => offs.forEach((f) => f && f());

      const shownName = mode === 'play' ? (linked || !kids.length ? st.profile.name : kids[0].name) : '';
      let gender = st.profile.gender || 'f';
      const body = {
        wait: '<p class="start-hint">Un moment…</p>',
        login: '<form class="namebox loginbox" id="loginform" autocomplete="on">' +
          '<p class="nb-q">👋 Hola!</p><p class="lb-adult">Aquesta part la fa un adult: entreu el correu i la contrasenya de la família.<br>Només cal fer-ho la primera vegada en aquest ordinador.</p>' +
          '<input id="lg-email" class="nb-input" type="email" autocomplete="username" placeholder="Correu electrònic" required>' +
          '<input id="lg-pass" class="nb-input" type="password" autocomplete="current-password" placeholder="Contrasenya" required>' +
          '<button class="btn primary huge" id="lg-go" type="submit">Entrar</button><p class="lb-err" aria-live="polite"></p></form>',
        pick: '<div class="kidpick"><p class="nb-q">Qui juga avui?</p><div class="kp-list">' +
          kids.map((c) => '<button class="btn huge kp-kid nav-item' + (c.id === linked ? ' on' : '') + '" data-kid="' + c.id + '">' + (c.gender === 'm' ? '👦 ' : '👧 ') + U.esc(c.name) + '</button>').join('') +
          '</div></div><p class="start-hint">Tria el teu nom</p>',
        name: '<form class="namebox" id="nameform" autocomplete="off">' +
          '<label for="kid-name" class="nb-q">Com et dius?</label>' +
          '<input id="kid-name" class="nb-input" maxlength="30" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="El teu nom" value="">' +
          '<div class="nb-g" role="radiogroup" aria-label="Nen o nena"><button type="button" class="nb-opt nav-item" data-g="f">👧 Sóc una nena</button><button type="button" class="nb-opt nav-item" data-g="m">👦 Sóc un nen</button></div>' +
          '<button class="btn primary huge play" id="go" type="submit">▶ Juguem!</button></form>' +
          '<p class="start-hint">Un adult pot ajudar a escriure el nom. Es pot canviar després a Pares → Configuració.</p>',
        play: '<button class="btn primary huge play nav-item" id="go">▶ Juguem!</button><p class="start-hint">Prem el botó o la tecla Enter</p>',
      }[mode];
      root.innerHTML = '<div class="start">' +
        '<div class="start-sky"><span class="cloud c1">☁️</span><span class="cloud c2">☁️</span><span class="cloud c3">☁️</span></div>' +
        '<h1 class="logo">El món<br><span id="logo-name"></span></h1>' +
        (mode === 'login' ? '' : '<div class="start-mascot">' + OM.mascot.svg({ mood: 'happy' }) + '</div>') + body + '</div>';
      const logo = U.$('#logo-name', root);
      // A la pantalla del nom, el gènere triat encara no és al perfil (amb núvol no es desa fins a crear l'infant): el passem explícit.
      const boy = () => (mode === 'name' ? gender === 'm' : undefined);
      const drawLogo = (nm) => { logo.textContent = (nm || '').trim() ? OM.deName(nm.trim(), boy()) : (mode === 'name' ? OM.deName('…', boy()) : (mode === 'play' ? OM.deName(shownName) : (mode === 'login' ? '' : 'de…'))); };
      drawLogo(mode === 'play' ? shownName : '');

      const start = () => {
        OM.speech.unlock(); OM.sound.unlock(); OM.sound.play('unlock');
        if (OM.store.state.settings.music) OM.sound.music(true);
        OM.ui._greet = true;
        OM.ui.go('home');
      };
      const fail = (ex) => { OM.ui.toast(ex.message, 4500); busy = false; };

      if (mode === 'wait') return { destroy };

      if (mode === 'login') {
        const err = U.$('.lb-err', root), btn = U.$('#lg-go', root);
        U.$('#loginform', root).onsubmit = async (e) => {
          e.preventDefault();
          if (busy) return;
          busy = true; btn.disabled = true; btn.textContent = 'Entrant…'; err.textContent = '';
          try {
            await CL.signIn(U.$('#lg-email', root).value, U.$('#lg-pass', root).value);
            await OM.parents.afterLogin();
            busy = false; OM.ui.go('start');
          } catch (ex) { busy = false; btn.disabled = false; btn.textContent = 'Entrar'; err.textContent = ex.message; }
        };
        setTimeout(() => { const f = U.$('#lg-email', root); if (f && f.isConnected) f.focus(); }, 80);
        return { destroy };
      }

      if (mode === 'pick') {
        const btns = U.$$('.kp-kid', root);
        btns.forEach((x) => {
          x.onclick = async () => {
            if (busy) return;
            busy = true; OM.speech.unlock(); OM.sound.unlock(); OM.sound.play('click');
            btns.forEach((y) => { y.disabled = true; }); x.classList.add('on'); x.textContent += ' …';
            try { await CL.useChild(x.dataset.kid); OM.setDocTitle(); }
            catch (ex) { fail(ex); btns.forEach((y) => { y.disabled = false; }); return; }
            start();
          };
        });
        setTimeout(() => { const g = U.$('.kp-kid.on', root) || btns[0]; if (g && g.isConnected) g.focus(); }, 50);
        return { destroy, key(e) {
          const i = btns.indexOf(document.activeElement);
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { (btns[i + 1] || btns[0]).focus(); return true; }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { (btns[i - 1] || btns[btns.length - 1]).focus(); return true; }
          return false;
        } };
      }

      if (mode === 'play') {
        const go = U.$('#go', root);
        const play = async () => {
          if (busy) return;
          if (cloudOn && !CL.linkedChildId() && kids[0]) {
            busy = true; go.disabled = true;
            try { await CL.useChild(kids[0].id); OM.setDocTitle(); } catch (ex) { fail(ex); go.disabled = false; return; }
          }
          start();
        };
        go.onclick = play;
        setTimeout(() => { const g = U.$('#go', root); if (g) g.focus(); }, 50);
        return { destroy, key(e) { if (e.key === 'Enter' || e.key === ' ') { play(); return true; } return false; } };
      }

      // mode === 'name': primer infant (al núvol si està configurat, si no només en aquest dispositiu)
      const input = U.$('#kid-name', root), go = U.$('#go', root);
      const opts = U.$$('.nb-opt', root);
      const paint = () => { opts.forEach((o) => o.classList.toggle('on', o.dataset.g === gender)); go.disabled = busy || !input.value.trim(); };
      opts.forEach((o) => { o.onclick = () => { gender = o.dataset.g; OM.sound.play('click'); if (!cloudOn) OM.store.state.profile.gender = gender; drawLogo(input.value); paint(); input.focus(); }; });
      input.addEventListener('input', () => { drawLogo(input.value); paint(); });
      U.$('#nameform', root).onsubmit = async (e) => {
        e.preventDefault();
        const nm = input.value.replace(/[<>]/g, '').trim().slice(0, 30);
        if (!nm || busy) { input.focus(); return; }
        if (cloudOn) {
          busy = true; paint();
          try { const row = await CL.addChild(nm, gender); await CL.useChild(row.id, row); } catch (ex) { fail(ex); paint(); return; }
        } else {
          OM.store.change((s) => { s.profile.name = nm; s.profile.gender = gender; s.profile.nameSet = true; }, { now: true, reason: 'nom' });
        }
        OM.setDocTitle();
        start();
      };
      paint();
      setTimeout(() => { if (input.isConnected) input.focus(); }, 80);
      return { destroy };
    },
  };

  function worldStats(area) {
    const units = C().units(area);
    const done = units.filter((u) => C().unitProgress(u).plays).length;
    const stars = units.reduce((a, u) => a + (C().unitProgress(u).stars || 0), 0);
    return { done, total: units.length, stars, max: units.length * 3 };
  }

  /* ---------- Menú principal ---------- */
  OM.screens.home = {
    render(root) {
      const s = OM.store.state, n = OM.store.name;
      const vs = OM.speech.status();
      const rec = OM.adaptive.recommend(3)[0];
      const dailyDone = s.daily.date === U.dayKey() && s.daily.done;
      const worlds = OM.curriculum.AREAS.map((a) => {
        const w = C().worlds[a], st = worldStats(a);
        return '<button class="world-card nav-item ' + w.bg + '" data-area="' + a + '">' +
          '<span class="wc-scene">' + w.deco.slice(0, 5).map((d, i) => '<span class="wd d' + i + '">' + d + '</span>').join('') + '<span class="wc-icon">' + w.icon + '</span></span>' +
          '<span class="wc-title">' + U.esc(w.title) + '</span><span class="wc-sub">' + U.esc(w.sub) + '</span>' +
          '<span class="wc-bar"><i style="width:' + Math.round((st.done / st.total) * 100) + '%"></i></span>' +
          '<span class="wc-stars">⭐ ' + st.stars + ' · ' + st.done + '/' + st.total + '</span></button>';
      }).join('');
      root.innerHTML = '<div class="home">' +
        (!vs.ca || !vs.en ? '<button class="voice-warn nav-item" id="vwarn">⚠️ Per als pares: ' + (!vs.supported ? 'aquest navegador no té síntesi de veu' : 'falta la veu ' + (!vs.ca && !vs.en ? 'catalana i la d\'anglès americà' : !vs.ca ? 'catalana' : 'd\'anglès americà')) + '. Toqueu aquí.</button>' : '') +
        (s.meta.recovered ? '<button class="voice-warn nav-item" id="rwarn">ℹ️ Per als pares: s\'han recuperat dades després d\'un problema. Toqueu aquí.</button>' : '') +
        '<h1 class="hello">Hola, <span>' + U.esc(n) + '</span>! On anem avui?</h1>' +
        '<div class="worlds">' + worlds + '</div>' +
        (rec ? '<button class="rec nav-item" id="rec"><span class="rec-ic">' + rec.unit.icon + '</span><span class="rec-tx">' + U.esc(OM.PetArt()) + ' et proposa: <b>' + U.esc(rec.unit.title) + '</b> <small>' + U.esc(C().worlds[rec.area].title) + '</small></span><span class="rec-go">▶</span></button>' : '') +
        '<div class="dock">' +
        '<button class="dock-btn nav-item ' + (dailyDone ? 'done' : 'pulse') + '" data-go="daily"><span>🎁</span><b>Repte del dia</b></button>' +
        '<button class="dock-btn nav-item" data-go="library"><span>📚</span><b>Contes i cançons</b></button>' +
        '<button class="dock-btn nav-item" data-go="shop"><span>🛍️</span><b>Botiga</b></button>' +
        '<button class="dock-btn nav-item" data-go="house"><span>🏡</span><b>La meva casa</b></button>' +
        '<button class="dock-btn nav-item" data-go="pet"><span>🐲</span><b>' + U.esc(OM.PetArt()) + '</b></button>' +
        '<button class="dock-btn nav-item" data-go="trophies"><span>🏆</span><b>Trofeus</b></button>' +
        '</div></div>';
      U.$$('.world-card', root).forEach((b) => {
        const a = b.dataset.area;
        b.onclick = () => { OM.sound.play('whoosh'); OM.ui.go('world', { area: a }); };
        b.onmouseenter = () => { if (!OM.speech.speaking) OM.speech.say([OM.L(C().worlds[a].title, C().worlds[a].titleEn)]); };
      });
      U.$$('.dock-btn', root).forEach((b) => {
        b.onclick = () => {
          OM.sound.play('click');
          const g = b.dataset.go;
          if (g === 'daily') {
            if (dailyDone) { OM.ui.say([OM.L('Avui ja has fet el repte del dia. Demà n\'hi haurà un altre! Si t\'agrada, el pots tornar a fer.', 'You already did today\'s challenge. There will be a new one tomorrow! You can play it again if you want.')]); }
            const d = OM.dailyUnit();
            if (!d.sources.length) return;
            OM.ui.go('activity', { unit: d.unit, session: new OM.Session(d.unit, { kind: 'daily', sources: d.sources, length: 6 }) });
          } else OM.ui.go(g);
        };
      });
      if (rec) U.$('#rec', root).onclick = () => OM.ui.startUnit(rec.unit);
      if (U.$('#vwarn', root)) U.$('#vwarn', root).onclick = () => OM.parents.voiceHelp();
      if (U.$('#rwarn', root)) U.$('#rwarn', root).onclick = async () => { await OM.ui.modal({ parent: true, title: 'Recuperació de dades', html: '<p>' + U.esc(s.meta.recovered) + '</p><p>Podeu revisar les còpies al panell de pares → Còpies de seguretat.</p>' }); OM.store.change((st) => { st.meta.recovered = ''; }); OM.ui.go('home'); };
      const greet = OM.ui._greet;
      OM.ui._greet = false;
      const lines = greet
        ? (s.history.length === 0
          ? [OM.L('Hola, ' + n + '! Sóc ' + OM.petArt() + ', ' + OM.PG('la teva dragoneta', 'el teu dragonet') + '. Viatjarem junts per quatre mons màgics: el món de les lletres, el món dels números, el món de l\'anglès i el món de la lògica. Tria un món!', 'Hi, ' + n + '! I am ' + OM.petName() + ', your little dragon. We will travel together through four magic worlds: the world of letters, the world of numbers, the world of English and the world of logic. Choose where you want to go!')]
          : [OM.L('Hola de nou, ' + n + '! Quina alegria tornar-te a veure. On anem avui?', 'Hello again, ' + n + '! I am so happy to see you. Where are we going today?')])
        : [OM.L('On anem ara, ' + n + '?', 'Where do you want to go, ' + n + '?')];
      OM.ui.say(lines);
      setTimeout(() => { const f = U.$('.world-card', root); if (f) f.focus({ preventScroll: true }); }, 60);
      return {};
    },
  };

  /* ---------- Mapa d'aventures de cada món ---------- */
  OM.screens.world = {
    area: (p) => p.area,
    render(root, p) {
      const area = p.area, w = C().worlds[area];
      const units = C().units(area);
      const next = C().nextUnit(area);
      OM.ui.setTitle(w.icon + ' ' + U.esc(w.title));
      const lv = OM.adaptive.areaLevel(area);
      const st = worldStats(area);
      const STEP = 112, TOP = 340;
      const pos = units.map((u, i) => ({ x: 50 + 30 * Math.sin(i * 0.78), y: TOP + i * STEP }));
      const H = TOP + units.length * STEP + 80;
      let terr = 0;
      const pathD = pos.map((q, i) => (i ? 'S' + (q.x - 8 * Math.cos(i * 0.78)) + ' ' + (q.y - STEP / 2) + ' ' : 'M') + q.x + ' ' + q.y).join(' ');
      let html = '<div class="map ' + w.bg + '" style="height:' + H + 'px">' +
        '<div class="map-head"><h1>' + w.icon + ' ' + U.esc(w.title) + '</h1><span class="map-sub">' + U.esc(w.sub) + '</span>' +
        '<span class="map-stats">⭐ ' + st.stars + '/' + st.max + ' · Nivell ' + lv.toFixed(1).replace('.', ',') + '</span></div>' +
        '<svg class="map-path" viewBox="0 0 100 ' + H + '" preserveAspectRatio="none"><path d="' + pathD + '" /></svg>';
      // Decoració
      for (let i = 0; i < units.length; i += 2) {
        const side = i % 4 === 0 ? 6 : 94;
        html += '<span class="map-deco" style="left:' + side + '%;top:' + (TOP + i * STEP + 30) + 'px">' + w.deco[(i / 2) % w.deco.length] + '</span>';
      }
      html += '<div class="terr" style="top:' + (TOP - 125) + 'px">' + TERRITORIES[area][0] + '</div>';
      units.forEach((u, i) => {
        const pr = C().unitProgress(u), un = C().isUnlocked(u);
        const isNext = next && u.id === next.id && !pr.plays;
        html += '<button class="node nav-item k-' + u.kind + (un ? '' : ' locked') + (pr.plays ? ' done' : '') + (isNext ? ' next' : '') + '" data-u="' + u.id + '" style="left:' + pos[i].x + '%;top:' + pos[i].y + 'px" aria-label="' + U.esc(u.title) + (un ? '' : ' (tancat)') + '">' +
          '<span class="n-ic">' + (un ? u.icon : '🔒') + '</span>' +
          '<span class="n-tt">' + U.esc(u.kind === 'story' ? (C().story(u.story) || {}).title || u.title : u.kind === 'song' ? (C().song(u.song) || {}).title || u.title : u.kind === 'talk' ? (C().talk(u.talk) || {}).title || u.title : u.title) + '</span>' +
          '<span class="n-st">' + [1, 2, 3].map((k) => '<i class="' + (k <= pr.stars ? 'on' : '') + '">★</i>').join('') + '</span>' +
          (isNext ? '<span class="n-now">Ara!</span>' : '') + '</button>';
        if (u.kind === 'gate' && i < units.length - 1) { terr++; html += '<div class="terr" style="top:' + (pos[i].y + STEP / 2 + 6) + 'px">' + (TERRITORIES[area][terr] || '') + '</div>'; }
      });
      html += '</div>';
      root.innerHTML = html;
      U.$$('.node', root).forEach((b) => {
        const u = C().unit(b.dataset.u);
        b.onclick = () => {
          if (!C().isUnlocked(u)) {
            b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
            OM.sound.play('oops');
            OM.ui.say([OM.L('Aquesta parada encara està tancada. Primer fes la parada anterior!', 'This stop is still locked. Do the stop before it first!')]);
            return;
          }
          OM.ui.startUnit(u);
        };
      });
      const focusId = p.focus && C().unitProgress(C().unit(p.focus)).plays && next ? next.id : p.focus || (next && next.id);
      const fEl = focusId && U.$('.node[data-u="' + focusId + '"]', root);
      setTimeout(() => { if (fEl) { fEl.scrollIntoView({ block: 'center', behavior: 'smooth' }); fEl.focus({ preventScroll: true }); } }, 120);
      const intro = st.done === 0 ? OM.G('Benvinguda', 'Benvingut') + ' al ' + w.title.replace(/^El /, '') + '! Toca la primera parada per començar.' : (next ? 'Continuem l\'aventura! La parada brillant és la següent.' : 'Has arribat al final del mapa! Pots repetir qualsevol parada.');
      const enMode = OM.isEn() || (area === 'en' && OM.enLang.mode() === 'en');
      const introEn = st.done === 0 ? 'Welcome to ' + w.titleEn.replace(/^The /, 'the ') + '! Click the first stop to start.' : (next ? 'Let\'s keep going! The shiny stop is next.' : 'You reached the end of the map! You can play any stop again.');
      OM.ui.say([enMode ? { text: introEn, lang: 'en' } : { text: intro, lang: 'ca' }]);
      return {};
    },
  };

  /* ---------- Descans quan s'arriba al temps màxim diari ---------- */
  OM.screens.rest = {
    render(root) {
      const n = OM.store.name;
      root.innerHTML = '<div class="rest"><div class="rest-moon">🌙</div><h1>Hora de descansar, ' + U.esc(n) + '!</h1>' +
        '<p>Avui has après moltíssim. ' + U.esc(OM.PetArt()) + ' també està ' + OM.PG('cansada', 'cansat') + ' i vol fer una becaina.</p>' +
        '<div class="rest-ideas"><span>🎨 Dibuixar</span><span>📖 Llegir un conte amb la família</span><span>🌳 Jugar a fora</span></div>' +
        '<button class="btn nav-item" id="unlock">🔒 Pares: continuar</button></div>';
      OM.ui.say([OM.L('Hora de descansar, ' + n + '! Avui has après moltíssim. Demà continuarem l\'aventura.', 'Time to rest, ' + n + '! You learned so much today. We will continue the adventure tomorrow.')]);
      U.$('#unlock', root).onclick = async () => { if (await OM.parents.askPin()) { OM.ui._limitUnlocked = true; OM.ui.go('home'); } };
      return {};
    },
  };
})();
