# Algoritme d'aprenentatge adaptatiu

Tot s'executa localment a `js/core/adaptive.js`, sense serveis d'intel·ligència artificial externs.

## 1. Un model per concepte, no un nivell global

Cada concepte (p. ex. `read.vowels`, `math.add`, `en.animals`) té el seu propi registre:

| Camp | Significat |
|---|---|
| `p` | Estimació de domini entre 0 i 1 |
| `level` | Nivell de dificultat actual (1 a 5) amb què es generen els exercicis |
| `recent` | Últimes 12 puntuacions |
| `n`, `first`, `hinted`, `fails` | Exercicis totals, encerts al primer intent, encerts amb ajuda, no resolts |
| `atLevel` | Exercicis fets al nivell actual |
| `needs` | Marca «cal reforçar» |
| `lastSeen` | Última vegada que s'ha practicat |

Així l'Ona pot tenir, per exemple, sumes al nivell 4, lletres al nivell 2 i animals en anglès al nivell 1.

## 2. Puntuació de cada exercici

Es diferencia l'encert al primer intent de l'encert després d'ajuda:

| Resultat | Puntuació `s` |
|---|---|
| Correcte al primer intent, sense pistes | 1 |
| Correcte amb 1 error o 1 pista | 0,6 |
| Correcte amb més ajuda | 0,3 |
| No resolt (es mostra la solució al tercer error) | 0 |

Els exercicis de pronunciació («escolta i repeteix») **no** es puntuen, perquè el reconeixement de veu no és una avaluació fiable.

## 3. Actualització del domini

Mitjana mòbil exponencial amb taxa d'aprenentatge decreixent:

```
alpha = max(0,1 ; 0,35 / sqrt(1 + n/4))
p = p + alpha · (s − p)
```

Al principi el model s'adapta de pressa; amb més dades, és més estable i un error aïllat no l'afecta gaire.

## 4. Pujar i baixar de nivell

- **Pujar:** si s'han fet com a mínim 4 exercicis al nivell actual i la mitjana dels 5 últims és ≥ 0,88
  (és a dir, gairebé tots al primer intent; un sol encert amb pista ho permet, dos ja no).
- **Baixar temporalment:** si els 3 últims exercicis tenen puntuació ≤ 0,3 (errors reiterats), el nivell baixa 1.
  Quan torna a encertar, el criteri anterior el fa pujar de nou.
- **Reforç:** el concepte es marca «a reforçar» si `p < 0,5` després de 6 exercicis o si 3 dels 4 últims han estat ≤ 0,3.
  Les recomanacions prioritzen aquests conceptes.

La dificultat s'avalua **exercici a exercici** (la sessió genera el següent exercici després de cada resposta), de manera
que una sessió pot començar al nivell 2 i acabar al 3.

Els pares poden sumar o restar fins a 2 nivells per assignatura (Configuració → Dificultat per assignatura).

**Idioma d'en Marrac** (Configuració → Idioma d'en Marrac), independent de la dificultat. Primer es tria si en Marrac parla en **català** o en **anglès americà** a tota l'aplicació. Si parla en anglès, tot el que diu (instruccions, pistes, felicitacions, menús parlats, botiga, jocs) és en anglès, però el contingut que s'aprèn no canvia: lletres, síl·labes, paraules i contes de lectura en català, i vocabulari d'anglès en anglès. Si parla en català, el món de l'anglès té una segona opció:

| Opció | Instruccions i felicitacions |
|---|---|
| Automàtic (per defecte) | Català als nivells 1-2, anglès + català al 3, només anglès als 4-5 |
| Sempre en català | Català a tots els nivells (les paraules a aprendre, en anglès) |
| Sempre en anglès | Anglès a tots els nivells, incloses les presentacions de contes, cançons, converses i jocs; les pistes continuen en català |

## 5. Què canvia en cada nivell (exemples)

| Concepte | Nivell 1 | Nivell 3 | Nivell 5 |
|---|---|---|---|
| Vocabulari anglès | Escoltar i triar entre 3 dibuixos, instruccions en català | Paraula escrita, sí/no, lletra que falta; instruccions en anglès + català | Escriure la paraula, ordenar frases, comprensió; instruccions només en anglès |
| Sumes | Fins a 5 amb objectes | Fins a 10 sense objectes, a vegades escrivint | Dues xifres (desenes, sense portar) |
| Construir paraules | Síl·labes de paraules senzilles | Lletres, amb una fitxa de més | Paraules amb dígrafs |
| Rellotge | En punt | Dos quarts, un quart | Tres quarts; triar el rellotge correcte |
| Lletres | 3 opcions | 4 opcions, síl·labes, teclat | 5 opcions, majúscula/minúscula, construir |

## 6. Repetició espaiada (Leitner)

Cada element concret (paraula anglesa `en:animals:cat`, paraula catalana `ca:w:gat`, lletra `ca:l:M`, síl·laba `ca:s:ma`)
té una caixa de 0 a 7. Intervals en dies: **0, 1, 2, 4, 7, 14, 30, 60**.

- Encert al primer intent → puja una caixa.
- Encert amb ajuda → es queda (mínim caixa 1).
- Error → torna a la caixa 1 (es repeteix demà).

Quan un generador ha de triar l'element d'un exercici, `pickItems()` combina:
1. **repassos pendents** (data de repàs vençuda, els més endarrerits primer), fins a la meitat;
2. **elements nous** en l'ordre del currículum (de més fàcil a més difícil);
3. elements en aprenentatge (caixes baixes), i la resta.

A més, el vocabulari disponible creix amb el nivell (4 + 3·nivell paraules del tema), i dins d'una sessió no es
repeteix el mateix element.

## 7. Recomanacions

`recommend()` proposa, per a cada món: (1) conceptes a reforçar, (2) la següent parada nova, (3) el concepte
practicat fa més temps (repàs). Es mostra una proposta a la pantalla d'inici i la llista completa al panell de pares.

## 8. Generació variada

Tots els exercicis es generen en el moment: quantitats, objectes, distractors, posicions i ordre de les opcions
canvien cada vegada, i els distractors es trien perquè no tinguin la mateixa il·lustració que la resposta.
