'use client';

import { useEffect } from 'react';

/**
 * Enregistre /sw.js au premier rendu + écoute les postMessage du SW pour
 * naviguer côté client quand client.navigate() échoue (iOS PWA standalone).
 * Ne déclenche AUCUNE demande de permission — ça c'est le rôle du
 * PushPermissionPrompt / PushBanner sur action explicite de l'utilisateur.
 */
export default function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('serviceWorker' in navigator)) return;

    const register = async () => {
      try {
        await navigator.serviceWorker.register('/sw.js', { scope: '/' });
      } catch (err) {
        console.warn('[sw] register failed', err);
      }
    };

    const onMessage = (ev: MessageEvent) => {
      const d = ev.data;
      if (d && d.type === 'mc-navigate' && typeof d.url === 'string') {
        // Navigation côté client — fonctionne partout, y compris PWA iOS standalone
        try {
          window.location.href = d.url;
        } catch (_e) {}
      }
    };

    navigator.serviceWorker.addEventListener('message', onMessage);

    // Notification du pop quiz touchée alors que l'app s'ouvre sur un autre écran :
    // le service worker a noté la destination, on y va (valable 2 minutes, une fois).
    const reprendre = async () => {
      if (document.visibilityState !== 'visible' || !('caches' in window)) return;
      try {
        const cache = await caches.open('mc-nav');
        const rep = await cache.match('/__mc_destination');
        if (!rep) return;
        const d = await rep.json();
        await cache.delete('/__mc_destination');
        if (Date.now() - d.at < 120_000 && /^\/pop-quiz\.html(\?e=\d+)?$/.test(d.url)) {
          window.location.href = d.url;
        }
      } catch (_e) {}
    };
    // Deux essais : la note peut arriver juste après l'ouverture de l'app.
    const reprises = [window.setTimeout(reprendre, 0), window.setTimeout(reprendre, 1500)];
    const auRetour = () => { window.setTimeout(reprendre, 300); };
    document.addEventListener('visibilitychange', auRetour);

    // Register après l'hydratation initiale pour éviter de ralentir le first paint.
    const t = window.setTimeout(register, 400);
    return () => {
      window.clearTimeout(t);
      reprises.forEach((r) => window.clearTimeout(r));
      document.removeEventListener('visibilitychange', auRetour);
      try {
        navigator.serviceWorker.removeEventListener('message', onMessage);
      } catch (_e) {}
    };
  }, []);

  return null;
}
