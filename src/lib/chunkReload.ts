import { lazy, type ComponentType } from 'react';
import { registerSW } from 'virtual:pwa-register';

// Nach einem neuen Deploy sind die alten Code-Dateien (z. B. TodayCard-xyz.js)
// vom Server gelöscht. Eine noch offene, ältere App-Version findet sie dann nicht
// mehr (404 / "Failed to fetch dynamically imported module"). In diesem Fall
// laden wir die Seite einmal neu, damit die aktuelle Version geholt wird.

const RELOAD_KEY = 'chunk-reload-at';
const RELOAD_COOLDOWN_MS = 15_000;

function isChunkLoadError(reason: unknown): boolean {
  const msg = reason instanceof Error ? reason.message : String(reason ?? '');
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS|Loading chunk .* failed/i.test(
    msg,
  );
}

/** Lädt die Seite neu, aber höchstens einmal pro 15 Sekunden (verhindert Endlosschleifen). */
function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < RELOAD_COOLDOWN_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // sessionStorage nicht verfügbar: trotzdem einmal versuchen
  }
  window.location.reload();
  return true;
}

/** Wie React.lazy, aber bei fehlender Datei nach einem Deploy automatisch neu laden. */
export function lazyWithReload<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(() =>
    factory().catch((err: unknown) => {
      // Während des Neuladens nichts anzeigen statt eines Fehlers
      if (isChunkLoadError(err) && reloadOnce()) return new Promise<{ default: T }>(() => {});
      throw err;
    }),
  );
}

export function installUpdateHandling() {
  // Vite meldet fehlgeschlagene Vorab-Ladevorgänge (JS und CSS) mit diesem Event
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadOnce()) event.preventDefault();
  });
  window.addEventListener('unhandledrejection', (event) => {
    if (isChunkLoadError(event.reason)) reloadOnce();
  });

  // Service Worker: neue Version sofort übernehmen und Seite neu laden,
  // ausserdem regelmässig (und beim Zurückkehren in die App) nach Updates suchen.
  registerSW({
    immediate: true,
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      const check = () => {
        if (navigator.onLine) registration.update().catch(() => {});
      };
      setInterval(check, 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
    },
  });
}
