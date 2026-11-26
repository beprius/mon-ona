/* Continguts de matemàtiques: objectes per comptar, figures, monedes, rellotge i plantilles de problemes.
 * Els exercicis concrets es generen dinàmicament a js/engine/gen-math.js. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  // Objectes comptables amb gènere i plural per construir frases correctes en català.
  const O = (e, sg, pl, g, esg, epl) => ({ e, sg, pl, g, esg, epl });
  const objects = [
    O('🍎', 'poma', 'pomes', 'f', 'apple', 'apples'), O('🍓', 'maduixa', 'maduixes', 'f', 'strawberry', 'strawberries'), O('🍌', 'plàtan', 'plàtans', 'm', 'banana', 'bananas'), O('🐱', 'gat', 'gats', 'm', 'cat', 'cats'),
    O('🐶', 'gos', 'gossos', 'm', 'dog', 'dogs'), O('🐟', 'peix', 'peixos', 'm', 'fish', 'fish'), O('🦆', 'ànec', 'ànecs', 'm', 'duck', 'ducks'), O('🐞', 'marieta', 'marietes', 'f', 'ladybug', 'ladybugs'),
    O('⭐', 'estrella', 'estrelles', 'f', 'star', 'stars'), O('🎈', 'globus', 'globus', 'm', 'balloon', 'balloons'), O('🌸', 'flor', 'flors', 'f', 'flower', 'flowers'), O('🍪', 'galeta', 'galetes', 'f', 'cookie', 'cookies'),
    O('🚗', 'cotxe', 'cotxes', 'm', 'car', 'cars'), O('🐣', 'pollet', 'pollets', 'm', 'chick', 'chicks'), O('🍒', 'cirera', 'cireres', 'f', 'cherry', 'cherries'), O('🐸', 'granota', 'granotes', 'f', 'frog', 'frogs'),
    O('🦋', 'papallona', 'papallones', 'f', 'butterfly', 'butterflies'), O('🧁', 'magdalena', 'magdalenes', 'f', 'cupcake', 'cupcakes'), O('🐑', 'ovella', 'ovelles', 'f', 'sheep', 'sheep'), O('🐷', 'porc', 'porcs', 'm', 'pig', 'pigs'),
  ];
  const farm = objects.filter((o) => ['🐶', '🐱', '🦆', '🐣', '🐑', '🐷'].includes(o.e));

  const shapes = [
    { id: 'circle', ca: 'cercle', en: 'circle', sides: 0, g: 'm' }, { id: 'square', ca: 'quadrat', en: 'square', sides: 4, g: 'm' },
    { id: 'triangle', ca: 'triangle', en: 'triangle', sides: 3, g: 'm' }, { id: 'rectangle', ca: 'rectangle', en: 'rectangle', sides: 4, g: 'm' },
    { id: 'star', ca: 'estrella', en: 'star', sides: 10, g: 'f' }, { id: 'heart', ca: 'cor', en: 'heart', sides: 0, g: 'm' },
    { id: 'oval', ca: 'oval', en: 'oval', sides: 0, g: 'm' }, { id: 'rhombus', ca: 'rombe', en: 'diamond', sides: 4, g: 'm' },
    { id: 'pentagon', ca: 'pentàgon', en: 'pentagon', sides: 5, g: 'm' }, { id: 'hexagon', ca: 'hexàgon', en: 'hexagon', sides: 6, g: 'm' },
  ];
  const colors = [
    { id: 'red', ca: 'vermell', caf: 'vermella', hex: '#ef4444' }, { id: 'blue', ca: 'blau', caf: 'blava', hex: '#3b82f6' },
    { id: 'yellow', ca: 'groc', caf: 'groga', hex: '#facc15' }, { id: 'green', ca: 'verd', caf: 'verda', hex: '#22c55e' },
    { id: 'purple', ca: 'lila', caf: 'lila', hex: '#a855f7' }, { id: 'orange', ca: 'taronja', caf: 'taronja', hex: '#f97316' },
    { id: 'pink', ca: 'rosa', caf: 'rosa', hex: '#f472b6' },
  ];

  // Monedes d'euro (dibuixades de manera genèrica; valors en cèntims).
  const coins = [
    { v: 1, label: '1c', kind: 'copper' }, { v: 2, label: '2c', kind: 'copper' }, { v: 5, label: '5c', kind: 'copper' },
    { v: 10, label: '10c', kind: 'gold' }, { v: 20, label: '20c', kind: 'gold' }, { v: 50, label: '50c', kind: 'gold' },
    { v: 100, label: '1€', kind: 'bi' }, { v: 200, label: '2€', kind: 'bi2' },
  ];
  const shopItems = [
    { e: '🍎', ca: 'una poma', en: 'an apple' }, { e: '🍦', ca: 'un gelat', en: 'an ice cream' }, { e: '🧸', ca: 'un ós de peluix', en: 'a teddy bear' }, { e: '🎈', ca: 'un globus', en: 'a balloon' },
    { e: '🍪', ca: 'una galeta', en: 'a cookie' }, { e: '✏️', ca: 'un llapis', en: 'a pencil' }, { e: '🥐', ca: 'un croissant', en: 'a croissant' }, { e: '🪁', ca: 'un estel', en: 'a kite' },
    { e: '📒', ca: 'una llibreta', en: 'a notebook' }, { e: '🍭', ca: 'una piruleta', en: 'a lollipop' }, { e: '⚽', ca: 'una pilota', en: 'a ball' }, { e: '🧃', ca: 'un suc', en: 'a juice box' },
  ];

  // Hores en català (sistema de quarts tradicional).
  const hourWords = ['dotze', 'una', 'dues', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu', 'onze', 'dotze'];
  function hourName(h) { h = ((h - 1) % 12 + 12) % 12 + 1; return (h === 1 ? 'la ' : 'les ') + hourWords[h]; }
  function deHour(h) { h = ((h - 1) % 12 + 12) % 12 + 1; const w = hourWords[h]; return /^[aeiouh]/.test(w) ? "d'" + w : 'de ' + w; }
  /** Expressió de l'hora: 3:00 → "les tres en punt", 3:15 → "un quart de quatre", 3:30 → "dos quarts de quatre". */
  function timeName(h, m) {
    if (m === 0) return hourName(h) + ' en punt';
    if (m === 15) return 'un quart ' + deHour(h + 1);
    if (m === 30) return 'dos quarts ' + deHour(h + 1);
    if (m === 45) return 'tres quarts ' + deHour(h + 1);
    return hourName(h) + ' i ' + m;
  }

  const names = ['l\'Ona', 'en Pol', 'la Martina', 'en Jan', 'la Júlia', 'l\'avi', 'la iaia', 'en Max'];
  const namesEn = ['Ona', 'Pol', 'Martina', 'Jan', 'Júlia', 'Grandpa', 'Grandma', 'Max'];
  const enHours = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  /** Hora en anglès americà: 3:00 → "three o'clock", 3:15 → "a quarter past three", 3:30 → "half past three", 3:45 → "a quarter to four". */
  function timeNameEn(h, m) {
    const hw = (x) => enHours[((x - 1) % 12 + 12) % 12 + 1];
    if (m === 0) return hw(h) + " o'clock";
    if (m === 15) return 'a quarter past ' + hw(h);
    if (m === 30) return 'half past ' + hw(h);
    if (m === 45) return 'a quarter to ' + hw(h + 1);
    return hw(h) + ' ' + m;
  }

  OM.content.math = { objects, farm, shapes, colors, coins, shopItems, timeName, timeNameEn, hourName, names, namesEn };
})();
