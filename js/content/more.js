/* Continguts de la v2.0 per als mons de les lletres, els números i l'anglès:
 * contes nous, rimes, contraris, articles, comprensió lectora, temes nous d'anglès i preposicions.
 * S'afegeixen als continguts existents sense modificar-los. */
(function () {
  'use strict';
  const OM = window.OM;
  const CA = OM.content.catalan, EN = OM.content.english;

  /* ---------- Contes nous en català (parades 43, 47 i 49 del món de les lletres) ---------- */
  CA.stories.push(
    { id: 'ca-story-9', lang: 'ca', level: 3, title: 'L\'eriçó i les abraçades', cover: '🦔', pages: [
      { t: 'Al bosc vivia un eriçó que es deia Pau.', e: '🦔🌲' },
      { t: 'En Pau tenia ganes d\'abraçar els seus amics, però tenia moltes punxes.', e: '🦔🤗' },
      { t: 'El conill i l\'esquirol s\'apartaven una mica: ai, que punxa!', e: '🐰🐿️😬' },
      { t: 'Llavors la tortuga li va donar una idea: una manta tova!', e: '🐢🧶' },
      { t: 'Embolicat amb la manta, en Pau va abraçar tothom. Quina festa!', e: '🦔🧶🤗🎉' } ],
      quiz: [{ q: 'Com es diu l\'eriçó?', opts: ['Pau', 'Toc', 'Teo'], a: 0 }, { q: 'Què tenia ganes de fer en Pau?', opts: ['Abraçar', 'Dormir', 'Córrer'], a: 0 }, { q: 'Què li va donar la tortuga?', opts: ['🧶', '🍎', '🎈'], a: 0 }] },
    { id: 'ca-story-10', lang: 'ca', level: 4, title: 'El globus vermell de la Martina', cover: '🎈', pages: [
      { t: 'La Martina té un globus vermell lligat amb un fil molt llarg.', e: '👧🎈' },
      { t: 'De sobte bufa el vent i el globus s\'escapa cap al cel.', e: '🌬️🎈☁️' },
      { t: 'El globus vola per damunt del parc, del riu i de la muntanya.', e: '🏞️⛰️🎈' },
      { t: 'Un ocell el veu i l\'empeny amb el bec fins a la finestra de l\'avi.', e: '🐦🎈🪟' },
      { t: 'L\'avi torna el globus a la Martina i tots dos riuen molt.', e: '👴🎈👧😄' } ],
      quiz: [{ q: 'De quin color és el globus?', opts: ['Vermell', 'Blau', 'Groc'], a: 0 }, { q: 'Per què s\'escapa el globus?', opts: ['Pel vent', 'Per la pluja', 'Per un gat'], a: 0 }, { q: 'Qui empeny el globus?', opts: ['🐦', '🐶', '🐟'], a: 0 }, { q: 'On arriba el globus?', opts: ['A casa de l\'avi', 'A l\'escola', 'Al mar'], a: 0 }] },
    { id: 'ca-story-11', lang: 'ca', level: 5, title: 'L\'estrella que va caure', cover: '🌟', pages: [
      { t: 'Una nit d\'estiu, l\'Ona va veure una estrella petita que queia del cel.', e: '🌙🌟👧' },
      { t: 'L\'estrella va aterrar al jardí, entre les tomaqueres, i plorava perquè no sabia tornar a casa.', e: '🌟🍅😢' },
      { t: 'L\'Ona i el seu drac van pensar un pla: construirien una escala molt alta.', e: '👧🐲🪜' },
      { t: 'Però l\'escala no arribava, i aleshores el drac va volar amb l\'estrella a l\'esquena.', e: '🐲🌟☁️' },
      { t: 'Des d\'aquella nit, quan l\'Ona mira el cel, una estrella li pica l\'ullet.', e: '⭐😉👧' } ],
      quiz: [{ q: 'Quan passa la història?', opts: ['Una nit d\'estiu', 'Un matí d\'hivern', 'Una tarda de pluja'], a: 0 }, { q: 'On aterra l\'estrella?', opts: ['Al jardí', 'Al teulat', 'A la platja'], a: 0 }, { q: 'Per què plorava l\'estrella?', opts: ['No sabia tornar a casa', 'Tenia gana', 'Tenia fred'], a: 0 }, { q: 'Com torna l\'estrella al cel?', opts: ['Volant amb el drac', 'Amb una escala', 'Amb un coet'], a: 0 }] },
  );

  /* ---------- Lectura ---------- */
  // Paraules amb article (el, la, l', els, les) i il·lustració.
  const A = (w, art, e, pl) => ({ w, art, e, pl });
  const articles = [
    A('gat', 'el', '🐱'), A('casa', 'la', '🏠'), A('pilota', 'la', '⚽'), A('cotxe', 'el', '🚗'), A('poma', 'la', '🍎'), A('sol', 'el', '☀️'), A('lluna', 'la', '🌙'),
    A('ou', 'l\'', '🥚'), A('arbre', 'l\'', '🌳'), A('ànec', 'l\'', '🦆'), A('avió', 'l\'', '✈️'), A('abella', 'l\'', '🐝'), A('estrella', 'l\'', '⭐'), A('ós', 'l\'', '🐻'),
    A('flors', 'les', '🌸🌸'), A('pomes', 'les', '🍎🍎'), A('gats', 'els', '🐱🐱'), A('cotxes', 'els', '🚗🚗'), A('sabates', 'les', '👞👞'), A('llibres', 'els', '📚'), A('peixos', 'els', '🐟🐟'),
    A('vaca', 'la', '🐮'), A('drac', 'el', '🐉'), A('flor', 'la', '🌸'), A('llapis', 'el', '✏️'), A('granota', 'la', '🐸'), A('tren', 'el', '🚂'), A('girafa', 'la', '🦒'),
  ];
  // Singular i plural.
  const plurals = [['gat', 'gats', '🐱'], ['poma', 'pomes', '🍎'], ['flor', 'flors', '🌸'], ['cotxe', 'cotxes', '🚗'], ['peix', 'peixos', '🐟'], ['estrella', 'estrelles', '⭐'], ['globus', 'globus', '🎈'],
    ['ou', 'ous', '🥚'], ['gos', 'gossos', '🐶'], ['llapis', 'llapis', '✏️'], ['arbre', 'arbres', '🌳'], ['casa', 'cases', '🏠'], ['pilota', 'pilotes', '⚽'], ['ocell', 'ocells', '🐦'], ['galeta', 'galetes', '🍪']];
  // Contraris.
  const opposites = [['gran', 'petit', '🐘', '🐭'], ['alt', 'baix', '🦒', '🐢'], ['calent', 'fred', '🔥', '🧊'], ['content', 'trist', '😀', '😢'], ['dia', 'nit', '☀️', '🌙'],
    ['ràpid', 'lent', '🐇', '🐌'], ['ple', 'buit', '🥛', '🫙'], ['obert', 'tancat', '📖', '📕'], ['amunt', 'avall', '⬆️', '⬇️'], ['net', 'brut', '🧼', '💩'],
    ['nou', 'vell', '🆕', '🏚️'], ['llarg', 'curt', '🐍', '🐛'], ['dolç', 'salat', '🍬', '🧂'], ['dur', 'tou', '🪨', '🧸'], ['fort', 'fluix', '💪', '🪶']];
  // Paraules per famílies (per llegir i classificar sense dibuix).
  const families = {
    animals: { ca: 'Animals', e: '🐾', words: ['gat', 'gos', 'vaca', 'mona', 'foca', 'granota', 'ovella', 'conill', 'lleó', 'zebra', 'girafa', 'cavall', 'abella', 'balena'] },
    food: { ca: 'Menjar', e: '🍽️', words: ['poma', 'pera', 'pa', 'sopa', 'mel', 'patata', 'galeta', 'formatge', 'plàtan', 'llet', 'pastís', 'cirera', 'maduixa', 'taronja'] },
    transport: { ca: 'Transports', e: '🛣️', words: ['cotxe', 'tren', 'moto', 'avió', 'barca', 'camió', 'tractor', 'bicicleta', 'autobús', 'coet', 'vaixell', 'helicòpter'] },
    clothes: { ca: 'Roba', e: '👕', words: ['bota', 'sabata', 'gorra', 'bufanda', 'samarreta', 'mitjó', 'jaqueta', 'faldilla', 'pijama', 'guant'] },
    body: { ca: 'Cos', e: '🧍', words: ['mà', 'peu', 'nas', 'boca', 'ull', 'orella', 'cama', 'braç', 'dit', 'dent', 'cap', 'cara'] },
  };
  // Lectura comprensiva: textos curts amb una pregunta.
  const P = (t, e, q, opts) => ({ t, e, q, opts });
  const passages = [
    P('La Laia té un gat negre. El gat dorm al sofà i juga amb una pilota de llana.', '🐈‍⬛🧶', 'De quin color és el gat?', ['Negre', 'Blanc', 'Taronja']),
    P('Avui plou molt. En Jan es posa les botes i agafa el paraigua groc.', '🌧️☂️', 'Què agafa en Jan?', ['El paraigua', 'La pilota', 'La bicicleta']),
    P('A la granja hi ha tres vaques, dos porcs i una gallina que pon ous cada matí.', '🐄🐷🐔', 'Quantes vaques hi ha?', ['Tres', 'Dues', 'Una']),
    P('La Martina fa anys. Té un pastís de xocolata amb sis espelmes.', '🎂🕯️', 'Quants anys fa la Martina?', ['Sis', 'Cinc', 'Set']),
    P('En Pol va a la platja. Fa un castell de sorra i després es banya al mar.', '🏖️🏰', 'Què fa primer en Pol?', ['Un castell de sorra', 'Es banya', 'Menja un gelat']),
    P('L\'esquirol guarda castanyes a l\'arbre perquè a l\'hivern fa fred i no troba menjar.', '🐿️🌰', 'Per què guarda castanyes l\'esquirol?', ['Per a l\'hivern', 'Per jugar', 'Per regalar-les']),
    P('La mestra llegeix un conte de dracs. Tots els nens escolten molt atents.', '🧑‍🏫📖🐉', 'De què és el conte?', ['De dracs', 'De pirates', 'De princeses']),
    P('Al matí, l\'Ona es renta les dents, es vesteix i esmorza llet amb galetes.', '🪥👕🥛', 'Què esmorza l\'Ona?', ['Llet amb galetes', 'Una poma', 'Pa amb tomàquet']),
    P('El tren surt a les nou. La iaia arriba tard i el tren ja ha marxat.', '🚂👵', 'Per què la iaia perd el tren?', ['Arriba tard', 'No té bitllet', 'Plou molt']),
    P('A la tardor les fulles es tornen grogues i vermelles i cauen dels arbres.', '🍂🍁', 'Quan cauen les fulles?', ['A la tardor', 'A l\'estiu', 'A la primavera']),
    P('En Max ha perdut la seva tortuga. La troba amagada sota el llit, menjant enciam.', '🐢🛏️🥬', 'On és la tortuga?', ['Sota el llit', 'Al jardí', 'A la cuina']),
    P('La lluna surt de nit. Algunes nits és rodona i altres nits sembla un plàtan.', '🌕🌙', 'Quan surt la lluna?', ['De nit', 'Al migdia', 'Al matí']),
  ];

  /* ---------- Anglès: temes nous i preposicions ---------- */
  const w = (en, ca, e) => ({ en, ca, e });
  EN.themes.push(
    { id: 'toys', ca: 'Joguines', icon: '🧸', intro: '', words: [w('ball', 'pilota', '⚽'), w('doll', 'nina', '🪆'), w('teddy bear', 'ós de peluix', '🧸'), w('kite', 'estel', '🪁'), w('blocks', 'blocs', '🧱'),
      w('puzzle', 'trencaclosques', '🧩'), w('yo-yo', 'io-io', '🪀'), w('robot', 'robot', '🤖'), w('drum', 'tambor', '🥁'), w('balloon', 'globus', '🎈'), w('train set', 'tren de joguina', '🚂'), w('crayons', 'ceres', '🖍️'), w('dice', 'daus', '🎲')],
      sentences: [{ en: 'I play with my ball.', e: '⚽' }, { en: 'The teddy bear is soft.', e: '🧸' }, { en: 'My kite flies high.', e: '🪁' }, { en: 'Let\'s build with blocks!', e: '🧱' }] },
    { id: 'nature', ca: 'Natura', icon: '🌻', intro: '', words: [w('tree', 'arbre', '🌳'), w('flower', 'flor', '🌸'), w('sun', 'sol', '☀️'), w('moon', 'lluna', '🌙'), w('star', 'estrella', '⭐'),
      w('cloud', 'núvol', '☁️'), w('rain', 'pluja', '🌧️'), w('leaf', 'fulla', '🍃'), w('mountain', 'muntanya', '⛰️'), w('river', 'riu', '🏞️'), w('beach', 'platja', '🏖️'), w('rainbow', 'arc de Sant Martí', '🌈'), w('rock', 'roca', '🪨')],
      sentences: [{ en: 'The sun is hot.', e: '☀️' }, { en: 'I see a rainbow.', e: '🌈' }, { en: 'The flower is pretty.', e: '🌸' }, { en: 'There are stars in the sky.', e: '⭐' }] },
    { id: 'jobs', ca: 'Oficis', icon: '👩‍🚒', intro: '', words: [w('doctor', 'metgessa', '🧑‍⚕️'), w('firefighter', 'bomber', '🧑‍🚒'), w('police officer', 'policia', '👮'), w('teacher', 'mestra', '🧑‍🏫'), w('cook', 'cuiner', '🧑‍🍳'),
      w('farmer', 'pagès', '🧑‍🌾'), w('pilot', 'pilot', '🧑‍✈️'), w('artist', 'artista', '🧑‍🎨'), w('astronaut', 'astronauta', '🧑‍🚀'), w('singer', 'cantant', '🧑‍🎤'), w('mechanic', 'mecànic', '🧑‍🔧'), w('scientist', 'científica', '🧑‍🔬')],
      sentences: [{ en: 'The doctor helps sick people.', e: '🧑‍⚕️' }, { en: 'The firefighter drives a fire truck.', e: '🧑‍🚒🚒' }, { en: 'The cook makes soup.', e: '🧑‍🍳🍲' }, { en: 'The astronaut goes to space.', e: '🧑‍🚀🚀' }] },
  );
  const enOpposites = [['big', 'small', '🐘', '🐭'], ['hot', 'cold', '🔥', '🧊'], ['happy', 'sad', '😀', '😢'], ['day', 'night', '☀️', '🌙'], ['fast', 'slow', '🐇', '🐌'],
    ['up', 'down', '⬆️', '⬇️'], ['tall', 'short', '🦒', '🐢'], ['open', 'closed', '📖', '📕'], ['full', 'empty', '🥛', '🫙'], ['old', 'new', '🏚️', '🆕'], ['wet', 'dry', '💦', '🏜️'], ['loud', 'quiet', '📢', '🤫']];
  const prepositions = [
    { id: 'in', en: 'in', ca: 'dins' }, { id: 'on', en: 'on', ca: 'a sobre' }, { id: 'under', en: 'under', ca: 'a sota' },
    { id: 'next', en: 'next to', ca: 'al costat' }, { id: 'behind', en: 'behind', ca: 'darrere' },
  ];
  const prepThings = [{ e: '🐱', en: 'cat' }, { e: '🐶', en: 'dog' }, { e: '⚽', en: 'ball' }, { e: '🧸', en: 'teddy bear' }, { e: '🐭', en: 'mouse' }, { e: '🍎', en: 'apple' }];
  const prepPlaces = [{ e: '📦', en: 'box' }, { e: '🛏️', en: 'bed' }, { e: '🪑', en: 'chair' }, { e: '🧺', en: 'basket' }];

  OM.content.more = { articles, plurals, opposites, families, passages, enOpposites, prepositions, prepThings, prepPlaces };
})();
