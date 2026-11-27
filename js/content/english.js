/* Continguts d'anglès americà (en-US). Ortografia i vocabulari dels Estats Units.
 * Cada tema: id, nom en català, icona, paraules (en, ca, e = il·lustració emoji o color/num/text),
 * i frases per als nivells avançats. Les paraules estan ordenades de més fàcil a més difícil. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  const T = (id, ca, icon, words, sentences, intro) => ({ id, ca, icon, words, sentences: sentences || [], intro: intro || '' });
  const w = (en, ca, e, extra) => Object.assign({ en, ca, e }, extra || {});

  const themes = [
    T('greetings', 'Salutacions', '👋', [
      w('hello', 'hola', '🙋'), w('goodbye', 'adéu', '👋'), w('thank you', 'gràcies', '🙏'), w('yes', 'sí', '👍'),
      w('no', 'no', '👎'), w('please', 'si us plau', '🥺'), w('good morning', 'bon dia', '🌅'), w('good night', 'bona nit', '🌙'),
      w('sorry', 'perdó', '😔'), w('I love you', 't\'estimo', '🥰'), w('nice to meet you', 'encantada de conèixer-te', '🤝', { cam: 'encantat de conèixer-te' }), w('my name is', 'em dic', '📛'),
    ], [
      { en: 'Hello, my name is Ona.', e: '🙋‍♀️' }, { en: 'Good morning, mommy!', e: '🌅👩' }, { en: 'Thank you very much.', e: '🙏' }, { en: 'Good night, daddy.', e: '🌙👨' },
    ]),
    T('colors', 'Colors', '🎨', [
      w('red', 'vermell', '', { color: '#ef4444' }), w('blue', 'blau', '', { color: '#3b82f6' }), w('yellow', 'groc', '', { color: '#facc15' }),
      w('green', 'verd', '', { color: '#22c55e' }), w('orange', 'taronja', '', { color: '#f97316' }), w('purple', 'lila', '', { color: '#a855f7' }),
      w('pink', 'rosa', '', { color: '#f472b6' }), w('brown', 'marró', '', { color: '#92400e' }), w('black', 'negre', '', { color: '#111827' }),
      w('white', 'blanc', '', { color: '#ffffff' }), w('gray', 'gris', '', { color: '#9ca3af' }),
    ], [
      { en: 'The apple is red.', e: '🍎' }, { en: 'The sky is blue.', e: '🌤️' }, { en: 'The banana is yellow.', e: '🍌' }, { en: 'My favorite color is purple.', e: '💜' }, { en: 'The frog is green.', e: '🐸' },
    ]),
    T('numbers', 'Números', '🔢', [
      w('one', 'u', '', { num: 1 }), w('two', 'dos', '', { num: 2 }), w('three', 'tres', '', { num: 3 }), w('four', 'quatre', '', { num: 4 }),
      w('five', 'cinc', '', { num: 5 }), w('six', 'sis', '', { num: 6 }), w('seven', 'set', '', { num: 7 }), w('eight', 'vuit', '', { num: 8 }),
      w('nine', 'nou', '', { num: 9 }), w('ten', 'deu', '', { num: 10 }), w('eleven', 'onze', '', { num: 11 }), w('twelve', 'dotze', '', { num: 12 }),
      w('thirteen', 'tretze', '', { num: 13 }), w('fourteen', 'catorze', '', { num: 14 }), w('fifteen', 'quinze', '', { num: 15 }), w('twenty', 'vint', '', { num: 20 }),
    ], [
      { en: 'I have two hands.', e: '✋✋' }, { en: 'I see three cats.', e: '🐱🐱🐱' }, { en: 'I am five years old.', e: '🎂' }, { en: 'One, two, three, go!', e: '🏁' },
    ]),
    T('animals', 'Animals', '🐶', [
      w('dog', 'gos', '🐶'), w('cat', 'gat', '🐱'), w('fish', 'peix', '🐟'), w('bird', 'ocell', '🐦'), w('cow', 'vaca', '🐮'), w('pig', 'porc', '🐷'),
      w('duck', 'ànec', '🦆'), w('horse', 'cavall', '🐴'), w('rabbit', 'conill', '🐰'), w('sheep', 'ovella', '🐑'), w('chicken', 'gallina', '🐔'),
      w('mouse', 'ratolí', '🐭'), w('lion', 'lleó', '🦁'), w('elephant', 'elefant', '🐘'), w('monkey', 'mico', '🐵'), w('bear', 'ós', '🐻'),
      w('frog', 'granota', '🐸'), w('tiger', 'tigre', '🐯'), w('giraffe', 'girafa', '🦒'), w('turtle', 'tortuga', '🐢'), w('snake', 'serp', '🐍'),
      w('owl', 'mussol', '🦉'), w('butterfly', 'papallona', '🦋'), w('penguin', 'pingüí', '🐧'), w('zebra', 'zebra', '🦓'),
    ], [
      { en: 'The dog says woof.', e: '🐶' }, { en: 'The cat is sleeping.', e: '🐱💤' }, { en: 'I like the big elephant.', e: '🐘' }, { en: 'The bird can fly.', e: '🐦' }, { en: 'The fish is in the water.', e: '🐟💧' },
    ]),
    T('food', 'Fruites i aliments', '🍎', [
      w('apple', 'poma', '🍎'), w('banana', 'plàtan', '🍌'), w('milk', 'llet', '🥛'), w('bread', 'pa', '🍞'), w('orange', 'taronja', '🍊'),
      w('egg', 'ou', '🥚'), w('strawberry', 'maduixa', '🍓'), w('grapes', 'raïm', '🍇'), w('cheese', 'formatge', '🧀'), w('water', 'aigua', '💧'),
      w('cookie', 'galeta', '🍪'), w('cake', 'pastís', '🍰'), w('pizza', 'pizza', '🍕'), w('carrot', 'pastanaga', '🥕'), w('candy', 'llaminadura', '🍬'),
      w('ice cream', 'gelat', '🍦'), w('watermelon', 'síndria', '🍉'), w('pear', 'pera', '🍐'), w('cherry', 'cirera', '🍒'), w('lemon', 'llimona', '🍋'),
      w('tomato', 'tomàquet', '🍅'), w('corn', 'blat de moro', '🌽'), w('juice', 'suc', '🧃'), w('sandwich', 'entrepà', '🥪'),
    ], [
      { en: 'I like apples.', e: '🍎' }, { en: 'Can I have some milk, please?', e: '🥛' }, { en: 'The cake is yummy.', e: '🍰' }, { en: 'I eat a banana.', e: '🍌' }, { en: 'Candy is sweet.', e: '🍬' },
    ]),
    T('body', 'Parts del cos', '🖐️', [
      w('hand', 'mà', '✋'), w('eye', 'ull', '👁️'), w('nose', 'nas', '👃'), w('mouth', 'boca', '👄'), w('ear', 'orella', '👂'),
      w('foot', 'peu', '🦶'), w('leg', 'cama', '🦵'), w('arm', 'braç', '💪'), w('tooth', 'dent', '🦷'), w('hair', 'cabell', '💇‍♀️'),
      w('finger', 'dit', '☝️'), w('tongue', 'llengua', '👅'), w('face', 'cara', '🙂'), w('brain', 'cervell', '🧠'),
    ], [
      { en: 'Touch your nose.', e: '👃' }, { en: 'I have ten fingers.', e: '🖐️🖐️' }, { en: 'Clap your hands.', e: '👏' }, { en: 'I brush my teeth.', e: '🪥' },
    ]),
    T('clothes', 'Roba', '👕', [
      w('shirt', 'samarreta', '👕'), w('pants', 'pantalons', '👖'), w('shoes', 'sabates', '👟'), w('socks', 'mitjons', '🧦'), w('dress', 'vestit', '👗'),
      w('hat', 'barret', '👒'), w('cap', 'gorra', '🧢'), w('coat', 'abric', '🧥'), w('scarf', 'bufanda', '🧣'), w('gloves', 'guants', '🧤'),
      w('boots', 'botes', '👢'), w('shorts', 'pantalons curts', '🩳'), w('glasses', 'ulleres', '👓'), w('swimsuit', 'banyador', '🩱'),
    ], [
      { en: 'Put on your shoes.', e: '👟' }, { en: 'I wear a coat when it is cold.', e: '🧥🥶' }, { en: 'My dress is pink.', e: '👗' }, { en: 'Where are my socks?', e: '🧦' },
    ]),
    T('family', 'Família', '👨‍👩‍👧', [
      w('mommy', 'mama', '👩'), w('daddy', 'papa', '👨'), w('baby', 'nadó', '👶'), w('sister', 'germana', '👧'), w('brother', 'germà', '👦'),
      w('grandma', 'àvia', '👵'), w('grandpa', 'avi', '👴'), w('family', 'família', '👨‍👩‍👧'), w('friend', 'amic', '🤝'), w('girl', 'nena', '👧🏽'), w('boy', 'nen', '👦🏽'),
    ], [
      { en: 'I love my family.', e: '👨‍👩‍👧' }, { en: 'This is my grandma.', e: '👵' }, { en: 'The baby is sleeping.', e: '👶💤' }, { en: 'My daddy is tall.', e: '👨' },
    ]),
    T('objects', 'Objectes quotidians', '🧸', [
      w('ball', 'pilota', '⚽'), w('book', 'llibre', '📖'), w('toy', 'joguina', '🧸'), w('cup', 'got', '🥤'), w('key', 'clau', '🔑'),
      w('phone', 'telèfon', '📱'), w('clock', 'rellotge', '⏰'), w('umbrella', 'paraigua', '☂️'), w('box', 'capsa', '📦'), w('balloon', 'globus', '🎈'),
      w('gift', 'regal', '🎁'), w('kite', 'estel', '🪁'), w('lamp', 'llum', '💡'), w('scissors', 'tisores', '✂️'), w('toothbrush', 'raspall de dents', '🪥'),
    ], [
      { en: 'I play with my ball.', e: '⚽' }, { en: 'The gift is for you.', e: '🎁' }, { en: 'Open the box.', e: '📦' }, { en: 'I have a red balloon.', e: '🎈' },
    ]),
    T('school', 'Escola', '🏫', [
      w('school', 'escola', '🏫'), w('teacher', 'mestra', '🧑‍🏫'), w('backpack', 'motxilla', '🎒'), w('pencil', 'llapis', '✏️'), w('crayon', 'cera', '🖍️'),
      w('paper', 'paper', '📄'), w('notebook', 'llibreta', '📓'), w('ruler', 'regle', '📏'), w('paint', 'pintura', '🎨'), w('computer', 'ordinador', '💻'),
      w('school bus', 'autobús escolar', '🚌'), w('music', 'música', '🎵'), w('playground', 'pati', '🛝'),
    ], [
      { en: 'I go to school.', e: '🏫' }, { en: 'My backpack is heavy.', e: '🎒' }, { en: 'I draw with my crayons.', e: '🖍️' }, { en: 'The teacher reads a book.', e: '🧑‍🏫📖' },
    ]),
    T('house', 'Casa', '🏠', [
      w('house', 'casa', '🏠'), w('door', 'porta', '🚪'), w('window', 'finestra', '🪟'), w('bed', 'llit', '🛏️'), w('chair', 'cadira', '🪑'),
      w('couch', 'sofà', '🛋️'), w('bathtub', 'banyera', '🛁'), w('toilet', 'vàter', '🚽'), w('shower', 'dutxa', '🚿'), w('mirror', 'mirall', '🪞'),
      w('TV', 'televisió', '📺'), w('elevator', 'ascensor', '🛗'), w('apartment', 'pis', '🏢'), w('yard', 'jardí', '🌷'), w('kitchen', 'cuina', '🍳'),
    ], [
      { en: 'Close the door, please.', e: '🚪' }, { en: 'I sleep in my bed.', e: '🛏️' }, { en: 'We take the elevator.', e: '🛗' }, { en: 'Sit on the couch.', e: '🛋️' },
    ]),
    T('transport', 'Transports', '🚗', [
      w('car', 'cotxe', '🚗'), w('bus', 'autobús', '🚌'), w('train', 'tren', '🚂'), w('airplane', 'avió', '✈️'), w('boat', 'vaixell', '⛵'),
      w('bike', 'bicicleta', '🚲'), w('truck', 'camió', '🚚'), w('taxi', 'taxi', '🚕'), w('helicopter', 'helicòpter', '🚁'), w('rocket', 'coet', '🚀'),
      w('fire truck', 'camió de bombers', '🚒'), w('ambulance', 'ambulància', '🚑'), w('tractor', 'tractor', '🚜'), w('subway', 'metro', '🚇'), w('scooter', 'patinet', '🛴'),
    ], [
      { en: 'The truck is big.', e: '🚚' }, { en: 'I ride my bike.', e: '🚲' }, { en: 'The airplane flies high.', e: '✈️' }, { en: 'We go by train.', e: '🚂' },
    ]),
    T('emotions', 'Emocions', '😀', [
      w('happy', 'content', '😀'), w('sad', 'trista', '😢', { cam: 'trist' }), w('angry', 'enfadada', '😠', { cam: 'enfadat' }), w('scared', 'espantada', '😨', { cam: 'espantat' }), w('surprised', 'sorpresa', '😮', { cam: 'sorprès' }),
      w('sleepy', 'amb son', '😴'), w('silly', 'ximpleta', '🤪', { cam: 'ximplet' }), w('excited', 'emocionada', '🤩', { cam: 'emocionat' }), w('calm', 'tranquil·la', '😌', { cam: 'tranquil' }), w('sick', 'malalta', '🤒', { cam: 'malalt' }),
    ], [
      { en: 'I am happy today.', e: '😀' }, { en: 'Are you sad?', e: '😢' }, { en: 'The monster is not scary.', e: '👾' }, { en: 'I feel calm.', e: '😌' },
    ]),
    T('days', 'Dies de la setmana', '📅', [
      w('Monday', 'dilluns', '', { text: 'MON', order: 1 }), w('Tuesday', 'dimarts', '', { text: 'TUE', order: 2 }), w('Wednesday', 'dimecres', '', { text: 'WED', order: 3 }),
      w('Thursday', 'dijous', '', { text: 'THU', order: 4 }), w('Friday', 'divendres', '', { text: 'FRI', order: 5 }), w('Saturday', 'dissabte', '', { text: 'SAT', order: 6 }),
      w('Sunday', 'diumenge', '', { text: 'SUN', order: 7 }), w('today', 'avui', '📍'), w('tomorrow', 'demà', '➡️'), w('week', 'setmana', '🗓️'),
    ], [
      { en: 'Today is Monday.', e: '📅' }, { en: 'I like Saturday.', e: '🎉' }, { en: 'A week has seven days.', e: '🗓️' },
    ]),
    T('weather', 'Temps', '🌦️', [
      w('sunny', 'assolellat', '☀️'), w('rainy', 'plujós', '🌧️'), w('cloudy', 'ennuvolat', '☁️'), w('snowy', 'nevat', '🌨️'), w('windy', 'ventós', '🌬️'),
      w('hot', 'calor', '🥵'), w('cold', 'fred', '🥶'), w('rainbow', 'arc de Sant Martí', '🌈'), w('stormy', 'tempesta', '⛈️'), w('foggy', 'boira', '🌫️'),
    ], [
      { en: 'It is sunny today.', e: '☀️' }, { en: 'It is raining. Take your umbrella.', e: '🌧️☂️' }, { en: 'Look, a rainbow!', e: '🌈' }, { en: 'It is cold and snowy.', e: '🌨️' },
    ]),
    T('actions', 'Accions', '🏃', [
      w('run', 'córrer', '🏃'), w('jump', 'saltar', '🤸'), w('swim', 'nedar', '🏊'), w('eat', 'menjar', '😋'), w('sleep', 'dormir', '😴'),
      w('read', 'llegir', '📖'), w('sing', 'cantar', '🎤'), w('dance', 'ballar', '💃'), w('draw', 'dibuixar', '🎨'), w('walk', 'caminar', '🚶'),
      w('climb', 'enfilar-se', '🧗'), w('cook', 'cuinar', '🧑‍🍳'), w('write', 'escriure', '✍️'), w('laugh', 'riure', '😂'), w('ride a bike', 'anar en bici', '🚴'), w('play soccer', 'jugar a futbol', '⚽'),
    ], [
      { en: 'I can jump.', e: '🤸' }, { en: 'Let\'s dance!', e: '💃' }, { en: 'Fish can swim.', e: '🐟' }, { en: 'I like to play soccer.', e: '⚽' }, { en: 'Birds can fly.', e: '🐦' },
    ]),
  ];

  /* Cançons infantils originals (lletra pròpia). Cada línia s'il·lustra i es ressalta mentre sona. */
  const songs = [
    { id: 'song-colors', title: 'Colors Everywhere', theme: 'colors', icon: '🌈', lines: [
      { en: 'Red, red, the apple is red', e: '🍎' }, { en: 'Blue, blue, the sky is blue', e: '🌤️' },
      { en: 'Yellow, yellow, the sun says hello', e: '☀️' }, { en: 'Green, green, the frog is green', e: '🐸' },
      { en: 'Colors, colors, everywhere', e: '🌈' }, { en: 'Colors, colors, I see them there!', e: '👀' } ] },
    { id: 'song-count', title: 'Count With Me', theme: 'numbers', icon: '🔢', lines: [
      { en: 'One little star up in the sky', e: '⭐' }, { en: 'Two little birds flying by', e: '🐦🐦' },
      { en: 'Three little fish swimming in the sea', e: '🐟🐟🐟' }, { en: 'Four little bees buzzing at me', e: '🐝🐝🐝🐝' },
      { en: 'Five little fingers, wave hello', e: '🖐️' }, { en: 'Count with me, and here we go!', e: '🎉' } ] },
    { id: 'song-animals', title: 'Animal Friends', theme: 'animals', icon: '🐮', lines: [
      { en: 'The cow on the farm says moo, moo, moo', e: '🐮' }, { en: 'The duck in the pond says quack to you', e: '🦆' },
      { en: 'The dog in the yard says woof, woof, woof', e: '🐶' }, { en: 'The cat on the roof says meow, meow', e: '🐱' },
      { en: 'Animal friends, big and small', e: '🐘🐭' }, { en: 'I love them, I love them all!', e: '❤️' } ] },
    { id: 'song-hello', title: 'Hello, Hello', theme: 'greetings', icon: '👋', lines: [
      { en: 'Hello, hello, how are you?', e: '🙋' }, { en: 'I am fine, and thank you too', e: '🙂' },
      { en: 'Good morning sun, good morning tree', e: '🌅🌳' }, { en: 'Good morning friends, sing with me', e: '🎶' },
      { en: 'Goodbye, goodbye, see you soon', e: '👋' }, { en: 'Good night stars, good night moon', e: '🌙⭐' } ] },
    { id: 'song-days', title: 'Seven Days', theme: 'days', icon: '📅', lines: [
      { en: 'Monday, Tuesday, off we go', e: '🚶‍♀️' }, { en: 'Wednesday, Thursday, nice and slow', e: '🐢' },
      { en: 'Friday, Saturday, time to play', e: '🎈' }, { en: 'Sunday is a family day', e: '👨‍👩‍👧' },
      { en: 'Seven days in every week', e: '🗓️' }, { en: 'Seven days, now say them, please!', e: '🎤' } ] },
    { id: 'song-weather', title: 'What Is the Weather?', theme: 'weather', icon: '🌦️', lines: [
      { en: 'What is the weather, look outside', e: '🪟' }, { en: 'Is it sunny? Open wide!', e: '☀️' },
      { en: 'Is it rainy? Drip, drip, drop', e: '🌧️' }, { en: 'Is it snowy? Hop, hop, hop', e: '🌨️' },
      { en: 'Is it windy? Whoosh, whoosh, whoosh', e: '🌬️' }, { en: 'Every day is fun for you!', e: '🤩' } ] },
  ];

  /* Converses interactives: el personatge parla en anglès i l'Ona tria la resposta adequada. */
  const conversations = [
    { id: 'talk-hello', title: 'Meet Max', who: '🦊', name: 'Max', level: 1, steps: [
      { say: 'Hello! I am Max.', ca: 'Hola! Sóc en Max.', opts: [{ en: 'Hello, Max!', ok: true }, { en: 'Good night!' }] },
      { say: 'What is your name?', ca: 'Com et dius?', opts: [{ en: 'My name is {name}.', ok: true }, { en: 'I am a cat.' }] },
      { say: 'Nice to meet you!', ca: 'Encantat de conèixer-te!', opts: [{ en: 'Nice to meet you too!', ok: true }, { en: 'It is rainy.' }] },
      { say: 'Goodbye!', ca: 'Adéu!', opts: [{ en: 'Goodbye, Max!', ok: true }, { en: 'Hello!' }] } ] },
    { id: 'talk-snack', title: 'Snack Time', who: '🐻', name: 'Benny', level: 2, steps: [
      { say: 'I am hungry! Are you hungry?', ca: 'Tinc gana! I tu, tens gana?', opts: [{ en: 'Yes, I am hungry.', ok: true }, { en: 'I am a bus.' }] },
      { say: 'Do you want an apple or a banana?', ca: 'T\'agradaria una poma o un plàtan?', opts: [{ en: 'An apple, please.', ok: true }, { en: 'A car, please.' }] },
      { say: 'Here you go!', ca: 'Aquí la tens!', opts: [{ en: 'Thank you!', ok: true }, { en: 'Good morning!' }] },
      { say: 'Yummy!', ca: 'Que bo!', opts: [{ en: 'Yummy, yummy!', ok: true }, { en: 'I am sad.' }] } ] },
    { id: 'talk-feel', title: 'How Do You Feel?', who: '🐰', name: 'Lily', level: 2, steps: [
      { say: 'Hi! How are you today?', ca: 'Hola! Com estàs avui?', opts: [{ en: 'I am happy!', ok: true }, { en: 'I am a table.' }] },
      { say: 'I am sleepy. I want to sleep.', ca: 'Tinc son. Vull dormir.', opts: [{ en: 'Good night, Lily!', ok: true }, { en: 'Let\'s eat pizza!' }] },
      { say: 'See you tomorrow!', ca: 'Fins demà!', opts: [{ en: 'See you tomorrow!', ok: true }, { en: 'Seven!' }] } ] },
    { id: 'talk-park', title: 'At the Park', who: '🐵', name: 'Coco', level: 3, steps: [
      { say: 'Let\'s play! Do you like soccer?', ca: 'Juguem! T\'agrada el futbol?', opts: [{ en: 'Yes, I like soccer!', ok: true }, { en: 'Yes, I like milk!' }] },
      { say: 'Can you kick the ball?', ca: 'Pots xutar la pilota?', opts: [{ en: 'Yes, I can!', ok: true }, { en: 'It is Monday.' }] },
      { say: 'Great job! Now let\'s go on the swings.', ca: 'Molt bé! Ara anem als gronxadors.', opts: [{ en: 'Okay, let\'s go!', ok: true }, { en: 'I am a fish.' }] },
      { say: 'This is so much fun!', ca: 'És molt divertit!', opts: [{ en: 'I love the park!', ok: true }, { en: 'Close the door.' }] } ] },
    { id: 'talk-store', title: 'At the Store', who: '🐧', name: 'Pip', level: 3, steps: [
      { say: 'Welcome to my store! What do you want?', ca: 'Hola! Aquesta és la meva botiga. Què t\'agradaria?', opts: [{ en: 'I want some candy, please.', ok: true }, { en: 'I want to sleep.' }] },
      { say: 'What color? Red or green?', ca: 'De quin color? Vermell o verd?', opts: [{ en: 'Red, please.', ok: true }, { en: 'Tuesday, please.' }] },
      { say: 'That is one dollar.', ca: 'Val un dòlar.', opts: [{ en: 'Here you go.', ok: true }, { en: 'Good night.' }] },
      { say: 'Thank you! Have a nice day!', ca: 'Gràcies! Que tinguis un bon dia!', opts: [{ en: 'You too! Bye!', ok: true }, { en: 'I am an elephant.' }] } ] },
    { id: 'talk-weather', title: 'Rainy Day', who: '🐸', name: 'Freddy', level: 4, steps: [
      { say: 'Look outside! What is the weather like?', ca: 'Mira a fora! Quin temps fa?', opts: [{ en: 'It is rainy.', ok: true }, { en: 'It is a banana.' }] },
      { say: 'Do you have an umbrella?', ca: 'Tens un paraigua?', opts: [{ en: 'Yes, my umbrella is yellow.', ok: true }, { en: 'Yes, I have a cow.' }] },
      { say: 'I love the rain! Do you like to jump in puddles?', ca: 'M\'encanta la pluja! T\'agrada saltar als bassals?', opts: [{ en: 'Yes! Splash, splash!', ok: true }, { en: 'No, I am Wednesday.' }] } ] },
  ];

  /* Contes originals en anglès, classificats per dificultat. */
  const stories = [
    { id: 'en-story-1', lang: 'en', level: 1, title: 'The Red Ball', cover: '⚽', pages: [
      { t: 'This is Ona.', e: '👧', ca: 'Aquesta és l\'Ona.' }, { t: 'Ona has a red ball.', e: '👧🔴', ca: 'L\'Ona té una pilota vermella.' },
      { t: 'The dog wants the ball.', e: '🐶🔴', ca: 'El gos vol la pilota.' }, { t: 'Ona and the dog play.', e: '👧🐶⚽', ca: 'L\'Ona i el gos juguen.' },
      { t: 'They are happy!', e: '😀🐶', ca: 'Estan contents!' } ],
      quiz: [{ q: 'What color is the ball?', ca: 'De quin color és la pilota?', opts: ['red', 'blue', 'green'], a: 0 }, { q: 'Who wants the ball?', ca: 'Qui vol la pilota?', opts: ['🐶', '🐱', '🐟'], a: 0 }] },
    { id: 'en-story-2', lang: 'en', level: 1, title: 'Hungry Bear', cover: '🐻', pages: [
      { t: 'The bear is hungry.', e: '🐻😋', ca: 'L\'ós té gana.' }, { t: 'He eats an apple.', e: '🐻🍎', ca: 'Es menja una poma.' },
      { t: 'He eats a banana.', e: '🐻🍌', ca: 'Es menja un plàtan.' }, { t: 'He eats a big cake!', e: '🐻🍰', ca: 'Es menja un pastís gros!' },
      { t: 'Now the bear is sleepy.', e: '🐻😴', ca: 'Ara l\'ós té son.' } ],
      quiz: [{ q: 'What does the bear eat first?', ca: 'Què es menja primer l\'ós?', opts: ['🍎', '🍕', '🥕'], a: 0 }, { q: 'How is the bear at the end?', ca: 'Com està l\'ós al final?', opts: ['sleepy', 'angry', 'cold'], a: 0 }] },
    { id: 'en-story-3', lang: 'en', level: 2, title: 'A Rainy Day', cover: '🌧️', pages: [
      { t: 'It is a rainy day.', e: '🌧️🏠', ca: 'És un dia de pluja.' }, { t: 'Ona puts on her boots and her coat.', e: '👢🧥', ca: 'L\'Ona es posa les botes i l\'abric.' },
      { t: 'She takes her yellow umbrella.', e: '☂️💛', ca: 'Agafa el seu paraigua groc.' }, { t: 'She jumps in the puddles. Splash!', e: '👧💦', ca: 'Salta als bassals. Xof!' },
      { t: 'Look! A rainbow in the sky!', e: '🌈', ca: 'Mira! Un arc de Sant Martí al cel!' } ],
      quiz: [{ q: 'What color is the umbrella?', ca: 'De quin color és el paraigua?', opts: ['yellow', 'red', 'black'], a: 0 }, { q: 'What is in the sky?', ca: 'Què hi ha al cel?', opts: ['🌈', '🚀', '🐘'], a: 0 }, { q: 'What does Ona put on?', ca: 'Què es posa l\'Ona?', opts: ['👢', '🩱', '👓'], a: 0 }] },
    { id: 'en-story-4', lang: 'en', level: 2, title: 'The Little Truck', cover: '🚚', pages: [
      { t: 'The little truck goes to the farm.', e: '🚚🌾', ca: 'El camionet va a la granja.' }, { t: 'The cow says moo. Hello, truck!', e: '🐮', ca: 'La vaca fa mu. Hola, camió!' },
      { t: 'The truck takes three pigs and two sheep.', e: '🐷🐷🐷🐑🐑', ca: 'El camió porta tres porcs i dues ovelles.' }, { t: 'Beep, beep! The truck goes to the city.', e: '🚚🏙️', ca: 'Pip, pip! El camió va a la ciutat.' },
      { t: 'The animals see the tall buildings. Wow!', e: '🏢😮', ca: 'Els animals veuen els edificis alts. Uau!' } ],
      quiz: [{ q: 'How many pigs?', ca: 'Quants porcs hi ha?', opts: ['three', 'two', 'five'], a: 0 }, { q: 'Where does the truck go at the end?', ca: 'On va el camió al final?', opts: ['🏙️', '🏖️', '🌋'], a: 0 }] },
    { id: 'en-story-5', lang: 'en', level: 3, title: 'Max Goes to School', cover: '🎒', pages: [
      { t: 'It is Monday. Max the fox goes to school.', e: '🦊🏫', ca: 'És dilluns. En Max, la guineu, va a l\'escola.' }, { t: 'He has a blue backpack and new crayons.', e: '🎒🖍️', ca: 'Té una motxilla blava i ceres noves.' },
      { t: 'At school, he draws a big green tree.', e: '🎨🌳', ca: 'A l\'escola dibuixa un arbre verd i gros.' }, { t: 'At the playground, he plays with his friends.', e: '🛝🐰🐻', ca: 'Al pati juga amb els seus amics.' },
      { t: 'The teacher reads a story. Max is happy.', e: '🧑‍🏫📖😀', ca: 'La mestra llegeix un conte. En Max està content.' } ],
      quiz: [{ q: 'What day is it?', ca: 'Quin dia és?', opts: ['Monday', 'Friday', 'Sunday'], a: 0 }, { q: 'What does Max draw?', ca: 'Què dibuixa en Max?', opts: ['🌳', '🚗', '🐟'], a: 0 }, { q: 'What color is the backpack?', ca: 'De quin color és la motxilla?', opts: ['blue', 'pink', 'brown'], a: 0 }] },
    { id: 'en-story-6', lang: 'en', level: 4, title: 'The Moon Rocket', cover: '🚀', pages: [
      { t: 'Ona builds a rocket with a big box.', e: '📦🚀', ca: 'L\'Ona construeix un coet amb una capsa grossa.' }, { t: 'She paints it red and white. Now it is ready!', e: '🎨🚀', ca: 'El pinta de vermell i blanc. Ara ja està llest!' },
      { t: 'Ten, nine, eight... three, two, one. Blast off!', e: '🔟➡️1️⃣🔥', ca: 'Deu, nou, vuit... tres, dos, u. Enlairament!' }, { t: 'In her dream, she flies to the moon and sees the stars.', e: '🌙⭐✨', ca: 'En el seu somni vola fins a la lluna i veu les estrelles.' },
      { t: 'In the morning, mommy says: Good morning, astronaut!', e: '🌅👩‍🚀', ca: 'Al matí, la mama diu: Bon dia, astronauta!' } ],
      quiz: [{ q: 'What does Ona use to build the rocket?', ca: 'Què fa servir l\'Ona per construir el coet?', opts: ['a box', 'a cake', 'a dog'], a: 0 }, { q: 'Where does she fly?', ca: 'On vola?', opts: ['🌙', '🏫', '🏊'], a: 0 }, { q: 'Who says good morning?', ca: 'Qui diu bon dia?', opts: ['mommy', 'the teacher', 'the cat'], a: 0 }] },
  ];

  /* Instruccions en anglès per a les aventures de "segueix les ordres". */
  const instructions = [
    { en: 'Click the {color} {thing}.', kind: 'colorThing' },
    { en: 'Find the {animal}.', kind: 'animal' },
    { en: 'Where is the {food}?', kind: 'food' },
  ];
  const thingsColored = [
    { en: 'car', e: '🚗' }, { en: 'ball', e: '⚽' }, { en: 'balloon', e: '🎈' }, { en: 'star', e: '⭐' }, { en: 'heart', e: '❤️' }, { en: 'fish', e: '🐟' },
  ];

  OM.content.english = { themes, songs, conversations, stories, instructions, thingsColored,
    theme(id) { return themes.find((t) => t.id === id); } };
})();
