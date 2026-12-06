/* Continguts del món de la gent i els llocs (v2.6, 1r–2n): coneixement del medi social i cultural del cicle inicial
 * (Decret 175/2022: família i escola, el barri i els seus serveis, oficis, normes i seguretat viària, transports,
 * el pas del temps i les etapes de la vida, festes i tradicions de Catalunya, paisatges i plànols).
 * Dades pures; els exercicis són a js/engine/gen-soc.js. Cada element: emoji (e), català (ca) i anglès americà (en). */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};
  const I = (e, ca, en, x) => Object.assign({ e, ca, en }, x || {});

  // Família: pregunta (q) → resposta (e, ca, en)
  const family = [
    { q: ['La mare de la teva mare és la teva...', 'Your mom\'s mom is your...'], a: I('👵', 'àvia', 'grandma') },
    { q: ['El pare del teu pare és el teu...', 'Your dad\'s dad is your...'], a: I('👴', 'avi', 'grandpa') },
    { q: ['La germana de la teva mare és la teva...', 'Your mom\'s sister is your...'], a: I('👩', 'tieta', 'aunt') },
    { q: ['El germà del teu pare és el teu...', 'Your dad\'s brother is your...'], a: I('👨', 'tiet', 'uncle') },
    { q: ['El fill del teu tiet és el teu...', 'Your uncle\'s son is your...'], a: I('🧒', 'cosí', 'cousin') },
    { q: ['Un nen que té els mateixos pares que tu és el teu...', 'A boy who has the same parents as you is your...'], a: I('👦', 'germà', 'brother') },
    { q: ['Una nena que té els mateixos pares que tu és la teva...', 'A girl who has the same parents as you is your...'], a: I('👧', 'germana', 'sister') },
    { q: ['El nadó més petit de la família és el...', 'The youngest baby in the family is the...'], a: I('👶', 'nadó', 'baby') },
  ];
  const kin = [I('👵', 'àvia', 'grandma'), I('👴', 'avi', 'grandpa'), I('👩', 'tieta', 'aunt'), I('👨', 'tiet', 'uncle'), I('🧒', 'cosí', 'cousin'), I('👦', 'germà', 'brother'), I('👧', 'germana', 'sister'), I('👶', 'nadó', 'baby')];

  // Oficis: què fan (job) i quina eina fan servir (tool)
  const jobs = [
    I('🧑‍🚒', 'el bomber', 'the firefighter', { job: ['apaga els focs', 'puts out fires'], tool: ['🧯', 'extintor', 'fire extinguisher'] }),
    I('🧑‍⚕️', 'la metgessa', 'the doctor', { job: ['cura les persones malaltes', 'helps sick people get better'], tool: ['🩺', 'estetoscopi', 'stethoscope'] }),
    I('🧑‍🏫', 'el mestre', 'the teacher', { job: ['ensenya a l\'escola', 'teaches at school'], tool: ['📚', 'llibres', 'books'] }),
    I('🧑‍🌾', 'la pagesa', 'the farmer', { job: ['cultiva fruita i verdura', 'grows fruit and vegetables'], tool: ['🚜', 'tractor', 'tractor'] }),
    I('🧑‍🍳', 'el cuiner', 'the cook', { job: ['prepara el menjar', 'makes food'], tool: ['🍳', 'paella', 'frying pan'] }),
    I('👮', 'la policia', 'the police officer', { job: ['ens ajuda i vigila que tot vagi bé', 'helps us and keeps us safe'], tool: ['🚓', 'cotxe patrulla', 'patrol car'] }),
    I('📮', 'la cartera', 'the mail carrier', { job: ['porta les cartes', 'delivers the mail'], tool: ['✉️', 'cartes', 'letters'], e: '🧑‍💼' }),
    I('🧑‍🔧', 'el mecànic', 'the mechanic', { job: ['arregla els cotxes', 'fixes cars'], tool: ['🔧', 'clau anglesa', 'wrench'] }),
    I('💇', 'la perruquera', 'the hairdresser', { job: ['talla els cabells', 'cuts hair'], tool: ['✂️', 'tisores', 'scissors'] }),
    I('🧑‍🎨', 'la pintora', 'the painter', { job: ['pinta quadres', 'paints pictures'], tool: ['🖌️', 'pinzell', 'paintbrush'] }),
    I('🐾', 'el veterinari', 'the vet', { job: ['cura els animals', 'takes care of sick animals'], tool: ['💉', 'vacuna', 'vaccine'], e: '🧑‍⚕️' }),
    I('🧑‍✈️', 'la pilot', 'the pilot', { job: ['condueix l\'avió', 'flies the plane'], tool: ['✈️', 'avió', 'airplane'] }),
    I('🥖', 'el forner', 'the baker', { job: ['fa el pa', 'bakes bread'], tool: ['🥖', 'pa', 'bread'], e: '🧑‍🍳' }),
    I('🦷', 'la dentista', 'the dentist', { job: ['ens cuida les dents', 'takes care of our teeth'], tool: ['🪥', 'raspall de dents', 'toothbrush'], e: '🧑‍⚕️' }),
  ];

  // Llocs del barri: què hi anem a fer (do)
  const places = [
    I('🏥', 'l\'hospital', 'the hospital', { do: ['quan estem molt malalts', 'when we are very sick'] }),
    I('💊', 'la farmàcia', 'the pharmacy', { do: ['a comprar medicaments', 'to buy medicine'] }),
    I('🥖', 'el forn de pa', 'the bakery', { do: ['a comprar pa', 'to buy bread'] }),
    I('📚', 'la biblioteca', 'the library', { do: ['a buscar llibres', 'to borrow books'] }),
    I('🛝', 'el parc', 'the playground', { do: ['a jugar al tobogan', 'to play on the slide'] }),
    I('🚉', 'l\'estació', 'the train station', { do: ['a agafar el tren', 'to catch the train'] }),
    I('🏫', 'l\'escola', 'the school', { do: ['a aprendre amb els companys', 'to learn with classmates'] }),
    I('🏊', 'la piscina', 'the swimming pool', { do: ['a nedar', 'to swim'] }),
    I('🛒', 'el supermercat', 'the supermarket', { do: ['a comprar el menjar de la setmana', 'to buy food for the week'] }),
    I('📮', 'correus', 'the post office', { do: ['a enviar una carta', 'to mail a letter'] }),
    I('🚒', 'el parc de bombers', 'the fire station', { do: ['on esperen els bombers', 'where firefighters wait'] }),
    I('🏛️', 'l\'ajuntament', 'city hall', { do: ['on treballen l\'alcaldessa i els regidors', 'where the mayor works'] }),
  ];

  // Senyals i normes del carrer (ok: és correcte fer-ho)
  const signs = [
    I('🚦', 'el semàfor', 'the traffic light', { means: ['Vermell: ens aturem. Verd: podem passar.', 'Red: we stop. Green: we can cross.'] }),
    I('🛑', 'el senyal de stop', 'the stop sign', { means: ['Els cotxes s\'han d\'aturar del tot.', 'Cars must stop completely.'] }),
    I('⛔', 'prohibit el pas', 'do not enter', { means: ['Per aquí no es pot entrar.', 'You cannot go in this way.'] }),
    I('🚸', 'compte, infants', 'children crossing', { means: ['A prop hi ha una escola: els cotxes van a poc a poc.', 'There is a school nearby: cars go slowly.'] }),
    I('🚳', 'prohibit anar en bici', 'no bicycles', { means: ['Aquí no es pot anar amb bicicleta.', 'You cannot ride a bike here.'] }),
    I('🚭', 'prohibit fumar', 'no smoking', { means: ['Aquí no es pot fumar.', 'You cannot smoke here.'] }),
    I('♿', 'lloc per a cadira de rodes', 'wheelchair access', { means: ['Lloc reservat per a persones amb cadira de rodes.', 'A place saved for people who use wheelchairs.'] }),
    I('🚾', 'el lavabo', 'the restroom', { means: ['Aquí hi ha el lavabo.', 'The restroom is here.'] }),
  ];
  const street = [
    I('🦓', 'creuar pel pas de vianants', 'cross at the crosswalk', { ok: 1 }), I('🚦', 'esperar el semàfor verd', 'wait for the green light', { ok: 1 }),
    I('👀', 'mirar a banda i banda abans de creuar', 'look both ways before crossing', { ok: 1 }), I('🤝', 'anar de la mà d\'una persona gran', 'hold a grown-up\'s hand', { ok: 1 }),
    I('🪖', 'portar casc amb la bici', 'wear a helmet on a bike', { ok: 1 }), I('🗑️', 'llençar els papers a la paperera', 'throw paper in the trash can', { ok: 1 }),
    I('🏃', 'creuar corrent amb el semàfor vermell', 'run across on a red light', { ok: 0 }), I('⚽', 'jugar a pilota al mig del carrer', 'play ball in the street', { ok: 0 }),
    I('📱', 'creuar mirant el mòbil', 'cross while looking at a phone', { ok: 0 }), I('🍬', 'llençar papers a terra', 'throw trash on the ground', { ok: 0 }),
    I('🚗', 'treure el cap per la finestra del cotxe', 'stick your head out of the car window', { ok: 0 }), I('🎨', 'pintar les parets del carrer', 'draw on the walls of the street', { ok: 0 }),
  ];

  // Transports: on van (way) i si són públics (pub)
  const transport = [
    I('🚗', 'el cotxe', 'the car', { way: 'land', pub: 0 }), I('🚌', 'l\'autobús', 'the bus', { way: 'land', pub: 1 }), I('🚂', 'el tren', 'the train', { way: 'land', pub: 1 }),
    I('🚲', 'la bicicleta', 'the bike', { way: 'land', pub: 0 }), I('🏍️', 'la moto', 'the motorcycle', { way: 'land', pub: 0 }), I('🚇', 'el metro', 'the subway', { way: 'land', pub: 1 }),
    I('🚕', 'el taxi', 'the taxi', { way: 'land', pub: 1 }), I('🚋', 'el tramvia', 'the streetcar', { way: 'land', pub: 1 }),
    I('⛵', 'el veler', 'the sailboat', { way: 'sea', pub: 0 }), I('🚢', 'el vaixell', 'the ship', { way: 'sea', pub: 1 }), I('🛶', 'la canoa', 'the canoe', { way: 'sea', pub: 0 }), I('⛴️', 'el ferri', 'the ferry', { way: 'sea', pub: 1 }),
    I('✈️', 'l\'avió', 'the airplane', { way: 'air', pub: 1 }), I('🚁', 'l\'helicòpter', 'the helicopter', { way: 'air', pub: 0 }), I('🎈', 'el globus', 'the hot-air balloon', { way: 'air', pub: 0 }), I('🚀', 'el coet', 'the rocket', { way: 'air', pub: 0 }),
  ];
  const ways = { land: ['🛣️', 'Per terra', 'On land'], sea: ['🌊', 'Per mar', 'On water'], air: ['☁️', 'Per l\'aire', 'In the air'] };

  // Abans i ara
  const past = [
    [I('🕯️', 'una espelma', 'a candle'), I('💡', 'una bombeta', 'a light bulb')], [I('☎️', 'un telèfon de fil', 'a corded phone'), I('📱', 'un mòbil', 'a cell phone')],
    [I('🐎', 'un carro amb cavall', 'a horse and cart'), I('🚗', 'un cotxe', 'a car')], [I('✉️', 'una carta', 'a letter'), I('💻', 'un correu electrònic', 'an email')],
    [I('📻', 'una ràdio antiga', 'an old radio'), I('🎧', 'uns auriculars', 'headphones')], [I('🪶', 'una ploma i tinter', 'a quill pen'), I('🖊️', 'un bolígraf', 'a ballpoint pen')],
    [I('🚂', 'un tren de vapor', 'a steam train'), I('🚄', 'un tren d\'alta velocitat', 'a high-speed train')], [I('🧺', 'rentar la roba al riu', 'washing clothes in the river'), I('🫧', 'una rentadora', 'a washing machine')],
    [I('📜', 'un pergamí', 'a scroll'), I('📖', 'un llibre', 'a book')], [I('⛲', 'anar a buscar aigua a la font', 'getting water from the fountain'), I('🚰', 'l\'aixeta de casa', 'the tap at home')],
  ];
  const lifeStages = [I('👶', 'nadó', 'baby'), I('🧒', 'infant', 'child'), I('🧑', 'jove', 'young person'), I('🧔', 'adult', 'adult'), I('👴', 'gent gran', 'older person')];
  const months = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'];

  // Festes i tradicions de Catalunya (m: mes, 0 = gener)
  const festes = [
    I('🌹', 'Sant Jordi', 'Saint George\'s Day', { m: 3, what: ['regalem llibres i roses', 'we give books and roses'] }),
    I('🌰', 'la Castanyada', 'the Chestnut Festival', { m: 9, what: ['mengem castanyes i panellets', 'we eat chestnuts and panellets'] }),
    I('🎄', 'Nadal', 'Christmas', { m: 11, what: ['fem el pessebre i cantem nadales', 'we build a nativity scene and sing carols'] }),
    I('🪵', 'el tió', 'the Christmas log', { m: 11, what: ['el fem cagar amb un bastó', 'we tap the log with a stick to get presents'] }),
    I('👑', 'els Reis', 'Three Kings Day', { m: 0, what: ['ens porten regals el 6 de gener', 'they bring presents on January 6'] }),
    I('🎭', 'Carnestoltes', 'Carnival', { m: 1, what: ['ens disfressem', 'we dress up in costumes'] }),
    I('🔥', 'Sant Joan', 'Saint John\'s Eve', { m: 5, what: ['fem fogueres i mengem coca', 'we light bonfires and eat coca cake'] }),
    I('🥚', 'la mona de Pasqua', 'the Easter cake', { m: 3, what: ['el padrí regala la mona', 'godparents give an Easter cake'] }),
    I('🏰', 'els castells', 'human towers', { m: 8, what: ['fem torres humanes a la plaça', 'we build human towers in the square'] }),
    I('🐉', 'la Festa Major', 'the town festival', { m: 7, what: ['surten els gegants i el drac', 'the giants and the dragon come out'] }),
  ];

  // Paisatge: natural o fet per les persones
  const landscape = [
    I('⛰️', 'la muntanya', 'the mountain', { nat: 1 }), I('🌊', 'el mar', 'the sea', { nat: 1 }), I('🌳', 'l\'arbre', 'the tree', { nat: 1 }), I('🏞️', 'el riu', 'the river', { nat: 1 }),
    I('🌋', 'el volcà', 'the volcano', { nat: 1 }), I('🏝️', 'l\'illa', 'the island', { nat: 1 }), I('🌵', 'el desert', 'the desert', { nat: 1 }), I('🪨', 'la roca', 'the rock', { nat: 1 }),
    I('🏠', 'la casa', 'the house', { nat: 0 }), I('🌉', 'el pont', 'the bridge', { nat: 0 }), I('🛣️', 'la carretera', 'the road', { nat: 0 }), I('🏭', 'la fàbrica', 'the factory', { nat: 0 }),
    I('⛪', 'l\'església', 'the church', { nat: 0 }), I('🏟️', 'l\'estadi', 'the stadium', { nat: 0 }), I('🗼', 'la torre', 'the tower', { nat: 0 }), I('🚦', 'el semàfor', 'the traffic light', { nat: 0 }),
  ];
  const sceneries = [
    I('🏖️', 'la platja', 'the beach', { has: [['🐚', 'petxines', 'seashells'], ['⛱️', 'para-sols', 'beach umbrellas'], ['🦀', 'crancs', 'crabs']] }),
    I('🏔️', 'la muntanya', 'the mountains', { has: [['🌲', 'pins', 'pine trees'], ['🐐', 'cabres', 'goats'], ['⛷️', 'esquiadors', 'skiers']] }),
    I('🏙️', 'la ciutat', 'the city', { has: [['🏢', 'edificis alts', 'tall buildings'], ['🚕', 'taxis', 'taxis'], ['🚦', 'molts semàfors', 'lots of traffic lights']] }),
    I('🌾', 'el camp', 'the countryside', { has: [['🚜', 'tractors', 'tractors'], ['🐄', 'vaques', 'cows'], ['🌻', 'camps de gira-sols', 'sunflower fields']] }),
  ];

  // Elements per als plànols
  const mapIcons = [I('🏫', 'l\'escola', 'the school'), I('🏠', 'la casa', 'the house'), I('🛝', 'el parc', 'the park'), I('🏥', 'l\'hospital', 'the hospital'),
    I('🥖', 'el forn', 'the bakery'), I('📚', 'la biblioteca', 'the library'), I('⛲', 'la font', 'the fountain'), I('🛒', 'el súper', 'the store'), I('⛪', 'l\'església', 'the church')];

  OM.content.society = { family, kin, jobs, places, signs, street, transport, ways, past, lifeStages, months, festes, landscape, sceneries, mapIcons };
})();
