import { chapterEffort } from '../../learn/effort';
import { withOptionWhy, type Deck } from '../../learn/types';
import { optionWhy } from './content/erklaerungen';
import { explain } from './content/erklaeren';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { Rich, plain } from './components/Rich';
import { Formelsammlung } from './components/Formelsammlung';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'qm',
  title: 'Quantitative Methoden',
  path: '/semester-1/quantitative-methoden',
  accent: '#ef4444',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  effort: chapterEffort(chapters),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz: withOptionWhy(quiz, optionWhy),
  Rich,
  plain,
  explain,
  // Dauer und Umfang der echten Prüfung sind in den Unterlagen nicht angegeben → Schätzung
  exam: { minutes: 90, questions: 20, info: EXAM_INFO.examSim, estimated: true, numShare: 0.6 },
  examAid: { label: '📖 Formelsammlung (open book – erlaubt)', Content: Formelsammlung },
};

export const qFlag = (id: string) => `qm:q:${id}`;
export const fcFlag = (term: string) => `qm:fc:${term}`;
