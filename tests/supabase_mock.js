/* Simulació mínima de supabase-js per a les proves (no és la llibreria real).
 * Desa la "base de dades" a localStorage (clau MOCKDB) perquè sobrevisqui a les recàrregues.
 * Emula les polítiques RLS de supabase/schema.sql: cada família veu els seus infants; l'administrador ho veu tot. */
(function () {
  const USERS = [
    { id: 'u-parent1', email: 'pares1@exemple.cat', pw: 'clau1' },
    { id: 'u-parent2', email: 'pares2@exemple.cat', pw: 'clau2' },
    { id: 'u-admin', email: 'admin@exemple.cat', pw: 'clauA' },
  ];
  const load = () => JSON.parse(localStorage.getItem('MOCKDB') || 'null') || {
    children: [{ id: 'k-seed', parent_id: 'u-parent2', name: 'Martí', gender: 'm', created_at: '2026-01-01T00:00:00Z' }],
    progress: [{ child_id: 'k-seed', saved_at: '2026-11-01T10:00:00Z', schema_version: 3, checksum: '', state: null }],
    admins: [{ user_id: 'u-admin' }],
    calls: 0,
  };
  const save = (db) => localStorage.setItem('MOCKDB', JSON.stringify(db));
  const sess = () => JSON.parse(localStorage.getItem('MOCKSESSION') || 'null');
  let uuid = 0;

  function query(table, me) {
    let op = 'select', payload = null, filters = [], single = null, cols = null;
    const isAdmin = (db) => db.admins.some((a) => a.user_id === me());
    const ownsChild = (db, cid) => db.children.some((c) => c.id === cid && c.parent_id === me());
    const visible = (db, row) => {
      if (!me()) return false;
      if (table === 'children') return row.parent_id === me() || isAdmin(db);
      if (table === 'progress') return ownsChild(db, row.child_id) || isAdmin(db);
      if (table === 'admins') return row.user_id === me();
      return false;
    };
    const run = () => {
      const db = load(); db.calls++;
      if (window.MOCK_OFFLINE) return { data: null, error: { message: 'Failed to fetch' } };
      let rows = db[table].filter((r) => visible(db, r)).filter((r) => filters.every((f) => f(r)));
      let out = null, error = null;
      if (op === 'select') out = rows.map((r) => ({ ...r }));
      else if (op === 'insert') {
        const r = { id: 'k-' + Date.now().toString(36) + (uuid++), created_at: new Date().toISOString(), ...payload };
        if (r.parent_id !== me()) error = { message: 'new row violates row-level security policy' };
        else { db.children.push(r); out = [r]; }
      } else if (op === 'update') {
        rows.forEach((r) => { if (table === 'children' && r.parent_id !== me()) { error = { message: 'row-level security' }; return; } Object.assign(r, payload); });
        out = rows;
      } else if (op === 'delete') {
        rows.forEach((r) => {
          if (table === 'children' && r.parent_id !== me()) return;
          db[table].splice(db[table].indexOf(r), 1);
          if (table === 'children') db.progress = db.progress.filter((p) => p.child_id !== r.id);
        });
      } else if (op === 'upsert') {
        if (!ownsChild(db, payload.child_id)) error = { message: 'new row violates row-level security policy' };
        else { const i = db.progress.findIndex((p) => p.child_id === payload.child_id); if (i >= 0) db.progress[i] = { ...payload }; else db.progress.push({ ...payload }); }
      }
      save(db);
      if (error) return { data: null, error };
      if (single === 'maybe') return { data: out && out[0] ? out[0] : null, error: null };
      if (single === 'one') return out && out[0] ? { data: out[0], error: null } : { data: null, error: { message: 'no rows' } };
      return { data: out, error: null };
    };
    const b = {
      select(c) { if (op === 'select') cols = c; return b; },
      insert(p) { op = 'insert'; payload = p; return b; },
      update(p) { op = 'update'; payload = p; return b; },
      delete() { op = 'delete'; return b; },
      upsert(p) { op = 'upsert'; payload = p; return b; },
      eq(k, v) { filters.push((r) => r[k] === v); return b; },
      in(k, vs) { filters.push((r) => vs.includes(r[k])); return b; },
      order() { return b; },
      maybeSingle() { single = 'maybe'; return b; },
      single() { single = 'one'; return b; },
      then(res, rej) { return new Promise((r) => setTimeout(r, 30)).then(run).then(res, rej); },
    };
    return b;
  }

  window.supabase = {
    createClient() {
      const listeners = [];
      const me = () => { const s = sess(); return s ? s.user.id : null; };
      return {
        auth: {
          async getSession() {
            // MOCK_AUTH=down: el servidor no respon (la sessió queda desada però no es pot renovar)
            // MOCK_AUTH=invalid: la sessió ja no és vàlida (p. ex. contrasenya canviada)
            const m = localStorage.getItem('MOCK_AUTH');
            if (m === 'down') return { data: { session: null }, error: { name: 'AuthRetryableFetchError', status: 0, message: 'Failed to fetch' } };
            if (m === 'invalid') { localStorage.removeItem('MOCKSESSION'); return { data: { session: null }, error: { name: 'AuthApiError', status: 400, message: 'Invalid Refresh Token' } }; }
            return { data: { session: sess() } };
          },
          onAuthStateChange(fn) { listeners.push(fn); return { data: { subscription: { unsubscribe() {} } } }; },
          async signInWithPassword({ email, password }) {
            const u = USERS.find((x) => x.email === email && x.pw === password);
            if (!u) return { data: {}, error: { message: 'Invalid login credentials' } };
            const s = { user: { id: u.id, email: u.email } };
            localStorage.setItem('MOCKSESSION', JSON.stringify(s));
            listeners.forEach((f) => f('SIGNED_IN', s));
            return { data: { user: s.user, session: s }, error: null };
          },
          async signOut() { localStorage.removeItem('MOCKSESSION'); listeners.forEach((f) => f('SIGNED_OUT', null)); return { error: null }; },
        },
        from(t) { return query(t, me); },
        async rpc(name) {
          const db = load();
          if (name !== 'admin_list_children' || !db.admins.some((a) => a.user_id === me())) return { data: [], error: null };
          return { data: db.children.map((c) => { const p = db.progress.find((x) => x.child_id === c.id); return { id: c.id, name: c.name, gender: c.gender, parent_email: USERS.find((u) => u.id === c.parent_id).email, saved_at: p ? p.saved_at : null, created_at: c.created_at }; }), error: null };
        },
      };
    },
  };
})();
