/* Contingut del món de les emocions (v2.3): «Creixement en harmonia» del currículum d'infantil (Decret 21/2023)
 * i educació en valors de primer cicle. Dades pures: emocions, situacions, dilemes, hàbits, seguretat i seqüències.
 * Les emocions es diuen en femení quan parlen de «la cara» i segons el gènere de l'infant quan parlen d'ell (`m`/`f`). */
(function () {
  'use strict';
  const OM = window.OM;

  // id, emoji, català (masculí, femení), anglès
  const emotions = [
    { id: 'happy', e: '😄', m: 'content', f: 'contenta', en: 'happy' },
    { id: 'sad', e: '😢', m: 'trist', f: 'trista', en: 'sad' },
    { id: 'angry', e: '😠', m: 'enfadat', f: 'enfadada', en: 'angry' },
    { id: 'scared', e: '😨', m: 'espantat', f: 'espantada', en: 'scared' },
    { id: 'surprised', e: '😮', m: 'sorprès', f: 'sorpresa', en: 'surprised' },
    { id: 'tired', e: '😴', m: 'cansat', f: 'cansada', en: 'tired' },
    { id: 'calm', e: '😌', m: 'tranquil', f: 'tranquil·la', en: 'calm' },
  ];
  // Les tres primeres són les bàsiques (I3); la resta s'afegeixen amb el nivell.
  const basic = ['happy', 'sad', 'angry', 'scared'];

  // Situacions: com et sentiries? (segona persona; l'emoció és la més habitual, no l'única possible)
  const S = (e, emo, ca, en, lvl) => ({ e, emo, ca, en, lvl: lvl || 1 });
  const situations = [
    S('🎂', 'happy', 'Avui és el teu aniversari i et fan una festa.', 'Today is your birthday and you have a party.'),
    S('🍦', 'sad', 'El gelat t\'ha caigut a terra.', 'Your ice cream fell on the floor.'),
    S('🧱', 'angry', 'Un nen t\'ha tirat la torre a propòsit.', 'A kid knocked down your tower on purpose.'),
    S('⛈️', 'scared', 'És de nit i se sent un tro molt fort.', 'It is night and there is a very loud thunder.'),
    S('🎁', 'surprised', 'Obres una capsa i en surt un gatet.', 'You open a box and a kitten jumps out.', 2),
    S('🏖️', 'tired', 'Has jugat tot el dia a la platja i ja és de nit.', 'You played at the beach all day and now it is night.', 2),
    S('📖', 'calm', 'L\'àvia t\'explica un conte al sofà.', 'Grandma reads you a story on the sofa.', 3),
    S('🧸', 'sad', 'No trobes el teu ninot preferit.', 'You cannot find your favorite stuffed animal.'),
    S('🚲', 'happy', 'Per primer cop vas amb bicicleta sense caure.', 'For the first time you ride a bike without falling.'),
    S('🖍️', 'angry', 'Algú t\'agafa les ceres sense demanar-les.', 'Someone takes your crayons without asking.', 2),
    S('🐕', 'scared', 'Un gos molt gran borda molt fort.', 'A very big dog barks very loudly.'),
    S('🎉', 'surprised', 'Entres a casa i tothom crida: sorpresa!', 'You walk in and everybody shouts: surprise!', 2),
    S('⛰️', 'tired', 'Has caminat molt per la muntanya.', 'You walked a lot in the mountains.', 3),
    S('🎶', 'calm', 'Escoltes música suau al llit abans de dormir.', 'You listen to soft music in bed before sleeping.', 3),
    S('👵', 'happy', 'Ve l\'àvia a veure\'t i et fa una abraçada.', 'Grandma comes to visit and gives you a hug.'),
    S('🎈', 'sad', 'Se t\'ha escapat el globus i ja no el pots agafar.', 'Your balloon flew away and you cannot catch it.'),
  ];

  // Dilemes: què és una bona idea? (una resposta bona i diverses que no ho són)
  // grup: calm (quan estic enfadat o trist), friends (amics i convivència), help (ajudar)
  const D = (grp, e, ca, en, good, bad, lvl) => ({ grp, e, ca, en, good, bad, lvl: lvl || 1 });
  const dilemmas = [
    D('calm', '😠', 'Estàs molt enfadat i tens ganes de cridar. Què pots fer?', 'You are very angry and want to yell. What can you do?',
      ['🌬️', 'Respirar a poc a poc.', 'Breathe slowly.'], [['👊', 'Pegar algú.', 'Hit someone.'], ['💥', 'Llençar les joguines.', 'Throw your toys.'], ['📢', 'Cridar molt fort.', 'Shout very loudly.']]),
    D('calm', '😢', 'Estàs trist perquè ha marxat un amic. Què et pot ajudar?', 'You are sad because a friend moved away. What can help you?',
      ['🤗', 'Explicar-ho a algú de casa.', 'Tell someone at home.'], [['🙈', 'Amagar-te i no dir res.', 'Hide and say nothing.'], ['💥', 'Trencar un dibuix.', 'Tear up a drawing.']]),
    D('calm', '🧩', 'El trencaclosques no et surt i t\'estàs enfadant. Què pots fer?', 'The puzzle is not working and you are getting angry. What can you do?',
      ['🙋', 'Demanar ajuda.', 'Ask for help.'], [['💥', 'Llençar les peces.', 'Throw the pieces.'], ['😤', 'Dir que ets un desastre.', 'Say you are terrible at it.']], 2),
    D('calm', '😨', 'Tens por de la foscor a l\'hora de dormir. Què pots fer?', 'You are afraid of the dark at bedtime. What can you do?',
      ['💡', 'Demanar un llumet petit.', 'Ask for a small night light.'], [['🏃', 'Sortir de casa.', 'Leave the house.'], ['🙊', 'No dir-ho a ningú.', 'Not tell anyone.']], 2),
    D('calm', '🔟', 'Estàs nerviós abans d\'una actuació. Què et pot calmar?', 'You are nervous before a show. What can calm you down?',
      ['🔢', 'Comptar fins a deu a poc a poc.', 'Count slowly to ten.'], [['🏃', 'Marxar corrents.', 'Run away.'], ['📢', 'Cridar als altres.', 'Yell at the others.']], 3),
    D('friends', '🧸', 'Un amic no té cap joguina per jugar. Què pots fer?', 'A friend has no toy to play with. What can you do?',
      ['🤝', 'Compartir la teva.', 'Share yours.'], [['🙅', 'Amagar-les totes.', 'Hide all of them.'], ['😝', 'Riure\'t d\'ell.', 'Laugh at him.']]),
    D('friends', '🤕', 'Un company ha caigut i plora. Què pots fer?', 'A classmate fell down and is crying. What can you do?',
      ['🤗', 'Preguntar-li si està bé i avisar la mestra.', 'Ask if he is OK and tell the teacher.'], [['😂', 'Riure.', 'Laugh.'], ['🚶', 'Marxar com si res.', 'Walk away.']]),
    D('friends', '👫', 'Tothom té ganes de baixar pel tobogan alhora. Què és el millor?', 'Everybody wants to go down the slide at the same time. What is best?',
      ['⏳', 'Fer fila i esperar el torn.', 'Line up and wait your turn.'], [['💢', 'Empènyer per passar primer.', 'Push to go first.'], ['📢', 'Cridar fins que et deixin.', 'Shout until they let you.']], 2),
    D('friends', '🖍️', 'Has trencat el dibuix d\'una amiga sense adonar-te\'n. Què fas?', 'You tore your friend\'s drawing by accident. What do you do?',
      ['🙏', 'Demanar perdó i ajudar-la a fer-ne un altre.', 'Say sorry and help her make a new one.'], [['🙈', 'Dir que no has estat tu.', 'Say it was not you.'], ['🚶', 'Fer veure que no ho has vist.', 'Pretend you did not see it.']], 2),
    D('friends', '👋', 'Hi ha una nena nova a classe que està sola. Què pots fer?', 'There is a new girl in class who is alone. What can you do?',
      ['😊', 'Dir-li hola i convidar-la a jugar.', 'Say hello and invite her to play.'], [['🙅', 'No fer-li cas.', 'Ignore her.'], ['🤫', 'Parlar malament d\'ella.', 'Say mean things about her.']], 3),
    D('friends', '⚽', 'En un joc, el teu equip perd. Què fas?', 'Your team loses a game. What do you do?',
      ['🤝', 'Felicitar l\'altre equip.', 'Congratulate the other team.'], [['😤', 'Dir que han fet trampa.', 'Say they cheated.'], ['💥', 'Xutar la pilota lluny.', 'Kick the ball away.']], 3),
    D('help', '🍽️', 'Heu acabat de sopar. Com pots ajudar a casa?', 'Dinner is over. How can you help at home?',
      ['🧽', 'Endur-te el plat a la cuina.', 'Take your plate to the kitchen.'], [['📺', 'Anar a veure la tele.', 'Go watch TV.'], ['🙅', 'Deixar-ho tot a la taula.', 'Leave everything on the table.']]),
    D('help', '🧸', 'Les joguines són per tot el terra. Què fem?', 'The toys are all over the floor. What do we do?',
      ['🧺', 'Recollir-les i desar-les.', 'Pick them up and put them away.'], [['🦶', 'Trepitjar-les.', 'Step on them.'], ['🚪', 'Tancar la porta i marxar.', 'Close the door and leave.']]),
    D('help', '👴', 'L\'avi porta unes bosses molt pesades. Què fas?', 'Grandpa is carrying very heavy bags. What do you do?',
      ['💪', 'Ajudar-lo amb una bossa petita.', 'Help him with a small bag.'], [['🏃', 'Córrer davant seu.', 'Run ahead of him.'], ['🙈', 'Fer veure que no el veus.', 'Pretend you do not see him.']], 2),
    D('help', '🌱', 'Les plantes del balcó estan seques. Què pots fer?', 'The plants on the balcony are dry. What can you do?',
      ['💧', 'Regar-les amb un adult.', 'Water them with a grown-up.'], [['✂️', 'Tallar-les.', 'Cut them.'], ['🙅', 'No fer res.', 'Do nothing.']], 2),
  ];

  // Està bé o no està bé? (convivència)
  const actions = [
    { e: '🤝', ca: 'Compartir', en: 'Sharing', ok: true }, { e: '🙏', ca: 'Dir gràcies', en: 'Saying thank you', ok: true },
    { e: '🤗', ca: 'Demanar perdó', en: 'Saying sorry', ok: true }, { e: '⏳', ca: 'Esperar el torn', en: 'Waiting your turn', ok: true },
    { e: '🧺', ca: 'Ajudar a recollir', en: 'Helping clean up', ok: true }, { e: '👋', ca: 'Saludar', en: 'Saying hello', ok: true },
    { e: '💞', ca: 'Consolar un amic', en: 'Comforting a friend', ok: true }, { e: '🙋', ca: 'Aixecar la mà per parlar', en: 'Raising your hand to talk', ok: true },
    { e: '👊', ca: 'Pegar', en: 'Hitting', ok: false }, { e: '😝', ca: 'Riure\'s dels altres', en: 'Making fun of others', ok: false },
    { e: '✋', ca: 'Prendre coses sense demanar', en: 'Taking things without asking', ok: false }, { e: '📢', ca: 'Cridar a classe', en: 'Shouting in class', ok: false },
    { e: '💥', ca: 'Trencar les coses dels altres', en: 'Breaking other people\'s things', ok: false }, { e: '🗑️', ca: 'Llençar papers a terra', en: 'Throwing paper on the ground', ok: false },
  ];

  // Menjar: cada dia o de tant en tant (hàbits saludables, sense «bo» o «dolent»)
  const foods = [
    { e: '🍎', ca: 'poma', en: 'apple', daily: true }, { e: '🍌', ca: 'plàtan', en: 'banana', daily: true }, { e: '🥕', ca: 'pastanaga', en: 'carrot', daily: true },
    { e: '🥦', ca: 'bròquil', en: 'broccoli', daily: true }, { e: '🥛', ca: 'llet', en: 'milk', daily: true }, { e: '💧', ca: 'aigua', en: 'water', daily: true },
    { e: '🍞', ca: 'pa', en: 'bread', daily: true }, { e: '🍊', ca: 'taronja', en: 'orange', daily: true }, { e: '🍅', ca: 'tomàquet', en: 'tomato', daily: true },
    { e: '🍭', ca: 'piruleta', en: 'lollipop', daily: false }, { e: '🍩', ca: 'dònut', en: 'donut', daily: false }, { e: '🍟', ca: 'patates fregides', en: 'fries', daily: false },
    { e: '🍫', ca: 'xocolata', en: 'chocolate', daily: false }, { e: '🍬', ca: 'caramel', en: 'candy', daily: false }, { e: '🧁', ca: 'magdalena', en: 'cupcake', daily: false },
    { e: '🥤', ca: 'refresc', en: 'soda', daily: false },
  ];

  // Què necessito? (hàbits i autonomia: cada cosa amb el que necessitem)
  const needs = [
    ['🦷', '🪥', 'dents', 'raspall'], ['👐', '🧼', 'mans', 'sabó'], ['🌧️', '☂️', 'pluja', 'paraigua'], ['❄️', '🧤', 'fred', 'guants'],
    ['☀️', '🕶️', 'sol', 'ulleres de sol'], ['😴', '🛏️', 'son', 'llit'], ['🤕', '🩹', 'ferida', 'tireta'], ['🍝', '🍴', 'macarrons', 'forquilla'],
    ['🚲', '⛑️', 'bicicleta', 'casc'], ['🏊', '🩱', 'piscina', 'banyador'], ['🦶', '🧦', 'peus', 'mitjons'], ['🥣', '🥄', 'sopa', 'cullera'],
  ];

  // Parts del cos (I3)
  const body = [
    { e: '👃', ca: 'el nas', en: 'the nose' }, { e: '👂', ca: 'l\'orella', en: 'the ear' }, { e: '👁️', ca: 'l\'ull', en: 'the eye' },
    { e: '👄', ca: 'la boca', en: 'the mouth' }, { e: '✋', ca: 'la mà', en: 'the hand' }, { e: '🦶', ca: 'el peu', en: 'the foot' },
    { e: '🦷', ca: 'la dent', en: 'the tooth' }, { e: '💪', ca: 'el braç', en: 'the arm' }, { e: '🦵', ca: 'la cama', en: 'the leg' },
  ];

  // Seguretat: què fem? (una resposta bona)
  const safety = [
    { e: '🚦', ca: 'El semàfor dels vianants està vermell. Què fem?', en: 'The walk light is red. What do we do?', good: ['✋', 'Ens esperem.', 'We wait.'], bad: [['🏃', 'Creuem corrents.', 'We run across.']] },
    { e: '🔌', ca: 'Hi ha un endoll a la paret. Què fem?', en: 'There is an outlet on the wall. What do we do?', good: ['🙅', 'No el toquem mai.', 'We never touch it.'], bad: [['👉', 'Hi fiquem el dit.', 'We put a finger in it.']] },
    { e: '🔥', ca: 'Els fogons de la cuina estan encesos. Què fem?', en: 'The stove is on. What do we do?', good: ['🧑', 'Ens allunyem i ho fa un adult.', 'We stay away and let a grown-up do it.'], bad: [['✋', 'Toquem l\'olla.', 'We touch the pot.']] },
    { e: '🚲', ca: 'Anem amb bicicleta. Què ens posem?', en: 'We are going for a bike ride. What do we put on?', good: ['⛑️', 'El casc.', 'A helmet.'], bad: [['👒', 'Un barret de palla.', 'A straw hat.'], ['🕶️', 'Només les ulleres de sol.', 'Just sunglasses.']] },
    { e: '🚗', ca: 'Pugem al cotxe. Què fem primer?', en: 'We get in the car. What do we do first?', good: ['🔒', 'Ens cordem el cinturó.', 'We buckle our seat belt.'], bad: [['🎶', 'Posem música.', 'We turn on music.'], ['🤸', 'Ens quedem drets.', 'We stand up.']] },
    { e: '💊', ca: 'Trobes unes pastilles a la taula. Què fas?', en: 'You find some pills on the table. What do you do?', good: ['🧑', 'Avisar un adult.', 'Tell a grown-up.'], bad: [['😋', 'Menjar-te-les.', 'Eat them.'], ['🎒', 'Guardar-les a la motxilla.', 'Put them in your backpack.']], lvl: 2 },
    { e: '🛒', ca: 'Al supermercat no trobes la teva família. Què fas?', en: 'At the supermarket you cannot find your family. What do you do?', good: ['🧑‍💼', 'Demanar ajuda a algú que hi treballa.', 'Ask someone who works there for help.'], bad: [['🚪', 'Sortir sol al carrer.', 'Go out to the street alone.'], ['🚗', 'Anar amb un desconegut.', 'Go with a stranger.']], lvl: 2 },
    { e: '🏊', ca: 'Anem a la piscina. Com ens banyem?', en: 'We go to the pool. How do we swim?', good: ['🧑', 'Sempre amb un adult a prop.', 'Always with a grown-up nearby.'], bad: [['🤿', 'Sols a la part fonda.', 'Alone in the deep end.']], lvl: 2 },
    { e: '🦺', ca: 'Hi ha obres al carrer. Per on passem?', en: 'There is construction on the street. Where do we walk?', good: ['🚸', 'Pel camí marcat.', 'On the marked path.'], bad: [['🚧', 'Per dins de les obres.', 'Through the construction site.']], lvl: 3 },
    { e: '📱', ca: 'Un desconegut et demana l\'adreça per internet. Què fas?', en: 'A stranger online asks for your address. What do you do?', good: ['🧑', 'No dir res i avisar un adult.', 'Say nothing and tell a grown-up.'], bad: [['⌨️', 'Escriure-la.', 'Type it.'], ['📸', 'Enviar-li una foto de casa.', 'Send a photo of your house.']], lvl: 4 },
    { e: '🌞', ca: 'Fa molta calor i som a la platja. Què ens cal?', en: 'It is very hot and we are at the beach. What do we need?', good: ['🧴', 'Crema solar, gorra i aigua.', 'Sunscreen, a cap and water.'], bad: [['🧥', 'Un abric gruixut.', 'A thick coat.']] },
  ];

  // Seqüències d'autonomia (s'ordenen amb vinyetes)
  const Q = (id, ca, en, steps) => ({ id, ca, en, steps: steps.map(([e, c, n]) => ({ e, ca: c, en: n })) });
  const sequences = [
    Q('dress', 'Ens vestim', 'Getting dressed', [['🩲', 'Ens posem la roba interior.', 'We put on our underwear.'], ['👕', 'Ens posem la samarreta.', 'We put on our shirt.'], ['👖', 'Ens posem els pantalons.', 'We put on our pants.'], ['🧦', 'Ens posem els mitjons.', 'We put on our socks.'], ['👟', 'Ens posem les sabates.', 'We put on our shoes.']]),
    Q('bag', 'Preparem la motxilla', 'Packing the backpack', [['🎒', 'Obrim la motxilla.', 'We open the backpack.'], ['📚', 'Hi posem els llibres.', 'We put the books in.'], ['🥪', 'Hi posem l\'esmorzar.', 'We put the snack in.'], ['🤐', 'La tanquem.', 'We zip it up.'], ['🏫', 'Anem cap a l\'escola.', 'We go to school.']]),
    Q('calm', 'Quan m\'enfado', 'When I get angry', [['😠', 'M\'enfado molt.', 'I get very angry.'], ['✋', 'M\'aturo.', 'I stop.'], ['🌬️', 'Respiro a poc a poc.', 'I breathe slowly.'], ['🗣️', 'Explico què em passa.', 'I say what is wrong.'], ['🤝', 'Ho solucionem junts.', 'We fix it together.']]),
    Q('table', 'Parem la taula', 'Setting the table', [['🧺', 'Posem les estovalles.', 'We put on the tablecloth.'], ['🍽️', 'Posem els plats.', 'We put out the plates.'], ['🍴', 'Posem els coberts.', 'We put out the forks and spoons.'], ['🥛', 'Posem els gots.', 'We put out the glasses.'], ['😋', 'Ens asseiem a menjar.', 'We sit down to eat.']]),
    Q('sorry', 'Quan m\'equivoco', 'When I make a mistake', [['🥛', 'Se\'m vessa la llet.', 'I spill the milk by accident.'], ['😳', 'M\'adono del que ha passat.', 'I notice what happened.'], ['🙏', 'Demano perdó.', 'I say sorry.'], ['🧽', 'Ajudo a netejar-ho.', 'I help clean it up.']]),
    Q('plant', 'Cuidem una planta', 'Taking care of a plant', [['🪴', 'Posem terra al test.', 'We put soil in the pot.'], ['🌰', 'Hi posem una llavor.', 'We put in a seed.'], ['💧', 'La reguem.', 'We water it.'], ['🌱', 'Surt un brot.', 'A sprout comes up.'], ['🌻', 'Creix una flor.', 'A flower grows.']]),
  ];

  OM.content = OM.content || {};
  OM.content.feel = { emotions, basic, situations, dilemmas, actions, foods, needs, body, safety, sequences };
})();
