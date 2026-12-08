/* Parades noves de 5è i 6è (v2.11): 5 per món i curs. Mateix format que plus-inf.js i plus-prim.js.
 * Textos parlats sense el verb «voler». Anglès americà. */
(function () {
  'use strict';
  const OM = window.OM;
  const P = OM.content.plus = OM.content.plus || {};

  /* ======================= 5è ======================= */
  P['e5-presprog'] = { k: 'quiz', en: true, items: [
    ['', 'Look! The baby ___ sleeping.', ['', 'is'], [['', 'are'], ['', 'am'], ['', 'be']], '👶'],
    ['', 'They ___ playing basketball right now.', ['', 'are'], [['', 'is'], ['', 'am'], ['', 'does']], '🏀'],
    ['', 'I ___ reading a great book.', ['', 'am'], [['', 'is'], ['', 'are'], ['', 'do']], '📖'],
    ['', 'She usually walks to school, but today she ___ the bus.', ['', 'is taking'], [['', 'takes'], ['', 'take'], ['', 'taking']], '🚌'],
    ['', 'What ___ you doing?', ['', 'are'], [['', 'is'], ['', 'do'], ['', 'does']], '❓'],
    ['', 'Every morning he ___ his teeth.', ['', 'brushes'], [['', 'is brushing'], ['', 'brush'], ['', 'brushing']], '🪥'],
  ] };
  P['e5-quant'] = { k: 'quiz', en: true, items: [
    ['', 'How ___ apples do you have?', ['', 'many'], [['', 'much'], ['', 'any'], ['', 'lot']], '🍎'],
    ['', 'How ___ water do you drink?', ['', 'much'], [['', 'many'], ['', 'few'], ['', 'some']], '💧'],
    ['', 'There is ___ sugar in my tea.', ['', 'some'], [['', 'many'], ['', 'a'], ['', 'few']], '🍵'],
    ['', 'I don\'t have ___ money.', ['', 'any'], [['', 'some'], ['', 'many'], ['', 'a']], '💵'],
    ['', 'We have a ___ of homework today.', ['', 'lot'], [['', 'many'], ['', 'much'], ['', 'few']], '📚'],
    ['', 'How ___ is this T-shirt? — It\'s ten dollars.', ['', 'much'], [['', 'many'], ['', 'long'], ['', 'old']], '👕'],
  ] };
  P['e5-places'] = { k: 'quiz', en: true, items: [
    ['', 'You buy medicine at the ___.', ['', 'pharmacy'], [['', 'library'], ['', 'bakery'], ['', 'gas station']], '💊'],
    ['', 'You borrow books from the ___.', ['', 'library'], [['', 'bank'], ['', 'museum'], ['', 'mall']], '📚'],
    ['', 'You see famous paintings at the ___.', ['', 'museum'], [['', 'hospital'], ['', 'post office'], ['', 'airport']], '🖼️'],
    ['', 'You take a plane at the ___.', ['', 'airport'], [['', 'train station'], ['', 'harbor'], ['', 'zoo']], '✈️'],
    ['', 'Turn left at the corner and go straight. These are ___.', ['', 'directions'], [['', 'recipes'], ['', 'colors'], ['', 'numbers']], '🧭'],
    ['', 'The bank is ___ the bakery and the school.', ['', 'between'], [['', 'under'], ['', 'into'], ['', 'over']], '🏦'],
  ] };
  P['e5-adverbs'] = { k: 'quiz', en: true, items: [
    ['', 'I ___ eat breakfast. Every single day!', ['', 'always'], [['', 'never'], ['', 'sometimes'], ['', 'rarely']], '🥣'],
    ['', 'Cats ___ bark.', ['', 'never'], [['', 'always'], ['', 'often'], ['', 'usually']], '🐱'],
    ['', 'She runs very ___.', ['', 'quickly'], [['', 'quick'], ['', 'quicker'], ['', 'quickness']], '🏃‍♀️'],
    ['', 'Please speak ___. The baby is sleeping.', ['', 'quietly'], [['', 'quiet'], ['', 'loudly'], ['', 'loud']], '🤫'],
    ['', 'He did his homework ___. No mistakes!', ['', 'carefully'], [['', 'careful'], ['', 'carelessly'], ['', 'care']], '✍️'],
    ['', 'We ___ go to the beach in winter. Only once or twice.', ['', 'rarely'], [['', 'always'], ['', 'usually'], ['', 'often']], '🏖️'],
  ] };
  P['e5-idioms'] = { k: 'quiz', en: true, items: [
    ['', '"It\'s raining cats and dogs" means...', ['', 'It\'s raining a lot.'], [['', 'Animals are falling.'], ['', 'It\'s sunny.']], '🌧️'],
    ['', '"Break a leg!" means...', ['', 'Good luck!'], [['', 'Be careful!'], ['', 'Go to the doctor!']], '🍀'],
    ['', '"A piece of cake" means...', ['', 'very easy'], [['', 'a dessert'], ['', 'very hard']], '🍰'],
    ['', '"I\'m all ears" means...', ['', 'I\'m listening.'], [['', 'My ears are big.'], ['', 'I can\'t hear.']], '👂'],
    ['', '"Hit the books" means...', ['', 'study'], [['', 'throw books'], ['', 'go to sleep']], '📚'],
    ['', '"Under the weather" means...', ['', 'a little sick'], [['', 'very happy'], ['', 'outside in the rain']], '🤒'],
  ] };

  P['m5-probs'] = { k: 'quiz', items: [
    ['Un llibre val 20 € i té un 25 % de descompte. Quant pago?', 'A 20 € book has a 25% discount. How much do I pay?', ['15 €', '15 €'], [['5 €', '5 €'], ['18 €', '18 €'], ['25 €', '25 €']], '🏷️'],
    ['Un cotxe fa 300 km en 3 hores. Quants km fa en una hora?', 'A car goes 300 km in 3 hours. How many km in one hour?', ['100', '100'], [['900', '900'], ['303', '303'], ['150', '150']], '🚗'],
    ['3 quilos de pomes valen 4,50 €. Quant val 1 quilo?', '3 kg of apples cost 4.50 €. How much is 1 kg?', ['1,50 €', '1.50 €'], [['1,30 €', '1.30 €'], ['13,50 €', '13.50 €'], ['2 €', '2 €']], '🍎'],
    ['La meitat d\'una classe de 28 són nenes i d\'aquestes la meitat porta ulleres. Quantes nenes porten ulleres?', 'Half of a class of 28 are girls, and half of them wear glasses. How many girls wear glasses?', ['7', '7'], [['14', '14'], ['4', '4'], ['21', '21']], '👓'],
    ['Una pizza es talla en 8 trossos i en mengem 3/4. Quants trossos queden?', 'A pizza is cut into 8 slices and we eat 3/4. How many slices are left?', ['2', '2'], [['6', '6'], ['3', '3'], ['4', '4']], '🍕'],
    ['En una botiga, 4 llapis costen 2,40 €. Quant costen 10 llapis?', 'At a store, 4 pencils cost 2.40 €. How much do 10 cost?', ['6 €', '6 €'], [['24 €', '24 €'], ['4,80 €', '4.80 €'], ['5 €', '5 €']], '✏️'],
  ] };
  P['m5-units'] = { k: 'quiz', items: [
    ['Quants centímetres té un metre?', 'How many centimeters are in a meter?', ['100', '100'], [['10', '10'], ['1.000', '1,000'], ['60', '60']], '📏'],
    ['3,5 km són...', '3.5 km is...', ['3.500 m', '3,500 m'], [['350 m', '350 m'], ['35 m', '35 m'], ['35.000 m', '35,000 m']], '🛣️'],
    ['2,5 kg són...', '2.5 kg is...', ['2.500 g', '2,500 g'], [['250 g', '250 g'], ['25 g', '25 g'], ['25.000 g', '25,000 g']], '⚖️'],
    ['750 ml són...', '750 ml is...', ['0,75 l', '0.75 l'], [['7,5 l', '7.5 l'], ['75 l', '75 l'], ['0,075 l', '0.075 l']], '🍾'],
    ['Quants minuts són 2 hores i mitja?', 'How many minutes are 2 and a half hours?', ['150', '150'], [['130', '130'], ['250', '250'], ['120', '120']], '⏱️'],
    ['45 mm són...', '45 mm is...', ['4,5 cm', '4.5 cm'], [['45 cm', '45 cm'], ['0,45 cm', '0.45 cm'], ['450 cm', '450 cm']], '📐'],
  ] };
  P['m5-angles'] = { k: 'quiz', items: [
    ['Quants graus fa un angle recte?', 'How many degrees is a right angle?', ['90°', '90°'], [['180°', '180°'], ['45°', '45°'], ['360°', '360°']], '📐'],
    ['Un angle de 120° és...', 'A 120° angle is...', ['obtús', 'obtuse'], [['agut', 'acute'], ['recte', 'right'], ['pla', 'straight']], '📐'],
    ['Un angle de 30° és...', 'A 30° angle is...', ['agut', 'acute'], [['obtús', 'obtuse'], ['recte', 'right'], ['pla', 'straight']], '📐'],
    ['Quant sumen els tres angles d\'un triangle?', 'What do the three angles of a triangle add up to?', ['180°', '180°'], [['360°', '360°'], ['90°', '90°'], ['270°', '270°']], '🔺'],
    ['Una volta sencera són...', 'A full turn is...', ['360°', '360°'], [['180°', '180°'], ['100°', '100°'], ['90°', '90°']], '🔄'],
    ['Un triangle amb els tres costats iguals es diu...', 'A triangle with all three sides equal is...', ['equilàter', 'equilateral'], [['isòsceles', 'isosceles'], ['escalè', 'scalene'], ['rectangle', 'right']], '🔺'],
  ] };
  P['m5-fracdec'] = { k: 'pairs', noText: true, q: ['Uneix cada fracció amb el seu decimal.', 'Match each fraction with its decimal.'],
    items: [['½', '1/2', '1/2', '0,5', '0,5', '0.5'], ['¼', '1/4', '1/4', '0,25', '0,25', '0.25'], ['¾', '3/4', '3/4', '0,75', '0,75', '0.75'], ['⅒', '1/10', '1/10', '0,1', '0,1', '0.1'],
      ['⅕', '1/5', '1/5', '0,2', '0,2', '0.2'], ['1/100', '1/100', '1/100', '0,01', '0,01', '0.01']] };
  P['m5-order'] = { k: 'quiz', items: [
    ['Quin número és més gran?', 'Which number is greater?', ['0,8', '0.8'], [['0,75', '0.75'], ['0,08', '0.08'], ['0,708', '0.708']], '🔢'],
    ['Quin número és més petit?', 'Which number is smaller?', ['2,05', '2.05'], [['2,5', '2.5'], ['2,15', '2.15'], ['2,50', '2.50']], '🔢'],
    ['Quin número va entre 3,4 i 3,5?', 'Which number is between 3.4 and 3.5?', ['3,45', '3.45'], [['3,54', '3.54'], ['3,05', '3.05'], ['4,35', '4.35']], '🔢'],
    ['Arrodoneix 7,68 a les unitats:', 'Round 7.68 to the nearest whole number:', ['8', '8'], [['7', '7'], ['7,7', '7.7'], ['10', '10']], '🎯'],
    ['Arrodoneix 4.367 als milers:', 'Round 4,367 to the nearest thousand:', ['4.000', '4,000'], [['5.000', '5,000'], ['4.400', '4,400'], ['4.300', '4,300']], '🎯'],
    ['Quin número és més gran: 1/2 o 0,45?', 'Which is greater: 1/2 or 0.45?', ['1/2', '1/2'], [['0,45', '0.45'], ['són iguals', 'they are equal']], '⚖️'],
  ] };

  P['r5-verbs'] = { k: 'quiz', ca: true, items: [
    ['«Ahir vam anar al cine.» En quin temps està el verb?', '', ['passat', ''], [['present', ''], ['futur', ''], ['condicional', '']], '🎬'],
    ['«Demà jugarem a futbol.» En quin temps està el verb?', '', ['futur', ''], [['passat', ''], ['present', ''], ['imperatiu', '']], '⚽'],
    ['Quin és l\'infinitiu de «menjàvem»?', '', ['menjar', ''], [['menjat', ''], ['menjant', ''], ['menja', '']], '🍽️'],
    ['Quina d\'aquestes formes és un gerundi?', '', ['cantant', ''], [['cantat', ''], ['cantar', ''], ['canto', '']], '🎤'],
    ['«Si tingués temps, llegiria més.» Quin temps és «llegiria»?', '', ['condicional', ''], [['passat', ''], ['present', ''], ['infinitiu', '']], '📖'],
    ['A quina conjugació pertany «dormir»?', '', ['tercera (-ir)', ''], [['primera (-ar)', ''], ['segona (-er/-re)', ''], ['cap', '']], '😴'],
  ] };
  P['r5-registers'] = { k: 'quiz', ca: true, items: [
    ['Quina frase és més formal, per a una carta a l\'alcaldessa?', '', ['Li escric per demanar-li una informació.', ''], [['Ei, què tal? Una cosa...', ''], ['Escolta, tia, una pregunta.', '']], '✉️'],
    ['On faríem servir un registre col·loquial?', '', ['parlant amb amics', ''], [['en una notícia', ''], ['en un examen', ''], ['en una carta oficial', '']], '🗣️'],
    ['Quina salutació és formal?', '', ['Benvolgut senyor,', ''], [['Ei, crack!', ''], ['Hola, nano!', '']], '🤝'],
    ['Quina frase és pròpia d\'un text científic?', '', ['L\'aigua bull a cent graus.', ''], [['L\'aigua fa xup-xup que és una passada!', ''], ['Uau, quina calor fa l\'aigua!', '']], '🔬'],
    ['Quina comiat és adequat en un correu a un mestre?', '', ['Moltes gràcies i fins aviat.', ''], [['Apa, adeu!', ''], ['Xao!', '']], '📧'],
  ] };
  P['r5-sumary'] = { k: 'quiz', ca: true, items: [
    ['Què és fer un resum?', '', ['explicar les idees principals amb poques paraules', ''], [['copiar tot el text', ''], ['inventar un final nou', ''], ['fer-ne un dibuix', '']], '📝'],
    ['La idea principal d\'un paràgraf sol estar...', '', ['a la primera o a l\'última frase', ''], [['al títol del llibre', ''], ['a la pàgina següent', ''], ['enlloc', '']], '🔍'],
    ['«Els pingüins són ocells que no poden volar. Neden molt bé i viuen en llocs freds.» Quin títol hi escau?', '', ['Els pingüins', ''], [['Els ocells que piulen', ''], ['El desert', ''], ['Els peixos', '']], '🐧'],
    ['Per trobar dades concretes en un text, el millor és...', '', ['buscar les paraules clau', ''], [['llegir-lo al revés', ''], ['mirar només els dibuixos', ''], ['endevinar', '']], '🔎'],
    ['Un esquema serveix per...', '', ['ordenar les idees d\'un text', ''], [['decorar el quadern', ''], ['fer més llarg el text', ''], ['canviar-ne el tema', '']], '🗂️'],
  ] };
  P['r5-proverbs'] = { k: 'pairs', text: true, q: ['Uneix cada refrany amb el seu significat.', 'Match each proverb with its meaning.'],
    items: [['', 'Qui matina, fa farina.', 'Qui matina, fa farina.', '⏰', 'Qui comença d\'hora, aprofita el dia.', 'Early birds get more done.'],
      ['', 'A poc a poc i bona lletra.', 'A poc a poc i bona lletra.', '🐢', 'Millor fer-ho bé que de pressa.', 'Better done well than fast.'],
      ['', 'Qui no plora, no mama.', 'Qui no plora, no mama.', '🙋', 'Cal demanar el que necessites.', 'Ask for what you need.'],
      ['', 'Més val un boig conegut que un savi per conèixer.', 'Més val un boig conegut que un savi per conèixer.', '🤝', 'És millor el que ja coneixes.', 'Better the devil you know.'],
      ['', 'De mica en mica s\'omple la pica.', 'De mica en mica s\'omple la pica.', '🪣', 'Amb constància s\'arriba lluny.', 'Little by little, the sink fills up.']] };
  OM.content.catalan.stories.push({ id: 'ca-story-20', lang: 'ca', level: 5, title: 'El secret del rellotge de la plaça', cover: '🕰️', pages: [
    { t: 'El rellotge de la plaça feia cent anys que marcava les hores sense descans.', e: '🕰️🏛️' },
    { t: 'Un matí, en Pere va veure que les agulles s\'havien aturat a les tres en punt.', e: '👦🕒❓' },
    { t: 'Va pujar al campanar amb la seva àvia, que de petita havia ajudat el rellotger.', e: '👵👦🔔' },
    { t: 'Dins, entre engranatges plens de pols, hi havia un niu de mallerengues que bloquejava una roda.', e: '⚙️🪺🐦' },
    { t: 'Van esperar que els pollets volessin. Al cap d\'un mes, el rellotge tornava a sonar.', e: '🐣➡️🕊️🔔' } ],
    quiz: [{ q: 'Quants anys tenia el rellotge?', opts: ['cent', 'deu', 'mil'], a: 0 }, { q: 'Per què s\'havia aturat?', opts: ['un niu bloquejava una roda', 'no tenia piles', 'algú l\'havia trencat'], a: 0 }, { q: 'Què van decidir fer?', opts: ['esperar que els pollets marxessin', 'treure el niu de seguida', 'comprar un rellotge nou'], a: 0 }] });

  P['sc5-ecosys'] = { k: 'quiz', items: [
    ['Com es diuen els éssers vius que fabriquen el seu aliment, com les plantes?', 'What do we call living things that make their own food, like plants?', ['productors', 'producers'], [['consumidors', 'consumers'], ['descomponedors', 'decomposers']], '🌿'],
    ['Els fongs i els bacteris que desfan les restes són...', 'Fungi and bacteria that break down remains are...', ['descomponedors', 'decomposers'], [['productors', 'producers'], ['depredadors', 'predators']], '🍄'],
    ['Si desapareixen les abelles, què passa amb moltes plantes?', 'If bees disappear, what happens to many plants?', ['no es poden pol·linitzar', 'they can\'t be pollinated'], [['creixen més', 'they grow more'], ['res', 'nothing']], '🐝'],
    ['Quin animal és un depredador?', 'Which animal is a predator?', ['l\'àguila', 'the eagle'], [['el conill', 'the rabbit'], ['la vaca', 'the cow']], '🦅'],
    ['Quin factor NO és viu en un ecosistema?', 'Which factor is NOT living in an ecosystem?', ['la temperatura', 'temperature'], [['els arbres', 'trees'], ['els insectes', 'insects']], '🌡️'],
  ] };
  P['sc5-skeleton'] = { k: 'pairs', q: ['Uneix cada os amb la part del cos.', 'Match each bone with the body part.'],
    items: [['💀', 'crani', 'skull', '🧠', 'protegeix el cervell', 'protects the brain'], ['🦴', 'costelles', 'ribs', '❤️', 'protegeixen el cor i els pulmons', 'protect the heart and lungs'],
      ['🧍', 'columna vertebral', 'spine', '⬆️', 'ens manté drets', 'keeps us upright'], ['🦵', 'fèmur', 'femur', '🦿', 'l\'os de la cuixa, el més llarg', 'thigh bone, the longest'], ['🦶', 'ossos del peu', 'foot bones', '👣', 'ens ajuden a caminar', 'help us walk']] };
  P['sc5-sound'] = { k: 'quiz', items: [
    ['Com viatja el so?', 'How does sound travel?', ['en ones, fent vibrar l\'aire', 'in waves, vibrating the air'], [['en línia recta com la llum', 'in a straight line like light'], ['no viatja', 'it does not travel']], '🔊'],
    ['A l\'espai, on no hi ha aire, se sent el so?', 'In space, with no air, can you hear sound?', ['No', 'No'], [['Sí, més fort', 'Yes, louder'], ['Només de nit', 'Only at night']], '🚀'],
    ['Què arriba abans en una tempesta: el llamp o el tro?', 'What reaches us first in a storm: lightning or thunder?', ['el llamp', 'lightning'], [['el tro', 'thunder'], ['tots dos alhora', 'both at once']], '⚡'],
    ['L\'eco és...', 'An echo is...', ['un so que rebota i torna', 'a sound that bounces back'], [['un so molt agut', 'a very high sound'], ['un instrument', 'an instrument']], '🏔️'],
    ['Quin animal fa servir el so per orientar-se a les fosques?', 'Which animal uses sound to find its way in the dark?', ['el ratpenat', 'the bat'], [['el gat', 'the cat'], ['la gallina', 'the hen']], '🦇'],
  ] };
  P['sc5-scimethod'] = { k: 'order', icon: '🔬', items: [
    { ca: 'El mètode científic', en: 'The scientific method', s: [['👀', 'observar', 'observe'], ['❓', 'fer-se una pregunta', 'ask a question'], ['💡', 'fer una hipòtesi', 'make a hypothesis'], ['🧪', 'experimentar', 'experiment'], ['📊', 'treure conclusions', 'draw conclusions']] },
    { ca: 'Experiment: germinen millor amb llum?', en: 'Experiment: do seeds sprout better with light?', s: [['🌱', 'plantar llavors iguals', 'plant equal seeds'], ['☀️', 'unes a la llum i unes a la fosca', 'some in light, some in dark'], ['💧', 'regar-les igual', 'water them the same'], ['📏', 'mesurar-les cada dia', 'measure them daily'], ['📝', 'comparar resultats', 'compare results']] },
  ] };
  P['sc5-nutri'] = { k: 'sort', q: ['Quin nutrient hi predomina?', 'Which nutrient is main in it?'],
    bins: [['p', '💪', 'Proteïnes', 'Proteins'], ['c', '⚡', 'Hidrats de carboni', 'Carbohydrates'], ['g', '🫒', 'Greixos', 'Fats']],
    items: [['🥚', 'ous', 'eggs', 'p'], ['🍗', 'pollastre', 'chicken', 'p'], ['🫘', 'llenties', 'lentils', 'p'], ['🍞', 'pa', 'bread', 'c'], ['🍝', 'pasta', 'pasta', 'c'], ['🍚', 'arròs', 'rice', 'c'],
      ['🫒', 'oli d\'oliva', 'olive oil', 'g'], ['🧈', 'mantega', 'butter', 'g'], ['🥜', 'fruits secs', 'nuts', 'g']] };

  P['so5-spain'] = { k: 'quiz', items: [
    ['Com s\'anomena la llei principal de l\'Estat espanyol?', 'What is the main law of Spain called?', ['la Constitució', 'the Constitution'], [['l\'Estatut', 'the Statute'], ['el Codi de circulació', 'the traffic code']], '📜'],
    ['Quina llei bàsica té Catalunya?', 'What basic law does Catalonia have?', ['l\'Estatut d\'autonomia', 'the Statute of Autonomy'], [['la Carta Magna', 'the Magna Carta'], ['el Tractat de Roma', 'the Treaty of Rome']], '📘'],
    ['Com es diu el govern de Catalunya?', 'What is the government of Catalonia called?', ['la Generalitat', 'the Generalitat'], [['el Congrés', 'Congress'], ['el Senat', 'the Senate']], '🏛️'],
    ['Quantes comunitats autònomes té l\'Estat espanyol?', 'How many autonomous communities does Spain have?', ['17', '17'], [['4', '4'], ['50', '50'], ['9', '9']], '🗺️'],
    ['Quin riu passa per Saragossa i desemboca al delta de l\'Ebre?', 'Which river flows through Zaragoza to the Ebro Delta?', ['l\'Ebre', 'the Ebro'], [['el Tajo', 'the Tagus'], ['el Guadalquivir', 'the Guadalquivir']], '🏞️'],
  ] };
  P['so5-modern'] = { k: 'quiz', items: [
    ['En quin any va arribar Colom a Amèrica?', 'In what year did Columbus reach the Americas?', ['1492', '1492'], [['1714', '1714'], ['1992', '1992'], ['1000', '1000']], '⛵'],
    ['Què va passar a Barcelona l\'11 de setembre de 1714?', 'What happened in Barcelona on September 11, 1714?', ['va caure després d\'un setge', 'it fell after a siege'], [['es van fer els Jocs Olímpics', 'the Olympics were held'], ['es va fundar la ciutat', 'the city was founded']], '🛡️'],
    ['Quina màquina va impulsar la Revolució Industrial?', 'Which machine drove the Industrial Revolution?', ['la màquina de vapor', 'the steam engine'], [['l\'ordinador', 'the computer'], ['el mòbil', 'the phone']], '🚂'],
    ['Quin va ser el primer tren de la península Ibèrica (1848)?', 'Which was the first train in the Iberian Peninsula (1848)?', ['Barcelona–Mataró', 'Barcelona–Mataró'], [['Madrid–Sevilla', 'Madrid–Seville'], ['Lleida–Girona', 'Lleida–Girona']], '🚆'],
    ['En quin any es van fer els Jocs Olímpics de Barcelona?', 'In what year were the Barcelona Olympics?', ['1992', '1992'], [['1714', '1714'], ['2000', '2000'], ['1888', '1888']], '🏅'],
  ] };
  P['so5-continents'] = { k: 'pairs', q: ['Uneix cada continent amb un lloc famós.', 'Match each continent with a famous place.'],
    items: [['🌍', 'Àfrica', 'Africa', '🐪', 'les piràmides d\'Egipte', 'the Egyptian pyramids'], ['🌏', 'Àsia', 'Asia', '🏯', 'la Gran Muralla xinesa', 'the Great Wall of China'],
      ['🌎', 'Amèrica', 'the Americas', '🗽', 'l\'Estàtua de la Llibertat', 'the Statue of Liberty'], ['🇪🇺', 'Europa', 'Europe', '🗼', 'la torre Eiffel', 'the Eiffel Tower'],
      ['🦘', 'Oceania', 'Oceania', '🎭', 'l\'Òpera de Sydney', 'the Sydney Opera House'], ['🧊', 'Antàrtida', 'Antarctica', '🐧', 'colònies de pingüins', 'penguin colonies']] };
  P['so5-population'] = { k: 'quiz', items: [
    ['Com es diu l\'estudi del nombre d\'habitants d\'un lloc?', 'What is the study of how many people live in a place?', ['demografia', 'demography'], [['geologia', 'geology'], ['astronomia', 'astronomy']], '👥'],
    ['Les persones que se\'n van a viure a un altre país són...', 'People who move to live in another country are...', ['emigrants', 'emigrants'], [['turistes', 'tourists'], ['veïns', 'neighbors']], '🧳'],
    ['On viu més gent a Catalunya?', 'Where do most people in Catalonia live?', ['a les ciutats i la costa', 'in cities and on the coast'], [['al Pirineu', 'in the Pyrenees'], ['als boscos', 'in the forests']], '🏙️'],
    ['Un cens és...', 'A census is...', ['un recompte dels habitants', 'a count of the population'], [['un tipus de mapa', 'a kind of map'], ['una festa', 'a festival']], '📋'],
    ['Quina ciutat del món té més habitants, aproximadament?', 'Which city has about the most people in the world?', ['Tòquio', 'Tokyo'], [['Andorra la Vella', 'Andorra la Vella'], ['Girona', 'Girona']], '🗾'],
  ] };
  P['so5-money'] = { k: 'quiz', items: [
    ['Què és un pressupost?', 'What is a budget?', ['un pla dels diners que entraran i gastarem', 'a plan for money coming in and going out'], [['una botiga', 'a store'], ['un tipus de moneda', 'a kind of coin']], '📒'],
    ['Per què paguem impostos?', 'Why do we pay taxes?', ['per pagar escoles, hospitals i carreteres', 'to pay for schools, hospitals and roads'], [['per comprar joguines', 'to buy toys'], ['per res', 'for nothing']], '🏥'],
    ['Estalviar significa...', 'Saving means...', ['guardar diners per més endavant', 'keeping money for later'], [['gastar-ho tot', 'spending it all'], ['perdre diners', 'losing money']], '🐷'],
    ['Abans de comprar una cosa cara, és bo...', 'Before buying something expensive, it\'s good to...', ['comparar preus', 'compare prices'], [['comprar el primer que veus', 'buy the first one you see'], ['no mirar el preu', 'not look at the price']], '🛒'],
    ['Comerç just significa...', 'Fair trade means...', ['pagar un preu just a qui produeix', 'paying producers a fair price'], [['comprar molt barat sempre', 'always buying very cheap'], ['regalar-ho tot', 'giving everything away']], '🤝'],
  ] };

  P['ro5-scratch'] = { k: 'quiz', items: [
    ['Un personatge repeteix 4 vegades: «avança 10 passos, gira 90°». Quina figura dibuixa?', 'A sprite repeats 4 times: "move 10 steps, turn 90°". What shape does it draw?', ['un quadrat', 'a square'], [['un triangle', 'a triangle'], ['un cercle', 'a circle']], '🟥'],
    ['I si repeteix 3 vegades «avança, gira 120°»?', 'And if it repeats 3 times "move, turn 120°"?', ['un triangle', 'a triangle'], [['un quadrat', 'a square'], ['un hexàgon', 'a hexagon']], '🔺'],
    ['La variable «punts» val 5. Executem «suma 3 a punts» dues vegades. Quant val?', 'The variable "score" is 5. We run "add 3 to score" twice. What is it now?', ['11', '11'], [['8', '8'], ['15', '15'], ['10', '10']], '📦'],
    ['Quin bloc fa que el programa comenci quan cliques la bandera verda?', 'Which block starts the program when you click the green flag?', ['un esdeveniment (quan es clica la bandera)', 'an event (when flag clicked)'], [['un bucle', 'a loop'], ['una variable', 'a variable']], '🏁'],
    ['Repeteix 6 vegades «avança, gira 60°». Quina figura surt?', 'Repeat 6 times "move, turn 60°". What shape appears?', ['un hexàgon', 'a hexagon'], [['un pentàgon', 'a pentagon'], ['un quadrat', 'a square']], '⬡'],
  ] };
  P['ro5-hardware'] = { k: 'sort', q: ['És maquinari (es pot tocar) o programari?', 'Is it hardware (you can touch it) or software?'],
    bins: [['h', '🖥️', 'Maquinari', 'Hardware'], ['s', '💾', 'Programari', 'Software']],
    items: [['⌨️', 'teclat', 'keyboard', 'h'], ['🖱️', 'ratolí', 'mouse', 'h'], ['🖨️', 'impressora', 'printer', 'h'], ['🖥️', 'pantalla', 'monitor', 'h'], ['🔌', 'cable', 'cable', 'h'],
      ['🌐', 'navegador web', 'web browser', 's'], ['🎮', 'videojoc', 'video game', 's'], ['📝', 'processador de textos', 'word processor', 's'], ['🧮', 'calculadora (app)', 'calculator app', 's']] };
  P['ro5-internet'] = { k: 'quiz', items: [
    ['Què és internet?', 'What is the internet?', ['una xarxa que connecta ordinadors de tot el món', 'a network connecting computers worldwide'], [['un sol ordinador molt gran', 'one huge computer'], ['un programa de dibuix', 'a drawing app']], '🌐'],
    ['Què és un navegador?', 'What is a browser?', ['un programa per visitar pàgines web', 'a program to visit websites'], [['un vaixell', 'a ship'], ['un virus', 'a virus']], '🧭'],
    ['El símbol del cadenat a l\'adreça web indica que...', 'The padlock in the web address means...', ['la connexió va xifrada', 'the connection is encrypted'], [['la pàgina és tancada', 'the page is closed'], ['és un joc', 'it\'s a game']], '🔒'],
    ['Què és el «núvol» en informàtica?', 'What is "the cloud" in computing?', ['servidors on es guarden dades per internet', 'servers that store data online'], [['un núvol de veritat', 'a real cloud'], ['un ratolí sense fil', 'a wireless mouse']], '☁️'],
    ['Tot el que es penja a internet...', 'Everything posted online...', ['pot quedar-s\'hi molt de temps', 'can stay there a long time'], [['s\'esborra sol l\'endemà', 'deletes itself the next day'], ['només ho veus tu', 'only you can see it']], '📸'],
  ] };
  P['ro5-sensors'] = { k: 'pairs', q: ['Uneix cada sensor amb el que detecta.', 'Match each sensor with what it detects.'],
    items: [['🌡️', 'sensor de temperatura', 'temperature sensor', '🔥', 'calor i fred', 'heat and cold'], ['💡', 'sensor de llum', 'light sensor', '🌗', 'si és fosc o clar', 'dark or bright'],
      ['📏', 'sensor de distància', 'distance sensor', '🧱', 'obstacles a prop', 'nearby obstacles'], ['🎤', 'micròfon', 'microphone', '🔊', 'sons', 'sounds'], ['👆', 'botó', 'button', '🖐️', 'quan el prems', 'when you press it']] };
  P['ro5-debug'] = { k: 'quiz', items: [
    ['El programa havia de sumar 2 + 2 i mostra 22. Quin és l\'error?', 'The program should add 2 + 2 but shows 22. What is the bug?', ['ha ajuntat textos en lloc de sumar números', 'it joined text instead of adding numbers'], [['l\'ordinador està cansat', 'the computer is tired'], ['2 + 2 fa 22', '2 + 2 is 22']], '🐞'],
    ['El robot havia de fer 5 passes però en fa 4. Què pot fallar?', 'The robot should take 5 steps but takes 4. What could be wrong?', ['el bucle es repeteix una vegada menys', 'the loop runs one time too few'], [['el robot no té cames', 'the robot has no legs'], ['és dilluns', 'it\'s Monday']], '🤖'],
    ['Com es diu buscar i corregir errors en un programa?', 'What is finding and fixing errors in a program called?', ['depurar', 'debugging'], [['dibuixar', 'drawing'], ['imprimir', 'printing']], '🔧'],
    ['Si un programa no fa res en prémer la bandera, primer mirem...', 'If a program does nothing when you click the flag, we first check...', ['si té el bloc d\'inici', 'if it has the start block'], [['si plou', 'if it\'s raining'], ['el color de la pantalla', 'the screen color']], '🏁'],
    ['Una bona manera de trobar un error és...', 'A good way to find a bug is...', ['provar el programa pas a pas', 'testing the program step by step'], [['esborrar-ho tot', 'deleting everything'], ['no provar-lo mai', 'never testing it']], '👣'],
  ] };

  P['ar5-styles'] = { k: 'quiz', items: [
    ['Quin estil d\'arquitectura té arcs apuntats i vitralls de colors, com la catedral de Barcelona?', 'Which style has pointed arches and stained glass, like Barcelona Cathedral?', ['gòtic', 'Gothic'], [['romànic', 'Romanesque'], ['modernista', 'Modernist']], '⛪'],
    ['El Palau de la Música Catalana és un edifici...', 'The Palau de la Música Catalana is a building that is...', ['modernista', 'Modernist'], [['romà', 'Roman'], ['prehistòric', 'prehistoric']], '🎼'],
    ['Quin moviment artístic pinta la impressió de la llum amb pinzellades soltes?', 'Which art movement paints the impression of light with loose brushstrokes?', ['impressionisme', 'Impressionism'], [['cubisme', 'Cubism'], ['gòtic', 'Gothic']], '🌅'],
    ['Quin estil fa servir somnis i imatges estranyes, com Dalí?', 'Which style uses dreams and strange images, like Dalí?', ['surrealisme', 'Surrealism'], [['realisme', 'Realism'], ['romànic', 'Romanesque']], '🦋'],
    ['L\'art que no representa coses reals, sinó formes i colors, és...', 'Art that shows shapes and colors instead of real things is...', ['abstracte', 'abstract'], [['figuratiu', 'figurative'], ['fotogràfic', 'photographic']], '🟦'],
  ] };
  P['ar5-composers'] = { k: 'quiz', items: [
    ['Qui va compondre «Les quatre estacions»?', 'Who composed "The Four Seasons"?', ['Vivaldi', 'Vivaldi'], [['Beethoven', 'Beethoven'], ['Mozart', 'Mozart']], '🍂'],
    ['Quin compositor va continuar fent música tot i quedar-se sord?', 'Which composer kept making music even after going deaf?', ['Beethoven', 'Beethoven'], [['Vivaldi', 'Vivaldi'], ['Bach', 'Bach']], '🎹'],
    ['Quin violoncel·lista català va popularitzar «El cant dels ocells»?', 'Which Catalan cellist made "El cant dels ocells" famous?', ['Pau Casals', 'Pau Casals'], [['Joan Manuel Serrat', 'Joan Manuel Serrat'], ['Isaac Albéniz', 'Isaac Albéniz']], '🎻'],
    ['Mozart va començar a compondre quan era...', 'Mozart started composing when he was...', ['un nen petit', 'a small child'], [['un avi', 'an old man'], ['un adult de 40 anys', 'a 40-year-old']], '👶'],
    ['Quina cantant d\'òpera catalana va ser famosa a tot el món?', 'Which Catalan opera singer was world-famous?', ['Montserrat Caballé', 'Montserrat Caballé'], [['Rosalía', 'Rosalía'], ['Mercè Rodoreda', 'Mercè Rodoreda']], '🎭'],
  ] };
  P['ar5-rhythm'] = { k: 'quiz', items: [
    ['En un compàs de 2/4, quantes negres hi caben?', 'How many quarter notes fit in a 2/4 bar?', ['2', '2'], [['4', '4'], ['3', '3'], ['1', '1']], '🎼'],
    ['En un compàs de 3/4, quantes negres hi caben?', 'How many quarter notes fit in a 3/4 bar?', ['3', '3'], [['4', '4'], ['2', '2'], ['6', '6']], '🎼'],
    ['El vals es balla en compàs de...', 'The waltz is danced in...', ['3/4', '3/4'], [['2/4', '2/4'], ['4/4', '4/4']], '💃'],
    ['Una blanca amb punt dura...', 'A dotted half note lasts...', ['3 temps', '3 beats'], [['2 temps', '2 beats'], ['4 temps', '4 beats'], ['1 temps', '1 beat']], '🎵'],
    ['Quantes corxeres hi ha en una negra?', 'How many eighth notes are in a quarter note?', ['2', '2'], [['4', '4'], ['1', '1'], ['8', '8']], '🎶'],
  ] };
  P['ar5-color'] = { k: 'pairs', noText: false, q: ['Uneix cada color amb el seu complementari.', 'Match each color with its complementary color.'],
    items: [['🟥', 'vermell', 'red', '🟩', 'verd', 'green'], ['🟦', 'blau', 'blue', '🟧', 'taronja', 'orange'], ['🟨', 'groc', 'yellow', '🟪', 'lila', 'purple']] };
  P['ar5-media'] = { k: 'quiz', items: [
    ['Un anunci publicitari intenta que...', 'An advertisement tries to make you...', ['compris un producte', 'buy a product'], [['aprenguis història', 'learn history'], ['dormis', 'sleep']], '📺'],
    ['Una imatge retocada a l\'ordinador...', 'A photo edited on a computer...', ['pot no ser real', 'may not be real'], [['sempre és real', 'is always real'], ['no es pot fer', 'is impossible']], '🖼️'],
    ['Com es diu el text curt que acompanya una foto en un diari?', 'What is the short text with a newspaper photo called?', ['peu de foto', 'caption'], [['titular', 'headline'], ['índex', 'index']], '📰'],
    ['Un logotip serveix per...', 'A logo is used to...', ['reconèixer una marca', 'recognize a brand'], [['fer música', 'make music'], ['mesurar', 'measure']], '🔰'],
    ['Abans de compartir una notícia, cal...', 'Before sharing a news story, you should...', ['comprovar si és certa', 'check if it\'s true'], [['compartir-la de pressa', 'share it fast'], ['canviar-la', 'change it']], '✅'],
  ] };

  /* ======================= 6è ======================= */
  P['e6-perfect'] = { k: 'quiz', en: true, items: [
    ['', 'I ___ never been to Japan.', ['', 'have'], [['', 'has'], ['', 'am'], ['', 'did']], '🗾'],
    ['', 'She has ___ her homework.', ['', 'finished'], [['', 'finish'], ['', 'finishing'], ['', 'finishes']], '✅'],
    ['', 'Have you ever ___ a horse?', ['', 'ridden'], [['', 'rode'], ['', 'ride'], ['', 'riding']], '🐎'],
    ['', 'We ___ lived here since 2020.', ['', 'have'], [['', 'are'], ['', 'has'], ['', 'did']], '🏠'],
    ['', 'He has ___ his keys. He can\'t find them!', ['', 'lost'], [['', 'lose'], ['', 'losed'], ['', 'losing']], '🔑'],
    ['', 'They have ___ that movie three times.', ['', 'seen'], [['', 'saw'], ['', 'see'], ['', 'seeing']], '🎬'],
  ] };
  P['e6-modals'] = { k: 'quiz', en: true, items: [
    ['', 'You ___ wear a helmet when you ride a bike. It\'s the rule.', ['', 'must'], [['', 'might'], ['', 'can'], ['', 'would']], '🪖'],
    ['', 'You ___ eat so much candy. It\'s bad for your teeth.', ['', 'shouldn\'t'], [['', 'should'], ['', 'must'], ['', 'can']], '🍬'],
    ['', 'It ___ rain later. Take an umbrella just in case.', ['', 'might'], [['', 'must'], ['', 'should'], ['', 'can\'t']], '☂️'],
    ['', '___ I open the window, please?', ['', 'May'], [['', 'Must'], ['', 'Should'], ['', 'Would']], '🪟'],
    ['', 'You look tired. You ___ go to bed early.', ['', 'should'], [['', 'mustn\'t'], ['', 'can\'t'], ['', 'might not']], '😴'],
    ['', 'You ___ run by the pool. It\'s dangerous!', ['', 'mustn\'t'], [['', 'must'], ['', 'should'], ['', 'can']], '🏊'],
  ] };
  P['e6-passive'] = { k: 'quiz', en: true, items: [
    ['', 'The Sagrada Família ___ designed by Gaudí.', ['', 'was'], [['', 'is'], ['', 'were'], ['', 'did']], '⛪'],
    ['', 'English ___ spoken in many countries.', ['', 'is'], [['', 'are'], ['', 'was'], ['', 'be']], '🌍'],
    ['', 'The cookies were ___ by my grandma.', ['', 'made'], [['', 'make'], ['', 'making'], ['', 'makes']], '🍪'],
    ['', 'The telephone was ___ by Bell.', ['', 'invented'], [['', 'invent'], ['', 'inventing'], ['', 'invents']], '☎️'],
    ['', 'These cars ___ made in Germany.', ['', 'are'], [['', 'is'], ['', 'was'], ['', 'be']], '🚗'],
    ['', 'The window ___ broken yesterday.', ['', 'was'], [['', 'is'], ['', 'were'], ['', 'has']], '🪟'],
  ] };
  P['e6-connect'] = { k: 'quiz', en: true, items: [
    ['', 'I was tired, ___ I went to bed.', ['', 'so'], [['', 'because'], ['', 'but'], ['', 'or']], '😴'],
    ['', 'I stayed home ___ it was raining.', ['', 'because'], [['', 'so'], ['', 'but'], ['', 'and']], '🌧️'],
    ['', 'She is smart ___ very kind.', ['', 'and'], [['', 'but'], ['', 'so'], ['', 'because']], '😊'],
    ['', 'I like pizza, ___ I don\'t like olives.', ['', 'but'], [['', 'so'], ['', 'because'], ['', 'and']], '🍕'],
    ['', '___ it was cold, we went swimming.', ['', 'Although'], [['', 'Because'], ['', 'So'], ['', 'And']], '🥶'],
    ['', 'Do you prefer tea ___ coffee?', ['', 'or'], [['', 'but'], ['', 'so'], ['', 'because']], '☕'],
  ] };
  P['e6-vocab'] = { k: 'quiz', en: true, items: [
    ['', 'Which word means "a person who writes books"?', ['', 'author'], [['', 'actor'], ['', 'artist'], ['', 'athlete']], '✍️'],
    ['', 'Which word means "very big"?', ['', 'huge'], [['', 'tiny'], ['', 'narrow'], ['', 'empty']], '🐘'],
    ['', 'Which word means "not dangerous"?', ['', 'safe'], [['', 'risky'], ['', 'scary'], ['', 'wild']], '🛡️'],
    ['', 'Which word is the opposite of "ancient"?', ['', 'modern'], [['', 'old'], ['', 'historic'], ['', 'antique']], '🏙️'],
    ['', 'Which word means "to look for"?', ['', 'search'], [['', 'find'], ['', 'lose'], ['', 'hide']], '🔎'],
    ['', 'Which word means "a trip by plane, train or ship"?', ['', 'journey'], [['', 'jungle'], ['', 'journal'], ['', 'joke']], '🧳'],
  ] };

  P['m6-probs'] = { k: 'quiz', items: [
    ['Un mapa té escala 1:100.000. 3 cm al mapa són...', 'A map has a 1:100,000 scale. 3 cm on the map is...', ['3 km', '3 km'], [['300 m', '300 m'], ['30 km', '30 km'], ['3 m', '3 m']], '🗺️'],
    ['Una samarreta de 40 € puja un 10 %. Quant val ara?', 'A 40 € T-shirt goes up 10%. How much now?', ['44 €', '44 €'], [['50 €', '50 €'], ['36 €', '36 €'], ['41 €', '41 €']], '📈'],
    ['La mitjana de 6, 8 i 10 és...', 'The mean of 6, 8 and 10 is...', ['8', '8'], [['24', '24'], ['10', '10'], ['6', '6']], '📊'],
    ['Si 5 obrers fan una paret en 6 dies, quants dies trigaran 10 obrers?', 'If 5 workers build a wall in 6 days, how many days for 10 workers?', ['3', '3'], [['12', '12'], ['6', '6'], ['2', '2']], '👷'],
    ['Un tren surt a les 10:45 i arriba a les 13:15. Quant ha durat el viatge?', 'A train leaves at 10:45 and arrives at 13:15. How long is the trip?', ['2 h 30 min', '2 h 30 min'], [['3 h 30 min', '3 h 30 min'], ['2 h 15 min', '2 h 15 min'], ['3 h', '3 h']], '🚆'],
    ['De 200 alumnes, el 35 % va en bici. Quants hi van?', 'Of 200 students, 35% bike. How many bike?', ['70', '70'], [['35', '35'], ['65', '65'], ['135', '135']], '🚲'],
  ] };
  P['m6-area'] = { k: 'quiz', items: [
    ['Àrea d\'un rectangle de 8 cm × 5 cm:', 'Area of an 8 cm × 5 cm rectangle:', ['40 cm²', '40 cm²'], [['26 cm²', '26 cm²'], ['13 cm²', '13 cm²'], ['45 cm²', '45 cm²']], '▭'],
    ['Àrea d\'un triangle de base 10 cm i altura 6 cm:', 'Area of a triangle with base 10 cm and height 6 cm:', ['30 cm²', '30 cm²'], [['60 cm²', '60 cm²'], ['16 cm²', '16 cm²'], ['32 cm²', '32 cm²']], '🔺'],
    ['Àrea d\'un quadrat de 7 m de costat:', 'Area of a square with 7 m sides:', ['49 m²', '49 m²'], [['28 m²', '28 m²'], ['14 m²', '14 m²'], ['77 m²', '77 m²']], '🟩'],
    ['Longitud aproximada d\'una circumferència de 10 cm de diàmetre (π ≈ 3,14):', 'Approximate circumference of a circle with 10 cm diameter (π ≈ 3.14):', ['31,4 cm', '31.4 cm'], [['314 cm', '314 cm'], ['13,14 cm', '13.14 cm'], ['20 cm', '20 cm']], '⚪'],
    ['Perímetre d\'un hexàgon regular de 4 cm de costat:', 'Perimeter of a regular hexagon with 4 cm sides:', ['24 cm', '24 cm'], [['16 cm', '16 cm'], ['20 cm', '20 cm'], ['36 cm', '36 cm']], '⬡'],
    ['Quants cm² té 1 m²?', 'How many cm² are in 1 m²?', ['10.000', '10,000'], [['100', '100'], ['1.000', '1,000'], ['1.000.000', '1,000,000']], '📐'],
  ] };
  P['m6-prime'] = { k: 'sort', noText: true, q: ['Nombre primer o compost?', 'Prime or composite number?'],
    bins: [['p', '⭐', 'Primer', 'Prime'], ['c', '🧱', 'Compost', 'Composite']],
    items: [['2', '2', '2', 'p'], ['7', '7', '7', 'p'], ['13', '13', '13', 'p'], ['19', '19', '19', 'p'], ['23', '23', '23', 'p'], ['29', '29', '29', 'p'],
      ['9', '9', '9', 'c'], ['15', '15', '15', 'c'], ['21', '21', '21', 'c'], ['27', '27', '27', 'c'], ['35', '35', '35', 'c'], ['49', '49', '49', 'c']],
    hint: ['Un primer només es pot dividir per 1 i per ell mateix.', 'A prime can only be divided by 1 and itself.'] };
  P['m6-eq'] = { k: 'quiz', items: [
    ['x + 7 = 15. Quant val x?', 'x + 7 = 15. What is x?', ['8', '8'], [['22', '22'], ['7', '7'], ['9', '9']], '🔣'],
    ['3 × x = 21. Quant val x?', '3 × x = 21. What is x?', ['7', '7'], [['18', '18'], ['63', '63'], ['6', '6']], '🔣'],
    ['x − 12 = 30. Quant val x?', 'x − 12 = 30. What is x?', ['42', '42'], [['18', '18'], ['32', '32'], ['40', '40']], '🔣'],
    ['x ÷ 4 = 9. Quant val x?', 'x ÷ 4 = 9. What is x?', ['36', '36'], [['13', '13'], ['5', '5'], ['32', '32']], '🔣'],
    ['2 × x + 1 = 11. Quant val x?', '2 × x + 1 = 11. What is x?', ['5', '5'], [['6', '6'], ['10', '10'], ['4', '4']], '🔣'],
    ['Pensa un número, multiplica\'l per 2 i suma 3: dona 17. Quin era?', 'Think of a number, double it and add 3: you get 17. What was it?', ['7', '7'], [['10', '10'], ['8', '8'], ['14', '14']], '🤔'],
  ] };
  P['m6-ops'] = { k: 'quiz', items: [
    ['3 + 4 × 2 =', '3 + 4 × 2 =', ['11', '11'], [['14', '14'], ['10', '10'], ['9', '9']], '🧮', ['Primer les multiplicacions, després les sumes.', 'Multiply first, then add.']],
    ['(3 + 4) × 2 =', '(3 + 4) × 2 =', ['14', '14'], [['11', '11'], ['10', '10'], ['24', '24']], '🧮', ['Primer el que hi ha entre parèntesis.', 'Parentheses first.']],
    ['20 − 6 ÷ 2 =', '20 − 6 ÷ 2 =', ['17', '17'], [['7', '7'], ['14', '14'], ['16', '16']], '🧮'],
    ['2 × (10 − 4) + 1 =', '2 × (10 − 4) + 1 =', ['13', '13'], [['17', '17'], ['12', '12'], ['21', '21']], '🧮'],
    ['18 ÷ (2 + 1) × 2 =', '18 ÷ (2 + 1) × 2 =', ['12', '12'], [['3', '3'], ['6', '6'], ['18', '18']], '🧮'],
    ['5² − 5 =', '5² − 5 =', ['20', '20'], [['5', '5'], ['0', '0'], ['15', '15']], '🧮'],
  ] };

  P['r6-argument'] = { k: 'quiz', ca: true, items: [
    ['Quina frase és un argument per defensar l\'ús de la bicicleta?', '', ['Contamina menys i és bo per a la salut.', ''], [['La bici és verda.', ''], ['Ahir vaig anar en bici.', '']], '🚲'],
    ['Quina és una opinió, i no un fet?', '', ['La pizza és el menjar més bo del món.', ''], [['Barcelona és a Catalunya.', ''], ['L\'aigua bull a 100 graus.', '']], '🍕'],
    ['Quin connector introdueix una conclusió?', '', ['per tant', ''], [['en canvi', ''], ['a més', ''], ['per exemple', '']], '➡️'],
    ['Quin connector introdueix una idea contrària?', '', ['en canvi', ''], [['per tant', ''], ['a més a més', ''], ['és a dir', '']], '↔️'],
    ['En un text argumentatiu, què posem al final?', '', ['una conclusió', ''], [['els personatges', ''], ['una recepta', ''], ['un diàleg', '']], '🏁'],
  ] };
  P['r6-wordclass'] = { k: 'sort', wca: true, q: ['Quina classe de paraula és?', 'What kind of word is it?'],
    bins: [['n', '🏷️', 'Nom', 'Noun'], ['a', '🎨', 'Adjectiu', 'Adjective'], ['v', '🏃', 'Verb', 'Verb'], ['d', '⏱️', 'Adverbi', 'Adverb']],
    items: [['', 'muntanya', 'muntanya', 'n'], ['', 'llibertat', 'llibertat', 'n'], ['', 'enorme', 'enorme', 'a'], ['', 'valenta', 'valenta', 'a'], ['', 'escriure', 'escriure', 'v'], ['', 'somiàvem', 'somiàvem', 'v'],
      ['', 'ràpidament', 'ràpidament', 'd'], ['', 'demà', 'demà', 'd'], ['', 'amistat', 'amistat', 'n'], ['', 'trist', 'trist', 'a'], ['', 'córrer', 'córrer', 'v'], ['', 'sempre', 'sempre', 'd']] };
  P['r6-authors'] = { k: 'quiz', ca: true, items: [
    ['Qui va escriure «Mecanoscrit del segon origen»?', '', ['Manuel de Pedrolo', ''], [['Mercè Rodoreda', ''], ['Jacint Verdaguer', '']], '📘'],
    ['Qui va escriure el poema «Canigó»?', '', ['Jacint Verdaguer', ''], [['Joan Salvat-Papasseit', ''], ['Miquel Martí i Pol', '']], '🏔️'],
    ['Qui va escriure «La plaça del Diamant»?', '', ['Mercè Rodoreda', ''], [['Montserrat Roig', ''], ['Maria Barbal', '']], '💎'],
    ['Quin rei va deixar escrita la seva vida al «Llibre dels fets»?', '', ['Jaume I', ''], [['Pere el Gran', ''], ['Guifré el Pilós', '']], '👑'],
    ['Qui va escriure «Tirant lo Blanc»?', '', ['Joanot Martorell', ''], [['Ramon Llull', ''], ['Ausiàs March', '']], '⚔️'],
  ] };
  P['r6-press'] = { k: 'quiz', ca: true, items: [
    ['Com es diu el títol gran d\'una notícia?', '', ['titular', ''], [['peu de foto', ''], ['índex', ''], ['portada', '']], '📰'],
    ['Quines preguntes ha de respondre una notícia?', '', ['qui, què, quan, on, com i per què', ''], [['només qui', ''], ['cap', ''], ['només quan', '']], '❓'],
    ['Un article d\'opinió...', '', ['explica què pensa l\'autor', ''], [['només dona dades', ''], ['és una recepta', ''], ['és un conte', '']], '💭'],
    ['La primera pàgina d\'un diari es diu...', '', ['portada', ''], [['contraportada', ''], ['índex', ''], ['editorial', '']], '🗞️'],
    ['Una entrevista està formada per...', '', ['preguntes i respostes', ''], [['versos i rimes', ''], ['ingredients', ''], ['capítols', '']], '🎙️'],
  ] };
  P['r6-figures2'] = { k: 'quiz', ca: true, items: [
    ['«Els teus ulls són dos estels.» Quin recurs és?', '', ['metàfora', ''], [['comparació', ''], ['personificació', ''], ['hipèrbole', '']], '✨'],
    ['«Corre com un llamp.» Quin recurs és?', '', ['comparació', ''], [['metàfora', ''], ['personificació', ''], ['onomatopeia', '']], '⚡'],
    ['«El vent xiuxiuejava secrets als arbres.» Quin recurs és?', '', ['personificació', ''], [['comparació', ''], ['hipèrbole', ''], ['rima', '']], '🌬️'],
    ['«T\'ho he dit un milió de vegades!» Quin recurs és?', '', ['hipèrbole', ''], [['metàfora', ''], ['personificació', ''], ['comparació', '']], '🗯️'],
    ['«Patapam! Va caure la torre.» Quina paraula és una onomatopeia?', '', ['Patapam', ''], [['torre', ''], ['caure', ''], ['va', '']], '💥'],
  ] };

  P['sc6-reprod'] = { k: 'quiz', items: [
    ['Els animals que neixen d\'un ou són...', 'Animals that hatch from eggs are...', ['ovípars', 'oviparous'], [['vivípars', 'viviparous'], ['herbívors', 'herbivores']], '🥚'],
    ['Els animals que es desenvolupen dins la mare són...', 'Animals that develop inside the mother are...', ['vivípars', 'viviparous'], [['ovípars', 'oviparous'], ['invertebrats', 'invertebrates']], '🐄'],
    ['Com es reprodueixen moltes plantes amb flor?', 'How do many flowering plants reproduce?', ['amb llavors', 'with seeds'], [['amb ous', 'with eggs'], ['amb plomes', 'with feathers']], '🌸'],
    ['Què és la pol·linització?', 'What is pollination?', ['portar pol·len d\'una flor a una altra', 'carrying pollen from flower to flower'], [['regar una planta', 'watering a plant'], ['tallar flors', 'cutting flowers']], '🐝'],
    ['La transformació de capgròs a granota es diu...', 'The change from tadpole to frog is called...', ['metamorfosi', 'metamorphosis'], [['fotosíntesi', 'photosynthesis'], ['evaporació', 'evaporation']], '🐸'],
  ] };
  P['sc6-climate'] = { k: 'quiz', items: [
    ['Quin gas, en excés, escalfa el planeta?', 'Which gas, in excess, warms the planet?', ['el diòxid de carboni (CO₂)', 'carbon dioxide (CO₂)'], [['l\'oxigen', 'oxygen'], ['l\'heli', 'helium']], '🌡️'],
    ['Quina acció ajuda a reduir el canvi climàtic?', 'Which action helps reduce climate change?', ['anar a peu o en transport públic', 'walking or taking public transport'], [['deixar els llums encesos', 'leaving lights on'], ['llençar menjar', 'wasting food']], '🚶'],
    ['Què passa amb el gel dels pols quan el planeta s\'escalfa?', 'What happens to polar ice when the planet warms?', ['es fon', 'it melts'], [['creix', 'it grows'], ['es torna blau', 'it turns blue']], '🧊'],
    ['L\'efecte hivernacle és...', 'The greenhouse effect is...', ['quan uns gasos atrapen la calor a l\'atmosfera', 'gases trapping heat in the atmosphere'], [['un tipus de planta', 'a type of plant'], ['una estació de l\'any', 'a season']], '🏡'],
    ['Quina energia no fa fum?', 'Which energy makes no smoke?', ['la solar', 'solar'], [['el carbó', 'coal'], ['el petroli', 'oil']], '☀️'],
  ] };
  P['sc6-matter'] = { k: 'quiz', items: [
    ['Tota la matèria està feta de partícules molt petites anomenades...', 'All matter is made of tiny particles called...', ['àtoms', 'atoms'], [['cèl·lules', 'cells'], ['grans', 'grains']], '⚛️'],
    ['Quina propietat mesura quanta matèria té un objecte?', 'Which property measures how much matter an object has?', ['la massa', 'mass'], [['el color', 'color'], ['la forma', 'shape']], '⚖️'],
    ['Per què el gel sura a l\'aigua?', 'Why does ice float on water?', ['perquè és menys dens', 'because it is less dense'], [['perquè és fred', 'because it is cold'], ['perquè és blanc', 'because it is white']], '🧊'],
    ['Quan el ferro s\'oxida i fa rovell, és un canvi...', 'When iron rusts, it is a... change', ['químic', 'chemical'], [['físic', 'physical'], ['de lloc', 'of place']], '🔩'],
    ['Quan trenquem un paper a trossos, és un canvi...', 'When we tear paper into pieces, it is a... change', ['físic', 'physical'], [['químic', 'chemical'], ['nuclear', 'nuclear']], '📄'],
  ] };
  P['sc6-scientists'] = { k: 'pairs', q: ['Uneix cada científic amb el seu descobriment.', 'Match each scientist with their discovery.'],
    items: [['🍎', 'Isaac Newton', 'Isaac Newton', '⬇️', 'la gravetat', 'gravity'], ['☢️', 'Marie Curie', 'Marie Curie', '⚛️', 'la radioactivitat', 'radioactivity'],
      ['🔭', 'Galileu', 'Galileo', '🪐', 'les llunes de Júpiter', 'Jupiter\'s moons'], ['🐢', 'Charles Darwin', 'Charles Darwin', '🦎', 'l\'evolució de les espècies', 'evolution'],
      ['🧠', 'Santiago Ramón y Cajal', 'Santiago Ramón y Cajal', '🔬', 'les neurones', 'neurons']] };
  P['sc6-tech'] = { k: 'quiz', items: [
    ['Què fa una placa solar?', 'What does a solar panel do?', ['transforma la llum en electricitat', 'turns light into electricity'], [['fa ombra', 'makes shade'], ['escalfa la sopa', 'heats soup']], '🔆'],
    ['Quin material és un bon conductor de l\'electricitat?', 'Which material is a good conductor of electricity?', ['el coure', 'copper'], [['la fusta', 'wood'], ['el plàstic', 'plastic']], '🔌'],
    ['Per què els cables tenen una capa de plàstic?', 'Why do wires have a plastic coating?', ['perquè el plàstic és aïllant', 'because plastic is an insulator'], [['per fer-los bonics', 'to make them pretty'], ['perquè pesin més', 'to make them heavier']], '🧵'],
    ['Què és un satèl·lit artificial?', 'What is an artificial satellite?', ['un aparell que gira al voltant de la Terra', 'a device orbiting Earth'], [['una estrella', 'a star'], ['un planeta', 'a planet']], '🛰️'],
    ['Per a què serveix un microscopi?', 'What is a microscope for?', ['veure coses molt petites', 'seeing very small things'], [['veure planetes', 'seeing planets'], ['escoltar sons', 'hearing sounds']], '🔬'],
  ] };

  P['so6-democ'] = { k: 'quiz', items: [
    ['Què és una democràcia?', 'What is a democracy?', ['un sistema on el poble escull els governants', 'a system where people choose their leaders'], [['un sistema on mana una sola persona per sempre', 'one person rules forever'], ['un tipus d\'impost', 'a kind of tax']], '🗳️'],
    ['Quins són els tres poders de l\'Estat?', 'What are the three branches of government?', ['legislatiu, executiu i judicial', 'legislative, executive and judicial'], [['rei, reina i príncep', 'king, queen and prince'], ['nord, sud i est', 'north, south and east']], '⚖️'],
    ['Qui fa les lleis a Catalunya?', 'Who makes the laws in Catalonia?', ['el Parlament', 'the Parliament'], [['els jutges', 'the judges'], ['la policia', 'the police']], '🏛️'],
    ['Quins jutgen si s\'ha complert la llei?', 'Who judges whether the law was followed?', ['els jutges i tribunals', 'judges and courts'], [['els mestres', 'teachers'], ['els metges', 'doctors']], '👩‍⚖️'],
    ['Quin document recull els drets de totes les persones del món (1948)?', 'Which document lists the rights of all people (1948)?', ['la Declaració Universal dels Drets Humans', 'the Universal Declaration of Human Rights'], [['el Llibre dels fets', 'the Book of Deeds'], ['la Constitució de 1978', 'the 1978 Constitution']], '🌐'],
  ] };
  P['so6-20c'] = { k: 'quiz', items: [
    ['Entre 1936 i 1939 hi va haver a Espanya...', 'Between 1936 and 1939 Spain had...', ['la Guerra Civil', 'the Civil War'], [['els Jocs Olímpics', 'the Olympics'], ['la Revolució Industrial', 'the Industrial Revolution']], '🕊️'],
    ['Després de la Guerra Civil, va governar el dictador...', 'After the Civil War, the dictator who ruled was...', ['Franco', 'Franco'], [['Macià', 'Macià'], ['Colom', 'Columbus']], '⛓️'],
    ['En quin any es va aprovar la Constitució espanyola actual?', 'In what year was the current Spanish Constitution approved?', ['1978', '1978'], [['1714', '1714'], ['1492', '1492'], ['2000', '2000']], '📜'],
    ['En quin any va arribar l\'ésser humà a la Lluna?', 'In what year did humans land on the Moon?', ['1969', '1969'], [['1939', '1939'], ['1992', '1992'], ['2001', '2001']], '🌕'],
    ['Quin invent del segle XX ens connecta a tot el món?', 'Which 20th-century invention connects the whole world?', ['internet', 'the internet'], [['la roda', 'the wheel'], ['la impremta', 'the printing press']], '🌐'],
  ] };
  P['so6-eu'] = { k: 'quiz', items: [
    ['Quants estels té la bandera de la Unió Europea?', 'How many stars are on the EU flag?', ['12', '12'], [['27', '27'], ['50', '50'], ['10', '10']], '🇪🇺'],
    ['On és el Parlament Europeu (una de les seus)?', 'Where is the European Parliament (one of its seats)?', ['Estrasburg', 'Strasbourg'], [['Madrid', 'Madrid'], ['Londres', 'London']], '🏛️'],
    ['Quin d\'aquests països NO és de la Unió Europea?', 'Which of these countries is NOT in the EU?', ['Suïssa', 'Switzerland'], [['França', 'France'], ['Itàlia', 'Italy'], ['Portugal', 'Portugal']], '🏔️'],
    ['Quin és el riu més llarg d\'Europa occidental que passa per Viena i Budapest?', 'Which long river flows through Vienna and Budapest?', ['el Danubi', 'the Danube'], [['el Sena', 'the Seine'], ['l\'Ebre', 'the Ebro']], '🏞️'],
    ['Quina és la muntanya més alta dels Alps?', 'What is the highest mountain in the Alps?', ['el Mont Blanc', 'Mont Blanc'], [['l\'Everest', 'Everest'], ['el Montseny', 'Montseny']], '🏔️'],
  ] };
  P['so6-sdg'] = { k: 'sort', q: ['Ajuda o perjudica el planeta i les persones?', 'Does it help or harm the planet and people?'],
    bins: [['g', '🌱', 'Ajuda', 'Helps'], ['b', '⚠️', 'Perjudica', 'Harms']],
    items: [['🚰', 'tancar l\'aixeta', 'turn off the tap', 'g'], ['🛍️', 'bossa reutilitzable', 'reusable bag', 'g'], ['🥕', 'menjar de proximitat', 'local food', 'g'], ['🤝', 'igualtat d\'oportunitats', 'equal opportunities', 'g'], ['📚', 'escola per a tothom', 'school for all', 'g'],
      ['🗑️', 'llençar plàstic al mar', 'dump plastic in the sea', 'b'], ['🔥', 'cremar boscos', 'burn forests', 'b'], ['💡', 'llums encesos sense ningú', 'lights on with no one', 'b'], ['🚗', 'cotxe per a trajectes curts', 'car for short trips', 'b']] };
  P['so6-maps'] = { k: 'quiz', items: [
    ['Les línies imaginàries horitzontals de la Terra es diuen...', 'Earth\'s imaginary horizontal lines are...', ['paral·lels', 'parallels'], [['meridians', 'meridians'], ['fronteres', 'borders']], '🌐'],
    ['El paral·lel que divideix la Terra en dues meitats és...', 'The parallel dividing Earth in half is the...', ['l\'equador', 'equator'], [['el meridià de Greenwich', 'Greenwich meridian'], ['el pol nord', 'north pole']], '🌍'],
    ['Les línies que van de pol a pol són...', 'Lines going from pole to pole are...', ['meridians', 'meridians'], [['paral·lels', 'parallels'], ['tròpics', 'tropics']], '🧭'],
    ['La distància a l\'equador es mesura amb la...', 'Distance from the equator is measured as...', ['latitud', 'latitude'], [['longitud', 'longitude'], ['altitud', 'altitude']], '📍'],
    ['L\'altura sobre el nivell del mar és l\'...', 'Height above sea level is...', ['altitud', 'altitude'], [['latitud', 'latitude'], ['amplitud', 'amplitude']], '⛰️'],
  ] };
  P['so6-art-hist'] = { k: 'sort', q: ['De quina època és?', 'Which era is it from?'],
    bins: [['a', '🏺', 'Antiguitat', 'Ancient'], ['m', '🏰', 'Edat mitjana', 'Middle Ages'], ['c', '🏙️', 'Edat contemporània', 'Modern era']],
    items: [['🏛️', 'amfiteatre romà', 'Roman amphitheater', 'a'], ['🏺', 'àmfora grega', 'Greek amphora', 'a'], ['🗿', 'piràmides d\'Egipte', 'Egyptian pyramids', 'a'],
      ['🏰', 'castell feudal', 'feudal castle', 'm'], ['⛪', 'monestir romànic', 'Romanesque monastery', 'm'], ['🛡️', 'armadura de cavaller', 'knight\'s armor', 'm'],
      ['🚀', 'coet espacial', 'space rocket', 'c'], ['💻', 'ordinador', 'computer', 'c'], ['🚂', 'locomotora de vapor', 'steam locomotive', 'c']] };

  P['ro6-bits'] = { k: 'quiz', items: [
    ['En binari només fem servir els dígits...', 'Binary uses only the digits...', ['0 i 1', '0 and 1'], [['de 0 a 9', '0 to 9'], ['1 i 2', '1 and 2']], '💻'],
    ['Quin número decimal és 101 en binari?', 'What decimal number is binary 101?', ['5', '5'], [['101', '101'], ['3', '3'], ['6', '6']], '🔢'],
    ['Quin número decimal és 1000 en binari?', 'What decimal number is binary 1000?', ['8', '8'], [['1000', '1000'], ['4', '4'], ['16', '16']], '🔢'],
    ['Com s\'escriu 3 en binari?', 'How do you write 3 in binary?', ['11', '11'], [['3', '3'], ['101', '101'], ['10', '10']], '🔢'],
    ['Un bit és...', 'A bit is...', ['un 0 o un 1', 'a 0 or a 1'], [['un tros de pa', 'a piece of bread'], ['un programa', 'a program']], '⚡'],
    ['Quants bits té un byte?', 'How many bits are in a byte?', ['8', '8'], [['2', '2'], ['10', '10'], ['100', '100']], '📦'],
  ] };
  P['ro6-ai'] = { k: 'quiz', items: [
    ['Què és la intel·ligència artificial?', 'What is artificial intelligence?', ['programes que aprenen de dades per fer tasques', 'programs that learn from data to do tasks'], [['un robot que té sentiments', 'a robot with feelings'], ['un ordinador màgic', 'a magic computer']], '🤖'],
    ['Una IA pot equivocar-se?', 'Can an AI make mistakes?', ['Sí, per això cal comprovar el que diu', 'Yes, so we should check what it says'], [['No, mai', 'No, never']], '⚠️'],
    ['Per aprendre a reconèixer gats, una IA necessita...', 'To learn to recognize cats, an AI needs...', ['moltes fotos de gats', 'lots of cat photos'], [['un gat de veritat a dins', 'a real cat inside'], ['menjar de gat', 'cat food']], '🐱'],
    ['És bo donar dades personals a qualsevol aplicació?', 'Is it good to give personal data to any app?', ['No, cal protegir la privacitat', 'No, we must protect our privacy'], [['Sí, sempre', 'Yes, always']], '🔒'],
    ['Quin d\'aquests exemples fa servir IA?', 'Which of these examples uses AI?', ['un traductor automàtic', 'an automatic translator'], [['un llapis', 'a pencil'], ['una bicicleta', 'a bicycle']], '🌐'],
  ] };
  P['ro6-logic'] = { k: 'quiz', items: [
    ['A I B és cert només si...', 'A AND B is true only if...', ['A i B són certs', 'both A and B are true'], [['un dels dos és cert', 'one of them is true'], ['tots dos són falsos', 'both are false']], '🔀'],
    ['A O B és cert si...', 'A OR B is true if...', ['almenys un és cert', 'at least one is true'], [['tots dos són falsos', 'both are false'], ['mai', 'never']], '🔀'],
    ['NO cert és...', 'NOT true is...', ['fals', 'false'], [['cert', 'true'], ['tots dos', 'both']], '🔀'],
    ['«Té 10 anys» I «fa 5è». En Pol té 10 anys però fa 4t. La condició és...', '"Is 10" AND "is in 5th grade". Pol is 10 but in 4th. The condition is...', ['falsa', 'false'], [['certa', 'true']], '🧒'],
    ['«Plou» O «fa vent». No plou però fa vent. La condició és...', '"It rains" OR "it is windy". No rain but windy. The condition is...', ['certa', 'true'], [['falsa', 'false']], '🌬️'],
  ] };
  P['ro6-data'] = { k: 'quiz', items: [
    ['Per ordenar una llista de números de petit a gran, un ordinador fa servir...', 'To sort numbers from small to big, a computer uses...', ['un algorisme d\'ordenació', 'a sorting algorithm'], [['un ratolí', 'a mouse'], ['una impressora', 'a printer']], '📊'],
    ['Per trobar un nom en una llista ordenada, és més ràpid...', 'To find a name in a sorted list, it is faster to...', ['mirar al mig i descartar mitja llista', 'check the middle and discard half'], [['mirar-los tots un per un des del final', 'check every one from the end']], '🔎'],
    ['Un full de càlcul serveix per...', 'A spreadsheet is used to...', ['organitzar dades en files i columnes', 'organize data in rows and columns'], [['dibuixar', 'draw'], ['escoltar música', 'listen to music']], '📈'],
    ['En un full de càlcul, la casella B3 és...', 'In a spreadsheet, cell B3 is...', ['columna B, fila 3', 'column B, row 3'], [['columna 3, fila B', 'column 3, row B'], ['la tercera pàgina', 'the third page']], '🔲'],
    ['Quin gràfic és millor per mostrar parts d\'un total?', 'Which chart is best for showing parts of a whole?', ['el de sectors (pastís)', 'a pie chart'], [['el de línies', 'a line chart'], ['cap', 'none']], '🥧'],
  ] };
  P['ro6-robots'] = { k: 'pairs', q: ['Uneix cada robot amb la seva feina.', 'Match each robot with its job.'],
    items: [['🤖', 'robot aspirador', 'robot vacuum', '🧹', 'neteja el terra', 'cleans the floor'], ['🦾', 'braç robòtic', 'robotic arm', '🏭', 'munta cotxes a la fàbrica', 'builds cars in factories'],
      ['🚙', 'robot explorador', 'rover', '🔴', 'explora Mart', 'explores Mars'], ['🚁', 'dron', 'drone', '📷', 'fa fotos des de l\'aire', 'takes aerial photos'], ['🏥', 'robot quirúrgic', 'surgical robot', '🩺', 'ajuda els cirurgians', 'helps surgeons']] };

  P['ar6-cinema'] = { k: 'quiz', items: [
    ['Qui dirigeix una pel·lícula?', 'Who directs a movie?', ['el director o directora', 'the director'], [['el càmera', 'the camera operator'], ['l\'espectador', 'the viewer']], '🎬'],
    ['Com es diu el text amb tots els diàlegs i escenes d\'una pel·lícula?', 'What is the text with all the dialogue and scenes of a movie?', ['guió', 'screenplay'], [['cartell', 'poster'], ['tràiler', 'trailer']], '📜'],
    ['Un vídeo curt per anunciar una pel·lícula és el...', 'A short video advertising a movie is the...', ['tràiler', 'trailer'], [['guió', 'screenplay'], ['càsting', 'casting']], '🎞️'],
    ['La música que acompanya una pel·lícula es diu...', 'The music in a movie is the...', ['banda sonora', 'soundtrack'], [['tràiler', 'trailer'], ['muntatge', 'editing']], '🎵'],
    ['Ajuntar i ordenar els trossos filmats es diu...', 'Joining and ordering filmed clips is called...', ['muntatge', 'editing'], [['rodatge', 'shooting'], ['estrena', 'premiere']], '✂️'],
  ] };
  P['ar6-architects'] = { k: 'quiz', items: [
    ['Quin arquitecte va fer la Casa Batlló i la Pedrera?', 'Which architect made Casa Batlló and La Pedrera?', ['Antoni Gaudí', 'Antoni Gaudí'], [['Lluís Domènech i Montaner', 'Lluís Domènech i Montaner'], ['Josep Puig i Cadafalch', 'Josep Puig i Cadafalch']], '🦎'],
    ['Qui va fer el Palau de la Música Catalana i l\'Hospital de Sant Pau?', 'Who made the Palau de la Música and Sant Pau Hospital?', ['Lluís Domènech i Montaner', 'Lluís Domènech i Montaner'], [['Gaudí', 'Gaudí'], ['Miró', 'Miró']], '🏥'],
    ['La torre Eiffel és feta sobretot de...', 'The Eiffel Tower is mostly made of...', ['ferro', 'iron'], [['fusta', 'wood'], ['vidre', 'glass']], '🗼'],
    ['Quina forma tenen les columnes dels temples grecs?', 'What shape are Greek temple columns?', ['cilíndrica', 'cylindrical'], [['cúbica', 'cubic'], ['esfèrica', 'spherical']], '🏛️'],
    ['Com es diu l\'arquitectura que respecta el medi ambient?', 'What is environmentally friendly architecture called?', ['sostenible', 'sustainable'], [['gòtica', 'Gothic'], ['barroca', 'Baroque']], '🌿'],
  ] };
  P['ar6-genres'] = { k: 'sort', q: ['Música clàssica o moderna?', 'Classical or modern music?'],
    bins: [['c', '🎻', 'Clàssica', 'Classical'], ['m', '🎸', 'Moderna', 'Modern']],
    items: [['🎼', 'simfonia', 'symphony', 'c'], ['🎭', 'òpera', 'opera', 'c'], ['🎹', 'sonata', 'sonata', 'c'], ['🎻', 'concert per a violí', 'violin concerto', 'c'],
      ['🎸', 'rock', 'rock', 'm'], ['🎤', 'rap', 'rap', 'm'], ['🎷', 'jazz', 'jazz', 'm'], ['🎧', 'electrònica', 'electronic', 'm'], ['🪩', 'pop', 'pop', 'm']] };
  P['ar6-dance'] = { k: 'quiz', items: [
    ['Quina dansa es balla de puntetes amb sabatilles especials?', 'Which dance is done on tiptoe with special shoes?', ['el ballet', 'ballet'], [['la sardana', 'sardana'], ['el hip-hop', 'hip-hop']], '🩰'],
    ['Quina dansa catalana es balla en grup fent salts i passos curts i llargs?', 'Which Catalan dance is done in a circle with short and long steps?', ['la sardana', 'the sardana'], [['el tango', 'the tango'], ['el vals', 'the waltz']], '⭕'],
    ['Com es diuen les torres humanes catalanes?', 'What are Catalan human towers called?', ['castells', 'castells'], [['gegants', 'giants'], ['capgrossos', 'big-heads']], '🧗'],
    ['La persona que crea els passos d\'un ball es diu...', 'The person who creates dance steps is the...', ['coreògraf', 'choreographer'], [['compositor', 'composer'], ['escenògraf', 'set designer']], '💃'],
    ['El ball de bastons és un ball...', 'The stick dance is a... dance', ['tradicional', 'traditional'], [['de saló modern', 'modern ballroom'], ['de ballet', 'ballet']], '🥢'],
  ] };
  P['ar6-project'] = { k: 'order', icon: '🎨', items: [
    { ca: 'Fem una exposició d\'art a l\'escola', en: 'Putting on a school art show', s: [['💡', 'triar el tema', 'choose the theme'], ['✏️', 'fer esbossos', 'make sketches'], ['🎨', 'crear les obres', 'create the artworks'], ['🖼️', 'penjar-les i posar-hi el títol', 'hang and label them'], ['👨‍👩‍👧', 'convidar les famílies', 'invite families']] },
    { ca: 'Fem un curtmetratge', en: 'Making a short film', s: [['📜', 'escriure el guió', 'write the script'], ['🗂️', 'fer el guió il·lustrat', 'make a storyboard'], ['🎥', 'gravar', 'film'], ['✂️', 'fer el muntatge', 'edit'], ['🍿', 'estrenar-lo', 'premiere it']] },
  ] };
})();
