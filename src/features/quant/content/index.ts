import type { Chapter, ChapterId, Def } from '../model';
import { kap1, kap2, kap3 } from './kap1-3';
import { kap4, kap5, kap6 } from './kap4-6';

export const chapters: Chapter[] = [kap1, kap2, kap3, kap4, kap5, kap6];

export const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c])) as Record<ChapterId, Chapter>;

/** Zusätzliche Karteikarten (Formeln und Begriffe ohne eigenen Definitionsblock) */
const extraCards: (Def & { ch: ChapterId })[] = [
  { ch: 'lage', term: 'Arithmetisches Mittel', text: 'ȳ = Σy_{i}/n. Ab Intervallskala. Schwerpunkt der Verteilung; Σ(y_{i} − ȳ) = 0. Sehr anfällig für Extremwerte (F. 35, 41).' },
  { ch: 'lage', term: 'Median', text: 'Wert an Position (n+1)/2 der **sortierten** Reihe; bei geradem n Mittel der beiden mittleren Werte (nur ab Intervall). Ab Ordinalskala; robust gegen Ausreisser (F. 27–30).' },
  { ch: 'lage', term: 'Gewichtetes Mittel', text: 'Gesamtmittel aus Gruppenmitteln: ȳ = Σ n_{j}·ȳ_{j} / n. Nötig, wenn Gruppen ungleich gross sind; liegt näher bei der grösseren Gruppe (F. 36–37).' },
  { ch: 'lage', term: 'Geometrisches Mittel', text: 'n-te Wurzel aus dem Produkt aller Werte. Für multiplikative Veränderungen (Wachstumsraten, Tonhöhe). Nur positive Werte (F. 39–40, 44).' },
  { ch: 'streuung', term: 'Durchschnittliche Abweichung e', text: 'e = Σ|y_{i} − ȳ|/n. Mittlerer Betrag der Abweichungen vom Mittel; ab Intervallskala (F. 59–62).' },
  { ch: 'streuung', term: 'SAQ', text: 'Summe der Abweichungsquadrate Σ(y_{i} − ȳ)² (sum of squares) – Zähler der Varianz (F. 64).' },
  { ch: 'streuung', term: 'Varianz s²', text: 's² = SAQ/(n − 1). Mittlere quadrierte Abweichung; quadrierte Einheit. Standardmässig mit n − 1 (Schluss auf die Population) (F. 64–67).' },
  { ch: 'streuung', term: 'Standardabweichung s', text: 's = √s². Typische Abweichung vom Mittel in der Originaleinheit. Bei Normalverteilung liegen ca. 68 % in ȳ ± 1s (F. 67–68).' },
  { ch: 'streuung', term: 'Freiheitsgrade', text: 'df = n − 1: Nach Festlegen des Mittels sind nur noch n − 1 Werte frei wählbar (F. 67).' },
  { ch: 'streuung', term: 'Rechtsschief (linkssteil)', text: 'Gipfel links, langer Schwanz rechts: Modus < Median < Mittel. Bsp. Einkommen, Reaktionszeiten (F. 71).' },
  { ch: 'streuung', term: 'Linksschief (rechtssteil)', text: 'Gipfel rechts, Schwanz links: Mittel < Median < Modus. Bsp. sehr leichte Prüfung (F. 72).' },
  { ch: 'streuung', term: '68–95–99,7-Regel', text: 'Bei Normalverteilung liegen ca. 68 % der Werte in ȳ ± 1s, 95 % in ȳ ± 2s, 99,7 % in ȳ ± 3s (F. 68).' },
  { ch: 'korrelation', term: 'Kreuzprodukt', text: '(x_{i} − x̄)(y_{i} − ȳ) pro Person; positiv in den Quadranten unten links/oben rechts. Summe = Produkt-Moment (F. 99–100).' },
  { ch: 'korrelation', term: 'Kovarianz', text: 'cov = Σ(x_{i} − x̄)(y_{i} − ȳ)/(n − 1). Hängt von der Masseinheit ab → nicht direkt interpretierbar (F. 104).' },
  { ch: 'korrelation', term: 'Korrelation r', text: 'r = cov/(s_{x}·s_{y}), zwischen −1 und +1. Vorzeichen = Richtung, Betrag = Stärke (.10 schwach, .30 mittel, .50 stark). Nur lineare Zusammenhänge (F. 105–106).' },
  { ch: 'korrelation', term: 'Partialkorrelation', text: 'r_{xy.z} = (r_{xy} − r_{xz}·r_{yz})/(√(1 − r_{xz}²)·√(1 − r_{yz}²)): Zusammenhang x–y bereinigt um die Drittvariable z (F. 112–113).' },
  { ch: 'korrelation', term: 'Varianzeinschränkung', text: 'Stichprobe deckt nur einen Teil des Wertebereichs ab (z. B. nur Studierende) → r wird kleiner oder verschwindet (F. 109).' },
  { ch: 'multipel', term: 'z-Wert', text: 'z = (y − ȳ)/s: Abstand vom Mittel in Standardabweichungen. Mittel 0, SD 1, einheitenfrei vergleichbar (F. 158–159).' },
  { ch: 'multipel', term: 'β-Gewicht', text: 'Standardisiertes Regressionsgewicht: Veränderung von ẑ_{y} in SD, wenn der Prädiktor um 1 SD steigt (andere konstant). Untereinander vergleichbar → zeigt, welcher Prädiktor wichtiger ist (F. 162–164).' },
  { ch: 'multipel', term: 'b-Gewicht (multipel)', text: 'Unstandardisiertes Gewicht in Rohwerten: b_{j} = β_{j}·s_{y}/s_{xj}. Interpretation immer «bei Konstanthaltung der anderen Prädiktoren». Nicht zwischen Prädiktoren vergleichbar (F. 169–171).' },
  { ch: 'multipel', term: 'Multiple Korrelation R', text: 'Korrelation zwischen tatsächlichen und vorhergesagten Werten: R = √(β_{1}r_{y1} + β_{2}r_{y2}); R² = gemeinsam aufgeklärte Varianz (F. 173).' },
  { ch: 'multipel', term: 'Korrigiertes R²', text: 'Bestraft viele Prädiktoren bei kleinem n; realistischere Schätzung für die Population (F. 175).' },
  { ch: 'multipel', term: 'Multikollinearität', text: 'Prädiktoren korrelieren zu hoch (z. B. r > .70) → unklar, welcher wie stark wirkt; R² unzuverlässig (F. 176).' },
  { ch: 'multipel', term: 'Stichprobengrösse multiple Regression', text: 'Daumenregel n ≥ 50 + 8q (q = Anzahl Prädiktoren); bei 2 Prädiktoren n ≥ 66 (F. 176).' },
];

