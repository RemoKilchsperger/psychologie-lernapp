/**
 * Anmeldung bei Microsoft (OAuth 2.0 Authorization Code + PKCE, ohne Server).
 *
 * Ablauf: Weiterleitung zu login.microsoftonline.com → zurück mit ?code=… → Code gegen Tokens tauschen.
 * Das Refresh-Token einer Single-Page-App gilt 24 Stunden. Danach meldet die App still per Weiterleitung
 * neu an (prompt=none); ist die Microsoft-Sitzung im Browser abgelaufen, braucht es einen Klick auf «Neu anmelden».
 */
import { AUTHORITY, CLIENT_ID, SCOPES } from './config';

const TOKENS_KEY = 'psy-sync-tokens';
const PENDING_KEY = 'psy-sync-pending';

export interface Tokens {
  access: string;
  /** ms */
  accessExp: number;
  refresh?: string;
  /** Anzeige: E-Mail bzw. Name des Kontos */
  account: string;
}

interface Pending {
  state: string;
  verifier: string;
  /** Route der App (Hash) vor der Weiterleitung */
  hash: string;
  silent: boolean;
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

/** Leitet zur Microsoft-Anmeldung weiter. silent = ohne Eingabe, falls noch angemeldet. */
export async function startLogin(silent = false) {
  const verifier = randomString(48);
  const state = randomString(16);
  const pending: Pending = { state, verifier, hash: location.hash, silent };
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    response_mode: 'query',
    redirect_uri: redirectUri(),
    scope: SCOPES,
    state,
    code_challenge: await challenge(verifier),
    code_challenge_method: 'S256',
  });
  if (silent) params.set('prompt', 'none');
  else params.set('prompt', 'select_account');
  location.assign(`${AUTHORITY}/authorize?${params}`);
}

function accountFromIdToken(idToken: string | undefined, fallback: string) {
  if (!idToken) return fallback;
  try {
    const payload = idToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(decodeURIComponent(escape(atob(payload))));
    return claims.preferred_username || claims.email || claims.name || fallback;
  } catch {
    return fallback;
  }
}

async function tokenRequest(body: Record<string, string>, account: string) {
  const res = await fetch(`${AUTHORITY}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: CLIENT_ID, scope: SCOPES, ...body }),
  });
  const json = await res.json();
  if (!res.ok) {
    if (json.error === 'invalid_grant' || json.error === 'interaction_required') throw new LoginRequired(json.error_description);
    throw new Error(json.error_description || `Anmeldung fehlgeschlagen (${res.status})`);
  }
  const t: Tokens = {
    access: json.access_token,
    accessExp: Date.now() + (json.expires_in - 120) * 1000,
    refresh: json.refresh_token,
    account: accountFromIdToken(json.id_token, account),
  };
  setTokens(t);
  return t;
}

/**
 * Nach der Rückkehr von Microsoft: Code eintauschen und die ursprüngliche Seite wiederherstellen.
 * Liefert 'ok', 'login_required' (stille Anmeldung nicht möglich), 'error' oder null (keine Rückkehr).
 */
export async function handleRedirect(): Promise<'ok' | 'login_required' | 'error' | null> {
  const q = new URLSearchParams(location.search);
  if (!q.has('code') && !q.has('error')) return null;
  const pending: Pending | null = JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null');
  sessionStorage.removeItem(PENDING_KEY);
  history.replaceState(null, '', redirectUri() + (pending?.hash ?? ''));
  if (!pending || q.get('state') !== pending.state) return 'error';
  const err = q.get('error');
  if (err) {
    return ['login_required', 'interaction_required', 'consent_required'].includes(err) ? 'login_required' : 'error';
  }
  try {
    await tokenRequest(
      { grant_type: 'authorization_code', code: q.get('code')!, redirect_uri: redirectUri(), code_verifier: pending.verifier },
      getTokens()?.account ?? '',
    );
    return 'ok';
  } catch (e) {
    console.warn('OneDrive-Anmeldung', e);
    return e instanceof LoginRequired ? 'login_required' : 'error';
  }
}

/** Gültiges Access-Token, bei Bedarf mit dem Refresh-Token erneuert. Wirft LoginRequired. */
export async function accessToken(): Promise<string> {
  const t = getTokens();
  if (!t) throw new LoginRequired('nicht verbunden');
  if (t.accessExp > Date.now()) return t.access;
  if (!t.refresh) throw new LoginRequired('abgelaufen');
  try {
    const n = await tokenRequest({ grant_type: 'refresh_token', refresh_token: t.refresh }, t.account);
    return n.access;
  } catch (e) {
    if (e instanceof LoginRequired) setTokens({ ...t, refresh: undefined, accessExp: 0 });
    throw e;
  }
}

export function logout() {
  setTokens(null);
}
