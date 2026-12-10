/** Lesen/Schreiben der Fortschrittsdatei im eigenen App-Ordner von OneDrive (Microsoft Graph). */
import { accessToken } from './auth';
import { FILE_NAME } from './config';
import type { Progress } from '../lib/progress';

const ITEM = `https://graph.microsoft.com/v1.0/me/drive/special/approot:/${FILE_NAME}`;

async function graph(url: string, init: RequestInit = {}) {
  const token = await accessToken();
  const res = await fetch(url, { ...init, headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}` } });
  return res;
}

/** Fortschritt aus OneDrive oder null, falls noch keine Datei existiert */
export async function download(): Promise<Progress | null> {
  const meta = await graph(ITEM);
  if (meta.status === 404) return null;
  if (!meta.ok) throw new Error(`OneDrive: ${meta.status}`);
  const { '@microsoft.graph.downloadUrl': url } = await meta.json();
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`OneDrive-Download: ${res.status}`);
  return (await res.json()) as Progress;
}

export async function upload(p: Progress) {
  const res = await graph(`${ITEM}:/content`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(p),
  });
  if (!res.ok) throw new Error(`OneDrive-Upload: ${res.status}`);
}
