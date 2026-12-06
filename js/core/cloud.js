/* Sincronització al núvol amb Supabase (opcional).
 *
 * Principis:
 *  - L'app és «local primer»: sempre es juga amb les dades del dispositiu i es puja al núvol en segon pla.
 *  - Cada infant té un document de progrés al núvol (taula `progress`), vinculat al compte del pare o la mare.
 *  - Si es juga en dos dispositius, guanya la versió desada més recent; abans de substituir, es desa una instantània local.
 *  - Les preferències del dispositiu (veus, volum, velocitat, so, PIN) no se sincronitzen.
 *  - Els administradors (taula `admins`) poden consultar tots els infants en mode només lectura.
 * Vegeu docs/SUPABASE.md per configurar-ho. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;

  const DEVICE_KEYS = ['voiceCa', 'voiceEn', 'volume', 'rateCa', 'rateEn', 'sfx', 'music', 'musicVolume', 'pin', 'pinChanged'];
  const LS_CHILDREN = 'om:cloud:children';
  const LS_PENDING = 'om:cloud:pending';
  const LS_ADMIN = 'om:cloud:admin';
  const LS_USER = 'om:cloud:user';        // últim usuari que ha iniciat sessió (per jugar sense connexió)

  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* res */ } };

  function friendlyError(e) {
    const m = String((e && (e.message || e.error_description || e.msg)) || e || '');
    if (/invalid login credentials/i.test(m)) return 'Correu o contrasenya incorrectes.';
    if (/banned/i.test(m)) return 'Aquest compte està deshabilitat. Parleu amb l\'administrador.';
    if (/email not confirmed/i.test(m)) return 'Aquest usuari no està confirmat. A Supabase, en crear-lo, marqueu «Auto Confirm User».';
    if (/failed to fetch|network|load failed|fetch/i.test(m)) return 'No hi ha connexió amb el servidor. Es continua jugant amb les dades locals.';
    if (/jwt|token/i.test(m)) return 'La sessió ha caducat. Torneu a iniciar sessió.';
    if (/row-level security|permission/i.test(m)) return 'No hi ha permís per fer aquesta acció.';
    return m || 'Error desconegut.';
  }

  /* v2.2: curs de l'infant. La columna `grade` de `children` és opcional (supabase/v2.2-curs.sql):
   * si encara no s'ha creat, l'app funciona igual (el curs viatja dins de l'estat). */
  const GRADES = ['i3', 'i4', 'i5', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  const noGradeColumn = (e) => /grade/i.test(String((e && (e.message || e.details || e.hint)) || '')) || (e && e.code === 'PGRST204');
  const gradeHints = {};   // curs triat en crear un infant quan la columna encara no existeix (només durant la sessió)
  function applyRowGrade(st, row) {
    const g = row && (GRADES.includes(row.grade) ? row.grade : gradeHints[row.id]);
    if (g && !st.profile.gradeSet) { st.profile.grade = g; st.profile.gradeSet = true; }
  }

  /** Estat real de l'infant d'aquest dispositiu (mai el que s'està consultant al panell). */
  const realState = () => (OM.store.readOnly ? OM.store._real : OM.store.state);

  const cloud = {
    configured: false,
    client: null,
    user: null,
    isAdmin: false,
    children: [],
    status: { state: 'off', at: 0, msg: '' },
    _pendingEnv: null,
    _timer: null,
    _skipPush: false,
    _busy: false,

    get signedIn() { return !!this.user; },

    /** Identificador de l'infant actiu si l'estat local pertany al compte que té la sessió oberta. */
    /** Les dades d'aquest dispositiu pertanyen a un infant d'un altre compte? */
    foreignLink() {
      const c = realState() && realState().cloud;
      return !!(this.user && c && c.childId && c.parentId && c.parentId !== this.user.id);
    },
    linkedChildId() {
      const c = realState() && realState().cloud;
      return this.user && c && c.childId && c.parentId === this.user.id ? c.childId : '';
    },

    setStatus(state, msg) {
      this.status = { state, at: Date.now(), msg: msg || '' };
      OM.bus.emit('cloud', this.status);
    },

    async init() {
      const cfg = window.OM_CONFIG || {};
      this.configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
      if (!this.configured) { this.ready = true; this.setStatus('off'); return; }
      try {
        if (!window.supabase) await loadScript('js/vendor/supabase.js');
        this.client = window.supabase.createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim(), {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'om-supabase-auth' },
          // En amagar o tancar la pàgina, la pujada es fa amb `keepalive` perquè el navegador l'acabi encara que la pàgina es congeli.
          // El límit de `keepalive` és de 64 KB: si el cos és més gran, es fa una petició normal.
          global: { fetch: (url, opts) => {
            const body = opts && opts.body;
            const small = typeof body === 'string' && body.length < 60000;
            return fetch(url, cloud._leaving && small ? Object.assign({}, opts, { keepalive: true }) : opts);
          } },
        });
      } catch (e) { this.configured = false; this.ready = true; this.setStatus('error', 'No s\'ha pogut carregar la llibreria de Supabase.'); return; }
      // Sessió desada. Si no es pot renovar per falta de connexió (o el servidor no respon), es continua
      // amb l'últim usuari conegut: l'infant pot jugar i el progrés es puja quan torni la connexió.
      let res = null, failed = false;
      try {
        res = await Promise.race([this.client.auth.getSession(), new Promise((r) => setTimeout(() => r({ timeout: true }), 6000))]);
      } catch (e) { failed = true; }
      const session = res && res.data && res.data.session;
      this.user = session ? session.user : null;
      if (session) lsSet(LS_USER, { id: session.user.id, email: session.user.email });
      const err = res && res.error;
      const netProblem = failed || !res || res.timeout || !navigator.onLine || (err && (err.name === 'AuthRetryableFetchError' || !err.status || err.status >= 500));
      if (!this.user && netProblem) {
        const last = lsGet(LS_USER);
        if (last && last.id) { this.user = last; this.offline = true; }
      }
      this.client.auth.onAuthStateChange((ev, sess) => {
        if (sess && sess.user) {
          const wasOffline = this.offline;
          this.offline = false;
          if (wasOffline && this.ready) { this.refreshChildren().catch(() => {}); this.flush(); }
          lsSet(LS_USER, { id: sess.user.id, email: sess.user.email });
          if (sess.user.id !== (this.user && this.user.id)) { this.user = sess.user; OM.bus.emit('cloud', this.status); }
        } else if (ev === 'SIGNED_OUT' && this.user) {
          // Sessió invalidada (p. ex. contrasenya canviada a Supabase): cal tornar a entrar.
          this.user = null; this.offline = false; lsSet(LS_USER, null);
          this.setStatus('signedout');
        }
      });
      const cached = lsGet(LS_CHILDREN);
      if (this.user && cached && cached.owner === this.user.id) this.children = cached.list || [];
      this.isAdmin = !!(this.user && lsGet(LS_ADMIN) === this.user.id);
      OM.store.storage.setRemote(this.adapter);
      window.addEventListener('online', () => this.flush());
      setInterval(() => this.flush(), 30000);
      // En sortir de l'app (tapa del portàtil, canvi de pestanya, tancar Safari) es puja de seguida: un temporitzador
      // en segon pla pot no arribar a executar-se mai. En tornar-hi, es torna a provar el que hagi quedat pendent.
      const leave = () => { this._leaving = true; this.flush(); setTimeout(() => { this._leaving = false; }, 3000); };
      window.addEventListener('pagehide', leave);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') { leave(); return; }
        this._leaving = false;
        if (['start', 'home', 'world'].includes(OM.ui.currentName)) this.syncActive(); else this.flush();
      });
      this.ready = true;
      this.setStatus(this.user ? (this.offline ? 'pending' : 'idle') : 'signedout', this.offline ? 'Sense connexió: es juga amb les dades del dispositiu.' : '');
      if (this.user && !this.offline) { this.refreshChildren().catch(() => {}); this.checkAdmin().catch(() => {}); }
    },

    /** Cal iniciar sessió (i triar infant) abans de poder jugar? Només quan Supabase està configurat. */
    gate() { return this.configured && (!this.ready || !this.user || !this.linkedChildId()); },

    /* ---------------- Sessió ---------------- */
    async signIn(email, password) {
      const { data, error } = await this.client.auth.signInWithPassword({ email: String(email).trim(), password });
      if (error) throw new Error(friendlyError(error));
      this.user = data.user; this.offline = false;
      lsSet(LS_USER, { id: data.user.id, email: data.user.email });
      await this.refreshChildren().catch(() => {});
      await this.checkAdmin().catch(() => {});
      this.setStatus('idle');
      return this.user;
    },
    async signOut() {
      await this.flush();
      try { await this.client.auth.signOut(); } catch (e) { /* res */ }
      this.user = null; this.children = []; this.isAdmin = false;
      lsSet(LS_CHILDREN, null); lsSet(LS_ADMIN, null); lsSet(LS_USER, null);
      this.setStatus('signedout');
    },
    async checkAdmin() {
      const { data, error } = await this.client.from('admins').select('user_id').eq('user_id', this.user.id).maybeSingle();
      if (error) throw error;
      this.isAdmin = !!data;
      lsSet(LS_ADMIN, this.isAdmin ? this.user.id : null);
      return this.isAdmin;
    },

    /* ---------------- Infants del compte ---------------- */
    async refreshChildren() {
      if (!this.user) return [];
      const { data, error } = await this.client.from('children').select('*').eq('parent_id', this.user.id).order('created_at');
      if (error) throw new Error(friendlyError(error));
      const ids = data.map((c) => c.id);
      let saved = {};
      if (ids.length) {
        const r = await this.client.from('progress').select('child_id,saved_at').in('child_id', ids);
        if (!r.error) r.data.forEach((p) => { saved[p.child_id] = p.saved_at; });
      }
      this.children = data.map((c) => Object.assign({}, c, { saved_at: saved[c.id] || null }));
      lsSet(LS_CHILDREN, { owner: this.user.id, list: this.children });
      OM.bus.emit('cloud', this.status);
      return this.children;
    },
    async addChild(name, gender, grade) {
      name = String(name || '').replace(/[<>]/g, '').trim().slice(0, 30);
      if (!name) throw new Error('Cal posar un nom.');
      const row = { name, gender: gender === 'm' ? 'm' : 'f', parent_id: this.user.id };
      if (GRADES.includes(grade)) row.grade = grade;
      let { data, error } = await this.client.from('children').insert(row).select().single();
      if (error && row.grade && noGradeColumn(error)) {
        delete row.grade;
        ({ data, error } = await this.client.from('children').insert(row).select().single());
        if (!error && data) gradeHints[data.id] = grade;
      }
      if (error) throw new Error(friendlyError(error));
      await this.refreshChildren().catch(() => {});
      return data;
    },
    async updateChild(id, patch) {
      const p = {};
      if (patch.name != null) p.name = String(patch.name).replace(/[<>]/g, '').trim().slice(0, 30) || 'Ona';
      if (patch.gender) p.gender = patch.gender === 'm' ? 'm' : 'f';
      if (GRADES.includes(patch.grade)) p.grade = patch.grade;
      let { error } = await this.client.from('children').update(p).eq('id', id);
      if (error && p.grade && noGradeColumn(error)) {
        gradeHints[id] = p.grade; delete p.grade;
        ({ error } = Object.keys(p).length ? await this.client.from('children').update(p).eq('id', id) : { error: null });
        p.grade = gradeHints[id];
      }
      if (error) throw new Error(friendlyError(error));
      if (id === this.linkedChildId()) OM.store.change((s) => { if (p.name) s.profile.name = p.name; if (p.gender) s.profile.gender = p.gender; if (p.grade) { s.profile.grade = p.grade; s.profile.gradeSet = true; } }, { now: true });
      await this.refreshChildren().catch(() => {});
    },
    async deleteChild(id) {
      const { error } = await this.client.from('children').delete().eq('id', id);
      if (error) throw new Error(friendlyError(error));
      await OM.store.storage.delChildCache(id);
      if (id === this.linkedChildId()) {
        lsSet(LS_PENDING, null);
        OM.store.change((s) => { s.cloud = { childId: '', parentId: '' }; }, { now: true });
      }
      await this.refreshChildren().catch(() => {});
    },

    /* ---------------- Progrés ---------------- */
    async pull(childId) {
      const { data, error } = await this.client.from('progress').select('state,saved_at,schema_version').eq('child_id', childId).maybeSingle();
      if (error) throw new Error(friendlyError(error));
      if (!data) return null;
      return { state: data.state, savedAt: Date.parse(data.saved_at) };
    },

    /** Prepara un estat descarregat del núvol per fer-lo servir en aquest dispositiu. */
    prepare(remoteState, childId, row) {
      const errs = OM.schema.validate(remoteState);
      if (errs.length) throw new Error('Dades del núvol no vàlides: ' + errs.join('; '));
      const st = OM.schema.sanitize(OM.schema.migrate(remoteState).state);
      const cur = realState().settings;
      DEVICE_KEYS.forEach((k) => { if (k in cur) st.settings[k] = cur[k]; });
      st.cloud = { childId, parentId: this.user.id };
      if (row) { st.profile.name = row.name; st.profile.gender = row.gender; applyRowGrade(st, row); }
      st.profile.nameSet = true;
      return st;
    },

    /** Estat que es puja: sense el PIN del dispositiu. */
    forCloud(state) {
      const s = U.clone(state);
      delete s.settings.pin; delete s.settings.pinChanged;
      return s;
    },

    /** Adaptador que el StorageManager crida després de cada desament local. */
    adapter: {
      get enabled() { return !!cloud.linkedChildId(); },
      push(env) {
        if (/amagada|sortida/.test(env.reason || '')) return cloud.schedule(env, 'now');
        cloud.schedule(env, /activitat|compra|nom|canvi|importació|restauració|restabliment/.test(env.reason || ''));
      },
    },

    schedule(env, fast) {
      if (this._skipPush) { this._skipPush = false; return; }
      const childId = this.linkedChildId();
      if (!childId) return;
      this._pendingEnv = env;
      lsSet(LS_PENDING, childId);
      if (this.status.state !== 'error') this.setStatus('pending');
      clearTimeout(this._timer);
      if (fast === 'now') { this.flush(); return; }
      this._timer = setTimeout(() => this.flush(), fast ? 1200 : 8000);
    },

    /** Puja el que hi hagi pendent (o l'estat actual si quedava pendent d'una altra sessió). */
    async flush() {
      clearTimeout(this._timer);
      const childId = this.linkedChildId();
      if (!childId || this._busy) return false;
      const pendingFor = lsGet(LS_PENDING);
      if (!this._pendingEnv && pendingFor !== childId) return true;
      if (!navigator.onLine) { this.setStatus('pending', 'Sense connexió: es pujarà quan torni Internet.'); return false; }
      this._busy = true;
      const env = this._pendingEnv;
      this._pendingEnv = null;
      try {
        const state = env ? JSON.parse(env.json) : realState();
        if (!state.cloud || state.cloud.childId !== childId) return true;
        const json = JSON.stringify(this.forCloud(state));
        const { error } = await this.client.from('progress').upsert({
          child_id: childId, saved_at: new Date(env ? env.savedAt : (state.updatedAt || Date.now())).toISOString(),
          schema_version: state.schemaVersion, checksum: U.hash(json), state: JSON.parse(json), updated_at: new Date().toISOString(),
        });
        if (error) throw error;
        if (!this._pendingEnv) lsSet(LS_PENDING, null);
        this.setStatus('idle');
        return true;
      } catch (e) {
        if (!this._pendingEnv && env) this._pendingEnv = env;
        this.setStatus('error', friendlyError(e));
        return false;
      } finally {
        this._busy = false;
        // Si mentre es pujava hi ha hagut canvis nous, es pugen tot seguit (abans s'esperava fins a 30 s).
        if (this._pendingEnv && this.status.state !== 'error') { clearTimeout(this._timer); this._timer = setTimeout(() => this.flush(), this._leaving ? 0 : 1200); }
      }
    },

    /** En obrir l'app (o en tornar-hi): agafa la versió del núvol si és més nova que la local. */
    async syncActive() {
      const childId = this.linkedChildId();
      if (!childId || !navigator.onLine || OM.store.readOnly) return 'skip';
      try {
        if (lsGet(LS_PENDING) === childId) { await this.flush(); return 'pushed'; }
        const remote = await this.pull(childId);
        const localAt = realState().updatedAt || 0;
        if (!remote) { this.schedule(OM.store.storage.envelopeOf(realState(), 'primera pujada'), true); return 'pushed'; }
        if (remote.savedAt > localAt + 2000) {
          const row = this.children.find((c) => c.id === childId);
          const st = this.prepare(remote.state, childId, row);
          this._skipPush = true;
          await OM.store.replace(st, 'sincronització');
          this.setStatus('idle');
          return 'pulled';
        }
        if (localAt > remote.savedAt + 2000) { this.schedule(OM.store.storage.envelopeOf(realState(), 'sincronització'), true); return 'pushed'; }
        this.setStatus('idle');
        return 'same';
      } catch (e) { this.setStatus('error', friendlyError(e)); return 'error'; }
    },

    /** Canvia l'infant que juga en aquest dispositiu. */
    /** `hint`: fila de l'infant si encara no és a `children` (p. ex. acabat de crear i sense poder refrescar la llista). */
    async useChild(id, hint) {
      if (id === this.linkedChildId()) return;
      const cur = realState();
      const curId = this.linkedChildId();
      if (curId) { await OM.store.storage.putChildCache(curId, cur); await this.flush(); }
      const row = this.children.find((c) => c.id === id) || hint || null;
      let cached = await OM.store.storage.getChildCache(id);
      let remote = null;
      try { remote = await this.pull(id); } catch (e) { /* sense connexió: fem servir la còpia local */ }
      let st, fromRemote = false;
      if (remote && (!cached || remote.savedAt >= (cached.updatedAt || 0))) { st = this.prepare(remote.state, id, row); fromRemote = true; }
      else if (cached) st = this.prepare(cached, id, row);
      else {
        st = OM.schema.defaultState();
        DEVICE_KEYS.forEach((k) => { if (k in cur.settings) st.settings[k] = cur.settings[k]; });
        st.profile.name = row ? row.name : 'Ona'; st.profile.gender = row ? row.gender : 'f'; st.profile.nameSet = true;
        if (row) applyRowGrade(st, row);
        st.cloud = { childId: id, parentId: this.user.id };
      }
      this._skipPush = fromRemote;
      await OM.store.replace(st, 'canvi d\'infant');
    },

    /** Puja el progrés local actual com un infant nou del compte. */
    async uploadLocalAsNew() {
      const s = realState();
      const row = await this.addChild(s.profile.name || 'Ona', s.profile.gender, s.profile.grade);
      await OM.store.change((st) => { st.cloud = { childId: row.id, parentId: this.user.id }; st.profile.nameSet = true; }, { now: true, reason: 'canvi' });
      await this.flush();
      await this.refreshChildren().catch(() => {});
      return row;
    },

    /* ---------------- Administradors (només lectura) ---------------- */
    async adminList() {
      const { data, error } = await this.client.rpc('admin_list_children');
      if (error) throw new Error(friendlyError(error));
      return data || [];
    },
    /* ---------------- Comptes de família (només administradors, v2.4) ----------------
     * Ho fa l'Edge Function `admin-users` (supabase/functions/admin-users/index.ts), que comprova la taula `admins`
     * i és l'única que té la clau secreta. Accions: list, create {email, password}, update {id, email?, password?}, disable/enable {id}, delete {id, confirm:'ELIMINAR'}. */
    async adminUsers(action, payload) {
      if (!this.client || !this.client.functions) throw new Error('El núvol no està disponible.');
      const { data, error } = await this.client.functions.invoke('admin-users', { body: Object.assign({ action }, payload || {}) });
      if (error) {
        let msg = '';
        const res = error.context;
        if (res && typeof res.json === 'function') {
          if (res.status === 404) msg = 'Encara no s\'ha desplegat la funció «admin-users» a Supabase (vegeu docs/SUPABASE.md).';
          else { try { const j = await res.clone().json(); msg = (j && (j.error || j.message)) || ''; } catch (e) { /* cos no JSON */ } }
        }
        if (!msg && /relay|fetch|failed to send/i.test(String(error.message || '')) && navigator.onLine) msg = 'No s\'ha pogut contactar amb la funció «admin-users». Comproveu que està desplegada a Supabase (vegeu docs/SUPABASE.md).';
        throw new Error(msg || friendlyError(error));
      }
      if (data && data.error) throw new Error(data.error);
      return data || {};
    },

    /** Descarrega el progrés d'un infant per consultar-lo (sense vincular-lo al dispositiu). */
    async fetchForView(childId) {
      const r = await this.pull(childId);
      if (!r) return null;
      const errs = OM.schema.validate(r.state);
      if (errs.length) throw new Error(errs.join('; '));
      return OM.schema.sanitize(OM.schema.migrate(r.state).state);
    },

    friendlyError,
  };

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('No s\'ha pogut carregar ' + src));
      document.head.appendChild(s);
    });
  }

  OM.cloud = cloud;
})();
