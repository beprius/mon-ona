/* Currículum: unitats (parades del mapa) de cada món, en ordre de progressió.
 * Per afegir contingut nou n'hi ha prou d'afegir una entrada aquí (vegeu docs/AMPLIAR.md).
 *
 * Tipus d'unitat (kind):
 *   lesson → sessió curta d'exercicis generats per `gen` amb el concepte `concept`
 *   gate   → porta/obstacle: repàs barrejat de les lliçons anteriors del mateix món
 *   story  → conte narrat amb preguntes de comprensió
 *   song   → cançó original amb lletra ressaltada i preguntes
 *   talk   → conversa interactiva amb un personatge (anglès)
 *   game   → minijoc de teclat (jump = plataformes, balloons = globus, maze = laberint) */
(function () {
  'use strict';
  const OM = window.OM;

  const L = (id, title, icon, concept, gen, extra) => Object.assign({ id, kind: 'lesson', title, icon, concept, gen }, extra || {});
  const gate = (id, title, icon) => ({ id, kind: 'gate', title, icon });
  const story = (id, storyId, icon) => ({ id, kind: 'story', story: storyId, title: 'Conte', icon: icon || '📖' });
  const song = (id, songId, icon) => ({ id, kind: 'song', song: songId, title: 'Cançó', icon: icon || '🎵' });
  const talk = (id, talkId, icon) => ({ id, kind: 'talk', talk: talkId, title: 'Conversa', icon: icon || '💬' });
  const game = (id, g, title, icon) => ({ id, kind: 'game', game: g, title, icon });

  const en = (id, theme, title, icon) => L(id, title, icon, 'en.' + theme, 'en.vocab', { theme });

  const worlds = {
    en: {
      id: 'en', title: 'El món de l\'anglès', titleEn: 'The world of English', sub: 'American English Adventure', icon: '🗽', color: '#2f7cf6', bg: 'world-en',
      deco: ['🗽', '🌉', '🚕', '🏙️', '🌭', '🎡', '🚢', '🏈', '🌵', '🦅'],
      units: [
        en('en-greetings', 'greetings', 'Hello!', '👋'), en('en-colors', 'colors', 'Colors', '🎨'), en('en-numbers', 'numbers', 'Numbers', '🔢'),
        song('en-song-colors', 'song-colors', '🌈'), en('en-animals', 'animals', 'Animals', '🐶'), gate('en-gate-1', 'El pont de Hello', '🌉'),
        en('en-food', 'food', 'Food', '🍎'), story('en-story-1', 'en-story-1', '⚽'), en('en-body', 'body', 'My Body', '🖐️'),
        talk('en-talk-hello', 'talk-hello', '🦊'), en('en-family', 'family', 'Family', '👨‍👩‍👧'), game('en-jump', 'jump', 'Jump & Catch', '🦘'),
        en('en-clothes', 'clothes', 'Clothes', '👕'), song('en-song-count', 'song-count', '⭐'), en('en-emotions', 'emotions', 'Feelings', '😀'),
        gate('en-gate-2', 'La porta del gratacel', '🏙️'), en('en-house', 'house', 'My House', '🏠'), en('en-objects', 'objects', 'Things', '🧸'),
        story('en-story-2', 'en-story-2', '🐻'), L('en-instr', 'Follow Me!', '🎯', 'en.instructions', 'en.instructions'), en('en-school', 'school', 'School', '🏫'),
        talk('en-talk-snack', 'talk-snack', '🐻'), en('en-transport', 'transport', 'Transportation', '🚗'), song('en-song-animals', 'song-animals', '🐮'),
        en('en-days', 'days', 'Days', '📅'), en('en-weather', 'weather', 'Weather', '🌦️'), L('en-arrows', 'Go Left, Go Right', '🧭', 'en.arrows', 'en.arrows'),
        talk('en-talk-feel', 'talk-feel', '🐰'), en('en-actions', 'actions', 'Actions', '🏃'), gate('en-gate-3', 'El vaixell de Nova York', '🚢'),
        story('en-story-3', 'en-story-3', '🌧️'), song('en-song-hello', 'song-hello', '👋'), talk('en-talk-park', 'talk-park', '🐵'),
        game('en-balloons', 'balloons', 'Word Balloons', '🎈'), story('en-story-4', 'en-story-4', '🚚'), song('en-song-days', 'song-days', '📅'),
        talk('en-talk-store', 'talk-store', '🐧'), story('en-story-5', 'en-story-5', '🎒'), song('en-song-weather', 'song-weather', '🌦️'),
        talk('en-talk-weather', 'talk-weather', '🐸'), game('en-maze', 'maze', 'Maze', '🌀'), story('en-story-6', 'en-story-6', '🚀'),
      ],
    },
    math: {
      id: 'math', title: 'El món dels números', titleEn: 'The world of numbers', sub: 'L\'aventura dels números', icon: '🏔️', color: '#f08c1a', bg: 'world-math',
      deco: ['🏔️', '🚂', '🐄', '🌻', '🏪', '🎪', '🧮', '⛺', '🌋', '🎠'],
      units: [
        L('m-count', 'Comptem!', '🍎', 'math.count', 'm.count'), L('m-numrec', 'Els números', '🔢', 'math.numrec', 'm.numrec'),
        L('m-match', 'La granja', '🐄', 'math.match', 'm.match'), L('m-compare', 'Més o menys', '⚖️', 'math.compare', 'm.compare'),
        game('m-balloons', 'balloons', 'Globus de números', '🎈'), gate('m-gate-1', 'El pont del riu', '🌉'),
        L('m-patterns', 'Sèries', '🔴', 'math.patterns', 'm.patterns'), L('m-shapes', 'Figures', '🔺', 'math.shapes', 'm.shapes'),
        L('m-order', 'El tren dels números', '🚂', 'math.order', 'm.order'), L('m-missing', 'Quin falta?', '❓', 'math.missing', 'm.missing'),
        L('m-add', 'Sumes', '➕', 'math.add', 'm.add'), game('m-jump', 'jump', 'Salta i suma', '🦘'),
        L('m-sub', 'Restes', '➖', 'math.sub', 'm.sub'), L('m-problems1', 'Problemes de sumar i restar', '🧺', 'math.problems1', 'm.problems1'),
        gate('m-gate-2', 'La cova del drac', '🐉'),
        L('m-space', 'On és?', '📦', 'math.space', 'm.space'), game('m-maze', 'maze', 'El laberint', '🌀'),
        L('m-double', 'Dobles i meitats', '🦋', 'math.double', 'm.double'), L('m-tens', 'Desenes i unitats', '🧱', 'math.tens', 'm.tens'),
        L('m-money', 'La botiga', '🏪', 'math.money', 'm.money'), L('m-clock', 'El rellotge', '⏰', 'math.clock', 'm.clock'),
        gate('m-gate-3', 'El cim de la muntanya', '🏔️'), L('m-problems', 'Problemes amb història', '📚', 'math.problems', 'm.problems'),
        L('m-mult', 'Grups iguals', '✖️', 'math.mult', 'm.mult'), game('m-jump2', 'jump', 'Salta i calcula', '🚀'),
      ],
    },
    read: {
      id: 'read', title: 'El món de les lletres', titleEn: 'The world of letters', sub: 'El bosc de les lletres', icon: '🌳', color: '#1fa36b', bg: 'world-read',
      deco: ['🌳', '🍄', '🦉', '🏰', '🌲', '🦊', '🌼', '🐿️', '🪵', '🌈'],
      units: [
        L('r-vowels', 'Les vocals', '🅰️', 'read.vowels', 'r.letters', { group: 1 }), L('r-keyboard', 'Lletres al teclat', '⌨️', 'read.keyboard', 'r.keyboard'),
        L('r-g2', 'M, P, L, S', '🐵', 'read.letters2', 'r.letters', { group: 2 }), L('r-initial', 'Com comença?', '👂', 'read.initial', 'r.initial'),
        story('r-story-1', 'ca-story-1', '☀️'), L('r-syll', 'Picar síl·labes', '👏', 'read.syllcount', 'r.syllcount'),
        L('r-g3', 'T, N, D, F', '🔥', 'read.letters3', 'r.letters', { group: 3 }), game('r-balloons', 'balloons', 'Globus de lletres', '🎈'),
        L('r-build', 'Construeix paraules', '🧩', 'read.wordbuild', 'r.wordbuild'), gate('r-gate-1', 'La porta del bosc', '🚪'),
        story('r-story-2', 'ca-story-2', '🐵'), L('r-g4', 'R, B, C, G', '🌹', 'read.letters4', 'r.letters', { group: 4 }),
        L('r-read', 'Llegeix i troba', '👀', 'read.readword', 'r.readword'), L('r-missing', 'Quina falta?', '❓', 'read.missing', 'r.missing'),
        L('r-case', 'Majúscules i minúscules', '🔠', 'read.case', 'r.case'), game('r-jump', 'jump', 'Salta lletres', '🦘'),
        L('r-g5', 'V, J, X, Z, H, Ç', '🦓', 'read.letters5', 'r.letters', { group: 5 }), story('r-story-3', 'ca-story-3', '🐶'),
        L('r-wordimg', 'Quina paraula és?', '🖼️', 'read.wordimage', 'r.wordimage'), L('r-type', 'Escric amb el teclat', '⌨️', 'read.type', 'r.type'),
        gate('r-gate-2', 'El castell de les lletres', '🏰'), L('r-digraph', 'LL, NY, RR...', '🌙', 'read.digraphs', 'r.digraphs'),
        story('r-story-4', 'ca-story-4', '🐸'), L('r-final', 'Com acaba?', '🔚', 'read.final', 'r.final'),
        L('r-sentence', 'Frases', '📝', 'read.sentence', 'r.sentence'), story('r-story-5', 'ca-story-5', '🐉'),
        L('r-dict', 'Dictat', '🎧', 'read.dictation', 'r.dictation'), gate('r-gate-3', 'La torre de la bruixa', '🧙‍♀️'),
        story('r-story-6', 'ca-story-6', '🌰'), game('r-maze', 'maze', 'El laberint de paraules', '🌀'),
        story('r-story-7', 'ca-story-7', '⛵'), story('r-story-8', 'ca-story-8', '📚'),
      ],
    },
  };
  Object.values(worlds).forEach((w) => w.units.forEach((u, i) => { u.area = w.id; u.index = i; if (!u.concept) u.concept = w.id + '.' + (u.kind === 'game' ? 'games' : u.kind === 'gate' ? 'review' : u.kind === 'talk' ? 'talk' : 'stories'); }));

  const C = {
    worlds,
    areaOf: (u) => u.area,
    unit(id) { for (const w of Object.values(worlds)) { const u = w.units.find((x) => x.id === id); if (u) return u; } return null; },
    units(area) { return worlds[area].units.filter((u) => !OM.store.state.settings.disabled.includes(u.id)); },
    unitProgress(u) { return OM.store.state.progress[u.area][u.id] || { stars: 0, plays: 0 }; },
    isUnlocked(u) {
      if (OM.store.state.settings.unlockAll) return true;
      const list = C.units(u.area);
      const i = list.indexOf(u);
      if (i <= 0) return true;
      // Una parada ja jugada no es torna a tancar encara que se n'afegeixin de noves al davant.
      return C.unitProgress(list[i - 1]).plays > 0 || C.unitProgress(u).plays > 0;
    },
    available(area) { return C.units(area).filter((u) => C.isUnlocked(u)); },
    nextUnit(area) { const list = C.units(area); return list.find((u) => C.isUnlocked(u) && !C.unitProgress(u).plays) || list.filter((u) => C.isUnlocked(u)).pop(); },
    /** Conceptes de lliçó d'una àrea (per al panell de pares). */
    concepts(area) {
      const seen = new Map();
      worlds[area].units.forEach((u) => { if (u.kind === 'lesson' && !seen.has(u.concept)) seen.set(u.concept, u); });
      return Array.from(seen.values());
    },
    areaName: { en: 'Anglès', math: 'Matemàtiques', read: 'Lectura' },
    stories() {
      const S = [].concat(OM.content.catalan.stories, OM.content.english.stories);
      return S.sort((a, b) => a.level - b.level);
    },
    story(id) { return C.stories().find((s) => s.id === id); },
    song(id) { return OM.content.english.songs.find((s) => s.id === id); },
    talk(id) { return OM.content.english.conversations.find((s) => s.id === id); },
  };

  OM.curriculum = C;
})();
