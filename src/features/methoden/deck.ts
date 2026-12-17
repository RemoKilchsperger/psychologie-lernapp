import { chapterEffort } from '../../learn/effort';
import { withOptionWhy, type Deck } from '../../learn/types';
import { optionWhy } from './content/erklaerungen';
import { explain } from './content/erklaeren';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { Rich, plain } from './components/Rich';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'gm',
  title: 'Grundlagen Methoden',
  path: '/semester-1/grundlagen-methoden',
  accent: '#10b981',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  effort: chapterEffort(chapters),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz: withOptionWhy(quiz, optionWhy),
  Rich,
  plain,
  explain,
  // Format nicht in den Unterlagen → geschätzt
  exam: { minutes: 60, questions: 30, info: EXAM_INFO.format, estimated: true },
};

export const qFlag = (id: string) => `gm:q:${id}`;
