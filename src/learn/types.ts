import type { ComponentType } from 'react';

/**
 * Gemeinsames Datenmodell für Karteikarten, Quiz, Prüfungssimulation und «Heute lernen».
 * Jedes Lernmodul (features/<fach>/deck.ts) stellt ein `Deck` bereit.
 */

export interface DeckChapter {
  id: string;
  nr: number;
  short: string;
  color: string;
}

export interface DeckCard {
  ch: string;
  term: string;
  /** Rückseite, mit dem Markup des jeweiligen Moduls (**fett**, Quellenmarken …) */
  text: string;
}

/** MC-Frage im A-Typ (eine richtige Antwort) */
export interface MCQuestion {
  id: string;
  ch: string;
  kind?: 'a';
  q: string;
  options: string[];
  correct: number;
  why: string;
}

/** Kprim-Frage: vier Aussagen, jede ist richtig oder falsch */
export interface KprimQuestion {
  id: string;
  ch: string;
  kind: 'kprim';
  q: string;
  statements: { text: string; ok: boolean; why: string }[];
}

/** Rechenaufgabe: Zahl eingeben, Toleranz für Rundung, mit Lösungsweg */
export interface NumQuestion {
  id: string;
  ch: string;
  kind: 'num';
  q: string;
  /** optionale Datentabelle zur Aufgabe */
  table?: { head: string[]; rows: (string | number)[][] };
  /** richtige Lösung */
  answer: number;
  /** erlaubte absolute Abweichung (Rundung) */
  tol: number;
  /** Einheit bzw. Hinweis hinter dem Eingabefeld, z. B. «Punkte» oder «%» */
  unit?: string;
  /** Lösungsweg Schritt für Schritt */
  steps: string[];
  /** Interpretation bzw. typischer Fehler */
  why?: string;
}

export type QuizQuestion = MCQuestion | KprimQuestion | NumQuestion;

export interface ExamFormat {
  /** Dauer der echten Prüfung in Minuten */
  minutes: number;
  /** ungefähre Anzahl Fragen der echten Prüfung */
  questions: number;
  /** Beschreibung aus den Kursunterlagen */
  info: string;
  /** true, wenn Dauer oder Anzahl Fragen nur geschätzt sind */
  estimated?: boolean;
  /** Mindestanteil Rechenaufgaben in der Simulation (0–1), z. B. bei Open-Book-Prüfungen */
  numShare?: number;
}

export interface Deck {
  /** Präfix der Fortschrittsschlüssel, z. B. 'kog' → "kog:fc:Begriff", "kog:q:frage-id" */
  id: string;
  title: string;
  /** Link zur Fachseite */
  path: string;
  /** Akzentfarbe des Fachs */
  accent: string;
  chapters: DeckChapter[];
  cards: DeckCard[];
  quiz: QuizQuestion[];
  Rich: ComponentType<{ text: string }>;
  plain: (text: string) => string;
  exam: ExamFormat;
  /** Hilfsmittel während der Prüfungssimulation (z. B. Formelsammlung bei Open-Book-Prüfungen) */
  examAid?: { label: string; Content: ComponentType };
}

export const cardKey = (deck: Pick<Deck, 'id'>, term: string) => `${deck.id}:fc:${term}`;
export const questionKey = (deck: Pick<Deck, 'id'>, id: string) => `${deck.id}:q:${id}`;

export const isKprim = (q: QuizQuestion): q is KprimQuestion => q.kind === 'kprim';
export const isNum = (q: QuizQuestion): q is NumQuestion => q.kind === 'num';
export const isA = (q: QuizQuestion): q is MCQuestion => !q.kind || q.kind === 'a';

/** Anzeigename des Fragetyps */
export const typeLabel = (q: QuizQuestion) => (isKprim(q) ? 'Kprim' : isNum(q) ? 'Rechnen' : 'A-Typ');

/** Zahl aus einer Eingabe lesen: akzeptiert 6,5 · 6.5 · 6'166 · −0,3 · ,52 · 52 % */
export function parseNum(input: string): number | null {
  const s = input
    .trim()
    .replace(/[\s'’]/g, '')
    .replace(/[−–]/g, '-')
    .replace(/%$/, '')
    .replace(',', '.');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  return Number(s);
}

/** Ist die Eingabe innerhalb der Toleranz? */
export const numCorrect = (q: NumQuestion, input: string) => {
  const v = parseNum(input);
  return v !== null && Math.abs(v - q.answer) <= q.tol + 1e-9;
};

/** Lösung im Schweizer Zahlenformat */
export const fmtNum = (v: number) => v.toLocaleString('de-CH', { maximumFractionDigits: 4 });

/** Kprim-Bewertung: 4 richtig = 1 Punkt, 3 richtig = ½ Punkt, sonst 0. */
export const kprimScore = (nOk: number) => (nOk === 4 ? 1 : nOk === 3 ? 0.5 : 0);

export function chapterMap(deck: Deck) {
  return Object.fromEntries(deck.chapters.map((c) => [c.id, c])) as Record<string, DeckChapter>;
}
