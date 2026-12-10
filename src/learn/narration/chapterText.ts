import { speakable } from '../../components/theory/narration';
import type { Segment } from '../../lib/useNarrator';

/**
 * Macht aus einem Kapitel der Lernumgebungen (Geschichte, Entwicklung, Kognitiv, Persönlichkeit)
 * eine Folge von Vorlese-Segmenten. Die Kapitel der vier Fächer haben fast dasselbe Modell
 * (Abschnitte aus Blöcken mit `t`), deshalb wird hier nur strukturell darauf zugegriffen.
 */

export interface NarrBlock {
  t: string;
}

export interface NarrChapter {
  id: string;
  nr: number;
  title: string;
  kern: string[];
  sections: { id: string; title: string; blocks: readonly NarrBlock[] }[];
}

/** Zusätzliche Fragen (z. B. Leitfragen), die mit Denkpause vorgelesen werden */
export interface NarrQuestions {
  sectionId: string;
  label: string;
  items: { q: string; a: string[] }[];
}

const TONE_LABEL: Record<string, string> = {
  merke: 'Merke',
  ergaenzung: 'Ergänzung',
  notiz: 'Notiz aus der Vorlesung',
  achtung: 'Achtung, Verwechslungsgefahr',
  beispiel: 'Beispiel',
  pruefung: 'Prüfungshinweis',
  zitat: 'Zitat',
  web: 'Ergänzung',
};

