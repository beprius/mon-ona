/* Continguts de les parades noves d'infantil (v2.11): I3 (5 per món), I4 i I5 (10 per món).
 * Són «bancs» que el generador `px` (js/engine/gen-plus.js) converteix en exercicis:
 *   pic   → [emoji de la pregunta, pregunta ca, pregunta en, [emoji, ca, en] bona, [[emoji, ca, en], ...] dolentes, (pista [ca, en])]
 *   sort  → bins [[clau, emoji, ca, en]], items [[emoji, ca, en, clau]]
 *   order → items [{ ca, en, s: [[emoji, ca, en], ...] }] en l'ordre correcte
 *   pairs → items [[emoji, ca, en, emoji, ca, en]]
 * També afegeix temes d'anglès (vocabulari) i contes nous. Textos parlats sense el verb «voler» (la veu el llegeix malament). */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};
  const P = OM.content.plus = OM.content.plus || {};

  /* ================= Números ================= */
  // I3
  P['m-inout'] = { k: 'pic', items: [
    ['🧸', 'On és l\'ós dins de la capsa?', 'Where is the bear inside the box?', ['📦', 'dins de la capsa', 'inside the box'], [['🧸', 'fora de la capsa', 'outside the box']]],
    ['🐟', 'On viu el peix: dins de l\'aigua o fora?', 'Where does the fish live: in the water or out of it?', ['🌊', 'dins de l\'aigua', 'in the water'], [['🏜️', 'fora de l\'aigua', 'out of the water']]],
    ['🍪', 'On guardem les galetes?', 'Where do we keep the cookies?', ['🫙', 'dins del pot', 'inside the jar'], [['🌳', 'a l\'arbre', 'in the tree'], ['🛁', 'a la banyera', 'in the bathtub']]],
    ['👟', 'On posem els peus per caminar?', 'Where do we put our feet to walk?', ['👟', 'dins de les sabates', 'inside the shoes'], [['🧢', 'dins de la gorra', 'inside the cap'], ['🧤', 'dins dels guants', 'inside the gloves']]],
    ['🐣', 'D\'on surt el pollet?', 'Where does the chick come out of?', ['🥚', 'de dins de l\'ou', 'from inside the egg'], [['🍎', 'de dins de la poma', 'from inside the apple'], ['🎁', 'de dins del regal', 'from inside the gift']]],
    ['🥛', 'On hi ha la llet?', 'Where is the milk?', ['🥛', 'dins del got', 'in the glass'], [['🍽️', 'al plat buit', 'on the empty plate'], ['🥄', 'a la cullera buida', 'on the empty spoon']]],
    ['🚗', 'On aparquem el cotxe quan plou?', 'Where do we park the car when it rains?', ['🏠', 'dins del garatge', 'inside the garage'], [['🌧️', 'fora, sota la pluja', 'outside in the rain']]],
  ] };
  P['m-updown'] = { k: 'pic', items: [
    ['⬆️', 'Què és a dalt, al cel?', 'What is up in the sky?', ['☀️', 'el sol', 'the sun'], [['🐟', 'el peix', 'the fish'], ['🍄', 'el bolet', 'the mushroom']]],
    ['⬇️', 'Què és a baix, a terra?', 'What is down on the ground?', ['🐌', 'el cargol', 'the snail'], [['☁️', 'el núvol', 'the cloud'], ['🌙', 'la lluna', 'the moon']]],
    ['🌳', 'Qui viu a dalt de l\'arbre?', 'Who lives up in the tree?', ['🐿️', 'l\'esquirol', 'the squirrel'], [['🐟', 'el peix', 'the fish'], ['🐄', 'la vaca', 'the cow']]],
    ['⬆️', 'Què vola a dalt de tot?', 'What flies way up high?', ['✈️', 'l\'avió', 'the airplane'], [['🚗', 'el cotxe', 'the car'], ['🚲', 'la bici', 'the bike']]],
    ['⬇️', 'Què hi ha a baix de tot, al fons del mar?', 'What is down at the bottom of the sea?', ['🦀', 'el cranc', 'the crab'], [['🦅', 'l\'àguila', 'the eagle'], ['🎈', 'el globus', 'the balloon']]],
    ['🏠', 'Què hi ha a dalt de la casa?', 'What is on top of the house?', ['🐈', 'el gat a la teulada', 'the cat on the roof'], [['🚪', 'la porta', 'the door'], ['🌷', 'les flors del jardí', 'the garden flowers']]],
    ['🎈', 'Si deixem anar un globus, on va?', 'If we let go of a balloon, where does it go?', ['⬆️', 'cap amunt', 'up'], [['⬇️', 'cap avall', 'down']]],
    ['⚽', 'Si deixem caure una pilota, on va?', 'If we drop a ball, where does it go?', ['⬇️', 'cap avall', 'down'], [['⬆️', 'cap amunt', 'up']]],
  ] };
  P['m-full'] = { k: 'pic', items: [
    ['🥛', 'Quin got és ple?', 'Which glass is full?', ['🥛', 'ple', 'full'], [['🫗', 'buit', 'empty']]],
    ['🧺', 'Quina cistella és plena de fruita?', 'Which basket is full of fruit?', ['🍎🍐🍊🍇', 'plena', 'full'], [['🧺', 'buida', 'empty']]],
    ['🍪', 'On hi ha moltes galetes?', 'Where are there lots of cookies?', ['🍪🍪🍪🍪🍪', 'moltes', 'lots'], [['🍪', 'una', 'one'], ['🍽️', 'cap', 'none']]],
    ['🐟', 'Quina peixera està buida?', 'Which fish tank is empty?', ['⬜', 'buida', 'empty'], [['🐟🐠🐡', 'plena', 'full']]],
    ['🎈', 'On hi ha més globus?', 'Where are there more balloons?', ['🎈🎈🎈🎈', 'molts', 'many'], [['🎈', 'un', 'one']]],
    ['⭐', 'Quin cel té poques estrelles?', 'Which sky has only a few stars?', ['⭐', 'poques', 'few'], [['⭐⭐⭐⭐⭐⭐', 'moltes', 'many']]],
    ['🍬', 'Quin pot de caramels està buit?', 'Which candy jar is empty?', ['🫙', 'buit', 'empty'], [['🍬🍬🍬🍬', 'ple', 'full']]],
    ['🛁', 'Per banyar-nos, com ha d\'estar la banyera?', 'To take a bath, how should the bathtub be?', ['🛁', 'plena d\'aigua', 'full of water'], [['🕳️', 'buida', 'empty']]],
  ] };
  P['m-sortshape'] = { k: 'sort', q: ['Posa cada forma a la seva caixa: les rodones i les quadrades.', 'Put each shape in its box: the circles and the squares.'], noText: true,
    bins: [['c', '⚪', 'Rodones', 'Circles'], ['s', '⬜', 'Quadrades', 'Squares']],
    items: [['🔴', 'rodona vermella', 'red circle', 'c'], ['🟠', 'rodona taronja', 'orange circle', 'c'], ['🟡', 'rodona groga', 'yellow circle', 'c'], ['🟢', 'rodona verda', 'green circle', 'c'], ['🔵', 'rodona blava', 'blue circle', 'c'], ['🟣', 'rodona lila', 'purple circle', 'c'],
      ['🟥', 'quadrat vermell', 'red square', 's'], ['🟧', 'quadrat taronja', 'orange square', 's'], ['🟨', 'quadrat groc', 'yellow square', 's'], ['🟩', 'quadrat verd', 'green square', 's'], ['🟦', 'quadrat blau', 'blue square', 's'], ['🟪', 'quadrat lila', 'purple square', 's']],
    hint: ['Les rodones no tenen puntes. Els quadrats tenen quatre puntes.', 'Circles have no corners. Squares have four corners.'] };

  // I4
  P['m-heavy'] = { k: 'pic', items: [
    ['⚖️', 'Què pesa més?', 'What is heavier?', ['🐘', 'l\'elefant', 'the elephant'], [['🐭', 'el ratolí', 'the mouse'], ['🐦', 'l\'ocell', 'the bird']]],
    ['⚖️', 'Què pesa menys?', 'What is lighter?', ['🪶', 'la ploma', 'the feather'], [['🧱', 'el totxo', 'the brick'], ['🍉', 'la síndria', 'the watermelon']]],
    ['⚖️', 'Què pesa més?', 'What is heavier?', ['🚗', 'el cotxe', 'the car'], [['🚲', 'la bicicleta', 'the bike'], ['🛴', 'el patinet', 'the scooter']]],
    ['⚖️', 'Què pesa menys?', 'What is lighter?', ['🎈', 'el globus', 'the balloon'], [['🎳', 'la bola', 'the bowling ball'], ['🪨', 'la pedra', 'the rock']]],
    ['⚖️', 'Què pesa més?', 'What is heavier?', ['🍉', 'la síndria', 'the watermelon'], [['🍒', 'la cirera', 'the cherry'], ['🍇', 'el raïm', 'the grapes']]],
    ['⚖️', 'Què pesa menys?', 'What is lighter?', ['🍃', 'la fulla', 'the leaf'], [['🎃', 'la carabassa', 'the pumpkin'], ['🪵', 'el tronc', 'the log']]],
    ['⚖️', 'Qui pesa més?', 'Who is heavier?', ['🐻', 'l\'ós', 'the bear'], [['🐝', 'l\'abella', 'the bee'], ['🐞', 'la marieta', 'the ladybug']]],
    ['⚖️', 'Què pesa més?', 'What is heavier?', ['🚚', 'el camió', 'the truck'], [['🪁', 'l\'estel', 'the kite'], ['🧦', 'el mitjó', 'the sock']]],
  ], hint: ['Pensa si ho podries aixecar amb una mà.', 'Think about whether you could lift it with one hand.'] };
  P['m-daynight'] = { k: 'sort', q: ['Què fem de dia i què fem de nit?', 'What do we do during the day and what do we do at night?'],
    bins: [['d', '☀️', 'De dia', 'Day'], ['n', '🌙', 'De nit', 'Night']],
    items: [['🏫', 'anar a l\'escola', 'go to school', 'd'], ['🛝', 'jugar al parc', 'play at the park', 'd'], ['🥐', 'esmorzar', 'have breakfast', 'd'], ['🏖️', 'anar a la platja', 'go to the beach', 'd'], ['🌻', 'regar les plantes', 'water the plants', 'd'],
      ['😴', 'dormir', 'sleep', 'n'], ['🌜', 'mirar la lluna', 'look at the moon', 'n'], ['🦉', 'sentir el mussol', 'hear the owl', 'n'], ['🛌', 'anar al llit', 'go to bed', 'n'], ['⭐', 'veure les estrelles', 'see the stars', 'n']] };
  P['m-front'] = { k: 'pic', items: [
    ['🚂', 'Què va al davant del tren?', 'What goes at the front of the train?', ['🚂', 'la locomotora', 'the engine'], [['🚃', 'un vagó', 'a car']]],
    ['🧒', 'On tenim la cara: al davant o al darrere?', 'Where is our face: at the front or at the back?', ['😀', 'al davant', 'at the front'], [['🔙', 'al darrere', 'at the back']]],
    ['🐕', 'On té la cua el gos?', 'Where is the dog\'s tail?', ['🔙', 'al darrere', 'at the back'], [['😀', 'al davant', 'at the front']]],
    ['🏃', 'Qui guanya la cursa: el de davant o el de darrere?', 'Who wins the race: the one in front or the one behind?', ['🥇', 'el de davant', 'the one in front'], [['🐢', 'el de darrere', 'the one behind']]],
    ['🏠', 'Per on entrem a casa normalment?', 'Where do we usually go into the house?', ['🚪', 'per la porta del davant', 'through the front door'], [['🪟', 'per la finestra', 'through the window'], ['🏚️', 'per la teulada', 'through the roof']]],
    ['📏', 'Què és més a prop de la casa: l\'arbre o la muntanya?', 'What is closer to the house: the tree or the mountain?', ['🌳', 'l\'arbre, a prop', 'the tree, near'], [['🏔️', 'la muntanya, lluny', 'the mountain, far']]],
    ['🔭', 'Què és molt lluny de nosaltres?', 'What is very far from us?', ['⭐', 'les estrelles', 'the stars'], [['👟', 'les sabates', 'our shoes'], ['🪑', 'la cadira', 'the chair']]],
    ['👋', 'Què és a prop teu ara mateix?', 'What is near you right now?', ['✋', 'la teva mà', 'your hand'], [['🌙', 'la lluna', 'the moon'], ['🗼', 'una torre d\'un altre país', 'a tower in another country']]],
  ] };
  P['m-legs'] = { k: 'pic', items: [
    ['🐔', 'Quantes potes té la gallina?', 'How many legs does a hen have?', ['2️⃣', 'dues', 'two'], [['4️⃣', 'quatre', 'four'], ['6️⃣', 'sis', 'six']]],
    ['🐶', 'Quantes potes té el gos?', 'How many legs does a dog have?', ['4️⃣', 'quatre', 'four'], [['2️⃣', 'dues', 'two'], ['8️⃣', 'vuit', 'eight']]],
    ['🐞', 'Quantes potes té la marieta? Com tots els insectes...', 'How many legs does a ladybug have? Like all insects...', ['6️⃣', 'sis', 'six'], [['4️⃣', 'quatre', 'four'], ['2️⃣', 'dues', 'two']]],
    ['🕷️', 'Quantes potes té l\'aranya?', 'How many legs does a spider have?', ['8️⃣', 'vuit', 'eight'], [['6️⃣', 'sis', 'six'], ['4️⃣', 'quatre', 'four']]],
    ['🐍', 'Quantes potes té la serp?', 'How many legs does a snake have?', ['0️⃣', 'cap', 'none'], [['2️⃣', 'dues', 'two'], ['4️⃣', 'quatre', 'four']]],
    ['🧒', 'Quantes cames tens tu?', 'How many legs do you have?', ['2️⃣', 'dues', 'two'], [['4️⃣', 'quatre', 'four'], ['3️⃣', 'tres', 'three']]],
    ['🐄', 'Quantes potes té la vaca?', 'How many legs does a cow have?', ['4️⃣', 'quatre', 'four'], [['2️⃣', 'dues', 'two'], ['6️⃣', 'sis', 'six']]],
    ['🐙', 'Quants braços té el pop?', 'How many arms does an octopus have?', ['8️⃣', 'vuit', 'eight'], [['4️⃣', 'quatre', 'four'], ['5️⃣', 'cinc', 'five']]],
    ['🦆', 'Quantes potes té l\'ànec?', 'How many legs does a duck have?', ['2️⃣', 'dues', 'two'], [['4️⃣', 'quatre', 'four'], ['0️⃣', 'cap', 'none']]],
  ] };
  P['m-sortsize'] = { k: 'sort', q: ['Classifica: animals grans i animals petits.', 'Sort them: big animals and small animals.'],
    bins: [['b', '🐘', 'Grans', 'Big'], ['s', '🐜', 'Petits', 'Small']],
    items: [['🐘', 'elefant', 'elephant', 'b'], ['🦒', 'girafa', 'giraffe', 'b'], ['🐋', 'balena', 'whale', 'b'], ['🦛', 'hipopòtam', 'hippo', 'b'], ['🐻', 'ós', 'bear', 'b'], ['🐴', 'cavall', 'horse', 'b'],
      ['🐜', 'formiga', 'ant', 's'], ['🐞', 'marieta', 'ladybug', 's'], ['🐭', 'ratolí', 'mouse', 's'], ['🐝', 'abella', 'bee', 's'], ['🐌', 'cargol', 'snail', 's'], ['🐛', 'cuc', 'worm', 's']] };
  P['m-roundthings'] = { k: 'pic', items: [
    ['⚪', 'Quina cosa és rodona com un cercle?', 'Which thing is round like a circle?', ['🍪', 'la galeta', 'the cookie'], [['📘', 'el llibre', 'the book'], ['📐', 'l\'escaire', 'the set square']]],
    ['🔺', 'Quina cosa té forma de triangle?', 'Which thing is shaped like a triangle?', ['🍕', 'el tros de pizza', 'the slice of pizza'], [['⚽', 'la pilota', 'the ball'], ['🚪', 'la porta', 'the door']]],
    ['⬜', 'Quina cosa és quadrada?', 'Which thing is square?', ['🎁', 'la capsa de regal', 'the gift box'], [['🥚', 'l\'ou', 'the egg'], ['🍩', 'el dònut', 'the donut']]],
    ['⚪', 'Quina cosa és rodona?', 'Which thing is round?', ['🕐', 'el rellotge', 'the clock'], [['🧀', 'el formatge', 'the cheese'], ['📏', 'el regle', 'the ruler']]],
    ['⭐', 'Quina té forma d\'estrella?', 'Which one is shaped like a star?', ['🌟', 'l\'estrella', 'the star'], [['🌙', 'la lluna', 'the moon'], ['❤️', 'el cor', 'the heart']]],
    ['🔺', 'Quina té forma de triangle?', 'Which one is shaped like a triangle?', ['⛺', 'la tenda', 'the tent'], [['🎈', 'el globus', 'the balloon'], ['📺', 'la tele', 'the TV']]],
    ['🟫', 'Quina és un rectangle, llarga com una porta?', 'Which is a rectangle, long like a door?', ['🚪', 'la porta', 'the door'], [['🍊', 'la taronja', 'the orange'], ['🔺', 'el triangle', 'the triangle']]],
    ['⚪', 'Què és rodó i roda?', 'What is round and rolls?', ['🛞', 'la roda', 'the wheel'], [['📦', 'la capsa', 'the box'], ['🧊', 'el glaçó', 'the ice cube']]],
  ] };
  // I5
  P['m-daytime'] = { k: 'sort', q: ['Quan ho fem: al matí, a la tarda o a la nit?', 'When do we do it: in the morning, in the afternoon or at night?'],
    bins: [['m', '🌅', 'Matí', 'Morning'], ['t', '🌇', 'Tarda', 'Afternoon'], ['n', '🌙', 'Nit', 'Night']],
    items: [['⏰', 'ens despertem', 'we wake up', 'm'], ['🥣', 'esmorzem', 'we have breakfast', 'm'], ['🪥', 'ens rentem la cara', 'we wash our face', 'm'],
      ['🍰', 'berenem', 'we have a snack', 't'], ['🛝', 'anem al parc després de l\'escola', 'we go to the park after school', 't'], ['🌇', 'es pon el sol', 'the sun sets', 't'],
      ['🍲', 'sopem', 'we have dinner', 'n'], ['📖', 'llegim un conte al llit', 'we read a story in bed', 'n'], ['😴', 'dormim', 'we sleep', 'n']] };
  P['m-solids'] = { k: 'pic', items: [
    ['⚽', 'La pilota té forma d\'esfera. Quina altra cosa és una esfera?', 'A ball is a sphere. What else is a sphere?', ['🍊', 'la taronja', 'the orange'], [['📦', 'la capsa', 'the box'], ['🥫', 'la llauna', 'the can']]],
    ['🎲', 'El dau és un cub. Quina altra cosa és un cub?', 'A die is a cube. What else is a cube?', ['🧊', 'el glaçó', 'the ice cube'], [['🏀', 'la pilota', 'the ball'], ['🍦', 'el gelat', 'the ice cream cone']]],
    ['🥫', 'Quina forma té la llauna?', 'What shape is the can?', ['🥫', 'cilindre', 'cylinder'], [['🎲', 'cub', 'cube'], ['⚽', 'esfera', 'sphere']]],
    ['🍦', 'Quina cosa té forma de con?', 'Which thing is shaped like a cone?', ['🍦', 'el cucurutxo', 'the cone'], [['🧀', 'el formatge', 'the cheese'], ['🎁', 'la capsa', 'the box']]],
    ['🔁', 'Quina d\'aquestes coses pot rodar?', 'Which of these things can roll?', ['🏀', 'la pilota', 'the ball'], [['🎲', 'el dau', 'the die'], ['📦', 'la capsa', 'the box']]],
    ['📦', 'Quina cosa té cares planes i puntes?', 'Which thing has flat faces and corners?', ['📦', 'la capsa', 'the box'], [['🌍', 'el globus terraqüi', 'the globe'], ['🥚', 'l\'ou', 'the egg']]],
    ['🎉', 'El barret de festa té forma de...', 'The party hat is shaped like a...', ['🔺', 'con', 'cone'], [['⚪', 'esfera', 'sphere'], ['⬜', 'cub', 'cube']]],
    ['🌍', 'Quina forma té la Terra?', 'What shape is the Earth?', ['⚽', 'esfera', 'sphere'], [['🎲', 'cub', 'cube'], ['🥫', 'cilindre', 'cylinder']]],
  ] };
  P['m-yesterday'] = { k: 'quiz', items: [
    ['Si avui és dilluns, quin dia serà demà?', 'If today is Monday, what day will tomorrow be?', ['dimarts', 'Tuesday'], [['diumenge', 'Sunday'], ['divendres', 'Friday'], ['dijous', 'Thursday']], '📅'],
    ['Si avui és dimecres, quin dia va ser ahir?', 'If today is Wednesday, what day was yesterday?', ['dimarts', 'Tuesday'], [['dijous', 'Thursday'], ['dissabte', 'Saturday'], ['dilluns', 'Monday']], '📅'],
    ['Si avui és divendres, quin dia serà demà?', 'If today is Friday, what day will tomorrow be?', ['dissabte', 'Saturday'], [['dijous', 'Thursday'], ['dilluns', 'Monday'], ['dimecres', 'Wednesday']], '📅'],
    ['Quin dia ve després de dissabte?', 'What day comes after Saturday?', ['diumenge', 'Sunday'], [['divendres', 'Friday'], ['dilluns', 'Monday'], ['dimarts', 'Tuesday']], '🗓️'],
    ['Quin dia ve abans de dijous?', 'What day comes before Thursday?', ['dimecres', 'Wednesday'], [['divendres', 'Friday'], ['dimarts', 'Tuesday'], ['diumenge', 'Sunday']], '🗓️'],
    ['Quins dos dies no anem a l\'escola?', 'Which two days do we not go to school?', ['dissabte i diumenge', 'Saturday and Sunday'], [['dilluns i dimarts', 'Monday and Tuesday'], ['dijous i divendres', 'Thursday and Friday']], '🏡'],
    ['Quan vas néixer: ahir o fa molt de temps?', 'When were you born: yesterday or a long time ago?', ['fa molt de temps', 'a long time ago'], [['ahir', 'yesterday'], ['demà', 'tomorrow']], '👶'],
    ['El dia que ve després d\'avui es diu...', 'The day that comes after today is called...', ['demà', 'tomorrow'], [['ahir', 'yesterday'], ['abans d\'ahir', 'the day before yesterday']], '⏩'],
    ['El dia que ja ha passat, abans d\'avui, es diu...', 'The day that has passed, before today, is called...', ['ahir', 'yesterday'], [['demà', 'tomorrow'], ['demà passat', 'the day after tomorrow']], '⏪'],
    ['Quants dies té una setmana?', 'How many days are in a week?', ['set', 'seven'], [['cinc', 'five'], ['deu', 'ten'], ['tres', 'three']], '📆'],
  ], hint: ['Recorda els dies en ordre: dilluns, dimarts, dimecres, dijous, divendres, dissabte, diumenge.', 'Remember the days in order: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.'] };

  /* ================= Lògica ================= */
  // I3
  P['lg-twin'] = { k: 'pairs', noText: true, q: ['Busca la parella de cada dibuix: són iguals.', 'Find the match for each picture: they are the same.'],
    items: [['🐶', 'gos', 'dog', '🐶', 'gos', 'dog'], ['🍓', 'maduixa', 'strawberry', '🍓', 'maduixa', 'strawberry'], ['🚗', 'cotxe', 'car', '🚗', 'cotxe', 'car'], ['⭐', 'estrella', 'star', '⭐', 'estrella', 'star'],
      ['🐱', 'gat', 'cat', '🐱', 'gat', 'cat'], ['🌸', 'flor', 'flower', '🌸', 'flor', 'flower'], ['⚽', 'pilota', 'ball', '⚽', 'pilota', 'ball'], ['🍌', 'plàtan', 'banana', '🍌', 'plàtan', 'banana'], ['🦋', 'papallona', 'butterfly', '🦋', 'papallona', 'butterfly']] };
  P['lg-samecolor'] = { k: 'pic', noText: true, items: [
    ['🍎', 'Quin és del mateix color que la poma?', 'Which one is the same color as the apple?', ['🍓', 'la maduixa', 'the strawberry'], [['🍌', 'el plàtan', 'the banana'], ['🥦', 'el bròquil', 'the broccoli'], ['🫐', 'els nabius', 'the blueberries']]],
    ['🍌', 'Quin és del mateix color que el plàtan?', 'Which one is the same color as the banana?', ['🌻', 'el gira-sol', 'the sunflower'], [['🍇', 'el raïm', 'the grapes'], ['🐸', 'la granota', 'the frog'], ['🍅', 'el tomàquet', 'the tomato']]],
    ['🐸', 'Quin és del mateix color que la granota?', 'Which one is the same color as the frog?', ['🥒', 'el cogombre', 'the cucumber'], [['🍊', 'la taronja', 'the orange'], ['🐷', 'el porc', 'the pig'], ['☁️', 'el núvol', 'the cloud']]],
    ['🫐', 'Quin és del mateix color que els nabius?', 'Which one is the same color as the blueberries?', ['🐳', 'la balena', 'the whale'], [['🍋', 'la llimona', 'the lemon'], ['🌹', 'la rosa', 'the rose'], ['🌲', 'el pi', 'the pine tree']]],
    ['🍊', 'Quin és del mateix color que la taronja?', 'Which one is the same color as the orange?', ['🥕', 'la pastanaga', 'the carrot'], [['🍆', 'l\'albergínia', 'the eggplant'], ['🥬', 'l\'enciam', 'the lettuce'], ['🐳', 'la balena', 'the whale']]],
    ['🐷', 'Quin és del mateix color que el porquet?', 'Which one is the same color as the piglet?', ['🌸', 'la flor rosa', 'the pink flower'], [['🌳', 'l\'arbre', 'the tree'], ['🌽', 'el blat de moro', 'the corn'], ['🐻', 'l\'ós', 'the bear']]],
    ['⛄', 'Quin és del mateix color que el ninot de neu?', 'Which one is the same color as the snowman?', ['☁️', 'el núvol', 'the cloud'], [['🍫', 'la xocolata', 'the chocolate'], ['🍒', 'les cireres', 'the cherries'], ['🍀', 'el trèvol', 'the clover']]],
    ['🍇', 'Quin és del mateix color que el raïm?', 'Which one is the same color as the grapes?', ['🍆', 'l\'albergínia', 'the eggplant'], [['🍋', 'la llimona', 'the lemon'], ['🥕', 'la pastanaga', 'the carrot'], ['🐸', 'la granota', 'the frog']]],
  ] };
  P['lg-notone'] = { k: 'pic', items: [
    ['🐶🐱🐰', 'Quin no és un animal?', 'Which one is not an animal?', ['🚗', 'el cotxe', 'the car'], [['🐮', 'la vaca', 'the cow'], ['🐔', 'la gallina', 'the hen']]],
    ['🍎🍐🍌', 'Quin no és una fruita?', 'Which one is not a fruit?', ['👟', 'la sabata', 'the shoe'], [['🍇', 'el raïm', 'the grapes'], ['🍓', 'la maduixa', 'the strawberry']]],
    ['🚗🚌🚲', 'Quin no serveix per anar d\'un lloc a l\'altre?', 'Which one is not for going places?', ['🍰', 'el pastís', 'the cake'], [['🚂', 'el tren', 'the train'], ['✈️', 'l\'avió', 'the airplane']]],
    ['👕👖🧦', 'Quin no és roba?', 'Which one is not clothing?', ['🥕', 'la pastanaga', 'the carrot'], [['🧥', 'l\'abric', 'the coat'], ['🧢', 'la gorra', 'the cap']]],
    ['🧸🪀⚽', 'Quin no és una joguina?', 'Which one is not a toy?', ['🪥', 'el raspall de dents', 'the toothbrush'], [['🪁', 'l\'estel', 'the kite'], ['🎲', 'el dau', 'the die']]],
    ['🌸🌻🌷', 'Quina no és una flor?', 'Which one is not a flower?', ['🐟', 'el peix', 'the fish'], [['🌹', 'la rosa', 'the rose'], ['🌼', 'la margarida', 'the daisy']]],
    ['🥁🎸🎹', 'Quin no és un instrument?', 'Which one is not an instrument?', ['🥄', 'la cullera', 'the spoon'], [['🎺', 'la trompeta', 'the trumpet'], ['🎻', 'el violí', 'the violin']]],
    ['🐟🐬🐙', 'Quin no viu al mar?', 'Which one does not live in the sea?', ['🐄', 'la vaca', 'the cow'], [['🦀', 'el cranc', 'the crab'], ['🐳', 'la balena', 'the whale']]],
  ] };
  P['lg-grow3'] = { k: 'order', q: ['Ordena-ho: ', 'Put it in order: '], icon: '🌱', items: [
    { ca: 'De l\'ou a la gallina', en: 'From egg to hen', s: [['🥚', 'ou', 'egg'], ['🐣', 'pollet', 'chick'], ['🐔', 'gallina', 'hen']] },
    { ca: 'La flor creix', en: 'The flower grows', s: [['🌰', 'llavor', 'seed'], ['🌱', 'brot', 'sprout'], ['🌷', 'flor', 'flower']] },
    { ca: 'Ens mengem la poma', en: 'We eat the apple', s: [['🍎', 'poma sencera', 'whole apple'], ['🍏', 'mossegada', 'a bite'], ['🍽️', 'ja no en queda', 'all gone']] },
    { ca: 'Bufem el globus', en: 'We blow up the balloon', s: [['🫧', 'bufem', 'blow'], ['🎈', 'globus inflat', 'balloon blown up'], ['🎉', 'festa', 'party']] },
    { ca: 'Fem un ninot de neu', en: 'We make a snowman', s: [['❄️', 'neva', 'it snows'], ['⛄', 'ninot de neu', 'snowman'], ['💧', 'es fon', 'it melts']] },
    { ca: 'Anem a dormir', en: 'We go to sleep', s: [['🛁', 'bany', 'bath'], ['🛏️', 'al llit', 'into bed'], ['😴', 'a dormir', 'sleep']] },
    { ca: 'La granota creix', en: 'The frog grows', s: [['🥚', 'ou', 'egg'], ['🐟', 'cullerot', 'tadpole'], ['🐸', 'granota', 'frog']] },
  ] };
  P['lg-hotcold'] = { k: 'sort', q: ['Classifica: coses calentes i coses fredes.', 'Sort them: hot things and cold things.'],
    bins: [['h', '🔥', 'Calent', 'Hot'], ['c', '❄️', 'Fred', 'Cold']],
    items: [['☀️', 'el sol', 'the sun', 'h'], ['🔥', 'el foc', 'the fire', 'h'], ['☕', 'la xocolata desfeta', 'hot chocolate', 'h'], ['🍲', 'la sopa', 'the soup', 'h'], ['🌋', 'el volcà', 'the volcano', 'h'], ['🕯️', 'l\'espelma', 'the candle', 'h'],
      ['🧊', 'el gel', 'the ice', 'c'], ['⛄', 'el ninot de neu', 'the snowman', 'c'], ['🍦', 'el gelat', 'the ice cream', 'c'], ['🐧', 'el pingüí', 'the penguin', 'c'], ['❄️', 'la neu', 'the snow', 'c'], ['🥶', 'quan tremolem', 'when we shiver', 'c']] };
  // I4
  P['lg-odd4'] = { k: 'pic', items: [
    ['🦅🐦🦋', 'Tots poden volar menys un. Quin no vola?', 'All of them fly except one. Which one cannot fly?', ['🐢', 'la tortuga', 'the turtle'], [['🐝', 'l\'abella', 'the bee'], ['🦉', 'el mussol', 'the owl']]],
    ['🔴🍓🍒', 'Tots són vermells menys un. Quin?', 'All are red except one. Which one?', ['🍋', 'la llimona', 'the lemon'], [['🍅', 'el tomàquet', 'the tomato'], ['🌹', 'la rosa', 'the rose']]],
    ['🐟🐠🐬', 'Tots neden al mar menys un. Quin?', 'All swim in the sea except one. Which one?', ['🐒', 'el mico', 'the monkey'], [['🐙', 'el pop', 'the octopus'], ['🦈', 'el tauró', 'the shark']]],
    ['🍦🧊⛄', 'Tots són freds menys un. Quin?', 'All are cold except one. Which one?', ['🔥', 'el foc', 'the fire'], [['❄️', 'la neu', 'the snow'], ['🥶', 'la cara de fred', 'the cold face']]],
    ['✏️🖍️🖊️', 'Tots serveixen per escriure o dibuixar menys un. Quin?', 'All are for writing or drawing except one. Which one?', ['🍴', 'la forquilla', 'the fork'], [['🖌️', 'el pinzell', 'the paintbrush'], ['🖋️', 'la ploma', 'the pen']]],
    ['🚒🚑🚓', 'Tots són vehicles d\'emergència menys un. Quin?', 'All are emergency vehicles except one. Which one?', ['🚜', 'el tractor', 'the tractor'], [['🚁', 'l\'helicòpter de rescat', 'the rescue helicopter']]],
    ['☀️🌙⭐', 'Tots són al cel menys un. Quin?', 'All are in the sky except one. Which one?', ['🐌', 'el cargol', 'the snail'], [['☁️', 'el núvol', 'the cloud'], ['🌈', 'l\'arc de Sant Martí', 'the rainbow']]],
    ['🥄🍴🍽️', 'Tots són de la cuina menys un. Quin?', 'All belong in the kitchen except one. Which one?', ['🛏️', 'el llit', 'the bed'], [['🥣', 'el bol', 'the bowl'], ['🍳', 'la paella', 'the frying pan']]],
  ] };
  P['lg-order4'] = { k: 'order', icon: '🎞️', items: [
    { ca: 'La papallona', en: 'The butterfly', s: [['🥚', 'ou', 'egg'], ['🐛', 'eruga', 'caterpillar'], ['🫘', 'crisàlide', 'chrysalis'], ['🦋', 'papallona', 'butterfly']] },
    { ca: 'Plantem una llavor', en: 'We plant a seed', s: [['🕳️', 'fem un forat', 'dig a hole'], ['🌰', 'hi posem la llavor', 'put in the seed'], ['💧', 'la reguem', 'water it'], ['🌻', 'surt una flor', 'a flower grows']] },
    { ca: 'Fem un pastís', en: 'We bake a cake', s: [['🥚', 'trenquem els ous', 'crack the eggs'], ['🥣', 'ho barregem', 'mix it'], ['🔥', 'ho posem al forn', 'put it in the oven'], ['🎂', 'ens el mengem', 'eat it']] },
    { ca: 'Un dia de pluja', en: 'A rainy day', s: [['☁️', 'es fa núvol', 'it gets cloudy'], ['🌧️', 'plou', 'it rains'], ['☀️', 'surt el sol', 'the sun comes out'], ['🌈', 'surt l\'arc de Sant Martí', 'a rainbow appears']] },
    { ca: 'Ens vestim', en: 'We get dressed', s: [['🩲', 'calces o calçotets', 'underwear'], ['👕', 'samarreta', 't-shirt'], ['👖', 'pantalons', 'pants'], ['👟', 'sabates', 'shoes']] },
    { ca: 'L\'aniversari', en: 'The birthday', s: [['💌', 'convidem els amics', 'invite friends'], ['🎂', 'bufem les espelmes', 'blow out the candles'], ['🎁', 'obrim els regals', 'open the gifts'], ['👋', 'ens diem adéu', 'say goodbye']] },
    { ca: 'Escrivim una carta', en: 'We write a letter', s: [['✏️', 'l\'escrivim', 'write it'], ['✉️', 'la posem al sobre', 'put it in the envelope'], ['📮', 'la tirem a la bústia', 'post it'], ['📬', 'arriba a casa', 'it arrives']] },
  ] };
  P['lg-jobs'] = { k: 'pairs', q: ['Uneix cada persona amb l\'eina de la seva feina.', 'Match each person with the tool of their job.'],
    items: [['🧑‍🍳', 'cuiner', 'cook', '🍳', 'paella', 'frying pan'], ['🧑‍🚒', 'bomber', 'firefighter', '🧯', 'extintor', 'fire extinguisher'], ['🧑‍⚕️', 'metgessa', 'doctor', '🩺', 'fonendoscopi', 'stethoscope'], ['🧑‍🌾', 'pagès', 'farmer', '🚜', 'tractor', 'tractor'],
      ['🧑‍🎨', 'pintora', 'painter', '🎨', 'paleta', 'palette'], ['🧑‍🏫', 'mestre', 'teacher', '📚', 'llibres', 'books'], ['🧑‍🚀', 'astronauta', 'astronaut', '🚀', 'coet', 'rocket'], ['💇', 'perruquera', 'hairdresser', '✂️', 'tisores', 'scissors'], ['🧑‍🔧', 'mecànic', 'mechanic', '🔧', 'clau anglesa', 'wrench']] };
  P['lg-fly'] = { k: 'sort', q: ['Classifica: què vola i què no vola?', 'Sort them: what flies and what does not fly?'],
    bins: [['y', '🪽', 'Vola', 'Flies'], ['n', '🚫', 'No vola', 'Does not fly']],
    items: [['🦅', 'àguila', 'eagle', 'y'], ['🦋', 'papallona', 'butterfly', 'y'], ['✈️', 'avió', 'airplane', 'y'], ['🐝', 'abella', 'bee', 'y'], ['🚁', 'helicòpter', 'helicopter', 'y'], ['🪁', 'estel', 'kite', 'y'],
      ['🐘', 'elefant', 'elephant', 'n'], ['🐢', 'tortuga', 'turtle', 'n'], ['🚗', 'cotxe', 'car', 'n'], ['🐟', 'peix', 'fish', 'n'], ['🐌', 'cargol', 'snail', 'n'], ['🐧', 'pingüí', 'penguin', 'n']],
    hint: ['Compte! El pingüí és un ocell, però no vola.', 'Careful! The penguin is a bird, but it cannot fly.'] };
  P['lg-landsea'] = { k: 'sort', q: ['On viuen: a la terra o a l\'aigua?', 'Where do they live: on land or in the water?'],
    bins: [['l', '🌳', 'Terra', 'Land'], ['w', '🌊', 'Aigua', 'Water']],
    items: [['🦁', 'lleó', 'lion', 'l'], ['🐄', 'vaca', 'cow', 'l'], ['🐇', 'conill', 'rabbit', 'l'], ['🐿️', 'esquirol', 'squirrel', 'l'], ['🦒', 'girafa', 'giraffe', 'l'], ['🐐', 'cabra', 'goat', 'l'],
      ['🐟', 'peix', 'fish', 'w'], ['🐙', 'pop', 'octopus', 'w'], ['🐳', 'balena', 'whale', 'w'], ['🦈', 'tauró', 'shark', 'w'], ['🐠', 'peix tropical', 'tropical fish', 'w'], ['🦑', 'calamar', 'squid', 'w']] };
  P['lg-next'] = { k: 'pic', noText: true, items: [
    ['☀️🌙☀️🌙☀️ ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🌙', 'lluna', 'moon'], [['☀️', 'sol', 'sun'], ['⭐', 'estrella', 'star']]],
    ['🍎🍌🍎🍌🍎 ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🍌', 'plàtan', 'banana'], [['🍎', 'poma', 'apple'], ['🍇', 'raïm', 'grapes']]],
    ['🐶🐶🐱🐶🐶 ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🐱', 'gat', 'cat'], [['🐶', 'gos', 'dog'], ['🐭', 'ratolí', 'mouse']]],
    ['🔴🟡🔵🔴🟡 ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🔵', 'blau', 'blue'], [['🔴', 'vermell', 'red'], ['🟡', 'groc', 'yellow']]],
    ['⬆️⬇️⬆️⬇️⬆️ ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['⬇️', 'avall', 'down'], [['⬆️', 'amunt', 'up'], ['➡️', 'dreta', 'right']]],
    ['🌸🌸🍃🌸🌸 ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🍃', 'fulla', 'leaf'], [['🌸', 'flor', 'flower'], ['🌳', 'arbre', 'tree']]],
    ['🚗🚌🚲🚗🚌 ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🚲', 'bici', 'bike'], [['🚗', 'cotxe', 'car'], ['🚌', 'autobús', 'bus']]],
    ['⭐⭐❤️⭐⭐ ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['❤️', 'cor', 'heart'], [['⭐', 'estrella', 'star'], ['🌙', 'lluna', 'moon']]],
    ['🐸🐸🦆🦆🐸🐸 ❓', 'Què ve ara a la sèrie?', 'What comes next in the pattern?', ['🦆', 'ànec', 'duck'], [['🐸', 'granota', 'frog'], ['🐟', 'peix', 'fish']]],
  ], hint: ['Digues la sèrie en veu alta i escolta què es repeteix.', 'Say the pattern out loud and listen to what repeats.'] };
  P['lg-clues'] = { k: 'pic', items: [
    ['🔍', 'No vola, té quatre potes i fa bub, bub. Qui és?', 'It cannot fly, it has four legs and says woof, woof. Who is it?', ['🐶', 'el gos', 'the dog'], [['🐦', 'l\'ocell', 'the bird'], ['🐱', 'el gat', 'the cat']]],
    ['🔍', 'És una fruita, és groga però no és un plàtan. Què és?', 'It is a fruit, it is yellow but it is not a banana. What is it?', ['🍋', 'la llimona', 'the lemon'], [['🍌', 'el plàtan', 'the banana'], ['🍎', 'la poma', 'the apple']]],
    ['🔍', 'Té rodes, però no té motor. Què és?', 'It has wheels but no engine. What is it?', ['🚲', 'la bicicleta', 'the bike'], [['🚗', 'el cotxe', 'the car'], ['🛥️', 'la barca', 'the boat']]],
    ['🔍', 'Viu al mar i no és un peix: té vuit braços. Qui és?', 'It lives in the sea and is not a fish: it has eight arms. Who is it?', ['🐙', 'el pop', 'the octopus'], [['🐟', 'el peix', 'the fish'], ['🦀', 'el cranc', 'the crab']]],
    ['🔍', 'És un animal petit, vola i fa mel. Qui és?', 'It is a small animal, it flies and makes honey. Who is it?', ['🐝', 'l\'abella', 'the bee'], [['🦋', 'la papallona', 'the butterfly'], ['🐜', 'la formiga', 'the ant']]],
    ['🔍', 'Ens el posem al cap quan fa fred, però no és una gorra. Què és?', 'We put it on our head when it is cold, but it is not a cap. What is it?', ['🧶', 'el barret de llana', 'the wool hat'], [['🧢', 'la gorra', 'the cap'], ['🧤', 'els guants', 'the gloves']]],
    ['🔍', 'És molt gran, és gris i té una trompa. Qui és?', 'It is very big, it is gray and it has a trunk. Who is it?', ['🐘', 'l\'elefant', 'the elephant'], [['🦏', 'el rinoceront', 'the rhino'], ['🐭', 'el ratolí', 'the mouse']]],
    ['🔍', 'No és un animal, és verd i creix a l\'hort. Què és?', 'It is not an animal, it is green and grows in the garden. What is it?', ['🥬', 'l\'enciam', 'the lettuce'], [['🐸', 'la granota', 'the frog'], ['🥕', 'la pastanaga', 'the carrot']]],
  ], hint: ['Escolta totes les pistes i descarta els que no les compleixen.', 'Listen to all the clues and rule out the ones that do not fit.'] };
  P['lg-cause4'] = { k: 'pic', items: [
    ['🧊☀️', 'Què passa si deixem el gel al sol?', 'What happens if we leave ice in the sun?', ['💧', 'es fon i es fa aigua', 'it melts into water'], [['🧊', 'es fa més gran', 'it gets bigger'], ['🔥', 's\'encén', 'it catches fire']]],
    ['🎈📌', 'Què passa si punxem el globus?', 'What happens if we pop the balloon?', ['💥', 'peta', 'it pops'], [['🎈', 'es fa més gran', 'it gets bigger'], ['🌈', 'canvia de color', 'it changes color']]],
    ['🌱💧', 'Què passa si reguem la planta cada dia?', 'What happens if we water the plant every day?', ['🌻', 'creix', 'it grows'], [['🥀', 'es mustiga', 'it wilts'], ['❄️', 'es glaça', 'it freezes']]],
    ['🥚🍳', 'Què passa si posem l\'ou a la paella?', 'What happens if we put the egg in the frying pan?', ['🍳', 'es cou', 'it cooks'], [['🐣', 'surt un pollet', 'a chick comes out'], ['🧊', 'es glaça', 'it freezes']]],
    ['🌧️👕', 'Què passa si sortim sota la pluja sense paraigua?', 'What happens if we go out in the rain without an umbrella?', ['💦', 'ens mullem', 'we get wet'], [['🔥', 'tenim calor', 'we get hot'], ['😴', 'ens adormim', 'we fall asleep']]],
    ['🍦☀️', 'Què passa amb el gelat a la platja?', 'What happens to the ice cream at the beach?', ['🫠', 'es desfà', 'it melts'], [['🧊', 'es fa més dur', 'it gets harder'], ['🌟', 'brilla', 'it shines']]],
    ['🍪🐶', 'Què passa si deixem la galeta a terra al costat del gos?', 'What happens if we leave the cookie on the floor next to the dog?', ['😋', 'se la menja', 'it eats it'], [['📚', 'la llegeix', 'it reads it'], ['🎵', 'canta', 'it sings']]],
    ['⚽🪟', 'Què pot passar si juguem a pilota a prop d\'una finestra?', 'What can happen if we play ball near a window?', ['💔', 'es pot trencar el vidre', 'the glass can break'], [['🌸', 'surten flors', 'flowers grow'], ['🌙', 'es fa de nit', 'it gets dark']]],
  ] };
  // I5
  P['lg-analog5'] = { k: 'pic', items: [
    ['🐦➡️🪺 · 🐝➡️❓', 'L\'ocell viu al niu. I l\'abella on viu?', 'The bird lives in the nest. Where does the bee live?', ['🍯', 'al rusc', 'in the hive'], [['🌊', 'al mar', 'in the sea'], ['🏠', 'en una casa', 'in a house']]],
    ['🐟➡️🌊 · 🐫➡️❓', 'El peix viu al mar. I el camell?', 'The fish lives in the sea. And the camel?', ['🏜️', 'al desert', 'in the desert'], [['🧊', 'al pol nord', 'at the North Pole'], ['🌊', 'al mar', 'in the sea']]],
    ['🧤➡️✋ · 🧦➡️❓', 'El guant va a la mà. I el mitjó?', 'The glove goes on the hand. And the sock?', ['🦶', 'al peu', 'on the foot'], [['👂', 'a l\'orella', 'on the ear'], ['👃', 'al nas', 'on the nose']]],
    ['🐄➡️🥛 · 🐔➡️❓', 'La vaca ens dona llet. I la gallina?', 'The cow gives us milk. And the hen?', ['🥚', 'ous', 'eggs'], [['🧀', 'formatge', 'cheese'], ['🍯', 'mel', 'honey']]],
    ['☀️➡️🕶️ · 🌧️➡️❓', 'Quan fa sol ens posem ulleres de sol. I quan plou?', 'When it is sunny we wear sunglasses. And when it rains?', ['☂️', 'paraigua', 'umbrella'], [['🩱', 'banyador', 'swimsuit'], ['🧢', 'gorra', 'cap']]],
    ['✏️➡️📝 · 🖌️➡️❓', 'Amb el llapis escrivim. I amb el pinzell?', 'With a pencil we write. And with a paintbrush?', ['🎨', 'pintem', 'we paint'], [['🍽️', 'mengem', 'we eat'], ['🧹', 'escombrem', 'we sweep']]],
    ['🐱➡️🐟 · 🐰➡️❓', 'Al gat li agrada el peix. I al conill?', 'The cat likes fish. And the rabbit?', ['🥕', 'la pastanaga', 'the carrot'], [['🦴', 'l\'os', 'the bone'], ['🧀', 'el formatge', 'the cheese']]],
    ['👁️➡️👀 · 👂➡️❓', 'Amb els ulls mirem. I amb les orelles?', 'We look with our eyes. And with our ears?', ['🎵', 'escoltem', 'we listen'], [['🍓', 'tastem', 'we taste'], ['🌸', 'olorem', 'we smell']]],
  ], hint: ['Pensa com van junts els dos primers i busca la mateixa relació.', 'Think about how the first two go together and find the same link.'] };
  P['lg-order5'] = { k: 'order', extra: 1, icon: '🎬', items: [
    { ca: 'De la llavor a la poma', en: 'From seed to apple', s: [['🌰', 'llavor', 'seed'], ['🌱', 'brot', 'sprout'], ['🌳', 'arbre', 'tree'], ['🌸', 'flors', 'blossoms'], ['🍎', 'pomes', 'apples']] },
    { ca: 'Fem una pizza', en: 'We make a pizza', s: [['🫓', 'estirem la massa', 'roll the dough'], ['🍅', 'posem tomàquet', 'add tomato'], ['🧀', 'posem formatge', 'add cheese'], ['🔥', 'al forn', 'bake it'], ['🍕', 'a menjar!', 'eat!']] },
    { ca: 'Anem d\'excursió', en: 'We go on a hike', s: [['🎒', 'fem la motxilla', 'pack the backpack'], ['🚌', 'agafem l\'autobús', 'take the bus'], ['🥾', 'caminem', 'walk'], ['🥪', 'dinem', 'have lunch'], ['🏠', 'tornem a casa', 'go back home']] },
    { ca: 'La granota', en: 'The frog', s: [['🫧', 'ous a l\'aigua', 'eggs in the water'], ['🐟', 'cullerot', 'tadpole'], ['🦵', 'li surten potes', 'it grows legs'], ['🐸', 'granota petita', 'little frog'], ['🦟', 'caça mosquits', 'catches mosquitoes']] },
    { ca: 'Un dia d\'escola', en: 'A school day', s: [['⏰', 'ens llevem', 'get up'], ['🥣', 'esmorzem', 'have breakfast'], ['🏫', 'anem a l\'escola', 'go to school'], ['🍝', 'dinem', 'have lunch'], ['🛝', 'juguem al pati', 'play outside']] },
    { ca: 'Construïm una casa', en: 'We build a house', s: [['📐', 'fem el plànol', 'draw the plan'], ['🧱', 'posem els totxos', 'lay the bricks'], ['🏗️', 'aixequem les parets', 'build the walls'], ['🏠', 'posem la teulada', 'put on the roof'], ['🎉', 'hi anem a viure', 'move in']] },
  ] };
  P['lg-pattern5'] = { k: 'pic', noText: true, more: 1, items: [
    ['🔴🔵🟢🔴🔵 ❓', 'Quin color va ara?', 'Which color comes next?', ['🟢', 'verd', 'green'], [['🔴', 'vermell', 'red'], ['🔵', 'blau', 'blue'], ['🟡', 'groc', 'yellow']]],
    ['🐱🐱🐶🐱🐱 ❓', 'Quin animal va ara?', 'Which animal comes next?', ['🐶', 'gos', 'dog'], [['🐱', 'gat', 'cat'], ['🐰', 'conill', 'rabbit']]],
    ['1️⃣2️⃣3️⃣1️⃣2️⃣ ❓', 'Quin número va ara?', 'Which number comes next?', ['3️⃣', 'tres', 'three'], [['1️⃣', 'u', 'one'], ['2️⃣', 'dos', 'two'], ['4️⃣', 'quatre', 'four']]],
    ['🌑🌓🌕🌑🌓 ❓', 'Quina lluna va ara?', 'Which moon comes next?', ['🌕', 'lluna plena', 'full moon'], [['🌑', 'lluna nova', 'new moon'], ['🌓', 'quart creixent', 'half moon']]],
    ['🍎🍎🍐🍐🍎🍎 ❓', 'Quina fruita va ara?', 'Which fruit comes next?', ['🍐', 'pera', 'pear'], [['🍎', 'poma', 'apple'], ['🍊', 'taronja', 'orange']]],
    ['🔺🔺⚪🔺🔺 ❓', 'Quina forma va ara?', 'Which shape comes next?', ['⚪', 'cercle', 'circle'], [['🔺', 'triangle', 'triangle'], ['⬜', 'quadrat', 'square']]],
    ['🌱🌿🌳🌱🌿 ❓', 'Què va ara?', 'What comes next?', ['🌳', 'arbre', 'tree'], [['🌱', 'brot', 'sprout'], ['🌿', 'planta', 'plant'], ['🍂', 'fulla seca', 'dry leaf']]],
    ['🐣🐥🐔🐣🐥 ❓', 'Què va ara?', 'What comes next?', ['🐔', 'gallina', 'hen'], [['🐣', 'pollet que surt de l\'ou', 'hatching chick'], ['🥚', 'ou', 'egg']]],
  ], hint: ['Busca el tros que es repeteix i continua.', 'Find the part that repeats and keep going.'] };
  P['lg-roll'] = { k: 'sort', q: ['Classifica: què roda i què no roda?', 'Sort them: what rolls and what does not roll?'],
    bins: [['r', '🛞', 'Roda', 'Rolls'], ['n', '📦', 'No roda', 'Does not roll']],
    items: [['⚽', 'pilota', 'ball', 'r'], ['🛞', 'roda', 'wheel', 'r'], ['🍊', 'taronja', 'orange', 'r'], ['🎾', 'pilota de tennis', 'tennis ball', 'r'], ['🪙', 'moneda de cantó', 'coin on its edge', 'r'], ['🥫', 'llauna estirada', 'can on its side', 'r'],
      ['📦', 'capsa', 'box', 'n'], ['📚', 'llibres', 'books', 'n'], ['🧊', 'glaçó', 'ice cube', 'n'], ['🪑', 'cadira', 'chair', 'n'], ['🎲', 'dau', 'die', 'n'], ['🧱', 'totxo', 'brick', 'n']] };
  P['lg-whois'] = { k: 'pic', items: [
    ['🕵️', 'Té ratlles i no és una zebra: és un gat gros. Qui és?', 'It has stripes and is not a zebra: it is a big cat. Who is it?', ['🐯', 'el tigre', 'the tiger'], [['🦓', 'la zebra', 'the zebra'], ['🦁', 'el lleó', 'the lion'], ['🐱', 'el gat', 'the cat']]],
    ['🕵️', 'És vermella, és rodona i no és una poma: és molt petita i va en parella. Què és?', 'It is red and round and not an apple: it is very small and comes in pairs. What is it?', ['🍒', 'les cireres', 'the cherries'], [['🍎', 'la poma', 'the apple'], ['🍅', 'el tomàquet', 'the tomato'], ['🍓', 'la maduixa', 'the strawberry']]],
    ['🕵️', 'Va per l\'aigua, no té motor i té una vela. Què és?', 'It goes on water, has no engine and has a sail. What is it?', ['⛵', 'el veler', 'the sailboat'], [['🚤', 'la llanxa', 'the speedboat'], ['🚢', 'el vaixell gran', 'the ship'], ['🚲', 'la bici', 'the bike']]],
    ['🕵️', 'És un ocell, és blanc i negre i no vola. Qui és?', 'It is a bird, it is black and white and it cannot fly. Who is it?', ['🐧', 'el pingüí', 'the penguin'], [['🦅', 'l\'àguila', 'the eagle'], ['🦆', 'l\'ànec', 'the duck'], ['🐼', 'el panda', 'the panda']]],
    ['🕵️', 'És dolç, és fred i no és un suc. Què és?', 'It is sweet and cold and it is not juice. What is it?', ['🍦', 'el gelat', 'the ice cream'], [['🧃', 'el suc', 'the juice'], ['🍰', 'el pastís', 'the cake'], ['🧊', 'el glaçó', 'the ice cube']]],
    ['🕵️', 'Té quatre potes, fa mu i ens dona llet. Qui és?', 'It has four legs, says moo and gives us milk. Who is it?', ['🐄', 'la vaca', 'the cow'], [['🐐', 'la cabra', 'the goat'], ['🐴', 'el cavall', 'the horse'], ['🐷', 'el porc', 'the pig']]],
    ['🕵️', 'Serveix per veure-hi de nit i no és el sol. Què és?', 'It helps us see at night and it is not the sun. What is it?', ['🔦', 'la llanterna', 'the flashlight'], [['☀️', 'el sol', 'the sun'], ['🕶️', 'les ulleres de sol', 'the sunglasses'], ['📺', 'la tele apagada', 'the TV turned off']]],
    ['🕵️', 'Salta, té una butxaca a la panxa i no és un conill. Qui és?', 'It jumps, has a pouch on its belly and is not a rabbit. Who is it?', ['🦘', 'el cangur', 'the kangaroo'], [['🐰', 'el conill', 'the rabbit'], ['🐸', 'la granota', 'the frog'], ['🐨', 'el coala', 'the koala']]],
  ], hint: ['Fes servir totes les pistes, una per una.', 'Use all the clues, one by one.'] };
  P['lg-sizeorder'] = { k: 'order', q: ['Ordena del més petit al més gran: ', 'Order from smallest to biggest: '], icon: '📏', items: [
    { ca: 'animals de la granja', en: 'farm animals', s: [['🐭', 'ratolí', 'mouse'], ['🐱', 'gat', 'cat'], ['🐷', 'porc', 'pig'], ['🐴', 'cavall', 'horse']] },
    { ca: 'animals salvatges', en: 'wild animals', s: [['🐜', 'formiga', 'ant'], ['🐿️', 'esquirol', 'squirrel'], ['🦊', 'guineu', 'fox'], ['🐻', 'ós', 'bear'], ['🐘', 'elefant', 'elephant']] },
    { ca: 'fruites', en: 'fruits', s: [['🍇', 'gra de raïm', 'grape'], ['🍓', 'maduixa', 'strawberry'], ['🍎', 'poma', 'apple'], ['🍈', 'meló', 'melon'], ['🍉', 'síndria', 'watermelon']] },
    { ca: 'vehicles', en: 'vehicles', s: [['🛴', 'patinet', 'scooter'], ['🚲', 'bicicleta', 'bike'], ['🚗', 'cotxe', 'car'], ['🚌', 'autobús', 'bus'], ['✈️', 'avió gran', 'big airplane']] },
    { ca: 'animals del mar', en: 'sea animals', s: [['🦐', 'gamba', 'shrimp'], ['🐠', 'peix', 'fish'], ['🐬', 'dofí', 'dolphin'], ['🐋', 'balena', 'whale']] },
    { ca: 'persones', en: 'people', s: [['👶', 'nadó', 'baby'], ['🧒', 'infant', 'child'], ['🧑', 'jove', 'teenager'], ['🧔', 'adult', 'grown-up']] },
  ] };
  P['lg-samecount'] = { k: 'pic', noText: true, items: [
    ['🍎🍎🍎', 'Quin grup té els mateixos que les pomes?', 'Which group has the same number as the apples?', ['⭐⭐⭐', 'tres estrelles', 'three stars'], [['⭐⭐', 'dues estrelles', 'two stars'], ['⭐⭐⭐⭐', 'quatre estrelles', 'four stars']]],
    ['🐶🐶', 'Quin grup té els mateixos que els gossos?', 'Which group has the same number as the dogs?', ['🦴🦴', 'dos ossos', 'two bones'], [['🦴', 'un os', 'one bone'], ['🦴🦴🦴', 'tres ossos', 'three bones']]],
    ['🐝🐝🐝🐝', 'Quin grup té les mateixes que les abelles?', 'Which group has the same number as the bees?', ['🌸🌸🌸🌸', 'quatre flors', 'four flowers'], [['🌸🌸🌸', 'tres flors', 'three flowers'], ['🌸🌸🌸🌸🌸', 'cinc flors', 'five flowers']]],
    ['🧒🧒🧒🧒🧒', 'Quin grup té el mateix nombre que els nens?', 'Which group has the same number as the children?', ['🎈🎈🎈🎈🎈', 'cinc globus', 'five balloons'], [['🎈🎈🎈🎈', 'quatre globus', 'four balloons'], ['🎈🎈🎈🎈🎈🎈', 'sis globus', 'six balloons']]],
    ['🐰', 'Quin grup té el mateix nombre que els conills?', 'Which group has the same number as the rabbits?', ['🥕', 'una pastanaga', 'one carrot'], [['🥕🥕', 'dues pastanagues', 'two carrots'], ['🥕🥕🥕', 'tres pastanagues', 'three carrots']]],
    ['🚗🚗🚗🚗🚗🚗', 'Quin grup té el mateix nombre que els cotxes?', 'Which group has the same number as the cars?', ['🧍🧍🧍🧍🧍🧍', 'sis conductors', 'six drivers'], [['🧍🧍🧍🧍🧍', 'cinc conductors', 'five drivers'], ['🧍🧍🧍🧍🧍🧍🧍', 'set conductors', 'seven drivers']]],
    ['🐟🐟🐟', 'Quin grup té el mateix nombre que els peixos?', 'Which group has the same number as the fish?', ['🫧🫧🫧', 'tres bombolles', 'three bubbles'], [['🫧🫧🫧🫧', 'quatre bombolles', 'four bubbles'], ['🫧🫧', 'dues bombolles', 'two bubbles']]],
    ['🦶🦶🦶🦶', 'Quin grup té el mateix nombre que els peus?', 'Which group has the same number as the feet?', ['🧦🧦🧦🧦', 'quatre mitjons', 'four socks'], [['🧦🧦', 'dos mitjons', 'two socks'], ['🧦🧦🧦', 'tres mitjons', 'three socks']]],
  ], hint: ['Compta els del model i després compta cada grup.', 'Count the model and then count each group.'] };
  P['lg-rooms'] = { k: 'sort', q: ['On va cada cosa: a la cuina, al bany o a l\'habitació?', 'Where does each thing go: in the kitchen, the bathroom or the bedroom?'],
    bins: [['k', '🍳', 'Cuina', 'Kitchen'], ['b', '🛁', 'Bany', 'Bathroom'], ['r', '🛏️', 'Habitació', 'Bedroom']],
    items: [['🍽️', 'plats', 'dishes', 'k'], ['🥄', 'cullera', 'spoon', 'k'], ['🧊', 'nevera', 'fridge', 'k'], ['🪥', 'raspall de dents', 'toothbrush', 'b'], ['🧼', 'sabó', 'soap', 'b'], ['🚽', 'vàter', 'toilet', 'b'],
      ['🛏️', 'llit', 'bed', 'r'], ['🧸', 'peluix', 'teddy bear', 'r'], ['🛌', 'coixí', 'pillow', 'r']] };
})();

