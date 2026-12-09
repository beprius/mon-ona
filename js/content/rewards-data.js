/* Dades de les recompenses de la v2.13 (dades pures): constel·lacions del cel d'estrelles, criatures dels ous,
 * cartes col·leccionables (3r–6è) i icones dels premis pactats amb els pares. Els identificadors no s'han de canviar mai
 * (es desen al progrés). */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  /* Constel·lacions: s'encenen quan el total d'estrelles guanyades arriba a `stars`. `lines` són traços (polilínies)
   * en una caixa de 0–100; cada vèrtex és una estrella del dibuix. */
  const SKY = [
    { id: 'snail', stars: 20, icon: '🐌', ca: 'El cargol', en: 'The snail', lines: [[[50, 50], [60, 45], [62, 58], [48, 64], [36, 52], [42, 36], [62, 32], [76, 48], [72, 70]], [[8, 72], [72, 70], [94, 72], [98, 58]]] },
    { id: 'fish', stars: 50, icon: '🐟', ca: 'El peix', en: 'The fish', lines: [[[10, 50], [35, 30], [70, 38], [85, 50], [70, 62], [35, 70], [10, 50]], [[85, 50], [100, 32], [100, 68], [85, 50]]] },
    { id: 'boat', stars: 90, icon: '⛵', ca: 'La barca', en: 'The boat', lines: [[[8, 62], [92, 62], [76, 82], [24, 82], [8, 62]], [[50, 62], [50, 8]], [[50, 14], [82, 56], [50, 56]]] },
    { id: 'cat', stars: 140, icon: '🐱', ca: 'El gat', en: 'The cat', lines: [[[28, 44], [36, 14], [50, 32], [64, 14], [72, 44], [66, 66], [34, 66], [28, 44]], [[66, 66], [88, 80], [96, 62]]] },
    { id: 'rocket', stars: 200, icon: '🚀', ca: 'El coet', en: 'The rocket', lines: [[[50, 4], [64, 28], [64, 68], [50, 78], [36, 68], [36, 28], [50, 4]], [[36, 58], [20, 86], [36, 76]], [[64, 58], [80, 86], [64, 76]]] },
    { id: 'whale', stars: 280, icon: '🐳', ca: 'La balena', en: 'The whale', lines: [[[5, 56], [20, 36], [55, 30], [80, 44], [86, 60], [60, 72], [20, 70], [5, 56]], [[86, 60], [100, 44]], [[86, 60], [98, 74]], [[32, 32], [26, 12]], [[32, 32], [40, 12]]] },
    { id: 'dragon', stars: 380, icon: '🐉', ca: 'El drac', en: 'The dragon', lines: [[[6, 62], [24, 42], [40, 46], [56, 36], [70, 46], [86, 40], [98, 56], [82, 62], [64, 72], [40, 72], [6, 62]], [[40, 46], [46, 12], [62, 36]]] },
    { id: 'crown', stars: 500, icon: '👑', ca: 'La corona', en: 'The crown', lines: [[[10, 82], [10, 40], [30, 62], [50, 22], [70, 62], [90, 40], [90, 82], [10, 82]]] },
    { id: 'butterfly', stars: 650, icon: '🦋', ca: 'La papallona', en: 'The butterfly', lines: [[[50, 50], [20, 18], [8, 50], [24, 82], [50, 50]], [[50, 50], [80, 18], [92, 50], [76, 82], [50, 50]], [[50, 50], [42, 24]], [[50, 50], [58, 24]]] },
    { id: 'castle', stars: 850, icon: '🏰', ca: 'El castell', en: 'The castle', lines: [[[10, 92], [10, 42], [26, 42], [26, 56], [40, 56], [40, 32], [60, 32], [60, 56], [74, 56], [74, 42], [90, 42], [90, 92], [10, 92]], [[50, 32], [50, 8], [64, 14], [50, 20]]] },
  ];

  /* Criatures que surten dels ous (viuen a la casa). [icona, nom amb article, name with article, color de l'ou] */
  const CREATURES = [
    ['🐣', 'un pollet', 'a chick', '#ffe066'], ['🐰', 'un conill', 'a bunny', '#ffc9de'], ['🐢', 'una tortuga', 'a turtle', '#8ce99a'],
    ['🦔', 'un eriçó', 'a hedgehog', '#e0c097'], ['🐧', 'un pingüí', 'a penguin', '#a5d8ff'], ['🦊', 'una guineu', 'a fox', '#ffa94d'],
    ['🐼', 'un panda', 'a panda', '#e9ecef'], ['🐨', 'un coala', 'a koala', '#ced4da'], ['🦉', 'un mussol', 'an owl', '#d2b48c'],
    ['🦋', 'una papallona', 'a butterfly', '#d0bfff'], ['🐙', 'un pop', 'an octopus', '#ff8787'], ['🦕', 'un dinosaure', 'a dinosaur', '#69db7c'],
    ['🦄', 'un unicorn', 'a unicorn', '#fcc2d7'], ['🐲', 'un dragonet', 'a baby dragon', '#63e6be'], ['🦜', 'un lloro', 'a parrot', '#74c0fc'],
    ['🦦', 'una llúdriga', 'an otter', '#b197fc'],
  ].map(([icon, ca, en, egg], i) => ({ id: 'cr' + i, icon, ca, en, egg }));

  /* Cartes col·leccionables (cursos de 3r a 6è): una curiositat en català i en anglès. */
  const C = (id, icon, cat, ca, en, fca, fen) => ({ id, icon, cat, ca, en, fca, fen });
  const CARDS = [
    C('octopus', '🐙', 'animals', 'El pop', 'The octopus', 'Té tres cors i la sang blava.', 'It has three hearts and blue blood.'),
    C('hummingbird', '🐦', 'animals', 'El colibrí', 'The hummingbird', 'És l\'únic ocell que pot volar enrere.', 'It is the only bird that can fly backward.'),
    C('bluewhale', '🐋', 'animals', 'La balena blava', 'The blue whale', 'És l\'animal més gran que ha existit mai.', 'It is the largest animal that has ever lived.'),
    C('cheetah', '🐆', 'animals', 'El guepard', 'The cheetah', 'És l\'animal de terra més ràpid: pot córrer a uns 100 km/h.', 'It is the fastest land animal: it can run about 60 miles per hour.'),
    C('penguin', '🐧', 'animals', 'El pingüí emperador', 'The emperor penguin', 'El pare cova l\'ou damunt les potes durant l\'hivern de l\'Antàrtida.', 'The father keeps the egg warm on his feet during the Antarctic winter.'),
    C('polarbear', '🐻‍❄️', 'animals', 'L\'ós polar', 'The polar bear', 'Sota el pelatge blanc, té la pell negra.', 'Under its white fur, its skin is black.'),
    C('ant', '🐜', 'animals', 'La formiga', 'The ant', 'Pot aixecar molts cops el seu propi pes.', 'It can lift many times its own weight.'),
    C('giraffe', '🦒', 'animals', 'La girafa', 'The giraffe', 'Té set vèrtebres al coll, les mateixes que nosaltres.', 'It has seven bones in its neck, the same as we do.'),
    C('starfish', '⭐', 'animals', 'L\'estrella de mar', 'The sea star', 'Si perd un braç, li torna a créixer.', 'If it loses an arm, it can grow it back.'),
    C('bat', '🦇', 'animals', 'El ratpenat', 'The bat', 'És l\'únic mamífer que pot volar de debò.', 'It is the only mammal that can really fly.'),
    C('sun', '☀️', 'space', 'El Sol', 'The Sun', 'És una estrella. Hi cabrien més d\'un milió de Terres.', 'It is a star. More than a million Earths could fit inside it.'),
    C('moon', '🌙', 'space', 'La Lluna', 'The Moon', 'Dotze persones hi han caminat.', 'Twelve people have walked on it.'),
    C('jupiter', '🪐', 'space', 'Júpiter', 'Jupiter', 'És el planeta més gran del sistema solar.', 'It is the biggest planet in the solar system.'),
    C('saturn', '💫', 'space', 'Els anells de Saturn', 'Saturn\'s rings', 'Són fets de trossos de gel i de roca.', 'They are made of pieces of ice and rock.'),
    C('mars', '🔴', 'space', 'Mart', 'Mars', 'És vermell perquè el seu terra té òxid de ferro, com el rovell.', 'It is red because its ground has iron oxide, like rust.'),
    C('milkyway', '🌌', 'space', 'La Via Làctia', 'The Milky Way', 'La nostra galàxia té milers de milions d\'estrelles.', 'Our galaxy has billions of stars.'),
    C('wheel', '🛞', 'science', 'La roda', 'The wheel', 'Es va inventar fa uns 5.500 anys.', 'It was invented about 5,500 years ago.'),
    C('printing', '📜', 'science', 'La impremta', 'The printing press', 'Cap al 1450, Gutenberg en va fer una amb lletres mòbils.', 'Around 1450, Gutenberg built one with movable letters.'),
    C('water', '💧', 'science', 'L\'aigua', 'Water', 'Bull a 100 graus i es glaça a 0 graus.', 'It boils at 212 degrees Fahrenheit and freezes at 32.'),
    C('lightning', '⚡', 'science', 'El llamp', 'Lightning', 'És més calent que la superfície del Sol.', 'It is hotter than the surface of the Sun.'),
    C('rainbow', '🌈', 'science', 'L\'arc de Sant Martí', 'The rainbow', 'Surt quan la llum del sol travessa gotes d\'aigua i es separa en colors.', 'It appears when sunlight goes through water drops and splits into colors.'),
    C('heart', '❤️', 'science', 'El cor', 'The heart', 'Batega unes cent mil vegades cada dia.', 'It beats about one hundred thousand times a day.'),
    C('bones', '🦴', 'science', 'Els ossos', 'Bones', 'Una persona adulta en té 206.', 'A grown-up has 206 bones.'),
    C('sagrada', '⛪', 'places', 'La Sagrada Família', 'The Sagrada Família', 'Antoni Gaudí s\'hi va dedicar des del 1883 fins al final de la seva vida.', 'Antoni Gaudí worked on it from 1883 until the end of his life.'),
    C('montserrat', '⛰️', 'places', 'Montserrat', 'Montserrat', 'Les seves roques són de conglomerat: còdols i sorra enganxats.', 'Its rocks are conglomerate: pebbles and sand stuck together.'),
    C('ebre', '🦩', 'places', 'El delta de l\'Ebre', 'The Ebro Delta', 'Hi ha camps d\'arròs i moltes aus, com els flamencs.', 'It has rice fields and many birds, like flamingos.'),
    C('estats', '🏔️', 'places', 'La Pica d\'Estats', 'Pica d\'Estats', 'És el cim més alt de Catalunya: 3.143 metres.', 'It is the highest peak in Catalonia: 3,143 meters.'),
    C('everest', '🗻', 'places', 'L\'Everest', 'Mount Everest', 'És la muntanya més alta del món: 8.849 metres.', 'It is the highest mountain in the world: 8,849 meters.'),
    C('amazon', '🌳', 'places', 'L\'Amazònia', 'The Amazon', 'És la selva tropical més gran del món.', 'It is the largest rainforest in the world.'),
    C('sahara', '🏜️', 'places', 'El Sàhara', 'The Sahara', 'És el desert calent més gran del món.', 'It is the largest hot desert in the world.'),
    C('miro', '🎨', 'art', 'Joan Miró', 'Joan Miró', 'Pintava estrelles, llunes i ocells amb colors vius.', 'He painted stars, moons and birds in bright colors.'),
    C('mozart', '🎹', 'art', 'Mozart', 'Mozart', 'Ja componia música quan tenia cinc anys.', 'He was already writing music when he was five.'),
    C('castellers', '🤸', 'art', 'Els castellers', 'Human towers', 'Els castells són Patrimoni de la Humanitat des del 2010.', 'Human towers have been World Heritage since 2010.'),
  ];

  const GOAL_EMOJI = ['🎁', '🛝', '🍦', '🎬', '📚', '🧸', '🎨', '🚲', '🏊', '🍕', '🎡', '🌳', '🎮', '🍿'];

  OM.content.rewards = { SKY, CREATURES, CARDS, GOAL_EMOJI };
})();
