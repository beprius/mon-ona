# Sincronització al núvol (arquitectura)

La sincronització amb **Supabase** ja està implementada i és **opcional**: si `js/config.js` és buit, l'app funciona
només amb les dades locals. Per activar-la, seguiu [SUPABASE.md](SUPABASE.md).

## Peces

| Fitxer | Paper |
|---|---|
| `js/config.js` | URL del projecte i clau pública (*anon/publishable*). Mai la `service_role`. |
| `js/vendor/supabase.js` | Llibreria oficial `@supabase/supabase-js` v2 (UMD), inclosa al repositori perquè funcioni sense CDN i sense connexió. Llicència MIT a `LICENSE-supabase-js.txt`. |
| `js/core/cloud.js` | `OM.cloud`: sessió, llista d'infants, pujar/baixar progrés, mode administrador. |
| `supabase/schema.sql` | Taules, polítiques RLS i funció `admin_list_children()`. |

## Model de dades

- `children(id, parent_id, name, gender, created_at)`: un registre per infant; `parent_id` és l'usuari de la família.
- `progress(child_id, saved_at, schema_version, checksum, state jsonb, updated_at)`: l'estat complet de l'infant (el mateix JSON que la còpia de seguretat, sense el PIN).
- `admins(user_id)`: qui pot consultar-ho tot. `is_admin()` (security definer) s'usa a les polítiques.

## Flux

1. `StorageManager` desa sempre en local; després crida `remote.push(envelope)` (punt d'extensió `setRemote`).
2. `OM.cloud.schedule()` espera 1,2 s (activitats, compres, canvis de nom, importacions) o 8 s (la resta) i fa `upsert` a `progress`.
   Si falla, queda marcat com a pendent (`om:cloud:pending`) i es reintenta cada 30 s, en tornar la connexió i en obrir l'app.
3. En arrencar (`app.js`) i en tornar a la pestanya, `syncActive()` compara `saved_at` del núvol amb `updatedAt` local (marge 2 s):
   baixa si el núvol és més nou (fent abans una instantània) o puja si ho és el local. Guanya l'últim que desa.
4. Cada dispositiu guarda en una memòria cau local (IndexedDB) l'estat de cada infant que hi ha jugat, per poder canviar d'infant sense connexió.
5. El **mode consulta** (`OM.store.view()`) mostra l'estat d'un altre infant al panell de pares sense desar res: `store.change()` no fa res,
   `storage` bloqueja qualsevol desament d'aquest estat i la sincronització en segon pla queda aturada fins a `endView()`.

## Seguretat

- La clau del navegador és pública; la protecció la fan les polítiques RLS (cada família només veu les seves files;
  l'administrador només pot **llegir** les dels altres).
- No es pugen preferències del dispositiu (veus, volum, PIN).
- Les dades d'un dispositiu vinculat a un compte no es pugen mai a un altre compte que hi iniciï sessió.
