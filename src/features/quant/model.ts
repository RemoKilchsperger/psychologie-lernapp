/**
 * Datenmodell des Lernmoduls Quantitative Methoden I (Lagemasse bis Regression, HS 2026).
 * Ein Kapitel entspricht einem Kapitel der Zusammenfassung, besteht aus Abschnitten,
 * und jeder Abschnitt aus einer Folge von Inhaltsblöcken.
 *
 * Textkonventionen (siehe components/Rich.tsx):
 *   **fett**        → hervorgehobener Fachbegriff
 *   r_{xy}          → r mit tiefgestelltem Index xy
 *   (F. 32)         → kleine Quellenmarke (Folie)
 *   [Ergänzung]     → gelbe Marke: steht nicht direkt auf den Folien
 */

export type ChapterId = 'grundlagen' | 'lage' | 'streuung' | 'korrelation' | 'regression' | 'multipel';

export type WidgetId =
  | 'skalen-sort'
  | 'lage-rechner'
  | 'kennwert-sort'
  | 'gewichtet'
  | 'streuung-rechner'
  | 'verteilungen'
  | 'normal'
  | 'schiefe-sort'
  | 'quartile'
  | 'scatter'
  | 'kreuzprodukt'
  | 'partial'
  | 'kausal-sort'
  | 'regression'
  | 'varianz-zerlegung'
  | 'zwert'
  | 'beta';

export type Tone = 'merke' | 'ergaenzung' | 'achtung' | 'beispiel' | 'pruefung' | 'rezept';

export type Block =
  | { t: 'p'; text: string }
  | { t: 'list'; title?: string; items: string[] }
  | { t: 'defs'; items: Def[] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'callout'; tone: Tone; title?: string; text: string | string[] }
  | { t: 'compare'; items: { title: string; sub?: string; text?: string; bullets?: string[] }[] }
  | { t: 'steps'; items: { title: string; text: string }[] }
  | { t: 'formula'; name: string; formula: string; legend: string[]; source?: string }
  /** durchgerechnetes Beispiel: erst selbst rechnen, dann aufdecken */
  | { t: 'example'; title: string; task: string; table?: { head: string[]; rows: string[][] }; solution: string[] }
  | { t: 'widget'; w: WidgetId };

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
  /** Folien bzw. Abschnitt der Zusammenfassung */
  pages: string;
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

export interface ControlQuestion {
  ch: ChapterId[];
  q: string;
  answer: string[];
}
