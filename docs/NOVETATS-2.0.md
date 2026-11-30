# Novetats de la versió 2.0

## Resum

| | Abans (1.6) | Ara (2.0) |
|---|---|---|
| Mons | 3 | **4** (nou: el món de la lògica) |
| Parades | 99 (32 + 25 + 42) | **200** (50 per món) |
| Conceptes adaptatius (lliçons) | 53 | 133 |
| Tipus d'activitat (components) | 10 | **23** |
| Contes en català | 8 | 11 |
| Temes d'anglès | 16 | 19 (joguines, natura, oficis) |
| Medalles | 21 | 27 |
| Dispositius | Ordinador | Ordinador, tauleta (iPad) i mòbil |

## 1. El món de la lògica (50 parades)

Un món nou, de color lila, amb un mapa de camí puntejat i cinc regions, cadascuna acabada amb una porta:
🌈 La vall dels colors · 🌲 El bosc dels misteris · 🤖 Les muntanyes dels robots · 🏴‍☠️ L'illa dels pirates · 🏰 El castell de les estrelles.

Treballa sèries i patrons (colors, figures, animals, combinats, errors), classificació (colors, formes, mides, animals,
funció, dos criteris), l'intrús (també amb la regla amagada), històries per ordenar (de 3 a 6 vinyetes), causa i efecte,
copiar mosaics, construir de memòria, simetries, buscar diferències, objectes amagats, ombres, girs, analogies, detectius,
orientació espacial (dreta, esquerra, a sobre, a sota, davant, darrere), laberints, recorreguts planificats,
programació per blocs amb bucles, trencaclosques, peça que falta, tangram, sudokus de colors i d'animals,
torres de cubs, taules lògiques, memòria de parelles i les «llums que canten» (memòria de seqüències).

Les parades que repeteixen una mecànica (per exemple «Programa el robot» → «El robot explorador» → «Robots amb bucles»)
comencen amb més dificultat (`lvlMin`), de manera que la mecànica creix amb l'Ona.

## 2. Món dels números: parades 26-50

La taula del 100, salts de 2/5/10, la recta numèrica, parells i senars, amics del 10, càlcul mental, descompondre
números, construir números amb blocs de base 10, sumes i restes de dues xifres (amb i sense portar-ne), repartir a parts iguals,
files i grups (multiplicació), longitud, pes (balança), capacitat, posar l'hora movent les agulles, el canvi a la botiga,
gràfics, cossos geomètrics, ordenar fins a 100, problemes de cada dia, taules del 2, 5 i 10, i dues portes noves.

## 3. Món de les lletres: parades 33-50

Lectura de síl·labes en lletra de pal (directes, inverses, travades i tancades), ajuntar síl·labes, rimes, vocals i consonants,
l'abecedari, articles, singular i plural, contraris, paraules per famílies, ordenar frases, cert o fals, llegir i fer,
comprensió lectora, tres contes nous i dues portes.

## 4. Món de l'anglès: parades 43-50

Temes nous (Toys, Nature, Jobs), classificar per categories (Sort It!), preposicions amb escenes (Where Is It?),
contraris (Big and Small), llegir i relacionar paraules amb dibuixos (Match It!) i una porta final.

## 5. Nous components interactius

Classificar (arrossegar o tocar), trobar a l'escena, pintar quadrícules (còpia, mirall, memòria), sudoku, programar,
recorreguts i laberints, trencaclosques, tangram (amb gir de peces), recta numèrica, què ha desaparegut, relacionar parelles,
les llums que canten, blocs de base 10, posar l'hora, i ordenar vinyetes il·lustrades.
Tots es poden fer amb un clic o un toc (triar i després col·locar), arrossegant (Pointer Events: ratolí, trackpad i dit) i,
quan té sentit, amb el teclat. Cap té límit de temps i els errors no penalitzen: donen pistes de veu i visuals.

## 6. Tauleta i mòbil

