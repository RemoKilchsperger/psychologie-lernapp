/**
 * Geschätzter Lernaufwand pro Kapitel und Abschnitt, aus dem Stoff selbst berechnet.
 *
 * Lesen & Verstehen: Wörter / 60 pro Minute (dichter Fachtext mit Notizen, ca. 3–4× langsamer als normales Lesen)
 * plus Zuschläge für Elemente, die Zeit brauchen: interaktive Grafik 4 min, Abbildung 1.5 min, Formel 3 min,
 * Rechenbeispiel 4 min, Fallübung 6 min, Studie 2 min.
 * Üben: Karteikarte 0.5 min, Quizfrage 0.75 min (erster Durchgang).
 */

export const STUDY_WPM = 60;
const EXTRA: Record<string, number> = { widget: 4, figure: 1.5, formula: 3, example: 4, uebung: 6, study: 2 };
const SKIP_KEYS = new Set(['id', 't', 'color', 'src', 'img', 'fig', 'widget', 'key', 'ch']);
export const CARD_MIN = 0.5;
export const QUESTION_MIN = 0.75;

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
