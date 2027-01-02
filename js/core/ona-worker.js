/* Veu «Ona»: text → fonemes (eSpeak NG) → àudio (model Piper amb ONNX Runtime), fora del fil principal.
 * És fora d'assets/veu/ a posta: les correccions de pronúncia arriben amb cada versió de l'app, sense tornar a baixar la veu. */
import * as ort from '../../assets/veu/ona-1/ort.mjs';
import EspeakNG from '../../assets/veu/ona-1/espeak-ng.js';

const url = (f) => new URL('../../assets/veu/ona-1/' + f, import.meta.url).href;
let espeak, speaker, session, cfg;

/** Paraules que eSpeak llegeix com si no fossin catalanes: es reescriuen perquè les digui bé (només per a la veu). */
const WORDS = { ball: 'vall', balls: 'valls', bull: 'vull', croissant: 'cruassant', croissants: 'cruassants', kiwi: 'quiui', kiwis: 'quiuis', wifi: 'güifi' };
const WORDS_RE = /[\p{L}·]+/gu;
/** Fonemes d'eSpeak que no són els del català central: [com ho diu, com s'ha de dir]. */
const SOUNDS = [
  [/ɲ[ʃʒsz](?=[\s.,;:!?]|$)/g, 'ɲjs'],            // «menys», «anys», «banys»: la «ny» se sent clara i la «s» no sona «x»
  [/ɛl(?=[\s.,;:!?]|$)/g, 'eːl'],                 // «cel», «mel», «gel»: el model obre massa la «e» davant de la «l» final i sonava «sal»
  [/ˈɔ(?=[lnr][bβdðfɡɣklmnpstzʃʒ])/g, 'ˈɔː'],       // «morta», «sons», «sols»: amb la «o» més llarga no s'acosta tant a una «a»
  [/fɾuˈit/g, 'fɾˈujt'],                          // fruita, fruites
  [/[rɾ]əˈinə/g, 'rˈejnə'],                        // reina, reines (amb la erra forta)
  [/kəsiupˈeə/g, 'kˌasiˌopˈeə'],                   // Cassiopea: seguit, el model es menjava les vocals («cassipea»)
  // «gui»: el model diu [ɡi] i [ɣi] com si fossin «ji» («tinguis» → «tinjis»). Una vocal brevíssima enmig fa que la «g» soni:
  [/[ɡɣ]i(?=[^\sˈ]+ˈ)/g, 'ɡɨi'],                   // abans de la síl·laba forta: guitarra, guineu
  [/[ɡɣ]([ˈˌ]?)i/g, 'ɡ$1ʊi'],                      // la resta: tinguis, sigui, joguina, seguida
  [/[ʃʒ](?=[\s.,;:!?]|$)/g, 'ʃʃ'],                 // «reprodueix», «peix», «calaix»: la «ix» final gairebé no se sentia
  [/əʃˈɔ/g, 'əˈʃʃɔ'],                              // «això»: sonava «ajò»
  [/r(?=ˈ?[aeiouəɛɔjw])/g, 'rɾ'],                   // erra forta («res», «rellotge», «torre»): sonava «des», «dellotge», «tore»
  [/[ɡɣ]ə/g, 'ɡʌ'],                                // «galetes», «llarga»: sonava «jaletes», «llarja»
  [/([uɔ])ʒə/g, '$1ʒɐ'],                           // «pluja» (sonava «plusa»); «roja», «boja» («rosa»)
  [/pɾˈew/g, 'pɾˈɛw'], [/flˈotə/g, 'flˈɔtə'], [/kˈorn/g, 'kˈɔrn'], [/([bβ]ˈ)ek(?=[\s.,;:!?]|$)/g, '$1ɛk'],   // preu, flota, corn, bec
  [/([bβ]lˈ)e(m[əa])/g, '$1ɛ$2'], [/(istˈ)e(mə)/g, '$1ɛ$2'], [/(ərfˈ)e(kt)/g, '$1ɛ$2'],                       // problema, sistema, perfecte
  [/pˈe(z[əi])/g, 'pˈɛ$1'], [/dˈe(zə)/g, 'dˈɛ$1'], [/rinusəɾˈo/g, 'rinusəɾˈɔ'],                          // pesa, desa, rinoceront
];

/** Arranjaments del text abans de passar-lo a fonemes. */
function cleanText(t) {
  return t.replace(/\bl['’]11\b/gi, "l'onze").replace(/\bl['’]1\b/gi, "l'u")   // si no, diu «ela onze»
    .replace(WORDS_RE, (w) => WORDS[w.toLowerCase()] || w)
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ')                   // si no, llegeix el nom dels emojis
    .replace(/\s\/\s/g, ', ').replace(/[«»“”"()]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
const fixPhonemes = (p) => SOUNDS.reduce((x, [re, to]) => x.replace(re, to), p);
function phonemes(text) {
  const parts = cleanText(text).match(/(?:[^.!?;:,…]|[.,:](?=\S))+(?:[.!?…]+|[;:,])?\s*/g) || [];
  const out = parts.map((c) => {
    c = c.trim();
    const end = (c.match(/[.!?;:,…]+$/) || [''])[0];
    const ph = espeak.UTF8ToString(speaker.text_to_phonemes(end ? c.slice(0, -end.length) : c, true).ptr).replace(/_/g, '').trim();
    return ph ? ph + (end ? end[0].replace('…', '.') : '') : '';
  }).filter(Boolean).join(' ');
  return fixPhonemes(out).normalize('NFD');
}

async function init() {
  const [m, c, w] = await Promise.all([fetch(url('ona.onnx')), fetch(url('ona.json')), fetch(url('ort.wasm'))]);
  if (!m.ok || !c.ok || !w.ok) throw new Error('falten fitxers de la veu');
  cfg = await c.json();
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmBinary = await w.arrayBuffer();
  session = await ort.InferenceSession.create(new Uint8Array(await m.arrayBuffer()), { executionProviders: ['wasm'] });
  espeak = await EspeakNG({ locateFile: (f) => url(f) });
  speaker = new espeak.eSpeakNGWorker();
  speaker.set_voice('ca');
  await synth('Hola.', 1);   // la primera vegada és més lenta: que no li toqui a l'infant
}

async function synth(text, length) {
  const ph = phonemes(text), ids = [cfg.ids['^'], cfg.ids._];
  for (const ch of ph) if (ch in cfg.ids) ids.push(cfg.ids[ch], cfg.ids._);
  if (ids.length < 3) return { pcm: new Float32Array(0), ph };
  ids.push(cfg.ids.$);
  const out = await session.run({
    input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]),
    input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor('float32', Float32Array.from([0.667, length, 0.8]), [3]),
  });
  const pcm = Float32Array.from(out[session.outputNames[0]].data);
  let max = 0.01;
  for (let i = 0; i < pcm.length; i++) max = Math.max(max, Math.abs(pcm[i]));
  for (let i = 0; i < pcm.length; i++) pcm[i] *= 0.9 / max;
  return { pcm, ph };
}

let queue = init().then(() => postMessage({ ready: true }), (e) => { postMessage({ failed: String((e && e.message) || e) }); throw e; });
queue.catch(() => {});
onmessage = (e) => {
  const { id, text, length } = e.data;
  queue = queue.then(() => synth(text, length)).then(
    (r) => postMessage({ id, pcm: r.pcm, ph: r.ph, rate: cfg.rate }, [r.pcm.buffer]),
    (er) => postMessage({ id, error: String((er && er.message) || er) }));
};
