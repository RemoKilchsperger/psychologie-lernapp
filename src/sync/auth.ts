/**
 * Anmeldung bei Dropbox (OAuth 2.0 Authorization Code + PKCE, ohne Server).
 *
 * Ablauf: Weiterleitung zu dropbox.com → zurück mit ?code=… → Code gegen Tokens tauschen.
 * Das Refresh-Token läuft nicht ab; die App bleibt verbunden, bis man trennt oder den Zugriff in Dropbox entzieht.
 */
import { APP_KEY, SCOPES } from './config';

const TOKENS_KEY = 'psy-sync-tokens';
const PENDING_KEY = 'psy-sync-pending';
const TOKEN_URL = 'https://api.dropboxapi.com/oauth2/token';

export interface Tokens {
  access: string;
  /** ms */
  accessExp: number;
  refresh?: string;
  /** Anzeige: E-Mail des Kontos */
  account: string;
}

interface Pending {
  state: string;
  verifier: string;
  /** Route der App (Hash) vor der Weiterleitung */
  hash: string;
}

export class LoginRequired extends Error {}

/** Umleitungs-URI = Adresse der App ohne index.html, Query und Hash */
export function redirectUri() {
  return location.origin + location.pathname.replace(/index\.html$/, '');
}

export function getTokens(): Tokens | null {
  try {
    const raw = localStorage.getItem(TOKENS_KEY);
    return raw ? (JSON.parse(raw) as Tokens) : null;
  } catch {
    return null;
  }
}

function setTokens(t: Tokens | null) {
  if (t) localStorage.setItem(TOKENS_KEY, JSON.stringify(t));
  else localStorage.removeItem(TOKENS_KEY);
}

function b64url(bytes: Uint8Array) {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function randomString(n = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(n)));
}

async function challenge(verifier: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return b64url(new Uint8Array(hash));
}

/** Leitet zur Dropbox-Anmeldung weiter. */
export async function startLogin() {
  const verifier = randomString(48);
  const state = randomString(16);
  const pending: Pending = { state, verifier, hash: location.hash };
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  const params = new URLSearchParams({
    client_id: APP_KEY,
    response_type: 'code',
    redirect_uri: redirectUri(),
    token_access_type: 'offline',
    scope: SCOPES,
    state,
    code_challenge: await challenge(verifier),
    code_challenge_method: 'S256',
  });
  location.assign(`https://www.dropbox.com/oauth2/authorize?${params}`);
}

async function tokenRequest(body: Record<string, string>, prev?: Tokens): Promise<Tokens> {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: APP_KEY, ...body }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (json.error === 'invalid_grant') throw new LoginRequired(json.error_description);
    throw new Error(json.error_description || `Anmeldung fehlgeschlagen (${res.status})`);
  }
  const t: Tokens = {
    access: json.access_token,
    accessExp: Date.now() + (json.expires_in - 120) * 1000,
    refresh: json.refresh_token ?? prev?.refresh,
    account: prev?.account ?? '',
  };
  setTokens(t);
  return t;
}

async function fetchAccount(t: Tokens) {
  try {
    const res = await fetch('https://api.dropboxapi.com/2/users/get_current_account', {
      method: 'POST',
      headers: { Authorization: `Bearer ${t.access}` },
    });
    if (res.ok) {
      const json = await res.json();
      setTokens({ ...t, account: json.email || json.name?.display_name || '' });
    }
  } catch {
    /* nur Anzeige */
  }
}

/**
 * Nach der Rückkehr von Dropbox: Code eintauschen und die ursprüngliche Seite wiederherstellen.
 * Liefert 'ok', 'cancelled' (abgebrochen), 'error' oder null (keine Rückkehr).
 */
export async function handleRedirect(): Promise<'ok' | 'cancelled' | 'error' | null> {
  const q = new URLSearchParams(location.search);
  if (!q.has('code') && !q.has('error')) return null;
  const pending: Pending | null = JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null');
  sessionStorage.removeItem(PENDING_KEY);
  history.replaceState(null, '', redirectUri() + (pending?.hash ?? ''));
  if (!pending || q.get('state') !== pending.state) return 'error';
  if (q.get('error')) return q.get('error') === 'access_denied' ? 'cancelled' : 'error';
  try {
    const t = await tokenRequest({
      grant_type: 'authorization_code',
      code: q.get('code')!,
      redirect_uri: redirectUri(),
      code_verifier: pending.verifier,
    });
    await fetchAccount(t);
    return 'ok';
  } catch (e) {
    console.warn('Dropbox-Anmeldung', e);
    return 'error';
  }
}

/** Gültiges Access-Token (gilt 4 h), bei Bedarf mit dem Refresh-Token erneuert. Wirft LoginRequired. */
export async function accessToken(): Promise<string> {
  const t = getTokens();
  if (!t) throw new LoginRequired('nicht verbunden');
  if (t.accessExp > Date.now()) return t.access;
  if (!t.refresh) throw new LoginRequired('abgelaufen');
  try {
    return (await tokenRequest({ grant_type: 'refresh_token', refresh_token: t.refresh }, t)).access;
  } catch (e) {
    if (e instanceof LoginRequired) setTokens({ ...t, refresh: undefined, accessExp: 0 });
    throw e;
  }
}

/** Abgelaufenes Access-Token verwerfen (z. B. nach 401) */
export function invalidateAccess() {
  const t = getTokens();
  if (t) setTokens({ ...t, accessExp: 0 });
}

export function logout() {
  setTokens(null);
}
