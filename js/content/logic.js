/* Continguts del món de la lògica: animals amb característiques, objectes per funció,
 * relacions, analogies, causa i efecte, històries per ordenar, figures de tangram i escenes.
 * Els exercicis es generen dinàmicament a js/engine/gen-logic.js. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  // Animals: hàbitat, potes i coberta del cos (per classificar i per als detectius).
  const A = (e, ca, en, g, home, legs, cover, fly) => ({ e, ca, en, g, home, legs, cover, fly: !!fly });
  const animals = [
    A('🐶', 'gos', 'dog', 'm', 'farm', 4, 'fur'), A('🐱', 'gat', 'cat', 'm', 'farm', 4, 'fur'), A('🐄', 'vaca', 'cow', 'f', 'farm', 4, 'fur'),
    A('🐷', 'porc', 'pig', 'm', 'farm', 4, 'fur'), A('🐑', 'ovella', 'sheep', 'f', 'farm', 4, 'fur'), A('🐴', 'cavall', 'horse', 'm', 'farm', 4, 'fur'),
    A('🐔', 'gallina', 'hen', 'f', 'farm', 2, 'feathers'), A('🦆', 'ànec', 'duck', 'm', 'farm', 2, 'feathers', true), A('🐰', 'conill', 'rabbit', 'm', 'farm', 4, 'fur'),
    A('🐟', 'peix', 'fish', 'm', 'sea', 0, 'scales'), A('🐙', 'pop', 'octopus', 'm', 'sea', 8, 'skin'), A('🦀', 'cranc', 'crab', 'm', 'sea', 10, 'shell'),
    A('🐬', 'dofí', 'dolphin', 'm', 'sea', 0, 'skin'), A('🐳', 'balena', 'whale', 'f', 'sea', 0, 'skin'), A('🦈', 'tauró', 'shark', 'm', 'sea', 0, 'skin'),
    A('🐠', 'peix tropical', 'tropical fish', 'm', 'sea', 0, 'scales'), A('🦭', 'foca', 'seal', 'f', 'sea', 0, 'fur'),
    A('🦁', 'lleó', 'lion', 'm', 'jungle', 4, 'fur'), A('🐘', 'elefant', 'elephant', 'm', 'jungle', 4, 'skin'), A('🦒', 'girafa', 'giraffe', 'f', 'jungle', 4, 'fur'),
    A('🐒', 'mona', 'monkey', 'f', 'jungle', 2, 'fur'), A('🐯', 'tigre', 'tiger', 'm', 'jungle', 4, 'fur'), A('🦓', 'zebra', 'zebra', 'f', 'jungle', 4, 'fur'),
    A('🐍', 'serp', 'snake', 'f', 'jungle', 0, 'scales'), A('🦜', 'lloro', 'parrot', 'm', 'jungle', 2, 'feathers', true), A('🐊', 'cocodril', 'crocodile', 'm', 'jungle', 4, 'scales'),
    A('🦉', 'mussol', 'owl', 'm', 'forest', 2, 'feathers', true), A('🐦', 'ocell', 'bird', 'm', 'forest', 2, 'feathers', true), A('🦊', 'guineu', 'fox', 'f', 'forest', 4, 'fur'),
    A('🐿️', 'esquirol', 'squirrel', 'm', 'forest', 4, 'fur'), A('🦔', 'eriçó', 'hedgehog', 'm', 'forest', 4, 'fur'), A('🐻', 'ós', 'bear', 'm', 'forest', 4, 'fur'),
    A('🦋', 'papallona', 'butterfly', 'f', 'forest', 6, 'insect', true), A('🐝', 'abella', 'bee', 'f', 'forest', 6, 'insect', true), A('🐞', 'marieta', 'ladybug', 'f', 'forest', 6, 'insect', true),
    A('🐜', 'formiga', 'ant', 'f', 'forest', 6, 'insect'), A('🕷️', 'aranya', 'spider', 'f', 'forest', 8, 'insect'),
  ];
  const homes = {
    farm: { ca: 'la granja', en: 'the farm', e: '🏡', label: 'Granja', enLabel: 'Farm' },
    sea: { ca: 'el mar', en: 'the sea', e: '🌊', label: 'Mar', enLabel: 'Sea' },
    jungle: { ca: 'la selva', en: 'the jungle', e: '🌴', label: 'Selva', enLabel: 'Jungle' },
    forest: { ca: 'el bosc', en: 'the forest', e: '🌲', label: 'Bosc', enLabel: 'Forest' },
  };
  const covers = {
    fur: { ca: 'pèl', en: 'fur', e: '🧸' }, feathers: { ca: 'plomes', en: 'feathers', e: '🪶' }, scales: { ca: 'escates', en: 'scales', e: '🐉' },
  };

  // Objectes classificats per la seva funció.
  const O = (e, ca, en, g, cat) => ({ e, ca, en, g, cat });
  const objects = [
    O('🍎', 'poma', 'apple', 'f', 'food'), O('🍌', 'plàtan', 'banana', 'm', 'food'), O('🥕', 'pastanaga', 'carrot', 'f', 'food'), O('🧀', 'formatge', 'cheese', 'm', 'food'), O('🍞', 'pa', 'bread', 'm', 'food'), O('🍇', 'raïm', 'grapes', 'm', 'food'), O('🥦', 'bròquil', 'broccoli', 'm', 'food'),
    O('👕', 'samarreta', 'T-shirt', 'f', 'clothes'), O('👖', 'pantalons', 'pants', 'm', 'clothes'), O('🧦', 'mitjons', 'socks', 'm', 'clothes'), O('🧢', 'gorra', 'cap', 'f', 'clothes'), O('👗', 'vestit', 'dress', 'm', 'clothes'), O('🧤', 'guants', 'gloves', 'm', 'clothes'), O('👟', 'sabatilles', 'sneakers', 'f', 'clothes'),
    O('🔨', 'martell', 'hammer', 'm', 'tools'), O('🪛', 'tornavís', 'screwdriver', 'm', 'tools'), O('🪚', 'serra', 'saw', 'f', 'tools'), O('🔧', 'clau anglesa', 'wrench', 'f', 'tools'), O('📏', 'regle', 'ruler', 'm', 'school'),
    O('✏️', 'llapis', 'pencil', 'm', 'school'), O('📚', 'llibres', 'books', 'm', 'school'), O('🎒', 'motxilla', 'backpack', 'f', 'school'), O('✂️', 'tisores', 'scissors', 'f', 'school'), O('🖍️', 'cera', 'crayon', 'f', 'school'),
    O('🧸', 'ós de peluix', 'teddy bear', 'm', 'toys'), O('🪀', 'io-io', 'yo-yo', 'm', 'toys'), O('🎲', 'dau', 'die', 'm', 'toys'), O('🪁', 'estel', 'kite', 'm', 'toys'), O('⚽', 'pilota', 'ball', 'f', 'toys'), O('🧩', 'trencaclosques', 'puzzle', 'm', 'toys'),
    O('🚗', 'cotxe', 'car', 'm', 'transport'), O('🚌', 'autobús', 'bus', 'm', 'transport'), O('🚲', 'bicicleta', 'bike', 'f', 'transport'), O('✈️', 'avió', 'airplane', 'm', 'transport'), O('🚂', 'tren', 'train', 'm', 'transport'), O('⛵', 'vaixell', 'boat', 'm', 'transport'),
    O('🎸', 'guitarra', 'guitar', 'f', 'music'), O('🥁', 'tambor', 'drum', 'm', 'music'), O('🎺', 'trompeta', 'trumpet', 'f', 'music'), O('🎻', 'violí', 'violin', 'm', 'music'), O('🎹', 'piano', 'piano', 'm', 'music'),
    O('🪥', 'raspall de dents', 'toothbrush', 'm', 'bath'), O('🧼', 'sabó', 'soap', 'm', 'bath'), O('🧽', 'esponja', 'sponge', 'f', 'bath'), O('🛁', 'banyera', 'bathtub', 'f', 'bath'), O('🧻', 'paper', 'toilet paper', 'm', 'bath'),
  ];
  const cats = {
    food: { ca: 'menjar', en: 'food', e: '🍽️', q: 'per menjar', qe: 'for eating' },
    clothes: { ca: 'roba', en: 'clothes', e: '👚', q: 'per vestir-se', qe: 'for wearing' },
    tools: { ca: 'eines', en: 'tools', e: '🧰', q: 'per arreglar coses', qe: 'for fixing things' },
    school: { ca: 'escola', en: 'school', e: '🏫', q: 'per a l\'escola', qe: 'for school' },
    toys: { ca: 'joguines', en: 'toys', e: '🎠', q: 'per jugar', qe: 'for playing' },
    transport: { ca: 'transports', en: 'vehicles', e: '🛣️', q: 'per viatjar', qe: 'for traveling' },
    music: { ca: 'música', en: 'music', e: '🎼', q: 'per fer música', qe: 'for making music' },
    bath: { ca: 'bany', en: 'bathroom', e: '🚿', q: 'per rentar-se', qe: 'for washing' },
  };

  // Coses que van juntes (relacions) i analogies agrupades per tipus de relació.
  const relations = [
    { id: 'food', ca: 'Què menja?', en: 'What does it eat?', pairs: [['🐰', '🥕'], ['🐒', '🍌'], ['🐶', '🦴'], ['🐱', '🐟'], ['🐼', '🎋'], ['🐝', '🌸'], ['🐿️', '🌰'], ['🐭', '🧀']] },
    { id: 'product', ca: 'Què ens dona?', en: 'What does it give us?', pairs: [['🐄', '🥛'], ['🐔', '🥚'], ['🐝', '🍯'], ['🐑', '🧶'], ['🌳', '🍎'], ['🌾', '🍞']] },
    { id: 'baby', ca: 'Qui és el petit?', en: 'Who is the baby?', pairs: [['🐔', '🐣'], ['🐸', '🐛'], ['🦋', '🐛'], ['🐶', '🐕'], ['🌳', '🌱'], ['🐄', '🐮']] },
    { id: 'tool', ca: 'Amb què es fa?', en: 'What do you use?', pairs: [['📄', '✏️'], ['🪵', '🪚'], ['🦷', '🪥'], ['🍲', '🥄'], ['🔒', '🔑'], ['✉️', '📮'], ['🎨', '🖌️'], ['🐟', '🎣']] },
    { id: 'weather', ca: 'Què et poses?', en: 'What do you need?', pairs: [['🌧️', '☂️'], ['☀️', '🕶️'], ['❄️', '🧤'], ['🌊', '🩱'], ['🌙', '🛏️']] },
    { id: 'place', ca: 'Per on va?', en: 'Where does it go?', pairs: [['🚗', '🛣️'], ['⛵', '🌊'], ['✈️', '☁️'], ['🚂', '🛤️'], ['🚀', '🌌']] },
  ];
  // Per a «Què va amb què?»: parelles soltes, fàcils d'entendre.
  const relate = [['🔑', '🔒'], ['🐝', '🍯'], ['🐄', '🥛'], ['🐔', '🥚'], ['🌧️', '☂️'], ['🦷', '🪥'], ['✉️', '📮'], ['🐶', '🦴'], ['🐰', '🥕'], ['⚽', '🥅'],
    ['✏️', '📄'], ['🧦', '👟'], ['🌱', '🚿'], ['🎂', '🕯️'], ['👑', '🏰'], ['🐟', '🎣'], ['🎨', '🖌️'], ['🌙', '🛏️'], ['🍳', '🥚'], ['🚗', '⛽'], ['🔦', '🔋'], ['🎸', '🎵'], ['🍦', '🍨'], ['🪁', '🌬️']];

  // Causa i efecte.
  const C = (e, ca, en, fe, fca, fen) => ({ e, ca, en, fe, fca, fen });
  const causes = [
    C('🧊☀️', 'Deixem un glaçó al sol.', 'We leave an ice cube in the sun.', '💧', 'Es fon i queda aigua.', 'It melts into water.'),
    C('🌱💧', 'Reguem una planta cada dia.', 'We water a plant every day.', '🌻', 'Creix i fa una flor.', 'It grows a flower.'),
    C('🎈📌', 'Punxem un globus.', 'We poke a balloon.', '💥', 'El globus esclata.', 'The balloon pops.'),
    C('🥚🍳', 'Posem un ou a la paella calenta.', 'We put an egg in a hot pan.', '🍳', 'Es fa un ou ferrat.', 'It becomes a fried egg.'),
    C('🍦☀️', 'Deixem un gelat al sol.', 'We leave an ice cream in the sun.', '🫠', 'El gelat es desfà.', 'The ice cream melts.'),
    C('⚽🪟', 'La pilota xoca contra el vidre.', 'The ball hits the window.', '💔', 'El vidre es trenca.', 'The glass breaks.'),
    C('🌬️🪁', 'Bufa molt de vent.', 'The wind blows hard.', '🪁', 'L\'estel vola ben amunt.', 'The kite flies up high.'),
    C('❄️❄️', 'Neva tota la nit.', 'It snows all night.', '⛄', 'Podem fer un ninot de neu.', 'We can make a snowman.'),
    C('🌧️☀️', 'Plou i alhora surt el sol.', 'It rains and the sun comes out.', '🌈', 'Surt l\'arc de Sant Martí.', 'A rainbow appears.'),
    C('🏃‍♀️🏃', 'Correm molta estona.', 'We run for a long time.', '🥵', 'Estem cansats i suats.', 'We are tired and sweaty.'),
    C('🌙🥱', 'És molt tard i tenim son.', 'It is very late and we are sleepy.', '😴', 'Ens n\'anem a dormir.', 'We go to sleep.'),
    C('🍪🍪🍪', 'Ens mengem moltes galetes.', 'We eat lots of cookies.', '🤢', 'Ens fa mal la panxa.', 'Our tummy hurts.'),
    C('🧼👐', 'Ens rentem les mans amb sabó.', 'We wash our hands with soap.', '✨', 'Tenim les mans netes.', 'Our hands are clean.'),
    C('🔌📱', 'Carreguem el telèfon.', 'We charge the phone.', '🔋', 'La bateria s\'omple.', 'The battery fills up.'),
    C('🐣🥚', 'L\'ou es trenca.', 'The egg cracks.', '🐥', 'Surt un pollet.', 'A chick comes out.'),
    C('🍂🍁', 'Arriba la tardor.', 'Autumn arrives.', '🌳', 'Les fulles cauen dels arbres.', 'Leaves fall from the trees.'),
  ];

  // Històries per ordenar (de més curtes a més llargues). Cada vinyeta: emoji i frase curta.
  const S = (id, ca, en, steps) => ({ id, ca, en, steps: steps.map(([e, c, n]) => ({ e, ca: c, en: n })) });
  const stories = [
    S('chick', 'El pollet', 'The chick', [['🥚', 'Hi ha un ou.', 'There is an egg.'], ['🐣', 'L\'ou es trenca.', 'The egg cracks.'], ['🐥', 'Surt un pollet.', 'A chick comes out.'], ['🐔', 'Es fa gran.', 'It grows up.']]),
    S('rain', 'La pluja', 'The rain', [['☁️', 'Arriben els núvols.', 'Clouds come.'], ['🌧️', 'Plou molt.', 'It rains a lot.'], ['🌦️', 'Surt el sol.', 'The sun comes out.'], ['🌈', 'Surt l\'arc de Sant Martí.', 'A rainbow appears.']]),
    S('sandwich', 'L\'entrepà', 'The sandwich', [['🍞', 'Agafem el pa.', 'We take the bread.'], ['🧈', 'Hi untem mantega.', 'We spread butter.'], ['🧀', 'Hi posem formatge.', 'We add cheese.'], ['🥪', 'Tanquem l\'entrepà.', 'We close the sandwich.'], ['😋', 'Ens el mengem!', 'We eat it!']]),
    S('plant', 'La planta', 'The plant', [['🌰', 'Plantem una llavor.', 'We plant a seed.'], ['💧', 'La reguem.', 'We water it.'], ['🌱', 'Surt un brot.', 'A sprout comes up.'], ['🌿', 'Creix i creix.', 'It grows and grows.'], ['🌷', 'Fa una flor.', 'It makes a flower.']]),
    S('snowman', 'El ninot de neu', 'The snowman', [['🌨️', 'Neva molt.', 'It snows a lot.'], ['⚪', 'Fem una bola gran.', 'We make a big ball.'], ['⛄', 'Hi posem el cap.', 'We add the head.'], ['🥕', 'Li posem el nas.', 'We give it a nose.'], ['🧣', 'I una bufanda!', 'And a scarf!']]),
    S('butterfly', 'La papallona', 'The butterfly', [['🥚', 'Un ou damunt d\'una fulla.', 'An egg on a leaf.'], ['🐛', 'Surt una eruga.', 'A caterpillar comes out.'], ['🍃', 'L\'eruga menja fulles.', 'It eats leaves.'], ['🫛', 'Es fa una crisàlide.', 'It makes a cocoon.'], ['🦋', 'Surt una papallona!', 'A butterfly comes out!']]),
    S('hands', 'Ens rentem les mans', 'Washing hands', [['🚰', 'Obrim l\'aixeta.', 'We turn on the tap.'], ['🧼', 'Agafem sabó.', 'We take soap.'], ['👐', 'Ens freguem les mans.', 'We rub our hands.'], ['💧', 'Les esbandim.', 'We rinse them.'], ['🧻', 'Ens les eixuguem.', 'We dry them.']]),
    S('cake', 'El pastís', 'The cake', [['🥚', 'Trenquem els ous.', 'We crack the eggs.'], ['🥣', 'Ho barregem tot.', 'We mix everything.'], ['🔥', 'Ho posem al forn.', 'We bake it.'], ['🎂', 'Ja tenim el pastís.', 'The cake is ready.'], ['🕯️', 'Hi posem espelmes.', 'We add candles.'], ['🥳', 'Per molts anys!', 'Happy birthday!']]),
    S('day', 'Un dia sencer', 'A whole day', [['⏰', 'Ens despertem.', 'We wake up.'], ['🥣', 'Esmorzem.', 'We have breakfast.'], ['🏫', 'Anem a l\'escola.', 'We go to school.'], ['🛝', 'Juguem al parc.', 'We play at the park.'], ['🛁', 'Ens banyem.', 'We take a bath.'], ['😴', 'Ens n\'anem a dormir.', 'We go to sleep.']]),
    S('house', 'Construïm una casa', 'Building a house', [['📐', 'Dibuixem el plànol.', 'We draw the plan.'], ['🧱', 'Fem els fonaments.', 'We lay the foundation.'], ['🏗️', 'Aixequem les parets.', 'We build the walls.'], ['🪟', 'Posem les finestres.', 'We put in the windows.'], ['🏠', 'Fem la teulada.', 'We make the roof.'], ['🎉', 'Ja hi podem viure!', 'We can live in it!']]),
    S('letter', 'La carta', 'The letter', [['✍️', 'Escrivim una carta.', 'We write a letter.'], ['✉️', 'La posem al sobre.', 'We put it in an envelope.'], ['📮', 'La tirem a la bústia.', 'We mail it.'], ['🚚', 'El carter la porta.', 'The mail carrier brings it.'], ['📬', 'Arriba a casa de l\'àvia.', 'It arrives at Grandma\'s house.'], ['😊', 'L\'àvia la llegeix contenta.', 'Grandma reads it happily.']]),
  ];

  // Hàbits de cada dia per ordenar en vinyetes (I4): rutines que l'infant viu a casa i a l'escola.
  // Cada història té un ordre clar (sense passos que es puguin fer indistintament abans o després).
  const routines = [
    S('teeth', 'Ens rentem les dents', 'Brushing our teeth', [['🪥', 'Agafem el raspall.', 'We take the toothbrush.'], ['🧴', 'Hi posem pasta de dents.', 'We put toothpaste on it.'], ['😁', 'Ens raspallem les dents.', 'We brush our teeth.'], ['🚰', 'Ens esbandim la boca.', 'We rinse our mouth.'], ['✨', 'Quines dents més netes!', 'Such clean teeth!']]),
    S('bed', 'Anem a dormir', 'Bedtime', [['🛁', 'Ens banyem.', 'We take a bath.'], ['👚', 'Ens posem el pijama.', 'We put on our pajamas.'], ['🛏️', 'Ens fiquem al llit.', 'We get into bed.'], ['📖', 'Ens expliquen un conte.', 'We listen to a story.'], ['😴', 'Ens adormim.', 'We fall asleep.']]),
    S('school', 'Ens llevem i anem a l\'escola', 'Getting up for school', [['⏰', 'Sona el despertador.', 'The alarm clock rings.'], ['🥱', 'Ens llevem del llit.', 'We get out of bed.'], ['🥣', 'Esmorzem.', 'We have breakfast.'], ['🎒', 'Agafem la motxilla.', 'We grab our backpack.'], ['🏫', 'Arribem a l\'escola.', 'We get to school.']]),
    S('swim', 'Anem a natació', 'Swimming lessons', [['🎒', 'Preparem la bossa.', 'We pack our bag.'], ['🩱', 'Ens posem el banyador.', 'We put on our swimsuit.'], ['🏊‍♀️', 'Nedem a la piscina.', 'We swim in the pool.'], ['🚿', 'Ens dutxem.', 'We take a shower.'], ['👕', 'Ens tornem a vestir.', 'We get dressed again.'], ['🏠', 'Tornem cap a casa.', 'We go back home.']]),
    S('bath', 'L\'hora del bany', 'Bath time', [['🚰', 'Omplim la banyera.', 'We fill the bathtub.'], ['🛁', 'Ens fiquem a l\'aigua.', 'We get into the water.'], ['🧼', 'Ens ensabonem.', 'We soap up.'], ['💦', 'Ens esbandim.', 'We rinse off.'], ['😊', 'Ja estem ben nets!', 'We are nice and clean!']]),
    S('park', 'Anem al parc', 'Going to the park', [['👟', 'Ens posem les sabates.', 'We put on our shoes.'], ['🚪', 'Sortim de casa.', 'We leave the house.'], ['🌳', 'Arribem al parc.', 'We get to the park.'], ['🛝', 'Baixem pel tobogan.', 'We go down the slide.'], ['🏠', 'Tornem a casa.', 'We go back home.']]),
    S('lunch', 'Dinem', 'Lunchtime', [['🍽️', 'Parem la taula.', 'We set the table.'], ['🍝', 'Mengem macarrons.', 'We eat pasta.'], ['🍏', 'De postres, una poma.', 'An apple for dessert.'], ['🧽', 'Rentem els plats.', 'We wash the dishes.']]),
    S('shop', 'Anem a comprar', 'Going shopping', [['📝', 'Fem la llista.', 'We make a list.'], ['🛒', 'Anem al mercat.', 'We go to the market.'], ['🍎', 'Triem la fruita.', 'We pick the fruit.'], ['🪙', 'Paguem.', 'We pay.'], ['🏠', 'Ho guardem a casa.', 'We put it away at home.']]),
    S('rain', 'Un dia de pluja', 'A rainy day', [['🌧️', 'Comença a ploure.', 'It starts to rain.'], ['☂️', 'Obrim el paraigua.', 'We open the umbrella.'], ['💦', 'Saltem als bassals.', 'We jump in puddles.'], ['🏠', 'Arribem a casa molls.', 'We get home all wet.']]),
    S('hands2', 'Ens rentem les mans', 'Washing our hands', [['🚰', 'Obrim l\'aixeta.', 'We turn on the tap.'], ['🧼', 'Agafem sabó.', 'We take some soap.'], ['👐', 'Ens freguem les mans.', 'We rub our hands.'], ['💧', 'Les esbandim.', 'We rinse them.'], ['🧻', 'Ens les eixuguem.', 'We dry them.']]),
  ];

  // Escenes per als trencaclosques: fons i elements (emoji) en posicions relatives (%).
  const scenes = [
    { bg: 'linear-gradient(#8fd3ff 60%, #7ed957 60%)', items: [['☀️', 82, 14, 64], ['🏠', 30, 48, 120], ['🌳', 74, 50, 110], ['🐶', 50, 78, 60], ['🌷', 12, 82, 44], ['☁️', 40, 12, 56]] },
    { bg: 'linear-gradient(#ffd6a5 55%, #4cc9f0 55%)', items: [['🌞', 18, 16, 64], ['⛵', 60, 48, 100], ['🐬', 26, 74, 70], ['🐠', 76, 80, 50], ['🏝️', 84, 40, 90], ['🦀', 50, 90, 40]] },
    { bg: 'linear-gradient(#1b1f4b 70%, #3a3f7a 70%)', items: [['🌙', 80, 16, 64], ['⭐', 20, 12, 36], ['🚀', 46, 44, 110], ['🪐', 18, 52, 80], ['👽', 76, 78, 64], ['✨', 60, 18, 40]] },
    { bg: 'linear-gradient(#c7f9cc 0%, #80ed99 100%)', items: [['🦁', 30, 40, 100], ['🦒', 76, 40, 120], ['🌴', 10, 30, 90], ['🐒', 56, 74, 70], ['🦜', 86, 14, 50], ['🐍', 20, 84, 50]] },
    { bg: 'linear-gradient(#fff1e6 0%, #ffd6e0 100%)', items: [['🎂', 50, 56, 120], ['🎈', 16, 26, 70], ['🎁', 82, 70, 70], ['🎉', 82, 18, 56], ['🧁', 18, 80, 56], ['⭐', 50, 14, 40]] },
    { bg: 'linear-gradient(#bde0fe 50%, #f1faee 50%)', items: [['⛄', 50, 58, 120], ['🌲', 14, 44, 100], ['🌲', 86, 50, 90], ['❄️', 30, 14, 40], ['❄️', 70, 20, 32], ['🦊', 80, 86, 50]] },
  ];

  // Figures del tangram (coordenades en una quadrícula de 100×100).
  const tangram = [
    { id: 'house', ca: 'una casa', en: 'a house', slots: [{ shape: 'sq', x: 30, y: 50, s: 40, rot: 0, color: '#f97316' }, { shape: 'tri', x: 30, y: 30, s: 20, rot: 180, color: '#ef4444' }, { shape: 'tri', x: 50, y: 30, s: 20, rot: 270, color: '#dc2626' }] },
    { id: 'boat', ca: 'un vaixell', en: 'a boat', slots: [{ shape: 'rect', x: 26, y: 68, s: 24, rot: 0, color: '#92400e' }, { shape: 'tri', x: 40, y: 22, s: 40, rot: 270, color: '#3b82f6' }, { shape: 'tri', x: 20, y: 42, s: 20, rot: 180, color: '#60a5fa' }] },
    { id: 'tree', ca: 'un arbre', en: 'a tree', slots: [{ shape: 'tri', x: 20, y: 20, s: 30, rot: 180, color: '#16a34a' }, { shape: 'tri', x: 50, y: 20, s: 30, rot: 270, color: '#22c55e' }, { shape: 'sq', x: 40, y: 50, s: 20, rot: 0, color: '#92400e' }, { shape: 'sq', x: 40, y: 70, s: 20, rot: 0, color: '#78350f' }] },
    { id: 'castle', ca: 'un castell', en: 'a castle', slots: [{ shape: 'sq', x: 20, y: 50, s: 30, rot: 0, color: '#a855f7' }, { shape: 'sq', x: 50, y: 50, s: 30, rot: 0, color: '#9333ea' }, { shape: 'tri', x: 20, y: 35, s: 15, rot: 180, color: '#ef4444' }, { shape: 'tri', x: 35, y: 35, s: 15, rot: 270, color: '#dc2626' }, { shape: 'tri', x: 50, y: 35, s: 15, rot: 180, color: '#f97316' }, { shape: 'tri', x: 65, y: 35, s: 15, rot: 270, color: '#ea580c' }] },
    { id: 'rocket', ca: 'un coet', en: 'a rocket', slots: [{ shape: 'sq', x: 40, y: 40, s: 20, rot: 0, color: '#e5e7eb' }, { shape: 'sq', x: 40, y: 60, s: 20, rot: 0, color: '#d1d5db' }, { shape: 'tri', x: 40, y: 20, s: 10, rot: 180, color: '#ef4444' }, { shape: 'tri', x: 50, y: 20, s: 10, rot: 270, color: '#dc2626' }, { shape: 'tri', x: 30, y: 70, s: 10, rot: 90, color: '#3b82f6' }, { shape: 'tri', x: 60, y: 70, s: 10, rot: 0, color: '#2563eb' }] },
  ];
  // El nas del coet: dos triangles petits damunt d'una peça quadrada (corregim la posició vertical).
  tangram[4].slots[2].y = 30; tangram[4].slots[3].y = 30;

  // Formes amb color i mida per a sèries, classificacions i taules.
  const palette = [
    { id: 'red', hex: '#ef4444', ca: 'vermell', caf: 'vermella', en: 'red' }, { id: 'blue', hex: '#3b82f6', ca: 'blau', caf: 'blava', en: 'blue' },
    { id: 'yellow', hex: '#facc15', ca: 'groc', caf: 'groga', en: 'yellow' }, { id: 'green', hex: '#22c55e', ca: 'verd', caf: 'verda', en: 'green' },
    { id: 'purple', hex: '#a855f7', ca: 'lila', caf: 'lila', en: 'purple' }, { id: 'orange', hex: '#f97316', ca: 'taronja', caf: 'taronja', en: 'orange' },
  ];
  const coloredFruit = [
    { e: '🍎', c: 'red' }, { e: '🍓', c: 'red' }, { e: '🍒', c: 'red' }, { e: '🍌', c: 'yellow' }, { e: '🍋', c: 'yellow' }, { e: '🌽', c: 'yellow' },
    { e: '🥦', c: 'green' }, { e: '🥒', c: 'green' }, { e: '🍐', c: 'green' }, { e: '🍇', c: 'purple' }, { e: '🍆', c: 'purple' }, { e: '🍊', c: 'orange' }, { e: '🥕', c: 'orange' }, { e: '🫐', c: 'blue' },
  ];
  // Objectes per amagar en escenes i per a sèries.
  const hidden = ['🔑', '🍄', '🐞', '🎈', '⭐', '🍪', '🧦', '🐟', '🔔', '🎲', '🦋', '🍓', '🐌', '🪶', '💎', '🧲', '🎀', '🪙', '🐸', '🌰'];
  const seqObjs = ['🐶', '🐱', '🐰', '🐸', '🐵', '🐼', '🦊', '🐯', '🐮', '🐷', '🐔', '🐧', '🍎', '🍌', '🍓', '🚗', '🚀', '⚽', '⭐', '🌸', '🍄', '🎈'];

  OM.content.logic = { animals, homes, covers, objects, cats, relations, relate, causes, stories, routines, scenes, tangram, palette, coloredFruit, hidden, seqObjs };
})();
