/**
 * Intelligentes Wiederholen nach dem Lernkartei-Prinzip (Leitner).
 *
 * Jede Karte / Quizfrage liegt in einem von fünf Fächern. Richtig beantwortet rückt sie ein Fach
 * weiter und kommt erst nach dem Abstand dieses Fachs wieder. Falsch beantwortet fällt sie zurück
 * in Fach 1 und ist sofort wieder fällig.
 */

export interface SrsEntry {
  /** Fach 1–5 */
  box: number;
  /** fällig ab diesem Tag (YYYY-MM-DD, Ortszeit) */
  due: string;
}

/** Abstand in Tagen nach einer richtigen Antwort, Index = neues Fach */
export const INTERVALS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = 5;

export type SrsStatus = 'neu' | 'lernen' | 'sicher';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export function dayString(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function today() {
  return dayString(new Date());
}

export function addDays(days: number, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return dayString(d);
}

export function nextEntry(prev: SrsEntry | undefined, ok: boolean): SrsEntry {
  if (!ok) return { box: 1, due: today() };
  const box = Math.min((prev?.box ?? 0) + 1, MAX_BOX);
  return { box, due: addDays(INTERVALS[box]) };
}

export function isDue(e: SrsEntry | undefined, day = today()) {
  return !!e && e.due <= day;
}

export function status(e: SrsEntry | undefined): SrsStatus {
  if (!e) return 'neu';
  return e.box >= 3 ? 'sicher' : 'lernen';
}

/** «heute», «morgen», «in 5 Tagen» */
export function dueLabel(e: SrsEntry | undefined) {
  if (!e) return 'neu';
  const d = today();
  if (e.due <= d) return 'heute fällig';
  const days = Math.round((new Date(e.due).getTime() - new Date(d).getTime()) / 86_400_000);
  return days === 1 ? 'morgen fällig' : `in ${days} Tagen fällig`;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
