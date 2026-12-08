import type { Chapter, ChapterId, Def } from '../model';
import { kap1, kap2 } from './kap1-2';
import { kap3, kap4 } from './kap3-4';
import { kap5, kap6 } from './kap5-6';
import { kap7, kap8 } from './kap7-8';

export const chapters: Chapter[] = [kap1, kap2, kap3, kap4, kap5, kap6, kap7, kap8];

export const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c])) as Record<ChapterId, Chapter>;

/** Alle Begriffe aus den Definitionsblöcken – Grundlage für die Karteikarten. */
export const glossary: (Def & { ch: ChapterId; section: string })[] = chapters.flatMap((c) =>
  c.sections.flatMap((s) =>
    s.blocks.flatMap((b) => (b.t === 'defs' ? b.items.map((d) => ({ ...d, ch: c.id, section: s.id })) : [])),
  ),
);

export const EXAM_INFO = {
  course: 'Grundlagen Methoden 1 (F2-1)',
  module: 'ZHAW Angewandte Psychologie · Gesamtfoliensatz (278 Folien)',
  period: 'Hypothesen · Variablen & Messen · Untersuchungsarten & Validität · Design · Stichproben · Faktorielle/Within-Designs · Störvariablen · Ethik',
  format: 'Multiple Choice (A-Typ und Kprim)',
  relevant:
    'Grundlage: Folien + Lehrbuch Huber, O. (2019). Das psychologische Experiment (7. Aufl.). Bei Abweichungen Folie ↔ Lehrbuch gelten die Folien. Dauer und Anzahl Fragen stehen nicht in der Zusammenfassung – die Simulation verwendet eine Schätzung. Die meisten Fragen sind Fallaufgaben: Du bekommst eine Studienbeschreibung und wendest das Gelernte an.',
  sources: '(F. x) = Folie x im Gesamtfoliensatz · (LB S. x) = Seite im Lehrbuch Huber (2019) · «Ergänzung» = nur zum Verständnis, nicht aus den Unterlagen.',
};
