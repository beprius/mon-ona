/* Configuració de la sincronització al núvol (Supabase).
 *
 * Ompliu els dos valors amb les dades del vostre projecte de Supabase:
 *   Supabase → Project Settings → API (o «Data API» / «API Keys»)
 *     - supabaseUrl:     la «Project URL», per exemple https://abcdefghijkl.supabase.co
 *     - supabaseAnonKey: la clau «anon public» o «publishable» (comença per eyJ... o per sb_publishable_...)
 *
 * Aquesta clau és pública per disseny: la seguretat la donen les regles d'accés (RLS) de la base de dades.
 * NO hi poseu MAI la clau «service_role» ni cap clau «secret».
 *
 * Si es deixen buits, l'aplicació funciona només amb dades locals, com abans. */
window.OM_CONFIG = {
  supabaseUrl: 'https://dxyacjoyurtdnlpprlbo.supabase.co',
  supabaseAnonKey: 'sb_publishable_p0giNGrExoRgOVdZJ9B1PQ_EMql6JBC',
};
