import type { ComponentType } from 'react';
import type { UnitEffort } from './effort';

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
  /**
   * Kurze Begründung pro Option, gleiche Reihenfolge wie `options`: bei falschen Optionen, warum sie nicht
   * stimmen. Eintrag der richtigen Option leer (dafür gibt es `why`). Wird nach dem Antworten gezeigt.
   * Pflege in features/<fach>/content/erklaerungen.ts, angehängt mit `withOptionWhy`.
   */
  optWhy?: string[];
  /** im Stil der Altprüfungen geschrieben (eigener Filter im Quiz, bevorzugt im Altprüfungs-Format) */
  oldExam?: boolean;
  /** Optionen nicht mischen, z. B. bei «Antworten A–C sind richtig» */
  fixedOrder?: boolean;
  /** Abbildung zur Frage (z. B. «Für was steht diese Abbildung?») */
  img?: QuestionImage;
}

/** Abbildung, die zur Frage gezeigt wird */
export interface QuestionImage {
  src: string;
  alt: string;
}

/** Kprim-Frage: vier Aussagen, jede ist richtig oder falsch */
export interface KprimQuestion {
  id: string;
  ch: string;
  kind: 'kprim';
  q: string;
  statements: { text: string; ok: boolean; why: string }[];
  /** im Stil der Altprüfungen geschrieben */
  oldExam?: boolean;
  img?: QuestionImage;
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

/**
 * Prüfungsformat nach dem Vorbild echter Altprüfungen: feste Anzahl A-Typ- und Kprim-Fragen,
 * im Bogen wie in der Prüfung zuerst alle A-Fragen, dann alle Kprim-Fragen, je nach Kapitel geordnet.
 */
export interface ExamPreset {
  id: string;
  label: string;
  /** Herkunft und Aufbau, z. B. «wie G5 HS18: 18 A + 10 Kprim, 40 min» */
  info: string;
  minutes: number;
  a: number;
  kprim: number;
  /** Kapitel-IDs; ohne Angabe alle Kapitel */
  chapters?: string[];
  /** true, wenn Dauer oder Umfang geschätzt sind */
  estimated?: boolean;
}

/**
 * Offene Erklärfrage für «Aktives Erklären» (Feynman-Methode): selbst formulieren, dann mit der
 * Musterlösung und ihren Kernpunkten vergleichen und sich selbst bewerten.
 */
export interface ExplainPrompt {
  id: string;
  /** Kapitel (ein oder mehrere) */
  ch: string | string[];
  /** Auftrag, z. B. «Erkläre in 3 Sätzen, was Baillargeon gegen Piaget zeigt.» */
  q: string;
  /** Kernpunkte, die in einer guten Antwort vorkommen (zum Abhaken) */
  points: string[];
  /** Musterlösung in wenigen Sätzen */
  model: string;
  /** optionaler Hinweis, falls man nicht weiterkommt */
  hint?: string;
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
  /** Prüfungsformate nach dem Vorbild von Altprüfungen */
  examPresets?: ExamPreset[];
  /** offene Erklärfragen für «Aktives Erklären» */
  explain?: ExplainPrompt[];
  /** geschätzter Lese-Aufwand pro Kapitel und Abschnitt (learn/effort.ts), für den Lernplan */
  effort?: Record<string, UnitEffort[]>;
}

export const cardKey = (deck: Pick<Deck, 'id'>, term: string) => `${deck.id}:fc:${term}`;
export const questionKey = (deck: Pick<Deck, 'id'>, id: string) => `${deck.id}:q:${id}`;
export const explainKey = (deck: Pick<Deck, 'id'>, id: string) => `${deck.id}:x:${id}`;

/** Kapitel einer Erklärfrage als Liste */
export const explainChapters = (p: ExplainPrompt) => (Array.isArray(p.ch) ? p.ch : [p.ch]);

const KEINE_RE = /^Keine der Antworten/;

/**
 * Hängt die Begründungen pro Option (`erklaerungen.ts`) an die A-Fragen an.
 * «Keine der Antworten …» als falsche Option bekommt automatisch eine Begründung.
 */
export function withOptionWhy(quiz: QuizQuestion[], map: Record<string, Record<number, string>>): QuizQuestion[] {
  return quiz.map((q) => {
    if (!isA(q)) return q;
    const m = map[q.id] ?? {};
    const optWhy = q.options.map((o, i) => {
      if (i === q.correct) return '';
      if (m[i]) return m[i];
      if (KEINE_RE.test(o)) return 'Eine der anderen Antworten trifft zu, darum stimmt «Keine der Antworten» hier nicht.';
      return '';
    });
    return optWhy.some(Boolean) ? { ...q, optWhy } : q;
  });
}

export const isKprim = (q: QuizQuestion): q is KprimQuestion => q.kind === 'kprim';
export const isNum = (q: QuizQuestion): q is NumQuestion => q.kind === 'num';
export const isA = (q: QuizQuestion): q is MCQuestion => !q.kind || q.kind === 'a';

/** Frage im Stil der Altprüfungen? */
export const isOldExam = (q: QuizQuestion) => !isNum(q) && !!q.oldExam;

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
