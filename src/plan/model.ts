import type { Progress } from '../lib/progress';
import { srsEntry } from '../lib/progress';
import { cardKey, questionKey, type Deck } from '../learn/types';
import { CARD_MIN, QUESTION_MIN } from '../learn/effort';
import { dayString } from '../learn/srs';

/**
 * Lernplan: verteilt die noch nicht abgehakten Kapitel aller gewählten Module auf die Lerntage
 * im Kalender, nach der Zeit, die an jedem Tag eingetragen ist, und dem geschätzten Aufwand der
 * Kapitel (learn/effort.ts). Abgehakt wird mit demselben Schlüssel wie im Modul («Als gelernt
 * markieren»), darum ist der Plan immer mit dem Stand der Module synchron – in beide Richtungen.
 */

export interface PlanModule {
  /** Deck-ID, z. B. 'kog' */
  deck: string;
  /** Prüfungsdatum YYYY-MM-DD */
  exam: string;
}

interface ItemBase {
  date: string;
  deck: string;
  /** eindeutiger Schlüssel im Plan (auch für «done») */
  key: string;
  /** geschätzte Minuten */
  min: number;
}

export type PlanItem =
  /** Kapitel (oder ein Teil davon) lesen und verstehen */
  | (ItemBase & { kind: 'chapter'; ch: string; part: number; parts: number; label: string })
  /** Karteikarten und Quizfragen eines Kapitels üben */
  | (ItemBase & { kind: 'practice'; ch: string; part: number; parts: number })
  /** Wiederholung vor der Prüfung (von Hand abhaken) */
  | (ItemBase & { kind: 'review' })
  /** Prüfungssimulation (hakt sich selbst ab, sobald eine gemacht wurde) */
  | (ItemBase & { kind: 'exam'; n: number });

export interface StudyPlan {
  /** ISO-Zeitpunkt der Erstellung */
  created: string;
  start: string;
  /** Lernzeit in Minuten pro Tag (YYYY-MM-DD); fehlende Tage = 0 */
  capacity: Record<string, number>;
  /** Wochenvorlage in Minuten (0 = So … 6 = Sa), für «Neuen Plan erstellen» */
  template: number[];
  modules: PlanModule[];
  items: PlanItem[];
  /** von Hand abgehakte Einträge: key → true */
  done: Record<string, boolean>;
  /** was vor der Prüfung keinen Platz mehr fand */
  unplanned?: { deck: string; label: string; min: number }[];
}

/** Bekannte Prüfungsdaten aus den Unterlagen (Deck-ID → Datum, Hinweis) */
export const KNOWN_EXAMS: Record<string, { date: string; note: string }> = {
  qm: { date: '2027-01-11', note: 'laut Kursunterlagen' },
  pers: { date: '2027-01-19', note: 'vermutlich, auf Moodle prüfen' },
  gesch: { date: '2027-01-21', note: 'laut Kursunterlagen' },
};

export const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
/** Standard-Wochenvorlage: Mo–Fr 2 h, Sa 3 h, So frei */
export const DEFAULT_TEMPLATE = [0, 120, 120, 120, 120, 120, 180];
/** Wiederholungsblock vor der Prüfung */
const REVIEW_MIN = 60;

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