/** Markup der Rich-Komponenten entfernen: **fett**, *kursiv*, Quellenmarken, [Web], [Ergänzung], Indizes */
export function stripMarkup(s: string) {
  return s
    .replace(/\((?:[A-ZÄÖÜ][a-zäöü]+\.\s)?(?:F\.\s?\d|Fol\.|LB\s?S\.|LB\sKap\.|Notiz|VL(?=[);])|B\d|Leitfrage|Zus\.|S\.\s?\d)[^)]*\)/g, '')
    .replace(/\[(?:Web|Ergänzung)\]/g, '')
    .replace(/\*\*/g, '')
    .replace(/(^|[^\p{L}])\*([^*\s][^*]*?)\*(?!\p{L})/gu, '$1$2')
    .replace(/_\{([^}]*)\}/g, ' $1')
    .replace(/\b([A-Za-z]{1,3})_([A-Za-zäöü]{1,14})\b/g, '$1 $2')
    .replace(/\p{Extended_Pictographic}️?/gu, '')
    // Altersangaben wie 0;6 oder 2;3 (Jahre;Monate)
    .replace(/\b(\d{1,2});(\d{1,2})\b/g, (_, y: string, m: string) =>
      y === '0' ? `${m} Monate` : m === '0' ? `${y} Jahre` : `${y} Jahre ${m} Monate`,
    )
    .replace(/-\/(?=\p{L})/gu, '- oder ')
    .replace(/(\d)\s?\/\s?1000\b/g, '$1 pro 1000')
    .replace(/(^|\s|\()<\s?(?=\d)/g, '$1unter ')
    .replace(/(^|\s|\()>\s?(?=\d)/g, '$1über ')
    .replace(/\s>\s/g, ' grösser als ')
    .replace(/\s<\s/g, ' kleiner als ')
    .replace(/~\s?/g, 'ungefähr ')
    .replace(/\s?≠\s?/g, ' ungleich ')
    .replace(/^\s*(?:→|⇒|->)\s*/, 'Also: ')
    .replace(/([.!?])[«»"“”]?\s*(?:→|⇒)\s*/g, '$1 Also: ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([.!?:])[.;,]+/g, '$1')
    .replace(/[;,]+$/, '')
    .trim();
}

const end = (s: string) => (/[.!?:]$/.test(s) ? s : `${s}.`);

/** Textteile zu einem gut vorlesbaren Text zusammenfügen (jeder Teil endet mit einer Satzpause) */
export function say(...parts: (string | undefined | null | false)[]) {
  return parts
    .filter((p): p is string => !!p && !!p.trim())
    .map((p) => speakable(stripMarkup(p)))
    .filter(Boolean)
    .map(end)
    .join(' ');
}

type Loose = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Vorlesetext eines Blocks; null = nichts vorzulesen (Abbildung, interaktive Übung) */
export function blockText(block: NarrBlock): string | null {
  const b = block as Loose;
  switch (b.t) {
    case 'p':
      return say(b.text);
    case 'list':
      return say(b.title, ...(b.items ?? []));
    case 'defs':
      return say(...(b.items ?? []).map((d: Loose) => `${d.term}: ${d.text}`));
    case 'table': {
      const head: string[] = b.head ?? [];
      const rows: string[][] = b.rows ?? [];
      return say(
        b.caption ? `Tabelle: ${b.caption}` : 'Tabelle',
        ...rows.map((r) => r.map((c, j) => (j === 0 || !head[j] ? c : `${head[j]}: ${c}`)).map((c) => end(stripMarkup(c).trim())).join(' ')),
      );
    }
    case 'callout':
      return say(b.title ? `${TONE_LABEL[b.tone] ?? ''}${TONE_LABEL[b.tone] ? ', ' : ''}${b.title}` : TONE_LABEL[b.tone], ...[b.text].flat());
    case 'compare':
      return say(...(b.items ?? []).flatMap((it: Loose) => [it.title, it.sub, it.text, ...(it.bullets ?? [])]));
    case 'steps':
      return say(...(b.items ?? []).flatMap((it: Loose, i: number) => [`Schritt ${i + 1}: ${it.title}`, it.text]));
    case 'formula':
      return say(`Formel: ${b.name}`, ...(b.legend ?? []));
    case 'study':
      return say(
        `Studie: ${b.title}`,
        b.age && `Alter: ${b.age}`,
        `Vorgehen: ${b.method}`,
        `Ergebnis: ${b.result}`,
        `Kernaussage: ${b.takeaway}`,
      );
    case 'person':
      return say(`${b.name}, ${b.dates}`, b.tag, ...(b.items ?? []));
    default:
      return null; // figure, widget
  }
}

export function chapterSegments(ch: NarrChapter, questions?: NarrQuestions, withQuestions = true): Segment[] {
  const segs: Segment[] = [
    {
      key: 'kern',
      label: 'Auf einen Blick',
      text: say(`Kapitel ${ch.nr}: ${ch.title}`, 'Auf einen Blick', ...ch.kern),
      target: { el: 'sec-kern' },
      pauseAfter: 900,
    },
  ];
  ch.sections.forEach((s, si) => {
    let first = true;
    s.blocks.forEach((b, bi) => {
      const text = blockText(b);
      if (!text) return;
      segs.push({
        key: `${s.id}/${bi}`,
        label: `${ch.nr}.${si + 1} ${stripMarkup(s.title)}`,
        text: first ? `${say(`${ch.nr}.${si + 1}: ${s.title}`)} ${text}` : text,
        target: { el: `sec-${s.id}`, sel: `:scope > :nth-child(${bi + 2})` },
        pauseAfter: 500,
      });
      first = false;
    });
    if (segs.length && segs[segs.length - 1].key.startsWith(`${s.id}/`)) segs[segs.length - 1].pauseAfter = 900;
  });
  if (questions && withQuestions && questions.items.length) {
    questions.items.forEach((it, i) => {
      const target = { el: `sec-${questions.sectionId}`, sel: `.ew-cq-item:nth-child(${i + 1})` };
      segs.push({
        key: `${questions.sectionId}/${i}-q`,
        label: `${questions.label} ${i + 1}`,
        text: say(i === 0 && questions.label, `Frage ${i + 1}`, it.q),
        target,
        think: true,
      });
      segs.push({
        key: `${questions.sectionId}/${i}-a`,
        label: `${questions.label} ${i + 1}: Antwort`,
        text: say('Antwort', ...it.a),
        target,
        pauseAfter: 1000,
      });
    });
  }
  return segs;
}
