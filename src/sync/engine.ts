/**
 * Synchronisierung: beim Start, beim Zurückkehren in die App, wenn wieder Internet da ist
 * und einige Sekunden nach jeder Änderung: OneDrive-Stand holen, zusammenführen, lokal speichern
 * und – falls sich etwas geändert hat – zurück nach OneDrive schreiben.
 */
import { LoginRequired, getTokens, handleRedirect, logout, startLogin } from './auth';
import { syncConfigured } from './config';
import { mergeProgress } from './merge';
import { download, upload } from './onedrive';
import { PROGRESS_EVENT, load, save } from '../lib/progress';

export type SyncState =
  | { kind: 'off' } // nicht verbunden
  | { kind: 'idle'; account: string; lastSync?: number }
  | { kind: 'syncing'; account: string; lastSync?: number }
  | { kind: 'offline'; account: string; lastSync?: number }
  | { kind: 'login'; account: string; lastSync?: number } // Anmeldung abgelaufen
  | { kind: 'error'; account: string; lastSync?: number; message: string };

const LAST_KEY = 'psy-sync-last';
const SILENT_KEY = 'psy-sync-silent-at';
export const SYNC_EVENT = 'psy-sync-state';

let state: SyncState = { kind: 'off' };
let lastPushed = '';
let timer: number | undefined;
let running: Promise<void> | null = null;
let again = false;

export function getSyncState() {
  return state;
}

function setState(s: SyncState) {
  state = s;
  window.dispatchEvent(new Event(SYNC_EVENT));
}

function base() {
  const t = getTokens();
  const lastSync = Number(localStorage.getItem(LAST_KEY)) || undefined;
  return { account: t?.account ?? '', lastSync };
}

/** Einmal synchronisieren (Aufrufe während eines Laufs werden zu einem weiteren Lauf zusammengefasst). */
export function syncNow(): Promise<void> {
  if (!getTokens()) return Promise.resolve();
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    do {
      again = false;
      await runOnce();
    } while (again);
  })().finally(() => (running = null));
  return running;
}

async function runOnce() {
  if (!navigator.onLine) return setState({ kind: 'offline', ...base() });
  setState({ kind: 'syncing', ...base() });
  try {
    const remote = await download();
    const local = load();
    const merged = remote ? mergeProgress(local, remote) : local;
    const mergedJson = JSON.stringify(merged);
    if (mergedJson !== JSON.stringify(local)) save(merged);
    if (!remote || mergedJson !== JSON.stringify(remote)) await upload(merged);
    lastPushed = mergedJson;
    localStorage.setItem(LAST_KEY, String(Date.now()));
    setState({ kind: 'idle', ...base() });
  } catch (e) {
    if (e instanceof LoginRequired) {
      setState({ kind: 'login', ...base() });
      trySilentLogin();
    } else if (!navigator.onLine) {
      setState({ kind: 'offline', ...base() });
    } else {
      console.warn('OneDrive-Synchronisierung', e);
      setState({ kind: 'error', ...base(), message: e instanceof Error ? e.message : String(e) });
    }
  }
}

/**
 * Anmeldung abgelaufen (Refresh-Token gilt bei Web-Apps 24 h): einmal pro 12 h still neu anmelden.
 * Klappt das nicht, zeigt die App «Neu anmelden».
 */
function trySilentLogin() {
  const last = Number(localStorage.getItem(SILENT_KEY)) || 0;
  if (Date.now() - last < 12 * 3600_000) return;
  localStorage.setItem(SILENT_KEY, String(Date.now()));
  void startLogin(true);
}

function schedule(delay = 4000) {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void syncNow(), delay);
}

export function connect() {
  localStorage.removeItem(SILENT_KEY);
  void startLogin(false);
}

export function disconnect() {
  logout();
  localStorage.removeItem(LAST_KEY);
  setState({ kind: 'off' });
}

let started = false;

/** Einmal beim App-Start aufrufen. */
export async function initSync() {
  if (started || !syncConfigured()) return;
  started = true;

  const result = await handleRedirect();
  if (result === 'ok') localStorage.removeItem(SILENT_KEY);
  if (!getTokens()) return setState({ kind: 'off' });
  if (result === 'login_required') setState({ kind: 'login', ...base() });
  else if (result === 'error') setState({ kind: 'error', ...base(), message: 'Anmeldung fehlgeschlagen' });

  window.addEventListener(PROGRESS_EVENT, () => {
    if (!getTokens()) return;
    if (JSON.stringify(load()) !== lastPushed) schedule();
  });
  window.addEventListener('online', () => void syncNow());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void syncNow();
    else if (timer !== undefined) {
      // App wird verlassen: ausstehende Änderung sofort hochladen
      window.clearTimeout(timer);
      timer = undefined;
      void syncNow();
    }
  });

  if (result !== 'login_required') await syncNow();
}
