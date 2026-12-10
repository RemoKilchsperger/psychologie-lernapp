import type { Subject } from '../../types';
import { chapters } from '../../features/entwicklung/content';
import { quiz } from '../../features/entwicklung/content/quiz';

/**
 * Entwicklungspsychologie des Kindes- und Jugendalters (VL G4-1, Prof. Dr. B. Schwarz, ZHAW).
 * Die Inhalte und die Darstellung liegen in src/features/entwicklung/ (eigene Lernumgebung).
 * Quellen: Entwicklungspsychologie_Kindes-und-Jugendalter_Zusammenfassung.pdf,
 *          Entwicklungspsychologie_Bindung_Zusammenfassung.pdf (Kapitel 7),
 *          Zusammenfassungen Emotionen, Sprache, Selbstkonzept, Soziale Beziehungen, Jugendalter,
 *          Entwicklungsabweichungen (Kapitel 8–13), Glossar-Ordner, Lohaus (2024, 5. Aufl.)
 *
 * `sections` dient hier nur der Fortschrittsanzeige auf der Startseite (ein Eintrag pro Kapitel).
 */
const subject: Subject = {
  slug: 'entwicklungspsychologie',
  title: 'Entwicklungspsychologie',
  description:
    'Kindes- und Jugendalter – Grundbegriffe & Methoden, physische Entwicklung, Lernen, Motorik & Sensorik, Piaget, Kognition & Intelligenz, Bindung, Emotionen, Sprache, Selbstkonzept, soziale Beziehungen, Jugendalter, Entwicklungsabweichungen.',
  accent: '#f59e0b',
  custom: 'entwicklung',
  sections: chapters.map((c) => ({ id: c.id, title: `${c.nr} · ${c.short}` })),
  // nur A-Typ-Fragen (die Standardansicht kennt kein Kprim); die eigene Lernumgebung nutzt alle
  quiz: quiz.flatMap((q) => (q.kind === 'kprim' ? [] : [{ id: q.id, question: q.q, options: q.options, correct: q.correct, explanation: q.why }])),
};

export default subject;
