import type { Progress } from '../lib/progress';
import { srsEntry } from '../lib/progress';
import { cardKey, questionKey, type Deck, type DeckChapter } from '../learn/types';
import { dayString } from '../learn/srs';

/**
 * Lernplan: verteilt die noch nicht abgehakten Kapitel aller gewählten Module auf die Lerntage
 * bis zur jeweiligen Prüfung. Abgehakt wird mit demselben Schlüssel wie im Modul («Als gelernt
 * markieren»), darum ist der Plan immer mit dem Stand der Module synchron – in beide Richtungen.
 */

export interface PlanModule {
  /** Deck-ID, z. B. 'kog' */
  deck: string;
  /** Prüfungsdatum YYYY-MM-DD */
  exam: string;
}

export type PlanItem =
  /** Kapitel lernen und abhaken */
  | { kind: 'chapter'; date: string; deck: string; ch: string }
  /** Wiederholung vor der Prüfung (von Hand abhaken) */
  | { kind: 'review'; date: string; deck: string; id: string }
  /** Prüfungssimulation (hakt sich selbst ab, sobald eine gemacht wurde) */
  | { kind: 'exam'; date: string; deck: string; n: number };

export interface StudyPlan {
  /** ISO-Zeitpunkt der Erstellung */
  created: string;
  start: string;
  /** Wochentage, an denen gelernt wird (0 = So … 6 = Sa) */
  weekdays: number[];
  modules: PlanModule[];
  items: PlanItem[];
  /** von Hand abgehakte Wiederholungen: id → true */
  done: Record<string, boolean>;
}

/** Bekannte Prüfungsdaten aus den Unterlagen (Deck-ID → Datum, Hinweis) */
export const KNOWN_EXAMS: Record<string, { date: string; note: string }> = {
  qm: { date: '2027-01-11', note: 'laut Kursunterlagen' },
  pers: { date: '2027-01-19', note: 'vermutlich, auf Moodle prüfen' },
  gesch: { date: '2027-01-21', note: 'laut Kursunterlagen' },
};

export const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

/** Fortschrittsschlüssel «Kapitel gelernt», wie ihn die Module setzen */
export const chapterReadKey = (deck: Deck, ch: string) => `${deck.path.replace(/^\//, '')}/${ch}`;

/** Link direkt ins Kapitel bzw. in einen Tab des Moduls */
export const chapterLink = (deck: Deck, ch: string) => `${deck.path}?tab=kapitel&k=${encodeURIComponent(ch)}`;
export const tabLink = (deck: Deck, tab: string) => `${deck.path}?tab=${tab}`;

/** Ablage der Prüfungsergebnisse (Quant hat eine eigene Probeprüfung) */
const examKeys = (deck: Deck) => (deck.id === 'qm' ? [deck.id, 'qm-probe'] : [deck.id]);

export function parseDay(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDay(s: string, n: number) {
  const d = parseDay(s);
  d.setDate(d.getDate() + n);
  return dayString(d);
}

export function daysBetween(a: string, b: string) {
  return Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / 86400000);
}

/** Lernaufwand eines Kapitels: Anzahl Karteikarten + Quizfragen (mind. 1) */
export function chapterWeight(deck: Deck, ch: string) {
  return Math.max(1, deck.cards.filter((c) => c.ch === ch).length + deck.quiz.filter((q) => q.ch === ch).length);
}

/** Wie gut ein Kapitel sitzt: Karten und Fragen, die schon mindestens einmal gewusst wurden */
export function chapterMastery(deck: Deck, ch: string, p: Progress) {
  const keys = [
    ...deck.cards.filter((c) => c.ch === ch).map((c) => cardKey(deck, c.term)),
    ...deck.quiz.filter((q) => q.ch === ch).map((q) => questionKey(deck, q.id)),
  ];
  const known = keys.filter((k) => (srsEntry(p, k)?.box ?? 0) >= 2).length;
  return { known, total: keys.length };
}

export interface GenerateInput {
  start: string;
  weekdays: number[];
  modules: PlanModule[];
  decks: Deck[];
  progress: Progress;
  /** Kapitel, die bereits abgehakt sind, trotzdem einplanen */
  includeRead?: boolean;
}

export interface GenerateResult {
  plan: StudyPlan;
  /** Hinweise, z. B. zu wenig Lerntage */
  warnings: string[];
}

/**
 * Erstellt einen Plan.
 * Pro Modul: alle Lerntage von `start` bis zum Tag vor der Prüfung. Die letzten Lerntage sind für
 * Wiederholung und Prüfungssimulation reserviert (bei genug Tagen 2, sonst 1, sonst keiner).
 * Die offenen Kapitel werden in ihrer Reihenfolge nach Aufwand auf die übrigen Tage verteilt.
 * Danach werden Kapitel modulübergreifend von vollen auf leichtere Tage verschoben, solange die
 * Reihenfolge im Modul erhalten bleibt und das Kapitel vor den Wiederholungstagen bleibt.
 */