/* ---------- Lletres i anglès d'infantil (v2.11) ---------- */
(function () {
  'use strict';
  const OM = window.OM;
  const P = OM.content.plus;

  /* ================= Lletres ================= */
  // I3: llenguatge oral i vocabulari
  P['r-onomat'] = { k: 'pic', items: [
    ['🔊', 'Qui fa bub, bub?', 'Who goes woof, woof?', ['🐶', 'el gos', 'the dog'], [['🐱', 'el gat', 'the cat'], ['🐮', 'la vaca', 'the cow']]],
    ['🔊', 'Qui fa mèu?', 'Who goes meow?', ['🐱', 'el gat', 'the cat'], [['🐶', 'el gos', 'the dog'], ['🐑', 'l\'ovella', 'the sheep']]],
    ['🔊', 'Qui fa mu?', 'Who goes moo?', ['🐮', 'la vaca', 'the cow'], [['🐷', 'el porc', 'the pig'], ['🦆', 'l\'ànec', 'the duck']]],
    ['🔊', 'Qui fa bee?', 'Who goes baa?', ['🐑', 'l\'ovella', 'the sheep'], [['🐔', 'la gallina', 'the hen'], ['🐴', 'el cavall', 'the horse']]],
    ['🔊', 'Qui fa quiquiriquic?', 'Who goes cock-a-doodle-doo?', ['🐓', 'el gall', 'the rooster'], [['🐶', 'el gos', 'the dog'], ['🐸', 'la granota', 'the frog']]],
    ['🔊', 'Qui fa cuac, cuac?', 'Who goes quack, quack?', ['🦆', 'l\'ànec', 'the duck'], [['🐮', 'la vaca', 'the cow'], ['🐱', 'el gat', 'the cat']]],
    ['🔊', 'Qui fa rac, rac?', 'Who goes ribbit?', ['🐸', 'la granota', 'the frog'], [['🐑', 'l\'ovella', 'the sheep'], ['🐓', 'el gall', 'the rooster']]],
    ['🔊', 'Qui fa piu, piu?', 'Who goes tweet, tweet?', ['🐤', 'l\'ocellet', 'the little bird'], [['🐷', 'el porc', 'the pig'], ['🐴', 'el cavall', 'the horse']]],
    ['🔊', 'Què fa nino, nino?', 'What goes nee-naw?', ['🚑', 'l\'ambulància', 'the ambulance'], [['🚲', 'la bici', 'the bike'], ['🛴', 'el patinet', 'the scooter']]],
    ['🔊', 'Qui fa oinc, oinc?', 'Who goes oink, oink?', ['🐷', 'el porc', 'the pig'], [['🐶', 'el gos', 'the dog'], ['🦆', 'l\'ànec', 'the duck']]],
  ] };
  P['r-whatfor'] = { k: 'pic', items: [
    ['❓', 'Amb què mengem la sopa?', 'What do we eat soup with?', ['🥄', 'la cullera', 'the spoon'], [['🪥', 'el raspall', 'the toothbrush'], ['✏️', 'el llapis', 'the pencil']]],
    ['❓', 'Amb què ens rentem les dents?', 'What do we brush our teeth with?', ['🪥', 'el raspall de dents', 'the toothbrush'], [['🥄', 'la cullera', 'the spoon'], ['🧦', 'el mitjó', 'the sock']]],
    ['❓', 'Amb què dibuixem?', 'What do we draw with?', ['🖍️', 'la cera', 'the crayon'], [['🍌', 'el plàtan', 'the banana'], ['🧸', 'el peluix', 'the teddy bear']]],
    ['❓', 'On dormim?', 'Where do we sleep?', ['🛏️', 'al llit', 'in bed'], [['🛁', 'a la banyera', 'in the bathtub'], ['🚗', 'al cotxe', 'in the car']]],
    ['❓', 'Què ens posem quan plou?', 'What do we use when it rains?', ['☂️', 'el paraigua', 'the umbrella'], [['🕶️', 'les ulleres de sol', 'the sunglasses'], ['🩱', 'el banyador', 'the swimsuit']]],
    ['❓', 'Amb què ens eixuguem?', 'What do we dry ourselves with?', ['🧻', 'la tovallola', 'the towel'], [['🍞', 'el pa', 'the bread'], ['📺', 'la tele', 'the TV']]],
    ['❓', 'Què ens posem als peus?', 'What do we put on our feet?', ['👟', 'les sabates', 'the shoes'], [['🧢', 'la gorra', 'the cap'], ['🧤', 'els guants', 'the gloves']]],
    ['❓', 'Amb què juguem a futbol?', 'What do we play soccer with?', ['⚽', 'la pilota', 'the ball'], [['🍎', 'la poma', 'the apple'], ['📚', 'el llibre', 'the book']]],
    ['❓', 'Amb què ens pentinem?', 'What do we comb our hair with?', ['🪮', 'la pinta', 'the comb'], [['🍴', 'la forquilla', 'the fork'], ['🔑', 'la clau', 'the key']]],
  ] };
  P['r-foodclothes'] = { k: 'sort', q: ['Classifica: què es menja i què es posa?', 'Sort them: what do we eat and what do we wear?'],
    bins: [['f', '🍽️', 'Es menja', 'We eat it'], ['c', '👕', 'Es posa', 'We wear it']],
    items: [['🍎', 'poma', 'apple', 'f'], ['🍞', 'pa', 'bread', 'f'], ['🧀', 'formatge', 'cheese', 'f'], ['🍌', 'plàtan', 'banana', 'f'], ['🥕', 'pastanaga', 'carrot', 'f'], ['🍪', 'galeta', 'cookie', 'f'],
      ['👕', 'samarreta', 't-shirt', 'c'], ['👖', 'pantalons', 'pants', 'c'], ['🧦', 'mitjons', 'socks', 'c'], ['🧢', 'gorra', 'cap', 'c'], ['👗', 'vestit', 'dress', 'c'], ['🧣', 'bufanda', 'scarf', 'c']] };
  P['r-colorword'] = { k: 'pic', noText: true, items: [
    ['🟡', 'Quin és groc?', 'Which one is yellow?', ['🍌', 'el plàtan', 'the banana'], [['🍓', 'la maduixa', 'the strawberry'], ['🥦', 'el bròquil', 'the broccoli']]],
    ['🔴', 'Quin és vermell?', 'Which one is red?', ['🍅', 'el tomàquet', 'the tomato'], [['🍋', 'la llimona', 'the lemon'], ['🫐', 'els nabius', 'the blueberries']]],
    ['🟢', 'Quin és verd?', 'Which one is green?', ['🐸', 'la granota', 'the frog'], [['🐷', 'el porc', 'the pig'], ['🐻', 'l\'ós', 'the bear']]],
    ['🔵', 'Quin és blau?', 'Which one is blue?', ['🐳', 'la balena', 'the whale'], [['🌻', 'el gira-sol', 'the sunflower'], ['🍊', 'la taronja', 'the orange']]],
    ['⚪', 'Quin és blanc?', 'Which one is white?', ['⛄', 'el ninot de neu', 'the snowman'], [['🍫', 'la xocolata', 'the chocolate'], ['🍀', 'el trèvol', 'the clover']]],
    ['🟠', 'Quin és taronja?', 'Which one is orange?', ['🥕', 'la pastanaga', 'the carrot'], [['🍇', 'el raïm', 'the grapes'], ['🌲', 'el pi', 'the pine tree']]],
    ['🟤', 'Quin és marró?', 'Which one is brown?', ['🐻', 'l\'ós', 'the bear'], [['🐸', 'la granota', 'the frog'], ['🐧', 'el pingüí', 'the penguin']]],
    ['🩷', 'Quin és rosa?', 'Which one is pink?', ['🐷', 'el porquet', 'the piglet'], [['🌳', 'l\'arbre', 'the tree'], ['🍋', 'la llimona', 'the lemon']]],
  ] };
  P['r-verbs'] = { k: 'pic', items: [
    ['❓', 'Qui dorm?', 'Who is sleeping?', ['😴', 'dorm', 'sleeping'], [['🏃', 'corre', 'running'], ['😋', 'menja', 'eating']]],
    ['❓', 'Qui corre?', 'Who is running?', ['🏃', 'corre', 'running'], [['🛌', 'dorm', 'sleeping'], ['🧘', 'seu', 'sitting']]],
    ['❓', 'Qui neda?', 'Who is swimming?', ['🏊', 'neda', 'swimming'], [['🚴', 'va en bici', 'riding a bike'], ['💃', 'balla', 'dancing']]],
    ['❓', 'Qui balla?', 'Who is dancing?', ['💃', 'balla', 'dancing'], [['😴', 'dorm', 'sleeping'], ['🏊', 'neda', 'swimming']]],
    ['❓', 'Qui plora?', 'Who is crying?', ['😢', 'plora', 'crying'], [['😂', 'riu', 'laughing'], ['😴', 'dorm', 'sleeping']]],
    ['❓', 'Qui riu?', 'Who is laughing?', ['😂', 'riu', 'laughing'], [['😢', 'plora', 'crying'], ['😠', 's\'enfada', 'angry']]],
    ['❓', 'Qui canta?', 'Who is singing?', ['🎤', 'canta', 'singing'], [['🧹', 'escombra', 'sweeping'], ['🏃', 'corre', 'running']]],
    ['❓', 'Qui menja?', 'Who is eating?', ['😋', 'menja', 'eating'], [['🏊', 'neda', 'swimming'], ['🚴', 'va en bici', 'riding a bike']]],
  ] };
  // I4
  P['r-riddle-an'] = { k: 'pic', items: [
    ['🤔', 'Té el coll molt llarg i menja fulles dels arbres. Qui és?', 'It has a very long neck and eats leaves from trees. Who is it?', ['🦒', 'la girafa', 'the giraffe'], [['🐘', 'l\'elefant', 'the elephant'], ['🐶', 'el gos', 'the dog'], ['🐟', 'el peix', 'the fish']]],
    ['🤔', 'Porta la casa a sobre i va molt a poc a poc. Qui és?', 'It carries its house on its back and moves very slowly. Who is it?', ['🐌', 'el cargol', 'the snail'], [['🐇', 'el conill', 'the rabbit'], ['🐦', 'l\'ocell', 'the bird'], ['🐎', 'el cavall', 'the horse']]],
    ['🤔', 'Té orelles llargues i salta molt. Qui és?', 'It has long ears and jumps a lot. Who is it?', ['🐰', 'el conill', 'the rabbit'], [['🐢', 'la tortuga', 'the turtle'], ['🐍', 'la serp', 'the snake'], ['🐔', 'la gallina', 'the hen']]],
    ['🤔', 'És el rei de la selva i té una gran melena. Qui és?', 'It is the king of the jungle and has a big mane. Who is it?', ['🦁', 'el lleó', 'the lion'], [['🐭', 'el ratolí', 'the mouse'], ['🐷', 'el porc', 'the pig'], ['🦆', 'l\'ànec', 'the duck']]],
    ['🤔', 'Té moltes ratlles blanques i negres. Qui és?', 'It has lots of black and white stripes. Who is it?', ['🦓', 'la zebra', 'the zebra'], [['🐄', 'la vaca', 'the cow'], ['🐼', 'el panda', 'the panda'], ['🐴', 'el cavall', 'the horse']]],
    ['🤔', 'Fa teranyines i té vuit potes. Qui és?', 'It makes webs and has eight legs. Who is it?', ['🕷️', 'l\'aranya', 'the spider'], [['🐞', 'la marieta', 'the ladybug'], ['🐝', 'l\'abella', 'the bee'], ['🐜', 'la formiga', 'the ant']]],
    ['🤔', 'Viu al mar, és molt gran i treu aigua pel cap. Qui és?', 'It lives in the sea, is very big and blows water out of its head. Who is it?', ['🐳', 'la balena', 'the whale'], [['🐟', 'el peix petit', 'the little fish'], ['🦀', 'el cranc', 'the crab'], ['🐙', 'el pop', 'the octopus']]],
    ['🤔', 'Està despert de nit i fa uu, uu. Qui és?', 'It is awake at night and goes hoo, hoo. Who is it?', ['🦉', 'el mussol', 'the owl'], [['🐓', 'el gall', 'the rooster'], ['🐶', 'el gos', 'the dog'], ['🐑', 'l\'ovella', 'the sheep']]],
    ['🤔', 'És petita, vermella amb punts negres. Qui és?', 'It is small and red with black spots. Who is it?', ['🐞', 'la marieta', 'the ladybug'], [['🦋', 'la papallona', 'the butterfly'], ['🐛', 'el cuc', 'the worm'], ['🐌', 'el cargol', 'the snail']]],
  ], hint: ['Escolta la pista i pensa en cada animal.', 'Listen to the clue and think about each animal.'] };
  P['r-riddle-home'] = { k: 'pic', items: [
    ['🤔', 'Té quatre potes però no camina. Hi seiem a sobre. Què és?', 'It has four legs but cannot walk. We sit on it. What is it?', ['🪑', 'la cadira', 'the chair'], [['🐶', 'el gos', 'the dog'], ['🛁', 'la banyera', 'the bathtub'], ['🚪', 'la porta', 'the door']]],
    ['🤔', 'Té busques i fa tic-tac. Què és?', 'It has hands and goes tick-tock. What is it?', ['⏰', 'el rellotge', 'the clock'], [['📺', 'la tele', 'the TV'], ['🔑', 'la clau', 'the key'], ['🧸', 'el peluix', 'the teddy bear']]],
    ['🤔', 'S\'obre i es tanca i hi passem per entrar. Què és?', 'It opens and closes and we go through it to come in. What is it?', ['🚪', 'la porta', 'the door'], [['🪟', 'la finestra', 'the window'], ['🛏️', 'el llit', 'the bed'], ['🧺', 'la cistella', 'the basket']]],
    ['🤔', 'Hi guardem el menjar perquè estigui fresc. Què és?', 'We keep food in it to keep it cold. What is it?', ['🧊', 'la nevera', 'the fridge'], [['🔥', 'el forn', 'the oven'], ['🛁', 'la banyera', 'the bathtub'], ['📚', 'la prestatgeria', 'the bookshelf']]],
    ['🤔', 'Fa llum quan el sol se\'n va. Què és?', 'It gives light when the sun goes away. What is it?', ['💡', 'la bombeta', 'the light bulb'], [['🧦', 'el mitjó', 'the sock'], ['🍞', 'el pa', 'the bread'], ['🪴', 'la planta', 'the plant']]],
    ['🤔', 'Té pàgines i ens explica contes. Què és?', 'It has pages and tells us stories. What is it?', ['📖', 'el llibre', 'the book'], [['⚽', 'la pilota', 'the ball'], ['🥄', 'la cullera', 'the spoon'], ['🛏️', 'el llit', 'the bed']]],
    ['🤔', 'Fa bombolles i ens deixa les mans netes. Què és?', 'It makes bubbles and leaves our hands clean. What is it?', ['🧼', 'el sabó', 'the soap'], [['🍯', 'la mel', 'the honey'], ['🧂', 'la sal', 'the salt'], ['🧃', 'el suc', 'the juice']]],
    ['🤔', 'És tou i hi recolzem el cap per dormir. Què és?', 'It is soft and we rest our head on it to sleep. What is it?', ['🛌', 'el coixí', 'the pillow'], [['🪨', 'la pedra', 'the rock'], ['📦', 'la capsa', 'the box'], ['🪑', 'la cadira', 'the chair']]],
  ], hint: ['Pensa on és cada cosa de casa i per a què serveix.', 'Think about where each thing is in the house and what it is for.'] };
  P['r-opp4'] = { k: 'pic', items: [
    ['🐘', 'L\'elefant és gran. Qui és petit?', 'The elephant is big. Who is small?', ['🐭', 'el ratolí', 'the mouse'], [['🦒', 'la girafa', 'the giraffe'], ['🐻', 'l\'ós', 'the bear']]],
    ['😀', 'Aquesta cara està contenta. Quina està trista?', 'This face is happy. Which one is sad?', ['😢', 'trista', 'sad'], [['😃', 'contenta', 'happy'], ['😮', 'sorpresa', 'surprised']]],
    ['☀️', 'El sol surt de dia. Què surt de nit?', 'The sun comes out in the day. What comes out at night?', ['🌙', 'la lluna', 'the moon'], [['🌈', 'l\'arc de Sant Martí', 'the rainbow'], ['🌻', 'el gira-sol', 'the sunflower']]],
    ['🔥', 'El foc és calent. Què és fred?', 'Fire is hot. What is cold?', ['🧊', 'el gel', 'the ice'], [['☕', 'el cafè', 'the coffee'], ['🌋', 'el volcà', 'the volcano']]],
    ['🐇', 'El conill és ràpid. Qui és lent?', 'The rabbit is fast. Who is slow?', ['🐢', 'la tortuga', 'the turtle'], [['🐆', 'el guepard', 'the cheetah'], ['🐎', 'el cavall', 'the horse']]],
    ['🥛', 'Aquest got és ple. Quin és buit?', 'This glass is full. Which one is empty?', ['🫗', 'el buit', 'the empty one'], [['🧃', 'el suc ple', 'the full juice box'], ['🥤', 'el refresc ple', 'the full drink']]],
    ['🦒', 'La girafa és alta. Qui és baix?', 'The giraffe is tall. Who is short?', ['🐧', 'el pingüí', 'the penguin'], [['🦕', 'el dinosaure', 'the dinosaur'], ['🌳', 'l\'arbre', 'the tree']]],
    ['🔊', 'El lleó fa un soroll molt fort. Qui fa un soroll fluix?', 'The lion makes a very loud noise. Who makes a quiet noise?', ['🐭', 'el ratolí', 'the mouse'], [['🦁', 'el lleó', 'the lion'], ['🚒', 'el camió de bombers', 'the fire truck']]],
  ] };
  P['r-families'] = { k: 'sort', q: ['Classifica les paraules per famílies: fruites, animals o roba.', 'Sort the words into groups: fruit, animals or clothes.'], wca: true,
    bins: [['f', '🍎', 'Fruites', 'Fruit'], ['a', '🐾', 'Animals', 'Animals'], ['c', '👕', 'Roba', 'Clothes']],
    items: [['🍐', 'pera', 'pear', 'f'], ['🍇', 'raïm', 'grapes', 'f'], ['🍒', 'cirera', 'cherry', 'f'], ['🍑', 'préssec', 'peach', 'f'],
      ['🐴', 'cavall', 'horse', 'a'], ['🐑', 'ovella', 'sheep', 'a'], ['🦊', 'guineu', 'fox', 'a'], ['🐢', 'tortuga', 'turtle', 'a'],
      ['🧥', 'abric', 'coat', 'c'], ['🧤', 'guants', 'gloves', 'c'], ['👢', 'botes', 'boots', 'c'], ['🩳', 'pantalons curts', 'shorts', 'c']] };
  P['r-lettnum'] = { k: 'sort', q: ['Classifica: lletres o números?', 'Sort them: letters or numbers?'], noText: true,
    bins: [['l', '🔤', 'Lletres', 'Letters'], ['n', '🔢', 'Números', 'Numbers']],
    items: [['A', 'la a', 'the letter A', 'l'], ['M', 'la ema', 'the letter M', 'l'], ['P', 'la pe', 'the letter P', 'l'], ['S', 'la essa', 'the letter S', 'l'], ['O', 'la o', 'the letter O', 'l'], ['L', 'la ela', 'the letter L', 'l'], ['E', 'la e', 'the letter E', 'l'],
      ['3', 'el tres', 'the number 3', 'n'], ['7', 'el set', 'the number 7', 'n'], ['5', 'el cinc', 'the number 5', 'n'], ['2', 'el dos', 'the number 2', 'n'], ['8', 'el vuit', 'the number 8', 'n'], ['4', 'el quatre', 'the number 4', 'n']],
    hint: ['Les lletres serveixen per escriure paraules; els números, per comptar.', 'Letters are for writing words; numbers are for counting.'] };
  P['r-gowith'] = { k: 'pairs', q: ['Uneix les coses que van juntes.', 'Match the things that go together.'],
    items: [['🦷', 'dents', 'teeth', '🪥', 'raspall', 'toothbrush'], ['🔑', 'clau', 'key', '🚪', 'porta', 'door'], ['⚽', 'pilota', 'ball', '🥅', 'porteria', 'goal'], ['🧦', 'mitjó', 'sock', '👟', 'sabata', 'shoe'],
      ['🐕', 'gos', 'dog', '🦴', 'os', 'bone'], ['🐝', 'abella', 'bee', '🍯', 'mel', 'honey'], ['✏️', 'llapis', 'pencil', '📒', 'llibreta', 'notebook'], ['🌧️', 'pluja', 'rain', '☂️', 'paraigua', 'umbrella'], ['🍝', 'macarrons', 'pasta', '🍴', 'forquilla', 'fork']] };
  // I5
  P['r-riddle-forest'] = { k: 'pic', items: [
    ['🌲', 'Té una cua molt peluda i menja avellanes dalt dels arbres. Qui és?', 'It has a very bushy tail and eats hazelnuts up in the trees. Who is it?', ['🐿️', 'l\'esquirol', 'the squirrel'], [['🦊', 'la guineu', 'the fox'], ['🐻', 'l\'ós', 'the bear'], ['🦔', 'l\'eriçó', 'the hedgehog']]],
    ['🌲', 'Té punxes a l\'esquena i es fa una bola. Qui és?', 'It has spines on its back and rolls into a ball. Who is it?', ['🦔', 'l\'eriçó', 'the hedgehog'], [['🐿️', 'l\'esquirol', 'the squirrel'], ['🐇', 'el conill', 'the rabbit'], ['🦉', 'el mussol', 'the owl']]],
    ['🌲', 'És vermella, té la cua llarga i és molt astuta. Qui és?', 'It is red, has a long tail and is very clever. Who is it?', ['🦊', 'la guineu', 'the fox'], [['🐺', 'el llop', 'the wolf'], ['🦌', 'el cérvol', 'the deer'], ['🐗', 'el senglar', 'the wild boar']]],
    ['🌲', 'Té banyes com branques i corre pel bosc. Qui és?', 'It has antlers like branches and runs through the forest. Who is it?', ['🦌', 'el cérvol', 'the deer'], [['🐗', 'el senglar', 'the wild boar'], ['🐻', 'l\'ós', 'the bear'], ['🦊', 'la guineu', 'the fox']]],
    ['🌲', 'Surt després de la pluja, té barret i no és un animal. Què és?', 'It comes out after the rain, has a cap and is not an animal. What is it?', ['🍄', 'el bolet', 'the mushroom'], [['🌰', 'la castanya', 'the chestnut'], ['🍂', 'la fulla', 'the leaf'], ['🐌', 'el cargol', 'the snail']]],
    ['🌲', 'Fa un forat a l\'arbre amb el bec: toc, toc, toc. Qui és?', 'It makes a hole in the tree with its beak: knock, knock, knock. Who is it?', ['🐦', 'el picot', 'the woodpecker'], [['🦉', 'el mussol', 'the owl'], ['🐿️', 'l\'esquirol', 'the squirrel'], ['🦇', 'el ratpenat', 'the bat']]],
    ['🌲', 'Vola de nit i dorm cap per avall. Qui és?', 'It flies at night and sleeps upside down. Who is it?', ['🦇', 'el ratpenat', 'the bat'], [['🦋', 'la papallona', 'the butterfly'], ['🐝', 'l\'abella', 'the bee'], ['🦆', 'l\'ànec', 'the duck']]],
    ['🌲', 'Cau a la tardor, és marró i es menja torrada. Què és?', 'It falls in autumn, it is brown and we eat it roasted. What is it?', ['🌰', 'la castanya', 'the chestnut'], [['🍎', 'la poma', 'the apple'], ['🍄', 'el bolet', 'the mushroom'], ['🪵', 'el tronc', 'the log']]],
  ] };
  P['r-firstsyl'] = { k: 'pic', wca: true, noText: true, items: [
    ['🔤', 'Quin dibuix comença per «ma»?', 'Which picture starts with "ma"?', ['🗺️', 'mapa', 'map'], [['🍎', 'poma', 'apple'], ['🐶', 'gos', 'dog'], ['☀️', 'sol', 'sun']]],
    ['🔤', 'Quin dibuix comença per «pa»?', 'Which picture starts with "pa"?', ['🥔', 'patata', 'potato'], [['🏍️', 'moto', 'motorbike'], ['🐵', 'mona', 'monkey'], ['🦷', 'dent', 'tooth']]],
    ['🔤', 'Quin dibuix comença per «so»?', 'Which picture starts with "so"?', ['🍲', 'sopa', 'soup'], [['🍞', 'pa', 'bread'], ['🎲', 'dau', 'die'], ['🌹', 'rosa', 'rose']]],
    ['🔤', 'Quin dibuix comença per «ca»?', 'Which picture starts with "ca"?', ['🏠', 'casa', 'house'], [['🐮', 'vaca', 'cow'], ['🌲', 'pi', 'pine'], ['🔥', 'foc', 'fire']]],
    ['🔤', 'Quin dibuix comença per «pi»?', 'Which picture starts with "pi"?', ['⚽', 'pilota', 'ball'], [['🧳', 'maleta', 'suitcase'], ['🐱', 'gat', 'cat'], ['🍐', 'pera', 'pear']]],
    ['🔤', 'Quin dibuix comença per «ro»?', 'Which picture starts with "ro"?', ['🛞', 'roda', 'wheel'], [['🐬', 'dofí', 'dolphin'], ['🧚', 'fada', 'fairy'], ['🍯', 'mel', 'honey']]],
    ['🔤', 'Quin dibuix comença per «ga»?', 'Which picture starts with "ga"?', ['🍪', 'galeta', 'cookie'], [['🦷', 'dent', 'tooth'], ['👃', 'nas', 'nose'], ['🐻', 'ós', 'bear']]],
    ['🔤', 'Quin dibuix comença per «mo»?', 'Which picture starts with "mo"?', ['🪙', 'moneda', 'coin'], [['🌻', 'pipa', 'sunflower seed'], ['👄', 'boca', 'mouth'], ['🎁', 'regal', 'gift']]],
    ['🔤', 'Quin dibuix comença per «bo»?', 'Which picture starts with "bo"?', ['🍄', 'bolet', 'mushroom'], [['🐟', 'peix', 'fish'], ['🥥', 'coco', 'coconut'], ['🪑', 'cadira', 'chair']]],
  ], hint: ['Digues el nom de cada dibuix a poc a poc i escolta el primer tros.', 'Say the name of each picture slowly and listen to the first part.'] };
  P['r-jobs'] = { k: 'pic', items: [
    ['👷', 'Qui apaga els focs?', 'Who puts out fires?', ['🧑‍🚒', 'el bomber', 'the firefighter'], [['🧑‍🍳', 'el cuiner', 'the cook'], ['🧑‍🏫', 'la mestra', 'the teacher']]],
    ['👷', 'Qui ens cura quan estem malalts?', 'Who helps us when we are sick?', ['🧑‍⚕️', 'la metgessa', 'the doctor'], [['🧑‍🌾', 'el pagès', 'the farmer'], ['🧑‍🎤', 'la cantant', 'the singer']]],
    ['👷', 'Qui fa el pa?', 'Who makes the bread?', ['🧑‍🍳', 'el forner', 'the baker'], [['🧑‍🚀', 'l\'astronauta', 'the astronaut'], ['👮', 'la policia', 'the police officer']]],
    ['👷', 'Qui cultiva les verdures?', 'Who grows the vegetables?', ['🧑‍🌾', 'la pagesa', 'the farmer'], [['🧑‍✈️', 'el pilot', 'the pilot'], ['🧑‍🔧', 'el mecànic', 'the mechanic']]],
    ['👷', 'Qui porta l\'avió?', 'Who flies the plane?', ['🧑‍✈️', 'la pilot', 'the pilot'], [['🧑‍🍳', 'el cuiner', 'the cook'], ['🧑‍⚕️', 'el metge', 'the doctor']]],
    ['👷', 'Qui arregla els cotxes?', 'Who fixes cars?', ['🧑‍🔧', 'el mecànic', 'the mechanic'], [['🧑‍🎨', 'la pintora', 'the painter'], ['🧑‍🏫', 'el mestre', 'the teacher']]],
    ['👷', 'Qui ens ensenya a llegir a l\'escola?', 'Who teaches us to read at school?', ['🧑‍🏫', 'la mestra', 'the teacher'], [['🧑‍🚒', 'el bomber', 'the firefighter'], ['🧑‍🌾', 'el pagès', 'the farmer']]],
    ['👷', 'Qui viatja a l\'espai?', 'Who travels to space?', ['🧑‍🚀', 'l\'astronauta', 'the astronaut'], [['🧑‍🔧', 'la mecànica', 'the mechanic'], ['💇', 'la perruquera', 'the hairdresser']]],
    ['👷', 'Qui ens talla els cabells?', 'Who cuts our hair?', ['💇', 'el perruquer', 'the hairdresser'], [['🧑‍✈️', 'la pilot', 'the pilot'], ['🧑‍🍳', 'la cuinera', 'the cook']]],
  ] };
  P['r-ifthen'] = { k: 'pic', items: [
    ['🌧️', 'Si plou, què agafem per sortir?', 'If it rains, what do we take to go out?', ['☂️', 'el paraigua', 'the umbrella'], [['🩱', 'el banyador', 'the swimsuit'], ['🕶️', 'les ulleres de sol', 'the sunglasses']]],
    ['😴', 'Si tenim son, què fem?', 'If we are sleepy, what do we do?', ['🛏️', 'anem a dormir', 'go to sleep'], [['🏃', 'anem a córrer', 'go running'], ['🎉', 'fem una festa', 'have a party']]],
    ['🤧', 'Si esternudem, què fem servir?', 'If we sneeze, what do we use?', ['🤧', 'un mocador', 'a tissue'], [['🍴', 'una forquilla', 'a fork'], ['⚽', 'una pilota', 'a ball']]],
    ['🥶', 'Si tenim fred, què ens posem?', 'If we are cold, what do we put on?', ['🧥', 'l\'abric', 'a coat'], [['🩳', 'els pantalons curts', 'shorts'], ['🩴', 'les xancletes', 'flip-flops']]],
    ['😋', 'Si tenim gana, què fem?', 'If we are hungry, what do we do?', ['🍽️', 'mengem', 'eat'], [['🛁', 'ens banyem', 'take a bath'], ['📺', 'mirem la tele', 'watch TV']]],
    ['🌙', 'Si és fosc, què encenem?', 'If it is dark, what do we turn on?', ['💡', 'el llum', 'the light'], [['🧊', 'la nevera', 'the fridge'], ['🚿', 'la dutxa', 'the shower']]],
    ['🤒', 'Si estem malalts, on anem?', 'If we are sick, where do we go?', ['🏥', 'al metge', 'to the doctor'], [['🎢', 'a la fira', 'to the fair'], ['🏖️', 'a la platja', 'to the beach']]],
    ['🥵', 'Si fa molta calor, què bevem?', 'If it is very hot, what do we drink?', ['💧', 'aigua fresca', 'cool water'], [['☕', 'xocolata calenta', 'hot chocolate'], ['🍲', 'sopa calenta', 'hot soup']]],
  ] };
  P['r-sylsort'] = { k: 'sort', q: ['Pica les síl·labes de cada paraula i posa-la a la seva caixa.', 'Clap the syllables of each word and put it in its box.'], wca: true, noText: true,
    bins: [['1', '👏', 'Una', 'One'], ['2', '👏👏', 'Dues', 'Two'], ['3', '👏👏👏', 'Tres', 'Three']],
    items: [['☀️', 'sol', 'sun', '1'], ['🍞', 'pa', 'bread', '1'], ['🐱', 'gat', 'cat', '1'], ['🔥', 'foc', 'fire', '1'], ['🦷', 'dent', 'tooth', '1'],
      ['🏠', 'casa', 'house', '2'], ['🐮', 'vaca', 'cow', '2'], ['🍎', 'poma', 'apple', '2'], ['🌹', 'rosa', 'rose', '2'], ['🏍️', 'moto', 'motorbike', '2'],
      ['🥔', 'patata', 'potato', '3'], ['⚽', 'pilota', 'ball', '3'], ['🧳', 'maleta', 'suitcase', '3'], ['🪑', 'cadira', 'chair', '3'], ['🪙', 'moneda', 'coin', '3']],
    hint: ['Toca cada dibuix per sentir la paraula i pica de mans a cada tros.', 'Click each picture to hear the word and clap for each part.'] };
  P['r-readpair'] = { k: 'pairs', text: true, noText: true, q: ['Llegeix cada paraula i uneix-la amb el seu dibuix.', 'Read each word and match it with its picture.'],
    items: [['', 'sol', 'sun', '☀️', '', ''], ['', 'mà', 'hand', '✋', '', ''], ['', 'pa', 'bread', '🍞', '', ''], ['', 'nas', 'nose', '👃', '', ''], ['', 'mel', 'honey', '🍯', '', ''],
      ['', 'pipa', 'seed', '🌻', '', ''], ['', 'sopa', 'soup', '🍲', '', ''], ['', 'moto', 'motorbike', '🏍️', '', ''], ['', 'mapa', 'map', '🗺️', '', ''], ['', 'lupa', 'magnifier', '🔍', '', '']] };
  P['r-readsent'] = { k: 'pic', ca: true, showQ: true, noText: true, items: [
    ['', 'El gat dorm.', 'The cat sleeps.', ['😴', 'gat dorm', 'cat sleeps'], [['🐶', 'gos', 'dog'], ['🐟', 'peix', 'fish']]],
    ['', 'La mona menja.', 'The monkey eats.', ['🐵', 'mona', 'monkey'], [['🐮', 'vaca', 'cow'], ['🐸', 'granota', 'frog']]],
    ['', 'El sol surt.', 'The sun rises.', ['🌅', 'sol', 'sun'], [['🌧️', 'pluja', 'rain'], ['❄️', 'neu', 'snow']]],
    ['', 'La nena salta.', 'The girl jumps.', ['🤸', 'salta', 'jumps'], [['😴', 'dorm', 'sleeps'], ['🍽️', 'menja', 'eats']]],
    ['', 'El pa és bo.', 'The bread is good.', ['🍞', 'pa', 'bread'], [['🧀', 'formatge', 'cheese'], ['🍎', 'poma', 'apple']]],
    ['', 'La moto és ràpida.', 'The motorbike is fast.', ['🏍️', 'moto', 'motorbike'], [['🚲', 'bici', 'bike'], ['🚂', 'tren', 'train']]],
    ['', 'El peix neda.', 'The fish swims.', ['🐟', 'peix', 'fish'], [['🐦', 'ocell', 'bird'], ['🐌', 'cargol', 'snail']]],
    ['', 'La lupa és nova.', 'The magnifier is new.', ['🔍', 'lupa', 'magnifier'], [['🧳', 'maleta', 'suitcase'], ['🗺️', 'mapa', 'map']]],
  ], hint: ['Llegeix la frase a poc a poc. Si cal, toca el botó per escoltar-la.', 'Read the sentence slowly. If you need to, press the button to hear it.'] };

  /* Contes catalans nous (I4 nivell 1, I5 nivell 2) */
  const CA = OM.content.catalan.stories;
  CA.push(
    { id: 'ca-story-12', lang: 'ca', level: 1, title: 'La mona i el plàtan', cover: '🐵', pages: [
      { t: 'La mona té gana.', e: '🐵😋' }, { t: 'Puja a l\'arbre.', e: '🐵🌴' }, { t: 'Hi ha un plàtan.', e: '🍌' },
      { t: 'La mona menja el plàtan.', e: '🐵🍌' }, { t: 'Que bo!', e: '🐵😀' } ],
      quiz: [{ q: 'On puja la mona?', opts: ['🌴', '🏠', '🚗'], a: 0 }, { q: 'Què menja la mona?', opts: ['🍌', '🍕', '🥕'], a: 0 }] },
    { id: 'ca-story-13', lang: 'ca', level: 1, title: 'El sol i el núvol', cover: '☀️', pages: [
      { t: 'El sol surt.', e: '☀️' }, { t: 'Ve un núvol gris.', e: '☁️' }, { t: 'El núvol tapa el sol.', e: '🌥️' },
      { t: 'Plou, plou!', e: '🌧️' }, { t: 'El sol torna a sortir i fa un arc de colors.', e: '🌈☀️' } ],
      quiz: [{ q: 'Què tapa el sol?', opts: ['☁️', '🌙', '🐦'], a: 0 }, { q: 'Què surt al final?', opts: ['🌈', '❄️', '⭐'], a: 0 }] },
    { id: 'ca-story-14', lang: 'ca', level: 2, title: 'La festa de l\'eriçó', cover: '🦔', pages: [
      { t: 'Avui és l\'aniversari de l\'eriçó.', e: '🦔🎂' }, { t: 'L\'esquirol li porta unes avellanes.', e: '🐿️🌰' },
      { t: 'El conill li porta una pastanaga.', e: '🐰🥕' }, { t: 'Però l\'eriçó té por de punxar els globus!', e: '🦔🎈😟' },
      { t: 'Els amics li regalen un barret de festa i tothom balla.', e: '🥳💃🦔' } ],
      quiz: [{ q: 'Qui fa anys?', opts: ['🦔', '🐿️', '🐰'], a: 0 }, { q: 'Què porta el conill?', opts: ['🥕', '🌰', '🍰'], a: 0 }, { q: 'Per què té por l\'eriçó?', opts: ['de punxar els globus', 'de la pluja', 'del llop'], a: 0 }] },
    { id: 'ca-story-15', lang: 'ca', level: 2, title: 'La barca d\'en Pau', cover: '⛵', pages: [
      { t: 'En Pau fa una barca de paper.', e: '👦📄' }, { t: 'La posa a l\'aigua del riu.', e: '⛵🏞️' },
      { t: 'Un ànec la mira i fa cuac!', e: '🦆⛵' }, { t: 'El vent empeny la barca cap a la vora.', e: '💨⛵' },
      { t: 'En Pau la recull. Demà en farà una de més gran!', e: '👦⛵😀' } ],
      quiz: [{ q: 'De què és la barca?', opts: ['de paper', 'de fusta', 'de pedra'], a: 0 }, { q: 'Qui mira la barca?', opts: ['🦆', '🐄', '🐱'], a: 0 }, { q: 'Què empeny la barca?', opts: ['💨', '🐟', '🌙'], a: 0 }] });

  /* ================= Anglès ================= */
  const EN = OM.content.english;
  const T = (id, ca, icon, words, sentences) => ({ id, ca, icon, words, sentences: sentences || [], intro: '' });
  const w = (en, ca, e, extra) => Object.assign({ en, ca, e }, extra || {});
  EN.themes.push(
    // I3
    T('shapes', 'Formes', '🔷', [w('circle', 'cercle', '⚪'), w('square', 'quadrat', '🟥'), w('triangle', 'triangle', '🔺'), w('star', 'estrella', '⭐'), w('heart', 'cor', '❤️'),
      w('diamond', 'rombe', '🔷'), w('moon', 'lluna', '🌙'), w('rectangle', 'rectangle', '🟫'), w('oval', 'oval', '🥚')], [{ en: 'The sun is a circle.', e: '☀️' }, { en: 'I see a red heart.', e: '❤️' }]),
    T('farm', 'La granja', '🚜', [w('cow', 'vaca', '🐮'), w('pig', 'porc', '🐷'), w('hen', 'gallina', '🐔'), w('chick', 'pollet', '🐥'), w('rooster', 'gall', '🐓'), w('goat', 'cabra', '🐐'),
      w('horse', 'cavall', '🐴'), w('tractor', 'tractor', '🚜'), w('egg', 'ou', '🥚'), w('milk', 'llet', '🥛'), w('farmer', 'pagès', '🧑‍🌾', { ca: 'pagès' })], [{ en: 'The cow says moo.', e: '🐮' }, { en: 'The hen has an egg.', e: '🐔🥚' }]),
    T('bath', 'L\'hora del bany', '🛁', [w('bath', 'bany', '🛁'), w('soap', 'sabó', '🧼'), w('water', 'aigua', '💧'), w('bubbles', 'bombolles', '🫧'), w('towel', 'tovallola', '🧻'),
      w('toothbrush', 'raspall de dents', '🪥'), w('shower', 'dutxa', '🚿'), w('duck', 'aneguet', '🦆'), w('comb', 'pinta', '🪮')], [{ en: 'I wash my hands with soap.', e: '🧼👐' }, { en: 'Bubbles, bubbles, pop!', e: '🫧' }]),
    T('bedtime', 'A dormir', '🌙', [w('bed', 'llit', '🛏️'), w('pillow', 'coixí', '🛌'), w('moon', 'lluna', '🌙'), w('star', 'estrella', '⭐'), w('teddy bear', 'osset de peluix', '🧸'),
      w('book', 'llibre', '📖'), w('lamp', 'llum', '💡'), w('night', 'nit', '🌃'), w('sleep', 'dormir', '😴')], [{ en: 'Good night, moon.', e: '🌙' }, { en: 'Time for bed.', e: '🛏️' }]),
    // I4
    T('fruit', 'Fruites', '🍓', [w('apple', 'poma', '🍎'), w('banana', 'plàtan', '🍌'), w('orange', 'taronja', '🍊'), w('strawberry', 'maduixa', '🍓'), w('grapes', 'raïm', '🍇'),
      w('watermelon', 'síndria', '🍉'), w('pear', 'pera', '🍐'), w('cherry', 'cirera', '🍒'), w('lemon', 'llimona', '🍋'), w('pineapple', 'pinya', '🍍'), w('peach', 'préssec', '🍑'), w('kiwi', 'kiwi', '🥝')],
      [{ en: 'I like strawberries.', e: '🍓' }, { en: 'The lemon is yellow.', e: '🍋' }, { en: 'A big green watermelon.', e: '🍉' }]),
    T('veggies', 'Verdures', '🥕', [w('carrot', 'pastanaga', '🥕'), w('tomato', 'tomàquet', '🍅'), w('potato', 'patata', '🥔'), w('corn', 'blat de moro', '🌽'), w('broccoli', 'bròquil', '🥦'),
      w('pepper', 'pebrot', '🫑'), w('onion', 'ceba', '🧅'), w('cucumber', 'cogombre', '🥒'), w('lettuce', 'enciam', '🥬'), w('mushroom', 'bolet', '🍄'), w('eggplant', 'albergínia', '🍆'), w('peas', 'pèsols', '🫛')],
      [{ en: 'Rabbits eat carrots.', e: '🐰🥕' }, { en: 'Broccoli looks like a little tree.', e: '🥦' }]),
    T('sea', 'El mar', '🌊', [w('fish', 'peix', '🐟'), w('whale', 'balena', '🐳'), w('dolphin', 'dofí', '🐬'), w('shark', 'tauró', '🦈'), w('octopus', 'pop', '🐙'),
      w('crab', 'cranc', '🦀'), w('seal', 'foca', '🦭'), w('jellyfish', 'medusa', '🪼'), w('shell', 'petxina', '🐚'), w('shrimp', 'gamba', '🦐'), w('squid', 'calamar', '🦑'), w('lobster', 'llamàntol', '🦞')],
      [{ en: 'The whale is very big.', e: '🐳' }, { en: 'The crab walks sideways.', e: '🦀' }]),
    T('bugs', 'Bestioles', '🐞', [w('bee', 'abella', '🐝'), w('butterfly', 'papallona', '🦋'), w('ladybug', 'marieta', '🐞'), w('ant', 'formiga', '🐜'), w('spider', 'aranya', '🕷️'),
      w('snail', 'cargol', '🐌'), w('worm', 'cuc', '🪱'), w('caterpillar', 'eruga', '🐛'), w('beetle', 'escarabat', '🪲'), w('fly', 'mosca', '🪰'), w('mosquito', 'mosquit', '🦟'), w('cricket', 'grill', '🦗')],
      [{ en: 'The bee makes honey.', e: '🐝🍯' }, { en: 'The ladybug is red.', e: '🐞' }]),
    T('playground', 'El parc', '🛝', [w('slide', 'tobogan', '🛝'), w('ball', 'pilota', '⚽'), w('kite', 'estel', '🪁'), w('bike', 'bici', '🚲'), w('scooter', 'patinet', '🛴'),
      w('sand', 'sorra', '🏖️'), w('bucket', 'galleda', '🪣'), w('jump rope', 'corda de saltar', '🪢'), w('tree', 'arbre', '🌳'), w('bench', 'banc', '🪑'), w('skateboard', 'monopatí', '🛹')],
      [{ en: 'Let\'s go down the slide!', e: '🛝' }, { en: 'I fly my kite.', e: '🪁' }]),
    T('breakfast', 'L\'esmorzar', '🥞', [w('milk', 'llet', '🥛'), w('cereal', 'cereals', '🥣'), w('bread', 'pa', '🍞'), w('butter', 'mantega', '🧈'), w('egg', 'ou', '🥚'),
      w('juice', 'suc', '🧃'), w('pancakes', 'creps', '🥞'), w('honey', 'mel', '🍯'), w('cheese', 'formatge', '🧀'), w('cookie', 'galeta', '🍪'), w('croissant', 'croissant', '🥐'), w('waffle', 'gofre', '🧇')],
      [{ en: 'I drink milk for breakfast.', e: '🥛' }, { en: 'Pancakes with honey, yum!', e: '🥞🍯' }]),
    T('birthday', 'L\'aniversari', '🎂', [w('cake', 'pastís', '🎂'), w('balloon', 'globus', '🎈'), w('gift', 'regal', '🎁'), w('candle', 'espelma', '🕯️'), w('party', 'festa', '🎉'),
      w('card', 'postal', '💌'), w('ice cream', 'gelat', '🍦'), w('candy', 'caramel', '🍬'), w('music', 'música', '🎵'), w('party hat', 'barret de festa', '🥳'), w('friends', 'amics', '👫')],
      [{ en: 'Happy birthday to you!', e: '🎂' }, { en: 'I blow out the candles.', e: '🕯️' }]),
    // I5
    T('sports', 'Esports', '⚽', [w('soccer', 'futbol', '⚽'), w('basketball', 'bàsquet', '🏀'), w('baseball', 'beisbol', '⚾'), w('tennis', 'tennis', '🎾'), w('swimming', 'natació', '🏊'),
      w('cycling', 'ciclisme', '🚴'), w('running', 'córrer', '🏃'), w('skiing', 'esquí', '⛷️'), w('skating', 'patinatge', '⛸️'), w('football', 'futbol americà', '🏈'), w('volleyball', 'vòlei', '🏐'), w('karate', 'karate', '🥋')],
      [{ en: 'I play soccer with my friends.', e: '⚽' }, { en: 'Can you swim?', e: '🏊' }]),
    T('music', 'Música', '🎵', [w('drum', 'tambor', '🥁'), w('guitar', 'guitarra', '🎸'), w('piano', 'piano', '🎹'), w('violin', 'violí', '🎻'), w('trumpet', 'trompeta', '🎺'),
      w('saxophone', 'saxòfon', '🎷'), w('flute', 'flauta', '🪈'), w('accordion', 'acordió', '🪗'), w('sing', 'cantar', '🎤'), w('dance', 'ballar', '💃'), w('song', 'cançó', '🎶'), w('banjo', 'banjo', '🪕')],
      [{ en: 'I play the drum: boom, boom!', e: '🥁' }, { en: 'Let\'s sing a song.', e: '🎤' }]),
    T('places', 'Llocs', '🏙️', [w('park', 'parc', '🏞️'), w('beach', 'platja', '🏖️'), w('school', 'escola', '🏫'), w('hospital', 'hospital', '🏥'), w('store', 'botiga', '🏪'),
      w('library', 'biblioteca', '📚'), w('restaurant', 'restaurant', '🍽️'), w('museum', 'museu', '🏛️'), w('bank', 'banc', '🏦'), w('farm', 'granja', '🚜'), w('zoo', 'zoo', '🦁'), w('post office', 'oficina de correus', '🏤')],
      [{ en: 'We go to the beach in summer.', e: '🏖️' }, { en: 'I read books at the library.', e: '📚' }]),
    T('seasons', 'Les estacions', '🍂', [w('spring', 'primavera', '🌸'), w('summer', 'estiu', '☀️'), w('fall', 'tardor', '🍂'), w('winter', 'hivern', '⛄'), w('snow', 'neu', '❄️'),
      w('leaves', 'fulles', '🍁'), w('flowers', 'flors', '🌷'), w('sun', 'sol', '🌞'), w('rain', 'pluja', '🌧️'), w('wind', 'vent', '💨'), w('pumpkin', 'carabassa', '🎃'), w('snowman', 'ninot de neu', '⛄')],
      [{ en: 'In winter it snows.', e: '❄️' }, { en: 'In fall the leaves are orange.', e: '🍂' }]),
    T('wild', 'Animals salvatges', '🦓', [w('zebra', 'zebra', '🦓'), w('hippo', 'hipopòtam', '🦛'), w('kangaroo', 'cangur', '🦘'), w('koala', 'coala', '🐨'), w('panda', 'panda', '🐼'),
      w('penguin', 'pingüí', '🐧'), w('owl', 'mussol', '🦉'), w('fox', 'guineu', '🦊'), w('wolf', 'llop', '🐺'), w('crocodile', 'cocodril', '🐊'), w('camel', 'camell', '🐫'), w('deer', 'cérvol', '🦌')],
      [{ en: 'The kangaroo can jump.', e: '🦘' }, { en: 'The owl is awake at night.', e: '🦉' }]),
    T('space', 'L\'espai', '🚀', [w('sun', 'sol', '☀️'), w('moon', 'lluna', '🌙'), w('star', 'estrella', '⭐'), w('planet', 'planeta', '🪐'), w('rocket', 'coet', '🚀'),
      w('astronaut', 'astronauta', '🧑‍🚀'), w('Earth', 'la Terra', '🌍'), w('comet', 'cometa', '☄️'), w('alien', 'extraterrestre', '👽'), w('telescope', 'telescopi', '🔭'), w('satellite', 'satèl·lit', '🛰️')],
      [{ en: 'The rocket goes up, up, up!', e: '🚀' }, { en: 'We live on planet Earth.', e: '🌍' }]),
  );
  // Bancs d'anglès (b.en: les opcions es diuen en anglès)
  P['en-big'] = { k: 'pic', en: true, items: [
    ['🔍', 'Toca el gran: big!', 'Click the big one!', ['🐘', 'elefant', 'big'], [['🐭', 'ratolí', 'small']]],
    ['🔍', 'Toca el petit: small!', 'Click the small one!', ['🐜', 'formiga', 'small'], [['🦒', 'girafa', 'big']]],
    ['🔍', 'Què és a dalt? Up!', 'What is up?', ['🎈', 'globus', 'up'], [['🐌', 'cargol', 'down']]],
    ['🔍', 'Què és a baix? Down!', 'What is down?', ['🐢', 'tortuga', 'down'], [['☁️', 'núvol', 'up']]],
    ['🔍', 'Quin és calent? Hot!', 'Which one is hot?', ['🔥', 'foc', 'hot'], [['🧊', 'gel', 'cold']]],
    ['🔍', 'Quin és fred? Cold!', 'Which one is cold?', ['⛄', 'ninot de neu', 'cold'], [['☀️', 'sol', 'hot']]],
    ['🔍', 'Quina cara és happy, contenta?', 'Which face is happy?', ['😀', 'contenta', 'happy'], [['😢', 'trista', 'sad']]],
    ['🔍', 'Quina cara és sad, trista?', 'Which face is sad?', ['😢', 'trista', 'sad'], [['😀', 'contenta', 'happy']]],
  ] };
  P['en-sounds'] = { k: 'pic', en: true, items: [
    ['🔊', 'Who says moo?', 'Who says moo?', ['🐮', 'vaca', 'cow'], [['🐶', 'gos', 'dog'], ['🐱', 'gat', 'cat']]],
    ['🔊', 'Who says woof?', 'Who says woof?', ['🐶', 'gos', 'dog'], [['🐷', 'porc', 'pig'], ['🦆', 'ànec', 'duck']]],
    ['🔊', 'Who says meow?', 'Who says meow?', ['🐱', 'gat', 'cat'], [['🐮', 'vaca', 'cow'], ['🐑', 'ovella', 'sheep']]],
    ['🔊', 'Who says oink?', 'Who says oink?', ['🐷', 'porc', 'pig'], [['🐴', 'cavall', 'horse'], ['🐔', 'gallina', 'hen']]],
    ['🔊', 'Who says quack?', 'Who says quack?', ['🦆', 'ànec', 'duck'], [['🐶', 'gos', 'dog'], ['🐸', 'granota', 'frog']]],
    ['🔊', 'Who says baa?', 'Who says baa?', ['🐑', 'ovella', 'sheep'], [['🐱', 'gat', 'cat'], ['🐷', 'porc', 'pig']]],
    ['🔊', 'Who says neigh?', 'Who says neigh?', ['🐴', 'cavall', 'horse'], [['🦆', 'ànec', 'duck'], ['🐮', 'vaca', 'cow']]],
    ['🔊', 'Who says ribbit?', 'Who says ribbit?', ['🐸', 'granota', 'frog'], [['🐑', 'ovella', 'sheep'], ['🐶', 'gos', 'dog']]],
    ['🔊', 'Who says cock-a-doodle-doo?', 'Who says cock-a-doodle-doo?', ['🐓', 'gall', 'rooster'], [['🐷', 'porc', 'pig'], ['🐱', 'gat', 'cat']]],
  ], hint: ['Escolta el so en anglès: els animals fan sons una mica diferents en cada llengua!', 'Listen to the sound in English: animals make slightly different sounds in each language!'] };
  P['en-cando'] = { k: 'pic', en: true, items: [
    ['💪', 'Who can fly?', 'Who can fly?', ['🐦', 'ocell', 'bird'], [['🐟', 'peix', 'fish'], ['🐄', 'vaca', 'cow'], ['🐢', 'tortuga', 'turtle']]],
    ['💪', 'Who can swim?', 'Who can swim?', ['🐟', 'peix', 'fish'], [['🐘', 'elefant', 'elephant'], ['🦒', 'girafa', 'giraffe'], ['🐔', 'gallina', 'hen']]],
    ['💪', 'Who can jump?', 'Who can jump?', ['🦘', 'cangur', 'kangaroo'], [['🐌', 'cargol', 'snail'], ['🐟', 'peix', 'fish'], ['🐍', 'serp', 'snake']]],
    ['💪', 'Who can climb trees?', 'Who can climb trees?', ['🐒', 'mico', 'monkey'], [['🐳', 'balena', 'whale'], ['🐄', 'vaca', 'cow'], ['🐟', 'peix', 'fish']]],
    ['💪', 'Who can run fast?', 'Who can run fast?', ['🐆', 'guepard', 'cheetah'], [['🐌', 'cargol', 'snail'], ['🐢', 'tortuga', 'turtle'], ['🐛', 'eruga', 'caterpillar']]],
    ['💪', 'Who can sing?', 'Who can sing?', ['🐤', 'ocellet', 'little bird'], [['🐟', 'peix', 'fish'], ['🐌', 'cargol', 'snail'], ['🦀', 'cranc', 'crab']]],
    ['💪', 'What can fly?', 'What can fly?', ['✈️', 'avió', 'airplane'], [['🚗', 'cotxe', 'car'], ['🚂', 'tren', 'train'], ['🚲', 'bici', 'bike']]],
    ['💪', 'What can go on water?', 'What can go on water?', ['⛵', 'veler', 'sailboat'], [['🚗', 'cotxe', 'car'], ['🚌', 'autobús', 'bus'], ['🛴', 'patinet', 'scooter']]],
  ], hint: ['«Can» significa «pot»: qui és capaç de fer-ho?', '"Can" means being able to do something.'] };
  P['en-what'] = { k: 'pic', en: true, items: [
    ['🍌', 'What color is the banana?', 'What color is the banana?', ['🟡', 'groc', 'yellow'], [['🔴', 'vermell', 'red'], ['🔵', 'blau', 'blue'], ['🟢', 'verd', 'green']]],
    ['🐸', 'What color is the frog?', 'What color is the frog?', ['🟢', 'verd', 'green'], [['🟣', 'lila', 'purple'], ['🟠', 'taronja', 'orange'], ['⚪', 'blanc', 'white']]],
    ['🍓', 'What color is the strawberry?', 'What color is the strawberry?', ['🔴', 'vermell', 'red'], [['🔵', 'blau', 'blue'], ['🟡', 'groc', 'yellow'], ['🟤', 'marró', 'brown']]],
    ['🐱🐱🐱', 'How many cats?', 'How many cats?', ['3️⃣', 'tres', 'three'], [['2️⃣', 'dos', 'two'], ['5️⃣', 'cinc', 'five'], ['1️⃣', 'u', 'one']]],
    ['🍎🍎', 'How many apples?', 'How many apples?', ['2️⃣', 'dues', 'two'], [['4️⃣', 'quatre', 'four'], ['1️⃣', 'una', 'one'], ['3️⃣', 'tres', 'three']]],
    ['🌧️', 'What is the weather like?', 'What is the weather like?', ['☔', 'plou', 'rainy'], [['☀️', 'fa sol', 'sunny'], ['❄️', 'neva', 'snowy'], ['💨', 'fa vent', 'windy']]],
    ['😀', 'How do you feel?', 'How do you feel?', ['😀', 'content', 'happy'], [['😢', 'trist', 'sad'], ['😠', 'enfadat', 'angry'], ['😴', 'amb son', 'sleepy']]],
    ['🐮', 'What animal is it?', 'What animal is it?', ['🐮', 'vaca', 'cow'], [['🐷', 'porc', 'pig'], ['🐴', 'cavall', 'horse'], ['🐑', 'ovella', 'sheep']]],
  ] };
  // Contes en anglès nous
  EN.stories.push(
    { id: 'en-story-7', lang: 'en', level: 1, title: 'The Little Fish', cover: '🐟', pages: [
      { t: 'This is a little fish.', e: '🐟', ca: 'Aquest és un peixet.' }, { t: 'The fish is blue.', e: '🐟💙', ca: 'El peix és blau.' },
      { t: 'The fish sees a big shark!', e: '🐟🦈', ca: 'El peix veu un tauró gros!' }, { t: 'The fish swims fast.', e: '🐟💨', ca: 'El peix neda ràpid.' },
      { t: 'Now the fish is safe. Hooray!', e: '🐟🪸😀', ca: 'Ara el peix està a salvo. Visca!' } ],
      quiz: [{ q: 'What color is the fish?', ca: 'De quin color és el peix?', opts: ['blue', 'red', 'yellow'], a: 0 }, { q: 'What does the fish see?', ca: 'Què veu el peix?', opts: ['🦈', '🐱', '🚗'], a: 0 }] },
    { id: 'en-story-8', lang: 'en', level: 1, title: 'My Birthday', cover: '🎂', pages: [
      { t: 'Today is my birthday!', e: '🎂🥳', ca: 'Avui és el meu aniversari!' }, { t: 'I have a big cake.', e: '🎂', ca: 'Tinc un pastís gros.' },
      { t: 'I have five candles.', e: '🕯️🕯️🕯️🕯️🕯️', ca: 'Tinc cinc espelmes.' }, { t: 'My friends sing for me.', e: '👫🎶', ca: 'Els meus amics em canten.' },
      { t: 'I blow out the candles. Whoosh!', e: '💨🕯️', ca: 'Bufo les espelmes. Fuuu!' } ],
      quiz: [{ q: 'How many candles?', ca: 'Quantes espelmes hi ha?', opts: ['five', 'two', 'ten'], a: 0 }, { q: 'Who sings?', ca: 'Qui canta?', opts: ['👫', '🐶', '🚗'], a: 0 }] },
    { id: 'en-story-9', lang: 'en', level: 2, title: 'The Snowman', cover: '⛄', pages: [
      { t: 'It is winter. It is very cold.', e: '❄️🥶', ca: 'És hivern. Fa molt de fred.' }, { t: 'Leo and Mia make a snowman.', e: '👦👧⛄', ca: 'En Leo i la Mia fan un ninot de neu.' },
      { t: 'He has a carrot nose and a red hat.', e: '⛄🥕🎩', ca: 'Té el nas de pastanaga i un barret vermell.' }, { t: 'The sun comes out. Oh no!', e: '☀️😮', ca: 'Surt el sol. Oh, no!' },
      { t: 'The snowman melts. They will make another one next winter.', e: '💧⛄', ca: 'El ninot es fon. En faran un altre l\'hivern que ve.' } ],
      quiz: [{ q: 'What is his nose?', ca: 'De què és el nas?', opts: ['🥕', '🍌', '🍎'], a: 0 }, { q: 'What season is it?', ca: 'Quina estació és?', opts: ['winter', 'summer', 'spring'], a: 0 }, { q: 'Why does the snowman melt?', ca: 'Per què es fon el ninot?', opts: ['☀️', '🌧️', '🌙'], a: 0 }] },
    { id: 'en-story-10', lang: 'en', level: 2, title: 'A Trip to the Zoo', cover: '🦁', pages: [
      { t: 'We go to the zoo by bus.', e: '🚌🦁', ca: 'Anem al zoo amb autobús.' }, { t: 'We see a tall giraffe.', e: '🦒', ca: 'Veiem una girafa alta.' },
      { t: 'The monkeys jump and play.', e: '🐒🐒', ca: 'Els micos salten i juguen.' }, { t: 'The lion is sleeping. Shhh!', e: '🦁😴', ca: 'El lleó dorm. Xxxt!' },
      { t: 'We eat ice cream and go home. What a fun day!', e: '🍦🏠', ca: 'Mengem un gelat i tornem a casa. Quin dia més divertit!' } ],
      quiz: [{ q: 'How do they go to the zoo?', ca: 'Com van al zoo?', opts: ['🚌', '✈️', '🚲'], a: 0 }, { q: 'What is the lion doing?', ca: 'Què fa el lleó?', opts: ['sleeping', 'eating', 'running'], a: 0 }, { q: 'Who jumps and plays?', ca: 'Qui salta i juga?', opts: ['🐒', '🦒', '🦁'], a: 0 }] });
})();

