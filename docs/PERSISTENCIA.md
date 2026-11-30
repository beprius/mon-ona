# Sistema de persistència de dades

## Per què IndexedDB + localStorage

| | localStorage | IndexedDB |
|---|---|---|
| Capacitat | ~5 MB | Centenars de MB |
| API | Síncrona, només text | Asíncrona, objectes, transaccions |
| Ús aquí | **Mirall** de l'últim estat i desament en tancar la pestanya | **Magatzem principal** i instantànies |

L'estat complet després d'anys d'ús (historial limitat a 4.000 activitats, estadístiques diàries, domini de
conceptes i repetició espaiada) ocupa de l'ordre de 0,5–1,5 MB. IndexedDB és el magatzem principal perquè té
espai de sobres per a les 15 instantànies; localStorage és un mirall que es pot escriure de manera síncrona quan
es tanca la pestanya (`pagehide`), moment en què una escriptura asíncrona a IndexedDB pot no acabar.
Si IndexedDB no està disponible, l'app continua amb localStorage; si cap dels dos funciona, en memòria.

També es demana `navigator.storage.persist()` perquè el navegador no esborri les dades per falta d'espai.

## Què es desa

Tot l'estat viu en un sol objecte (`js/core/schema.js → defaultState()`):

- `profile` (nom, nen/nena i si ja s'ha demanat el nom), `settings` (veus, volum, velocitat, PIN, límit diari, categories, ajustos de dificultat...)
- `progress` (estrelles i jugades per unitat), `mastery` (model adaptatiu per concepte), `srs` (repetició espaiada)
- `wallet` (estrelles, monedes, XP), `medals`, `stickers`, `inventory` (mascota, compres, casa)
- `history` (activitats: data, àrea, concepte, durada, exercicis, primer intent, pistes, errors, estrelles, nivell)
- `stats.daily` (temps per àrea i comptadors per dia), `daily` (repte del dia), `meta` (sessions, dies, última sessió, última exportació)

## Sobre amb suma de verificació

Cada desament es guarda com a:

```js
{ key: 'state', savedAt, schemaVersion, checksum: FNV1a(json), reason, json }
```

En carregar, es comprova la suma: si no coincideix, aquella còpia es descarta.

## Quan es desa

- **Automàticament** 0,5 s després de qualsevol canvi (agrupant canvis seguits).
- **Immediatament** en acabar cada activitat, en comprar, en canviar la configuració i en importar o restaurar.
- **De manera síncrona** a localStorage quan la pestanya s'amaga o es tanca.

## Recuperació en obrir l'app

1. Es llegeixen tots els candidats: IndexedDB, localStorage i la còpia anterior de localStorage.
2. Es descarten els que tenen la suma incorrecta o no passen la validació estructural.
3. Es tria el **vàlid més recent**.
4. Si tots són corruptes, es restaura la **instantània vàlida més recent** i s'avisa els pares a la pantalla d'inici.
5. Si l'estat és d'una versió antiga, es desa una instantània «abans de migrar» i es **migra** automàticament.

## Instantànies locals

Es creen: en obrir l'app (com a molt cada 6 h), després d'activitats (com a molt cada 30 min), abans d'importar,
abans de restablir, abans de migrar, quan es detecta una actualització de l'app, i manualment. Es conserven les 15 més recents
i es poden restaurar des del panell (Còpies de seguretat).

## Còpia de seguretat JSON

Exportació:

```json
{ "format": "el-mon-de-lona-backup", "schemaVersion": 3, "appVersion": "1.0.0",
  "exportedAt": "2026-11-26T20:00:00.000Z", "checksum": "a5301158", "state": { ... } }
```

Importació: es valida el format, la suma (si no coincideix s'avisa però es permet), l'estructura i els rangs;
es migra si cal, es mostra un resum (nom, activitats, estrelles, dates) i es demana confirmació. Abans de
substituir l'estat actual es desa una instantània.

Dins de la previsualització de claude.ai les descàrregues estan bloquejades: el panell mostra el text per copiar-lo.

## Versions i migracions

`SCHEMA_VERSION` (actualment 3) i un mapa de migracions `n → n+1`:

```js
const migrations = {
  1: (s) => { /* v1 → v2: monedes i estrelles soltes passen a wallet; s'afegeix srs */ },
  2: (s) => { /* v2 → v3: el temps diari es desglossa per àrea */ },
};
```

Després de migrar, `fillDefaults()` afegeix qualsevol camp nou que falti, sense esborrar cap dada coneguda.
Per afegir un camp nou: afegiu-lo a `defaultState()`. Per transformar dades existents: augmenteu `SCHEMA_VERSION`
i afegiu `migrations[versióAnterior]`.

## Restablir

Panell → Còpies de seguretat → Restablir. Cal escriure ESBORRAR. Es conserven la configuració i el nom, i abans es desa una instantània.

## Actualitzacions de l'app i memòria cau

El service worker (`sw.js`) només desa fitxers estàtics a Cache Storage, amb un nom versionat (`om-v1.0.0`).
En canviar `VERSION`, el nou service worker baixa els fitxers nous i esborra la memòria cau antiga. Les dades de
l'Ona viuen a IndexedDB/localStorage, que el service worker no toca mai. L'HTML es demana primer a la xarxa
(per rebre actualitzacions) i la resta, primer de la memòria cau (per funcionar sense connexió).

## Separació de capes i extensió al núvol

La lògica educativa i la interfície només fan servir `OM.store.change(fn)`. Tot l'accés a disc és dins de
`StorageManager` (`js/core/storage.js`), que té un punt d'extensió `setRemote(adapter)`. Des de la v1.5.0 l'utilitza `OM.cloud` per
sincronitzar amb Supabase (opcional). Vegeu [SUPABASE.md](SUPABASE.md) i [NUVOL.md](NUVOL.md).

## Límits a tenir en compte

- Les dades són per navegador i per perfil: Chrome i Safari del mateix Mac tenen progressos separats.
- Esborrar «dades de llocs web» del navegador esborra el progrés. Per això es recomana exportar una còpia periòdicament.
- GitHub Pages és estàtic: no pot desar res al servidor.


## Versió 2.0

No s'ha canviat `SCHEMA_VERSION` (continua sent 3). Els camps nous (`progress.logic`, `settings.areaOffset.logic`,
`stats.daily[...].ms.logic`, `inventory.pet.gender`) s'afegeixen automàticament en carregar dades antigues (`fillDefaults`) i
`sanitize` corregeix el nom antic del drac. Les parades noves s'han afegit al final de cada món, sense tocar cap identificador,
de manera que el progrés anterior es manté igual. Prova: `tests/migration_v2.py`.
