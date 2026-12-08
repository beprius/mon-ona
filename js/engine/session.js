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
      // v2.9: pla de varietat (laberints, bombolles...) perquè la parada no sigui sempre el mateix joc.
      this.plan = OM.variety && !opts.noVariety ? OM.variety.plan(unit, this.length) : null;
      this.carry = [];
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
      const tag = (e, u, lv) => { e.concept = u.concept; e.area = u.area; e.level = lv; e.srcUnit = u.id; return e; };
      tag(ex, src, level);
      // Varietat: si aquesta posició toca laberint o bombolles (o n'hi ha una de pendent), es transforma l'exercici.
      let slot = this.plan ? this.plan[this.i] : 'base';
      if (slot === 'base' && this.carry.length && this.i > 0 && (!this.plan || this.plan[this.i - 1] === 'base')) slot = this.carry.shift();
      if (slot !== 'base') {
        let v = OM.variety.apply(ex, slot);
        for (let t = 0; !v && t < 2 && OM.variety.canTry(ex, slot); t++) {
          let ex2 = null;
          try { ex2 = gen(Object.assign({}, ctx, { prevMode: this.prevMode })); } catch (e) { ex2 = null; }
          if (!ex2) break;
          tag(ex2, src, level);
          v = OM.variety.apply(ex2, slot);
          if (v) ex = ex2;
        }
        // Parades amb un joc que no es pot transformar (escenes, rellotges, codi...): un exercici d'una parada germana
        // del mateix tema i curs (vegeu MIX a variety.js), transformat si es pot.
        // v2.11.1: posició «germana» (parades sense laberint): un exercici d'una altra parada del mateix món i curs,
        // d'un tipus de joc diferent (fins a 8 intents).
        if (!v && slot === 'sib') {
          for (let t = 0; !v && t < 8; t++) {
            const sib = OM.variety.sibling(src, slot, ex.kind);
            if (!sib || !OM.gen[sib.gen]) break;
            const lv2 = Math.max(OM.adaptive.difficulty(sib.concept, sib.area), sib.lvlMin || 1);
            let ex3 = null;
            try { ex3 = OM.gen[sib.gen]({ unit: sib, concept: sib.concept, area: sib.area, level: lv2, used: this.used, prevMode: null, index: this.i }); } catch (e) { ex3 = null; }
            if (ex3 && ex3.kind !== ex.kind) v = tag(ex3, sib, lv2);
          }
          if (!v) { v = OM.variety.apply(ex, 'alt'); }
        }
        if (!v && slot !== 'sib') {
          const sib = OM.variety.sibling(src, slot, ex.kind);
          if (sib && OM.gen[sib.gen]) {
            const lv2 = Math.max(OM.adaptive.difficulty(sib.concept, sib.area), sib.lvlMin || 1);
            let ex3 = null;
            try { ex3 = OM.gen[sib.gen]({ unit: sib, concept: sib.concept, area: sib.area, level: lv2, used: this.used, prevMode: null, index: this.i }); } catch (e) { ex3 = null; }
            if (ex3) {
              tag(ex3, sib, lv2);
              v = OM.variety.apply(ex3, slot) || (ex3.kind !== ex.kind ? ex3 : null);
            }
          }
        }
        if (v) ex = v;
        else if (this.carry.length < 2 && this.i < this.length - 1) this.carry.push(slot);
      }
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
