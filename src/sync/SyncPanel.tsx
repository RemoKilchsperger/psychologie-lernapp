import { useEffect, useState } from 'react';
import { syncConfigured } from './config';
import { SYNC_EVENT, connect, disconnect, getSyncState, syncNow } from './engine';

function time(ms?: number) {
  if (!ms) return '';
  const d = new Date(ms);
  const sameDay = d.toDateString() === new Date().toDateString();
  return sameDay
    ? d.toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleString('de-CH', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/** Verbindung zu Dropbox auf der Startseite */
export default function SyncPanel() {
  const [s, setS] = useState(getSyncState);
  useEffect(() => {
    const on = () => setS(getSyncState());
    window.addEventListener(SYNC_EVENT, on);
    return () => window.removeEventListener(SYNC_EVENT, on);
  }, []);

  if (!syncConfigured()) return null;

  if (s.kind === 'off' || (s.kind === 'error' && !s.account)) {
    return (
      <div className={'sync-panel' + (s.kind === 'error' ? ' warn' : '')}>
        <span>☁️ {s.kind === 'error' ? 'Verbinden hat nicht geklappt. Nochmals versuchen?' : 'Fortschritt auf all deinen Geräten nutzen'}</span>
        <button className="btn small" onClick={connect}>
          Mit Dropbox verbinden
        </button>
      </div>
    );
  }

  const status =
    s.kind === 'syncing'
      ? 'Synchronisiere …'
      : s.kind === 'offline'
        ? 'Offline, wird später synchronisiert'
        : s.kind === 'login'
          ? 'Verbindung abgelaufen'
          : s.kind === 'error'
            ? `Fehler: ${s.message}`
            : s.lastSync
              ? `Synchronisiert ${time(s.lastSync)}`
              : 'Verbunden';

  return (
    <div className={'sync-panel' + (s.kind === 'login' || s.kind === 'error' ? ' warn' : '')}>
      <span>
        ☁️ Dropbox{s.account ? ` (${s.account})` : ''}: {status}
      </span>
      <span className="sync-actions">
        {s.kind === 'login' ? (
          <button className="btn small" onClick={connect}>
            Neu anmelden
          </button>
        ) : (
          <button className="btn ghost small" disabled={s.kind === 'syncing'} onClick={() => void syncNow()}>
            Jetzt synchronisieren
          </button>
        )}
        <button
          className="btn ghost small"
          onClick={() => {
            if (confirm('Dropbox-Verbindung auf diesem Gerät trennen? Der Fortschritt bleibt auf dem Gerät und in Dropbox.')) disconnect();
          }}
        >
          Trennen
        </button>
      </span>
    </div>
  );
}
