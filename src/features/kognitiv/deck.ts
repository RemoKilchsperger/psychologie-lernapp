import type { Deck } from '../../learn/types';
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
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz,
  Rich,
  plain,
  exam: { minutes: 120, questions: 40, info: EXAM_INFO.format, estimated: true },
};

/** Fortschrittsschlüssel (kompatibel mit den bisherigen Markierungen) */
export const fcFlag = (term: string) => `kog:fc:${term}`;
export const qFlag = (id: string) => `kog:q:${id}`;
