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

export type QuizQuestion = MCQuestion | KprimQuestion;

export interface ExamFormat {
  /** Dauer der echten Prüfung in Minuten */
  minutes: number;
  /** ungefähre Anzahl Fragen der echten Prüfung */
  questions: number;
  /** Beschreibung aus den Kursunterlagen */
  info: string;
  /** true, wenn Dauer oder Anzahl Fragen nur geschätzt sind */
  estimated?: boolean;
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
}

export const cardKey = (deck: Pick<Deck, 'id'>, term: string) => `${deck.id}:fc:${term}`;
export const questionKey = (deck: Pick<Deck, 'id'>, id: string) => `${deck.id}:q:${id}`;

export const isKprim = (q: QuizQuestion): q is KprimQuestion => q.kind === 'kprim';

/** Kprim-Bewertung: 4 richtig = 1 Punkt, 3 richtig = ½ Punkt, sonst 0. */
export const kprimScore = (nOk: number) => (nOk === 4 ? 1 : nOk === 3 ? 0.5 : 0);

export function chapterMap(deck: Deck) {
  return Object.fromEntries(deck.chapters.map((c) => [c.id, c])) as Record<string, DeckChapter>;
}
