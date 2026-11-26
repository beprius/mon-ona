/* Continguts de matemàtiques: objectes per comptar, figures, monedes, rellotge i plantilles de problemes.
 * Els exercicis concrets es generen dinàmicament a js/engine/gen-math.js. */
(function () {
  'use strict';
  const OM = window.OM;
  OM.content = OM.content || {};

  // Objectes comptables amb gènere i plural per construir frases correctes en català.
  const O = (e, sg, pl, g) => ({ e, sg, pl, g });
  const objects = [
    O('🍎', 'poma', 'pomes', 'f'), O('🍓', 'maduixa', 'maduixes', 'f'), O('🍌', 'plàtan', 'plàtans', 'm'), O('🐱', 'gat', 'gats', 'm'),
    O('🐶', 'gos', 'gossos', 'm'), O('🐟', 'peix', 'peixos', 'm'), O('🦆', 'ànec', 'ànecs', 'm'), O('🐞', 'marieta', 'marietes', 'f'),
    O('⭐', 'estrella', 'estrelles', 'f'), O('🎈', 'globus', 'globus', 'm'), O('🌸', 'flor', 'flors', 'f'), O('🍪', 'galeta', 'galetes', 'f'),
    O('🚗', 'cotxe', 'cotxes', 'm'), O('🐣', 'pollet', 'pollets', 'm'), O('🍒', 'cirera', 'cireres', 'f'), O('🐸', 'granota', 'granotes', 'f'),
    O('🦋', 'papallona', 'papallones', 'f'), O('🧁', 'magdalena', 'magdalenes', 'f'), O('🐑', 'ovella', 'ovelles', 'f'), O('🐷', 'porc', 'porcs', 'm'),
  ];
  const farm = objects.filter((o) => ['🐶', '🐱', '🦆', '🐣', '🐑', '🐷'].includes(o.e));

  const shapes = [
    { id: 'circle', ca: 'cercle', sides: 0, g: 'm' }, { id: 'square', ca: 'quadrat', sides: 4, g: 'm' },
    { id: 'triangle', ca: 'triangle', sides: 3, g: 'm' }, { id: 'rectangle', ca: 'rectangle', sides: 4, g: 'm' },
    { id: 'star', ca: 'estrella', sides: 10, g: 'f' }, { id: 'heart', ca: 'cor', sides: 0, g: 'm' },
    { id: 'oval', ca: 'oval', sides: 0, g: 'm' }, { id: 'rhombus', ca: 'rombe', sides: 4, g: 'm' },
    { id: 'pentagon', ca: 'pentàgon', sides: 5, g: 'm' }, { id: 'hexagon', ca: 'hexàgon', sides: 6, g: 'm' },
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
    { e: '🍎', ca: 'una poma' }, { e: '🍦', ca: 'un gelat' }, { e: '🧸', ca: 'un ós de peluix' }, { e: '🎈', ca: 'un globus' },
    { e: '🍪', ca: 'una galeta' }, { e: '✏️', ca: 'un llapis' }, { e: '🥐', ca: 'un croissant' }, { e: '🪁', ca: 'un estel' },
    { e: '📒', ca: 'una llibreta' }, { e: '🍭', ca: 'una piruleta' }, { e: '⚽', ca: 'una pilota' }, { e: '🧃', ca: 'un suc' },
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

  OM.content.math = { objects, farm, shapes, colors, coins, shopItems, timeName, hourName, names };
})();
