/* Continguts del cicle superior (v2.8, 5è–6è) i del món de l'art i la música. Dades pures; els exercicis són a
 * js/engine/gen-high.js i js/engine/gen-art.js. Preguntes de tipus test: [pregunta ca, en, [bona ca, en], [[dolenta ca, en]...], emoji]. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  /* ---------- Llengua ---------- */
  // Homòfons i parelles que es confonen: [frase amb ___, bona, dolenta]
  const homo = [
    ['L\'Anna ___ menjat massa.', 'ha', 'a'], ['Anem ___ la platja.', 'a', 'ha'], ['Jo ___ llegit tot el llibre.', 'he', 'et'], ['Demà ___ trucaré.', 'et', 'he'],
    ['No vinc ___ estic malalt.', 'perquè', 'per què'], ['___ no vens?', 'Per què', 'Perquè'], ['Aquest ___ fa molta calor.', 'mes', 'més'], ['Porta\'m ___ pa, si us plau.', 'més', 'mes'],
    ['La Maria ___ un gos.', 'té', 'te'], ['M\'agrada el ___ amb llimona.', 'te', 'té'], ['A la cuina ___ ha una gerra.', 'hi', 'i'], ['Pa ___ formatge.', 'i', 'hi'],
    ['On ___ les claus?', 'són', 'son'], ['Tinc ___ després de dinar.', 'son', 'són'], ['Hi ha ___ ocells a l\'arbre.', 'molts', 'mols'],
  ];
  // Dièresi: [bona, dolenta]
  const dieresi = [['pingüí', 'pinguí'], ['aigües', 'aigues'], ['veïna', 'veina'], ['raïm', 'raim'], ['països', 'paisos'], ['llengües', 'llengues'], ['qüestió', 'questió'], ['diürn', 'diurn'],
    ['egoïsta', 'egoista'], ['heroïna', 'heroina'], ['ambigüitat', 'ambiguitat'], ['oïda', 'oida']];
  // Recursos literaris: [frase, tipus] (comp, pers, hip, met)
  const figures = [
    ['Els teus ulls brillen com estrelles.', 'comp'], ['És fort com un roure.', 'comp'], ['La neu era blanca com el sucre.', 'comp'], ['Corria com el vent.', 'comp'],
    ['La lluna ens somreia des del cel.', 'pers'], ['El vent xiuxiuejava secrets.', 'pers'], ['Les flors ballaven al jardí.', 'pers'], ['El despertador cridava cada matí.', 'pers'],
    ['T\'ho he dit un milió de vegades!', 'hip'], ['Tinc tanta gana que em menjaria un elefant.', 'hip'], ['Aquesta motxilla pesa una tona.', 'hip'], ['Fa segles que t\'espero.', 'hip'],
    ['Els seus cabells són or.', 'met'], ['La vida és un camí.', 'met'], ['El mar és un mirall blau.', 'met'], ['Aquest nen és un sol.', 'met'],
  ];
  const figNames = { comp: ['🟰', 'Comparació', 'Simile'], pers: ['🗣️', 'Personificació', 'Personification'], hip: ['🎈', 'Hipèrbole', 'Exaggeration'], met: ['🪞', 'Metàfora', 'Metaphor'] };
  // Tipus de text: [fragment, tipus]
  const textTypes = [
    ['Era una vegada un drac que vivia en una cova i tenia por de la foscor.', 'narr'], ['Fa molts anys, en un poble petit, un nen va trobar una clau d\'or.', 'narr'],
    ['La meva gata és petita i grisa, té els ulls verds i el pèl molt suau.', 'desc'], ['La plaça és gran i quadrada, amb una font al mig i bancs de fusta.', 'desc'],
    ['Primer, bat els ous. Després, afegeix-hi la farina. Finalment, posa-ho al forn.', 'instr'], ['Per muntar l\'estanteria: 1. Obre la capsa. 2. Col·loca les peces. 3. Cargola-les.', 'instr'],
    ['Les balenes són mamífers. Respiren aire i alimenten les cries amb llet.', 'expo'], ['Els volcans es formen quan el magma de l\'interior de la Terra puja a la superfície.', 'expo'],
    ['Crec que hauríem de tenir més parcs, perquè els infants necessiten espais per jugar.', 'arg'], ['Hem de reciclar, ja que així cuidem el planeta i estalviem recursos.', 'arg'],
  ];
  const textNames = { narr: ['📖', 'Narratiu', 'Narrative'], desc: ['🖼️', 'Descriptiu', 'Descriptive'], instr: ['📋', 'Instructiu', 'Instructions'], expo: ['🔬', 'Expositiu', 'Informative'], arg: ['💬', 'Argumentatiu', 'Persuasive'] };
  // Subjecte: [frase, subjecte, altres trossos]
  const syntax = [
    ['El gat negre dorm al sofà.', 'El gat negre', ['dorm', 'al sofà']], ['Els meus cosins viuen a Girona.', 'Els meus cosins', ['viuen', 'a Girona']],
    ['La mestra explica un conte.', 'La mestra', ['explica', 'un conte']], ['Al matí, en Pau esmorza torrades.', 'en Pau', ['Al matí', 'esmorza torrades']],
    ['Les orenetes tornen a la primavera.', 'Les orenetes', ['tornen', 'a la primavera']], ['Aquest estiu, la meva germana aprendrà a nedar.', 'la meva germana', ['Aquest estiu', 'aprendrà a nedar']],
    ['El tren de Lleida arriba tard.', 'El tren de Lleida', ['arriba', 'tard']], ['Ahir a la tarda, els veïns van fer una festa.', 'els veïns', ['Ahir a la tarda', 'van fer una festa']],
  ];
  // Frases fetes: [frase, significat bo, dolents...]
  const idioms = [
    ['Ploure a bots i barrals', 'Ploure molt', 'Fer molt de sol', 'Caure barrals'], ['Fer-se l\'orni', 'Fer veure que no t\'assabentes', 'Ser molt alt', 'Estar cansat'],
    ['Estar com un llum', 'Estar una mica boig', 'Estar molt il·luminat', 'Tenir son'], ['Tenir la mosca al nas', 'Estar enfadat', 'Tenir un insecte', 'Estar content'],
    ['Ficar-se de peus a la galleda', 'Equivocar-se', 'Rentar-se els peus', 'Anar a pescar'], ['Fer mans i mànigues', 'Fer tot el possible', 'Cosir roba', 'Rentar-se les mans'],
    ['Anar de bòlit', 'Anar molt atrafegat', 'Jugar a bitlles', 'Anar a poc a poc'], ['Ser un tros de pa', 'Ser molt bona persona', 'Tenir gana', 'Ser petit'],
    ['Posar-se les mans al cap', 'Escandalitzar-se', 'Pentinar-se', 'Tenir mal de cap'], ['Tocar el dos', 'Marxar', 'Tocar el piano', 'Comptar fins a dos'],
  ];
  const textsHigh = [
    { t: 'Les tortugues marines poden viure més de cinquanta anys. Neden milers de quilòmetres pels oceans, però les femelles tornen a la mateixa platja on van néixer per pondre els ous a la sorra. Quan les cries surten de l\'ou, corren cap al mar guiades per la llum de la lluna. Les bosses de plàstic són un gran perill per a elles, perquè les confonen amb meduses.',
      q: [['On ponen els ous les tortugues?', 'A la platja on van néixer', 'Al fons del mar', 'En una cova'], ['Què guia les cries cap al mar?', 'La llum de la lluna', 'El soroll de les onades', 'Les seves mares'], ['Per què el plàstic és perillós?', 'El confonen amb meduses', 'Pesa massa', 'Fa soroll']] },
    { t: 'El 1888 Barcelona va organitzar una Exposició Universal. Per a l\'ocasió es va construir l\'Arc de Triomf, que servia de porta d\'entrada. Anys més tard, el 1929, la ciutat en va fer una altra a Montjuïc, on encara avui es pot veure la Font Màgica, que balla amb llums i música.',
      q: [['Quan va ser la primera Exposició Universal de Barcelona?', 'El 1888', 'El 1929', 'El 1992'], ['Per a què servia l\'Arc de Triomf?', 'De porta d\'entrada', 'De font', 'De museu'], ['On és la Font Màgica?', 'A Montjuïc', 'Al Tibidabo', 'A la Barceloneta']] },
    { t: 'Per fer un hort al balcó no cal gaire espai. Necessites testos amb forats perquè l\'aigua no s\'hi quedi, terra amb adob i llavors. Les enciams i les maduixes creixen bé en testos petits. Rega-les a primera hora del matí o al vespre, quan el sol no crema, i tindràs verdura fresca en poques setmanes.',
      q: [['Per què els testos han de tenir forats?', 'Perquè l\'aigua no s\'hi quedi', 'Perquè hi entri el sol', 'Perquè pesin menys'], ['Quan és millor regar?', 'Al matí o al vespre', 'Al migdia', 'A mitjanit'], ['Quin tipus de text és?', 'Instructiu', 'Poètic', 'Una carta']] },
  ];

  /* ---------- Anglès ---------- */
  const enPast = [['go', 'went'], ['eat', 'ate'], ['see', 'saw'], ['have', 'had'], ['make', 'made'], ['take', 'took'], ['come', 'came'], ['run', 'ran'], ['swim', 'swam'], ['write', 'wrote'], ['buy', 'bought'], ['drink', 'drank'], ['sing', 'sang'], ['sleep', 'slept']];
  const enComp = [
    ['An elephant is ___ than a mouse.', 'bigger', 'biggest', 'more big'], ['A cheetah is the ___ animal on land.', 'fastest', 'faster', 'most fast'], ['My bag is ___ than yours.', 'heavier', 'heaviest', 'more heavy'],
    ['This is the ___ day of the year.', 'hottest', 'hotter', 'most hot'], ['Math is ___ than art for me.', 'more difficult', 'difficulter', 'most difficult'], ['She is the ___ girl in the class.', 'tallest', 'taller', 'most tall'],
    ['Today is ___ than yesterday.', 'colder', 'coldest', 'more cold'], ['It is the ___ movie I have ever seen.', 'best', 'better', 'goodest'], ['My cold is ___ today.', 'worse', 'worst', 'badder'],
  ];
  const enFuture = [
    ['Look at those clouds! It ___ rain.', 'is going to', 'are going to', 'going to'], ['I ___ visit my grandma tomorrow.', 'am going to', 'is going to', 'are going to'],
    ['They ___ play soccer this afternoon.', 'are going to', 'is going to', 'am going to'], ['I think it ___ be sunny tomorrow.', 'will', 'wills', 'is will'],
    ['Maybe we ___ go to the beach.', 'will', 'are will', 'goes'], ['There ___ a party yesterday.', 'was', 'were', 'is'], ['There ___ many people at the party.', 'were', 'was', 'is'],
    ['___ you help me, please?', 'Can', 'Do can', 'Cans'], ['You ___ wear a helmet on your bike.', 'should', 'shoulds', 'should to'],
  ];
  const enTexts = [
    { t: 'Last summer, Mia went to a camp in the mountains. She slept in a tent with three friends. Every morning they went hiking, and at night they sang songs around the campfire. On the last day, Mia saw a deer near the lake. It was the best week of her summer!',
      q: [['Where did Mia go?', 'To a camp in the mountains', 'To the beach', 'To a big city'], ['What did they do at night?', 'They sang songs', 'They watched TV', 'They went swimming'], ['What did Mia see on the last day?', 'A deer', 'A bear', 'A snake']] },
    { t: 'Sam is going to have a birthday party on Saturday. He is going to invite ten friends. His mom is going to make a chocolate cake, and his dad is going to bring balloons. They are going to play games in the garden if it doesn\'t rain.',
      q: [['When is the party?', 'On Saturday', 'On Monday', 'Tomorrow'], ['Who is going to make the cake?', 'His mom', 'His dad', 'Sam'], ['Where are they going to play?', 'In the garden', 'At school', 'In the park']] },
    { t: 'Bees are very important insects. They fly from flower to flower to collect nectar, and they make honey with it. When they visit flowers, they also carry pollen, which helps plants make fruit. Without bees, we would have fewer apples, strawberries and almonds.',
      q: [['What do bees make with nectar?', 'Honey', 'Wax candles', 'Bread'], ['What do bees carry between flowers?', 'Pollen', 'Water', 'Leaves'], ['What would happen without bees?', 'We would have less fruit', 'We would have more fruit', 'Nothing']] },
  ];

  /* ---------- Ciència 5è–6è (test) ---------- */
  const planets = [['Mercuri', 'Mercury', '🪨'], ['Venus', 'Venus', '🟡'], ['la Terra', 'Earth', '🌍'], ['Mart', 'Mars', '🔴'], ['Júpiter', 'Jupiter', '🟠'], ['Saturn', 'Saturn', '🪐'], ['Urà', 'Uranus', '🔵'], ['Neptú', 'Neptune', '🌀']];
  const conduct = [['Una cullera de metall', 'A metal spoon', '🥄', 1], ['Un clau', 'A nail', '🔩', 1], ['Un cable de coure', 'A copper wire', '🧵', 1], ['Una moneda', 'A coin', '🪙', 1], ['Paper d\'alumini', 'Aluminum foil', '🧻', 1],
    ['Un llapis de fusta', 'A wooden pencil', '✏️', 0], ['Una goma', 'An eraser', '🧽', 0], ['Un got de vidre', 'A glass', '🥛', 0], ['Una pilota de plàstic', 'A plastic ball', '⚽', 0], ['Un tap de suro', 'A cork', '🍾', 0]];
  const levels = [['Cèl·lula', 'Cell', '🦠'], ['Teixit', 'Tissue', '🧶'], ['Òrgan', 'Organ', '🫀'], ['Aparell', 'System', '🫁'], ['Organisme', 'Organism', '🧍']];
  const foodGroups = { prot: ['💪', 'Proteïnes', 'Proteins'], carb: ['⚡', 'Hidrats de carboni', 'Carbohydrates'], vit: ['🛡️', 'Vitamines', 'Vitamins'] };
  const foods = [['Ous', 'Eggs', '🥚', 'prot'], ['Peix', 'Fish', '🐟', 'prot'], ['Llegums', 'Beans', '🫘', 'prot'], ['Carn', 'Meat', '🍗', 'prot'],
    ['Pa', 'Bread', '🍞', 'carb'], ['Arròs', 'Rice', '🍚', 'carb'], ['Pasta', 'Pasta', '🍝', 'carb'], ['Patates', 'Potatoes', '🥔', 'carb'],
    ['Taronja', 'Orange', '🍊', 'vit'], ['Pastanaga', 'Carrot', '🥕', 'vit'], ['Bròquil', 'Broccoli', '🥦', 'vit'], ['Maduixes', 'Strawberries', '🍓', 'vit']];
  const sciQuiz = [
    ['Quin és el planeta més gran del sistema solar?', 'Which is the biggest planet in the solar system?', ['Júpiter', 'Jupiter'], [['La Terra', 'Earth'], ['Mart', 'Mars'], ['Mercuri', 'Mercury']], '🪐', 'space'],
    ['Quin planeta és el més proper al Sol?', 'Which planet is closest to the Sun?', ['Mercuri', 'Mercury'], [['Neptú', 'Neptune'], ['Venus', 'Venus'], ['Saturn', 'Saturn']], '☀️', 'space'],
    ['Quant triga la Terra a fer una volta al Sol?', 'How long does Earth take to go around the Sun?', ['Un any', 'One year'], [['Un dia', 'One day'], ['Un mes', 'One month'], ['Una setmana', 'One week']], '🌍', 'space'],
    ['Per què tenim el dia i la nit?', 'Why do we have day and night?', ['Perquè la Terra gira sobre si mateixa', 'Because Earth spins'], [['Perquè el Sol s\'apaga', 'Because the Sun turns off'], ['Perquè la Lluna tapa el Sol', 'Because the Moon covers the Sun'], ['Perquè els núvols tapen el Sol', 'Because clouds cover the Sun']], '🌗', 'space'],
    ['Quina força fa caure les coses a terra?', 'Which force makes things fall to the ground?', ['La gravetat', 'Gravity'], [['El magnetisme', 'Magnetism'], ['El fregament', 'Friction'], ['L\'electricitat', 'Electricity']], '🍎', 'force'],
    ['Quina força frena una bicicleta quan frenes?', 'Which force slows a bike when you brake?', ['El fregament', 'Friction'], [['La gravetat', 'Gravity'], ['El magnetisme', 'Magnetism'], ['La llum', 'Light']], '🚲', 'force'],
    ['Com separaries sorra i aigua?', 'How would you separate sand and water?', ['Filtrant-les', 'By filtering'], [['Amb un imant', 'With a magnet'], ['Bufant', 'By blowing'], ['Congelant-les', 'By freezing']], '⏳', 'mix'],
    ['Com separaries llimadures de ferro i sorra?', 'How would you separate iron filings and sand?', ['Amb un imant', 'With a magnet'], [['Filtrant-les', 'By filtering'], ['Amb aigua', 'With water'], ['Escalfant-les', 'By heating']], '🧲', 'mix'],
    ['Com obtindries la sal de l\'aigua del mar?', 'How would you get salt from seawater?', ['Evaporant l\'aigua', 'By evaporating the water'], [['Amb un imant', 'With a magnet'], ['Filtrant-la', 'By filtering'], ['Remenant-la', 'By stirring']], '🧂', 'mix'],
    ['Què necessiten les plantes per fer la fotosíntesi?', 'What do plants need for photosynthesis?', ['Llum, aigua i diòxid de carboni', 'Light, water and carbon dioxide'], [['Només terra', 'Only soil'], ['Sucre i sal', 'Sugar and salt'], ['Foscor i fred', 'Darkness and cold']], '🌿', 'life'],
    ['Quina part de la cèl·lula guarda la informació genètica?', 'Which part of the cell holds the genetic information?', ['El nucli', 'The nucleus'], [['La membrana', 'The membrane'], ['El citoplasma', 'The cytoplasm'], ['La paret', 'The wall']], '🦠', 'life'],
    ['Quin gas expulsem quan respirem?', 'Which gas do we breathe out?', ['Diòxid de carboni', 'Carbon dioxide'], [['Oxigen', 'Oxygen'], ['Heli', 'Helium'], ['Vapor de ferro', 'Iron vapor']], '🫁', 'life'],
  ];
  /* ---------- Gent i llocs 5è–6è (test) ---------- */
  const socQuiz = [
    ['Quina és la capital de França?', 'What is the capital of France?', ['París', 'Paris'], [['Roma', 'Rome'], ['Berlín', 'Berlin'], ['Lisboa', 'Lisbon']], '🇫🇷', 'eu'],
    ['Quina és la capital d\'Itàlia?', 'What is the capital of Italy?', ['Roma', 'Rome'], [['Milà', 'Milan'], ['Atenes', 'Athens'], ['Viena', 'Vienna']], '🇮🇹', 'eu'],
    ['Quina és la capital d\'Alemanya?', 'What is the capital of Germany?', ['Berlín', 'Berlin'], [['Munic', 'Munich'], ['Brussel·les', 'Brussels'], ['Praga', 'Prague']], '🇩🇪', 'eu'],
    ['Quina és la capital de Portugal?', 'What is the capital of Portugal?', ['Lisboa', 'Lisbon'], [['Porto', 'Porto'], ['Madrid', 'Madrid'], ['Dublín', 'Dublin']], '🇵🇹', 'eu'],
    ['Quina és la capital d\'Espanya?', 'What is the capital of Spain?', ['Madrid', 'Madrid'], [['Barcelona', 'Barcelona'], ['Sevilla', 'Seville'], ['València', 'Valencia']], '🇪🇸', 'eu'],
    ['Quina és la capital del Regne Unit?', 'What is the capital of the United Kingdom?', ['Londres', 'London'], [['Edimburg', 'Edinburgh'], ['Dublín', 'Dublin'], ['Amsterdam', 'Amsterdam']], '🇬🇧', 'eu'],
    ['Quina és la capital de Grècia?', 'What is the capital of Greece?', ['Atenes', 'Athens'], [['Roma', 'Rome'], ['Istanbul', 'Istanbul'], ['Sofia', 'Sofia']], '🇬🇷', 'eu'],
    ['Quin és el riu més llarg de la península Ibèrica?', 'What is the longest river in the Iberian Peninsula?', ['El Tajo', 'The Tagus'], [['L\'Ebre', 'The Ebro'], ['El Ter', 'The Ter'], ['El Segre', 'The Segre']], '🏞️', 'eu'],
    ['Quina és la muntanya més alta d\'Europa occidental?', 'What is the highest mountain in Western Europe?', ['El Mont Blanc', 'Mont Blanc'], [['L\'Everest', 'Everest'], ['El Montseny', 'Montseny'], ['El Teide', 'Teide']], '🏔️', 'eu'],
    ['On es fan les lleis de Catalunya?', 'Where are the laws of Catalonia made?', ['Al Parlament de Catalunya', 'In the Parliament of Catalonia'], [['A l\'ajuntament', 'At the town hall'], ['A l\'escola', 'At school'], ['Al mercat', 'At the market']], '🏛️', 'inst'],
    ['Com es diu el govern de Catalunya?', 'What is the government of Catalonia called?', ['La Generalitat', 'The Generalitat'], [['El Senat', 'The Senate'], ['La Diputació', 'The Provincial Council'], ['El Consell Comarcal', 'The County Council']], '🏛️', 'inst'],
    ['Cada quants anys votem, normalment, a les eleccions?', 'How often do we usually vote in elections?', ['Cada quatre anys', 'Every four years'], [['Cada any', 'Every year'], ['Cada deu anys', 'Every ten years'], ['Mai', 'Never']], '🗳️', 'inst'],
    ['Quina organització uneix molts països d\'Europa?', 'Which organization unites many European countries?', ['La Unió Europea', 'The European Union'], [['La FIFA', 'FIFA'], ['L\'ONU de l\'esport', 'The sports UN'], ['El Consell Escolar', 'The school council']], '🇪🇺', 'inst'],
    ['Qui eren els primers pobladors de Catalunya que coneixien l\'escriptura?', 'Who were the first people in Catalonia to know how to write?', ['Els ibers', 'The Iberians'], [['Els astronautes', 'Astronauts'], ['Els vikings', 'The Vikings'], ['Els maies', 'The Maya']], '🏺', 'hist'],
    ['Quin poble va fundar Barcino, l\'antiga Barcelona?', 'Who founded Barcino, ancient Barcelona?', ['Els romans', 'The Romans'], [['Els grecs', 'The Greeks'], ['Els egipcis', 'The Egyptians'], ['Els ibers', 'The Iberians']], '🏛️', 'hist'],
    ['Quin comte de Barcelona té la llegenda de les quatre barres?', 'Which count of Barcelona is in the legend of the four bars?', ['Guifré el Pilós', 'Wilfred the Hairy'], [['Jaume I', 'James I'], ['Pere el Gran', 'Peter the Great'], ['Sant Jordi', 'Saint George']], '🛡️', 'hist'],
    ['Quin rei va conquerir Mallorca i València?', 'Which king conquered Majorca and Valencia?', ['Jaume I', 'James I'], [['Guifré el Pilós', 'Wilfred the Hairy'], ['Felip V', 'Philip V'], ['Carlemany', 'Charlemagne']], '⚔️', 'hist'],
    ['Què recorda la Diada de l\'11 de setembre?', 'What does September 11 remember in Catalonia?', ['La caiguda de Barcelona el 1714', 'The fall of Barcelona in 1714'], [['El naixement de Sant Jordi', 'Saint George\'s birth'], ['L\'arribada dels romans', 'The arrival of the Romans'], ['Els Jocs Olímpics', 'The Olympic Games']], '🎗️', 'hist'],
    ['Quin any es van fer els Jocs Olímpics de Barcelona?', 'When were the Barcelona Olympic Games?', ['El 1992', '1992'], [['El 1714', '1714'], ['El 1888', '1888'], ['El 2020', '2020']], '🏅', 'hist'],
    ['Quin clima té la costa de Catalunya?', 'What climate does the Catalan coast have?', ['Mediterrani', 'Mediterranean'], [['Polar', 'Polar'], ['Tropical', 'Tropical'], ['Desèrtic', 'Desert']], '🌤️', 'clim'],
    ['Com és el clima d\'alta muntanya?', 'What is the high mountain climate like?', ['Hiverns molt freds i amb neu', 'Very cold, snowy winters'], [['Calorós tot l\'any', 'Hot all year'], ['Sense pluja mai', 'It never rains'], ['Tropical i humit', 'Tropical and humid']], '🏔️', 'clim'],
  ];
  // Sostenibilitat: [ca, en, emoji, bo?]
  const eco = [['Anar a l\'escola a peu', 'Walking to school', '🚶', 1], ['Tancar l\'aixeta', 'Turning off the tap', '🚰', 1], ['Reciclar', 'Recycling', '♻️', 1], ['Apagar els llums', 'Turning off the lights', '💡', 1], ['Portar una bossa de roba', 'Bringing a cloth bag', '👜', 1],
    ['Llençar papers a terra', 'Littering', '🗑️', 0], ['Deixar la tele encesa', 'Leaving the TV on', '📺', 0], ['Fer servir plats de plàstic', 'Using plastic plates', '🍽️', 0], ['Dutxes molt llargues', 'Very long showers', '🚿', 0], ['Anar en cotxe a tot arreu', 'Driving everywhere', '🚗', 0]];

  /* ---------- Robots 5è–6è ---------- */
  const cipherWords = ['robot', 'codi', 'xip', 'bit', 'dades', 'pantalla', 'pila', 'teclat', 'xarxa', 'senyal'];

  /* ---------- Art i música ---------- */
  const colors = { red: ['vermell', 'red', '#ef4444'], yellow: ['groc', 'yellow', '#facc15'], blue: ['blau', 'blue', '#3b82f6'], orange: ['taronja', 'orange', '#f97316'], green: ['verd', 'green', '#22c55e'], purple: ['lila', 'purple', '#a855f7'],
    pink: ['rosa', 'pink', '#f472b6'], brown: ['marró', 'brown', '#92400e'], black: ['negre', 'black', '#111827'], white: ['blanc', 'white', '#ffffff'], gray: ['gris', 'gray', '#9ca3af'] };
  const mixes = [['red', 'yellow', 'orange'], ['yellow', 'blue', 'green'], ['red', 'blue', 'purple'], ['red', 'white', 'pink'], ['black', 'white', 'gray']];
  const warm = ['red', 'orange', 'yellow', 'pink'], cool = ['blue', 'green', 'purple', 'gray'];
  // Instruments: [ca, en, emoji, família]
  const instruments = [['El violí', 'The violin', '🎻', 'str'], ['La guitarra', 'The guitar', '🎸', 'str'], ['El banjo', 'The banjo', '🪕', 'str'], ['L\'arpa', 'The harp', '🪉', 'str'],
    ['La trompeta', 'The trumpet', '🎺', 'wind'], ['El saxo', 'The saxophone', '🎷', 'wind'], ['La flauta', 'The flute', '🪈', 'wind'], ['L\'acordió', 'The accordion', '🪗', 'wind'],
    ['El timbal', 'The drum', '🥁', 'perc'], ['El tambor africà', 'The djembe', '🪘', 'perc'], ['Les maraques', 'The maracas', '🪇', 'perc'], ['La campaneta', 'The bell', '🔔', 'perc']];
  const families = { str: ['🎻', 'Corda', 'Strings'], wind: ['🎺', 'Vent', 'Wind'], perc: ['🥁', 'Percussió', 'Percussion'] };
  const notes = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
  // Línies: [clau, ca, en]
  const lines = [['straight', 'Recta', 'Straight'], ['curve', 'Corba', 'Curved'], ['zigzag', 'En ziga-zaga', 'Zigzag'], ['spiral', 'En espiral', 'Spiral'], ['wave', 'Ondulada', 'Wavy']];
  const artQuiz = [
    ['Quin arquitecte va fer la Sagrada Família?', 'Which architect designed the Sagrada Família?', ['Antoni Gaudí', 'Antoni Gaudí'], [['Joan Miró', 'Joan Miró'], ['Pau Casals', 'Pau Casals'], ['Salvador Dalí', 'Salvador Dalí']], '⛪'],
    ['Quin pintor feia quadres amb estrelles, llunes i colors purs?', 'Which painter made pictures with stars, moons and bright colors?', ['Joan Miró', 'Joan Miró'], [['Antoni Gaudí', 'Antoni Gaudí'], ['Pau Casals', 'Pau Casals'], ['Isaac Albéniz', 'Isaac Albéniz']], '⭐'],
    ['Quin pintor surrealista va pintar rellotges tous?', 'Which surrealist painter painted melting clocks?', ['Salvador Dalí', 'Salvador Dalí'], [['Joan Miró', 'Joan Miró'], ['Antoni Gaudí', 'Antoni Gaudí'], ['Pau Casals', 'Pau Casals']], '🕰️'],
    ['Quin instrument tocava el músic Pau Casals?', 'Which instrument did Pau Casals play?', ['El violoncel', 'The cello'], [['La trompeta', 'The trumpet'], ['El timbal', 'The drum'], ['La flauta', 'The flute']], '🎻'],
    ['Quin pintor va crear el cubisme, amb figures fetes de formes geomètriques?', 'Which painter created cubism, with figures made of geometric shapes?', ['Pablo Picasso', 'Pablo Picasso'], [['Antoni Gaudí', 'Antoni Gaudí'], ['Pau Casals', 'Pau Casals'], ['Joan Miró', 'Joan Miró']], '🔷'],
    ['Com es diu el ball tradicional català que es balla en rotllana?', 'What is the Catalan circle dance called?', ['La sardana', 'The sardana'], [['El vals', 'The waltz'], ['El flamenc', 'Flamenco'], ['El tango', 'Tango']], '💃'],
    ['Quin instrument toca la melodia de la sardana i té un so agut?', 'Which instrument plays the sardana tune with a high sound?', ['El flabiol', 'The flabiol (a small flute)'], [['El contrabaix', 'The double bass'], ['El timbal', 'The drum'], ['El piano', 'The piano']], '🪈'],
    ['Com es diu el grup de músics que toca sardanes?', 'What is the group that plays sardanas called?', ['La cobla', 'The cobla'], [['L\'orquestra', 'The orchestra'], ['El cor', 'The choir'], ['La banda de rock', 'The rock band']], '🎶'],
    ['Quins colors són els primaris?', 'Which are the primary colors?', ['Vermell, groc i blau', 'Red, yellow and blue'], [['Verd, lila i taronja', 'Green, purple and orange'], ['Blanc i negre', 'Black and white'], ['Rosa i marró', 'Pink and brown']], '🎨'],
    ['Com es diu una pintura d\'una persona?', 'What do we call a painting of a person?', ['Un retrat', 'A portrait'], [['Un paisatge', 'A landscape'], ['Una natura morta', 'A still life'], ['Un mapa', 'A map']], '🖼️'],
    ['Com es diu una pintura de fruites i objectes?', 'What do we call a painting of fruit and objects?', ['Una natura morta', 'A still life'], [['Un retrat', 'A portrait'], ['Un paisatge', 'A landscape'], ['Una escultura', 'A sculpture']], '🍇'],
    ['Quantes notes musicals hi ha (do, re, mi...)?', 'How many musical notes are there (do, re, mi...)?', ['Set', 'Seven'], [['Cinc', 'Five'], ['Deu', 'Ten'], ['Tres', 'Three']], '🎼'],
  ];

  OM.content.high = { homo, dieresi, figures, figNames, textTypes, textNames, syntax, idioms, textsHigh, enPast, enComp, enFuture, enTexts,
    planets, conduct, levels, foodGroups, foods, sciQuiz, socQuiz, eco, cipherWords, colors, mixes, warm, cool, instruments, families, notes, lines, artQuiz };
})();
