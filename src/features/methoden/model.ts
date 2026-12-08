/**
 * Datenmodell des Lernmoduls Grundlagen Methoden 1 (F2-1, ZHAW; Gesamtfoliensatz, 278 Folien).
 * Aufbau wie die übrigen Lernumgebungen: Kapitel → Abschnitte → Blöcke.
 * Neu gegenüber den anderen Fächern: Anwendungsübungen (Fallaufgaben, Rechner, Trainer), die in den
 * Kapiteln eingebettet sind (`{ t: 'uebung' }`) und gesammelt im Tab «Übungen» stehen.
 *
 * Textkonventionen (siehe components/Rich.tsx):
 *   **fett**              → Fachbegriff
 *   *kursiv*              → Formelzeichen / Fremdwort
 *   (F. 32), (LB S. 7)    → Quellenmarke (Folie im Gesamtfoliensatz bzw. Seite im Lehrbuch Huber 2019)
 *   [Ergänzung]           → gelbe Marke: steht weder auf den Folien noch in der Zusammenfassung
 */

export type ChapterId = 'hypothesen' | 'messen' | 'untersuchungsarten' | 'design' | 'stichproben' | 'faktoriell' | 'stoervariablen' | 'ethik';

export type FigureKey =
  | 'forschungskreislauf'
  | 'moderator'
  | 'operationalisieren'
  | 'angst-lernen'
  | 'homomorph'
  | 'skalen'
  | 'design-setting'
  | 'drittvariable'
  | 'alternativerklaerungen'
  | 'stichproben'
  | 'geschichtet'
  | 'zufall'
  | 'zwei-mal-zwei'
  | 'rosenthal'
  | 'ethik-zeitstrahl';

/** Anwendungsübungen (Tab «Übungen» und eingebettet in den Kapiteln) */
export type UebungId =
  | 'hypothesen-check'
  | 'h0-h1'
  | 'uv-av'
  | 'variablentyp'
  | 'skalenniveau'
  | 'untersuchungsart'
  | 'validitaet'
  | 'design-gefahren'
  | 'randomisierung'
  | 'stichprobe'
  | 'design-rechner'
  | 'interaktion'
  | 'stoervariablen'
  | 'ethik-fall';

export type Tone = 'merke' | 'ergaenzung' | 'achtung' | 'beispiel' | 'pruefung' | 'lb';

export type Block =
  | { t: 'p'; text: string }
  | { t: 'list'; title?: string; items: string[] }
  | { t: 'defs'; items: Def[] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'figure'; fig: FigureKey }
  | { t: 'callout'; tone: Tone; title?: string; text: string | string[] }
  | { t: 'compare'; items: { title: string; sub?: string; text?: string; bullets?: string[] }[] }
  | { t: 'steps'; items: { title: string; text: string }[] }
  | { t: 'formula'; name: string; formula: string; legend: string[]; source?: string }
  | { t: 'study'; title: string; source?: string; method: string; result: string; takeaway: string }
  | { t: 'uebung'; id: UebungId };

export interface Def {
  term: string;
  text: string;
}

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Chapter {
  id: ChapterId;
  nr: number;
  short: string;
  title: string;
  /** Seiten in der Zusammenfassung */
  pages: string;
  /** Folienbereich */
  lit?: string;
  color: string;
  kern: string[];
  sections: Section[];
}

export interface Pitfall {
  ch: ChapterId;
  topic: string;
  a: { label: string; text: string };
  b: { label: string; text: string };
  tipp: string;
}

/** Offene Fallanalyse mit Musterantwort */
export interface ControlQuestion {
  ch: ChapterId[];
  q: string;
  answer: string[];
}

/* ───────────── Übungen ───────────── */

/** Ein Schritt einer Fallaufgabe: eine Auswahl (eine richtige) oder Mehrfachauswahl (mehrere richtige) */
export interface CaseStep {
  q: string;
  options: string[];
  /** Index der richtigen Option, bei Mehrfachauswahl Liste der richtigen Indizes */
  correct: number | number[];
  why: string;
}

/** Eine Fallvignette (Studienbeschreibung) mit einem oder mehreren Analyse-Schritten */
export interface Case {
  title: string;
  text: string;
  steps: CaseStep[];
}

export interface CaseSet {
  id: UebungId;
  ch: ChapterId;
  title: string;
  /** Was man in der Übung tut */
  intro: string;
  cases: Case[];
}

/** MC-Fragen: gleiches Format wie src/learn/types.ts */
export interface MCQuestion {
  id: string;
  ch: ChapterId;
  kind?: 'a';
  q: string;
  options: string[];
  correct: number;
  why: string;
}

export interface KprimQuestion {
  id: string;
  ch: ChapterId;
  kind: 'kprim';
  q: string;
  statements: { text: string; ok: boolean; why: string }[];
}

export type QuizQuestion = MCQuestion | KprimQuestion;