/* ---------- Emocions, art i música i ciència d'infantil (v2.11) ---------- */
(function () {
  'use strict';
  const P = window.OM.content.plus;

  /* ================= Emocions ================= */
  // I3
  P['fe-wash'] = { k: 'order', q: ['Ordena: ', 'Put it in order: '], icon: '🧼', items: [
    { ca: 'Ens rentem les mans', en: 'We wash our hands', s: [['🚰', 'obrim l\'aixeta', 'turn on the tap'], ['🧼', 'posem sabó', 'use soap'], ['👐', 'freguem', 'rub'], ['🧻', 'ens eixuguem', 'dry']] },
    { ca: 'Ens rentem les dents', en: 'We brush our teeth', s: [['🪥', 'agafem el raspall', 'take the toothbrush'], ['🦷', 'raspallem', 'brush'], ['💧', 'ens esbandim', 'rinse'], ['😁', 'dents netes', 'clean teeth']] },
    { ca: 'Anem al lavabo', en: 'We go to the bathroom', s: [['🚽', 'fem pipí', 'use the toilet'], ['🧻', 'paper', 'toilet paper'], ['🚿', 'estirem la cadena', 'flush'], ['🧼', 'ens rentem les mans', 'wash our hands']] },
    { ca: 'Ens banyem', en: 'We take a bath', s: [['🛁', 'omplim la banyera', 'fill the tub'], ['🧽', 'ens ensabonem', 'soap up'], ['💦', 'ens esbandim', 'rinse'], ['🧻', 'ens eixuguem', 'dry off']] },
  ] };
  P['fe-sleep3'] = { k: 'pic', items: [
    ['🌙', 'Què ens posem per dormir?', 'What do we wear to sleep?', ['🩳', 'el pijama', 'pajamas'], [['🧥', 'l\'abric', 'the coat'], ['🩱', 'el banyador', 'the swimsuit']]],
    ['🌙', 'On dormim?', 'Where do we sleep?', ['🛏️', 'al llit', 'in bed'], [['🛝', 'al tobogan', 'on the slide'], ['🚿', 'a la dutxa', 'in the shower']]],
    ['🌙', 'Amb qui ens agrada dormir abraçats?', 'What do we like to cuddle when we sleep?', ['🧸', 'el peluix', 'the teddy bear'], [['🌵', 'el cactus', 'the cactus'], ['🍝', 'els macarrons', 'the pasta']]],
    ['🌙', 'Què fem abans d\'anar a dormir?', 'What do we do before going to sleep?', ['🪥', 'ens rentem les dents', 'brush our teeth'], [['⚽', 'juguem a futbol', 'play soccer'], ['🥁', 'toquem el tambor', 'play the drum']]],
    ['🌙', 'Quan és hora de dormir?', 'When is it time to sleep?', ['🌃', 'de nit', 'at night'], [['🌞', 'al migdia, amb sol', 'at noon, in the sun']]],
    ['🌙', 'Quina cara fem quan tenim son?', 'What face do we make when we are sleepy?', ['🥱', 'badallem', 'we yawn'], [['😡', 'cara d\'enfadat', 'an angry face'], ['🤩', 'cara d\'emoció', 'an excited face']]],
  ] };
  P['fe-greet'] = { k: 'pic', items: [
    ['🌅', 'Què diem quan arribem a l\'escola al matí?', 'What do we say when we get to school in the morning?', ['👋', 'bon dia', 'good morning'], [['🌙', 'bona nit', 'good night'], ['🙏', 'gràcies', 'thank you']]],
    ['🎁', 'Què diem quan ens fan un regal?', 'What do we say when someone gives us a present?', ['🙏', 'gràcies', 'thank you'], [['👋', 'adéu', 'goodbye'], ['😔', 'perdó', 'sorry']]],
    ['🍪', 'Què diem per demanar una galeta?', 'What do we say to ask for a cookie?', ['🥺', 'si us plau', 'please'], [['👋', 'adéu', 'goodbye'], ['🌙', 'bona nit', 'good night']]],
    ['🚪', 'Què diem quan marxem?', 'What do we say when we leave?', ['👋', 'adéu', 'goodbye'], [['🌅', 'bon dia', 'good morning'], ['🥺', 'si us plau', 'please']]],
    ['💥', 'Què diem si fem mal a algú per accident?', 'What do we say if we hurt someone by accident?', ['😔', 'perdó', 'sorry'], [['🎉', 'visca', 'hooray'], ['👋', 'adéu', 'goodbye']]],
    ['🛏️', 'Què diem abans d\'anar a dormir?', 'What do we say before going to sleep?', ['🌙', 'bona nit', 'good night'], [['🌅', 'bon dia', 'good morning'], ['🙏', 'gràcies', 'thank you']]],
  ] };
  P['fe-okno'] = { k: 'sort', q: ['Això està bé o no està bé?', 'Is this okay or not okay?'],
    bins: [['y', '👍', 'Està bé', 'Okay'], ['n', '👎', 'No està bé', 'Not okay']],
    items: [['🤝', 'compartir les joguines', 'share toys', 'y'], ['🫂', 'abraçar un amic trist', 'hug a sad friend', 'y'], ['🧹', 'ajudar a endreçar', 'help tidy up', 'y'], ['🙏', 'dir gràcies', 'say thank you', 'y'], ['🌸', 'cuidar les plantes', 'look after plants', 'y'],
      ['😤', 'empènyer', 'push', 'n'], ['🧸', 'prendre la joguina d\'un altre', 'take someone\'s toy', 'n'], ['🗑️', 'llençar papers a terra', 'drop litter', 'n'], ['😝', 'riure\'s d\'un amic', 'make fun of a friend', 'n'], ['🐱', 'estirar la cua al gat', 'pull the cat\'s tail', 'n']] };
  P['fe-happysad'] = { k: 'sort', q: ['Com et sentiries? Content o trist?', 'How would you feel? Happy or sad?'],
    bins: [['h', '😀', 'Content', 'Happy'], ['s', '😢', 'Trist', 'Sad']],
    items: [['🎂', 'fas anys', 'it is your birthday', 'h'], ['🎁', 'et fan un regal', 'you get a gift', 'h'], ['🛝', 'jugues al parc', 'you play at the park', 'h'], ['🫂', 't\'abracen', 'you get a hug', 'h'], ['🐶', 'jugues amb el gos', 'you play with the dog', 'h'],
      ['🎈', 'se\'t escapa el globus', 'your balloon flies away', 's'], ['🍦', 'et cau el gelat', 'you drop your ice cream', 's'], ['🧸', 'perds el peluix', 'you lose your teddy', 's'], ['🤕', 'et fas mal', 'you get hurt', 's'], ['🌧️', 'no pots sortir a jugar', 'you cannot go out to play', 's']] };
  // I4
  P['fe-magic'] = { k: 'pic', items: [
    ['🧃', 'Demanes un suc. Què hi afegeixes?', 'You ask for juice. What do you add?', ['🥺', 'si us plau', 'please'], [['😠', 'ara mateix!', 'right now!'], ['🙊', 'res', 'nothing']]],
    ['🎁', 'L\'àvia et dona un regal. Què li dius?', 'Grandma gives you a present. What do you say?', ['🙏', 'moltes gràcies', 'thank you very much'], [['😒', 'no m\'agrada', 'I don\'t like it'], ['🙊', 'res', 'nothing']]],
    ['💥', 'Has fet caure la torre d\'un amic. Què li dius?', 'You knocked over a friend\'s tower. What do you say?', ['😔', 'perdona, t\'ajudo a fer-la', 'sorry, I\'ll help you build it'], [['😂', 'ha, ha!', 'ha ha!'], ['🏃', 'me\'n vaig corrent', 'I run away']]],
    ['🚪', 'Algú t\'aguanta la porta. Què dius?', 'Someone holds the door for you. What do you say?', ['🙏', 'gràcies', 'thank you'], [['😴', 'badallo', 'I yawn'], ['🙊', 'res', 'nothing']]],
    ['🍝', 'Has acabat de dinar. Què preguntes per aixecar-te?', 'You have finished lunch. What do you ask?', ['🥺', 'em puc aixecar, si us plau?', 'may I get up, please?'], [['🏃', 'marxo sense dir res', 'I leave without saying anything'], ['📢', 'crido molt fort', 'I shout very loudly']]],
    ['🗣️', 'Dues persones parlen i tu tens una pregunta. Què fas?', 'Two people are talking and you have a question. What do you do?', ['✋', 'espero i dic «perdó»', 'I wait and say "excuse me"'], [['📢', 'crido més fort', 'I shout louder'], ['🤚', 'estiro la samarreta', 'I tug their shirt']]],
  ] };
  P['fe-dress'] = { k: 'order', icon: '👕', items: [
    { ca: 'Ens vestim per anar a l\'escola', en: 'We get dressed for school', s: [['🩲', 'roba interior', 'underwear'], ['👕', 'samarreta', 't-shirt'], ['👖', 'pantalons', 'pants'], ['🧦', 'mitjons', 'socks'], ['👟', 'sabates', 'shoes']] },
    { ca: 'Ens vestim quan fa fred', en: 'We get dressed when it is cold', s: [['👕', 'samarreta', 't-shirt'], ['🧥', 'jersei i abric', 'sweater and coat'], ['🧣', 'bufanda', 'scarf'], ['🧤', 'guants', 'gloves']] },
    { ca: 'Anem a la platja', en: 'We go to the beach', s: [['🩱', 'banyador', 'swimsuit'], ['🧴', 'crema solar', 'sunscreen'], ['🧢', 'gorra', 'cap'], ['🩴', 'xancletes', 'flip-flops']] },
    { ca: 'Ens posem el pijama', en: 'We put on our pajamas', s: [['👕', 'ens traiem la roba', 'take off our clothes'], ['🧺', 'la posem al cistell', 'put it in the basket'], ['🩳', 'ens posem el pijama', 'put on pajamas'], ['🛏️', 'al llit', 'into bed']] },
  ] };
  P['fe-tidy'] = { k: 'sort', q: ['Endrecem! On va cada cosa?', 'Let\'s tidy up! Where does each thing go?'],
    bins: [['t', '🧸', 'Caixa de joguines', 'Toy box'], ['c', '🧺', 'Cistell de la roba', 'Laundry basket'], ['b', '📚', 'Prestatge dels llibres', 'Bookshelf']],
    items: [['🪀', 'baldufa', 'yo-yo', 't'], ['🚗', 'cotxet', 'toy car', 't'], ['🧩', 'trencaclosques', 'puzzle', 't'], ['🧦', 'mitjons bruts', 'dirty socks', 'c'], ['👕', 'samarreta bruta', 'dirty t-shirt', 'c'], ['👖', 'pantalons bruts', 'dirty pants', 'c'],
      ['📕', 'conte vermell', 'red storybook', 'b'], ['📗', 'llibre d\'animals', 'animal book', 'b'], ['📘', 'llibre de colors', 'color book', 'b']] };
  P['fe-why'] = { k: 'pic', noText: true, items: [
    ['🎈💨', 'Al nen se li ha escapat el globus. Com se sent?', 'The boy\'s balloon flew away. How does he feel?', ['😢', 'trist', 'sad'], [['😀', 'content', 'happy'], ['😴', 'amb son', 'sleepy']]],
    ['🎁🎂', 'La nena obre els regals d\'aniversari. Com se sent?', 'The girl opens her birthday gifts. How does she feel?', ['😀', 'contenta', 'happy'], [['😢', 'trista', 'sad'], ['😠', 'enfadada', 'angry']]],
    ['🧱💥', 'Li han tirat la torre que havia fet. Com se sent?', 'Someone knocked down the tower he built. How does he feel?', ['😠', 'enfadat', 'angry'], [['😀', 'content', 'happy'], ['😴', 'amb son', 'sleepy']]],
    ['⛈️🌩️', 'Hi ha trons molt forts. Com se sent la nena?', 'There is very loud thunder. How does the girl feel?', ['😨', 'té por', 'scared'], [['😀', 'contenta', 'happy'], ['😋', 'té gana', 'hungry']]],
    ['🎉👀', 'Obre la porta i tots criden: Sorpresa! Com se sent?', 'He opens the door and everyone shouts: Surprise! How does he feel?', ['😮', 'sorprès', 'surprised'], [['😢', 'trist', 'sad'], ['😴', 'amb son', 'sleepy']]],
    ['🌙🥱', 'És molt tard i ha jugat tot el dia. Com està?', 'It is very late and he played all day. How is he?', ['😴', 'cansat', 'tired'], [['😠', 'enfadat', 'angry'], ['😮', 'sorprès', 'surprised']]],
    ['🐶🫂', 'Ha trobat el gos que s\'havia perdut. Com se sent?', 'She found the dog that was lost. How does she feel?', ['🥰', 'molt contenta', 'very happy'], [['😠', 'enfadada', 'angry'], ['😨', 'espantada', 'scared']]],
  ] };
  P['fe-care'] = { k: 'pic', items: [
    ['🦷', 'Per tenir les dents sanes, què fem?', 'To keep our teeth healthy, what do we do?', ['🪥', 'raspallar-les', 'brush them'], [['🍬', 'menjar caramels', 'eat candy'], ['📺', 'mirar la tele', 'watch TV']]],
    ['☀️', 'Si fa molt de sol, què ens posem?', 'If it is very sunny, what do we put on?', ['🧴', 'crema i gorra', 'sunscreen and a cap'], [['🧣', 'bufanda', 'a scarf'], ['🧤', 'guants', 'gloves']]],
    ['🤧', 'Quan esternudem, què fem?', 'When we sneeze, what do we do?', ['💪', 'ens tapem amb el colze', 'cover with our elbow'], [['🗣️', 'esternudem a la cara dels altres', 'sneeze on others'], ['🙌', 'aixequem les mans', 'raise our hands']]],
    ['🏃', 'Per tenir el cos fort, què fem?', 'To keep our body strong, what do we do?', ['🤸', 'moure\'ns i jugar', 'move and play'], [['🛋️', 'estar sempre assegut', 'always sit'], ['🍟', 'menjar només patates', 'eat only fries']]],
    ['😴', 'Per estar descansats, què fem?', 'To be well rested, what do we do?', ['🛏️', 'dormir prou', 'sleep enough'], [['📱', 'jugar amb la tauleta tota la nit', 'play on a tablet all night'], ['🥤', 'beure refrescos', 'drink soda']]],
    ['💧', 'Quan tenim set, què és el millor?', 'When we are thirsty, what is best?', ['💧', 'aigua', 'water'], [['🥤', 'refresc', 'soda'], ['🍭', 'piruleta', 'lollipop']]],
  ] };
  P['fe-calm3'] = { k: 'order', icon: '🌬️', items: [
    { ca: 'Quan estic molt enfadat', en: 'When I am very angry', s: [['✋', 'm\'aturo', 'I stop'], ['🌬️', 'respiro fondo', 'I breathe deeply'], ['🔢', 'compto fins a cinc', 'I count to five'], ['🗣️', 'dic què em passa', 'I say what is wrong']] },
    { ca: 'Quan tinc por', en: 'When I am scared', s: [['😨', 'noto la por', 'I notice the fear'], ['🌬️', 'respiro a poc a poc', 'I breathe slowly'], ['🫂', 'busco un adult', 'I find a grown-up'], ['😌', 'em calmo', 'I calm down']] },
    { ca: 'Quan estic trist', en: 'When I am sad', s: [['😢', 'ploro una mica', 'I cry a little'], ['🗣️', 'ho explico', 'I talk about it'], ['🫂', 'em fan una abraçada', 'I get a hug'], ['🙂', 'em sento millor', 'I feel better']] },
  ] };
  P['fe-whohelps'] = { k: 'pic', items: [
    ['🤕', 'T\'has fet mal al pati. A qui ho dius?', 'You got hurt at recess. Who do you tell?', ['🧑‍🏫', 'a la mestra', 'the teacher'], [['🐦', 'a un ocell', 'a bird'], ['🧸', 'al peluix', 'the teddy']]],
    ['🔥', 'Hi ha foc! Qui ve a apagar-lo?', 'There is a fire! Who comes to put it out?', ['🧑‍🚒', 'els bombers', 'firefighters'], [['🧑‍🍳', 'el cuiner', 'the cook'], ['🧑‍🎨', 'la pintora', 'the painter']]],
    ['🤒', 'Estàs malalt. Qui et cura?', 'You are sick. Who helps you get better?', ['🧑‍⚕️', 'la metgessa', 'the doctor'], [['🧑‍🌾', 'el pagès', 'the farmer'], ['🧑‍🚀', 'l\'astronauta', 'the astronaut']]],
    ['🗺️', 'T\'has perdut al súper. A qui demanes ajuda?', 'You are lost at the store. Who do you ask for help?', ['🧑‍💼', 'a una treballadora de la botiga', 'a store worker'], [['🚶', 'a ningú: em quedo amagat', 'no one: I hide'], ['🐕', 'a un gos', 'a dog']]],
    ['🏠', 'A casa no saps cordar-te les sabates. Qui t\'ajuda?', 'At home you cannot tie your shoes. Who helps you?', ['👪', 'la família', 'your family'], [['🐟', 'el peix', 'the fish'], ['📺', 'la tele', 'the TV']]],
    ['🚓', 'Qui ens ajuda si hi ha un problema al carrer?', 'Who helps us if there is a problem in the street?', ['👮', 'la policia', 'the police'], [['🤡', 'el pallasso', 'the clown'], ['🧑‍🎤', 'la cantant', 'the singer']]],
  ] };
  P['fe-danger'] = { k: 'sort', q: ['És segur o és perillós?', 'Is it safe or is it dangerous?'],
    bins: [['s', '✅', 'Segur', 'Safe'], ['d', '⚠️', 'Perillós', 'Dangerous']],
    items: [['🚸', 'creuar pel pas de vianants', 'cross at the crosswalk', 's'], ['🪖', 'portar casc amb la bici', 'wear a helmet on the bike', 's'], ['🫱', 'donar la mà al carrer', 'hold hands in the street', 's'], ['🛟', 'portar manguitos a la piscina', 'wear floaties in the pool', 's'], ['🚗', 'anar amb cinturó al cotxe', 'wear a seatbelt in the car', 's'],
      ['🔌', 'tocar els endolls', 'touch outlets', 'd'], ['🔥', 'jugar amb foc', 'play with fire', 'd'], ['💊', 'menjar pastilles sense permís', 'eat pills without permission', 'd'], ['🪟', 'enfilar-se a la finestra', 'climb up to the window', 'd'], ['🔪', 'agafar ganivets', 'pick up knives', 'd']] };
  P['fe-play'] = { k: 'pic', items: [
    ['🧒', 'Un nen està sol al pati. Què pots fer?', 'A child is alone at recess. What can you do?', ['🤝', 'convidar-lo a jugar', 'invite him to play'], [['🙈', 'fer veure que no el veus', 'pretend not to see him'], ['😝', 'riure-te\'n', 'laugh at him']]],
    ['🛝', 'Tothom espera per pujar al tobogan. Què fem?', 'Everyone is waiting for the slide. What do we do?', ['🔁', 'fem torns', 'take turns'], [['💪', 'empènyer', 'push'], ['😠', 'cridar', 'shout']]],
    ['🎲', 'Has perdut el joc. Què fas?', 'You lost the game. What do you do?', ['🙂', 'dic «una altra!»', 'say "one more!"'], [['😡', 'llenço el joc', 'throw the game'], ['😭', 'no jugo mai més', 'never play again']]],
    ['🖍️', 'La teva amiga no té colors. Què fas?', 'Your friend has no crayons. What do you do?', ['🤝', 'els comparteixo', 'share mine'], [['🙊', 'no dic res', 'say nothing'], ['🫣', 'els amago', 'hide mine']]],
    ['😢', 'Un amic plora. Què fas?', 'A friend is crying. What do you do?', ['🫂', 'li pregunto què li passa', 'ask what is wrong'], [['😂', 'me\'n ric', 'laugh'], ['🏃', 'me\'n vaig', 'walk away']]],
    ['🧩', 'Fem un trencaclosques junts. Com?', 'We do a puzzle together. How?', ['🤝', 'ens ajudem', 'we help each other'], [['😤', 'el faig jo sol', 'I do it all alone'], ['💥', 'el desfaig', 'I break it apart']]],
  ] };
  P['fe-feelpairs'] = { k: 'pairs', noText: true, q: ['Uneix cada situació amb la cara que hi va.', 'Match each situation with the right face.'],
    items: [['🎂', 'aniversari', 'birthday', '😀', 'contenta', 'happy'], ['💔', 'joguina trencada', 'broken toy', '😢', 'trista', 'sad'], ['🕷️', 'aranya gran', 'big spider', '😨', 'por', 'scared'],
      ['🎉', 'sorpresa', 'surprise', '😮', 'sorpresa', 'surprised'], ['🥱', 'és molt tard', 'very late', '😴', 'son', 'sleepy'], ['🍰', 'pastís', 'cake', '😋', 'gana', 'yummy']] };
  // I5
  P['fe-turns'] = { k: 'pic', items: [
    ['🎤', 'A la rotllana, un company parla. Què fas?', 'In circle time, a classmate is talking. What do you do?', ['👂', 'l\'escolto i espero el meu torn', 'listen and wait my turn'], [['📢', 'parlo més fort', 'talk louder'], ['🙄', 'em giro', 'turn away']]],
    ['🍦', 'Hi ha cua per comprar un gelat. Què fas?', 'There is a line for ice cream. What do you do?', ['🧍', 'em poso a la cua', 'wait in line'], [['🏃', 'em colo', 'cut in line'], ['😤', 'empenyo', 'push']]],
    ['🎮', 'Només hi ha una tauleta i sou dos. Què feu?', 'There is one tablet and two of you. What do you do?', ['⏳', 'fem torns', 'take turns'], [['😠', 'ens la prenem', 'grab it'], ['😭', 'plorem', 'cry']]],
    ['✋', 'La mestra fa una pregunta i saps la resposta. Què fas?', 'The teacher asks a question and you know the answer. What do you do?', ['🙋', 'aixeco la mà', 'raise my hand'], [['📢', 'crido la resposta', 'shout the answer'], ['🦶', 'pico de peus', 'stamp my feet']]],
  ] };
  P['fe-proud'] = { k: 'pic', noText: true, items: [
    ['🚲', 'Per fi vas en bici sense rodetes! Com et sents?', 'You finally ride a bike without training wheels! How do you feel?', ['🤩', 'orgullós', 'proud'], [['😢', 'trist', 'sad'], ['😨', 'espantat', 'scared']]],
    ['🧩', 'Has acabat un trencaclosques molt difícil. Com et sents?', 'You finished a very hard puzzle. How do you feel?', ['😄', 'satisfet', 'pleased'], [['😠', 'enfadat', 'angry'], ['😴', 'amb son', 'sleepy']]],
    ['📖', 'Has llegit la primera paraula tu sol. Com et sents?', 'You read your first word all by yourself. How do you feel?', ['🤩', 'molt content', 'very happy'], [['😢', 'trist', 'sad'], ['😒', 'avorrit', 'bored']]],
    ['🎨', 'Has fet un dibuix i el pengen a la classe. Com et sents?', 'You made a drawing and they hang it in class. How do you feel?', ['😊', 'orgullós', 'proud'], [['😨', 'espantat', 'scared'], ['😠', 'enfadat', 'angry']]],
    ['😤', 'No et surt una cosa després de provar-ho molt. Com et sents?', 'Something does not work after trying a lot. How do you feel?', ['😣', 'frustrat', 'frustrated'], [['🤩', 'molt content', 'very happy'], ['😴', 'amb son', 'sleepy']]],
    ['🫂', 'Has ajudat un amic i t\'ho agraeix. Com et sents?', 'You helped a friend and they thank you. How do you feel?', ['🥰', 'content', 'happy'], [['😠', 'enfadat', 'angry'], ['😨', 'espantat', 'scared']]],
  ] };
  P['fe-nicefeel'] = { k: 'sort', q: ['Emocions agradables i emocions desagradables.', 'Pleasant feelings and unpleasant feelings.'],
    bins: [['p', '🌞', 'Agradables', 'Pleasant'], ['u', '🌧️', 'Desagradables', 'Unpleasant']],
    items: [['😀', 'alegria', 'joy', 'p'], ['🥰', 'amor', 'love', 'p'], ['😌', 'calma', 'calm', 'p'], ['🤩', 'il·lusió', 'excitement', 'p'], ['😊', 'orgull', 'pride', 'p'],
      ['😢', 'tristesa', 'sadness', 'u'], ['😠', 'ràbia', 'anger', 'u'], ['😨', 'por', 'fear', 'u'], ['🤢', 'fàstic', 'disgust', 'u'], ['😣', 'frustració', 'frustration', 'u']],
    hint: ['Totes les emocions són normals. Unes ens fan sentir bé i altres no tant.', 'All feelings are normal. Some feel good and others not so much.'] };
  P['fe-morning'] = { k: 'order', extra: 1, icon: '🌅', items: [
    { ca: 'El meu matí', en: 'My morning', s: [['⏰', 'em desperto', 'wake up'], ['🚽', 'vaig al lavabo', 'go to the bathroom'], ['👕', 'em vesteixo', 'get dressed'], ['🥣', 'esmorzo', 'have breakfast'], ['🪥', 'em rento les dents', 'brush my teeth'], ['🎒', 'agafo la motxilla', 'take my backpack']] },
    { ca: 'Quan arribo a casa', en: 'When I get home', s: [['👟', 'em trec les sabates', 'take off my shoes'], ['🧼', 'em rento les mans', 'wash my hands'], ['🍎', 'berenem', 'have a snack'], ['🧸', 'jugo', 'play'], ['🛁', 'em banyo', 'take a bath'], ['🍲', 'sopem', 'have dinner']] },
    { ca: 'A l\'hora de dinar', en: 'At lunchtime', s: [['🧼', 'em rento les mans', 'wash my hands'], ['🍽️', 'parem taula', 'set the table'], ['🍝', 'dinem', 'eat lunch'], ['🧽', 'desparem taula', 'clear the table'], ['🪥', 'em rento les dents', 'brush my teeth']] },
  ] };
  P['fe-rules'] = { k: 'sort', q: ['A classe: què fem i què no fem?', 'In class: what do we do and what don\'t we do?'],
    bins: [['y', '✅', 'Ho fem', 'We do it'], ['n', '❌', 'No ho fem', 'We don\'t do it']],
    items: [['🙋', 'aixecar la mà', 'raise our hand', 'y'], ['🧹', 'endreçar el material', 'tidy the materials', 'y'], ['👂', 'escoltar els altres', 'listen to others', 'y'], ['🤫', 'parlar fluixet', 'speak softly', 'y'], ['🤝', 'ajudar els companys', 'help classmates', 'y'],
      ['📢', 'cridar', 'shout', 'n'], ['🏃', 'córrer per la classe', 'run in the classroom', 'n'], ['✂️', 'retallar els llibres', 'cut the books', 'n'], ['😤', 'empènyer a la fila', 'push in line', 'n'], ['🍬', 'menjar llaminadures d\'amagat', 'eat candy in secret', 'n']] };
  P['fe-nature'] = { k: 'pic', items: [
    ['🌸', 'Al parc hi ha flors precioses. Què fem?', 'There are beautiful flowers at the park. What do we do?', ['👀', 'les mirem i les olorem', 'look at and smell them'], [['✂️', 'les arranquem totes', 'pull them all out'], ['🦶', 'les trepitgem', 'step on them']]],
    ['🐦', 'Hi ha un niu amb ous. Què fem?', 'There is a nest with eggs. What do we do?', ['🤫', 'el deixem tranquil', 'leave it alone'], [['🖐️', 'agafem els ous', 'take the eggs'], ['🪨', 'hi tirem pedres', 'throw stones']]],
    ['🗑️', 'Hem fet un pícnic al bosc. I les deixalles?', 'We had a picnic in the forest. What about the trash?', ['♻️', 'les recollim', 'pick it up'], [['🌳', 'les deixem a terra', 'leave it on the ground'], ['🌊', 'les llancem al riu', 'throw it in the river']]],
    ['🐕', 'Tenim un gos a casa. Què necessita?', 'We have a dog at home. What does it need?', ['🦴', 'menjar, aigua i passejar', 'food, water and walks'], [['🍫', 'xocolata', 'chocolate'], ['📺', 'mirar la tele', 'watching TV']]],
    ['🌱', 'Hem plantat una llavor. Què necessita?', 'We planted a seed. What does it need?', ['💧', 'aigua i sol', 'water and sun'], [['🧃', 'suc de taronja', 'orange juice'], ['🌑', 'estar sempre a les fosques', 'always being in the dark']]],
    ['🐌', 'Trobem un cargol al camí. Què fem?', 'We find a snail on the path. What do we do?', ['🌿', 'el posem a l\'herba', 'put it on the grass'], [['🦶', 'el trepitgem', 'step on it'], ['🧂', 'hi tirem sal', 'pour salt on it']]],
  ] };
  P['fe-street'] = { k: 'pic', items: [
    ['🚦', 'El semàfor dels vianants és vermell. Què fem?', 'The pedestrian light is red. What do we do?', ['🧍', 'esperem', 'wait'], [['🏃', 'creuem corrents', 'run across'], ['⚽', 'juguem a pilota', 'play ball']]],
    ['🚦', 'El semàfor dels vianants és verd. Què fem?', 'The pedestrian light is green. What do we do?', ['🚶', 'mirem i creuem', 'look and cross'], [['🛑', 'ens asseiem a terra', 'sit on the ground'], ['🙈', 'ens tapem els ulls', 'cover our eyes']]],
    ['🚸', 'Per on creuem el carrer?', 'Where do we cross the street?', ['🦓', 'pel pas de zebra', 'at the crosswalk'], [['🚗', 'entre dos cotxes', 'between two cars'], ['↪️', 'per qualsevol lloc', 'anywhere']]],
    ['🚗', 'Anem en cotxe. Què ens posem?', 'We go by car. What do we put on?', ['🔒', 'el cinturó', 'the seatbelt'], [['🧢', 'una gorra', 'a cap'], ['🩴', 'xancletes', 'flip-flops']]],
    ['🚲', 'Anem en bici. Què ens posem?', 'We ride a bike. What do we put on?', ['🪖', 'el casc', 'a helmet'], [['👑', 'una corona', 'a crown'], ['🎒', 'una motxilla plena de pedres', 'a backpack full of rocks']]],
    ['🛣️', 'Caminem per la vorera amb un adult. Com anem?', 'We walk on the sidewalk with a grown-up. How do we go?', ['🫱', 'agafats de la mà', 'holding hands'], [['🏃', 'corrent pel mig del carrer', 'running in the street'], ['🙈', 'amb els ulls tancats', 'with our eyes closed']]],
  ] };
  P['fe-habits'] = { k: 'sort', q: ['Hàbits saludables o no tan saludables?', 'Healthy habits or not so healthy?'],
    bins: [['h', '💚', 'Saludable', 'Healthy'], ['u', '🟥', 'Poc saludable', 'Not healthy']],
    items: [['🥦', 'menjar verdura', 'eat vegetables', 'h'], ['💧', 'beure aigua', 'drink water', 'h'], ['😴', 'dormir prou', 'sleep enough', 'h'], ['🚴', 'fer esport', 'exercise', 'h'], ['🪥', 'rentar-se les dents', 'brush your teeth', 'h'],
      ['🍭', 'menjar molts dolços', 'eat lots of sweets', 'u'], ['📱', 'pantalles tot el dia', 'screens all day', 'u'], ['🥤', 'beure molts refrescos', 'drink lots of soda', 'u'], ['🌃', 'anar a dormir molt tard', 'go to bed very late', 'u'], ['🛋️', 'no moure\'s gens', 'never move', 'u']] };
  P['fe-conflict'] = { k: 'order', icon: '🤝', items: [
    { ca: 'Solucionem una baralla', en: 'We solve a fight', s: [['✋', 'ens aturem', 'we stop'], ['🌬️', 'respirem', 'we breathe'], ['🗣️', 'cadascú diu què li passa', 'each one says what is wrong'], ['💡', 'busquem una solució', 'we find a solution'], ['🤝', 'fem les paus', 'we make up']] },
    { ca: 'Dos amics i un sol joc', en: 'Two friends and one game', s: [['😠', 'ens enfadem', 'we get angry'], ['🌬️', 'ens calmem', 'we calm down'], ['🗣️', 'en parlem', 'we talk'], ['⏳', 'decidim fer torns', 'we decide to take turns'], ['😀', 'juguem contents', 'we play happily']] },
  ] };
  P['fe-empathy'] = { k: 'pic', items: [
    ['🧒🎈', 'El Marc ha perdut el globus i plora. Com se sent?', 'Marc lost his balloon and is crying. How does he feel?', ['😢', 'trist', 'sad'], [['😀', 'content', 'happy'], ['😴', 'cansat', 'tired']]],
    ['👧🏆', 'La Laia ha guanyat la cursa. Com se sent?', 'Laia won the race. How does she feel?', ['🤩', 'contenta', 'happy'], [['😢', 'trista', 'sad'], ['😨', 'espantada', 'scared']]],
    ['🧒🐕', 'El gos d\'en Biel està malalt. Com se sent en Biel?', 'Biel\'s dog is sick. How does Biel feel?', ['😟', 'preocupat', 'worried'], [['😂', 'molt divertit', 'very amused'], ['😴', 'amb son', 'sleepy']]],
    ['👧🏫', 'És el primer dia de la Nora a l\'escola nova. Com se sent?', 'It is Nora\'s first day at a new school. How does she feel?', ['😬', 'nerviosa', 'nervous'], [['😠', 'enfadada', 'angry'], ['😋', 'golafre', 'hungry']]],
    ['🧒🧱', 'Li han trencat el castell de sorra a propòsit. Com se sent?', 'Someone broke his sandcastle on purpose. How does he feel?', ['😠', 'enfadat', 'angry'], [['😀', 'content', 'happy'], ['😌', 'tranquil', 'calm']]],
    ['👧🎁', 'La Sara rep una carta de la seva àvia. Com se sent?', 'Sara gets a letter from her grandma. How does she feel?', ['🥰', 'molt contenta', 'very happy'], [['😢', 'trista', 'sad'], ['😨', 'espantada', 'scared']]],
  ] };

  /* ================= Art i música ================= */
  // I3
  P['ar-loud'] = { k: 'sort', q: ['Sons forts i sons fluixos.', 'Loud sounds and quiet sounds.'],
    bins: [['l', '🔊', 'Fort', 'Loud'], ['q', '🔈', 'Fluix', 'Quiet']],
    items: [['🦁', 'el lleó que rugeix', 'a roaring lion', 'l'], ['🥁', 'el tambor', 'the drum', 'l'], ['🚒', 'la sirena', 'the siren', 'l'], ['⛈️', 'el tro', 'thunder', 'l'], ['🎺', 'la trompeta', 'the trumpet', 'l'],
      ['🐭', 'el ratolí', 'the mouse', 'q'], ['🤫', 'un secret', 'a secret', 'q'], ['🍃', 'les fulles', 'the leaves', 'q'], ['😴', 'algú que dorm', 'someone sleeping', 'q'], ['🐱', 'el gat que ronca', 'a purring cat', 'q']] };
  P['ar-tools'] = { k: 'pic', items: [
    ['🎨', 'Amb què pintem?', 'What do we paint with?', ['🖌️', 'el pinzell', 'the paintbrush'], [['🥄', 'la cullera', 'the spoon'], ['🧦', 'el mitjó', 'the sock']]],
    ['✏️', 'Amb què dibuixem?', 'What do we draw with?', ['🖍️', 'les ceres', 'crayons'], [['🍞', 'el pa', 'bread'], ['🔑', 'la clau', 'the key']]],
    ['✂️', 'Amb què retallem?', 'What do we cut with?', ['✂️', 'les tisores', 'scissors'], [['🖍️', 'la cera', 'the crayon'], ['⚽', 'la pilota', 'the ball']]],
    ['📄', 'Sobre què dibuixem?', 'What do we draw on?', ['📄', 'el paper', 'paper'], [['🍕', 'la pizza', 'pizza'], ['🐶', 'el gos', 'the dog']]],
    ['🧴', 'Amb què enganxem?', 'What do we glue with?', ['🧴', 'la cola', 'glue'], [['💧', 'l\'aigua', 'water'], ['🍯', 'la mel', 'honey']]],
    ['🫳', 'Amb què fem figures que es poden aixafar?', 'What do we use to make squishy shapes?', ['🟣', 'la plastilina', 'play dough'], [['🪨', 'la pedra', 'rock'], ['🥛', 'la llet', 'milk']]],
  ] };
  P['ar-fastslow'] = { k: 'sort', q: ['Ràpid o lent? Com sona la música de cada animal?', 'Fast or slow? How does each animal\'s music sound?'],
    bins: [['f', '🐇', 'Ràpid', 'Fast'], ['s', '🐢', 'Lent', 'Slow']],
    items: [['🐇', 'conill', 'rabbit', 'f'], ['🐆', 'guepard', 'cheetah', 'f'], ['🐝', 'abella', 'bee', 'f'], ['🐭', 'ratolí', 'mouse', 'f'], ['🐎', 'cavall al galop', 'galloping horse', 'f'],
      ['🐢', 'tortuga', 'turtle', 's'], ['🐌', 'cargol', 'snail', 's'], ['🐘', 'elefant', 'elephant', 's'], ['🦥', 'peresós', 'sloth', 's'], ['🐻', 'ós que dorm', 'sleepy bear', 's']] };
  P['ar-colorpairs'] = { k: 'pairs', noText: true, q: ['Uneix cada color amb una cosa del mateix color.', 'Match each color with something of the same color.'],
    items: [['🟥', 'vermell', 'red', '🍓', 'maduixa', 'strawberry'], ['🟨', 'groc', 'yellow', '🍌', 'plàtan', 'banana'], ['🟩', 'verd', 'green', '🐸', 'granota', 'frog'], ['🟦', 'blau', 'blue', '🐳', 'balena', 'whale'],
      ['🟧', 'taronja', 'orange', '🥕', 'pastanaga', 'carrot'], ['🟪', 'lila', 'purple', '🍇', 'raïm', 'grapes'], ['🟫', 'marró', 'brown', '🐻', 'ós', 'bear'], ['⬜', 'blanc', 'white', '☁️', 'núvol', 'cloud']] };
  P['ar-natsounds'] = { k: 'pic', items: [
    ['👂', 'Què fa xip-xap?', 'What goes splish-splash?', ['🌧️', 'la pluja', 'the rain'], [['☀️', 'el sol', 'the sun'], ['🌙', 'la lluna', 'the moon']]],
    ['👂', 'Què fa buuuu i mou els arbres?', 'What goes whoosh and moves the trees?', ['💨', 'el vent', 'the wind'], [['🌸', 'la flor', 'the flower'], ['🪨', 'la pedra', 'the rock']]],
    ['👂', 'Què fa bum, bum, ben fort quan hi ha tempesta?', 'What goes boom, boom, really loud in a storm?', ['⛈️', 'el tro', 'thunder'], [['🌈', 'l\'arc de Sant Martí', 'the rainbow'], ['❄️', 'la neu', 'the snow']]],
    ['👂', 'Què fa xiuxiueig a la platja?', 'What whispers at the beach?', ['🌊', 'les onades', 'the waves'], [['🏔️', 'la muntanya', 'the mountain'], ['🌵', 'el cactus', 'the cactus']]],
    ['👂', 'Què fa crec, crec sota els peus a la tardor?', 'What goes crunch, crunch under our feet in autumn?', ['🍂', 'les fulles seques', 'dry leaves'], [['💧', 'l\'aigua', 'water'], ['☁️', 'el núvol', 'the cloud']]],
    ['👂', 'Qui fa bzzz a les flors?', 'Who goes buzz at the flowers?', ['🐝', 'l\'abella', 'the bee'], [['🐟', 'el peix', 'the fish'], ['🐢', 'la tortuga', 'the turtle']]],
  ] };
  // I4
  P['ar-shapes4'] = { k: 'pic', items: [
    ['☀️', 'Per dibuixar el sol, quina forma fem?', 'To draw the sun, what shape do we make?', ['⚪', 'un cercle', 'a circle'], [['🟥', 'un quadrat', 'a square'], ['🔺', 'un triangle', 'a triangle']]],
    ['🏠', 'Per fer la teulada de la casa, quina forma fem?', 'To draw the roof of a house, what shape do we make?', ['🔺', 'un triangle', 'a triangle'], [['⚪', 'un cercle', 'a circle'], ['⭐', 'una estrella', 'a star']]],
    ['🪟', 'Quina forma té la finestra?', 'What shape is the window?', ['🟦', 'un quadrat', 'a square'], [['🔺', 'un triangle', 'a triangle'], ['🌙', 'una lluna', 'a moon']]],
    ['🎄', 'Quina forma té l\'arbre de Nadal?', 'What shape is the Christmas tree?', ['🔺', 'un triangle', 'a triangle'], [['🟥', 'un quadrat', 'a square'], ['⚪', 'un cercle', 'a circle']]],
    ['🍩', 'Quina forma té el dònut?', 'What shape is the donut?', ['⭕', 'un cercle amb un forat', 'a circle with a hole'], [['🔺', 'un triangle', 'a triangle'], ['🟫', 'un rectangle', 'a rectangle']]],
    ['🪁', 'Quina forma té l\'estel?', 'What shape is the kite?', ['🔷', 'un rombe', 'a diamond'], [['⚪', 'un cercle', 'a circle'], ['❤️', 'un cor', 'a heart']]],
  ] };
  P['ar-natcolors'] = { k: 'pic', noText: true, items: [
    ['🌿', 'De quin color és l\'herba?', 'What color is the grass?', ['🟩', 'verd', 'green'], [['🟥', 'vermell', 'red'], ['🟦', 'blau', 'blue']]],
    ['🌊', 'De quin color és el mar?', 'What color is the sea?', ['🟦', 'blau', 'blue'], [['🟨', 'groc', 'yellow'], ['🟫', 'marró', 'brown']]],
    ['☀️', 'De quin color pintem el sol?', 'What color do we paint the sun?', ['🟨', 'groc', 'yellow'], [['🟪', 'lila', 'purple'], ['⬛', 'negre', 'black']]],
    ['🪵', 'De quin color és el tronc de l\'arbre?', 'What color is the tree trunk?', ['🟫', 'marró', 'brown'], [['🟦', 'blau', 'blue'], ['🟧', 'taronja', 'orange']]],
    ['❄️', 'De quin color és la neu?', 'What color is the snow?', ['⬜', 'blanc', 'white'], [['🟥', 'vermell', 'red'], ['🟩', 'verd', 'green']]],
    ['🌃', 'De quin color és el cel de nit?', 'What color is the night sky?', ['⬛', 'negre', 'black'], [['🟨', 'groc', 'yellow'], ['🟧', 'taronja', 'orange']]],
    ['🍂', 'De quin color són les fulles a la tardor?', 'What color are the leaves in autumn?', ['🟧', 'taronja', 'orange'], [['🟦', 'blau', 'blue'], ['🟪', 'lila', 'purple']]],
  ] };
  P['ar-blowhit'] = { k: 'sort', q: ['Com es toca? Bufant o picant?', 'How do we play it? By blowing or by hitting?'],
    bins: [['b', '🌬️', 'Es bufa', 'Blow'], ['h', '🥁', 'Es pica', 'Hit']],
    items: [['🎺', 'trompeta', 'trumpet', 'b'], ['🪈', 'flauta', 'flute', 'b'], ['🎷', 'saxòfon', 'saxophone', 'b'], ['📯', 'corn', 'horn', 'b'],
      ['🥁', 'tambor', 'drum', 'h'], ['🪘', 'timbal', 'hand drum', 'h'], ['🔔', 'campana', 'bell', 'h'], ['🪇', 'maraques', 'maracas', 'h']] };
  P['ar-highlow'] = { k: 'sort', q: ['Sons aguts (fins i alts) i sons greus (gruixuts i baixos).', 'High sounds (thin) and low sounds (deep).'],
    bins: [['h', '🐦', 'Agut', 'High'], ['l', '🐻', 'Greu', 'Low']],
    items: [['🐤', 'ocellet que piula', 'chirping bird', 'h'], ['🐭', 'ratolí', 'mouse', 'h'], ['🔔', 'campaneta', 'little bell', 'h'], ['🪈', 'flauta', 'flute', 'h'], ['👶', 'nadó que riu', 'giggling baby', 'h'],
      ['🐻', 'ós que grunyeix', 'growling bear', 'l'], ['🐘', 'elefant', 'elephant', 'l'], ['🥁', 'bombo', 'bass drum', 'l'], ['🚢', 'sirena de vaixell', 'ship horn', 'l'], ['🦁', 'lleó', 'lion', 'l']] };
  P['ar-longshort'] = { k: 'sort', q: ['Sons llargs i sons curts.', 'Long sounds and short sounds.'],
    bins: [['l', '〰️', 'Llarg', 'Long'], ['s', '•', 'Curt', 'Short']],
    items: [['🚒', 'sirena: niiiiinooo', 'siren: weeee-ooo', 'l'], ['🐺', 'llop que udola: auuuuu', 'howling wolf', 'l'], ['🚂', 'xiulet del tren', 'train whistle', 'l'], ['🎶', 'cantar «aaaaa»', 'singing "aaaa"', 'l'],
      ['👏', 'una picada de mans', 'one clap', 's'], ['🚪', 'un cop de porta', 'a door knock', 's'], ['🎈', 'un globus que peta', 'a balloon popping', 's'], ['🤧', 'un esternut', 'a sneeze', 's']] };
  P['ar-artists'] = { k: 'pairs', q: ['Uneix cada artista amb el que fa servir.', 'Match each artist with what they use.'],
    items: [['🧑‍🎨', 'pintora', 'painter', '🖌️', 'pinzell', 'brush'], ['🧑‍🎤', 'cantant', 'singer', '🎤', 'micròfon', 'microphone'], ['💃', 'ballarina', 'dancer', '🩰', 'sabatilles', 'ballet shoes'],
      ['📸', 'fotògraf', 'photographer', '📷', 'càmera', 'camera'], ['🎸', 'guitarrista', 'guitarist', '🎵', 'notes', 'notes'], ['🤹', 'malabarista', 'juggler', '🎳', 'maces', 'pins'], ['🎭', 'actriu', 'actress', '🎪', 'escenari', 'stage']] };
  P['ar-rhythmpat'] = { k: 'pic', noText: true, items: [
    ['👏🦶👏🦶👏 ❓', 'Quin moviment ve ara al ritme?', 'Which move comes next in the rhythm?', ['🦶', 'peu', 'stomp'], [['👏', 'mans', 'clap'], ['🙌', 'braços amunt', 'arms up']]],
    ['🥁🥁🔔🥁🥁 ❓', 'Quin so ve ara?', 'Which sound comes next?', ['🔔', 'campana', 'bell'], [['🥁', 'tambor', 'drum'], ['🎺', 'trompeta', 'trumpet']]],
    ['👏👏🦵👏👏 ❓', 'Quin moviment ve ara?', 'Which move comes next?', ['🦵', 'cuixa', 'pat the knee'], [['👏', 'mans', 'clap'], ['🦶', 'peu', 'stomp']]],
    ['🎹🎸🎹🎸🎹 ❓', 'Quin instrument ve ara?', 'Which instrument comes next?', ['🎸', 'guitarra', 'guitar'], [['🎹', 'piano', 'piano'], ['🥁', 'tambor', 'drum']]],
    ['🙌👏🙌👏🙌 ❓', 'Quin moviment ve ara?', 'Which move comes next?', ['👏', 'mans', 'clap'], [['🙌', 'braços amunt', 'arms up'], ['🦶', 'peu', 'stomp']]],
    ['🪇🪇🥁🪇🪇 ❓', 'Quin so ve ara?', 'Which sound comes next?', ['🥁', 'tambor', 'drum'], [['🪇', 'maraques', 'maracas'], ['🔔', 'campana', 'bell']]],
  ] };
  P['ar-festes'] = { k: 'pic', items: [
    ['🌹📖', 'Per Sant Jordi regalem...', 'On Saint George\'s Day we give...', ['🌹', 'una rosa i un llibre', 'a rose and a book'], [['🎃', 'una carabassa', 'a pumpkin'], ['🥚', 'un ou de Pasqua', 'an Easter egg']]],
    ['🌰🍠', 'A la Castanyada mengem...', 'At the Chestnut Festival we eat...', ['🌰', 'castanyes i panellets', 'chestnuts and panellets'], [['🍉', 'síndria', 'watermelon'], ['🍦', 'gelats', 'ice cream']]],
    ['🎄🪵', 'Per Nadal fem cagar...', 'At Christmas we hit...', ['🪵', 'el tió', 'the Christmas log'], [['🐴', 'el cavall', 'the horse'], ['🌳', 'l\'arbre del parc', 'the park tree']]],
    ['👑🐫', 'El 6 de gener vénen...', 'On January 6 come...', ['👑', 'els Reis d\'Orient', 'the Three Kings'], [['🧑‍🚀', 'els astronautes', 'the astronauts'], ['🦖', 'els dinosaures', 'the dinosaurs']]],
    ['🎭🎉', 'Per Carnaval ens posem...', 'At Carnival we wear...', ['🎭', 'disfresses', 'costumes'], [['🩳', 'pijama', 'pajamas'], ['🧥', 'l\'abric de cada dia', 'our everyday coat']]],
    ['🔥🎆', 'La nit de Sant Joan hi ha...', 'On Saint John\'s Eve there are...', ['🎆', 'focs artificials i fogueres', 'fireworks and bonfires'], [['⛄', 'ninots de neu', 'snowmen'], ['🥚', 'ous de xocolata', 'chocolate eggs']]],
  ] };
  P['ar-pictures'] = { k: 'pic', items: [
    ['🖼️', 'Quin quadre és un paisatge, amb muntanyes i arbres?', 'Which painting is a landscape, with mountains and trees?', ['🏞️', 'paisatge', 'landscape'], [['🧑‍🎨', 'retrat', 'portrait'], ['🍎', 'fruita', 'fruit']]],
    ['🖼️', 'Quin quadre és un retrat d\'una persona?', 'Which painting is a portrait of a person?', ['👩‍🦰', 'retrat', 'portrait'], [['🏔️', 'muntanya', 'mountain'], ['🌅', 'posta de sol', 'sunset']]],
    ['🖼️', 'Quin quadre té fruita damunt la taula?', 'Which painting has fruit on the table?', ['🍇', 'natura morta', 'still life'], [['🌊', 'el mar', 'the sea'], ['👴', 'un avi', 'a grandpa']]],
    ['🖼️', 'Quin quadre és un paisatge de mar?', 'Which painting is a seascape?', ['🌊', 'marina', 'seascape'], [['🧒', 'un nen', 'a child'], ['🌻', 'un gerro de flors', 'a vase of flowers']]],
    ['🖼️', 'Quin quadre és de nit, amb estrelles?', 'Which painting is at night, with stars?', ['🌌', 'nit estrellada', 'starry night'], [['🌞', 'migdia amb sol', 'sunny noon'], ['🏖️', 'platja de dia', 'beach by day']]],
  ] };
  // I5
  P['ar-mix5'] = { k: 'pic', noText: true, items: [
    ['🟨➕🟦', 'Groc i blau barrejats, quin color fan?', 'Yellow and blue mixed make what color?', ['🟩', 'verd', 'green'], [['🟥', 'vermell', 'red'], ['🟫', 'marró', 'brown']]],
    ['🟥➕🟨', 'Vermell i groc barrejats, quin color fan?', 'Red and yellow mixed make what color?', ['🟧', 'taronja', 'orange'], [['🟦', 'blau', 'blue'], ['🟩', 'verd', 'green']]],
    ['🟥➕🟦', 'Vermell i blau barrejats, quin color fan?', 'Red and blue mixed make what color?', ['🟪', 'lila', 'purple'], [['🟨', 'groc', 'yellow'], ['🟧', 'taronja', 'orange']]],
    ['🟥➕⬜', 'Vermell i blanc barrejats, quin color fan?', 'Red and white mixed make what color?', ['🩷', 'rosa', 'pink'], [['⬛', 'negre', 'black'], ['🟩', 'verd', 'green']]],
    ['⬛➕⬜', 'Negre i blanc barrejats, quin color fan?', 'Black and white mixed make what color?', ['🩶', 'gris', 'gray'], [['🟨', 'groc', 'yellow'], ['🟥', 'vermell', 'red']]],
  ] };
  P['ar-fam5'] = { k: 'sort', q: ['Corda, vent o percussió?', 'Strings, wind or percussion?'],
    bins: [['s', '🎻', 'Corda', 'Strings'], ['w', '🎺', 'Vent', 'Wind'], ['p', '🥁', 'Percussió', 'Percussion']],
    items: [['🎻', 'violí', 'violin', 's'], ['🎸', 'guitarra', 'guitar', 's'], ['🪕', 'banjo', 'banjo', 's'], ['🎺', 'trompeta', 'trumpet', 'w'], ['🪈', 'flauta', 'flute', 'w'], ['🎷', 'saxòfon', 'saxophone', 'w'],
      ['🥁', 'tambor', 'drum', 'p'], ['🪘', 'timbal', 'hand drum', 'p'], ['🪇', 'maraques', 'maracas', 'p']] };
  P['ar-lightdark'] = { k: 'sort', q: ['Colors clars i colors foscos.', 'Light colors and dark colors.'], noText: true,
    bins: [['l', '🌞', 'Clars', 'Light'], ['d', '🌑', 'Foscos', 'Dark']],
    items: [['⬜', 'blanc', 'white', 'l'], ['🟨', 'groc', 'yellow', 'l'], ['🩷', 'rosa', 'pink', 'l'], ['🩵', 'blau cel', 'light blue', 'l'],
      ['⬛', 'negre', 'black', 'd'], ['🟫', 'marró', 'brown', 'd'], ['🟪', 'lila fosc', 'dark purple', 'd'], ['🟦', 'blau marí', 'navy blue', 'd']] };
  P['ar-dances'] = { k: 'pic', items: [
    ['💃', 'Quina dansa ballem fent una rotllana agafats de les mans?', 'Which dance do we do in a circle holding hands?', ['🫱', 'la sardana', 'the sardana'], [['🩰', 'el ballet', 'ballet'], ['🕺', 'el rock', 'rock and roll']]],
    ['🏰', 'Com es diuen les persones que fan torres humanes?', 'What are the people who build human towers called?', ['🧍', 'castellers', 'castellers'], [['🧑‍🚀', 'astronautes', 'astronauts'], ['🧑‍🍳', 'cuiners', 'cooks']]],
    ['🎉', 'Quins personatges molt alts ballen a les festes majors?', 'Which very tall figures dance at town festivals?', ['👑', 'els gegants', 'the giants'], [['🐟', 'els peixos', 'the fish'], ['🤖', 'els robots', 'the robots']]],
    ['🎶', 'Quin grup de músics toca les sardanes?', 'Which group of musicians plays the sardanes?', ['🎺', 'la cobla', 'the cobla band'], [['🎸', 'un grup de rock', 'a rock band'], ['🎹', 'un pianista sol', 'a solo pianist']]],
    ['🔥', 'Qui corre amb foc i petards a la festa?', 'Who runs with fire and firecrackers at the festival?', ['😈', 'els diables', 'the devils'], [['🧚', 'les fades', 'the fairies'], ['🐑', 'les ovelles', 'the sheep']]],
    ['🐉', 'Quin animal de foc surt a moltes festes?', 'Which fire animal appears at many festivals?', ['🐉', 'el drac', 'the dragon'], [['🐄', 'la vaca', 'the cow'], ['🐧', 'el pingüí', 'the penguin']]],
  ] };
  P['ar-texture'] = { k: 'sort', q: ['Toca amb la imaginació: és suau o és aspre?', 'Touch with your imagination: is it soft or rough?'],
    bins: [['s', '🧸', 'Suau', 'Soft'], ['r', '🪨', 'Aspre o dur', 'Rough or hard']],
    items: [['🧸', 'peluix', 'teddy bear', 's'], ['🪶', 'ploma', 'feather', 's'], ['☁️', 'cotó', 'cotton', 's'], ['🐑', 'llana', 'wool', 's'], ['🛌', 'coixí', 'pillow', 's'],
      ['🪨', 'pedra', 'rock', 'r'], ['🌵', 'cactus', 'cactus', 'r'], ['🌲', 'escorça del pi', 'pine bark', 'r'], ['🧱', 'totxo', 'brick', 'r'], ['🦔', 'eriçó', 'hedgehog', 'r']] };
  P['ar-orch'] = { k: 'pic', items: [
    ['🎶', 'Quin instrument té tecles blanques i negres?', 'Which instrument has black and white keys?', ['🎹', 'el piano', 'the piano'], [['🎻', 'el violí', 'the violin'], ['🥁', 'el tambor', 'the drum']]],
    ['🎶', 'Quin instrument es toca amb un arquet?', 'Which instrument is played with a bow?', ['🎻', 'el violí', 'the violin'], [['🎺', 'la trompeta', 'the trumpet'], ['🪇', 'les maraques', 'the maracas']]],
    ['🎶', 'Quin instrument té sis cordes i es toca amb els dits?', 'Which instrument has six strings and is played with fingers?', ['🎸', 'la guitarra', 'the guitar'], [['🎹', 'el piano', 'the piano'], ['🪈', 'la flauta', 'the flute']]],
    ['🎶', 'Quin instrument té una manxa que s\'obre i es tanca?', 'Which instrument has bellows that open and close?', ['🪗', 'l\'acordió', 'the accordion'], [['🥁', 'el tambor', 'the drum'], ['🎻', 'el violí', 'the violin']]],
    ['🎶', 'Quin instrument es sacseja i fa txic-txic?', 'Which instrument do we shake to go chick-chick?', ['🪇', 'les maraques', 'the maracas'], [['🎷', 'el saxòfon', 'the saxophone'], ['🎹', 'el piano', 'the piano']]],
    ['🎶', 'Quin instrument daurat és molt llarg i de vent?', 'Which shiny gold wind instrument is curvy?', ['🎷', 'el saxòfon', 'the saxophone'], [['🪕', 'el banjo', 'the banjo'], ['🪘', 'el timbal', 'the hand drum']]],
  ] };
  P['ar-paintorder'] = { k: 'order', icon: '🎨', items: [
    { ca: 'Pintem un quadre', en: 'We paint a picture', s: [['👕', 'ens posem la bata', 'put on an apron'], ['✏️', 'fem el dibuix', 'draw the sketch'], ['🖌️', 'pintem', 'paint'], ['⏳', 'deixem que s\'assequi', 'let it dry'], ['🖼️', 'el pengem', 'hang it up']] },
    { ca: 'Fem una figura de fang', en: 'We make a clay figure', s: [['🟤', 'agafem el fang', 'take the clay'], ['👐', 'l\'amassem', 'knead it'], ['🐌', 'fem la forma', 'shape it'], ['☀️', 'l\'assequem', 'let it dry'], ['🎨', 'la pintem', 'paint it']] },
    { ca: 'Netegem després de pintar', en: 'We clean up after painting', s: [['🖌️', 'rentem els pinzells', 'wash the brushes'], ['🫙', 'tanquem els pots', 'close the jars'], ['🧽', 'eixuguem la taula', 'wipe the table'], ['🧼', 'ens rentem les mans', 'wash our hands']] },
  ] };
  P['ar-artjobs'] = { k: 'pic', items: [
    ['🎭', 'Qui fa teatre i representa personatges?', 'Who acts in plays as characters?', ['🎭', 'l\'actriu', 'the actress'], [['🧑‍🍳', 'la cuinera', 'the cook'], ['🧑‍🔧', 'el mecànic', 'the mechanic']]],
    ['🎼', 'Qui dirigeix l\'orquestra amb una batuta?', 'Who leads the orchestra with a baton?', ['🧑‍🎤', 'el director d\'orquestra', 'the conductor'], [['🧑‍🚒', 'el bomber', 'the firefighter'], ['🧑‍🌾', 'el pagès', 'the farmer']]],
    ['🗿', 'Qui fa estàtues de pedra o fang?', 'Who makes statues out of stone or clay?', ['🧑‍🎨', 'l\'escultora', 'the sculptor'], [['🧑‍✈️', 'el pilot', 'the pilot'], ['🧑‍⚕️', 'la metgessa', 'the doctor']]],
    ['📚', 'Qui dibuixa les il·lustracions dels contes?', 'Who draws the pictures in storybooks?', ['🖍️', 'la il·lustradora', 'the illustrator'], [['👮', 'el policia', 'the police officer'], ['🧑‍🔧', 'la mecànica', 'the mechanic']]],
    ['🏛️', 'Qui dibuixa els plànols de les cases i els edificis?', 'Who draws the plans for houses and buildings?', ['📐', 'l\'arquitecta', 'the architect'], [['🧑‍🍳', 'el cuiner', 'the cook'], ['💇', 'el perruquer', 'the hairdresser']]],
  ] };
  P['ar-songs'] = { k: 'pic', items: [
    ['🎵', 'Quina cançó parla d\'un animal que treu banya?', 'Which song is about an animal that pokes out its horns?', ['🐌', '«Cargol, treu banya»', '"Snail, show your horns"'], [['🐓', '«El gall i la gallina»', '"The rooster and the hen"'], ['🌙', '«La lluna, la pruna»', '"The moon, the plum"']]],
    ['🎵', 'Quina cançó canta la lluna vestida de dol?', 'Which song sings about the moon dressed in mourning?', ['🌙', '«La lluna, la pruna»', '"The moon, the plum"'], [['🐌', '«Cargol, treu banya»', '"Snail, show your horns"'], ['☀️', '«Plou i fa sol»', '"Rain and sun"']]],
    ['🎵', 'Quina cançó parla de quan plou i fa sol alhora?', 'Which song is about rain and sun at the same time?', ['🌦️', '«Plou i fa sol»', '"Rain and sun"'], [['🐓', '«El gall i la gallina»', '"The rooster and the hen"'], ['💃', '«En Joan petit com balla»', '"How little John dances"']]],
    ['🎵', 'Quina cançó ens fa ballar amb el dit, la mà, el colze...?', 'Which song makes us dance with a finger, a hand, an elbow...?', ['💃', '«En Joan petit com balla»', '"How little John dances"'], [['🌙', '«La lluna, la pruna»', '"The moon, the plum"'], ['🐌', '«Cargol, treu banya»', '"Snail, show your horns"']]],
    ['🎵', 'Quina cançó parla d\'un gall i una gallina?', 'Which song is about a rooster and a hen?', ['🐓', '«El gall i la gallina»', '"The rooster and the hen"'], [['🌦️', '«Plou i fa sol»', '"Rain and sun"'], ['💃', '«En Joan petit com balla»', '"How little John dances"']]],
  ] };

  /* ================= Ciència (I5) ================= */
  P['sc-home5'] = { k: 'pic', items: [
    ['🏡', 'On viu l\'ocell?', 'Where does the bird live?', ['🪺', 'al niu', 'in a nest'], [['🌊', 'al mar', 'in the sea'], ['🕳️', 'sota terra', 'underground']]],
    ['🏡', 'On viu el peix?', 'Where does the fish live?', ['🌊', 'a l\'aigua', 'in the water'], [['🌳', 'a l\'arbre', 'in a tree'], ['🏜️', 'al desert', 'in the desert']]],
    ['🏡', 'On viu el camell?', 'Where does the camel live?', ['🏜️', 'al desert', 'in the desert'], [['🧊', 'al gel', 'on the ice'], ['🌊', 'al mar', 'in the sea']]],
    ['🏡', 'On viu el pingüí?', 'Where does the penguin live?', ['🧊', 'on fa molt fred', 'where it is very cold'], [['🏜️', 'al desert', 'in the desert'], ['🌴', 'a la selva', 'in the jungle']]],
    ['🏡', 'On viu el conill de bosc?', 'Where does the wild rabbit live?', ['🕳️', 'en un cau sota terra', 'in a burrow'], [['🪺', 'en un niu', 'in a nest'], ['🌊', 'al mar', 'in the sea']]],
    ['🏡', 'On viu el mico?', 'Where does the monkey live?', ['🌴', 'a la selva', 'in the jungle'], [['🧊', 'al pol', 'at the pole'], ['🌊', 'al fons del mar', 'at the bottom of the sea']]],
    ['🏡', 'On viu la vaca?', 'Where does the cow live?', ['🚜', 'a la granja', 'on the farm'], [['🌊', 'al mar', 'in the sea'], ['🌳', 'dalt d\'un arbre', 'up in a tree']]],
  ] };
  P['sc-eat5'] = { k: 'pic', items: [
    ['🍽️', 'Què menja el conill?', 'What does the rabbit eat?', ['🥕', 'pastanagues', 'carrots'], [['🦴', 'ossos', 'bones'], ['🐟', 'peix', 'fish']]],
    ['🍽️', 'Què menja el mico?', 'What does the monkey eat?', ['🍌', 'plàtans', 'bananas'], [['🧀', 'formatge', 'cheese'], ['🌰', 'castanyes', 'chestnuts']]],
    ['🍽️', 'Què menja la vaca?', 'What does the cow eat?', ['🌿', 'herba', 'grass'], [['🍕', 'pizza', 'pizza'], ['🐟', 'peix', 'fish']]],
    ['🍽️', 'Què menja l\'esquirol?', 'What does the squirrel eat?', ['🌰', 'fruits secs', 'nuts'], [['🥩', 'carn', 'meat'], ['🍦', 'gelat', 'ice cream']]],
    ['🍽️', 'Què menja l\'abella?', 'What does the bee eat?', ['🌸', 'el nèctar de les flors', 'flower nectar'], [['🥕', 'pastanagues', 'carrots'], ['🐟', 'peix', 'fish']]],
    ['🍽️', 'Què menja el panda?', 'What does the panda eat?', ['🎋', 'bambú', 'bamboo'], [['🍔', 'hamburgueses', 'burgers'], ['🐟', 'peix', 'fish']]],
    ['🍽️', 'Què menja el lleó?', 'What does the lion eat?', ['🥩', 'carn', 'meat'], [['🌸', 'flors', 'flowers'], ['🍌', 'plàtans', 'bananas']]],
    ['🍽️', 'Què menja la gallina?', 'What does the hen eat?', ['🌾', 'gra', 'grain'], [['🥩', 'carn', 'meat'], ['🍫', 'xocolata', 'chocolate']]],
  ] };
  P['sc-cover'] = { k: 'sort', q: ['Com tenen el cos: pèl, plomes o escates?', 'What covers their body: fur, feathers or scales?'],
    bins: [['f', '🐻', 'Pèl', 'Fur'], ['p', '🪶', 'Plomes', 'Feathers'], ['s', '🐟', 'Escates', 'Scales']],
    items: [['🐶', 'gos', 'dog', 'f'], ['🐱', 'gat', 'cat', 'f'], ['🐑', 'ovella', 'sheep', 'f'], ['🦁', 'lleó', 'lion', 'f'],
      ['🐔', 'gallina', 'hen', 'p'], ['🦜', 'lloro', 'parrot', 'p'], ['🦉', 'mussol', 'owl', 'p'], ['🦆', 'ànec', 'duck', 'p'],
      ['🐟', 'peix', 'fish', 's'], ['🐍', 'serp', 'snake', 's'], ['🦎', 'sargantana', 'lizard', 's'], ['🐊', 'cocodril', 'crocodile', 's']] };
  P['sc-move'] = { k: 'sort', q: ['Com es mouen: volant, nedant o caminant?', 'How do they move: fly, swim or walk?'],
    bins: [['f', '🦅', 'Volant', 'Fly'], ['s', '🐠', 'Nedant', 'Swim'], ['w', '🐾', 'Caminant', 'Walk']],
    items: [['🦅', 'àguila', 'eagle', 'f'], ['🦋', 'papallona', 'butterfly', 'f'], ['🦇', 'ratpenat', 'bat', 'f'], ['🐝', 'abella', 'bee', 'f'],
      ['🐬', 'dofí', 'dolphin', 's'], ['🐙', 'pop', 'octopus', 's'], ['🐳', 'balena', 'whale', 's'], ['🦈', 'tauró', 'shark', 's'],
      ['🐘', 'elefant', 'elephant', 'w'], ['🐕', 'gos', 'dog', 'w'], ['🐄', 'vaca', 'cow', 'w'], ['🐈', 'gat', 'cat', 'w']] };
  P['sc-plantparts'] = { k: 'pic', items: [
    ['🌻', 'Quina part de la planta és de colors i fa bona olor?', 'Which part of the plant is colorful and smells nice?', ['🌸', 'la flor', 'the flower'], [['🌱', 'l\'arrel', 'the root'], ['🍃', 'la fulla', 'the leaf']]],
    ['🌻', 'Quina part de la planta és sota terra i beu aigua?', 'Which part of the plant is underground and drinks water?', ['🫚', 'l\'arrel', 'the root'], [['🌸', 'la flor', 'the flower'], ['🍎', 'el fruit', 'the fruit']]],
    ['🌻', 'Quina part de la planta és verda i pren el sol?', 'Which part of the plant is green and soaks up the sun?', ['🍃', 'la fulla', 'the leaf'], [['🌰', 'la llavor', 'the seed'], ['🫚', 'l\'arrel', 'the root']]],
    ['🌻', 'Quina part ens mengem de la pomera?', 'Which part of the apple tree do we eat?', ['🍎', 'el fruit', 'the fruit'], [['🪵', 'el tronc', 'the trunk'], ['🫚', 'l\'arrel', 'the root']]],
    ['🌻', 'D\'on neix una planta nova?', 'Where does a new plant come from?', ['🌰', 'de la llavor', 'from a seed'], [['🪨', 'd\'una pedra', 'from a rock'], ['💧', 'd\'una gota d\'aigua', 'from a drop of water']]],
    ['🌳', 'Quina part de l\'arbre és dura i el sosté dret?', 'Which part of the tree is hard and holds it up?', ['🪵', 'el tronc', 'the trunk'], [['🍃', 'la fulla', 'the leaf'], ['🌸', 'la flor', 'the flower']]],
  ] };
  P['sc-light'] = { k: 'sort', q: ['Fa llum o no fa llum?', 'Does it give light or not?'],
    bins: [['y', '💡', 'Fa llum', 'Gives light'], ['n', '🌑', 'No fa llum', 'No light']],
    items: [['☀️', 'el sol', 'the sun', 'y'], ['💡', 'la bombeta', 'the light bulb', 'y'], ['🔦', 'la llanterna', 'the flashlight', 'y'], ['🕯️', 'l\'espelma', 'the candle', 'y'], ['🔥', 'el foc', 'the fire', 'y'],
      ['🪨', 'la pedra', 'the rock', 'n'], ['📘', 'el llibre', 'the book', 'n'], ['🧸', 'el peluix', 'the teddy', 'n'], ['🪑', 'la cadira', 'the chair', 'n'], ['🍎', 'la poma', 'the apple', 'n']],
    hint: ['Pensa si et deixa veure-hi a les fosques.', 'Think about whether it lets you see in the dark.'] };
  P['sc-water5'] = { k: 'pic', items: [
    ['💧', 'Per a què fem servir l\'aigua quan tenim set?', 'What do we use water for when we are thirsty?', ['🥤', 'per beure', 'to drink'], [['🔥', 'per fer foc', 'to make fire'], ['✏️', 'per escriure', 'to write']]],
    ['💧', 'Les plantes necessiten aigua per...', 'Plants need water to...', ['🌱', 'créixer', 'grow'], [['🎵', 'cantar', 'sing'], ['🏃', 'córrer', 'run']]],
    ['💧', 'Com estalviem aigua quan ens rentem les dents?', 'How do we save water when we brush our teeth?', ['🚰', 'tancant l\'aixeta', 'turning off the tap'], [['🌊', 'deixant-la oberta', 'leaving it running'], ['🛁', 'omplint la banyera', 'filling the bathtub']]],
    ['💧', 'Què passa amb l\'aigua quan fa molt de fred?', 'What happens to water when it is very cold?', ['🧊', 'es fa gel', 'it turns to ice'], [['🔥', 'es fa foc', 'it turns to fire'], ['🌈', 'es fa de colors', 'it turns colorful']]],
    ['💧', 'D\'on cau l\'aigua de la pluja?', 'Where does rain fall from?', ['☁️', 'dels núvols', 'from the clouds'], [['🌳', 'dels arbres', 'from the trees'], ['⭐', 'de les estrelles', 'from the stars']]],
    ['💧', 'Qui viu dins de l\'aigua?', 'Who lives in the water?', ['🐟', 'els peixos', 'fish'], [['🐄', 'les vaques', 'cows'], ['🐿️', 'els esquirols', 'squirrels']]],
  ] };
  P['sc-egg'] = { k: 'sort', q: ['Com neixen: d\'un ou o de la panxa de la mare?', 'How are they born: from an egg or from their mother\'s belly?'],
    bins: [['e', '🥚', 'D\'un ou', 'From an egg'], ['b', '🤰', 'De la panxa', 'From the belly']],
    items: [['🐔', 'gallina', 'hen', 'e'], ['🐢', 'tortuga', 'turtle', 'e'], ['🐍', 'serp', 'snake', 'e'], ['🐟', 'peix', 'fish', 'e'], ['🐦', 'ocell', 'bird', 'e'],
      ['🐶', 'gos', 'dog', 'b'], ['🐄', 'vaca', 'cow', 'b'], ['🐬', 'dofí', 'dolphin', 'b'], ['🐘', 'elefant', 'elephant', 'b'], ['🐱', 'gat', 'cat', 'b']],
    hint: ['Els ocells, els peixos i les serps ponen ous. Els gossos i els gats neixen de la mare.', 'Birds, fish and snakes lay eggs. Dogs and cats are born from their mother.'] };
  P['sc-wear'] = { k: 'pic', items: [
    ['❄️', 'Neva molt. Què et poses?', 'It is snowing a lot. What do you wear?', ['🧥', 'abric i guants', 'coat and gloves'], [['🩱', 'banyador', 'swimsuit'], ['🩴', 'xancletes', 'flip-flops']]],
    ['☀️', 'Fa molta calor a la platja. Què et poses?', 'It is very hot at the beach. What do you wear?', ['🩱', 'banyador i gorra', 'swimsuit and cap'], [['🧣', 'bufanda', 'scarf'], ['🧤', 'guants', 'gloves']]],
    ['🌧️', 'Plou molt. Què et poses als peus?', 'It is raining hard. What do you wear on your feet?', ['👢', 'botes d\'aigua', 'rain boots'], [['🩴', 'xancletes', 'flip-flops'], ['🧦', 'només mitjons', 'just socks']]],
    ['💨', 'Fa vent i fresca a la tardor. Què et poses?', 'It is windy and chilly in autumn. What do you wear?', ['🧥', 'una jaqueta', 'a jacket'], [['🩱', 'un banyador', 'a swimsuit'], ['👙', 'un biquini', 'a bikini']]],
    ['⛷️', 'Anem a esquiar a la muntanya. Què ens cal?', 'We go skiing in the mountains. What do we need?', ['🥽', 'ulleres i roba d\'abric', 'goggles and warm clothes'], [['🩴', 'xancletes', 'flip-flops'], ['👕', 'samarreta de màniga curta', 'a t-shirt']]],
  ] };
  P['sc-bugs5'] = { k: 'pic', items: [
    ['🔍', 'Quin d\'aquests és un insecte amb sis potes?', 'Which of these is an insect with six legs?', ['🐜', 'la formiga', 'the ant'], [['🕷️', 'l\'aranya', 'the spider'], ['🐌', 'el cargol', 'the snail']]],
    ['🔍', 'Quin insecte fa mel?', 'Which insect makes honey?', ['🐝', 'l\'abella', 'the bee'], [['🪰', 'la mosca', 'the fly'], ['🐞', 'la marieta', 'the ladybug']]],
    ['🔍', 'Quin insecte té les ales de colors i abans era una eruga?', 'Which insect has colorful wings and used to be a caterpillar?', ['🦋', 'la papallona', 'the butterfly'], [['🐜', 'la formiga', 'the ant'], ['🦗', 'el grill', 'the cricket']]],
    ['🔍', 'Quin insecte canta a l\'estiu fent cri-cri?', 'Which insect sings in summer going cri-cri?', ['🦗', 'el grill', 'the cricket'], [['🐝', 'l\'abella', 'the bee'], ['🦋', 'la papallona', 'the butterfly']]],
    ['🔍', 'Quin animalet no és un insecte, té closca i deixa un rastre brillant?', 'Which little animal is not an insect, has a shell and leaves a shiny trail?', ['🐌', 'el cargol', 'the snail'], [['🐞', 'la marieta', 'the ladybug'], ['🐜', 'la formiga', 'the ant']]],
    ['🔍', 'Quins insectes viuen en un formiguer?', 'Which insects live in an anthill?', ['🐜', 'les formigues', 'ants'], [['🦋', 'les papallones', 'butterflies'], ['🦟', 'els mosquits', 'mosquitoes']]],
  ] };
})();