- La pantalla d'inici mostra els 4 mons en una fila a l'ordinador, en 2×2 a la tauleta i al mòbil.
- Mides, mapes i activitats s'adapten a la pantalla; al mòbil en vertical, les activitats grans recomanen girar-lo.
- Arrossegar no fa moure la pàgina (`touch-action`), i els botons no fan zoom en tocar-los dues vegades.
- Els minijocs tenen botons tàctils (fletxes i saltar) i les instruccions de veu canvien a «toca» en pantalles tàctils.
- «Lletres al teclat» deixa tocar les tecles del dibuix quan no hi ha teclat físic.
- A l'ordinador no canvia res: totes les adaptacions són per a pantalles més petites o tàctils.

## 7. Panell dels pares

Progrés de cada un dels 4 mons (parades fetes sobre 50, temps dels últims 30 dies, encerts), progrés global sobre 200,
evolució setmanal del raonament lògic, resultats per tipus d'activitat de lògica (sèries, classificar, memòria,
espai, programació...), resultats per tipologia (lliçons, portes, contes, jocs...), conceptes assolits i a reforçar,
temps per món al gràfic setmanal i a l'exportació CSV (columna nova `minuts_logica`).

## 8. Actualitzacions i memòria cau

- El service worker ara carrega sempre els fitxers de la xarxa (revalidant-los) i només fa servir la memòria cau quan no hi ha
  connexió. Així, en publicar una versió nova, el navegador agafa tots els fitxers nous alhora.
- `index.html` afegeix `?v=2` als fitxers: és el que permet que l'actualització des de la 1.6 (que tenia un service worker
  diferent) carregui la versió 2.0 sencera des del primer moment. No cal canviar-lo en futures versions.
- Si l'app està oberta quan s'activa una versió nova, es recarrega sola quan l'infant torna a l'inici, al menú o al mapa.
- GitHub Pages diu als navegadors que guardin els fitxers 10 minuts: després de publicar, pot trigar fins a 10 minuts a arribar.

## 9. Compatibilitat amb el progrés de la versió anterior

- **No s'ha canviat l'estructura de les dades** (`SCHEMA_VERSION` continua sent 3): s'hi afegeixen camps nous
  (`progress.logic`, `areaOffset.logic`, temps diari de lògica), que la funció de càrrega omple automàticament.
  Per això una còpia de la 2.0 també es pot obrir amb una 1.6 (en un altre dispositiu encara no actualitzat).
- **Cap identificador de parada ha canviat**: les noves s'han afegit al final de cada món. Les 25 parades del món dels números
  que l'Ona ja ha fet continuen fetes i la següent que es desbloqueja és la 26.
- Es conserven estrelles, monedes, experiència, nivells, medalles, adhesius, compres, el drac i la casa, l'historial,
  les estadístiques, la configuració i les veus.
- S'han comprovat automàticament l'actualització (mateix navegador, versió antiga → nova) i la importació d'una còpia JSON
  de la versió anterior: vegeu `tests/migration_v2.py`.

## 10. Fitxers

Nous: `js/content/logic.js`, `js/content/more.js`, `js/engine/gen-logic.js`, `js/engine/gen-more.js`, `js/ui/widgets2.js`,
`docs/PARADES.md`, `docs/NOVETATS-2.0.md`, `tests/solve_test.py`, `tests/migration_v2.py`.

Modificats: `index.html`, `sw.js`, `css/main.css`, `js/app.js`, `js/core/util.js`, `js/core/schema.js`, `js/core/store.js`,
`js/core/sound.js`, `js/core/adaptive.js`, `js/core/rewards.js`, `js/content/curriculum.js`, `js/engine/session.js`,
`js/ui/core.js`, `js/ui/widgets.js`, `js/screens/activity.js`, `js/screens/home.js`, `js/screens/media.js`, `js/screens/rewards.js`,
`js/screens/parents.js`, `js/games/minigames.js`, `README.md`, `docs/*.md`, `tests/*.py`.

**No s'ha eliminat ni canviat de nom cap fitxer.**
