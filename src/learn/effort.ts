/**
 * Geschätzter Lernaufwand pro Kapitel und Abschnitt, aus dem Stoff selbst berechnet.
 *
 * Lesen & Verstehen: Wörter / 45 pro Minute (dichter Fachtext mit Notizen und Mitdenken, ca. 4–5× langsamer als normales Lesen)
 * plus Zuschläge für Elemente, die Zeit brauchen: interaktive Grafik 5 min, Abbildung 2 min, Formel 4 min,
 * Rechenbeispiel 5 min, Fallübung 8 min, Studie 3 min.
 * Üben: Karteikarte 0.6 min, Quizfrage 1 min (erster Durchgang inkl. Erklärung lesen).
 */

export const STUDY_WPM = 45;
const EXTRA: Record<string, number> = { widget: 5, figure: 2, formula: 4, example: 5, uebung: 8, study: 3 };
const SKIP_KEYS = new Set(['id', 't', 'color', 'src', 'img', 'fig', 'widget', 'key', 'ch']);
export const CARD_MIN = 0.6;
export const QUESTION_MIN = 1;

export interface UnitEffort {
  /** Abschnitts-ID */
  id: string;
  title: string;
  /** Minuten Lesen & Verstehen */
  min: number;
}

interface AnyChapter {
  id: string;
  kern?: readonly string[];
  sections: readonly { id: string; title: string; blocks: readonly unknown[] }[];
}

function walk(v: unknown, acc: { words: number; extra: number }, key = '') {
  if (typeof v === 'string') {
    if (!SKIP_KEYS.has(key)) acc.words += (v.match(/[\p{L}\d]+/gu) ?? []).length;
  } else if (Array.isArray(v)) {
    v.forEach((x) => walk(x, acc, key));
  } else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (typeof o.t === 'string' && EXTRA[o.t]) acc.extra += EXTRA[o.t];
    for (const [k, x] of Object.entries(o)) walk(x, acc, k);
  }
}

/** Aufwand pro Abschnitt für alle Kapitel eines Moduls */
export function chapterEffort(chapters: readonly AnyChapter[]): Record<string, UnitEffort[]> {
  return Object.fromEntries(
    chapters.map((c) => {
      const units = c.sections.map((s, i) => {
        const acc = { words: 0, extra: 0 };
        walk(s.blocks, acc);
        if (i === 0 && c.kern) walk(c.kern, acc);
        return { id: s.id, title: s.title, min: acc.words / STUDY_WPM + acc.extra };
      });
      return [c.id, units];
    }),
  );
}

/** «1 h 20» bzw. «45 min» */
export function fmtMin(min: number) {
  const m = Math.round(min / 5) * 5;
  if (m < 60) return `${Math.max(5, m)} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r}` : `${h} h`;
}
