/* Continguts de lectura en català (I5 → 2n de primària).
 *
 * Notes fonètiques i ortogràfiques tingudes en compte:
 * - Es distingeix el NOM de la lletra (ema, erra, ics...) del seu SO. La síntesi de veu no
 *   pronuncia bé fonemes aïllats, per això el so es presenta sempre amb síl·labes (ma, me, mi...)
 *   i amb una paraula ancoratge ("M de mama").
 * - Dígrafs: ll, ny, rr, ss, qu, gu, ix, tx, tg/tj, l·l. A la síl·labació, rr, ss, tx, tg i l·l es
 *   separen (gor-ra, cot-xe); ll, ny, qu i gu no (ga-lli-na, pi-nya).
 * - La B i la V sonen igual en català central; la H no sona; la R final sovint no es pronuncia
 *   (per això s'eviten paraules acabades en -r als exercicis de so final).
 * - Les vocals àtones es redueixen (a/e → [ə]); per això els exercicis de so final es basen en la
 *   lletra escrita i en consonants clares. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  // Grups d'introducció de lletres (de més freqüent i fàcil a menys).
  const letters = [
    { l: 'A', name: 'a', v: 1, g: 1, word: 'abella', syl: ['a'] },
    { l: 'E', name: 'e', v: 1, g: 1, word: 'elefant', syl: ['e'] },
    { l: 'I', name: 'i', v: 1, g: 1, word: 'illa', syl: ['i'] },
    { l: 'O', name: 'o', v: 1, g: 1, word: 'ou', syl: ['o'] },
    { l: 'U', name: 'u', v: 1, g: 1, word: 'ull', syl: ['u'] },
    { l: 'M', name: 'ema', g: 2, word: 'mama', syl: ['ma', 'me', 'mi', 'mo', 'mu'] },
    { l: 'P', name: 'pe', g: 2, word: 'papa', syl: ['pa', 'pe', 'pi', 'po', 'pu'] },
    { l: 'L', name: 'ela', g: 2, word: 'lupa', syl: ['la', 'le', 'li', 'lo', 'lu'] },
    { l: 'S', name: 'essa', g: 2, word: 'sol', syl: ['sa', 'se', 'si', 'so', 'su'] },
    { l: 'T', name: 'te', g: 3, word: 'tomàquet', syl: ['ta', 'te', 'ti', 'to', 'tu'] },
    { l: 'N', name: 'ena', g: 3, word: 'nas', syl: ['na', 'ne', 'ni', 'no', 'nu'] },
    { l: 'D', name: 'de', g: 3, word: 'dau', syl: ['da', 'de', 'di', 'do', 'du'] },
    { l: 'F', name: 'efa', g: 3, word: 'foc', syl: ['fa', 'fe', 'fi', 'fo', 'fu'] },
    { l: 'R', name: 'erra', g: 4, word: 'rosa', syl: ['ra', 're', 'ri', 'ro', 'ru'] },
    { l: 'B', name: 'be', g: 4, word: 'boca', syl: ['ba', 'be', 'bi', 'bo', 'bu'], note: 'Sona igual que la V.' },
    { l: 'C', name: 'ce', g: 4, word: 'casa', syl: ['ca', 'co', 'cu'], note: 'Ca, co, cu sonen fort; ce, ci sonen com la S.' },
    { l: 'G', name: 'ge', g: 4, word: 'gat', syl: ['ga', 'go', 'gu'], note: 'Ga, go, gu; gue, gui amb U muda; ge, gi sonen com la J.' },
    { l: 'V', name: 've', g: 5, word: 'vaca', syl: ['va', 've', 'vi', 'vo', 'vu'], note: 'Ve baixa. Sona igual que la B.' },
    { l: 'J', name: 'jota', g: 5, word: 'joguina', syl: ['ja', 'je', 'ji', 'jo', 'ju'] },
    { l: 'X', name: 'ics', g: 5, word: 'xocolata', syl: ['xa', 'xe', 'xi', 'xo', 'xu'] },
    { l: 'Z', name: 'zeta', g: 5, word: 'zebra', syl: ['za', 'ze', 'zi', 'zo', 'zu'] },
    { l: 'H', name: 'hac', g: 5, word: 'hipopòtam', syl: ['ha', 'he', 'hi', 'ho', 'hu'], note: 'La hac no sona.' },
    { l: 'Ç', name: 'ce trencada', g: 5, word: 'braç', syl: ['ça', 'ço', 'çu'] },
    { l: 'Q', name: 'cu', g: 6, word: 'quadre', syl: ['qua', 'que', 'qui'], note: 'Sempre va amb U.' },
    { l: 'K', name: 'ca', g: 7, word: 'koala', syl: ['ka'] },
    { l: 'W', name: 've doble', g: 7, word: 'web', syl: ['wa'] },
    { l: 'Y', name: 'i grega', g: 7, word: 'iogurt', syl: ['ya'] },
  ];

  const digraphs = [
    { d: 'LL', word: 'lluna', syl: ['lla', 'lle', 'lli', 'llo', 'llu'] },
    { d: 'NY', word: 'pinya', syl: ['nya', 'nye', 'nyi', 'nyo', 'nyu'] },
    { d: 'RR', word: 'gorra', syl: ['rra', 'rre', 'rri', 'rro', 'rru'] },
    { d: 'SS', word: 'bossa', syl: ['ssa', 'sse', 'ssi', 'sso', 'ssu'] },
    { d: 'QU', word: 'esquirol', syl: ['que', 'qui'] },
    { d: 'GU', word: 'guitarra', syl: ['gue', 'gui'] },
    { d: 'IX', word: 'peix', syl: ['aix', 'eix', 'oix'] },
    { d: 'TX', word: 'cotxe', syl: ['txa', 'txe', 'txi', 'txo', 'txu'] },
  ];

  // Paraules: w = paraula, s = síl·labes (ortogràfiques), e = il·lustració, lv = nivell (1..5).
  const W = (w, s, e, lv) => ({ w, s: s.split('-'), e, lv });
  const words = [
    // Nivell 1: vocals + M P L S T N, síl·labes directes
    W('mama', 'ma-ma', '👩', 1), W('papa', 'pa-pa', '👨', 1), W('ona', 'o-na', '🌊', 1), W('sol', 'sol', '☀️', 1), W('pa', 'pa', '🍞', 1),
    W('mà', 'mà', '✋', 1), W('nas', 'nas', '👃', 1), W('pi', 'pi', '🌲', 1), W('ou', 'ou', '🥚', 1), W('mel', 'mel', '🍯', 1),
    W('sopa', 'so-pa', '🍲', 1), W('pipa', 'pi-pa', '🌻', 1), W('nena', 'ne-na', '👧', 1), W('mona', 'mo-na', '🐵', 1), W('moto', 'mo-to', '🏍️', 1),
    W('mapa', 'ma-pa', '🗺️', 1), W('pala', 'pa-la', '🪣', 1), W('lupa', 'lu-pa', '🔍', 1), W('sal', 'sal', '🧂', 1), W('patata', 'pa-ta-ta', '🥔', 1),
    W('pilota', 'pi-lo-ta', '⚽', 1), W('pop', 'pop', '🐙', 1), W('tomàquet', 'to-mà-quet', '🍅', 2), W('maleta', 'ma-le-ta', '🧳', 1), W('tela', 'te-la', '🧵', 1),
    // Nivell 2: + D F R B C G V
    W('dau', 'dau', '🎲', 2), W('dit', 'dit', '☝️', 2), W('foc', 'foc', '🔥', 2), W('fada', 'fa-da', '🧚', 2), W('fum', 'fum', '💨', 2),
    W('rosa', 'ro-sa', '🌹', 2), W('roda', 'ro-da', '🛞', 2), W('ratolí', 'ra-to-lí', '🐭', 2), W('boca', 'bo-ca', '👄', 2), W('bota', 'bo-ta', '👢', 2),
    W('cara', 'ca-ra', '🙂', 2), W('casa', 'ca-sa', '🏠', 2), W('cuc', 'cuc', '🐛', 2), W('gat', 'gat', '🐱', 2), W('gos', 'gos', '🐶', 2),
    W('vaca', 'va-ca', '🐮', 2), W('vela', 've-la', '⛵', 2), W('dent', 'dent', '🦷', 2), W('foca', 'fo-ca', '🦭', 2), W('coco', 'co-co', '🥥', 2),
    W('cadira', 'ca-di-ra', '🪑', 2), W('cama', 'ca-ma', '🦵', 2), W('caramel', 'ca-ra-mel', '🍬', 2), W('poma', 'po-ma', '🍎', 2), W('pera', 'pe-ra', '🍐', 2),
    W('dofí', 'do-fí', '🐬', 2), W('bufanda', 'bu-fan-da', '🧣', 3), W('regal', 're-gal', '🎁', 2), W('galeta', 'ga-le-ta', '🍪', 2), W('gelat', 'ge-lat', '🍦', 3),
    W('cor', 'cor', '❤️', 2), W('porc', 'porc', '🐷', 2), W('peu', 'peu', '🦶', 2), W('neu', 'neu', '❄️', 2), W('ós', 'ós', '🐻', 2),
    W('mico', 'mi-co', '🐒', 2), W('sabata', 'sa-ba-ta', '👞', 2), W('bolet', 'bo-let', '🍄', 2), W('avió', 'a-vi-ó', '✈️', 2), W('camió', 'ca-mi-ó', '🚚', 2),
    W('tortuga', 'tor-tu-ga', '🐢', 3), W('elefant', 'e-le-fant', '🐘', 3), W('balena', 'ba-le-na', '🐋', 2), W('tauró', 'tau-ró', '🦈', 2), W('coet', 'co-et', '🚀', 2),
    W('núvol', 'nú-vol', '☁️', 3), W('moneda', 'mo-ne-da', '🪙', 2), W('sofà', 'so-fà', '🛋️', 2), W('porta', 'por-ta', '🚪', 3), W('clau', 'clau', '🔑', 3),
    // Nivell 3: grups consonàntics, J, X, Z, H, Ç
    W('tren', 'tren', '🚂', 3), W('flor', 'flor', '🌸', 3), W('drac', 'drac', '🐉', 3), W('ploma', 'plo-ma', '🪶', 3), W('globus', 'glo-bus', '🎈', 3),
    W('granota', 'gra-no-ta', '🐸', 3), W('plàtan', 'plà-tan', '🍌', 3), W('pastís', 'pas-tís', '🎂', 3), W('arbre', 'ar-bre', '🌳', 3), W('tigre', 'ti-gre', '🐯', 3),
    W('girafa', 'gi-ra-fa', '🦒', 3), W('joguina', 'jo-gui-na', '🧸', 4), W('xocolata', 'xo-co-la-ta', '🍫', 3), W('zebra', 'ze-bra', '🦓', 3), W('hipopòtam', 'hi-po-pò-tam', '🦛', 4),
    W('braç', 'braç', '💪', 3), W('pluja', 'plu-ja', '🌧️', 3), W('fruita', 'frui-ta', '🧺', 3), W('cabra', 'ca-bra', '🐐', 3), W('cocodril', 'co-co-dril', '🐊', 3),
    W('bicicleta', 'bi-ci-cle-ta', '🚲', 4), W('autobús', 'au-to-bús', '🚌', 3), W('tractor', 'trac-tor', '🚜', 3), W('barca', 'bar-ca', '🛶', 3), W('serp', 'serp', '🐍', 3),
    W('préssec', 'prés-sec', '🍑', 4), W('síndria', 'sín-dri-a', '🍉', 3), W('cirera', 'ci-re-ra', '🍒', 3), W('pastanaga', 'pas-ta-na-ga', '🥕', 3), W('tisores', 'ti-so-res', '✂️', 3),
    W('dinosaure', 'di-no-sau-re', '🦕', 4), W('helicòpter', 'he-li-còp-ter', '🚁', 4), W('telèfon', 'te-lè-fon', '📱', 3), W('finestra', 'fi-nes-tra', '🪟', 3), W('estrella', 'es-tre-lla', '⭐', 4),
    W('guineu', 'gui-neu', '🦊', 4), W('ànec', 'à-nec', '🦆', 3), W('cargol', 'car-gol', '🐌', 3), W('abella', 'a-be-lla', '🐝', 4), W('pingüí', 'pin-güí', '🐧', 5),
    // Nivell 4: dígrafs LL NY RR SS QU GU IX TX TG
    W('lluna', 'llu-na', '🌙', 4), W('lleó', 'lle-ó', '🦁', 4), W('cavall', 'ca-vall', '🐴', 4), W('conill', 'co-nill', '🐰', 4), W('ull', 'ull', '👁️', 4),
    W('llit', 'llit', '🛏️', 4), W('llet', 'llet', '🥛', 4), W('llum', 'llum', '💡', 4), W('llibre', 'lli-bre', '📖', 4), W('llapis', 'lla-pis', '✏️', 4),
    W('ocell', 'o-cell', '🐦', 4), W('ovella', 'o-ve-lla', '🐑', 4), W('gallina', 'ga-lli-na', '🐔', 4), W('papallona', 'pa-pa-llo-na', '🦋', 4), W('cullera', 'cu-lle-ra', '🥄', 4),
    W('fulla', 'fu-lla', '🍃', 4), W('orella', 'o-re-lla', '👂', 4), W('pollet', 'po-llet', '🐥', 4), W('llimona', 'lli-mo-na', '🍋', 4), W('pinzell', 'pin-zell', '🖌️', 4),
    W('pinya', 'pi-nya', '🍍', 4), W('muntanya', 'mun-ta-nya', '⛰️', 4), W('castanya', 'cas-ta-nya', '🌰', 4), W('aranya', 'a-ra-nya', '🕷️', 4), W('canya', 'ca-nya', '🎣', 4),
    W('gorra', 'gor-ra', '🧢', 4), W('guitarra', 'gui-tar-ra', '🎸', 4), W('terra', 'ter-ra', '🌍', 4), W('torre', 'tor-re', '🗼', 4), W('samarreta', 'sa-mar-re-ta', '👕', 4),
    W('bossa', 'bos-sa', '👜', 4), W('mussol', 'mus-sol', '🦉', 4), W('esquirol', 'es-qui-rol', '🐿️', 4), W('mosquit', 'mos-quit', '🦟', 4), W('quadre', 'qua-dre', '🖼️', 4),
    W('formiga', 'for-mi-ga', '🐜', 4), W('aigua', 'ai-gua', '💧', 4), W('paraigua', 'pa-rai-gua', '☂️', 4), W('peix', 'peix', '🐟', 4), W('caixa', 'cai-xa', '📦', 4),
    W('maduixa', 'ma-dui-xa', '🍓', 4), W('bruixa', 'brui-xa', '🧙‍♀️', 4), W('vaixell', 'vai-xell', '🚢', 4), W('cotxe', 'cot-xe', '🚗', 4), W('motxilla', 'mot-xi-lla', '🎒', 4),
    W('formatge', 'for-mat-ge', '🧀', 5), W('rellotge', 're-llot-ge', '⏰', 5), W('taronja', 'ta-ron-ja', '🍊', 4), W('raïm', 'ra-ïm', '🍇', 5), W('espelma', 'es-pel-ma', '🕯️', 4),
  ];

  // Frases per llegir (amb il·lustració). lv = dificultat.
  const S = (t, e, lv) => ({ t, e, lv });
  const sentences = [
    S('El sol.', '☀️', 1), S('La mama.', '👩', 1), S('La nena.', '👧', 1), S('El papa.', '👨', 1), S('Una sopa.', '🍲', 1),
    S('La mona menja.', '🐵', 2), S('El gat dorm.', '🐱💤', 2), S('La vaca fa mu.', '🐮', 2), S('El gos és gros.', '🐶', 2), S('Mira la pilota.', '⚽', 2),
    S('La poma és vermella.', '🍎', 2), S('El dau té sis cares.', '🎲', 3), S('La rosa fa olor.', '🌹', 2), S('El cuc és petit.', '🐛', 2),
    S('El tren va molt de pressa.', '🚂', 3), S('La granota salta al llac.', '🐸', 3), S('L\'Ona menja un plàtan.', '👧🍌', 3), S('El drac treu foc.', '🐉🔥', 3),
    S('El pastís té espelmes.', '🎂', 3), S('La girafa té el coll llarg.', '🦒', 3), S('Al cel hi ha un núvol.', '☁️', 3),
    S('La lluna brilla de nit.', '🌙', 4), S('El peix neda a l\'aigua.', '🐟💧', 4), S('La papallona vola entre les flors.', '🦋🌸', 4), S('El conill menja una pastanaga.', '🐰🥕', 4),
    S('La gallina pon un ou.', '🐔🥚', 4), S('El cotxe vermell corre molt.', '🚗', 4), S('L\'esquirol puja a l\'arbre.', '🐿️🌳', 4), S('Plou i obro el paraigua.', '☂️🌧️', 4),
    S('Avui l\'Ona va a la platja amb la seva família.', '🏖️👨‍👩‍👧', 5), S('El cavall blanc corre pel prat verd.', '🐴', 5), S('A la tardor cauen les fulles dels arbres.', '🍂🌳', 5),
    S('La guineu busca el formatge amagat.', '🦊🧀', 5), S('Quan fa fred em poso la bufanda i la gorra.', '🧣🧢', 5),
  ];

  // Contes originals en català, ordenats per dificultat. S'escriuen amb majúscules i minúscules:
  // l'opció «Tipus de lletra» els mostra en lletra de pal quan cal.
  const stories = [
    { id: 'ca-story-1', lang: 'ca', level: 1, title: 'El sol i la lluna', cover: '☀️', pages: [
      { t: 'El sol surt.', e: '🌅' }, { t: 'La nena es lleva.', e: '👧' }, { t: 'La nena juga.', e: '👧⚽' }, { t: 'Surt la lluna.', e: '🌙' }, { t: 'Bona nit!', e: '😴⭐' } ],
      quiz: [{ q: 'Què surt primer?', opts: ['☀️', '🌙', '🌧️'], a: 0 }, { q: 'Què fa la nena?', opts: ['⚽', '🍳', '🚗'], a: 0 }] },
    { id: 'ca-story-2', lang: 'ca', level: 1, title: 'La mona Pepa', cover: '🐵', pages: [
      { t: 'Aquesta és la Pepa.', e: '🐵' }, { t: 'La Pepa té gana.', e: '🐵😋' }, { t: 'La Pepa vol un plàtan.', e: '🐵🍌' }, { t: 'La Pepa puja al pi.', e: '🐵🌲' }, { t: 'Mmm! Quin plàtan tan bo!', e: '🐵🍌😀' } ],
      quiz: [{ q: 'Què vol la Pepa?', opts: ['🍌', '🍕', '🥛'], a: 0 }, { q: 'On puja la Pepa?', opts: ['🌲', '🚗', '🏠'], a: 0 }] },
    { id: 'ca-story-3', lang: 'ca', level: 2, title: 'El gos i la pilota', cover: '🐶', pages: [
      { t: 'En Pol té un gos que es diu Toc.', e: '👦🐶' }, { t: 'En Toc vol jugar amb la pilota vermella.', e: '🐶🔴' },
      { t: 'La pilota cau a la bassa. Xof!', e: '🔴💦' }, { t: 'En Toc neda i agafa la pilota.', e: '🐶🏊' }, { t: 'Que bé! Ara en Toc està tot moll.', e: '🐶💧😀' } ],
      quiz: [{ q: 'Com es diu el gos?', opts: ['Toc', 'Pol', 'Pepa'], a: 0 }, { q: 'De quin color és la pilota?', opts: ['vermella', 'blava', 'verda'], a: 0 }, { q: 'On cau la pilota?', opts: ['💦', '🌲', '🏠'], a: 0 }] },
    { id: 'ca-story-4', lang: 'ca', level: 2, title: 'La granota cantaire', cover: '🐸', pages: [
      { t: 'Al llac viu una granota molt cantaire.', e: '🐸🏞️' }, { t: 'Cada matí canta: rac, rac, rac!', e: '🐸🎶' },
      { t: 'Un dia es queda sense veu.', e: '🐸😶' }, { t: 'L\'abella li porta una mica de mel.', e: '🐝🍯' }, { t: 'La granota torna a cantar. Gràcies, abella!', e: '🐸🎶🐝' } ],
      quiz: [{ q: 'On viu la granota?', opts: ['🏞️', '🏔️', '🏙️'], a: 0 }, { q: 'Què li porta l\'abella?', opts: ['🍯', '🍎', '🧀'], a: 0 }] },
    { id: 'ca-story-5', lang: 'ca', level: 3, title: 'El drac que tenia fred', cover: '🐉', pages: [
      { t: 'En un castell vivia un drac petit que sempre tenia fred.', e: '🏰🐉🥶' }, { t: 'No sabia treure foc com els altres dracs.', e: '🐉❌🔥' },
      { t: 'L\'Ona li va fer una bufanda de llana de colors.', e: '👧🧣' }, { t: 'El drac va riure tant que li va sortir una flama!', e: '🐉😂🔥' },
      { t: 'Des d\'aquell dia, el drac i l\'Ona són grans amics.', e: '🐉❤️👧' } ],
      quiz: [{ q: 'Què li passava al drac?', opts: ['Tenia fred', 'Tenia son', 'Tenia gana'], a: 0 }, { q: 'Què li va fer l\'Ona?', opts: ['🧣', '🎂', '🚲'], a: 0 }, { q: 'Per què li va sortir foc?', opts: ['Va riure', 'Va menjar', 'Va córrer'], a: 0 }] },
    { id: 'ca-story-6', lang: 'ca', level: 3, title: 'La castanyera i l\'esquirol', cover: '🌰', pages: [
      { t: 'És tardor i al bosc cauen les fulles.', e: '🍂🌳' }, { t: 'Un esquirol busca castanyes per a l\'hivern.', e: '🐿️🌰' },
      { t: 'Troba una castanyera que torra castanyes.', e: '👵🔥🌰' }, { t: 'La castanyera li regala tres castanyes calentes.', e: '🌰🌰🌰' },
      { t: 'L\'esquirol les guarda al seu niu. Quin hivern més bo!', e: '🐿️🪹❄️' } ],
      quiz: [{ q: 'En quina estació passa el conte?', opts: ['A la tardor', 'A l\'estiu', 'A la primavera'], a: 0 }, { q: 'Quantes castanyes li regala?', opts: ['3', '5', '1'], a: 0 }, { q: 'On les guarda?', opts: ['Al niu', 'A la motxilla', 'Al cotxe'], a: 0 }] },
    { id: 'ca-story-7', lang: 'ca', level: 4, title: 'El vaixell de paper', cover: '⛵', pages: [
      { t: 'Un dia de pluja, l\'avi i l\'Ona van fer un vaixell de paper.', e: '👴👧📄' },
      { t: 'Quan va parar de ploure, el van posar a navegar pel rierol.', e: '⛵🏞️' },
      { t: 'El vaixell va passar per sota d\'un pont i al costat d\'un ànec.', e: '🌉🦆' },
      { t: 'De sobte, una fulla gran el va tapar com si fos una vela.', e: '🍃⛵' },
      { t: 'Al final va arribar al llac, on les granotes el van saludar. Bon viatge!', e: '🐸🐸⛵' } ],
      quiz: [{ q: 'Amb qui fa el vaixell l\'Ona?', opts: ['Amb l\'avi', 'Amb la mestra', 'Amb el gos'], a: 0 }, { q: 'De què és el vaixell?', opts: ['De paper', 'De fusta', 'De ferro'], a: 0 }, { q: 'On arriba el vaixell?', opts: ['Al llac', 'Al mar', 'A casa'], a: 0 }] },
    { id: 'ca-story-8', lang: 'ca', level: 5, title: 'La biblioteca màgica', cover: '📚', pages: [
      { t: 'A l\'escola de l\'Ona hi ha una biblioteca plena de llibres de tots els colors.', e: '🏫📚' },
      { t: 'Un dimecres, quan va obrir un llibre de dinosaures, en va sortir un de petit i verd!', e: '📖🦕' },
      { t: 'El dinosaure es deia Teo i volia conèixer el pati de l\'escola.', e: '🦕🛝' },
      { t: 'Van jugar a fet i amagar fins que va sonar el timbre i en Teo va haver de tornar al llibre.', e: '🔔📖' },
      { t: 'Ara, cada vegada que l\'Ona llegeix, sap que dins dels llibres hi ha aventures esperant-la.', e: '👧📚✨' } ],
      quiz: [{ q: 'Quin dia passa la història?', opts: ['Dimecres', 'Diumenge', 'Divendres'], a: 0 }, { q: 'Com es diu el dinosaure?', opts: ['Teo', 'Toc', 'Max'], a: 0 }, { q: 'A què juguen?', opts: ['A fet i amagar', 'A futbol', 'Al parxís'], a: 0 }, { q: 'Què hi ha dins dels llibres?', opts: ['Aventures', 'Galetes', 'Pedres'], a: 0 }] },
  ];

  /** Primera unitat sonora escrita d'una paraula (té en compte els dígrafs inicials). */
  function initial(w) {
    const u = w.toUpperCase();
    for (const d of ['LL', 'NY', 'QU', 'GU']) if (u.startsWith(d)) return d;
    return u.normalize('NFD')[0];
  }
  /** Lletra final escrita (sense accent). */
  function final(w) { const u = w.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); return u[u.length - 1]; }

  // Paraules de cada dia (casa, escola, menjar, roba, joguines) per completar la lletra que falta (I4–I5).
  // Les que no són a `words` porten il·lustració pròpia. lv: 1 = curtes i senzilles, 2 = mitjanes, 3 = llargues.
  const G = (w, e, lv) => ({ w, e, lv });
  const gapWords = [
    G('mama', '👩', 1), G('papa', '👨', 1), G('casa', '🏠', 1), G('sopa', '🍲', 1), G('poma', '🍎', 1), G('pera', '🍐', 1), G('gat', '🐱', 1),
    G('gos', '🐶', 1), G('sol', '☀️', 1), G('pa', '🍞', 1), G('nas', '👃', 1), G('peu', '🦶', 1), G('dit', '☝️', 1), G('ou', '🥚', 1),
    G('moto', '🏍️', 1), G('nena', '👧', 1), G('nen', '👦', 1), G('boca', '👄', 1), G('cama', '🦵', 1), G('dau', '🎲', 1), G('lupa', '🔍', 1),
    G('cadira', '🪑', 2), G('pilota', '⚽', 2), G('sabata', '👞', 2), G('galeta', '🍪', 2), G('sofà', '🛋️', 2),
    G('porta', '🚪', 2), G('tren', '🚂', 2), G('flor', '🌸', 2), G('gelat', '🍦', 2), G('patata', '🥔', 2), G('maleta', '🧳', 2),
    G('dofí', '🐬', 2), G('cotxe', '🚗', 2), G('llit', '🛏️', 2), G('llet', '🥛', 2), G('globus', '🎈', 2), G('regal', '🎁', 2),
    G('sabó', '🧼', 2), G('dutxa', '🚿', 2), G('lluna', '🌙', 2), G('vaca', '🐮', 2), G('cargol', '🐌', 2),
    G('escola', '🏫', 3), G('motxilla', '🎒', 3), G('pastís', '🎂', 3), G('tomàquet', '🍅', 3), G('bicicleta', '🚲', 3), G('xocolata', '🍫', 3),
    G('banyera', '🛁', 3), G('samarreta', '👕', 3), G('papallona', '🦋', 3), G('pastanaga', '🥕', 3), G('cullera', '🥄', 3),
    G('raspall', '🪥', 3), G('macarrons', '🍝', 3), G('taronja', '🍊', 3), G('llibre', '📖', 3),
  ];

  OM.content.catalan = { letters, digraphs, words, gapWords, sentences, stories, initial, final,
    letter(l) { return letters.find((x) => x.l === l); },
    byLevel(max, min) { return words.filter((w) => w.lv <= max && w.lv >= (min || 1)); } };
})();