export function generatePlan(input: GenerateInput): GenerateResult {
  const { start, weekdays, modules, decks, progress } = input;
  const items: PlanItem[] = [];
  const warnings: string[] = [];
  const byId = Object.fromEntries(decks.map((d) => [d.id, d]));

  type Slot = { deck: Deck; ch: DeckChapter; w: number; day: number; days: string[] };
  const slots: Slot[] = [];

  for (const m of modules) {
    const deck = byId[m.deck];
    if (!deck) continue;
    const days: string[] = [];
    for (let d = start; d < m.exam; d = addDay(d, 1)) if (weekdays.includes(parseDay(d).getDay())) days.push(d);
    const open = [...deck.chapters]
      .sort((a, b) => a.nr - b.nr)
      .filter((c) => input.includeRead || !progress.read[chapterReadKey(deck, c.id)]);

    if (!days.length) {
      warnings.push(`${deck.title}: bis zur Prüfung bleibt kein Lerntag.`);
      continue;
    }
    const reserve = days.length >= open.length + 2 ? 2 : days.length >= open.length + 1 ? 1 : 0;
    const learn = days.slice(0, days.length - reserve);
    const tail = days.slice(days.length - reserve);
    if (open.length > learn.length) warnings.push(`${deck.title}: ${open.length} Kapitel auf ${learn.length} Lerntage – an manchen Tagen sind es mehrere Kapitel.`);
    if (reserve < 2 && open.length) warnings.push(`${deck.title}: wenig Zeit, ${reserve === 0 ? 'keine' : 'nur eine'} Wiederholung vor der Prüfung eingeplant.`);

    const weights = open.map((c) => chapterWeight(deck, c.id));
    const total = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    open.forEach((c, i) => {
      const mid = (acc + weights[i] / 2) / total;
      acc += weights[i];
      slots.push({ deck, ch: c, w: weights[i], day: Math.min(learn.length - 1, Math.floor(mid * learn.length)), days: learn });
    });

    if (reserve === 2) {
      items.push({ kind: 'review', date: tail[0], deck: deck.id, id: `${deck.id}:wdh:${tail[0]}` });
      items.push({ kind: 'exam', date: tail[1], deck: deck.id, n: 1 });
    } else if (reserve === 1) {
      items.push({ kind: 'exam', date: tail[0], deck: deck.id, n: 1 });
    }
  }

  // Ausgleich zwischen Modulen: Kapitel von schweren auf leichtere Tage schieben
  const load = new Map<string, number>();
  const date = (s: Slot) => s.days[s.day];
  const addLoad = (d: string, w: number) => load.set(d, (load.get(d) ?? 0) + w);
  slots.forEach((s) => addLoad(date(s), s.w));
  for (let round = 0; round < 4; round++) {
    let moved = false;
    for (const s of slots) {
      const same = slots.filter((o) => o.deck === s.deck);
      const i = same.indexOf(s);
      const lo = i > 0 ? same[i - 1].day : 0;
      const hi = i < same.length - 1 ? same[i + 1].day : s.days.length - 1;
      // nur verschieben, wenn der Zieltag danach leichter ist als der jetzige Tag vorher
      let best = s.day;
      let bestLoad = (load.get(date(s)) ?? 0) - s.w;
      for (let d = lo; d <= hi; d++) {
        const l = load.get(s.days[d]) ?? 0;
        if (d !== s.day && l < bestLoad) {
          best = d;
          bestLoad = l;
        }
      }
      if (best !== s.day) {
        addLoad(date(s), -s.w);
        s.day = best;
        addLoad(date(s), s.w);
        moved = true;
      }
    }
    if (!moved) break;
  }
  for (const s of slots) items.push({ kind: 'chapter', date: date(s), deck: s.deck.id, ch: s.ch.id });

  const order = { chapter: 0, review: 1, exam: 2 };
  items.sort((a, b) => a.date.localeCompare(b.date) || order[a.kind] - order[b.kind] || a.deck.localeCompare(b.deck));
  return { plan: { created: new Date().toISOString(), start, weekdays, modules, items, done: {} }, warnings };
}

/** Ist ein Eintrag erledigt? Kapitel: im Modul abgehakt. Prüfung: Simulation seit Planbeginn gemacht. */
export function itemDone(item: PlanItem, plan: StudyPlan, deck: Deck, p: Progress) {
  if (item.kind === 'chapter') return !!p.read[chapterReadKey(deck, item.ch)];
  if (item.kind === 'review') return !!plan.done[item.id];
  const since = plan.created;
  const count = examKeys(deck).reduce((n, k) => n + (p.exams[k] ?? []).filter((r) => r.at >= since).length, 0);
  return count >= item.n;
}

export function itemKey(item: PlanItem) {
  return item.kind === 'chapter' ? `${item.deck}:${item.ch}` : item.kind === 'review' ? item.id : `${item.deck}:exam:${item.n}`;
}
