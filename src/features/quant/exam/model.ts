/**
 * Probeprüfung QM I im Aufbau der echten Prüfung (Probeprüfung Juni 2026):
 * 4 Aufgaben, 33 Punkte – Aufgabe 1 MC zur Interpretation (4 P.), Aufgabe 2 Korrelations-Fall mit
 * Streudiagramm und SPSS-Output (8 P.), Aufgabe 3 Lückentext zu einer Ergebnistabelle (8 P.),
 * Aufgabe 4 multiple Regression mit SPSS-Output (13 P.).
 */

export type Status = 'erfuellt' | 'nicht' | 'unklar';

export type Item =
  /** Einfachauswahl A–D */
  | { id: string; kind: 'mc'; options: string[]; correct: number; points: number; why: string }
  /** Zahl eintragen; alt = weitere akzeptierte Werte */
  | { id: string; kind: 'num'; answer: number; tol: number; points: number; alt?: number[]; why?: string; width?: 'short' }
  /** Auswahlfeld (Lücke im Text); accept = akzeptierte Optionen */
  | { id: string; kind: 'select'; options: string[]; accept: number[]; points: number; why?: string }
  /** Offene Antwort, nach Abgabe mit Bewertungsraster selbst bewertet */
  | { id: string; kind: 'open'; criteria: { text: string; points: number }[]; model: string; points: number }
  /** Vier Voraussetzungen auswählen und beurteilen */
  | {
      id: string;
      kind: 'assume';
      options: { text: string; status: Status | null; why: string }[];
      slots: number;
      points: number;
    };

/** Inhalt eines Aufgabenteils: Text und Eingabefelder im Fluss (für Lückentexte) */
export type Seg = string | Item;

export type Exhibit =
  | { kind: 'scatter'; pts: [number, number][]; xLabel: string; yLabel: string }
  | { kind: 'spss'; title: string; head: string[][]; rows: { label: string[]; cells: string[] }[]; foot?: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] };

export interface ExamPart {
  nr: string;
  prompt: string;
  exhibits?: Exhibit[];
  /** Lückentext: Segmente stehen im Textfluss */
  cloze?: boolean;
  body: Seg[];
}

export interface Aufgabe {
  nr: number;
  title: string;
  points: number;
  intro?: string;
  exhibits?: Exhibit[];
  parts: ExamPart[];
}

export interface ProbeExam {
  aufgaben: Aufgabe[];
  total: number;
}

export const STATUS_LABEL: Record<Status, string> = {
  erfuellt: 'erfüllt',
  nicht: 'nicht erfüllt',
  unklar: 'anhand der Angaben nicht beurteilbar',
};
