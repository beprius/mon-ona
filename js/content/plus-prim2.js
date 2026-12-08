/* Parades noves de 3r i 4t (v2.11): 5 per món i curs. Mateix format que plus-inf.js i plus-prim.js.
 * Textos parlats sense el verb «voler». Anglès americà. */
(function () {
  'use strict';
  const OM = window.OM;
  const P = OM.content.plus = OM.content.plus || {};

  /* ======================= 3r ======================= */
  P['e3-there'] = { k: 'quiz', en: true, items: [
    ['', 'There ___ a cat on the roof.', ['', 'is'], [['', 'are'], ['', 'am'], ['', 'be']], '🐱'],
    ['', 'There ___ three apples in the bowl.', ['', 'are'], [['', 'is'], ['', 'am'], ['', 'has']], '🍎'],
    ['', 'There ___ a lot of stars tonight.', ['', 'are'], [['', 'is'], ['', 'be'], ['', 'am']], '✨'],
    ['', 'Is there ___ milk in the fridge?', ['', 'any'], [['', 'a'], ['', 'many'], ['', 'an']], '🥛'],
    ['', 'There ___ a big tree in my yard.', ['', 'is'], [['', 'are'], ['', 'have'], ['', 'am']], '🌳'],
    ['', 'There aren\'t ___ cookies left.', ['', 'any'], [['', 'some'], ['', 'a'], ['', 'one']], '🍪'],
  ] };
  P['e3-prep'] = { k: 'pic', items: [
    ['🐱📦', 'On és el gat? Escolta-ho en anglès.', 'Where is the cat?', ['📦⬆️', 'a sobre', 'on the box'], [['📦⬇️', 'a sota', 'under the box'], ['📦➡️', 'al costat', 'next to the box'], ['📦⬛', 'a dins', 'in the box']]],
    ['🐶🛏️', 'On és el gos? Escolta-ho en anglès.', 'Where is the dog?', ['🛏️⬇️', 'sota el llit', 'under the bed'], [['🛏️⬆️', 'sobre el llit', 'on the bed'], ['🛏️⬅️', 'darrere el llit', 'behind the bed']]],
    ['⚽🪑', 'On és la pilota? Escolta-ho en anglès.', 'Where is the ball?', ['🪑➡️', 'al costat de la cadira', 'next to the chair'], [['🪑⬆️', 'sobre la cadira', 'on the chair'], ['🪑⬇️', 'sota la cadira', 'under the chair']]],
    ['🐦🌳', 'On és l\'ocell? Escolta-ho en anglès.', 'Where is the bird?', ['🌳⬛', 'dins l\'arbre', 'in the tree'], [['🌳⬇️', 'sota l\'arbre', 'under the tree'], ['🌳➡️', 'al costat de l\'arbre', 'next to the tree']]],
    ['🧒🏠', 'On és el nen? Escolta-ho en anglès.', 'Where is the boy?', ['🏠⬅️', 'davant de la casa', 'in front of the house'], [['🏠⬛', 'dins la casa', 'in the house'], ['🏠⬆️', 'dalt de la casa', 'on the house']]],
  ], en: true };
  P['e3-routine'] = { k: 'order', icon: '⏰', en: true, items: [
    { ca: 'El matí', en: 'My morning', s: [['⏰', 'em desperto', 'wake up'], ['🚿', 'em dutxo', 'take a shower'], ['👕', 'em vesteixo', 'get dressed'], ['🥣', 'esmorzo', 'have breakfast'], ['🚌', 'vaig a l\'escola', 'go to school']] },
    { ca: 'El vespre', en: 'My evening', s: [['🏠', 'arribo a casa', 'get home'], ['📚', 'faig els deures', 'do homework'], ['🍝', 'sopo', 'have dinner'], ['🪥', 'em rento les dents', 'brush my teeth'], ['😴', 'me\'n vaig a dormir', 'go to bed']] },
  ] };
  P['e3-weather'] = { k: 'quiz', en: true, items: [
    ['', 'It is ___ today. Take your umbrella!', ['', 'rainy'], [['', 'sunny'], ['', 'hot'], ['', 'dry']], '🌧️'],
    ['', 'In winter it is ___.', ['', 'cold'], [['', 'hot'], ['', 'sunny and hot'], ['', 'warm']], '❄️'],
    ['', 'Put on sunscreen. It is very ___.', ['', 'sunny'], [['', 'snowy'], ['', 'foggy'], ['', 'cloudy']], '☀️'],
    ['', 'Hold your hat! It is very ___.', ['', 'windy'], [['', 'rainy'], ['', 'snowy'], ['', 'hot']], '🌬️'],
    ['', 'Let\'s build a snowman. It is ___.', ['', 'snowy'], [['', 'sunny'], ['', 'windy'], ['', 'rainy']], '⛄'],
    ['', 'Which season comes after spring?', ['', 'summer'], [['', 'winter'], ['', 'fall'], ['', 'spring']], '🏖️'],
  ] };
  P['e3-have'] = { k: 'quiz', en: true, items: [
    ['', 'I ___ a dog.', ['', 'have'], [['', 'has'], ['', 'am'], ['', 'is']], '🐶'],
    ['', 'She ___ long hair.', ['', 'has'], [['', 'have'], ['', 'are'], ['', 'is']], '👧'],
    ['', 'They ___ two cats.', ['', 'have'], [['', 'has'], ['', 'is'], ['', 'am']], '🐱'],
    ['', 'He ___ got a new bike.', ['', 'has'], [['', 'have'], ['', 'is'], ['', 'are']], '🚲'],
    ['', '___ you have a sister?', ['', 'Do'], [['', 'Does'], ['', 'Are'], ['', 'Is']], '👭'],
    ['', 'My cat ___ green eyes.', ['', 'has'], [['', 'have'], ['', 'are'], ['', 'am']], '🐈'],
  ] };

  P['m3-probs2'] = { k: 'quiz', items: [
    ['Un autocar porta 48 nens i en baixen 19. Quants en queden?', 'A bus carries 48 kids and 19 get off. How many are left?', ['29', '29'], [['31', '31'], ['67', '67'], ['39', '39']], '🚌'],
    ['Cada capsa té 6 ous. Quants ous hi ha en 7 capses?', 'Each box has 6 eggs. How many eggs in 7 boxes?', ['42', '42'], [['13', '13'], ['36', '36'], ['48', '48']], '🥚'],
    ['Repartim 36 cromos entre 4 amics. Quants en toca a cadascú?', 'We share 36 stickers among 4 friends. How many each?', ['9', '9'], [['8', '8'], ['32', '32'], ['10', '10']], '🃏'],
    ['Una samarreta costa 12 € i uns pantalons 25 €. Quant pago?', 'A T-shirt costs 12 € and pants 25 €. How much do I pay?', ['37 €', '37 €'], [['13 €', '13 €'], ['35 €', '35 €'], ['47 €', '47 €']], '👕'],
    ['En una classe hi ha 25 alumnes. 13 són nenes. Quants nens hi ha?', 'A class has 25 students. 13 are girls. How many boys?', ['12', '12'], [['38', '38'], ['13', '13'], ['11', '11']], '🏫'],
    ['Tinc 100 € i em gasto 45 €. Quant em queda?', 'I have 100 € and spend 45 €. How much is left?', ['55 €', '55 €'], [['65 €', '65 €'], ['145 €', '145 €'], ['45 €', '45 €']], '💶'],
  ], hint: ['Subratlla la pregunta i pensa quina operació cal.', 'Underline the question and think which operation you need.'] };
  P['m3-evenodd'] = { k: 'sort', noText: true, q: ['Parell o senar?', 'Even or odd?'],
    bins: [['e', '👫', 'Parell', 'Even'], ['o', '🧍', 'Senar', 'Odd']],
    items: [['14', '14', '14', 'e'], ['28', '28', '28', 'e'], ['36', '36', '36', 'e'], ['50', '50', '50', 'e'], ['72', '72', '72', 'e'], ['100', '100', '100', 'e'],
      ['9', '9', '9', 'o'], ['17', '17', '17', 'o'], ['33', '33', '33', 'o'], ['45', '45', '45', 'o'], ['81', '81', '81', 'o'], ['99', '99', '99', 'o']] };
  P['m3-geo'] = { k: 'quiz', items: [
    ['Quantes cares té un cub?', 'How many faces does a cube have?', ['6', '6'], [['4', '4'], ['8', '8'], ['12', '12']], '🧊'],
    ['Quantes arestes té un cub?', 'How many edges does a cube have?', ['12', '12'], [['6', '6'], ['8', '8'], ['4', '4']], '🎲'],
    ['Un pentàgon té...', 'A pentagon has...', ['5 costats', '5 sides'], [['6 costats', '6 sides'], ['4 costats', '4 sides'], ['8 costats', '8 sides']], '⬠'],
    ['Quina figura té 8 costats, com el senyal de STOP?', 'Which shape has 8 sides, like a STOP sign?', ['l\'octàgon', 'the octagon'], [['l\'hexàgon', 'the hexagon'], ['el pentàgon', 'the pentagon'], ['el quadrat', 'the square']], '🛑'],
    ['Quin cos geomètric té forma de cucurutxo de gelat?', 'Which solid is shaped like an ice-cream cone?', ['el con', 'the cone'], [['el cilindre', 'the cylinder'], ['l\'esfera', 'the sphere'], ['el cub', 'the cube']], '🍦'],
    ['Una llauna de refresc té forma de...', 'A soda can is shaped like a...', ['cilindre', 'cylinder'], [['con', 'cone'], ['piràmide', 'pyramid'], ['cub', 'cube']], '🥫'],
  ] };
  P['m3-graph'] = { k: 'quiz', items: [
    ['A la gràfica: 🍎🍎🍎🍎 | 🍌🍌 | 🍇🍇🍇. Quina fruita agrada més?', 'In the chart: 🍎🍎🍎🍎 | 🍌🍌 | 🍇🍇🍇. Which fruit is most liked?', ['la poma', 'apple'], [['el plàtan', 'banana'], ['el raïm', 'grapes']], '📊'],
    ['🐶🐶🐶 | 🐱🐱🐱🐱🐱 | 🐟. Quantes mascotes hi ha en total?', '🐶🐶🐶 | 🐱🐱🐱🐱🐱 | 🐟. How many pets in total?', ['9', '9'], [['8', '8'], ['5', '5'], ['10', '10']], '📊'],
    ['☀️☀️☀️☀️☀️ | 🌧️🌧️ | ❄️. Quants dies més de sol que de pluja?', '☀️☀️☀️☀️☀️ | 🌧️🌧️ | ❄️. How many more sunny days than rainy days?', ['3', '3'], [['2', '2'], ['5', '5'], ['7', '7']], '📊'],
    ['⚽⚽⚽⚽ | 🏀🏀🏀🏀 | 🎾🎾. Quins dos esports tenen els mateixos vots?', '⚽⚽⚽⚽ | 🏀🏀🏀🏀 | 🎾🎾. Which two sports have the same votes?', ['futbol i bàsquet', 'soccer and basketball'], [['futbol i tennis', 'soccer and tennis'], ['bàsquet i tennis', 'basketball and tennis']], '📊'],
    ['🚌🚌🚌🚌🚌🚌 | 🚗🚗 | 🚶🚶🚶🚶. Com vénen a l\'escola menys nens?', '🚌🚌🚌🚌🚌🚌 | 🚗🚗 | 🚶🚶🚶🚶. How do the fewest kids get to school?', ['en cotxe', 'by car'], [['en autobús', 'by bus'], ['a peu', 'on foot']], '📊'],
  ] };
  P['m3-mental'] = { k: 'quiz', items: [
    ['Quant fa 25 + 25?', 'What is 25 + 25?', ['50', '50'], [['40', '40'], ['55', '55'], ['45', '45']], '🧠'],
    ['Quant fa 100 − 30?', 'What is 100 − 30?', ['70', '70'], [['60', '60'], ['130', '130'], ['80', '80']], '🧠'],
    ['Quant fa 9 + 9 + 9?', 'What is 9 + 9 + 9?', ['27', '27'], [['18', '18'], ['28', '28'], ['36', '36']], '🧠'],
    ['Quant fa 5 × 8?', 'What is 5 × 8?', ['40', '40'], [['35', '35'], ['13', '13'], ['45', '45']], '🧠'],
    ['Quant és el doble de 35?', 'What is double 35?', ['70', '70'], [['60', '60'], ['37', '37'], ['65', '65']], '🧠'],
    ['Quant és la meitat de 60?', 'What is half of 60?', ['30', '30'], [['20', '20'], ['120', '120'], ['35', '35']], '🧠'],
  ], hint: ['Separa en desenes i unitats.', 'Split into tens and ones.'] };

  P['r3-riddles'] = { k: 'quiz', ca: true, items: [
    ['Sense ales vola, sense boca plora. Què és?', '', ['el núvol', ''], [['l\'ocell', ''], ['el vent', ''], ['l\'avió', '']], '☁️'],
    ['Té llengua i no parla, té ulls i no hi veu: la portes als peus. Què és?', '', ['la sabata', ''], [['el mitjó', ''], ['el gos', ''], ['la patata', '']], '👟'],
    ['Ple de forats i aguanta l\'aigua. Què és?', '', ['l\'esponja', ''], [['el colador', ''], ['la galleda', ''], ['la xarxa', '']], '🧽'],
    ['Com més s\'asseca, més es mulla. Què és?', '', ['la tovallola', ''], [['el sol', ''], ['l\'aigua', ''], ['el paraigua', '']], '🛁'],
    ['Té teclat però no és un piano; té ratolí però no té gat. Què és?', '', ['l\'ordinador', ''], [['la ràdio', ''], ['la tele', ''], ['el rellotge', '']], '💻'],
    ['Té una cara i dues mans, però no té braços. Què és?', '', ['el rellotge', ''], [['la nina', ''], ['el mirall', ''], ['la lluna', '']], '🕰️'],
  ] };
  P['r3-sentence'] = { k: 'quiz', ca: true, items: [
    ['Quina frase està ben ordenada?', '', ['El gat dorm al sofà.', ''], [['Dorm sofà el gat al.', ''], ['Al gat el sofà dorm.', '']], '🐱'],
    ['Quina frase està ben ordenada?', '', ['La Maria llegeix un llibre.', ''], [['Llibre un la Maria llegeix.', ''], ['Llegeix llibre Maria la un.', '']], '📖'],
    ['Quina frase té sentit?', '', ['La lluna surt de nit.', ''], [['La lluna menja de nit.', ''], ['La lluna corre a l\'escola.', '']], '🌙'],
    ['Quina frase té sentit?', '', ['El peix neda al riu.', ''], [['El peix vola al cel.', ''], ['El peix llegeix al riu.', '']], '🐟'],
    ['Quina frase acaba amb el signe correcte?', '', ['On és la meva motxilla?', ''], [['On és la meva motxilla.', ''], ['On és la meva motxilla!', '']], '🎒'],
    ['Quina frase comença bé?', '', ['Avui plou molt.', ''], [['avui plou molt.', ''], ['AVUI plou molt', '']], '🌧️'],
  ] };
  P['r3-antonym'] = { k: 'pairs', text: true, q: ['Uneix cada paraula amb el seu contrari.', 'Match each word with its opposite.'],
    items: [['', 'alt', 'alt', '', 'baix', ''], ['', 'obert', 'obert', '', 'tancat', ''], ['', 'ràpid', 'ràpid', '', 'lent', ''], ['', 'nou', 'nou', '', 'vell', ''], ['', 'dolç', 'dolç', '', 'salat', ''],
      ['', 'entrar', 'entrar', '', 'sortir', ''], ['', 'riure', 'riure', '', 'plorar', ''], ['', 'net', 'net', '', 'brut', '']].map((x) => [x[0], x[1], x[2], '↔️', x[4], x[4]]) };
  P['r3-poem'] = { k: 'quiz', ca: true, items: [
    ['«El gat de la Teresa / s\'ha menjat la ...». Quina paraula rima?', '', ['cirera', ''], [['poma', ''], ['pera', ''], ['taronja', '']], '🍒'],
    ['«Plou i fa sol, / les bruixes es ...».', '', ['pentinen', ''], [['banyen', ''], ['dormen', ''], ['mengen', '']], '🌦️'],
    ['Quina paraula rima amb «cançó»?', '', ['botó', ''], [['cançons', ''], ['camí', ''], ['cadira', '']], '🎵'],
    ['Quina paraula rima amb «estrella»?', '', ['vella', ''], [['ampolla', ''], ['estel', ''], ['llum', '']], '⭐'],
    ['Com es diu cada línia d\'un poema?', '', ['vers', ''], [['paràgraf', ''], ['capítol', ''], ['pàgina', '']], '📜'],
    ['Un grup de versos d\'un poema es diu...', '', ['estrofa', ''], [['frase', ''], ['títol', ''], ['conte', '']], '📝'],
  ] };
  OM.content.catalan.stories.push({ id: 'ca-story-18', lang: 'ca', level: 5, title: 'La biblioteca encantada', cover: '📚', pages: [
    { t: 'Cada dijous, la Nil i en Jan anaven a la biblioteca del barri a buscar llibres.', e: '👧👦📚' },
    { t: 'Un dia van trobar un llibre sense títol, amb les tapes daurades.', e: '📕✨' },
    { t: 'Quan el van obrir, les lletres van començar a ballar i a fer formes d\'animals.', e: '🔤🦒🐘' },
    { t: 'La bibliotecària va somriure: «Aquest llibre només es desperta amb lectors curiosos.»', e: '👩‍🦳😊' },
    { t: 'Des d\'aquell dia, la Nil i en Jan llegeixen cada nit una pàgina màgica.', e: '🌙📖' } ],
    quiz: [{ q: 'Quin dia anaven a la biblioteca?', opts: ['el dijous', 'el diumenge', 'el dilluns'], a: 0 }, { q: 'Com era el llibre?', opts: ['sense títol i amb tapes daurades', 'molt petit i vermell', 'trencat'], a: 0 }, { q: 'Què feien les lletres?', opts: ['ballaven i feien formes d\'animals', 'desapareixien', 'cantaven'], a: 0 }] });

  P['lg3-sudoku'] = { k: 'quiz', items: [
    ['Fila d\'un sudoku petit: 1, 2, ?, 4. Quin número falta?', 'A small sudoku row: 1, 2, ?, 4. Which number is missing?', ['3', '3'], [['1', '1'], ['4', '4'], ['2', '2']], '🔢'],
    ['Fila: 3, ?, 1, 2. Quin número falta (de l\'1 al 4, sense repetir)?', 'Row: 3, ?, 1, 2. Which number is missing (1 to 4, no repeats)?', ['4', '4'], [['3', '3'], ['1', '1'], ['2', '2']], '🔢'],
    ['Columna: 🍎, 🍌, ?, 🍇 (sense repetir). Quina falta?', 'Column: 🍎, 🍌, ?, 🍇 (no repeats). Which is missing?', ['🍐', '🍐'], [['🍎', '🍎'], ['🍌', '🍌'], ['🍇', '🍇']], '🧩'],
    ['Fila: ?, 4, 2, 1. Quin número falta?', 'Row: ?, 4, 2, 1. Which number is missing?', ['3', '3'], [['4', '4'], ['2', '2'], ['5', '5']], '🔢'],
    ['Fila: 2, 1, 4, ?. Quin número falta?', 'Row: 2, 1, 4, ?. Which number is missing?', ['3', '3'], [['2', '2'], ['1', '1'], ['5', '5']], '🔢'],
  ] };
  P['lg3-balance'] = { k: 'quiz', items: [
    ['🍎 = 🍌🍌. Quants 🍌 pesen igual que 🍎🍎?', '🍎 = 🍌🍌. How many 🍌 weigh the same as 🍎🍎?', ['4', '4'], [['2', '2'], ['3', '3'], ['6', '6']], '⚖️'],
    ['🐘 = 🐄🐄🐄. Quantes 🐄 equilibren 🐘🐘?', '🐘 = 🐄🐄🐄. How many 🐄 balance 🐘🐘?', ['6', '6'], [['3', '3'], ['5', '5'], ['9', '9']], '⚖️'],
    ['🟥 = 🟦🟦 i 🟦 = 🟨🟨. Quants 🟨 pesa 🟥?', '🟥 = 🟦🟦 and 🟦 = 🟨🟨. How many 🟨 does 🟥 weigh?', ['4', '4'], [['2', '2'], ['3', '3'], ['8', '8']], '⚖️'],
    ['A la balança hi ha 5 kg a un costat i 3 kg a l\'altre. Quant falta per equilibrar-la?', 'A scale has 5 kg on one side and 3 kg on the other. How much to balance it?', ['2 kg', '2 kg'], [['8 kg', '8 kg'], ['3 kg', '3 kg'], ['5 kg', '5 kg']], '⚖️'],
    ['⚽ + ⚽ = 10. Quant pesa un ⚽?', '⚽ + ⚽ = 10. How much does one ⚽ weigh?', ['5', '5'], [['10', '10'], ['2', '2'], ['20', '20']], '⚖️'],
  ] };
  P['lg3-deduce'] = { k: 'quiz', items: [
    ['La Laia, en Pol i la Rita tenen 7, 8 i 9 anys. La Laia és la gran. En Pol no té 7 anys. Quants en té la Rita?', 'Laia, Pol and Rita are 7, 8 and 9. Laia is the oldest. Pol is not 7. How old is Rita?', ['7', '7'], [['8', '8'], ['9', '9']], '🎂'],
    ['Tres caixes: vermella, verda i blava. El regal no és a la vermella ni a la verda. On és?', 'Three boxes: red, green and blue. The gift is not in red or green. Where is it?', ['a la blava', 'in the blue one'], [['a la vermella', 'in the red one'], ['a la verda', 'in the green one']], '🎁'],
    ['Un número de dues xifres: és més gran que 40, més petit que 50 i acaba en 5. Quin és?', 'A two-digit number: greater than 40, less than 50 and ends in 5. Which is it?', ['45', '45'], [['55', '55'], ['35', '35'], ['54', '54']], '🔢'],
    ['En Marc arriba abans que la Júlia i després de l\'Èric. Qui arriba primer?', 'Marc arrives before Júlia and after Èric. Who arrives first?', ['l\'Èric', 'Èric'], [['en Marc', 'Marc'], ['la Júlia', 'Júlia']], '🏁'],
    ['Sóc un animal amb ratlles, no sóc un cavall i visc a la sabana. Qui sóc?', 'I am a striped animal, not a horse, living in the savanna. Who am I?', ['la zebra', 'the zebra'], [['el tigre', 'the tiger'], ['el lleó', 'the lion']], '🦓'],
  ] };
  P['lg3-matches'] = { k: 'quiz', items: [
    ['Quants llumins calen per fer un quadrat?', 'How many matchsticks do you need to make a square?', ['4', '4'], [['3', '3'], ['5', '5'], ['6', '6']], '🔥'],
    ['I per fer dos quadrats enganxats (que comparteixen un costat)?', 'And two squares stuck together (sharing a side)?', ['7', '7'], [['8', '8'], ['6', '6'], ['5', '5']], '🔥'],
    ['Quants llumins calen per fer un triangle?', 'How many matchsticks for a triangle?', ['3', '3'], [['4', '4'], ['2', '2'], ['6', '6']], '🔥'],
    ['Quants triangles petits veus en un triangle gran partit en 4 triangles iguals?', 'A big triangle split into 4 equal triangles: how many small triangles?', ['4', '4'], [['3', '3'], ['5', '5'], ['2', '2']], '🔺'],
    ['Quants quadrats veus en un tauler de 2×2 (comptant el gran)?', 'How many squares in a 2×2 grid (counting the big one)?', ['5', '5'], [['4', '4'], ['6', '6'], ['8', '8']], '🟩'],
  ] };
  P['lg3-pattern'] = { k: 'quiz', items: [
    ['🔺🟦🟦🔺🟦🟦🔺 ... Quina figura ve ara?', '🔺🟦🟦🔺🟦🟦🔺 ... What comes next?', ['🟦', '🟦'], [['🔺', '🔺'], ['⚪', '⚪']], '🧩'],
    ['1, 4, 9, 16, ... (són quadrats)', '1, 4, 9, 16, ... (square numbers)', ['25', '25'], [['20', '20'], ['24', '24'], ['32', '32']], '🔢'],
    ['A, C, E, G, ...', 'A, C, E, G, ...', ['I', 'I'], [['H', 'H'], ['J', 'J'], ['K', 'K']], '🔤'],
    ['100, 90, 80, 70, ...', '100, 90, 80, 70, ...', ['60', '60'], [['65', '65'], ['50', '50'], ['69', '69']], '🔢'],
    ['1, 1, 2, 3, 5, 8, ... (cada número és la suma dels dos d\'abans)', '1, 1, 2, 3, 5, 8, ... (each is the sum of the two before)', ['13', '13'], [['11', '11'], ['10', '10'], ['16', '16']], '🐚'],
  ] };

  P['sc3-rocks'] = { k: 'quiz', items: [
    ['Com es diu la ciència que estudia les roques?', 'What is the science that studies rocks?', ['la geologia', 'geology'], [['la biologia', 'biology'], ['l\'astronomia', 'astronomy']], '🪨'],
    ['Quin mineral fem servir per escriure a la pissarra?', 'Which mineral do we use to write on the board?', ['el guix', 'chalk'], [['el ferro', 'iron'], ['l\'or', 'gold']], '🧑‍🏫'],
    ['Què surt d\'un volcà quan entra en erupció?', 'What comes out of a volcano when it erupts?', ['lava', 'lava'], [['aigua dolça', 'fresh water'], ['neu', 'snow']], '🌋'],
    ['Amb quina roca negra es feia anar el tren de vapor?', 'Which black rock powered steam trains?', ['el carbó', 'coal'], [['el marbre', 'marble'], ['el granit', 'granite']], '🚂'],
    ['Quin és el mineral més dur?', 'What is the hardest mineral?', ['el diamant', 'diamond'], [['el guix', 'chalk'], ['la sal', 'salt']], '💎'],
    ['De què està feta la sorra de la platja?', 'What is beach sand made of?', ['trossets de roca molt petits', 'tiny bits of rock'], [['sucre', 'sugar'], ['neu', 'snow']], '🏖️'],
  ] };
  P['sc3-plants'] = { k: 'pairs', q: ['Uneix cada part de la planta amb la seva feina.', 'Match each plant part with its job.'],
    items: [['🌱', 'arrel', 'root', '💧', 'xucla l\'aigua', 'takes in water'], ['🌿', 'tija', 'stem', '⬆️', 'aguanta la planta', 'holds the plant up'], ['🍃', 'fulla', 'leaf', '☀️', 'fabrica l\'aliment amb la llum', 'makes food from light'],
      ['🌸', 'flor', 'flower', '🐝', 'atrau les abelles', 'attracts bees'], ['🍎', 'fruit', 'fruit', '🌰', 'guarda les llavors', 'holds the seeds']] };
  P['sc3-magnet'] = { k: 'sort', q: ['L\'imant ho atrau o no?', 'Does the magnet attract it or not?'],
    bins: [['y', '🧲', 'Sí que l\'atrau', 'Attracts'], ['n', '🚫', 'No l\'atrau', 'Doesn\'t']],
    items: [['📎', 'clip', 'paper clip', 'y'], ['🔩', 'cargol de ferro', 'iron screw', 'y'], ['🪛', 'tornavís', 'screwdriver', 'y'], ['🪡', 'agulla', 'needle', 'y'], ['🔑', 'clau de ferro', 'iron key', 'y'],
      ['🪵', 'fusta', 'wood', 'n'], ['🧻', 'paper', 'paper', 'n'], ['🧸', 'peluix', 'teddy', 'n'], ['🥛', 'got de vidre', 'glass', 'n'], ['🧽', 'esponja', 'sponge', 'n']] };
  P['sc3-light'] = { k: 'sort', q: ['Fa llum o no en fa?', 'Does it give light or not?'],
    bins: [['l', '💡', 'Fa llum', 'Gives light'], ['n', '🌑', 'No en fa', 'Doesn\'t']],
    items: [['☀️', 'el Sol', 'the Sun', 'l'], ['🕯️', 'espelma', 'candle', 'l'], ['🔦', 'llanterna', 'flashlight', 'l'], ['🔥', 'foc', 'fire', 'l'], ['💡', 'bombeta encesa', 'lit bulb', 'l'],
      ['🌙', 'la Lluna (reflecteix el Sol)', 'the Moon (reflects the Sun)', 'n'], ['🪞', 'mirall', 'mirror', 'n'], ['🪨', 'pedra', 'stone', 'n'], ['📕', 'llibre', 'book', 'n']] };
  P['sc3-recycle'] = { k: 'sort', q: ['A quin contenidor va?', 'Which bin does it go in?'],
    bins: [['y', '🟨', 'Groc: envasos', 'Yellow: packaging'], ['b', '🟦', 'Blau: paper', 'Blue: paper'], ['g', '🟩', 'Verd: vidre', 'Green: glass'], ['o', '🟫', 'Marró: orgànic', 'Brown: food']],
    items: [['🥫', 'llauna', 'can', 'y'], ['🧴', 'ampolla de plàstic', 'plastic bottle', 'y'], ['🥤', 'brick de suc', 'juice carton', 'y'], ['📰', 'diari', 'newspaper', 'b'], ['📦', 'capsa de cartró', 'cardboard box', 'b'],
      ['🍾', 'ampolla de vidre', 'glass bottle', 'g'], ['🫙', 'pot de vidre', 'glass jar', 'g'], ['🍌', 'pell de plàtan', 'banana peel', 'o'], ['🥚', 'closca d\'ou', 'eggshell', 'o'], ['🍎', 'pinyol de poma', 'apple core', 'o']] };

  P['so3-comarca'] = { k: 'quiz', items: [
    ['Catalunya es divideix en...', 'Catalonia is divided into...', ['comarques', 'comarques (counties)'], [['continents', 'continents'], ['oceans', 'oceans']], '🗺️'],
    ['La capital d\'una comarca s\'anomena...', 'The main town of a comarca is called the...', ['capital de comarca', 'county seat'], [['planeta', 'planet'], ['barri', 'neighborhood']], '🏘️'],
    ['Quantes províncies té Catalunya?', 'How many provinces does Catalonia have?', ['4', '4'], [['2', '2'], ['10', '10']], '📍'],
    ['Quina d\'aquestes NO és una capital de província catalana?', 'Which of these is NOT a Catalan provincial capital?', ['Vic', 'Vic'], [['Lleida', 'Lleida'], ['Girona', 'Girona'], ['Tarragona', 'Tarragona']], '🏙️'],
    ['Qui governa un municipi?', 'Who governs a town?', ['l\'ajuntament', 'the town council'], [['el mestre', 'the teacher'], ['el metge', 'the doctor']], '🏛️'],
  ] };
  P['so3-landscape'] = { k: 'sort', q: ['És un element natural o fet per les persones?', 'Is it natural or made by people?'],
    bins: [['n', '🌿', 'Natural', 'Natural'], ['h', '🏗️', 'Humà', 'Human-made']],
    items: [['⛰️', 'muntanya', 'mountain', 'n'], ['🏞️', 'riu', 'river', 'n'], ['🌲', 'bosc', 'forest', 'n'], ['🏝️', 'illa', 'island', 'n'], ['🌋', 'volcà', 'volcano', 'n'],
      ['🌉', 'pont', 'bridge', 'h'], ['🛣️', 'carretera', 'road', 'h'], ['🏭', 'fàbrica', 'factory', 'h'], ['🚜', 'camp conreat', 'farm field', 'h'], ['🏢', 'edifici', 'building', 'h']] };
  P['so3-prehist'] = { k: 'quiz', items: [
    ['On vivien les persones de la Prehistòria al principi?', 'Where did early prehistoric people live?', ['en coves', 'in caves'], [['en pisos', 'in apartments'], ['en castells', 'in castles']], '🕳️'],
    ['Què van descobrir que els donava calor i llum?', 'What did they discover that gave heat and light?', ['el foc', 'fire'], [['l\'electricitat', 'electricity'], ['el gas', 'gas']], '🔥'],
    ['Com aconseguien menjar?', 'How did they get food?', ['caçant i recollint fruits', 'hunting and gathering'], [['anant al súper', 'going to the store'], ['per encàrrec', 'ordering online']], '🦣'],
    ['On pintaven?', 'Where did they paint?', ['a les parets de les coves', 'on cave walls'], [['en paper', 'on paper'], ['en tauletes', 'on tablets']], '🎨'],
    ['Quin gran invent va canviar la vida: plantar i cultivar?', 'Which great invention changed life: planting and growing?', ['l\'agricultura', 'farming'], [['la televisió', 'TV'], ['l\'avió', 'the airplane']], '🌾'],
  ] };
  P['so3-water'] = { k: 'quiz', items: [
    ['On neix un riu?', 'Where does a river begin?', ['a la muntanya', 'in the mountains'], [['al mar', 'in the sea'], ['a la platja', 'at the beach']], '🏔️'],
    ['On desemboca un riu?', 'Where does a river end?', ['al mar', 'in the sea'], [['a la muntanya', 'in the mountains'], ['al bosc', 'in the forest']], '🌊'],
    ['Com es diu l\'aigua salada que cobreix gran part de la Terra?', 'What is the salty water covering much of Earth?', ['els oceans i mars', 'oceans and seas'], [['els rius', 'rivers'], ['els llacs', 'lakes']], '🌍'],
    ['Què és un embassament?', 'What is a reservoir?', ['un llac fet per guardar aigua', 'a lake made to store water'], [['un riu petit', 'a small river'], ['una piscina', 'a pool']], '💧'],
    ['Per què hem d\'estalviar aigua?', 'Why must we save water?', ['perquè l\'aigua dolça és escassa', 'because fresh water is scarce'], [['perquè fa olor', 'because it smells'], ['perquè és cara de pintar', 'because it is costly to paint']], '🚰'],
  ] };
  P['so3-vote'] = { k: 'quiz', items: [
    ['Com prenem decisions de classe entre tots?', 'How do we make class decisions together?', ['votant', 'by voting'], [['cridant més fort', 'by shouting louder'], ['decideix sempre el mateix', 'the same person always decides']], '🗳️'],
    ['Si 15 alumnes voten «excursió» i 10 voten «teatre», què guanya?', 'If 15 vote "field trip" and 10 vote "theater", what wins?', ['l\'excursió', 'the field trip'], [['el teatre', 'the theater'], ['empat', 'a tie']], '🗳️'],
    ['Qui escollim cada quatre anys per governar el municipi?', 'Whom do we elect every four years to run the town?', ['l\'alcalde o alcaldessa i els regidors', 'the mayor and council'], [['el director de l\'escola', 'the principal'], ['el rei', 'the king']], '🏛️'],
    ['El delegat de classe ha de...', 'The class representative should...', ['escoltar tothom i portar la veu del grup', 'listen to everyone and speak for the group'], [['manar', 'boss everyone'], ['fer només el que li agrada', 'do only what they like']], '🙋'],
    ['A partir de quina edat es pot votar a les eleccions?', 'At what age can people vote in elections?', ['18 anys', '18'], [['8 anys', '8'], ['50 anys', '50']], '🗳️'],
  ] };

  P['ar3-instr'] = { k: 'sort', q: ['Instruments de corda, vent o percussió?', 'String, wind or percussion instruments?'],
    bins: [['c', '🎻', 'Corda', 'String'], ['v', '🎺', 'Vent', 'Wind'], ['p', '🥁', 'Percussió', 'Percussion']],
    items: [['🎻', 'violí', 'violin', 'c'], ['🎸', 'guitarra', 'guitar', 'c'], ['🪕', 'banjo', 'banjo', 'c'], ['🎺', 'trompeta', 'trumpet', 'v'], ['🎷', 'saxòfon', 'saxophone', 'v'], ['🪈', 'flauta', 'flute', 'v'],
      ['🥁', 'tambor', 'drum', 'p'], ['🪘', 'timbal', 'hand drum', 'p'], ['🪇', 'maraques', 'maracas', 'p']] };
  P['ar3-painters'] = { k: 'quiz', items: [
    ['Quin pintor català va fer un quadre famós d\'uns rellotges tous?', 'Which Catalan painter made a famous painting of melting clocks?', ['Salvador Dalí', 'Salvador Dalí'], [['Joan Miró', 'Joan Miró'], ['Antoni Gaudí', 'Antoni Gaudí']], '🕰️'],
    ['Qui va pintar la Gioconda (Mona Lisa)?', 'Who painted the Mona Lisa?', ['Leonardo da Vinci', 'Leonardo da Vinci'], [['Picasso', 'Picasso'], ['Van Gogh', 'Van Gogh']], '🖼️'],
    ['Qui va pintar «La nit estelada», amb remolins al cel?', 'Who painted "The Starry Night", with swirls in the sky?', ['Vincent van Gogh', 'Vincent van Gogh'], [['Joan Miró', 'Joan Miró'], ['Dalí', 'Dalí']], '🌌'],
    ['Picasso va viure a Barcelona de jove i va pintar amb formes...', 'Picasso lived in Barcelona as a young man and painted with shapes that were...', ['geomètriques (cubisme)', 'geometric (cubism)'], [['només rodones', 'only round'], ['invisibles', 'invisible']], '🔷'],
    ['Com es diu una pintura de flors, fruita o objectes quiets?', 'What is a painting of flowers, fruit or still objects called?', ['natura morta', 'still life'], [['retrat', 'portrait'], ['paisatge', 'landscape']], '🍇'],
  ] };
  P['ar3-tempo'] = { k: 'quiz', items: [
    ['Una música molt ràpida és...', 'Very fast music is...', ['allegro', 'allegro'], [['adagio', 'adagio'], ['silenci', 'silence']], '🏃'],
    ['Una música lenta i tranquil·la és...', 'Slow, calm music is...', ['adagio', 'adagio'], [['allegro', 'allegro'], ['fortissimo', 'fortissimo']], '🐢'],
    ['«Forte» en música significa...', '"Forte" in music means...', ['fort', 'loud'], [['fluix', 'soft'], ['ràpid', 'fast']], '🔊'],
    ['«Piano» en música significa...', '"Piano" in music means...', ['fluix', 'soft'], [['fort', 'loud'], ['lent', 'slow']], '🔈'],
    ['Com es diu la persona que dirigeix l\'orquestra?', 'Who leads the orchestra?', ['el director o directora', 'the conductor'], [['el solista', 'the soloist'], ['el pianista', 'the pianist']], '🪄'],
  ] };
  P['ar3-lines'] = { k: 'pairs', noText: false, q: ['Uneix cada línia amb el seu nom.', 'Match each line with its name.'],
    items: [['➖', 'horitzontal', 'horizontal', '🌅', 'com l\'horitzó', 'like the horizon'], ['➗', 'vertical', 'vertical', '🌲', 'com un arbre dret', 'like a standing tree'],
      ['〰️', 'ondulada', 'wavy', '🌊', 'com les onades', 'like waves'], ['⚡', 'en ziga-zaga', 'zigzag', '⛰️', 'com les muntanyes', 'like mountains'], ['🌀', 'espiral', 'spiral', '🐌', 'com la closca d\'un cargol', 'like a snail shell']].map((x, i) => (i === 1 ? ['|', x[1], x[2], x[3], x[4], x[5]] : x)) };
  P['ar3-world'] = { k: 'pairs', q: ['Uneix cada dansa o música amb el seu país.', 'Match each dance or music with its country.'],
    items: [['💃', 'flamenc', 'flamenco', '🇪🇸', 'Andalusia', 'Andalusia'], ['🕺', 'samba', 'samba', '🇧🇷', 'Brasil', 'Brazil'], ['🪗', 'tango', 'tango', '🇦🇷', 'Argentina', 'Argentina'],
      ['🤠', 'country', 'country', '🇺🇸', 'Estats Units', 'United States'], ['⭕', 'sardana', 'sardana', '🏴', 'Catalunya', 'Catalonia'], ['🥁', 'taiko', 'taiko', '🇯🇵', 'Japó', 'Japan']].map((x) => (x[0] === '⭕' ? [x[0], x[1], x[2], '🟨🟥', x[4], x[5]] : x)) };

  /* ======================= 4t ======================= */
  P['e4-clothes'] = { k: 'quiz', en: true, items: [
    ['', 'It is snowing. Put on your ___.', ['', 'coat'], [['', 'shorts'], ['', 'sandals'], ['', 'swimsuit']], '🧥'],
    ['', 'We wear ___ on our feet.', ['', 'socks'], [['', 'gloves'], ['', 'a scarf'], ['', 'a cap']], '🧦'],
    ['', 'It is sunny. Wear a ___ and sunglasses.', ['', 'cap'], [['', 'coat'], ['', 'scarf'], ['', 'boots']], '🧢'],
    ['', 'At the pool I wear a ___.', ['', 'swimsuit'], [['', 'jacket'], ['', 'sweater'], ['', 'tie']], '🩱'],
    ['', 'My hands are cold. Where are my ___?', ['', 'gloves'], [['', 'shoes'], ['', 'pants'], ['', 'glasses']], '🧤'],
    ['', 'Dad wears a ___ with his suit.', ['', 'tie'], [['', 'skirt'], ['', 'bib'], ['', 'swimsuit']], '👔'],
  ] };
  P['e4-cancan'] = { k: 'quiz', en: true, items: [
    ['', 'Fish ___ swim.', ['', 'can'], [['', 'can\'t'], ['', 'is'], ['', 'does']], '🐟'],
    ['', 'Penguins ___ fly.', ['', 'can\'t'], [['', 'can'], ['', 'are'], ['', 'do']], '🐧'],
    ['', '___ you play the piano?', ['', 'Can'], [['', 'Are'], ['', 'Is'], ['', 'Has']], '🎹'],
    ['', 'Babies ___ drive cars.', ['', 'can\'t'], [['', 'can'], ['', 'do'], ['', 'are']], '👶'],
    ['', 'Birds ___ fly.', ['', 'can'], [['', 'can\'t'], ['', 'has'], ['', 'am']], '🐦'],
    ['', 'Snakes ___ walk.', ['', 'can\'t'], [['', 'can'], ['', 'is'], ['', 'have']], '🐍'],
  ] };
  P['e4-jobs'] = { k: 'pairs', text: 'en', q: ['Llegeix l\'ofici en anglès i uneix-lo amb el dibuix.', 'Read the job in English and match it with the picture.'],
    items: [['', 'metge', 'doctor', '🧑‍⚕️', '', ''], ['', 'cuiner', 'chef', '🧑‍🍳', '', ''], ['', 'bomber', 'firefighter', '🧑‍🚒', '', ''], ['', 'pilot', 'pilot', '🧑‍✈️', '', ''], ['', 'pagès', 'farmer', '🧑‍🌾', '', ''],
      ['', 'mestre', 'teacher', '🧑‍🏫', '', ''], ['', 'policia', 'police officer', '👮', '', ''], ['', 'astronauta', 'astronaut', '🧑‍🚀', '', '']] };
  P['e4-time'] = { k: 'quiz', en: true, items: [
    ['', 'What time is it? 🕒', ['', 'It\'s three o\'clock.'], [['', 'It\'s two o\'clock.'], ['', 'It\'s half past three.'], ['', 'It\'s nine o\'clock.']], '🕒'],
    ['', 'What time is it? 🕧', ['', 'It\'s half past twelve.'], [['', 'It\'s twelve o\'clock.'], ['', 'It\'s six o\'clock.'], ['', 'It\'s half past six.']], '🕧'],
    ['', 'What time is it? 🕘', ['', 'It\'s nine o\'clock.'], [['', 'It\'s three o\'clock.'], ['', 'It\'s half past nine.'], ['', 'It\'s ten o\'clock.']], '🕘'],
    ['', 'We have lunch at ___.', ['', 'noon'], [['', 'midnight'], ['', 'breakfast'], ['', 'Monday']], '🍽️'],
    ['', 'There are sixty ___ in an hour.', ['', 'minutes'], [['', 'seconds'], ['', 'days'], ['', 'weeks']], '⏱️'],
    ['', 'What time is it? 🕡', ['', 'It\'s half past six.'], [['', 'It\'s six o\'clock.'], ['', 'It\'s half past twelve.'], ['', 'It\'s seven o\'clock.']], '🕡'],
  ] };
  P['e4-likes'] = { k: 'quiz', en: true, items: [
    ['', 'She ___ ice cream.', ['', 'likes'], [['', 'like'], ['', 'liking'], ['', 'is like']], '🍦'],
    ['', 'I ___ like spiders.', ['', 'don\'t'], [['', 'doesn\'t'], ['', 'isn\'t'], ['', 'am not']], '🕷️'],
    ['', 'He ___ like broccoli.', ['', 'doesn\'t'], [['', 'don\'t'], ['', 'isn\'t'], ['', 'aren\'t']], '🥦'],
    ['', '___ you like pizza?', ['', 'Do'], [['', 'Does'], ['', 'Are'], ['', 'Is']], '🍕'],
    ['', 'My brother loves ___ soccer.', ['', 'playing'], [['', 'plays'], ['', 'played'], ['', 'to playing']], '⚽'],
    ['', '___ your mom like coffee?', ['', 'Does'], [['', 'Do'], ['', 'Is'], ['', 'Are']], '☕'],
  ] };

  P['m4-probs'] = { k: 'quiz', items: [
    ['Un cinema té 12 files de 15 seients. Quants seients té?', 'A theater has 12 rows of 15 seats. How many seats?', ['180', '180'], [['27', '27'], ['150', '150'], ['170', '170']], '🎬'],
    ['Compro 3 llibres de 8 € i pago amb 50 €. Quant em tornen?', 'I buy 3 books at 8 € and pay 50 €. What is my change?', ['26 €', '26 €'], [['24 €', '24 €'], ['42 €', '42 €'], ['34 €', '34 €']], '📚'],
    ['Un tren porta 245 persones i en baixen 78. Quantes en queden?', 'A train carries 245 people and 78 get off. How many remain?', ['167', '167'], [['177', '177'], ['323', '323'], ['157', '157']], '🚆'],
    ['Repartim 96 caramels en 8 bosses iguals. Quants n\'hi ha a cada bossa?', 'We split 96 candies into 8 equal bags. How many per bag?', ['12', '12'], [['11', '11'], ['14', '14'], ['88', '88']], '🍬'],
    ['Un ciclista fa 25 km cada dia. Quants km fa en una setmana?', 'A cyclist rides 25 km a day. How many km in a week?', ['175', '175'], [['150', '150'], ['32', '32'], ['200', '200']], '🚴'],
    ['La Laia té 1.250 punts i en guanya 750. Quants en té?', 'Laia has 1,250 points and wins 750. How many now?', ['2.000', '2,000'], [['1.900', '1,900'], ['500', '500'], ['2.100', '2,100']], '🎮'],
  ] };
  P['m4-roman'] = { k: 'quiz', items: [
    ['Quin número és V en xifres romanes?', 'What number is V in Roman numerals?', ['5', '5'], [['10', '10'], ['50', '50'], ['1', '1']], '🏛️'],
    ['Quin número és X?', 'What number is X?', ['10', '10'], [['5', '5'], ['100', '100'], ['20', '20']], '🏛️'],
    ['Quin número és IV?', 'What number is IV?', ['4', '4'], [['6', '6'], ['5', '5'], ['3', '3']], '🏛️'],
    ['Quin número és XII?', 'What number is XII?', ['12', '12'], [['7', '7'], ['21', '21'], ['11', '11']], '🏛️'],
    ['Com s\'escriu 9 en xifres romanes?', 'How do you write 9 in Roman numerals?', ['IX', 'IX'], [['VIIII', 'VIIII'], ['XI', 'XI'], ['VIV', 'VIV']], '🏛️'],
    ['Quin número és L?', 'What number is L?', ['50', '50'], [['100', '100'], ['5', '5'], ['500', '500']], '🏛️'],
    ['Quin número és XX?', 'What number is XX?', ['20', '20'], [['11', '11'], ['200', '200'], ['10', '10']], '🏛️'],
  ] };
  P['m4-mass'] = { k: 'quiz', items: [
    ['Quants grams té un quilogram?', 'How many grams are in a kilogram?', ['1.000', '1,000'], [['100', '100'], ['10', '10'], ['10.000', '10,000']], '⚖️'],
    ['Quants mil·lilitres té un litre?', 'How many milliliters are in a liter?', ['1.000', '1,000'], [['100', '100'], ['10', '10'], ['500', '500']], '🥛'],
    ['Mig quilo són...', 'Half a kilo is...', ['500 g', '500 g'], [['50 g', '50 g'], ['250 g', '250 g'], ['5.000 g', '5,000 g']], '🧀'],
    ['Quina cosa pesa aproximadament 1 kg?', 'Which thing weighs about 1 kg?', ['un paquet de sucre', 'a bag of sugar'], [['una ploma', 'a feather'], ['un cotxe', 'a car'], ['un clip', 'a paper clip']], '📦'],
    ['Amb quina unitat mesurem l\'aigua d\'una banyera?', 'What unit do we use for water in a bathtub?', ['litres', 'liters'], [['quilòmetres', 'kilometers'], ['grams', 'grams'], ['hores', 'hours']], '🛁'],
    ['Un quart de litre són...', 'A quarter liter is...', ['250 ml', '250 ml'], [['25 ml', '25 ml'], ['400 ml', '400 ml'], ['500 ml', '500 ml']], '🧃'],
  ] };
  P['m4-symmetry'] = { k: 'quiz', items: [
    ['Quantes línies de simetria té un quadrat?', 'How many lines of symmetry does a square have?', ['4', '4'], [['2', '2'], ['1', '1'], ['0', '0']], '🟥'],
    ['Quina lletra és simètrica (es pot doblegar per la meitat i coincideix)?', 'Which letter is symmetrical (folds in half and matches)?', ['A', 'A'], [['F', 'F'], ['G', 'G'], ['R', 'R']], '🔤'],
    ['Quina d\'aquestes coses té simetria?', 'Which of these has symmetry?', ['una papallona', 'a butterfly'], [['un núvol qualsevol', 'any cloud'], ['una pedra trencada', 'a broken rock']], '🦋'],
    ['Quantes línies de simetria té un cercle?', 'How many lines of symmetry does a circle have?', ['infinites', 'infinitely many'], [['1', '1'], ['4', '4'], ['0', '0']], '⚪'],
    ['Quantes línies de simetria té un rectangle (no quadrat)?', 'How many lines of symmetry does a rectangle (not a square) have?', ['2', '2'], [['4', '4'], ['1', '1'], ['0', '0']], '▭'],
  ] };
  P['m4-estimate'] = { k: 'quiz', items: [
    ['Quant fa, aproximadament, 49 + 31?', 'About how much is 49 + 31?', ['80', '80'], [['70', '70'], ['90', '90'], ['60', '60']], '🎯'],
    ['Quant pot mesurar una porta?', 'How tall might a door be?', ['2 metres', '2 meters'], [['2 centímetres', '2 centimeters'], ['20 metres', '20 meters'], ['2 quilòmetres', '2 kilometers']], '🚪'],
    ['Quant pot pesar un gos mitjà?', 'How much might a medium dog weigh?', ['15 kg', '15 kg'], [['15 g', '15 g'], ['1.500 kg', '1,500 kg'], ['1 kg', '1 kg']], '🐕'],
    ['Quant pot durar una pel·lícula?', 'How long might a movie last?', ['2 hores', '2 hours'], [['2 minuts', '2 minutes'], ['2 dies', '2 days'], ['20 hores', '20 hours']], '🎬'],
    ['Quant fa, aproximadament, 198 + 403?', 'About how much is 198 + 403?', ['600', '600'], [['500', '500'], ['700', '700'], ['400', '400']], '🎯'],
    ['Quanta aigua cap en un got?', 'How much water fits in a glass?', ['200 ml', '200 ml'], [['20 litres', '20 liters'], ['2 ml', '2 ml'], ['2 litres', '2 liters']], '🥛'],
  ] };

  P['r4-genres'] = { k: 'quiz', ca: true, items: [
    ['Un text que explica com fer un pastís és...', '', ['una recepta', ''], [['un poema', ''], ['una notícia', ''], ['una carta', '']], '🎂'],
    ['Un text en vers que juga amb la rima és...', '', ['un poema', ''], [['una recepta', ''], ['un diccionari', ''], ['un anunci', '']], '📜'],
    ['Un text que explica què ha passat avui al món és...', '', ['una notícia', ''], [['un conte', ''], ['una endevinalla', ''], ['un poema', '']], '📰'],
    ['Un text que comença «Benvolguda àvia,» és...', '', ['una carta', ''], [['una notícia', ''], ['una recepta', ''], ['un còmic', '']], '✉️'],
    ['Un text amb dibuixos i bafarades és...', '', ['un còmic', ''], [['una carta', ''], ['un poema', ''], ['una recepta', '']], '💬'],
    ['Un text que comença «Hi havia una vegada...» és...', '', ['un conte', ''], [['una notícia', ''], ['una recepta', ''], ['un anunci', '']], '🏰'],
  ] };
  P['r4-ortho'] = { k: 'quiz', ca: true, items: [
    ['Quina paraula està ben escrita?', '', ['bicicleta', ''], [['vicicleta', ''], ['bicicletta', ''], ['bisicleta', '']], '🚲'],
    ['Quina paraula està ben escrita?', '', ['caixa', ''], [['caicha', ''], ['caxa', ''], ['kaixa', '']], '📦'],
    ['Quina paraula està ben escrita?', '', ['col·legi', ''], [['colegi', ''], ['col.legi', ''], ['cohlegi', '']], '🏫'],
    ['Quina paraula està ben escrita?', '', ['taronja', ''], [['taronga', ''], ['tarunja', ''], ['taronxa', '']], '🍊'],
    ['Quina paraula està ben escrita?', '', ['guerra', ''], [['guera', ''], ['guerrra', ''], ['güerra', '']], '⚔️'],
    ['Quina paraula està ben escrita?', '', ['pingüí', ''], [['pinguí', ''], ['pingüi', ''], ['pinguì', '']], '🐧'],
  ] };
  P['r4-prefix'] = { k: 'quiz', ca: true, items: [
    ['Fes el contrari de «possible» afegint-hi un prefix:', '', ['impossible', ''], [['despossible', ''], ['antipossible', ''], ['repossible', '']], '🚫'],
    ['Fes el contrari de «fer» amb un prefix:', '', ['desfer', ''], [['refer', ''], ['infer', ''], ['prefer', '']], '🧶'],
    ['Tornar a escriure és...', '', ['reescriure', ''], [['desescriure', ''], ['inescriure', ''], ['preescriure', '']], '✏️'],
    ['Una persona que fa pa és un...', '', ['forner', ''], [['panista', ''], ['paner', ''], ['panador', '']], '🥖'],
    ['La persona que juga a tennis és un...', '', ['tennista', ''], [['tennidor', ''], ['tenniser', ''], ['tennaire', '']], '🎾'],
    ['El contrari de «feliç» amb un prefix és...', '', ['infeliç', ''], [['desfeliç', ''], ['antifeliç', ''], ['refeliç', '']], '😞'],
  ] };
  P['r4-dialogue'] = { k: 'quiz', ca: true, items: [
    ['En un diàleg, quin signe posem davant de cada persona que parla?', '', ['el guió llarg (—)', ''], [['el punt', ''], ['l\'interrogant', ''], ['l\'asterisc', '']], '💬'],
    ['«—Vens al parc? —va preguntar la Clara.» Qui pregunta?', '', ['la Clara', ''], [['el parc', ''], ['ningú', ''], ['el narrador', '']], '🛝'],
    ['Quin signe obre i tanca les paraules exactes d\'algú en un text?', '', ['les cometes « »', ''], [['els parèntesis', ''], ['el punt i coma', ''], ['l\'apòstrof', '']], '🗨️'],
    ['Quina frase és una exclamació?', '', ['Quina sorpresa!', ''], [['Quina hora és?', ''], ['Són les cinc.', ''], ['Potser plourà.', '']], '😲'],
    ['Quina frase és una pregunta?', '', ['On has deixat les claus?', ''], [['He deixat les claus.', ''], ['Quines claus més boniques!', ''], ['Deixa les claus.', '']], '🔑'],
  ] };
  OM.content.catalan.stories.push({ id: 'ca-story-19', lang: 'ca', level: 5, title: 'L\'inventora del poble', cover: '⚙️', pages: [
    { t: 'L\'Arlet tenia un taller ple de cargols, molles i rodes velles al fons del jardí.', e: '👧🔧⚙️' },
    { t: 'Un estiu de sequera, els horts del poble s\'assecaven i els pagesos estaven preocupats.', e: '🌵🥕😟' },
    { t: 'L\'Arlet va dissenyar una màquina que recollia l\'aigua de la rosada de la nit.', e: '💧🌙🛠️' },
    { t: 'Va fer proves i més proves: la primera es va trencar, la segona perdia aigua.', e: '💥🔁' },
    { t: 'La tercera va funcionar! Des d\'aleshores, cada hort té la seva màquina de rosada.', e: '✅🌱🎉' } ],
    quiz: [{ q: 'Què tenia l\'Arlet al fons del jardí?', opts: ['un taller', 'una piscina', 'un hort'], a: 0 }, { q: 'Quin problema tenia el poble?', opts: ['la sequera', 'la neu', 'els llops'], a: 0 }, { q: 'Quantes proves va necessitar perquè funcionés?', opts: ['tres', 'una', 'deu'], a: 0 }] });

  P['sc4-energy'] = { k: 'sort', q: ['Energia renovable o no renovable?', 'Renewable or non-renewable energy?'],
    bins: [['r', '♻️', 'Renovable', 'Renewable'], ['n', '⛽', 'No renovable', 'Non-renewable']],
    items: [['☀️', 'solar', 'solar', 'r'], ['🌬️', 'eòlica (vent)', 'wind', 'r'], ['💧', 'hidràulica (aigua)', 'hydro', 'r'], ['🌊', 'de les onades', 'wave power', 'r'],
      ['🛢️', 'petroli', 'oil', 'n'], ['⚫', 'carbó', 'coal', 'n'], ['🔥', 'gas natural', 'natural gas', 'n']] };
  P['sc4-states'] = { k: 'pairs', q: ['Uneix cada canvi d\'estat amb el seu nom.', 'Match each change of state with its name.'],
    items: [['🧊➡️💧', 'el gel es fon', 'ice melts', '🫠', 'fusió', 'melting'], ['💧➡️🧊', 'l\'aigua es glaça', 'water freezes', '❄️', 'solidificació', 'freezing'],
      ['💧➡️☁️', 'l\'aigua bull i fa vapor', 'water boils into steam', '♨️', 'evaporació', 'evaporation'], ['☁️➡️💧', 'el vapor es torna gotes', 'steam turns into drops', '🪟', 'condensació', 'condensation']] };
  P['sc4-inventions'] = { k: 'quiz', items: [
    ['Qui va inventar la bombeta elèctrica pràctica?', 'Who invented the practical light bulb?', ['Thomas Edison', 'Thomas Edison'], [['Isaac Newton', 'Isaac Newton'], ['Marie Curie', 'Marie Curie']], '💡'],
    ['Quin invent va permetre imprimir llibres de pressa?', 'Which invention let us print books quickly?', ['la impremta', 'the printing press'], [['el telèfon', 'the phone'], ['la ràdio', 'the radio']], '📚'],
    ['Un català, Narcís Monturiol, va inventar un dels primers...', 'A Catalan, Narcís Monturiol, invented one of the first...', ['submarins', 'submarines'], [['avions', 'airplanes'], ['ordinadors', 'computers']], '🌊'],
    ['Quin invent molt antic ens ajuda a moure coses que roden?', 'Which very old invention helps us move things by rolling?', ['la roda', 'the wheel'], [['el mòbil', 'the phone'], ['la televisió', 'TV']], '🛞'],
    ['Qui va descobrir la penicil·lina, un medicament contra les infeccions?', 'Who discovered penicillin, a medicine against infections?', ['Alexander Fleming', 'Alexander Fleming'], [['Albert Einstein', 'Albert Einstein'], ['Galileu', 'Galileo']], '💊'],
  ] };
  P['sc4-health'] = { k: 'sort', q: ['Hàbit saludable o poc saludable?', 'Healthy habit or not?'],
    bins: [['h', '💪', 'Saludable', 'Healthy'], ['u', '🛑', 'Poc saludable', 'Unhealthy']],
    items: [['🥗', 'menjar verdura', 'eat vegetables', 'h'], ['🚶', 'caminar cada dia', 'walk every day', 'h'], ['😴', 'dormir 10 hores', 'sleep 10 hours', 'h'], ['🪥', 'rentar-se les dents', 'brush your teeth', 'h'], ['💧', 'beure aigua', 'drink water', 'h'],
      ['🍟', 'menjar fregits cada dia', 'eat fried food daily', 'u'], ['📱', 'pantalles fins tard', 'screens until late', 'u'], ['🥤', 'molts refrescos', 'lots of soda', 'u'], ['🛋️', 'no moure\'s mai', 'never moving', 'u']] };
  P['sc4-earth'] = { k: 'quiz', items: [
    ['Quantes hores triga la Terra a fer una volta sobre si mateixa?', 'How many hours does Earth take to spin once?', ['24', '24'], [['12', '12'], ['365', '365'], ['7', '7']], '🌍'],
    ['Quant triga la Terra a donar la volta al Sol?', 'How long does Earth take to go around the Sun?', ['un any', 'one year'], [['un dia', 'one day'], ['un mes', 'one month']], '☀️'],
    ['Per què tenim estacions?', 'Why do we have seasons?', ['perquè la Terra està inclinada', 'because Earth is tilted'], [['perquè el Sol s\'apaga', 'because the Sun switches off'], ['perquè la Lluna es mou', 'because the Moon moves']], '🍂'],
    ['Com es diu la capa d\'aire que envolta la Terra?', 'What is the layer of air around Earth?', ['l\'atmosfera', 'the atmosphere'], [['l\'escorça', 'the crust'], ['el nucli', 'the core']], '🌫️'],
    ['La part de dins de la Terra, molt calenta, és...', 'The very hot center of Earth is the...', ['el nucli', 'core'], [['l\'atmosfera', 'atmosphere'], ['la lluna', 'moon']], '🔥'],
  ] };

  P['so4-romans'] = { k: 'quiz', items: [
    ['Quina ciutat catalana van fundar els romans amb el nom de Tarraco?', 'Which Catalan city did the Romans found as Tarraco?', ['Tarragona', 'Tarragona'], [['Girona', 'Girona'], ['Lleida', 'Lleida']], '🏛️'],
    ['Quina llengua parlaven els romans?', 'What language did the Romans speak?', ['el llatí', 'Latin'], [['l\'anglès', 'English'], ['el grec modern', 'modern Greek']], '📜'],
    ['Què construïen els romans per portar aigua a les ciutats?', 'What did Romans build to carry water to cities?', ['aqüeductes', 'aqueducts'], [['gratacels', 'skyscrapers'], ['aeroports', 'airports']], '💧'],
    ['On feien curses de carros els romans?', 'Where did Romans race chariots?', ['al circ', 'at the circus'], [['a la piscina', 'at the pool'], ['al mercat', 'at the market']], '🐎'],
    ['El català ve, sobretot, del...', 'Catalan comes mainly from...', ['llatí', 'Latin'], [['àrab', 'Arabic'], ['anglès', 'English']], '🗣️'],
  ] };
  P['so4-middle'] = { k: 'quiz', items: [
    ['A l\'edat mitjana, on vivien els senyors feudals?', 'In the Middle Ages, where did feudal lords live?', ['en castells', 'in castles'], [['en gratacels', 'in skyscrapers'], ['en coves', 'in caves']], '🏰'],
    ['Qui eren els que treballaven la terra per al senyor?', 'Who worked the land for the lord?', ['els pagesos', 'the peasants'], [['els reis', 'kings'], ['els astronautes', 'astronauts']], '🌾'],
    ['Quin comte és considerat un dels fundadors de Catalunya?', 'Which count is considered a founder of Catalonia?', ['Guifré el Pilós', 'Wilfred the Hairy'], [['Jaume Primer', 'James I'], ['Colom', 'Columbus']], '🛡️'],
    ['Quins edificis amb arcs rodons i parets gruixudes es feien al principi de l\'edat mitjana?', 'What buildings with round arches and thick walls were made early in the Middle Ages?', ['esglésies romàniques', 'Romanesque churches'], [['gratacels', 'skyscrapers'], ['estadis', 'stadiums']], '⛪'],
    ['Qui copiava els llibres a mà als monestirs?', 'Who copied books by hand in monasteries?', ['els monjos', 'monks'], [['les impressores', 'printers'], ['els cavallers', 'knights']], '📖'],
  ] };
  P['so4-economy'] = { k: 'sort', q: ['Sector primari, secundari o terciari?', 'Primary, secondary or tertiary sector?'],
    bins: [['p', '🌾', 'Primari', 'Primary'], ['s', '🏭', 'Secundari', 'Secondary'], ['t', '🛎️', 'Terciari', 'Tertiary']],
    items: [['🧑‍🌾', 'pagesa', 'farmer', 'p'], ['🎣', 'pescador', 'fisher', 'p'], ['🪓', 'llenyataire', 'lumberjack', 'p'], ['🏭', 'treballador de fàbrica', 'factory worker', 's'], ['👷', 'paleta', 'builder', 's'], ['🔧', 'fusteria de mobles', 'furniture maker', 's'],
      ['🧑‍🏫', 'mestra', 'teacher', 't'], ['🧑‍⚕️', 'metge', 'doctor', 't'], ['🛒', 'botiguera', 'shopkeeper', 't'], ['🚕', 'taxista', 'taxi driver', 't']] };
  P['so4-europe'] = { k: 'quiz', items: [
    ['Quina és la capital de França?', 'What is the capital of France?', ['París', 'Paris'], [['Roma', 'Rome'], ['Berlín', 'Berlin']], '🗼'],
    ['Quina és la capital d\'Itàlia?', 'What is the capital of Italy?', ['Roma', 'Rome'], [['Madrid', 'Madrid'], ['Lisboa', 'Lisbon']], '🏛️'],
    ['Quina és la capital d\'Espanya?', 'What is the capital of Spain?', ['Madrid', 'Madrid'], [['Barcelona', 'Barcelona'], ['Sevilla', 'Seville']], '🏙️'],
    ['Quina és la capital del Regne Unit?', 'What is the capital of the United Kingdom?', ['Londres', 'London'], [['Dublín', 'Dublin'], ['Edimburg', 'Edinburgh']], '🎡'],
    ['Quina moneda fan servir molts països europeus?', 'Which currency do many European countries use?', ['l\'euro', 'the euro'], [['el dòlar', 'the dollar'], ['el ien', 'the yen']], '💶'],
    ['Quin país petit és entre Catalunya i França, als Pirineus?', 'Which small country lies between Catalonia and France, in the Pyrenees?', ['Andorra', 'Andorra'], [['Mònaco', 'Monaco'], ['Suïssa', 'Switzerland']], '🏔️'],
  ] };
  P['so4-climate'] = { k: 'quiz', items: [
    ['Com és el clima mediterrani a l\'estiu?', 'What is the Mediterranean climate like in summer?', ['calorós i sec', 'hot and dry'], [['gelat', 'freezing'], ['amb neu cada dia', 'snowy every day']], '☀️'],
    ['On fa més fred a l\'hivern: a la costa o al Pirineu?', 'Where is it colder in winter: the coast or the Pyrenees?', ['al Pirineu', 'in the Pyrenees'], [['a la costa', 'on the coast']], '🏔️'],
    ['Amb quin aparell mesurem la temperatura?', 'What tool measures temperature?', ['el termòmetre', 'the thermometer'], [['el pluviòmetre', 'the rain gauge'], ['la brúixola', 'the compass']], '🌡️'],
    ['Amb quin aparell mesurem la pluja?', 'What tool measures rain?', ['el pluviòmetre', 'the rain gauge'], [['el termòmetre', 'the thermometer'], ['el penell', 'the weather vane']], '🌧️'],
    ['El penell ens indica...', 'A weather vane shows...', ['d\'on bufa el vent', 'where the wind blows from'], [['quina hora és', 'what time it is'], ['quanta pluja cau', 'how much rain falls']], '🐓'],
  ] };

  P['ro4-algo'] = { k: 'order', icon: '🤖', items: [
    { ca: 'Algorisme per rentar-se les mans', en: 'Algorithm to wash your hands', s: [['🚰', 'obrir l\'aixeta', 'turn on the tap'], ['🧼', 'posar sabó', 'add soap'], ['👐', 'fregar 20 segons', 'scrub 20 seconds'], ['💧', 'esbandir', 'rinse'], ['🧻', 'eixugar-se', 'dry']] },
    { ca: 'Algorisme per plantar una llavor', en: 'Algorithm to plant a seed', s: [['🪴', 'omplir el test de terra', 'fill the pot with soil'], ['👆', 'fer un forat', 'make a hole'], ['🌰', 'posar la llavor', 'drop in the seed'], ['🤲', 'tapar-la', 'cover it'], ['💧', 'regar', 'water it']] },
    { ca: 'Algorisme per enviar un missatge', en: 'Algorithm to send a message', s: [['📱', 'obrir l\'aplicació', 'open the app'], ['👤', 'triar el contacte', 'choose the contact'], ['⌨️', 'escriure', 'type'], ['👀', 'repassar-lo', 'check it'], ['📤', 'enviar', 'send']] },
  ] };
  P['ro4-words'] = { k: 'pairs', q: ['Uneix cada paraula de programació amb el seu significat.', 'Match each coding word with its meaning.'],
    items: [['🔁', 'bucle', 'loop', '♾️', 'repetir accions', 'repeat actions'], ['❓', 'condició', 'condition', '🔀', 'si passa això, fes allò', 'if this, then that'], ['🐞', 'error', 'bug', '🛠️', 'una cosa que falla', 'something that fails'],
      ['📋', 'algorisme', 'algorithm', '🪜', 'passos en ordre', 'steps in order'], ['📦', 'variable', 'variable', '🏷️', 'una caixa amb un valor', 'a box holding a value']] };
  P['ro4-ifthen'] = { k: 'quiz', items: [
    ['SI plou ALESHORES agafo el paraigua. Plou. Què faig?', 'IF it rains THEN I take an umbrella. It rains. What do I do?', ['agafo el paraigua', 'take the umbrella'], [['em poso crema solar', 'put on sunscreen'], ['res', 'nothing']], '☂️'],
    ['SI el semàfor és verd ALESHORES passo, SI NO espero. Està vermell. Què faig?', 'IF the light is green THEN go, ELSE wait. It is red. What do I do?', ['espero', 'wait'], [['passo', 'go'], ['corro', 'run']], '🚦'],
    ['SI el número és parell, el robot salta. El número és 7. El robot...', 'IF the number is even, the robot jumps. The number is 7. The robot...', ['no salta', 'does not jump'], [['salta', 'jumps'], ['salta dues vegades', 'jumps twice']], '🤖'],
    ['SI la bateria < 20 % ALESHORES carrega. Bateria: 15 %. Què fa?', 'IF battery < 20% THEN charge. Battery: 15%. What happens?', ['carrega', 'it charges'], [['continua sense carregar', 'keeps going'], ['s\'apaga del tot', 'shuts down']], '🔋'],
    ['SI fa fred I plou, em quedo a casa. Fa fred però no plou. Què faig?', 'IF it is cold AND rainy, I stay home. It is cold but not rainy. What do I do?', ['surto', 'go out'], [['em quedo a casa', 'stay home']], '🏠'],
  ] };
  P['ro4-grid'] = { k: 'quiz', items: [
    ['El robot és a la casella A1. Avança 2 a la dreta. On és?', 'The robot is at A1. It moves 2 right. Where is it?', ['C1', 'C1'], [['A3', 'A3'], ['B1', 'B1'], ['C3', 'C3']], '🤖'],
    ['El robot és a B2. Puja 1 i va 1 a l\'esquerra. On és?', 'The robot is at B2. It goes up 1 and left 1. Where is it?', ['A3', 'A3'], [['C1', 'C1'], ['A1', 'A1'], ['B3', 'B3']], '🤖'],
    ['Per anar d\'A1 a C3, quantes passes calen com a mínim (sense diagonals)?', 'To go from A1 to C3, how many steps at least (no diagonals)?', ['4', '4'], [['2', '2'], ['3', '3'], ['6', '6']], '🤖'],
    ['El robot mira al nord i gira a la dreta. Cap a on mira?', 'The robot faces north and turns right. Which way does it face?', ['a l\'est', 'east'], [['a l\'oest', 'west'], ['al sud', 'south']], '🧭'],
    ['El robot mira a l\'est i gira dues vegades a la dreta. Cap a on mira?', 'The robot faces east and turns right twice. Which way does it face?', ['a l\'oest', 'west'], [['al nord', 'north'], ['a l\'est', 'east']], '🧭'],
  ] };
  P['ro4-safe'] = { k: 'quiz', items: [
    ['Quina contrasenya és més segura?', 'Which password is safer?', ['Gat!Verd27Lluna', 'Gat!Verd27Lluna'], [['1234', '1234'], ['ona', 'ona']], '🔐'],
    ['Què és un virus informàtic?', 'What is a computer virus?', ['un programa que fa mal a l\'ordinador', 'a program that harms the computer'], [['un refredat de l\'ordinador', 'a computer cold'], ['un joc', 'a game']], '🦠'],
    ['Abans de baixar un programa, què fem?', 'Before downloading a program, what do we do?', ['ho demanem a un adult', 'ask a grown-up'], [['ho baixem tot', 'download everything']], '⬇️'],
    ['Què fa una còpia de seguretat?', 'What does a backup do?', ['guarda els fitxers per si es perden', 'saves files in case they are lost'], [['esborra els fitxers', 'deletes files'], ['fa anar més ràpid l\'ordinador', 'makes the computer faster']], '💾'],
    ['És bona idea fer servir la mateixa contrasenya a tot arreu?', 'Is it a good idea to use the same password everywhere?', ['No', 'No'], [['Sí', 'Yes']], '🔑'],
  ] };

  P['ar4-perspective'] = { k: 'quiz', items: [
    ['En un dibuix, les coses que són lluny es dibuixen...', 'In a drawing, things far away are drawn...', ['més petites', 'smaller'], [['més grans', 'bigger'], ['igual', 'the same']], '🏔️'],
    ['La línia on sembla que el cel toca la terra es diu...', 'The line where the sky seems to touch the land is the...', ['horitzó', 'horizon'], [['diagonal', 'diagonal'], ['vora', 'edge']], '🌅'],
    ['Si la llum ve de l\'esquerra, l\'ombra va cap a...', 'If light comes from the left, the shadow goes to the...', ['la dreta', 'right'], [['l\'esquerra', 'left'], ['amunt', 'up']], '🔦'],
    ['Un dibuix ràpid per fer-se una idea es diu...', 'A quick drawing to plan an idea is a...', ['esbós', 'sketch'], [['escultura', 'sculpture'], ['mosaic', 'mosaic']], '✏️'],
    ['Com es diu el primer pla d\'una imatge?', 'What is the part of a picture closest to us?', ['primer pla', 'foreground'], [['fons', 'background'], ['marc', 'frame']], '🖼️'],
  ] };
  P['ar4-orch'] = { k: 'quiz', items: [
    ['Quina família d\'instruments és la més nombrosa de l\'orquestra?', 'Which instrument family is the largest in the orchestra?', ['la corda', 'strings'], [['la percussió', 'percussion'], ['el vent metall', 'brass']], '🎻'],
    ['Quin és l\'instrument de corda més gran de l\'orquestra?', 'Which is the biggest string instrument in the orchestra?', ['el contrabaix', 'the double bass'], [['el violí', 'the violin'], ['la viola', 'the viola']], '🎻'],
    ['El timbal i el triangle són de...', 'Timpani and triangle are...', ['percussió', 'percussion'], [['corda', 'strings'], ['vent fusta', 'woodwinds']], '🔺'],
    ['La flauta travessera és de vent fusta, encara que sigui de...', 'The flute is a woodwind even though it is made of...', ['metall', 'metal'], [['vidre', 'glass'], ['paper', 'paper']], '🪈'],
    ['Quin instrument de vent metall té una vara que s\'allarga?', 'Which brass instrument has a slide?', ['el trombó', 'the trombone'], [['la trompa', 'the horn'], ['el clarinet', 'the clarinet']], '🎺'],
  ] };
  P['ar4-photo'] = { k: 'quiz', items: [
    ['Una foto feta de molt a prop es diu...', 'A photo taken very close is a...', ['primer pla', 'close-up'], [['pla general', 'wide shot'], ['panoràmica', 'panorama']], '📷'],
    ['Una foto que mostra tot un paisatge és un...', 'A photo showing a whole landscape is a...', ['pla general', 'wide shot'], [['primer pla', 'close-up'], ['detall', 'detail']], '🏞️'],
    ['A contrallum, la persona surt...', 'Against the light, the person appears...', ['fosca, com una silueta', 'dark, like a silhouette'], [['molt il·luminada', 'very bright'], ['de colors', 'colorful']], '🌇'],
    ['Què fem abans de fer una foto a una persona?', 'What do we do before taking a photo of someone?', ['demanar-li permís', 'ask permission'], [['res', 'nothing'], ['amagar-nos', 'hide']], '🤳'],
    ['Com es diu una pel·lícula de dibuixos que es mouen?', 'What is a movie of moving drawings called?', ['animació', 'animation'], [['documental', 'documentary'], ['notícies', 'news']], '🎞️'],
  ] };
  P['ar4-songs'] = { k: 'quiz', items: [
    ['«El gegant del Pi ara balla, ara balla...» De quina ciutat és el gegant del Pi?', '"El gegant del Pi..." Which city is the Pi giant from?', ['Barcelona', 'Barcelona'], [['Lleida', 'Lleida'], ['Reus', 'Reus']], '🧍'],
    ['Quina cançó cantem per Nadal fent cagar el tió?', 'Which song do we sing at Christmas for the tió log?', ['«Caga tió»', '"Caga tió"'], [['«Plou i fa sol»', '"Plou i fa sol"'], ['«Sardana de les monges»', '"Sardana de les monges"']], '🪵'],
    ['«Cargol treu banya...» De quin animal parla?', '"Cargol treu banya..." Which animal is it about?', ['el cargol', 'the snail'], [['el bou', 'the ox'], ['la cabra', 'the goat']], '🐌'],
    ['Quina cançó s\'acompanya amb el ball de la sardana?', 'Which music goes with the sardana dance?', ['la música de cobla', 'cobla music'], [['el rap', 'rap'], ['el reggae', 'reggae']], '🎶'],
    ['Quina cançó és un himne de Catalunya?', 'Which song is an anthem of Catalonia?', ['«Els segadors»', '"Els segadors"'], [['«El gall Kiriko»', '"El gall Kiriko"'], ['«La lluna, la pruna»', '"La lluna, la pruna"']], '🎗️'],
  ] };
  P['ar4-design'] = { k: 'pairs', q: ['Uneix cada eina amb el que serveix per fer.', 'Match each tool with what it is used for.'],
    items: [['🖌️', 'pinzell', 'brush', '🎨', 'pintar', 'paint'], ['✂️', 'tisores', 'scissors', '📄', 'retallar', 'cut'], ['📏', 'regle', 'ruler', '➖', 'fer línies rectes', 'draw straight lines'], ['🧽', 'esponja', 'sponge', '🫧', 'fer textures', 'make textures'],
      ['🧲', 'compàs', 'compass', '⚪', 'fer cercles', 'draw circles'], ['🪡', 'agulla', 'needle', '🧵', 'cosir', 'sew']].map((x) => (x[0] === '🧲' ? ['📐', x[1], x[2], x[3], x[4], x[5]] : x)) };
})();
