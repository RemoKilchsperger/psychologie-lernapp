import type { Subject } from '../../types';
import { chapters } from '../../features/methoden/content';
import { quiz } from '../../features/methoden/content/quiz';

/**
 * Grundlagen Methoden 1 (F2-1): Hypothesen, Variablen & Messen, Untersuchungsarten & Validität, Design,
 * Stichproben, faktorielle/Within-Designs, Störvariablen, Ethik.
 * Die Inhalte und die Darstellung liegen in src/features/methoden/ (eigene Lernumgebung mit Anwendungsübungen).
 * Quelle: Grundlagen-Methoden-1_Gesamtfoliensatz-F2-1_Zusammenfassung.pdf
 *
 * `sections` dient hier nur der Fortschrittsanzeige auf der Startseite (ein Eintrag pro Kapitel).
 * `quiz` enthält nur die A-Typ-Fragen (die Standardansicht kennt kein Kprim); die eigene Lernumgebung nutzt alle.
 */
const subject: Subject = {
  slug: 'grundlagen-methoden',
  title: 'Grundlagen Methoden',
  description:
    'Hypothesen und H0/H1, Variablen, Operationalisieren und Skalenniveaus, Experiment vs. Quasi-Experiment, interne/externe Validität, Stichprobenverfahren, faktorielle und Within-Designs, Störvariablen, Forschungsethik – mit Fallübungen zum Anwenden.',
  accent: '#10b981',
  custom: 'methoden',
  sections: chapters.map((c) => ({ id: c.id, title: `${c.nr} · ${c.short}` })),
  quiz: quiz.flatMap((q) => (q.kind === 'kprim' ? [] : [{ id: q.id, question: q.q, options: q.options, correct: q.correct, explanation: q.why }])),
};

export default subject;
