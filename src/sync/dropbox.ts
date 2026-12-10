/** Lesen/Schreiben der Fortschrittsdatei im eigenen App-Ordner von Dropbox. */
import { LoginRequired, accessToken, getTokens, invalidateAccess } from './auth';
import { FILE_PATH } from './config';
import type { Progress } from '../lib/progress';

async function content(endpoint: string, arg: object, body?: string, retry = true): Promise<Response> {
  const res = await fetch(`https://content.dropboxapi.com/2/files/${endpoint}`, {
    method: 'POST',
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      'Dropbox-API-Arg': JSON.stringify(arg),
      ...(body !== undefined ? { 'Content-Type': 'application/octet-stream' } : {}),
    },
    body,
  });
  if (res.status === 401) {
    // Token abgelaufen oder Zugriff in Dropbox entzogen
    invalidateAccess();
    if (retry && getTokens()?.refresh) return content(endpoint, arg, body, false);
    throw new LoginRequired('Zugriff verweigert');
  }
  return res;
}

/** Fortschritt aus Dropbox oder null, falls noch keine Datei existiert */
export async function download(): Promise<Progress | null> {
  const res = await content('download', { path: FILE_PATH });
  if (res.status === 409) {
    const err = await res.json().catch(() => ({}));
    if (String(err.error_summary ?? '').startsWith('path/not_found')) return null;
    throw new Error(`Dropbox: ${err.error_summary ?? res.status}`);
  }
  if (!res.ok) throw new Error(`Dropbox-Download: ${res.status}`);
  return JSON.parse(await res.text()) as Progress;
}

export async function upload(p: Progress) {
  const res = await content('upload', { path: FILE_PATH, mode: 'overwrite', mute: true }, JSON.stringify(p));
  if (!res.ok) throw new Error(`Dropbox-Upload: ${res.status}`);
}
