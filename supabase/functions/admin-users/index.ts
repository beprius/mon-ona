// =====================================================================
// El món de l'Ona — Edge Function «admin-users» (gestió de comptes de família)
//
// Només la pot fer servir un usuari que sigui a la taula public.admins.
// Accions (cos JSON { action, ... }):
//   list                         → llista dels comptes (correu, infants, dates)
//   create { email, password }   → crea un compte de família ja confirmat
//   update { id, email?, password? } → canvia el correu i/o la contrasenya d'un compte
//   disable { id } / enable { id } → deshabilita (no pot entrar) o torna a habilitar un compte, sense esborrar res
//   delete { id, confirm: 'ELIMINAR' } → esborra un compte de família (i, en cascada, els seus infants i el progrés)
// Cap administrador (ni el propi) es pot esborrar des d'aquí.
//
// La clau secreta (service_role / secret) la posa Supabase automàticament a l'entorn
// de la funció: MAI s'ha de copiar a l'app ni al repositori.
// Desplegament: vegeu docs/SUPABASE.md, apartat «Comptes de família des de l'app».
// =====================================================================
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
const fail = (status: number, error: string) => json({ error }, status);

/** Clau secreta: format nou (SUPABASE_SECRET_KEYS, JSON) o antic (SUPABASE_SERVICE_ROLE_KEY). */
function secretKey(): string {
  try {
    const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}');
    if (keys && typeof keys === 'object') {
      const k = keys.default || Object.values(keys)[0];
      if (typeof k === 'string' && k) return k;
    }
  } catch (_e) { /* format antic */ }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
}