/** Geschätzter Aufwand eines Kapitels: Lesen & Verstehen pro Abschnitt und Üben (Karten + Quiz) */
export function chapterEstimate(deck: Deck, ch: string) {
  const units = deck.effort?.[ch] ?? [];
  const read = units.reduce((a, u) => a + u.min, 0);
  const cards = deck.cards.filter((c) => c.ch === ch).length;
  const qs = deck.quiz.filter((q) => q.ch === ch).length;
  const practice = cards * CARD_MIN + qs * QUESTION_MIN;
  return { units, read, practice, cards, qs, total: read + practice };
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

/** Lernzeit eines Tages: eigener Eintrag, sonst Wochenvorlage */
export const dayCapacity = (d: string, cap: Record<string, number>, template: number[]) => cap[d] ?? template[parseDay(d).getDay()];

export interface GenerateInput {
  start: string;
  /** Minuten pro Tag (bereits aufgelöst, inkl. Vorlage) */
  capacity: Record<string, number>;
  template: number[];
  modules: PlanModule[];
  decks: Deck[];
  progress: Progress;
  /** Kapitel, die bereits abgehakt sind, trotzdem einplanen */
  includeRead?: boolean;
}

export interface GenerateResult {
  plan: StudyPlan;
  /** Hinweise, z. B. zu wenig Zeit */
  warnings: string[];
}

type ChapterTask = Omit<Extract<PlanItem, { kind: 'chapter' }>, 'date'> | Omit<Extract<PlanItem, { kind: 'practice' }>, 'date'>;

const r5 = (m: number) => Math.max(5, Math.round(m / 5) * 5);

/** Teilt Minuten in n möglichst gleiche Teile ≤ chunk */
function splitEven(min: number, chunk: number) {
  const n = Math.max(1, Math.ceil(min / chunk - 0.15));
  return Array.from({ length: n }, () => min / n);
}

/** Aufgaben eines Kapitels: Abschnitte zu Blöcken ≤ chunk zusammengefasst, danach Üben */
function chapterTasks(deck: Deck, ch: string, chunk: number): ChapterTask[] {
  const est = chapterEstimate(deck, ch);
  const groups: { titles: string[]; min: number }[] = [];
  for (const u of est.units) {
    const last = groups[groups.length - 1];
    if (last && last.min + u.min <= chunk * 1.1) {
      last.titles.push(u.title);
      last.min += u.min;
    } else if (u.min > chunk * 1.5) {
      // sehr langer Abschnitt: in Teile zerlegen
      splitEven(u.min, chunk).forEach((m, i, all) => groups.push({ titles: [`${u.title} (${i + 1}/${all.length})`], min: m }));
    } else groups.push({ titles: [u.title], min: u.min });
  }
  // kleine Reste an den vorherigen Block hängen
  for (let i = groups.length - 1; i > 0; i--) {
    if (groups[i].min < 15) {
      groups[i - 1].titles.push(...groups[i].titles);
      groups[i - 1].min += groups[i].min;
      groups.splice(i, 1);
    }
  }
  if (!groups.length) groups.push({ titles: [], min: 30 });
  const tasks: ChapterTask[] = groups.map((g, i) => ({
    kind: 'chapter' as const,
    deck: deck.id,
    ch,
    key: `${deck.id}:${ch}:r${i}`,
    min: r5(g.min),
    part: i + 1,
    parts: groups.length,
    label: g.titles.length > 2 ? `${g.titles[0]} … ${g.titles[g.titles.length - 1]}` : g.titles.join(' · '),
  }));
  if (est.practice > 0) {
    const ps = splitEven(est.practice, chunk);
    ps.forEach((m, i) => tasks.push({ kind: 'practice', deck: deck.id, ch, key: `${deck.id}:${ch}:p${i}`, min: r5(m), part: i + 1, parts: ps.length }));
  }
  return tasks;
}

/**
 * Erstellt einen Plan.
 * 1. Pro Modul: der letzte Lerntag vor der Prüfung ist für die Prüfungssimulation reserviert, der davor
 *    für eine Wiederholung (wenn genug Lerntage da sind).
 * 2. Offene Kapitel werden in Aufgaben zerlegt (Abschnitte lesen in Blöcken, dann Karten & Quiz üben).
 *    Blockgrösse richtet sich nach der typischen Lernzeit pro Tag (30–90 min).
 * 3. Tag für Tag wird die eingetragene Zeit gefüllt, zuerst mit dem Modul, das am meisten Stoff pro
 *    verbleibender Lernzeit vor seiner Prüfung hat. Die Reihenfolge innerhalb eines Moduls bleibt.
 * 4. Was keinen Platz findet, wird als «passt nicht mehr» gemeldet.
 */
export function generatePlan(input: GenerateInput): GenerateResult {
  const { start, capacity, modules, decks, progress } = input;
  const items: PlanItem[] = [];
  const warnings: string[] = [];
  const byId = Object.fromEntries(decks.map((d) => [d.id, d]));
  const cap = (d: string) => capacity[d] ?? 0;
  const lastExam = modules.reduce((a, m) => (m.exam > a ? m.exam : a), start);
  const allDays: string[] = [];
  for (let d = start; d < lastExam; d = addDay(d, 1)) if (cap(d) > 0) allDays.push(d);
  const caps = allDays.map(cap).sort((a, b) => a - b);
  const median = caps.length ? caps[Math.floor(caps.length / 2)] : 60;
  const chunk = Math.min(90, Math.max(30, median));

  const used = new Map<string, number>();
  const use = (d: string, m: number) => used.set(d, (used.get(d) ?? 0) + m);

  type Mod = { deck: Deck; exam: string; learnDays: Set<string>; queue: ChapterTask[] };
  const mods: Mod[] = [];
  for (const m of modules) {
    const deck = byId[m.deck];
    if (!deck) continue;
    const days = allDays.filter((d) => d < m.exam);
    if (!days.length) {
      warnings.push(`${deck.title}: vor der Prüfung ist kein Lerntag mit Zeit eingetragen.`);
      continue;
    }
    const open = [...deck.chapters]
      .sort((a, b) => a.nr - b.nr)
      .filter((c) => input.includeRead || !progress.read[chapterReadKey(deck, c.id)]);
    const queue = open.flatMap((c) => chapterTasks(deck, c.id, chunk));
    const reserve = days.length >= 4 ? 2 : days.length >= 2 ? 1 : 0;
    const tail = days.slice(days.length - reserve);
    if (reserve >= 1) {
      const d = tail[tail.length - 1];
      const min = Math.min(150, deck.exam.minutes) + 15;
      items.push({ kind: 'exam', date: d, deck: deck.id, key: `${deck.id}:exam:1`, min, n: 1 });
      use(d, min);
    }
    if (reserve === 2) {
      items.push({ kind: 'review', date: tail[0], deck: deck.id, key: `${deck.id}:wdh:${tail[0]}`, min: REVIEW_MIN });
      use(tail[0], REVIEW_MIN);
    }
    mods.push({ deck, exam: m.exam, learnDays: new Set(days.slice(0, days.length - reserve)), queue });
  }

  // Tag für Tag füllen
  for (let di = 0; di < allDays.length; di++) {
    const d = allDays[di];
    for (;;) {
      const free = cap(d) - (used.get(d) ?? 0);
      if (free < 10) break;
      const tol = Math.max(5, 0.1 * cap(d));
      const today = new Set(items.filter((x) => x.date === d).map((x) => x.deck));
      const rests = new Map(mods.map((m) => [m, m.queue.reduce((a, t) => a + t.min, 0)]));
      const freeUntil = (m: Mod) => {
        let avail = 0;
        for (let j = di; j < allDays.length; j++) if (m.learnDays.has(allDays[j])) avail += cap(allDays[j]) - (used.get(allDays[j]) ?? 0);
        return avail;
      };
      // Druck pro Prüfungstermin: Stoff aller Module mit Prüfung bis dahin / freie Zeit bis dahin.
      // Ein Modul steht unter dem höchsten Druck aller Termine ab seiner eigenen Prüfung.
      const pressure = new Map(
        mods.map((m) => {
          let p = 0;
          for (const o of mods) {
            if (o.exam < m.exam) continue;
            const need = mods.filter((x) => x.exam <= o.exam).reduce((a, x) => a + rests.get(x)!, 0);
            p = Math.max(p, need / Math.max(30, freeUntil(o)));
          }
          return [m, p];
        }),
      );
      const cands = mods
        .filter((m) => m.queue.length && m.learnDays.has(d))
        .map((m) => {
          const own = rests.get(m)! / Math.max(30, freeUntil(m));
          // ab Druck 1 wird es knapp: dann gilt «frühere Prüfung zuerst»
          const urgency = Math.min(1, Math.max(own, pressure.get(m)! >= 1 ? 1 : own));
          // ein angefangenes Kapitel (nächster Teil oder Üben) zuerst fertig machen
          const started = m.queue[0].kind === 'practice' || m.queue[0].part > 1;
          // lieber bei Modulen bleiben, die heute schon dran sind (weniger Wechsel)
          return { m, score: Math.min(1, urgency * (today.has(m.deck.id) ? 1.4 : 1) * (started ? 3 : 1)) };
        })
        .sort((a, b) => b.score - a.score || a.m.exam.localeCompare(b.m.exam));
      const pick = cands.find((c) => c.m.queue[0].min <= free + tol);
      if (!pick) break;
      const t = pick.m.queue.shift()!;
      items.push({ ...t, date: d });
      use(d, t.min);
    }
  }

  const unplanned: NonNullable<StudyPlan['unplanned']> = [];
  for (const m of mods) {
    if (!m.queue.length) continue;
    const min = m.queue.reduce((a, t) => a + t.min, 0);
    const chs = [...new Set(m.queue.map((t) => t.ch))];
    warnings.push(
      `${m.deck.title}: ${chs.length} ${chs.length === 1 ? 'Kapitel passt' : 'Kapitel passen'} (≈ ${Math.round(min / 6) / 10} h) nicht mehr vor die Prüfung. Trag mehr Lernzeit ein oder wähle weniger Module.`,
    );
    for (const t of m.queue) {
      const ch = m.deck.chapters.find((c) => c.id === t.ch);
      unplanned.push({ deck: m.deck.id, label: `Kap. ${ch?.nr ?? ''} · ${ch?.short ?? t.ch}${t.kind === 'practice' ? ' – Üben' : ''}`, min: t.min });
    }
  }

  // pro Tag: Reihenfolge wie eingeplant, Wiederholung und Prüfungssimulation am Schluss
  const order = { chapter: 0, practice: 0, review: 1, exam: 2 };
  const idx = new Map(items.map((x, i) => [x, i]));
  items.sort((a, b) => a.date.localeCompare(b.date) || order[a.kind] - order[b.kind] || idx.get(a)! - idx.get(b)!);
  return {
    plan: { created: new Date().toISOString(), start, capacity, template: input.template, modules, items, done: {}, unplanned },
    warnings,
  };
}

/** Alle Einträge desselben Kapitels (Lesen und Üben) */
export const chapterItems = (plan: StudyPlan, deck: string, ch: string) =>
  plan.items.filter((i): i is Extract<PlanItem, { ch: string }> => (i.kind === 'chapter' || i.kind === 'practice') && i.deck === deck && i.ch === ch);

/**
 * Ist ein Eintrag erledigt?
 * Kapitel-Teile: im Modul als gelernt markiert, oder einzeln abgehakt.
 * Prüfung: Simulation seit Planbeginn gemacht. Wiederholung: von Hand abgehakt.
 */
export function itemDone(item: PlanItem, plan: StudyPlan, deck: Deck, p: Progress) {
  if (item.kind === 'chapter' || item.kind === 'practice') return !!p.read[chapterReadKey(deck, item.ch)] || !!plan.done[item.key];
  if (item.kind === 'review') return !!plan.done[item.key];
  const since = plan.created;
  const count = examKeys(deck).reduce((n, k) => n + (p.exams[k] ?? []).filter((r) => r.at >= since).length, 0);
  return count >= item.n;
}

/** Geplante Minuten pro Tag */
export function plannedMinutes(plan: StudyPlan, d: string) {
  return plan.items.filter((i) => i.date === d).reduce((a, i) => a + i.min, 0);
}

/** Plan im aktuellen Format? (ältere Pläne ohne Kalender müssen neu erstellt werden) */
export const isCurrentPlan = (p: StudyPlan | undefined): p is StudyPlan => !!p && !!p.capacity && Array.isArray(p.items);
