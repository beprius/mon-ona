# Sincronització al núvol (futur)

La versió actual funciona només amb dades locals, sense configurar res. Aquest document explica com afegir una
sincronització **privada** perquè l'Ona continuï el progrés en altres ordinadors o navegadors.

## Valoració tècnica

| | Supabase | Firebase (Firestore) |
|---|---|---|
| Base de dades | PostgreSQL (taula amb columna JSONB) | Document NoSQL |
| Autenticació dels pares | Email + contrasenya, enllaç màgic, Google, Apple | Email, Google, Apple |
| Control d'accés | Row Level Security (SQL) | Regles de seguretat |
| Ús des de GitHub Pages | Sí, amb la clau pública `anon` | Sí, amb la configuració web pública |
| Pla gratuït | Suficient per a una família | Suficient per a una família |
| Ubicació de dades | Es pot triar regió UE | Es pot triar regió UE |

Totes dues opcions són viables. **Supabase** encaixa bé perquè l'estat ja és un únic document JSON versionat.

**Important:** la clau `anon` de Supabase o la configuració web de Firebase són públiques per disseny; la seguretat
depèn de les polítiques d'accés (RLS o regles) i de l'autenticació. Mai no poseu una clau `service_role` ni cap
secret al repositori.

## Disseny proposat

```
StorageManager.saveNow(estat)
   ├── IndexedDB + localStorage (com ara; sempre primer)
   └── remote.push(sobre)  ── en segon pla, mai no bloqueja el joc
En obrir: es compara sobre local vs remot per savedAt i es queda el més recent (amb instantània de l'altre).
```

1. **Inici de sessió només al panell de pares.** La nena no veu cap pantalla d'inici de sessió.
2. **Un document per família:** taula `progress(user_id uuid primary key, saved_at timestamptz, schema_version int, checksum text, json jsonb)`.
3. **Fusió per data:** l'estat amb `savedAt` més recent guanya; abans de substituir, es desa una instantània local de l'altre.
   (Una millora possible és fusionar `history` i `stats.daily` per unió, i la resta per data.)
4. **Sense connexió:** si falla la pujada, es marca `pendingSync` i es reintenta més tard.
5. **Activació explícita** per part dels pares, amb un text clar sobre quines dades es pugen.

## Passos amb Supabase

1. Creeu un projecte a supabase.com (regió UE) i activeu l'autenticació per correu.
2. SQL:
   ```sql
   create table progress (
     user_id uuid primary key references auth.users on delete cascade,
     saved_at timestamptz not null default now(),
     schema_version int not null,
     checksum text not null,
     json jsonb not null
   );
   alter table progress enable row level security;
   create policy "només el propietari" on progress for all
     using (auth.uid() = user_id) with check (auth.uid() = user_id);
   ```
3. Baixeu `@supabase/supabase-js` (versió UMD) a `js/vendor/` (així no es depèn d'un CDN) i afegiu-lo a `index.html` i `sw.js`.
4. Creeu `js/core/cloud-supabase.js`:
   ```js
   (function () {
     const OM = window.OM;
     OM.CloudSupabase = class {
       constructor(url, anonKey) { this.sb = supabase.createClient(url, anonKey); this.enabled = false; }
       async signIn(email, password) { const r = await this.sb.auth.signInWithPassword({ email, password }); this.enabled = !r.error; return r; }
       async push(env) {
         const { data: { user } } = await this.sb.auth.getUser(); if (!user) return;
         await this.sb.from('progress').upsert({ user_id: user.id, saved_at: new Date(env.savedAt).toISOString(),
           schema_version: env.schemaVersion, checksum: env.checksum, json: JSON.parse(env.json) });
       }
       async pull() {
         const { data } = await this.sb.from('progress').select('*').maybeSingle(); if (!data) return null;
         const json = JSON.stringify(data.json);
         return { key: 'state', savedAt: Date.parse(data.saved_at), schemaVersion: data.schema_version, checksum: OM.util.hash(json), json };
       }
     };
   })();
   ```
5. Al panell de pares, afegiu un apartat «Sincronització» (URL del projecte, clau anon, correu i contrasenya) que creï
   l'adaptador i cridi `OM.store.storage.setRemote(adaptador)`. Deseu la URL i la clau anon a `settings` (no són secrets);
   la sessió la gestiona la mateixa llibreria.
6. En arrencar, si hi ha adaptador actiu: `const remot = await adaptador.pull()`; si `remot.savedAt > local.updatedAt`,
   valideu-lo amb `OM.schema.validate` i `migrate`, i substituïu amb `OM.store.replace(estat, 'sincronització')`.

`StorageManager.saveNow()` ja crida `remote.push(env)` quan `remote.enabled` és cert, i mai no espera la resposta.

## Firebase (alternativa)

Mateix esquema amb un document `progress/{uid}` i la regla:

```
match /progress/{uid} { allow read, write: if request.auth != null && request.auth.uid == uid; }
```

## Privacitat

Abans d'activar-ho, informeu-vos de les condicions del proveïdor. Només s'hauria de pujar l'estat d'aprenentatge
(sense veu, sense dades personals més enllà del nom, que es pot substituir per un sobrenom).