/** Clau pública (publishable/anon): per fer consultes amb els permisos de l'usuari que crida (RLS). */
function publicKey(req: Request): string {
  try {
    const keys = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') || '{}');
    if (keys && typeof keys === 'object') {
      const k = keys.default || Object.values(keys)[0];
      if (typeof k === 'string' && k) return k;
    }
  } catch (_e) { /* format antic */ }
  return Deno.env.get('SUPABASE_ANON_KEY') || req.headers.get('apikey') || '';
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cleanEmail = (e: unknown) => String(e || '').trim().toLowerCase();
function checkPassword(p: unknown): string | null {
  const s = String(p || '');
  if (s.length < 8) return 'La contrasenya ha de tenir com a mínim 8 caràcters.';
  if (s.length > 72) return 'La contrasenya és massa llarga (màxim 72 caràcters).';
  return null;
}
function authError(e: { message?: string } | null): string {
  const m = String((e && e.message) || e || '');
  if (/already been registered|already registered|email_exists|already exists/i.test(m)) return 'Ja hi ha un compte amb aquest correu.';
  if (/weak|password/i.test(m)) return 'La contrasenya no és vàlida: ' + m;
  if (/email/i.test(m)) return 'El correu no és vàlid: ' + m;
  return m || 'Error desconegut.';
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return fail(405, 'Mètode no permès.');

  const url = Deno.env.get('SUPABASE_URL') || '';
  const key = secretKey();
  if (!url || !key) return fail(500, 'La funció no troba la configuració de Supabase.');
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

  // 1) Qui fa la petició? (testimoni de sessió de l'usuari que envia l'app)
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return fail(401, 'Cal iniciar sessió.');
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  if (whoErr || !who || !who.user) return fail(401, 'La sessió ha caducat. Torneu a iniciar sessió.');
  const me = who.user;

  // 2) És administrador? Es consulta amb la sessió de l'usuari (rol `authenticated`, política admins_self de
  //    schema.sql), igual que fa l'app: no depèn dels permisos que el rol service_role tingui sobre les taules
  //    (v2.4.1: amb `admin.from('admins')` sortia «permission denied for table admins»).
  const asUser = createClient(url, publicKey(req), {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: 'Bearer ' + token } },
  });
  const { data: mine, error: mineErr } = await asUser.from('admins').select('user_id').eq('user_id', me.id).maybeSingle();
  if (mineErr) return fail(500, mineErr.message);
  if (!mine) return fail(403, 'Només l\'administrador pot gestionar els comptes.');
  // Altres administradors (per protegir-los): si el rol service_role pot llegir la taula, es fan servir;
  // si no, com a mínim es protegeix el compte propi.
  const adminIds = new Set<string>([me.id]);
  const { data: adm } = await admin.from('admins').select('user_id');
  (adm || []).forEach((r: { user_id: string }) => adminIds.add(r.user_id));

  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch (_e) { return fail(400, 'Petició incorrecta.'); }
  const action = String(body.action || '');

  if (action === 'list') {
    const users: Array<Record<string, unknown>> = [];
    for (let page = 1; page <= 20; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
      if (error) return fail(500, authError(error));
      const batch = (data && data.users) || [];
      users.push(...batch);
      if (batch.length < 200) break;
    }
    // Infants de cada compte: funció admin_list_children() de schema.sql, amb la sessió de l'administrador.
    const { data: kids, error: kErr } = await asUser.rpc('admin_list_children');
    if (kErr) return fail(500, kErr.message);
    const byEmail: Record<string, string[]> = {};
    (kids || []).forEach((k: { parent_email: string; name: string }) => { (byEmail[cleanEmail(k.parent_email)] ||= []).push(k.name); });
    const out = users.map((u) => ({
      id: u.id,
      email: u.email || '',
      created_at: u.created_at || null,
      last_sign_in_at: u.last_sign_in_at || null,
      is_admin: adminIds.has(String(u.id)),
      disabled: !!(u.banned_until && Date.parse(String(u.banned_until)) > Date.now()),
      children: (byEmail[cleanEmail(u.email)] || []).sort(),
    })).sort((a, b) => String(a.email).localeCompare(String(b.email)));
    return json({ users: out });
  }

  if (action === 'create') {
    const email = cleanEmail(body.email);
    if (!EMAIL_RE.test(email)) return fail(400, 'El correu no és vàlid.');
    const pe = checkPassword(body.password);
    if (pe) return fail(400, pe);
    const { data, error } = await admin.auth.admin.createUser({ email, password: String(body.password), email_confirm: true });
    if (error) return fail(400, authError(error));
    return json({ user: { id: data.user?.id, email: data.user?.email } });
  }

  if (action === 'update') {
    const id = String(body.id || '');
    if (!id) return fail(400, 'Falta el compte.');
    // Un altre administrador no es pot modificar des de l'app (el propi compte, sí).
    if (adminIds.has(id) && id !== me.id) return fail(403, 'No es pot modificar el compte d\'un altre administrador.');
    const attrs: Record<string, unknown> = {};
    if (body.email != null && body.email !== '') {
      const email = cleanEmail(body.email);
      if (!EMAIL_RE.test(email)) return fail(400, 'El correu no és vàlid.');
      attrs.email = email;
      attrs.email_confirm = true;   // sense correu de confirmació: el canvi és immediat
    }
    if (body.password != null && body.password !== '') {
      const pe = checkPassword(body.password);
      if (pe) return fail(400, pe);
      attrs.password = String(body.password);
    }
    if (!Object.keys(attrs).length) return fail(400, 'No hi ha res a canviar.');
    const { data, error } = await admin.auth.admin.updateUserById(id, attrs);
    if (error) return fail(400, authError(error));
    return json({ user: { id: data.user?.id, email: data.user?.email } });
  }

  if (action === 'disable' || action === 'enable') {
    const id = String(body.id || '');
    if (!id) return fail(400, 'Falta el compte.');
    if (adminIds.has(id) || id === me.id) return fail(403, 'No es pot deshabilitar un compte d\'administrador.');
    // Deshabilitar = bloquejar l'inici de sessió (ban) per ~100 anys; habilitar = treure el bloqueig. No s'esborra res.
    const { error } = await admin.auth.admin.updateUserById(id, { ban_duration: action === 'disable' ? '876000h' : 'none' });
    if (error) return fail(400, authError(error));
    return json({ id, disabled: action === 'disable' });
  }

  if (action === 'delete') {
    const id = String(body.id || '');
    if (!id) return fail(400, 'Falta el compte.');
    if (adminIds.has(id) || id === me.id) return fail(403, 'No es pot esborrar un compte d\'administrador.');
    // Confirmació escrita (també es comprova aquí, no només a l'app).
    if (String(body.confirm || '').trim().toUpperCase() !== 'ELIMINAR') return fail(400, 'Cal escriure ELIMINAR per confirmar.');
    const { data: tgt, error: tErr } = await admin.auth.admin.getUserById(id);
    if (tErr || !tgt || !tgt.user) return fail(404, 'Aquest compte ja no existeix.');
    // Els infants i el progrés s'esborren en cascada (children.parent_id → auth.users on delete cascade).
    const { error } = await admin.auth.admin.deleteUser(id);
    if (error) return fail(400, authError(error));
    return json({ deleted: id });
  }

  return fail(400, 'Acció desconeguda.');
});
