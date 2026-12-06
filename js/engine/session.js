/* Sessions d'aprenentatge: activitats curtes (5-10 minuts) que generen exercicis un a un,
 * de manera que la dificultat s'ajusta en temps real després de cada resposta. */
(function () {
  'use strict';
  const OM = window.OM;
  const U = OM.util;
  const C = () => OM.curriculum;

  class Session {
    constructor(unit, opts) {
      opts = opts || {};
      this.unit = unit;
      this.kind = opts.kind || unit.kind;
      this.area = unit.area;
      this.i = 0;
      this.t0 = Date.now();
      this.res = { n: 0, first: 0, hints: 0, errors: 0, gaveUp: 0 };
      this.used = new Set();
      this.prevMode = null;
      this.sources = opts.sources || null;   // per a portes i reptes: unitats de les quals es barregen exercicis
      const lvl = unit.concept ? Math.max(OM.adaptive.difficulty(unit.concept, unit.area), unit.lvlMin || 1) : 1;
      this.length = opts.length || (this.kind === 'gate' ? 8 : lvl <= 2 ? 6 : lvl <= 3 ? 7 : 8);
      this.levelAtStart = lvl;
      if (this.kind === 'gate' && !this.sources) {
        const list = C().units(unit.area);
        const idx = list.indexOf(unit);
        this.sources = list.slice(0, idx).filter((u) => u.kind === 'lesson').slice(-6);
        if (!this.sources.length) this.sources = list.filter((u) => u.kind === 'lesson').slice(0, 3);
      }
    }

    get done() { return this.i >= this.length; }

    /** Genera el següent exercici amb la dificultat actual del concepte. */
    next() {
      const src = this.sources ? U.pick(this.sources) : this.unit;
      // Algunes parades reprenen un concepte ja treballat amb més dificultat (lvlMin).
      const level = Math.max(OM.adaptive.difficulty(src.concept, src.area), src.lvlMin || 1);
      const ctx = { unit: src, concept: src.concept, area: src.area, level, used: this.used, prevMode: this.prevMode, index: this.i };
      const gen = OM.gen[src.gen];
      let ex;
      try { ex = gen(ctx); } catch (e) { console.error('Generador', src.gen, e); ex = null; }
      if (!ex) { ex = OM.gen[src.gen](ctx); }
      this.prevMode = ctx.prevMode;
      ex.concept = src.concept;
      ex.area = src.area;
      ex.level = level;
      ex.srcUnit = src.id;
      this.i++;
      return ex;
    }

    /** Registra el resultat d'un exercici al motor adaptatiu i a la repetició espaiada. */
    record(ex, o) {
      this.res.n++;
      if (!o.errors && !o.hints && !o.gaveUp) this.res.first++;
      this.res.hints += o.hints || 0;
      this.res.errors += o.errors || 0;
      if (o.gaveUp) this.res.gaveUp++;
      const r = OM.adaptive.record(ex.concept, o);
      // Claus de repàs: només cadenes. Els exercicis «sort», «peek»... fan servir `items` per a objectes del component
      // (fitxes per classificar); abans es desaven com a «[object Object]» (corregit a la v2.0.4).
      const items = (Array.isArray(ex.items) ? ex.items : (ex.item ? [ex.item] : [])).filter((k) => typeof k === 'string' && k);
      items.forEach((k) => OM.adaptive.srsRecord(k, r.s));
      OM.store.storage.save(OM.store.state);
      return r;
    }

    finish(extra) {
      const dur = Date.now() - this.t0;
      return OM.rewards.finish(Object.assign({
        unit: this.unit.id.startsWith('daily') ? null : this.unit, area: this.area, kind: this.kind, concept: this.unit.concept,
        n: this.res.n, first: this.res.first, hints: this.res.hints, errors: this.res.errors, dur, level: this.levelAtStart,
      }, extra || {}));
    }
  }

  /** Repte diari opcional: tres exercicis de cada món segons les recomanacions. */
  function dailyUnit() {
    const sources = [];
    C().areas().forEach((a) => {   // v2.2: només els mons del curs
      const lessons = C().available(a).filter((u) => u.kind === 'lesson');
      if (lessons.length) sources.push(...U.sample(lessons, Math.min(a === 'logic' ? 1 : 2, lessons.length)));
    });
    return { unit: { id: 'daily', area: 'play', kind: 'daily', title: 'Repte del dia', icon: '🎁', concept: '' }, sources };
  }

  OM.Session = Session;
  OM.dailyUnit = dailyUnit;
})();
