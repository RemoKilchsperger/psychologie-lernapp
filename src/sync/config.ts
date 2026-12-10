/**
 * OneDrive-Synchronisierung des Lernfortschritts.
 *
 * CLIENT_ID = «Anwendungs-ID (Client)» der App-Registrierung im Microsoft Entra Admin Center
 * (https://entra.microsoft.com → App-Registrierungen). Leer = Synchronisierung ausgeblendet.
 *
 * Registrierung:
 * - Unterstützte Kontotypen: «Konten in einem beliebigen Organisationsverzeichnis und persönliche Microsoft-Konten»
 * - Plattform «Single-Page-Anwendung» mit den Umleitungs-URIs
 *     https://remokilchsperger.github.io/psychologie-lernapp/
 *     http://localhost:5173/
 * - API-Berechtigung Microsoft Graph (delegiert): Files.ReadWrite.AppFolder
 */
export const CLIENT_ID = '';

/** «common» = private und Schul-/Arbeitskonten */
export const AUTHORITY = 'https://login.microsoftonline.com/common/oauth2/v2.0';

export const SCOPES = 'openid profile offline_access Files.ReadWrite.AppFolder';

/** Datei im App-Ordner (OneDrive: Apps/<App-Name>/) */
export const FILE_NAME = 'lernfortschritt.json';

export const syncConfigured = () => CLIENT_ID !== '';
