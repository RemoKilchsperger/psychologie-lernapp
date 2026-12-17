import { chapterEffort } from '../../learn/effort';
import { withOptionWhy, type Deck } from '../../learn/types';
import { optionWhy } from './content/erklaerungen';
import { explain } from './content/erklaeren';
import { chapters, EXAM_INFO, glossary } from './content';
import { quiz } from './content/quiz';
import { Rich, plain } from './components/Rich';

/** Karteikarten, Quiz und Prüfungssimulation dieses Moduls für die gemeinsamen Lernbausteine (src/learn). */
export const deck: Deck = {
  id: 'pers',
  title: 'Persönlichkeitspsychologie',
  path: '/semester-1/persoenlichkeitspsychologie',
  accent: '#ec4899',
  chapters: chapters.map((c) => ({ id: c.id, nr: c.nr, short: c.short, color: c.color })),
  effort: chapterEffort(chapters),
  cards: glossary.map((g) => ({ ch: g.ch, term: g.term, text: g.text })),
  quiz: withOptionWhy(quiz, optionWhy),
  Rich,
  plain,
  explain,
  exam: { minutes: 90, questions: 30, info: EXAM_INFO.format, estimated: true },
  examPresets: [
    {
      id: 'g5',
      label: 'Grundlagen-Teil wie G5 (HS18)',
      info: 'Aufbau der Altprüfung G5 HS18: zuerst 18 A-Fragen, dann 10 Kprim-Fragen, 40 Minuten, closed book. Kprim: 4 richtig = 1 Punkt, 3 richtig = ½ Punkt. Themen wie damals: Einführung, Intelligenz, Eigenschaftstheorien, Anlage und Umwelt, Stabilität, Psychoanalyse, Behaviorismus, soziale Lerntheorie.',
      minutes: 40,
      a: 18,
      kprim: 10,
      chapters: ['einfuehrung', 'intelligenz', 'eigenschaften', 'anlage', 'stabilitaet', 'psychoanalyse', 'behaviorismus', 'lerntheorie'],
    },
    {
      id: 'g9',
      label: 'Vertiefungs-Teil wie G9 (FS18/FS19), MC-Teil',
      info: 'G9 FS18/FS19 hatte 13–14 MC-Fragen (7–8 A-Typ, 5–7 Kprim) plus 3 offene Fragen in 60 Minuten. Hier nur der MC-Teil mit 7 A + 7 Kprim. Themen: Methoden, emotionale Intelligenz, Wohlbefinden, Humor, Psychopathie.',
      minutes: 30,
      a: 7,
      kprim: 7,
      chapters: ['methoden', 'ei', 'wohlbefinden', 'humor', 'psychopathie'],
      estimated: true,
    },
    {
      id: 'kurz',
      label: 'Kurzprüfung im Altprüfungs-Stil (alle Themen)',
      info: 'Schnelle Runde über alle 13 Kapitel im Tempo der G5-Prüfung (28 Fragen in 40 Minuten): 13 A-Fragen und 7 Kprim in 30 Minuten, Fragen im Altprüfungs-Stil werden bevorzugt. Studienwerte werden nicht abgefragt, nur Kernaussagen.',
      minutes: 30,
      a: 13,
      kprim: 7,
      estimated: true,
    },
    {
      id: 'hs26',
      label: 'Gesamtprüfung HS26 im Altprüfungs-Format',
      info: 'Alle 13 Kapitel in 90 Minuten (Dauer laut Kursunterlagen). Umfang hochgerechnet aus dem Tempo der G5-Prüfung (28 Fragen in 40 Minuten) und deren Verhältnis A-Typ zu Kprim.',
      minutes: 90,
      a: 40,
      kprim: 23,
      estimated: true,
    },
  ],
};

/** Fortschrittsschlüssel (kompatibel mit den bisherigen Markierungen) */
export const fcFlag = (term: string) => `pers:fc:${term}`;
export const qFlag = (id: string) => `pers:q:${id}`;
