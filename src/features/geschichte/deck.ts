import type { Deck } from '../../learn/types';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { Rich, plain } from './components/Rich';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'gesch',
  title: 'Einführung & Geschichte',
  path: '/semester-1/einfuehrung',
  accent: '#e8590c',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz,
  Rich,
  plain,
  exam: { minutes: 60, questions: 28, info: EXAM_INFO.format },
};

/** Fortschrittsschlüssel (kompatibel mit den bisherigen Markierungen) */
export const fcFlag = (term: string) => `gesch:fc:${term}`;
export const qFlag = (id: string) => `gesch:q:${id}`;
