import type { Subject } from '../../types';
import { chapters } from '../../features/quant/content';
import { quiz } from '../../features/quant/content/quiz';

/**
 * Quantitative Methoden I (HS 2026: Lagemasse bis Regression, Folien 12–178).
 * Die Inhalte und die Darstellung liegen in src/features/quant/ (eigene Lernumgebung mit Rechnern und Übungsgenerator).
 * Quelle: Quantitative_Methoden_I_Lagemasse_bis_Regression_Zusammenfassung.pdf
 *
 * `sections` dient hier nur der Fortschrittsanzeige auf der Startseite (ein Eintrag pro Kapitel).
 * `quiz` enthält nur die A-Typ-Fragen (die Standardansicht kennt weder Kprim noch Rechenaufgaben); die eigene Lernumgebung nutzt alle.
 */
const subject: Subject = {
  slug: 'quantitative-methoden',
  title: 'Quantitative Methoden',
  description:
    'Skalenniveaus, Lagemasse (Modus, Median, Mittelwerte), Streuung (Varianz, SD, Quartile, Normalverteilung, Schiefe), Korrelation und Partialkorrelation, einfache und multiple Regression – mit Rechnern, Übungsgenerator und anwendungsorientierter Prüfungssimulation.',
  accent: '#ef4444',
  custom: 'quant',
  sections: chapters.map((c) => ({ id: c.id, title: `${c.nr} · ${c.short}` })),
  quiz: quiz.flatMap((q) => (q.kind === 'kprim' || q.kind === 'num' ? [] : [{ id: q.id, question: q.q, options: q.options, correct: q.correct, explanation: q.why }])),
};

export default subject;