/** Alle Begriffe aus den Definitionsblöcken plus Formelkarten – Grundlage für die Karteikarten. */
export const glossary: (Def & { ch: ChapterId })[] = [
  ...chapters.flatMap((c) => c.sections.flatMap((s) => s.blocks.flatMap((b) => (b.t === 'defs' ? b.items.map((d) => ({ ...d, ch: c.id })) : [])))),
  ...extraCards,
].filter((d, i, all) => all.findIndex((x) => x.term === d.term) === i);

export const EXAM_INFO = {
  course: 'Quantitative Methoden I',
  module: 'ZHAW Angewandte Psychologie · F 1-1 · HS 2026 · Prof. Dr. Markus Hackenfort',
  period: 'Folien 12–178 (Kap. 2–5): Lagemasse, Streuung, Korrelation, einfache und multiple Regression',
  date: '11. Januar 2027',
  format: 'Gruppenprüfung (max. 4 Personen), open book',
  examSim:
    'Gruppenprüfung (max. 4 Personen), open book, 11.01.2027. Weil Unterlagen erlaubt sind, zählt Anwenden: Die Simulation besteht vor allem aus Rechen- und Interpretationsaufgaben; die Formelsammlung ist wie in der echten Prüfung erlaubt',
  sources: '(F. x) = Folie x des Foliensatzes · «Ergänzung» = Beispiel oder Erklärung der Zusammenfassung, nicht direkt auf den Folien. Das Pflichtlehrbuch (Sedlmeier & Renkewitz, 2024) lag nicht vor.',
};
