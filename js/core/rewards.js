/* Recompenses: estrelles, monedes, experiència, medalles i adhesius.
 * Mai no es resten punts ni es perden ratxes: tot el que s'aconsegueix es conserva. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;

  const MEDALS = [
    { id: 'first', icon: '🌟', name: 'Primera aventura', desc: 'Has acabat la primera activitat.', en: 'First adventure', enDesc: 'You finished your first activity.', test: (s) => s.history.length >= 1 },
    { id: 'ten', icon: '🏅', name: 'Exploradora', nameM: 'Explorador', desc: '10 activitats acabades.', en: 'Explorer', enDesc: '10 activities finished.', test: (s) => s.history.length >= 10 },
    { id: 'fifty', icon: '🏆', name: 'Gran exploradora', nameM: 'Gran explorador', desc: '50 activitats acabades.', en: 'Great explorer', enDesc: '50 activities finished.', test: (s) => s.history.length >= 50 },
    { id: 'hundred', icon: '👑', name: 'Reina de l\'aventura', nameM: 'Rei de l\'aventura', desc: '100 activitats acabades.', en: 'Queen of adventure', enM: 'King of adventure', enDesc: '100 activities finished.', test: (s) => s.history.length >= 100 },
    { id: 'three', icon: '⭐', name: 'Tres estrelles', desc: 'Una activitat amb tres estrelles.', en: 'Three stars', enDesc: 'An activity with three stars.', test: (s) => s.history.some((h) => h.stars === 3) },
    { id: 'en5', icon: '🗽', name: 'Hello, world!', desc: '5 parades del món de l\'anglès.', en: 'Hello, world!', enDesc: '5 stops in the world of English.', test: (s) => Object.keys(s.progress.en).length >= 5 },
    { id: 'math5', icon: '🧮', name: 'Matemàtica', nameM: 'Matemàtic', desc: '5 parades del món dels números.', en: 'Mathematician', enDesc: '5 stops in the world of numbers.', test: (s) => Object.keys(s.progress.math).length >= 5 },
    { id: 'read5', icon: '📚', name: 'Lectora', nameM: 'Lector', desc: '5 parades del món de les lletres.', en: 'Reader', enDesc: '5 stops in the world of letters.', test: (s) => Object.keys(s.progress.read).length >= 5 },
    { id: 'en15', icon: '🦅', name: 'American explorer', desc: '15 parades del món de l\'anglès.', en: 'American explorer', enDesc: '15 stops in the world of English.', test: (s) => Object.keys(s.progress.en).length >= 15 },
    { id: 'math15', icon: '🏔️', name: 'Escaladora de números', nameM: 'Escalador de números', desc: '15 parades del món dels números.', en: 'Number climber', enDesc: '15 stops in the world of numbers.', test: (s) => Object.keys(s.progress.math).length >= 15 },
    { id: 'read15', icon: '🏰', name: 'Guardiana del castell', nameM: 'Guardià del castell', desc: '15 parades del món de les lletres.', en: 'Castle guardian', enDesc: '15 stops in the world of letters.', test: (s) => Object.keys(s.progress.read).length >= 15 },
    { id: 'logic5', icon: '🧩', name: 'Pensadora', nameM: 'Pensador', desc: '5 parades del món de la lògica.', en: 'Thinker', enDesc: '5 stops in the world of logic.', test: (s) => Object.keys(s.progress.logic || {}).length >= 5 },
    { id: 'logic25', icon: '🤖', name: 'Programadora de robots', nameM: 'Programador de robots', desc: '25 parades del món de la lògica.', en: 'Robot programmer', enDesc: '25 stops in the world of logic.', test: (s) => Object.keys(s.progress.logic || {}).length >= 25 },
    { id: 'feel5', icon: '🌱', name: 'Jardinera de les emocions', nameM: 'Jardiner de les emocions', desc: '5 parades del jardí de les emocions.', en: 'Feelings gardener', enDesc: '5 stops in the garden of feelings.', test: (s) => Object.keys(s.progress.feel || {}).length >= 5 },
    { id: 'feel20', icon: '💞', name: 'Cor gran', desc: '20 parades del jardí de les emocions.', en: 'Big heart', enDesc: '20 stops in the garden of feelings.', test: (s) => Object.keys(s.progress.feel || {}).length >= 20 },
    { id: 'sci5', icon: '🔬', name: 'Científica', nameM: 'Científic', desc: '5 parades del laboratori de la natura.', en: 'Scientist', enDesc: '5 stops in the nature lab.', test: (s) => Object.keys(s.progress.sci || {}).length >= 5 },
    { id: 'soc5', icon: '🧭', name: 'Exploradora del barri', nameM: 'Explorador del barri', desc: '5 parades del món de la gent i els llocs.', en: 'Neighborhood explorer', enDesc: '5 stops in the world of people and places.', test: (s) => Object.keys(s.progress.soc || {}).length >= 5 },
    { id: 'robot5', icon: '⚙️', name: 'Enginyera de robots', nameM: 'Enginyer de robots', desc: '5 parades del taller dels robots.', en: 'Robot engineer', enDesc: '5 stops in the robot workshop.', test: (s) => Object.keys(s.progress.robot || {}).length >= 5 },
    { id: 'art5', icon: '🎨', name: 'Artista', desc: '5 parades del taller de l\'art i la música.', en: 'Artist', enDesc: '5 stops in the art and music studio.', test: (s) => Object.keys(s.progress.art || {}).length >= 5 },
    { id: 'math40', icon: '🏰', name: 'Reina dels números', nameM: 'Rei dels números', desc: '40 parades del món dels números.', en: 'Queen of numbers', enM: 'King of numbers', enDesc: '40 stops in the world of numbers.', test: (s) => Object.keys(s.progress.math).length >= 40 },
    { id: 'read40', icon: '🐲', name: 'Gran lectora', nameM: 'Gran lector', desc: '40 parades del món de les lletres.', en: 'Great reader', enDesc: '40 stops in the world of letters.', test: (s) => Object.keys(s.progress.read).length >= 40 },
    { id: 'en40', icon: '🗽', name: 'Star of New York', desc: '40 parades del món de l\'anglès.', en: 'Star of New York', enDesc: '40 stops in the world of English.', test: (s) => Object.keys(s.progress.en).length >= 40 },
    { id: 'all100', icon: '🌍', name: 'Viatgera dels quatre mons', nameM: 'Viatger dels quatre mons', desc: '100 parades entre tots els mons.', en: 'Traveler of the four worlds', enDesc: '100 stops in all the worlds.', test: (s) => OM.curriculum.AREAS.reduce((t, a) => t + Object.keys(s.progress[a] || {}).length, 0) >= 100 },
    { id: 'stories3', icon: '📖', name: 'Devoradora de contes', nameM: 'Devorador de contes', desc: 'Has escoltat 3 contes.', en: 'Story lover', enDesc: 'You listened to 3 stories.', test: (s) => s.history.filter((h) => h.kind === 'story').length >= 3 },
    { id: 'songs3', icon: '🎤', name: 'Cantant', desc: 'Has cantat 3 cançons.', en: 'Singer', enDesc: 'You sang 3 songs.', test: (s) => s.history.filter((h) => h.kind === 'song').length >= 3 },
    { id: 'gates', icon: '🚪', name: 'Obridora de portes', nameM: 'Obridor de portes', desc: 'Has obert 3 portes del mapa.', en: 'Door opener', enDesc: 'You opened 3 doors on the map.', test: (s) => s.history.filter((h) => h.kind === 'gate').length >= 3 },
    { id: 'games', icon: '🎮', name: 'Jugadora', nameM: 'Jugador', desc: 'Has jugat a 5 minijocs.', en: 'Gamer', enDesc: 'You played 5 mini-games.', test: (s) => s.history.filter((h) => h.kind === 'game').length >= 5 },
    { id: 'days5', icon: '📅', name: 'Cinc dies d\'aventura', desc: 'Has jugat 5 dies diferents.', en: 'Five days of adventure', enDesc: 'You played on 5 different days.', test: (s) => s.meta.days.length >= 5 },
    { id: 'days20', icon: '🗓️', name: 'Vint dies d\'aventura', desc: 'Has jugat 20 dies diferents.', en: 'Twenty days of adventure', enDesc: 'You played on 20 different days.', test: (s) => s.meta.days.length >= 20 },
    { id: 'shop', icon: '🛍️', name: 'Primera compra', desc: 'Has comprat a la botiga.', en: 'First purchase', enDesc: 'You bought something at the store.', test: (s) => s.inventory.owned.length > 3 },
    { id: 'house', icon: '🏡', name: 'Decoradora', nameM: 'Decorador', desc: 'Has decorat la casa amb 5 objectes.', en: 'Decorator', enDesc: 'You decorated your house with 5 things.', test: (s) => s.inventory.house.items.length >= 5 },
    { id: 'master', icon: '💎', name: 'Experta', nameM: 'Expert', desc: 'Has dominat 5 conceptes.', en: 'Expert', enDesc: 'You mastered 5 skills.', test: (s) => Object.keys(s.mastery).filter((k) => OM.adaptive.status(k) === 'assolit').length >= 5 },
    { id: 'daily', icon: '🎁', name: 'Repte del dia', desc: 'Has fet un repte del dia.', en: 'Daily challenge', enDesc: 'You did a daily challenge.', test: (s) => s.history.some((h) => h.kind === 'daily') },
  ];

  function levelOf(xp) { return Math.floor(Math.sqrt((xp || 0) / 60)) + 1; }
  function xpForLevel(l) { return (l - 1) * (l - 1) * 60; }

  const R = {
    MEDALS,
    medalName: (m) => OM.G(m.name, m.nameM || m.name),
    medalNameEn: (m) => (OM.isBoy() && m.enM) || m.en || m.name,
    levelOf, xpForLevel,

    stars(n, first) {
      if (!n) return 1;
      const r = first / n;
      return r >= 0.85 ? 3 : r >= 0.55 ? 2 : 1;
    },

    /** Registra el final d'una activitat i atorga les recompenses. */
    finish(res) {
      const s = OM.store.state;
      const stars = res.stars != null ? res.stars : R.stars(res.n, res.first);
      const coins = 5 + stars * 3 + (res.bonus || 0);
      const xp = 10 + stars * 5 + (res.first || 0) * 2;
      const before = levelOf(s.wallet.xp);
      const out = { stars, coins, xp, medals: [], sticker: null, levelUp: 0 };
      OM.store.change((st) => {
        st.wallet.stars += stars;
        st.wallet.coins += coins;
        st.wallet.xp += xp;
        if (res.unit) {
          if (!st.progress[res.unit.area]) st.progress[res.unit.area] = {};   // àrees noves (v2.3+)
          const p = st.progress[res.unit.area][res.unit.id] || { stars: 0, best: 0, plays: 0 };
          const firstTime = !p.plays;
          p.plays++;
          p.stars = Math.max(p.stars, stars);
          p.last = Date.now();
          st.progress[res.unit.area][res.unit.id] = p;
          if (firstTime && !st.stickers[res.unit.id]) { st.stickers[res.unit.id] = Date.now(); out.sticker = res.unit.icon; }
        }
        st.history.push({
          t: Date.now(), area: res.area, unit: res.unit ? res.unit.id : res.kind, kind: res.kind, concept: res.concept || '',
          dur: Math.round(res.dur || 0), n: res.n || 0, first: res.first || 0, hints: res.hints || 0, errors: res.errors || 0, stars,
          lv: res.level || 0,
        });
        if (st.history.length > 4000) st.history.splice(0, st.history.length - 4000);
        // v2.10.1: el dia compta quan es fa una activitat (abans només en obrir l'app: si quedava oberta d'un dia per l'altre, no comptava).
        OM.store.markDay();
        const d = OM.store.day();
        d.acts++; d.ex += res.n || 0; d.first += res.first || 0; d.hints += res.hints || 0; d.errors += res.errors || 0;
        MEDALS.forEach((m) => { if (!st.medals[m.id] && m.test(st)) { st.medals[m.id] = Date.now(); out.medals.push(m); } });
      }, { now: true, reason: 'activitat' });
      const after = levelOf(s.wallet.xp);
      if (after > before) out.levelUp = after;
      // Instantània de seguretat com a màxim cada 30 minuts d'ús.
      if (Date.now() - (s.meta.lastSnapshot || 0) > 30 * 60e3) OM.store.snapshot('després d\'una activitat');
      return out;
    },
  };

  OM.rewards = R;
})();
