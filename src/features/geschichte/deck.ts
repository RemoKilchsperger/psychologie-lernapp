import { chapterEffort } from '../../learn/effort';
import { withOptionWhy, type Deck } from '../../learn/types';
import { optionWhy } from './content/erklaerungen';
import { explain } from './content/erklaeren';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { probeQuiz } from './content/quiz-probe';
import { Rich, plain } from './components/Rich';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'gesch',
  title: 'Einführung & Geschichte',
  path: '/semester-1/einfuehrung',
  accent: '#e8590c',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  effort: chapterEffort(chapters),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz: withOptionWhy([...quiz, ...probeQuiz], optionWhy),
  Rich,
  plain,
  explain,
  exam: { minutes: 60, questions: 28, info: EXAM_INFO.format },
  examPresets: [
    {
      id: 'probe',
      label: 'Wie die Probeprüfung',
      info: 'Ausschnitt wie auf den Fotos der Probeprüfung: 9 Fragen, 7 A-Typ (fünf Optionen, oft Lückentext, Zitat oder Abbildung, E = «Keine der Antworten …») und 2 Kprim. Fragen im Probeprüfungs-Stil werden bevorzugt. Dauer geschätzt (≈ 2 Min. pro Frage).',
      minutes: 20,
      a: 7,
      kprim: 2,
      estimated: true,
    },
    {
      id: 'gesamt',
      label: 'Ganze Prüfung im Probeprüfungs-Stil',
      info: '60 Minuten, 28 Fragen über alle Blöcke: 22 A-Typ und 6 Kprim (4/4 richtig = 1 Punkt, 3/4 = ½). Anzahl und Dauer laut Kursinfo; das Verhältnis A zu Kprim ist aus der Probeprüfung geschätzt.',
      minutes: 60,
      a: 22,
      kprim: 6,
      estimated: true,
    },
  ],
};

/** Fortschrittsschlüssel (kompatibel mit den bisherigen Markierungen) */
export const fcFlag = (term: string) => `gesch:fc:${term}`;
export const qFlag = (id: string) => `gesch:q:${id}`;
