/*
 * Self-destructing service worker.
 *
 * The PWA layer was removed from this site, but visitors who loaded an older
 * build still have the old Workbox precache worker installed. That worker
 * intercepts navigations and serves the stale cached index.html forever, so
 * those visitors never receive updated code.
 *
 * Deploying this file at the same URL (/sw.js) replaces that worker because
 * the old one called skipWaiting(). Once this worker activates it:
 *   1. deletes every Cache Storage entry left behind,
 *   2. unregisters itself,
 *   3. reloads any open tabs so they load fresh from the network.
 *
 * After one visit, the site is back to being a plain static site with no
 * service worker at all. This file is safe to delete in a later release.
 */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // 1. Drop every cache the old PWA worker created.
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch {
        /* Cache Storage unavailable — nothing to clean. */
      }

      // 2. Unregister this worker so the site is plain static again.
      try {
        await self.registration.unregister();
      } catch {
        /* ignore */
      }

      // 3. Reload open tabs, but only once, so we don't loop forever.
      try {
        const clients = await self.clients.matchAll({ type: 'window' });
        await Promise.all(
          clients.map(async (client) => {
            const url = new URL(client.url);
            if (url.searchParams.get('sw-reset') === '1') return;
            url.searchParams.set('sw-reset', '1');
            try {
              await client.navigate(url.href);
            } catch {
              /* some browsers refuse navigate(); the next normal load is fresh anyway */
            }
          }),
        );
      } catch {
        /* ignore */
      }
    })(),
  );
});
