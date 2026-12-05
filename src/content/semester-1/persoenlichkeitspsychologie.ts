import type { Subject } from '../../types';
import { chapters } from '../../features/persoenlichkeit/content';
import { quiz } from '../../features/persoenlichkeit/content/quiz';

/**
 * Persönlichkeitspsychologie und Differentielle Psychologie (Semesterstoff HS26).
 * Die Inhalte und die Darstellung liegen in src/features/persoenlichkeit/ (eigene Lernumgebung).
 * Quellen: Persönlichkeitspsychologie_Alle_Themen_Zusammenfassung.pdf (13 Kapitel) und der frühere OneNote-Export.
 *
 * `sections` dient hier nur der Fortschrittsanzeige auf der Startseite (ein Eintrag pro Kapitel).
 * `quiz` enthält nur die A-Typ-Fragen (die Standardansicht kennt kein Kprim); die eigene Lernumgebung nutzt alle.
 */
const subject: Subject = {
  slug: 'persoenlichkeitspsychologie',
  title: 'Persönlichkeitspsychologie',
  description:
    'Einführung & Temperamente, Intelligenz, Eigenschaftstheorien (Big Five, PEN), Anlage & Umwelt, Stabilität, Psychoanalyse, Behaviorismus, soziale Lerntheorie, Methoden, emotionale Intelligenz, Wohlbefinden, Humor, Psychopathie.',
  accent: '#ec4899',
  custom: 'persoenlichkeit',
  sections: chapters.map((c) => ({ id: c.id, title: `${c.nr} · ${c.short}` })),
  quiz: quiz.flatMap((q) => (q.kind === 'kprim' ? [] : [{ id: q.id, question: q.q, options: q.options, correct: q.correct, explanation: q.why }])),
};

export default subject;
