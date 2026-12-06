/* Continguts de llengua catalana del cicle mitjà (v2.7, 3r–4t): ortografia, accents, síl·laba tònica, gramàtica,
 * sinònims i contraris, famílies de paraules, ordre alfabètic, puntuació, majúscules, concordança i comprensió lectora.
 * Dades pures; els exercicis són a js/engine/gen-mid.js. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  // Ortografia: «ca[rr/r]o» → la primera opció és la bona. g: grup (rr, ss, c, bv, gj, h, x, l)
  const spell = [
    ['ca[rr/r]o', 'rr', '🛒'], ['pe[r/rr]a', 'rr', '🍐'], ['to[rr/r]e', 'rr', '🗼'], ['te[rr/r]a', 'rr', '🌍'], ['fe[rr/r]o', 'rr', '🔩'], ['ma[rr/r]ó', 'rr', '🟫'], ['mo[r/rr]a', 'rr', '🫐'], ['go[rr/r]o', 'rr', '🧢'],
    ['ca[s/ss]a', 'ss', '🏠'], ['ro[s/ss]a', 'ss', '🌹'], ['ca[ss/s]ola', 'ss', '🍲'], ['cami[s/ss]a', 'ss', '👔'], ['pe[ss/s]igolles', 'ss', '🤭'], ['pa[ss/s]eig', 'ss', '🚶'], ['gro[ss/s]a', 'ss', '🐘'], ['ti[ss/s]ora', 'ss', '✂️'],
    ['ca[ç/c]ador', 'c', '🏹'], ['pla[ç/c]a', 'c', '⛲'], ['bra[ç/s]', 'c', '💪'], ['feli[ç/s]', 'c', '😊'], ['pa[qu/c]et', 'c', '📦'], ['cal[ç/s]otets', 'c', '🩳'], ['[c/s]ine', 'c', '🎬'], ['[c/s]irera', 'c', '🍒'],
    ['ce[b/v]a', 'bv', '🧅'], ['[v/b]aca', 'bv', '🐄'], ['[b/v]oca', 'bv', '👄'], ['ca[v/b]all', 'bv', '🐴'], ['ar[b/v]re', 'bv', '🌳'], ['tre[b/v]all', 'bv', '👷'], ['[v/b]aixell', 'bv', '🚢'], ['[b/v]ufanda', 'bv', '🧣'],
    ['[g/j]elat', 'gj', '🍦'], ['[j/g]ardí', 'gj', '🌷'], ['[g/j]ent', 'gj', '👥'], ['[j/g]oc', 'gj', '🎲'], ['jo[gu/g]ina', 'gj', '🧸'], ['[gu/g]itarra', 'gj', '🎸'], ['me[tg/tj]e', 'gj', '🧑‍⚕️'], ['pla[tj/tg]a', 'gj', '🏖️'],
    ['[h/]ora', 'h', '⏰'], ['[h/]ivern', 'h', '❄️'], ['[/h]avi', 'h', '👴'], ['[h/]ospital', 'h', '🏥'], ['[/h]ou', 'h', '🥚'], ['[h/]erba', 'h', '🌿'], ['[/h]ull', 'h', '👁️'], ['[h/]elicòpter', 'h', '🚁'],
    ['co[tx/x]e', 'x', '🚗'], ['pei[x/tx]', 'x', '🐟'], ['ca[ix/x]a', 'x', '📦'], ['co[ix/x]í', 'x', '🛏️'], ['[x/ix]ocolata', 'x', '🍫'], ['mo[tx/x]illa', 'x', '🎒'],
    ['co[l·l/ll]egi', 'l', '🏫'], ['ga[ll/l·l]ina', 'l', '🐔'], ['i[l·l/ll]usió', 'l', '✨'], ['pe[l·l/ll]ícula', 'l', '🎞️'], ['ce[ll/l·l]a', 'l', '🤨'], ['pa[ll/l·l]asso', 'l', '🤡'],
  ];
  // Accents: [bona, dolenta, dolenta]
  const accents = [
    ['cafè', 'café', 'cafe'], ['cançó', 'cançò', 'canço'], ['música', 'musica', 'músíca'], ['lliçó', 'lliço', 'lliçò'], ['pàgina', 'pagina', 'pagína'], ['telèfon', 'telefon', 'teléfon'],
    ['avió', 'avio', 'aviò'], ['també', 'tambè', 'tambe'], ['això', 'aixó', 'aixo'], ['sofà', 'sofa', 'sofá'], ['àvia', 'avia', 'avía'], ['ràpid', 'rapid', 'rápid'],
    ['camió', 'camiò', 'camio'], ['matemàtiques', 'matematiques', 'matemátiques'], ['plàtan', 'platan', 'platàn'], ['església', 'esglesia', 'esglèsia'], ['ratolí', 'ratoli', 'ratolì'], ['història', 'historia', 'historía'],
    ['paraigua', 'paraígua', 'paràigua'], ['pilota', 'pilòta', 'pílota'], ['finestra', 'finèstra', 'fínestra'], ['taula', 'tàula', 'taulà'],
  ];
  // Síl·laba tònica: síl·labes i índex de la tònica (0 = la primera)
  const stress = [
    [['ca', 'sa'], 0], [['ca', 'fè'], 1], [['pi', 'lo', 'ta'], 1], [['mú', 'si', 'ca'], 0], [['pa', 'pe', 'ra'], 1], [['ca', 'mi', 'ó'], 2], [['te', 'lè', 'fon'], 1],
    [['ca', 'ra', 'gol'], 2], [['ar', 'bre'], 0], [['ra', 'to', 'lí'], 2], [['à', 'nec'], 0], [['plà', 'tan'], 0], [['ma', 'dui', 'xa'], 1], [['fi', 'nes', 'tra'], 1],
    [['pà', 'gi', 'na'], 0], [['ve', 'lo', 'ci', 'tat'], 3], [['so', 'fà'], 1], [['es', 'co', 'la'], 1], [['llàn', 'ti', 'a'], 0], [['bi', 'ci', 'cle', 'ta'], 2], [['ci', 'u', 'tat'], 2], [['ma', 'te', 'mà', 'ti', 'ques'], 2],
  ];
  // Gramàtica: noms, adjectius i verbs
  const gram = {
    noun: ['gos', 'taula', 'escola', 'llibre', 'poma', 'ciutat', 'amic', 'mar', 'muntanya', 'finestra', 'ocell', 'germana'],
    adj: ['gran', 'petit', 'vermell', 'alegre', 'ràpid', 'bonic', 'fred', 'alt', 'suau', 'valent', 'dolç', 'trist'],
    verb: ['córrer', 'menjar', 'saltar', 'llegir', 'dormir', 'cantar', 'escriure', 'jugar', 'nedar', 'pintar', 'riure', 'pensar'],
  };
  // Temps verbals: frase i temps (past / pres / fut)
  const tenses = [
    ['Ahir vaig anar al parc.', 'past'], ['La setmana passada vam visitar l\'àvia.', 'past'], ['Ahir va ploure molt.', 'past'], ['L\'estiu passat vaig aprendre a nedar.', 'past'], ['Abans d\'ahir vam fer un pastís.', 'past'],
    ['Ara llegeixo un conte.', 'pres'], ['Avui juguem a pilota.', 'pres'], ['La Laia escriu una carta.', 'pres'], ['Cada dia em rento les dents.', 'pres'], ['En Pol dibuixa un drac.', 'pres'],
    ['Demà anirem a la platja.', 'fut'], ['L\'estiu que ve viatjarem.', 'fut'], ['Aquesta tarda dibuixaré un drac.', 'fut'], ['Demà farà sol.', 'fut'], ['L\'any que ve faré cinquè.', 'fut'],
  ];
  const syn = [['content', 'alegre'], ['bonic', 'maco'], ['gran', 'enorme'], ['començar', 'iniciar'], ['ràpid', 'veloç'], ['parlar', 'xerrar'], ['mirar', 'observar'], ['casa', 'llar'], ['espantat', 'aterrit'], ['cansat', 'esgotat'], ['petit', 'menut'], ['acabar', 'finalitzar']];
  const ant = [['gran', 'petit'], ['alt', 'baix'], ['obrir', 'tancar'], ['dia', 'nit'], ['calent', 'fred'], ['ple', 'buit'], ['ràpid', 'lent'], ['entrar', 'sortir'], ['riure', 'plorar'], ['content', 'trist'], ['net', 'brut'], ['nou', 'vell'], ['davant', 'darrere'], ['guanyar', 'perdre']];
  // Famílies de paraules: [arrel, 3 de la família, intrús]
  const families = [
    ['mar', ['mariner', 'marítim', 'marea'], 'maduixa'], ['flor', ['florista', 'florir', 'floreta'], 'flota'], ['llibre', ['llibreria', 'llibreta', 'llibreter'], 'lliure'],
    ['peix', ['peixater', 'peixera', 'peixet'], 'pèsol'], ['sabata', ['sabater', 'sabateria', 'sabatilla'], 'sabó'], ['sol', ['solet', 'assolellat', 'solar'], 'soldat'],
    ['fruita', ['fruiter', 'fruiteria', 'fruitera'], 'frontera'], ['neu', ['nevada', 'nevar', 'nevera'], 'nebot'], ['pa', ['panet', 'paner', 'panera'], 'pala'], ['terra', ['terrestre', 'enterrar', 'terrós'], 'terrible'],
  ];
  const alpha = ['abella', 'barca', 'casa', 'dofí', 'escola', 'formiga', 'gat', 'hora', 'illa', 'jardí', 'lluna', 'mar', 'nas', 'ocell', 'poma', 'quadre', 'rosa', 'sol', 'taula', 'ull', 'vaca', 'xocolata', 'zebra'];
  const alphaSame = [['cabra', 'cadira', 'camell', 'casa'], ['mapa', 'mel', 'mico', 'mosca'], ['pa', 'pebre', 'pilota', 'poma'], ['sabata', 'serp', 'sol', 'suc'], ['taula', 'tigre', 'tomàquet', 'tren'], ['bala', 'bena', 'bitlla', 'bossa']];
  const punct = [['Quina hora és', '?'], ['Que bonic que és', '!'], ['Avui fa sol', '.'], ['On és el meu llapis', '?'], ['Compte, que cremes', '!'], ['M\'agraden les maduixes', '.'], ['Com et dius', '?'], ['Quin gol més bonic', '!'], ['El gat dorm al sofà', '.'], ['Quants anys tens', '?'], ['Mare meva, quina por', '!'], ['Demà anirem d\'excursió', '.']];
  const proper = ['barcelona', 'girona', 'lleida', 'tarragona', 'montserrat', 'ebre', 'pirineus', 'marta', 'jordi', 'laia', 'mediterrani', 'andorra', 'reus', 'vic'];
  const common = ['gos', 'taula', 'riu', 'muntanya', 'ciutat', 'nena', 'mar', 'escola', 'llibre', 'poble', 'arbre', 'plaça'];
  // Concordança: [nom amb article, correcta, incorrectes...]
  const agree = [
    ['les cases', 'blanques', 'blanca', 'blancs'], ['el gos', 'petit', 'petita', 'petits'], ['les nenes', 'contentes', 'content', 'contents'], ['els arbres', 'alts', 'alta', 'altes'],
    ['la poma', 'vermella', 'vermell', 'vermelles'], ['els gats', 'negres', 'negre', 'negra'], ['la sopa', 'calenta', 'calent', 'calents'], ['els llibres', 'nous', 'nou', 'noves'],
    ['les flors', 'grogues', 'groga', 'grocs'], ['el cel', 'blau', 'blava', 'blaus'], ['la muntanya', 'alta', 'alt', 'altes'], ['els nens', 'cansats', 'cansat', 'cansades'],
  ];
  // Comprensió lectora: text, preguntes [pregunta, bona, dolentes...]
  const texts = [
    { t: 'La Júlia té un gos que es diu Llamp. Cada tarda, quan surt de l\'escola, el porta a passejar al parc. Al Llamp li agrada molt córrer darrere de les pilotes, però té por dels ànecs del llac.', q: [['Com es diu el gos?', 'Llamp', 'Júlia', 'Lluc'], ['Quan el porta a passejar?', 'A la tarda', 'Al matí', 'A la nit'], ['De què té por el gos?', 'Dels ànecs', 'De les pilotes', 'Dels gats']] },
    { t: 'Ahir va nevar molt al poble d\'en Marc. Quan es va llevar, tot era blanc. Es va posar els guants i la bufanda i va sortir a fer un ninot de neu amb la seva germana. Li van posar una pastanaga com a nas.', q: [['Què va passar ahir?', 'Va nevar', 'Va ploure', 'Va fer calor'], ['Amb qui va fer el ninot?', 'Amb la seva germana', 'Amb el seu pare', 'Tot sol'], ['Què van fer servir de nas?', 'Una pastanaga', 'Una poma', 'Una pedra']] },
    { t: 'Les abelles viuen en ruscs. Van de flor en flor per recollir el nèctar, i amb ell fan la mel. Si no hi hagués abelles, moltes plantes no podrien fer fruits.', q: [['On viuen les abelles?', 'En ruscs', 'En nius', 'En coves'], ['Què fan amb el nèctar?', 'La mel', 'La cera de les espelmes', 'Pa'], ['Per què són importants les abelles?', 'Ajuden les plantes a fer fruits', 'Fan soroll', 'Piquen la gent']] },
    { t: 'El divendres, la classe de tercer va anar d\'excursió al museu de ciències. Hi van veure l\'esquelet d\'un dinosaure enorme i una sala plena d\'estrelles. Al final, cada nen va dibuixar el que més li havia agradat.', q: [['Quin dia van anar al museu?', 'Divendres', 'Dilluns', 'Diumenge'], ['Què van veure?', 'L\'esquelet d\'un dinosaure', 'Un tigre de veritat', 'Un vaixell pirata'], ['Què van fer al final?', 'Un dibuix', 'Un pastís', 'Una cançó']] },
    { t: 'En Biel planta tomàquets a l\'hort de l\'avi. Primer fan forats a la terra, després hi posen les plantetes i, al final, les reguen. L\'avi diu que d\'aquí a dos mesos ja en podran collir.', q: [['On planten els tomàquets?', 'A l\'hort de l\'avi', 'Al balcó', 'A l\'escola'], ['Què fan al final?', 'Les reguen', 'Fan forats', 'Les cullen'], ['Quan en podran collir?', 'D\'aquí a dos mesos', 'Demà', 'D\'aquí a un any']] },
    { t: 'La biblioteca del barri obre de dilluns a divendres. Per endur-te un llibre a casa necessites el carnet. Has de tornar els llibres al cap de tres setmanes perquè altres nens també els puguin llegir.', q: [['Quins dies obre la biblioteca?', 'De dilluns a divendres', 'Només el cap de setmana', 'Cada dia'], ['Què necessites per endur-te un llibre?', 'El carnet', 'Diners', 'Una motxilla'], ['Per què els has de tornar?', 'Perquè altres nens els puguin llegir', 'Perquè es fan malbé', 'Perquè pesen']] },
  ];

  // Anglès 3r–4t. Gramàtica: [frase amb ___, bona, dolentes...]
  const enGram = [
    ['She ___ a cat.', 'has', 'have'], ['They ___ two dogs.', 'have', 'has'], ['I ___ nine years old.', 'am', 'is', 'are'], ['We ___ in the park.', 'are', 'is', 'am'],
    ['He ___ soccer every day.', 'plays', 'play'], ['My mom ___ coffee.', 'drinks', 'drink'], ['I ___ swim.', 'can', 'cans'], ['___ you like pizza?', 'Do', 'Does'],
    ['___ she like apples?', 'Does', 'Do'], ['There ___ three apples.', 'are', 'is'], ['There ___ a cat on the bed.', 'is', 'are'], ['The book is ___ the table.', 'on', 'at', 'of'],
    ['I have two ___.', 'feet', 'foots', 'feets'], ['Three ___ are in the box.', 'mice', 'mouses', 'mouse'], ['Look at those ___!', 'children', 'childs', 'child'],
    ['Yesterday I ___ to the beach.', 'went', 'go', 'goed'], ['Last night we ___ a movie.', 'watched', 'watch', 'watching'], ['My sister is ___ than me.', 'taller', 'tall', 'more tall'],
    ['It is ___ elephant.', 'an', 'a'], ['It is ___ dog.', 'a', 'an'], ['He is ___ his bike now.', 'riding', 'ride', 'rides'], ['Where ___ you live?', 'do', 'does'],
  ];
  // Pregunta → resposta
  const enQA = [
    ['What\'s your name?', 'My name is {name}.', 'I am fine.', 'It is blue.'], ['How old are you?', 'I am eight.', 'I am happy.', 'Yes, I do.'], ['How are you?', 'I\'m fine, thanks.', 'I am eight.', 'It is Monday.'],
    ['Where do you live?', 'I live in Barcelona.', 'I like pizza.', 'At seven o\'clock.'], ['What\'s your favorite color?', 'My favorite color is green.', 'I have a dog.', 'It is sunny.'],
    ['Do you have a pet?', 'Yes, I have a cat.', 'I am nine.', 'It is cold.'], ['What\'s the weather like?', 'It\'s sunny.', 'It\'s a pencil.', 'I\'m fine.'],
    ['What time is it?', 'It\'s three o\'clock.', 'It\'s Tuesday.', 'It\'s my book.'], ['Can you swim?', 'Yes, I can.', 'Yes, I am.', 'Yes, it is.'],
    ['What day is it today?', 'It\'s Friday.', 'It\'s ten o\'clock.', 'It\'s red.'], ['What do you like to eat?', 'I like pasta.', 'I like soccer.', 'I live here.'], ['Who is she?', 'She is my sister.', 'She is happy.', 'It is a car.'],
  ];
  // Frases amb il·lustració
  const enSent = [
    ['The dog is under the table.', '🐶⬇️🪑'], ['The girl is reading a book.', '👧📖'], ['The boy is eating an apple.', '👦🍎'], ['It is raining today.', '🌧️'],
    ['The cat is sleeping on the bed.', '🐱🛏️'], ['We are playing soccer.', '⚽👫'], ['My dad is cooking dinner.', '👨‍🍳🍝'], ['The bird is in the tree.', '🐦🌳'],
    ['She is riding a bike.', '🚴‍♀️'], ['It is snowing in the mountains.', '🏔️❄️'], ['The baby is crying.', '👶😢'], ['He is brushing his teeth.', '🪥😁'],
    ['The fish is swimming.', '🐟🌊'], ['They are singing a song.', '🎤🎶'], ['The sun is shining.', '☀️'], ['The car is red.', '🚗'],
  ];
  const enMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const enDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  /* Ciència 3r–4t. Animals: [ca, en, emoji, grup] (grup: mam, bird, fish, rept, amph, inv) */
  const fauna = [
    ['gos', 'dog', '🐕', 'mam'], ['vaca', 'cow', '🐄', 'mam'], ['dofí', 'dolphin', '🐬', 'mam'], ['ratpenat', 'bat', '🦇', 'mam'], ['balena', 'whale', '🐋', 'mam'], ['conill', 'rabbit', '🐇', 'mam'],
    ['àguila', 'eagle', '🦅', 'bird'], ['pingüí', 'penguin', '🐧', 'bird'], ['gallina', 'hen', '🐔', 'bird'], ['mussol', 'owl', '🦉', 'bird'], ['flamenc', 'flamingo', '🦩', 'bird'],
    ['tauró', 'shark', '🦈', 'fish'], ['peix pallasso', 'clownfish', '🐠', 'fish'], ['peix globus', 'pufferfish', '🐡', 'fish'], ['salmó', 'salmon', '🐟', 'fish'],
    ['serp', 'snake', '🐍', 'rept'], ['tortuga', 'turtle', '🐢', 'rept'], ['cocodril', 'crocodile', '🐊', 'rept'], ['sargantana', 'lizard', '🦎', 'rept'],
    ['granota', 'frog', '🐸', 'amph'],
    ['papallona', 'butterfly', '🦋', 'inv'], ['abella', 'bee', '🐝', 'inv'], ['cargol', 'snail', '🐌', 'inv'], ['aranya', 'spider', '🕷️', 'inv'], ['pop', 'octopus', '🐙', 'inv'], ['formiga', 'ant', '🐜', 'inv'], ['cuc', 'worm', '🪱', 'inv'], ['cranc', 'crab', '🦀', 'inv'], ['marieta', 'ladybug', '🐞', 'inv'],
  ];
  const faunaGroups = { mam: ['🍼', 'Mamífer', 'Mammal'], bird: ['🪶', 'Ocell', 'Bird'], fish: ['🫧', 'Peix', 'Fish'], rept: ['🦎', 'Rèptil', 'Reptile'], amph: ['🐸', 'Amfibi', 'Amphibian'], inv: ['🐛', 'Invertebrat', 'Invertebrate'] };
  // Cadenes alimentàries (productor → herbívor → carnívor)
  const chains = [
    [['🌿', 'herba', 'grass'], ['🐇', 'conill', 'rabbit'], ['🦊', 'guineu', 'fox']], [['🌾', 'blat', 'wheat'], ['🐭', 'ratolí', 'mouse'], ['🦉', 'mussol', 'owl']],
    [['🍃', 'fulles', 'leaves'], ['🐛', 'eruga', 'caterpillar'], ['🐦', 'ocell', 'bird']], [['🌱', 'algues', 'algae'], ['🐟', 'peix petit', 'small fish'], ['🦈', 'tauró', 'shark']],
    [['🌳', 'arbre', 'tree'], ['🦒', 'girafa', 'giraffe'], ['🦁', 'lleó', 'lion']], [['🌻', 'llavors', 'seeds'], ['🐿️', 'esquirol', 'squirrel'], ['🦅', 'àguila', 'eagle']],
  ];
  // Hàbitats: [ca, en, emoji] i animals de cada un
  const habitats = {
    sea: ['El mar', 'The ocean', '🌊', ['🐙', '🦈', '🐬', '🐠', '🦀']], forest: ['El bosc', 'The forest', '🌲', ['🦌', '🐿️', '🦉', '🐗', '🦊']],
    desert: ['El desert', 'The desert', '🏜️', ['🐪', '🦂', '🐫']], polar: ['El pol', 'The polar regions', '🧊', ['🐧', '🐻‍❄️', '🦭']],
    savanna: ['La sabana', 'The savanna', '🌾', ['🦁', '🦒', '🦓', '🐘']],
  };
  // Energia: [ca, en, emoji, renovable?]
  const energy = [['El sol', 'The sun', '☀️', 1], ['El vent', 'The wind', '🌬️', 1], ['L\'aigua dels rius', 'River water', '🏞️', 1], ['Les onades', 'Waves', '🌊', 1],
    ['El petroli', 'Oil', '🛢️', 0], ['El carbó', 'Coal', '⚫', 0], ['El gas', 'Natural gas', '🔥', 0], ['La gasolina', 'Gasoline', '⛽', 0]];
  // Màquines simples: [ca, en, emoji, exemple ca, exemple en]
  const machines = [['La palanca', 'The lever', '⚖️', 'el balancí del parc', 'a seesaw'], ['La politja', 'The pulley', '🪝', 'pujar una galleda del pou', 'lifting a bucket from a well'],
    ['La roda', 'The wheel', '🛞', 'una carretilla', 'a wheelbarrow'], ['El pla inclinat', 'The ramp', '📐', 'una rampa per a cadires de rodes', 'a wheelchair ramp'],
    ['La falca', 'The wedge', '🪓', 'una destral que talla fusta', 'an ax that splits wood'], ['El cargol', 'The screw', '🔩', 'la tapa d\'un pot', 'the lid of a jar']];
  // Aparells del cos: [ca, en, emoji, aparell]
  const organs3 = [['L\'estómac', 'The stomach', '🍽️', 'dig'], ['Els intestins', 'The intestines', '🌀', 'dig'], ['La boca', 'The mouth', '👄', 'dig'],
    ['Els pulmons', 'The lungs', '🫁', 'resp'], ['El nas', 'The nose', '👃', 'resp'], ['El cor', 'The heart', '🫀', 'circ'], ['La sang', 'The blood', '🩸', 'circ'],
    ['Els ossos', 'The bones', '🦴', 'loc'], ['Els músculs', 'The muscles', '💪', 'loc'], ['El cervell', 'The brain', '🧠', 'nerv'], ['Els nervis', 'The nerves', '⚡', 'nerv']];
  const systems = { dig: ['🍎', 'Digestiu', 'Digestive'], resp: ['💨', 'Respiratori', 'Respiratory'], circ: ['❤️', 'Circulatori', 'Circulatory'], loc: ['🏃', 'Locomotor', 'Musculoskeletal'], nerv: ['🧠', 'Nerviós', 'Nervous'] };

  /* Gent i llocs 3r–4t. Preguntes: [pregunta ca, en, bona ca, en, dolentes ca/en..., emoji] */
  const catQuiz = [
    ['Quina és la capital de Catalunya?', 'What is the capital of Catalonia?', ['Barcelona', 'Barcelona'], [['Girona', 'Girona'], ['Lleida', 'Lleida'], ['Tarragona', 'Tarragona']], '🏙️'],
    ['Quin és el riu més llarg de Catalunya?', 'What is the longest river in Catalonia?', ['L\'Ebre', 'The Ebro'], [['El Ter', 'The Ter'], ['El Llobregat', 'The Llobregat'], ['El Segre', 'The Segre']], '🏞️'],
    ['Quines muntanyes hi ha al nord de Catalunya?', 'Which mountains are in the north of Catalonia?', ['Els Pirineus', 'The Pyrenees'], [['Els Alps', 'The Alps'], ['Els Andes', 'The Andes'], ['L\'Himàlaia', 'The Himalayas']], '🏔️'],
    ['Quin mar banya Catalunya?', 'Which sea is next to Catalonia?', ['El Mediterrani', 'The Mediterranean'], [['El Cantàbric', 'The Cantabrian Sea'], ['El mar Roig', 'The Red Sea'], ['El mar del Nord', 'The North Sea']], '🌊'],
    ['Quantes províncies té Catalunya?', 'How many provinces does Catalonia have?', ['Quatre', 'Four'], [['Dues', 'Two'], ['Deu', 'Ten'], ['Set', 'Seven']], '🗺️'],
    ['Quan és la Diada de Catalunya?', 'When is the National Day of Catalonia?', ['L\'11 de setembre', 'September 11'], [['El 23 d\'abril', 'April 23'], ['El 24 de juny', 'June 24'], ['El 25 de desembre', 'December 25']], '🎗️'],
    ['Què es regala per Sant Jordi?', 'What do people give on Saint George\'s Day?', ['Un llibre i una rosa', 'A book and a rose'], [['Un tió', 'A Christmas log'], ['Una mona', 'An Easter cake'], ['Castanyes', 'Chestnuts']], '🌹'],
    ['Quina muntanya té forma de serra i un monestir?', 'Which mountain looks like a saw and has a monastery?', ['Montserrat', 'Montserrat'], [['El Tibidabo', 'Tibidabo'], ['El Canigó', 'Canigó'], ['La Pica d\'Estats', 'Pica d\'Estats']], '⛰️'],
    ['Com es diu la bandera de Catalunya?', 'What is the flag of Catalonia called?', ['La senyera', 'The senyera'], [['L\'estelada del mar', 'The sea star'], ['La barretina', 'The barretina'], ['La sardana', 'The sardana']], '🚩'],
    ['Qui governa un municipi?', 'Who runs a town?', ['L\'alcalde o l\'alcaldessa', 'The mayor'], [['El metge', 'The doctor'], ['La mestra', 'The teacher'], ['El bomber', 'The firefighter']], '🏛️'],
    ['On es reuneix l\'alcaldessa amb els regidors?', 'Where does the mayor meet the council?', ['A l\'ajuntament', 'At the town hall'], [['A l\'hospital', 'At the hospital'], ['Al mercat', 'At the market'], ['A l\'estació', 'At the station']], '🏛️'],
    ['Quin és el ball tradicional català en rotllana?', 'What is the traditional Catalan circle dance?', ['La sardana', 'The sardana'], [['El vals', 'The waltz'], ['El tango', 'The tango'], ['La jota', 'The jota']], '💃'],
  ];
  // Èpoques de la història: [ca, en, emoji, exemples [emoji, ca, en]]
  const eras = [
    ['Prehistòria', 'Prehistory', '🦴', [['🖐️', 'pintures a les coves', 'cave paintings'], ['🪨', 'eines de pedra', 'stone tools'], ['🔥', 'descobrir el foc', 'discovering fire']]],
    ['Edat Antiga', 'Ancient times', '🏛️', [['🏟️', 'els romans i els amfiteatres', 'Romans and amphitheaters'], ['🔺', 'les piràmides d\'Egipte', 'the pyramids of Egypt'], ['📜', 'els primers escrits', 'the first writing']]],
    ['Edat Mitjana', 'Middle Ages', '🏰', [['🏰', 'castells i cavallers', 'castles and knights'], ['🐉', 'la llegenda de Sant Jordi', 'the legend of Saint George'], ['⛪', 'monestirs romànics', 'Romanesque monasteries']]],
    ['Edat Moderna', 'Modern era', '⛵', [['⛵', 'grans viatges en vaixell', 'great voyages by ship'], ['🖨️', 'la impremta', 'the printing press'], ['🔭', 'els primers telescopis', 'the first telescopes']]],
    ['Edat Contemporània', 'Contemporary era', '💻', [['🚂', 'el tren de vapor', 'the steam train'], ['💡', 'la llum elèctrica', 'electric light'], ['💻', 'els ordinadors', 'computers']]],
  ];
  // Punts cardinals: [ca, en, angle de la fletxa]
  const cardinal = [['Nord', 'North', 0], ['Est', 'East', 90], ['Sud', 'South', 180], ['Oest', 'West', 270]];
  // Relleu: [ca, en, emoji, descripció ca, en]
  const relief = [['La muntanya', 'Mountain', '⛰️', 'un terreny molt alt', 'very high land'], ['La vall', 'Valley', '🏞️', 'el terreny baix entre muntanyes', 'low land between mountains'],
    ['La plana', 'Plain', '🌾', 'un terreny gran i pla', 'a large flat land'], ['L\'illa', 'Island', '🏝️', 'terra envoltada d\'aigua', 'land surrounded by water'],
    ['El cap', 'Cape', '🗻', 'un tros de terra que entra al mar', 'land that sticks out into the sea'], ['La platja', 'Beach', '🏖️', 'la sorra al costat del mar', 'sand next to the sea'],
    ['El llac', 'Lake', '💧', 'aigua envoltada de terra', 'water surrounded by land'], ['El volcà', 'Volcano', '🌋', 'una muntanya que pot treure lava', 'a mountain that can spit lava']];
  // Sectors econòmics: [ca, en, emoji, sector 1/2/3]
  const sectors = [['pagesa', 'farmer', '🧑‍🌾', 1], ['pescador', 'fisher', '🎣', 1], ['ramadera', 'rancher', '🐑', 1], ['miner', 'miner', '⛏️', 1],
    ['obrera de fàbrica', 'factory worker', '🏭', 2], ['paleta', 'builder', '🧱', 2], ['fuster', 'carpenter', '🪚', 2], ['mecànica', 'mechanic', '🔧', 2],
    ['metgessa', 'doctor', '🧑‍⚕️', 3], ['mestre', 'teacher', '🧑‍🏫', 3], ['botiguera', 'shopkeeper', '🛒', 3], ['cuiner', 'cook', '🧑‍🍳', 3]];

  OM.content.mid = { spell, accents, stress, gram, tenses, syn, ant, families, alpha, alphaSame, punct, proper, common, agree, texts, enGram, enQA, enSent, enMonths, enDays,
    fauna, faunaGroups, chains, habitats, energy, machines, organs3, systems, catQuiz, eras, cardinal, relief, sectors };
})();
