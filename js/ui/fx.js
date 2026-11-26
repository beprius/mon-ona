/* Efectes visuals: confeti sobre canvas i estrelles que volen fins al marcador. */
(function () {
  'use strict';
  const OM = window.OM;
  let canvas, ctx, parts = [], raf = 0;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() { if (!canvas) return; canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; }
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const d = devicePixelRatio;
    parts = parts.filter((p) => p.life > 0);
    parts.forEach((p) => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      ctx.save(); ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.translate(p.x * d, p.y * d); ctx.rotate(p.rot);
      if (p.emoji) { ctx.font = (p.s * d) + 'px serif'; ctx.textAlign = 'center'; ctx.fillText(p.emoji, 0, 0); }
      else { ctx.fillStyle = p.c; ctx.fillRect(-p.s * d / 2, -p.s * d / 4, p.s * d, p.s * d / 2); }
      ctx.restore();
    });
    if (parts.length) raf = requestAnimationFrame(loop); else { raf = 0; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  const COLORS = ['#ff5d8f', '#ffd23f', '#3ccf91', '#4aa3ff', '#9b6bff', '#ff9f43'];

  OM.fx = {
    mount(c) { canvas = c; ctx = c.getContext('2d'); size(); addEventListener('resize', size); },
    confetti(n, opts) {
      if (reduce || !ctx) return;
      opts = opts || {};
      n = n || 120;
      for (let i = 0; i < n; i++) {
        parts.push({
          x: opts.x != null ? opts.x : innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.6, y: opts.y != null ? opts.y : innerHeight * 0.35,
          vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, g: 0.35, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
          s: 8 + Math.random() * 8, c: COLORS[i % COLORS.length], life: 90 + Math.random() * 60, emoji: opts.emoji && Math.random() < 0.3 ? opts.emoji : null,
        });
      }
      if (!raf) raf = requestAnimationFrame(loop);
    },
    burst(x, y, emoji) {
      if (reduce || !ctx) return;
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        parts.push({ x, y, vx: Math.cos(a) * 6, vy: Math.sin(a) * 6 - 2, g: 0.15, rot: 0, vr: 0.1, s: emoji ? 26 : 10, c: COLORS[i % 6], life: 45, emoji: emoji || null });
      }
      if (!raf) raf = requestAnimationFrame(loop);
    },
    /** Fa volar una icona des d'un element fins a un altre (p. ex. una moneda fins al comptador). */
    fly(fromEl, toSel, emoji) {
      const to = document.querySelector(toSel);
      if (!fromEl || !to || reduce) return;
      const a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect();
      const s = document.createElement('div');
      s.className = 'flyer'; s.textContent = emoji;
      s.style.left = (a.left + a.width / 2) + 'px'; s.style.top = (a.top + a.height / 2) + 'px';
      document.body.appendChild(s);
      requestAnimationFrame(() => { s.style.transform = 'translate(' + (b.left + b.width / 2 - a.left - a.width / 2) + 'px,' + (b.top + b.height / 2 - a.top - a.height / 2) + 'px) scale(.5)'; s.style.opacity = '0.2'; });
      setTimeout(() => { s.remove(); to.classList.remove('bump'); void to.offsetWidth; to.classList.add('bump'); }, 800);
    },
  };
})();
