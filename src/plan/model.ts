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
  /** Zusatz, z. B. «Anfang» / «Fortsetzung», wenn ein Block auf zwei Tage verteilt ist */
  note?: string;
}

export type PlanItem =
  /** Kapitel (oder ein Teil davon) lesen und verstehen */
  | (ItemBase & { kind: 'chapter'; ch: string; part: number; parts: number; label: string })
  /** Karteikarten und Quizfragen eines Kapitels üben */
  | (ItemBase & { kind: 'practice'; ch: string; part: number; parts: number })
  /** Wiederholung vor der Prüfung (von Hand abhaken) */
  | (ItemBase & { kind: 'review' })
  /** Prüfungssimulation (hakt sich selbst ab, sobald eine gemacht wurde) */
  | (ItemBase & { kind: 'exam'; n: number })
  /** Repetition: eines Kapitels (kurz) oder gemischt über das ganze Modul (von Hand abhaken) */
  | (ItemBase & { kind: 'repeat'; ch?: string });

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
/** Kurz-Repetition eines Kapitels */
export const REP_MIN = 10;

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
 * 3. Tag für Tag: höchstens zwei Module pro Tag. Gewählt wird nach Stoff pro verbleibender Zeit und danach,
 *    wie lange ein Modul nicht mehr dran war (durchmischen, damit nichts vergessen geht). Wird es knapp,
 *    hat die frühere Prüfung Vorrang.
 * 4. Die eingetragene Zeit wird voll genutzt: zuerst fällige Kurz-Repetitionen (2 und 6 Tage nach einem
 *    Kapitel), dann neuer Stoff abwechselnd aus beiden Modulen, Rest mit Repetitionsblöcken. So ist der
 *    Stoff möglichst früh durch, und die Zeit bis zur Prüfung dient der Repetition.
 * 5. Was keinen Platz findet, wird als «passt nicht mehr» gemeldet.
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
  const chunk = Math.min(90, Math.max(30, median * 0.6));

  const used = new Map<string, number>();
  const use = (d: string, m: number) => used.set(d, (used.get(d) ?? 0) + m);
  const free = (d: string) => cap(d) - (used.get(d) ?? 0);

  type Mod = {
    deck: Deck;
    exam: string;
    /** Tage vor den reservierten Prüfungstagen */
    learnDays: Set<string>;
    queue: ChapterTask[];
    /** gelernte Kapitel mit fälligen Kurz-Repetitionen */
    reps: { ch: string; due: string }[];
    learned: string[];
    last?: string;
    fillN: number;
  };
  const mods: Mod[] = [];
  const reservedOn = new Map<string, string[]>();
  for (const m of modules) {
    const deck = byId[m.deck];
    if (!deck) continue;
    const days = allDays.filter((d) => d < m.exam);
    if (!days.length) {
      warnings.push(`${deck.title}: vor der Prüfung ist kein Lerntag mit Zeit eingetragen.`);
      continue;
    }
    const sorted = [...deck.chapters].sort((a, b) => a.nr - b.nr);
    const isRead = (id: string) => !!progress.read[chapterReadKey(deck, id)];
    const open = sorted.filter((c) => input.includeRead || !isRead(c.id));
    const queue = open.flatMap((c) => chapterTasks(deck, c.id, chunk));
    const reserve = days.length >= 4 ? 2 : days.length >= 2 ? 1 : 0;
    const tail = days.slice(days.length - reserve);
    const mark = (d: string) => reservedOn.set(d, [...(reservedOn.get(d) ?? []), deck.id]);
    if (reserve >= 1) {
      const d = tail[tail.length - 1];
      const min = Math.min(150, deck.exam.minutes) + 15;
      items.push({ kind: 'exam', date: d, deck: deck.id, key: `${deck.id}:exam:1`, min, n: 1 });
      use(d, min);
      mark(d);
    }
    if (reserve === 2) {
      items.push({ kind: 'review', date: tail[0], deck: deck.id, key: `${deck.id}:wdh:${tail[0]}`, min: REVIEW_MIN });
      use(tail[0], REVIEW_MIN);
      mark(tail[0]);
    }
    const learned = input.includeRead ? [] : sorted.filter((c) => isRead(c.id)).map((c) => c.id);
    mods.push({ deck, exam: m.exam, learnDays: new Set(days.slice(0, days.length - reserve)), queue, reps: [], learned, fillN: 0 });
  }
  const modOf = (id: string) => mods.find((m) => m.deck.id === id)!;
  const rest = (m: Mod) => m.queue.reduce((a, t) => a + t.min, 0);
  const place = (item: PlanItem) => {
    items.push(item);
    use(item.date, item.min);
  };

  for (let di = 0; di < allDays.length; di++) {
    const d = allDays[di];
    const freeUntil = (m: Mod) => {
      let avail = 0;
      for (let j = di; j < allDays.length; j++) if (m.learnDays.has(allDays[j])) avail += free(allDays[j]);
      return avail;
    };
    // Druck pro Prüfungstermin: Stoff aller Module mit Prüfung bis dahin / freie Zeit bis dahin
    const tight = new Set<Mod>();
    for (const o of mods) {
      const need = mods.filter((x) => x.exam <= o.exam).reduce((a, x) => a + rest(x), 0);
      if (need >= 0.95 * freeUntil(o)) for (const x of mods) if (x.exam <= o.exam && x.queue.length) tight.add(x);
    }
    const since = (m: Mod) => (m.last ? daysBetween(m.last, d) : 30);

    // Module des Tages: reservierte (Wiederholung/Simulation) zählen mit, insgesamt höchstens zwei
    const chosen: Mod[] = (reservedOn.get(d) ?? []).map(modOf).slice(0, 2);
    const cands = mods
      .filter((m) => !chosen.includes(m) && m.learnDays.has(d) && (m.queue.length || m.learned.length))
      .map((m) => {
        const pending = m.queue.length > 0;
        // nötiges Tempo: Stoff pro verbleibendem Lerntag vor der Prüfung (Minuten pro Tag)
        let daysLeft = 0;
        for (let j = di; j < allDays.length; j++) if (m.learnDays.has(allDays[j])) daysLeft++;
        const own = pending ? rest(m) / Math.max(1, daysLeft) / 30 : 0;
        const dueReps = m.reps.filter((r) => r.due <= d).length;
        let score = (pending ? 0.5 + own : 0.2 + 0.05 * Math.max(0, 14 - daysBetween(d, m.exam))) * (1 + 0.3 * Math.min(since(m), 8)) + 0.15 * dueReps;
        if (tight.has(m)) score += 20 - daysBetween(d, m.exam) / 10; // knapp: frühere Prüfung zuerst
        return { m, score };
      })
      .sort((a, b) => b.score - a.score);
    for (const c of cands) if (chosen.length < 2) chosen.push(c.m);
    if (!chosen.length) continue;
    const todayMin = new Map<Mod, number>(chosen.map((m) => [m, 0]));
    // nötiges Tempo (Minuten pro verbleibendem Lerntag): wer mehr braucht, bekommt mehr vom Tag
    const paceOf = new Map(
      chosen.map((m) => {
        let n = 0;
        for (let j = di; j < allDays.length; j++) if (m.learnDays.has(allDays[j])) n++;
        return [m, Math.max(10, rest(m) / Math.max(1, n))];
      }),
    );
    const pace = (m: Mod) => paceOf.get(m)!;
    const add = (m: Mod, item: PlanItem) => {
      place(item);
      todayMin.set(m, (todayMin.get(m) ?? 0) + item.min);
      m.last = d;
    };

    // 1) fällige Kurz-Repetitionen (je Modul höchstens zwei Kapitel pro Tag; mehrfach fällige zählen einmal)
    for (const m of chosen) {
      const chs = [...new Set(m.reps.filter((r) => r.due <= d).map((r) => r.ch))].slice(0, 2);
      for (const ch of chs) {
        if (free(d) < 10) break;
        const due = m.reps.filter((r) => r.ch === ch && r.due <= d);
        m.reps = m.reps.filter((r) => !due.includes(r));
        add(m, { kind: 'repeat', date: d, deck: m.deck.id, ch, key: `${m.deck.id}:rep:${ch}:${d}`, min: REP_MIN });
      }
    }

    // 2) neuer Stoff, abwechselnd; ein angefangenes Kapitel wird zuerst fertig gemacht.
    //    Passt der nächste Block nicht mehr ganz, wird er geteilt, damit der Tag voll genutzt wird.
    for (;;) {
      const f = free(d);
      if (f < 15) break;
      const tol = Math.max(5, 0.1 * cap(d));
      const started = (m: Mod) => (m.queue[0].kind === 'practice' || m.queue[0].part > 1 || !!m.queue[0].note ? 0 : 1);
      const opts = chosen
        .filter((m) => m.queue.length && m.learnDays.has(d))
        .sort(
          (a, b) =>
            (tight.has(b) ? 1 : 0) - (tight.has(a) ? 1 : 0) ||
            (a.queue[0].min <= f + tol ? 0 : 1) - (b.queue[0].min <= f + tol ? 0 : 1) ||
            todayMin.get(a)! / pace(a) - todayMin.get(b)! / pace(b) + (started(a) - started(b)) * 30,
        );
      const m = opts[0];
      if (!m) break;
      let t = m.queue[0];
      if (t.min <= f + tol) m.queue.shift();
      else {
        const part = Math.floor(f / 5) * 5;
        const restMin = r5(t.min - part);
        m.queue[0] = { ...t, key: `${t.key}b`, min: restMin, note: 'Fortsetzung' };
        t = { ...t, key: `${t.key}a`, min: part, note: t.note === 'Fortsetzung' ? 'Fortsetzung' : 'Anfang' };
      }
      add(m, { ...t, date: d });
      // letztes Stück eines Kapitels: Kurz-Repetitionen nach 2 und 6 Tagen
      if (!m.queue.some((x) => x.ch === t.ch)) {
        m.learned.push(t.ch);
        m.reps.push({ ch: t.ch, due: addDay(d, 2) }, { ch: t.ch, due: addDay(d, 6) });
      }
    }

    // 3) Rest des Tages mit Repetition füllen (Module, deren neuer Stoff durch ist), ein Block pro Modul
    const fillers = chosen.filter((x) => x.learned.length && (!x.queue.length || !x.learnDays.has(d)) && d < x.exam);
    for (let i = 0; i < fillers.length; i++) {
      const f = free(d);
      if (f < 15) break;
      const m = fillers[i];
      const min = Math.floor(f / (fillers.length - i) / 5) * 5;
      if (min < 15) continue;
      m.fillN++;
      add(m, { kind: 'repeat', date: d, deck: m.deck.id, key: `${m.deck.id}:fill:${d}:${m.fillN}`, min });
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
  const order = { repeat: 0, chapter: 0, practice: 0, review: 1, exam: 2 };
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
  if (item.kind === 'review' || item.kind === 'repeat') return !!plan.done[item.key];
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
