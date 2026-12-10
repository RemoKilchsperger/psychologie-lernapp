/**
 * Dropbox-Synchronisierung des Lernfortschritts.
 *
 * APP_KEY = «App key» der App in der Dropbox App Console (https://www.dropbox.com/developers/apps).
 * Leer = Synchronisierung ausgeblendet. Der App-Key ist nicht geheim (kein App-Secret nötig, PKCE).
 *
 * Einrichtung der App:
 * - «Scoped access», Zugriff «App folder», Name z. B. «Psychologie Lernapp»
 * - Settings → OAuth 2 → Redirect URIs:
 *     https://remokilchsperger.github.io/psychologie-lernapp/
 *     http://localhost:5173/
 * - Settings → OAuth 2 → «Allow public clients (Implicit Grant & PKCE)»: Allow
 * - Permissions: files.content.read, files.content.write, account_info.read → Submit
 */
export const APP_KEY: string = '6ciel91kuin91f5';

export const SCOPES = 'account_info.read files.content.read files.content.write';

/** Datei im App-Ordner (Dropbox: Apps/<App-Name>/) */
export const FILE_PATH = '/lernfortschritt.json';

export const syncConfigured = () => APP_KEY !== '';
