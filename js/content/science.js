/* Continguts del món de la ciència (v2.6, I5–2n): coneixement del medi natural del cicle inicial
 * (Decret 175/2022: éssers vius, plantes, animals, cos humà i sentits, materials i propietats, l'aigua,
 * el temps i les estacions, màquines i eines, sostenibilitat). Dades pures; els exercicis són a js/engine/gen-sci.js.
 * Cada element: emoji (e), text català (ca) i anglès americà (en). */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};
  const I = (e, ca, en, x) => Object.assign({ e, ca, en }, x || {});

  // Viu o no viu (alive: és un ésser viu)
  const living = [
    I('🐶', 'un gos', 'a dog', { alive: 1 }), I('🌳', 'un arbre', 'a tree', { alive: 1 }), I('🐟', 'un peix', 'a fish', { alive: 1 }), I('🌻', 'un gira-sol', 'a sunflower', { alive: 1 }),
    I('🐞', 'una marieta', 'a ladybug', { alive: 1 }), I('🧒', 'un infant', 'a child', { alive: 1 }), I('🍄', 'un bolet', 'a mushroom', { alive: 1 }), I('🐦', 'un ocell', 'a bird', { alive: 1 }),
    I('🌵', 'un cactus', 'a cactus', { alive: 1 }), I('🐌', 'un cargol', 'a snail', { alive: 1 }), I('🐴', 'un cavall', 'a horse', { alive: 1 }), I('🌿', 'una herba', 'a plant', { alive: 1 }),
    I('🪨', 'una pedra', 'a rock', { alive: 0 }), I('🚗', 'un cotxe', 'a car', { alive: 0 }), I('⚽', 'una pilota', 'a ball', { alive: 0 }), I('🪑', 'una cadira', 'a chair', { alive: 0 }),
    I('☁️', 'un núvol', 'a cloud', { alive: 0 }), I('🧸', 'un ós de peluix', 'a teddy bear', { alive: 0 }), I('🤖', 'un robot', 'a robot', { alive: 0 }), I('📱', 'un mòbil', 'a phone', { alive: 0 }),
    I('🏠', 'una casa', 'a house', { alive: 0 }), I('✏️', 'un llapis', 'a pencil', { alive: 0 }), I('💧', 'una gota d\'aigua', 'a drop of water', { alive: 0 }), I('🔥', 'el foc', 'fire', { alive: 0 }),
  ];

  // Animals: com es mouen (move), de què tenen el cos cobert (skin), què mengen (food), com neixen (egg: neixen d'un ou)
  const animals = [
    I('🐶', 'el gos', 'the dog', { move: 'walk', skin: 'fur', food: 'omni', egg: 0 }), I('🐱', 'el gat', 'the cat', { move: 'walk', skin: 'fur', food: 'meat', egg: 0 }),
    I('🐄', 'la vaca', 'the cow', { move: 'walk', skin: 'fur', food: 'plant', egg: 0 }), I('🐴', 'el cavall', 'the horse', { move: 'walk', skin: 'fur', food: 'plant', egg: 0 }),
    I('🐰', 'el conill', 'the rabbit', { move: 'walk', skin: 'fur', food: 'plant', egg: 0 }), I('🦁', 'el lleó', 'the lion', { move: 'walk', skin: 'fur', food: 'meat', egg: 0 }),
    I('🐑', 'l\'ovella', 'the sheep', { move: 'walk', skin: 'fur', food: 'plant', egg: 0 }), I('🐻', 'l\'ós', 'the bear', { move: 'walk', skin: 'fur', food: 'omni', egg: 0 }),
    I('🐔', 'la gallina', 'the hen', { move: 'walk', skin: 'feathers', food: 'omni', egg: 1 }), I('🦆', 'l\'ànec', 'the duck', { move: 'swim', skin: 'feathers', food: 'omni', egg: 1 }),
    I('🦅', 'l\'àguila', 'the eagle', { move: 'fly', skin: 'feathers', food: 'meat', egg: 1 }), I('🐦', 'l\'ocell', 'the bird', { move: 'fly', skin: 'feathers', food: 'omni', egg: 1 }),
    I('🦉', 'el mussol', 'the owl', { move: 'fly', skin: 'feathers', food: 'meat', egg: 1 }), I('🐟', 'el peix', 'the fish', { move: 'swim', skin: 'scales', food: 'omni', egg: 1 }),
    I('🦈', 'el tauró', 'the shark', { move: 'swim', skin: 'scales', food: 'meat', egg: 1 }), I('🐍', 'la serp', 'the snake', { move: 'crawl', skin: 'scales', food: 'meat', egg: 1 }),
    I('🐊', 'el cocodril', 'the crocodile', { move: 'swim', skin: 'scales', food: 'meat', egg: 1 }), I('🐢', 'la tortuga', 'the turtle', { move: 'walk', skin: 'scales', food: 'omni', egg: 1 }),
    I('🐌', 'el cargol', 'the snail', { move: 'crawl', food: 'plant', egg: 1 }), I('🐛', 'l\'eruga', 'the caterpillar', { move: 'crawl', food: 'plant', egg: 1 }),
    I('🦋', 'la papallona', 'the butterfly', { move: 'fly', food: 'plant', egg: 1 }), I('🐝', 'l\'abella', 'the bee', { move: 'fly', food: 'plant', egg: 1 }),
    I('🐬', 'el dofí', 'the dolphin', { move: 'swim', food: 'meat', egg: 0 }), I('🐭', 'el ratolí', 'the mouse', { move: 'walk', skin: 'fur', food: 'omni', egg: 0 }),
  ];
  const moves = { walk: ['🦶', 'Camina', 'Walks'], fly: ['🪶', 'Vola', 'Flies'], swim: ['🌊', 'Neda', 'Swims'], crawl: ['〰️', 'S\'arrossega', 'Crawls'] };
  const skins = { fur: ['🧶', 'Pèl', 'Fur'], feathers: ['🪶', 'Plomes', 'Feathers'], scales: ['🔷', 'Escates', 'Scales'] };
  const foods = { plant: ['🥬', 'Plantes', 'Plants'], meat: ['🍖', 'Altres animals', 'Other animals'], omni: ['🍽️', 'De tot', 'Everything'] };

  // Parts de la planta (per a l'SVG de gen-sci)
  const plantParts = [
    I('root', 'l\'arrel', 'the root', { job: ['Agafa l\'aigua de la terra.', 'It takes water from the soil.'] }),
    I('stem', 'la tija', 'the stem', { job: ['Aguanta la planta i porta l\'aigua a les fulles.', 'It holds the plant up and carries water to the leaves.'] }),
    I('leaf', 'la fulla', 'the leaf', { job: ['Fa l\'aliment de la planta amb la llum del sol.', 'It makes food for the plant with sunlight.'] }),
    I('flower', 'la flor', 'the flower', { job: ['D\'aquí sortiran les llavors i el fruit.', 'Seeds and fruit will come from here.'] }),
    I('fruit', 'el fruit', 'the fruit', { job: ['Guarda les llavors a dins.', 'It keeps the seeds inside.'] }),
  ];
  // Què necessita una planta per créixer (need)
  const plantNeeds = [
    I('💧', 'aigua', 'water', { need: 1 }), I('☀️', 'llum', 'light', { need: 1 }), I('🟫', 'terra', 'soil', { need: 1 }), I('🌬️', 'aire', 'air', { need: 1 }),
    I('🍫', 'xocolata', 'chocolate', { need: 0 }), I('📺', 'televisió', 'TV', { need: 0 }), I('🧸', 'joguines', 'toys', { need: 0 }), I('🥤', 'refresc', 'soda', { need: 0 }), I('👟', 'sabates', 'shoes', { need: 0 }),
  ];

  // Els sentits i què fem amb cada un
  const senses = [
    I('👀', 'la vista', 'sight', { org: ['els ulls', 'the eyes'], acts: [['🌈', 'veure l\'arc de Sant Martí', 'see a rainbow'], ['📖', 'mirar un conte', 'look at a book'], ['🚦', 'veure el semàfor', 'see the traffic light']] }),
    I('👂', 'l\'oïda', 'hearing', { org: ['les orelles', 'the ears'], acts: [['🎵', 'escoltar música', 'listen to music'], ['🔔', 'sentir el timbre', 'hear the bell'], ['🐶', 'sentir el gos com borda', 'hear the dog bark']] }),
    I('👃', 'l\'olfacte', 'smell', { org: ['el nas', 'the nose'], acts: [['🌹', 'olorar una flor', 'smell a flower'], ['🍞', 'notar l\'olor del pa calent', 'smell warm bread'], ['🧄', 'olorar un all', 'smell garlic']] }),
    I('👅', 'el gust', 'taste', { org: ['la llengua', 'the tongue'], acts: [['🍋', 'notar que la llimona és àcida', 'taste that a lemon is sour'], ['🍯', 'tastar la mel dolça', 'taste sweet honey'], ['🍦', 'tastar un gelat', 'taste ice cream']] }),
    I('✋', 'el tacte', 'touch', { org: ['la pell', 'the skin'], acts: [['🧊', 'notar que el gel és fred', 'feel that ice is cold'], ['🐑', 'tocar la llana suau', 'touch soft wool'], ['🌵', 'notar que el cactus punxa', 'feel that a cactus is prickly']] }),
  ];

  // Cicles de vida (per ordenar)
  const cycles = [
    { ca: 'la papallona', en: 'the butterfly', steps: [I('🥚', 'ou', 'egg'), I('🐛', 'eruga', 'caterpillar'), I('🫘', 'crisàlide', 'chrysalis'), I('🦋', 'papallona', 'butterfly')] },
    { ca: 'la gallina', en: 'the hen', steps: [I('🥚', 'ou', 'egg'), I('🐣', 'pollet que surt de l\'ou', 'chick hatching'), I('🐥', 'pollet', 'chick'), I('🐔', 'gallina', 'hen')] },
    { ca: 'la planta', en: 'the plant', steps: [I('🫘', 'llavor', 'seed'), I('🌱', 'brot', 'sprout'), I('🪴', 'planta', 'plant'), I('🌻', 'flor', 'flower')] },
    { ca: 'la granota', en: 'the frog', steps: [I('🫧', 'ous a l\'aigua', 'eggs in the water'), I('〰️', 'capgròs', 'tadpole'), I('🐸', 'granota petita', 'froglet'), I('🐸', 'granota', 'frog')] },
    { ca: 'les persones', en: 'people', steps: [I('👶', 'nadó', 'baby'), I('🧒', 'infant', 'child'), I('🧑', 'adult', 'adult'), I('👵', 'gran', 'older person')] },
    { ca: 'la poma', en: 'the apple', steps: [I('🌸', 'flor del pomer', 'apple blossom'), I('🍏', 'poma petita i verda', 'small green apple'), I('🍎', 'poma madura', 'ripe apple'), I('🫘', 'llavors per plantar', 'seeds to plant')] },
  ];

  // Estacions i temps
  const seasons = [
    I('🌸', 'la primavera', 'spring', { things: [['🌷', 'surten les flors', 'flowers bloom'], ['🐝', 'les abelles van de flor en flor', 'bees go from flower to flower'], ['🐣', 'neixen molts animals', 'many animals are born']] }),
    I('☀️', 'l\'estiu', 'summer', { things: [['🏖️', 'anem a la platja', 'we go to the beach'], ['🍉', 'mengem síndria', 'we eat watermelon'], ['🩳', 'portem roba curta', 'we wear shorts']] }),
    I('🍂', 'la tardor', 'fall', { things: [['🍁', 'cauen les fulles', 'leaves fall'], ['🌰', 'mengem castanyes', 'we eat chestnuts'], ['🍄', 'surten bolets', 'mushrooms come out']] }),
    I('❄️', 'l\'hivern', 'winter', { things: [['⛄', 'fem ninots de neu', 'we build snowmen'], ['🧣', 'portem bufanda', 'we wear a scarf'], ['🧤', 'portem guants', 'we wear gloves']] }),
  ];
  const weather = [
    I('☀️', 'Fa sol', 'It is sunny', { wear: ['🕶️', 'ulleres de sol', 'sunglasses'] }), I('🌧️', 'Plou', 'It is raining', { wear: ['☂️', 'paraigua', 'umbrella'] }),
    I('❄️', 'Neva', 'It is snowing', { wear: ['🧤', 'guants', 'gloves'] }), I('🌬️', 'Fa vent', 'It is windy', { wear: ['🪁', 'un estel', 'a kite'] }),
    I('⛈️', 'Hi ha tempesta', 'There is a storm', { wear: ['🏠', 'quedar-nos a casa', 'staying home'] }), I('☁️', 'Està ennuvolat', 'It is cloudy', { wear: ['🧥', 'jaqueta', 'jacket'] }),
  ];
  const dayNight = [
    I('🌞', 'de dia', 'in the daytime', { items: [['🏫', 'anar a l\'escola', 'going to school'], ['🌻', 'els gira-sols miren el sol', 'sunflowers face the sun'], ['🐓', 'el gall canta al matí', 'the rooster crows in the morning'], ['🍽️', 'dinar', 'eating lunch']] }),
    I('🌙', 'de nit', 'at night', { items: [['⭐', 'surten les estrelles', 'the stars come out'], ['🦉', 'el mussol caça', 'the owl hunts'], ['🛏️', 'dormir', 'sleeping'], ['🦇', 'surten els ratpenats', 'bats come out']] }),
  ];

  // Materials (mat) i propietats: sura (float), l'imant l'atrau (mag), transparent (see)
  const mats = { wood: ['🪵', 'fusta', 'wood'], metal: ['🔩', 'metall', 'metal'], plastic: ['🧴', 'plàstic', 'plastic'], glass: ['🫙', 'vidre', 'glass'], paper: ['📄', 'paper', 'paper'], cloth: ['🧵', 'roba', 'fabric'] };
  const objects = [
    I('🪑', 'una cadira de fusta', 'a wooden chair', { mat: 'wood', float: 1 }), I('🥢', 'uns bastonets', 'chopsticks', { mat: 'wood', float: 1 }), I('✏️', 'un llapis', 'a pencil', { mat: 'wood', float: 1 }),
    I('🔑', 'una clau', 'a key', { mat: 'metal', float: 0, mag: 1 }), I('📎', 'un clip', 'a paper clip', { mat: 'metal', float: 0, mag: 1 }), I('🥄', 'una cullera de metall', 'a metal spoon', { mat: 'metal', float: 0, mag: 1 }), I('🪙', 'una moneda', 'a coin', { mat: 'metal', float: 0, mag: 0 }),
    I('🧴', 'una ampolla de plàstic', 'a plastic bottle', { mat: 'plastic', float: 1 }), I('🪣', 'una galleda', 'a bucket', { mat: 'plastic', float: 1 }), I('🦆', 'un ànec de goma', 'a rubber duck', { mat: 'plastic', float: 1 }),
    I('🥛', 'un got de vidre', 'a glass', { mat: 'glass', float: 0, see: 1 }), I('🫙', 'un pot de vidre', 'a glass jar', { mat: 'glass', float: 0, see: 1 }), I('🪟', 'una finestra', 'a window', { mat: 'glass', see: 1 }),
    I('📰', 'un diari', 'a newspaper', { mat: 'paper', float: 1 }), I('📦', 'una capsa de cartró', 'a cardboard box', { mat: 'paper', float: 1 }), I('📚', 'un llibre', 'a book', { mat: 'paper' }),
    I('👕', 'una samarreta', 'a T-shirt', { mat: 'cloth' }), I('🧦', 'uns mitjons', 'socks', { mat: 'cloth' }), I('🧣', 'una bufanda', 'a scarf', { mat: 'cloth' }),
    I('🪨', 'una pedra', 'a rock', { float: 0, mag: 0 }), I('🍎', 'una poma', 'an apple', { float: 1, mag: 0 }), I('🧽', 'una esponja', 'a sponge', { float: 1, mag: 0 }),
    I('🔨', 'un martell', 'a hammer', { mat: 'metal', float: 0, mag: 1 }), I('🧸', 'un ós de peluix', 'a teddy bear', { mat: 'cloth', mag: 0 }),
  ];

  // Reciclatge: groc (envasos), blau (paper i cartró), verd (vidre), marró (orgànic)
  const bins = { yellow: ['🟨', 'Groc: envasos', 'Yellow: packaging', '#facc15'], blue: ['🟦', 'Blau: paper', 'Blue: paper', '#3b82f6'], green: ['🟩', 'Verd: vidre', 'Green: glass', '#22c55e'], brown: ['🟫', 'Marró: orgànic', 'Brown: food scraps', '#92400e'] };
  const waste = [
    I('🧴', 'una ampolla de plàstic', 'a plastic bottle', { bin: 'yellow' }), I('🥫', 'una llauna', 'a can', { bin: 'yellow' }), I('🧃', 'un suc de cartró', 'a juice box', { bin: 'yellow' }), I('🛍️', 'una bossa de plàstic', 'a plastic bag', { bin: 'yellow' }),
    I('📰', 'un diari', 'a newspaper', { bin: 'blue' }), I('📦', 'una capsa de cartró', 'a cardboard box', { bin: 'blue' }), I('✉️', 'un sobre', 'an envelope', { bin: 'blue' }), I('📄', 'un full de paper', 'a sheet of paper', { bin: 'blue' }),
    I('🍾', 'una ampolla de vidre', 'a glass bottle', { bin: 'green' }), I('🫙', 'un pot de vidre', 'a glass jar', { bin: 'green' }), I('🍷', 'una ampolla de vi', 'a wine bottle', { bin: 'green' }),
    I('🍌', 'una pell de plàtan', 'a banana peel', { bin: 'brown' }), I('🍎', 'un tros de poma', 'an apple core', { bin: 'brown' }), I('🥚', 'una closca d\'ou', 'an eggshell', { bin: 'brown' }), I('🍂', 'fulles seques', 'dry leaves', { bin: 'brown' }),
  ];

  // L'aigua: sòlid, líquid i gas
  const states = { solid: ['🧊', 'Sòlid', 'Solid'], liquid: ['💧', 'Líquid', 'Liquid'], gas: ['♨️', 'Gas', 'Gas'] };
  const water = [
    I('🧊', 'un glaçó', 'an ice cube', { st: 'solid' }), I('⛄', 'un ninot de neu', 'a snowman', { st: 'solid' }), I('❄️', 'la neu', 'snow', { st: 'solid' }), I('🏔️', 'el gel de la muntanya', 'mountain ice', { st: 'solid' }),
    I('🚰', 'l\'aigua de l\'aixeta', 'tap water', { st: 'liquid' }), I('🌧️', 'la pluja', 'rain', { st: 'liquid' }), I('🌊', 'el mar', 'the sea', { st: 'liquid' }), I('🥛', 'un got d\'aigua', 'a glass of water', { st: 'liquid' }),
    I('♨️', 'el vapor de l\'olla', 'steam from a pot', { st: 'gas' }), I('🫖', 'el vapor de la tetera', 'steam from a kettle', { st: 'gas' }), I('🌫️', 'la boira', 'fog', { st: 'gas' }),
  ];
  const changes = [
    { from: '🧊', to: '💧', ca: 'Si deixem un glaçó al sol, què passa?', en: 'If we leave an ice cube in the sun, what happens?', ans: ['💧', 'Es fon i es fa aigua', 'It melts into water'], no: [['♨️', 'Es fa vapor de seguida', 'It turns into steam right away'], ['🪨', 'Es fa pedra', 'It turns into a rock']] },
    { from: '💧', to: '🧊', ca: 'Si posem aigua al congelador, què passa?', en: 'If we put water in the freezer, what happens?', ans: ['🧊', 'Es fa gel', 'It turns into ice'], no: [['♨️', 'Es fa vapor', 'It turns into steam'], ['🧃', 'Es fa suc', 'It turns into juice']] },
    { from: '💧', to: '♨️', ca: 'Si escalfem molt l\'aigua de l\'olla, què passa?', en: 'If we heat the water in a pot a lot, what happens?', ans: ['♨️', 'Surt vapor', 'Steam comes out'], no: [['🧊', 'Es fa gel', 'It turns into ice'], ['🧂', 'Es fa sal', 'It turns into salt']] },
    { from: '♨️', to: '💧', ca: 'El vapor de la dutxa toca el mirall fred. Què hi veiem?', en: 'Steam from the shower touches the cold mirror. What do we see?', ans: ['💧', 'Gotetes d\'aigua', 'Little drops of water'], no: [['🧊', 'Glaçons', 'Ice cubes'], ['🌈', 'Un arc de Sant Martí', 'A rainbow']] },
  ];

  // El cos per dins (p2)
  const organs = [
    I('🫀', 'el cor', 'the heart', { job: ['bombeja la sang per tot el cos', 'pumps blood through the whole body'] }),
    I('🫁', 'els pulmons', 'the lungs', { job: ['ens fan respirar l\'aire', 'help us breathe air'] }),
    I('🧠', 'el cervell', 'the brain', { job: ['ens fa pensar i recordar', 'helps us think and remember'] }),
    I('🦴', 'els ossos', 'the bones', { job: ['aguanten el cos dret', 'hold the body up'] }),
    I('🦷', 'les dents', 'the teeth', { job: ['tallen i trituren el menjar', 'cut and chew food'] }),
    I('💪', 'els músculs', 'the muscles', { job: ['ens fan moure i fer força', 'help us move and be strong'] }),
  ];

  // Eines i màquines: quina feina fan
  const tools = [
    I('✂️', 'les tisores', 'scissors', { job: ['📄', 'tallar paper', 'cut paper'] }), I('🔨', 'el martell', 'the hammer', { job: ['📌', 'clavar un clau', 'hammer a nail'] }),
    I('🧹', 'l\'escombra', 'the broom', { job: ['🧽', 'escombrar el terra', 'sweep the floor'] }), I('🪛', 'el tornavís', 'the screwdriver', { job: ['🔩', 'cargolar', 'turn a screw'] }),
    I('🧺', 'la rentadora', 'the washing machine', { job: ['👕', 'rentar la roba', 'wash clothes'], e: '🫧' }), I('❄️', 'la nevera', 'the fridge', { job: ['🥛', 'mantenir el menjar fresc', 'keep food cold'], e: '🧊' }),
    I('🚲', 'la bicicleta', 'the bike', { job: ['🛣️', 'anar d\'un lloc a l\'altre', 'go from place to place'] }), I('💡', 'el llum', 'the lamp', { job: ['🌑', 'fer llum a la foscor', 'give light in the dark'] }),
    I('⚖️', 'la balança', 'the scale', { job: ['🍎', 'pesar la fruita', 'weigh fruit'] }), I('🌡️', 'el termòmetre', 'the thermometer', { job: ['🤒', 'mirar si tenim febre', 'check for a fever'] }),
    I('🔍', 'la lupa', 'the magnifying glass', { job: ['🐜', 'veure una formiga ben gran', 'see an ant up close'] }), I('🧭', 'la brúixola', 'the compass', { job: ['🗺️', 'saber on és el nord', 'find north'] }),
  ];

  OM.content.science = { living, animals, moves, skins, foods, plantParts, plantNeeds, senses, cycles, seasons, weather, dayNight, mats, objects, bins, waste, states, water, changes, organs, tools };
})();
