import type { Chapter, ChapterId, Def } from '../model';
import { kap1 } from './kap1-einfuehrung';
import { kap2 } from './kap2-physisch';
import { kap3 } from './kap3-lernen';
import { kap4 } from './kap4-motorik';
import { kap5 } from './kap5-piaget';
import { kap6 } from './kap6-kognition2';
import { kap7 } from './kap7-bindung';
import { kap8 } from './kap8-emotionen';
import { kap9 } from './kap9-sprache';
import { kap10 } from './kap10-selbst';
import { kap11 } from './kap11-sozial';
import { kap12 } from './kap12-jugend';
import { kap13 } from './kap13-abweichungen';

export const chapters: Chapter[] = [kap1, kap2, kap3, kap4, kap5, kap6, kap7, kap8, kap9, kap10, kap11, kap12, kap13];

export const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c])) as Record<ChapterId, Chapter>;

/** Alle Begriffe aus den Definitionsblöcken – Grundlage für Karteikarten und Glossar. */
export const glossary: (Def & { ch: ChapterId; section: string })[] = chapters.flatMap((c) =>
  c.sections.flatMap((s) =>
    s.blocks.flatMap((b) => (b.t === 'defs' ? b.items.map((d) => ({ ...d, ch: c.id, section: s.id })) : [])),
  ),
);

export const EXAM_INFO = {
  course: 'Entwicklungspsychologie des Kindes- und Jugendalters',
  module: 'VL G4-1 · Prof. Dr. B. Schwarz, ZHAW',
  period: 'Vorlesungen ab 17.09.2026 · alle Foliensätze und Online-Lerneinheiten (Bindung, Emotionen, Sprache, Selbst, Soziale Beziehungen, Jugendalter)',
  format: 'E-Exam auf Moodle (Safe Exam Browser, eigenes Gerät), 120 Minuten, ca. 60 MC-Fragen (Typ A und Kprim), closed book',
  relevant:
    'Lohaus, Vierhaus & Lemola (2024): Entwicklungspsychologie des Kindes- und Jugendalters für Bachelor, 5. Aufl. – nur die in der Liste «Prüfungsrelevante Literatur G4-1» genannten Teile (Kap. 1–4 auszugsweise, 6–12, 13/15/17–19 auszugsweise; je Kapitel angegeben) – sowie alles, was zusätzlich zu Folien und Handouts in der VL besprochen wurde. Erläuterungen zur Stabilität auf Moodle sind ebenfalls prüfungsrelevant. FAQ der Dozentin (laut Zusammenfassung Levin): Namen und Altersangaben werden nicht direkt abgefragt, können aber im Fragetext stehen – Altersbereiche zuordnen und die Reihenfolge der Meilensteine kennen; Tabellen aus VL und Handouts sind prüfungsrelevant. Kprim: 4/4 richtig = 1 Punkt, 3/4 = ½ Punkt.',
  sources: '(Fol. n) = Handout-Folie (Kap. 1–6) · (F. n) = Folie des jeweiligen Foliensatzes · (LB S. n) = Seite im Lohaus (5. Aufl.) · (VL) = mündlich in der Vorlesung · (Notiz) = eigene Mitschrift. «Ergänzung» = aus dem Lohaus, nicht von den Folien. (Zus. Levin) = aus Levins Zusammenfassung zur Semesterprüfung Januar 2027, nur ergänzt, wo es hier fehlte. Im Abschnitt «Prüfungsbegriffe aus dem Glossar» jedes Kapitels stehen alle Glossarbegriffe als Karteikarten.',
};
