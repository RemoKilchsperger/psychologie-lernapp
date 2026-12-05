import type { Chapter, ChapterId, Def } from '../model';
import { kap1 } from './kap1-einfuehrung';
import { kap2 } from './kap2-intelligenz';
import { kap3 } from './kap3-eigenschaften';
import { kap4 } from './kap4-anlage';
import { kap5 } from './kap5-stabilitaet';
import { kap6 } from './kap6-lerntheorie';
import { kap7 } from './kap7-ei';
import { kap8 } from './kap8-wohlbefinden';
import { kapPsychoanalyse } from './kap6-psychoanalyse';
import { kapBehaviorismus } from './kap7-behaviorismus';
import { kapMethoden } from './kap9-methoden';
import { kapHumor } from './kap12-humor';
import { kapPsychopathie } from './kap13-psychopathie';

/**
 * Reihenfolge wie in der Gesamtzusammenfassung HS26: Die Transferaufgaben Psychoanalyse und Behaviorismus
 * stehen vor der sozialen Lerntheorie, weil diese auf ihnen aufbaut. (Die Dateinamen kap6–kap8 stammen
 * aus der ersten Fassung mit acht Kapiteln; massgeblich ist `nr` im Kapitel.)
 */
export const chapters: Chapter[] = [
  kap1,
  kap2,
  kap3,
  kap4,
  kap5,
  kapPsychoanalyse,
  kapBehaviorismus,
  kap6,
  kapMethoden,
  kap7,
  kap8,
  kapHumor,
  kapPsychopathie,
];

export const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c])) as Record<ChapterId, Chapter>;

/** Alle Begriffe aus den Definitionsblöcken – Grundlage für Karteikarten und Glossar. */
export const glossary: (Def & { ch: ChapterId; section: string })[] = chapters.flatMap((c) =>
  c.sections.flatMap((s) =>
    s.blocks.flatMap((b) => (b.t === 'defs' ? b.items.map((d) => ({ ...d, ch: c.id, section: s.id })) : [])),
  ),
);

export const EXAM_INFO = {
  course: 'Persönlichkeitspsychologie und Differentielle Psychologie',
  module: 'Semesterstoff HS26',
  period: 'Dozentin: Dr. Jennifer Hofmann · 14 Foliensätze (00–13) + NZZ-Artikel zum Flynn-Effekt',
  format: '90 min, schriftlich, closed book, Multiple Choice (A-Typ und Kprim)',
  relevant:
    'Grundlage ist die Gesamtzusammenfassung aller Vorlesungen, Transferaufgaben und des NZZ-Artikels (HS26), ergänzt um den früheren OneNote-Export (Folien + eigene Notizen). Die Folien verweisen auf Rammsayer & Weber (2016) bzw. Asendorpf (2024). Prüfungsdatum laut Folie «19.01.26» – bei HS26 vermutlich 19.01.2027, 09:00–10:30; auf Moodle prüfen. Personen müssen bei den historischen Wegbereitern zugeordnet werden können; als «nicht prüfungsrelevant» markierte Inhalte sind in den Kapiteln gekennzeichnet.',
  sources:
    '(F. n) = Folie im Foliensatz des jeweiligen Kapitels (Gesamtzusammenfassung) · (S. n) = Seite im OneNote-Export · (Notiz) = eigene Mitschrift · «Ergänzung» = steht nicht auf den Folien, nur zum Verständnis.',
};
