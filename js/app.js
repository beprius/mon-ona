/* Arrencada de l'aplicació. */
(function () {
  'use strict';
  const OM = window.OM;

  async function boot() {
    const splash = document.getElementById('boot');
    try {
      await OM.store.init();
    } catch (e) {
      console.error(e);
      if (splash) splash.querySelector('p').textContent = 'No s\'ha pogut obrir l\'emmagatzematge. Proveu de recarregar la pàgina.';
      return;
    }
    await Promise.race([OM.speech.init(), new Promise((r) => setTimeout(r, 2500))]);
    OM.ui.mount();
    OM.setDocTitle();
    OM.bus.on('replaced', () => { OM.mascot.refresh(); OM.ui.updateBar(); OM.setDocTitle(); });
    if (OM.store.loadInfo.migrated.length) console.info('Dades migrades:', OM.store.loadInfo.migrated.join(', '));
    // Núvol (opcional): mai bloqueja l'arrencada més de 3 s; sense connexió es juga amb les dades locals.
    try { await Promise.race([OM.cloud.init(), new Promise((r) => setTimeout(r, 3000))]); } catch (e) { console.warn(e); }
    OM.ui.go('start');
    if (OM.cloud.signedIn) OM.cloud.syncActive().catch(() => {});
    registerSW();
  }

  /* Service worker per funcionar sense connexió (només en https o localhost i fora d'iframes aïllats). */
  function registerSW() {
    try {
      if (!('serviceWorker' in navigator)) return;
      const secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if (!secure || window.self !== window.top || window.OM_NO_SW) return;
      navigator.serviceWorker.register('sw.js', { scope: './' }).then((reg) => {
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          if (!w) return;
          w.addEventListener('statechange', () => {
            if (w.state === 'installed' && navigator.serviceWorker.controller) {
              // Nova versió descarregada: s'aplicarà en tornar a obrir l'app (el progrés no es toca).
              OM.store.snapshot('abans d\'actualitzar l\'app');
              console.info('Nova versió disponible: s\'activarà en recarregar.');
            }
          });
        });
      }).catch((e) => console.warn('SW:', e.message));
    } catch (e) { /* opcional */ }
  }

  window.addEventListener('error', (e) => console.error('Error:', e.message));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
