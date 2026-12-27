import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/*
 * The site no longer ships a service worker, but visitors from an older build
 * may still have one installed that serves a stale cached page.
 *
 * public/sw.js is a self-destructing worker that replaces it, clears the
 * caches, and unregisters. Browsers normally check for that replacement on
 * navigation, but the check can be throttled to once per 24 hours, so nudge it
 * here for an immediate pickup.
 *
 * getRegistration() only returns an EXISTING registration — this never creates
 * one. Visitors who were never exposed to the old PWA stay worker-free.
 */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistration()
    .then((registration) => {
      if (registration) void registration.update().catch(() => {});
    })
    .catch(() => {});
}

createRoot(document.getElementById('root')!).render(<App />);
