import { chapterEffort } from '../../learn/effort';
import { withOptionWhy, type Deck } from '../../learn/types';
import { optionWhy } from './content/erklaerungen';
import { explain } from './content/erklaeren';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { stilQuiz } from './content/quiz-stil';
import { Rich, plain } from './components/Rich';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'entw',
  title: 'Entwicklungspsychologie',
  path: '/semester-1/entwicklungspsychologie',
  accent: '#f59e0b',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  effort: chapterEffort(chapters),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz: withOptionWhy([...quiz, ...stilQuiz], optionWhy),
  Rich,
  plain,
  explain,
  exam: { minutes: 120, questions: 60, info: EXAM_INFO.format },
  examPresets: [
    {
      id: 'g4-1',
      label: 'Wie die Prüfung G4-1 (HS26)',
      info: 'E-Exam: ca. 60 MC-Fragen in 120 Minuten, closed book (Hinweise zur Prüfung G4_HS26, laut Zusammenfassung Levin). Zuerst A-Typ, dann Kprim (4/4 richtig = 1 Punkt, 3/4 = ½ Punkt). Das Verhältnis A-Typ zu Kprim ist geschätzt.',
      minutes: 120,
      a: 48,
      kprim: 12,
      estimated: true,
    },
  ],
};

/** Fortschrittsschlüssel (kompatibel mit den bisherigen Markierungen) */
export const fcFlag = (term: string) => `entw:fc:${term}`;
export const qFlag = (id: string) => `entw:q:${id}`;
