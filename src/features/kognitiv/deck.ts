import { chapterEffort } from '../../learn/effort';
import { withOptionWhy, type Deck } from '../../learn/types';
import { optionWhy } from './content/erklaerungen';
import { explain } from './content/erklaeren';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { Rich, plain } from './components/Rich';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'kog',
  title: 'Kognitive Psychologie',
  path: '/semester-1/kognitive-psychologie',
  accent: '#a855f7',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  effort: chapterEffort(chapters),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz: withOptionWhy(quiz, optionWhy),
  Rich,
  plain,
  explain,
  exam: { minutes: 120, questions: 40, info: EXAM_INFO.format, estimated: true },
  examPresets: [
    {
      id: 'probe-2023',
      label: 'Wie die Probeklausur (Dez. 2023)',
      info: 'Probeklausur aus Levins Unterlagen: 14 Fragen, alle Typ A mit fünf Optionen (meist E = «Keine der Antworten ist richtig»), über alle Kapitel. Fragen im Stil der Probeklausur werden bevorzugt. Dauer stand nicht auf dem Bogen – 30 Minuten geschätzt.',
      minutes: 30,
      a: 14,
      kprim: 0,
      estimated: true,
    },
    {
      id: 'gesamt',
      label: 'Ganze Prüfung im Probeklausur-Stil',
      info: '2 Stunden, 40 Fragen: 32 Typ A (bevorzugt im Stil der Probeklausur) und 8 Kprim (4/4 richtig = 1 Punkt, 3/4 = ½). Anzahl Fragen und Verhältnis A zu Kprim sind geschätzt.',
      minutes: 120,
      a: 32,
      kprim: 8,
      estimated: true,
    },
  ],
};

/** Fortschrittsschlüssel (kompatibel mit den bisherigen Markierungen) */
export const fcFlag = (term: string) => `kog:fc:${term}`;
export const qFlag = (id: string) => `kog:q:${id}`;
