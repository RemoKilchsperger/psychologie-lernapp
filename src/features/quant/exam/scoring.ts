import { num as parse } from '../stats';
import type { Item, ProbeExam, Status } from './model';
import { allItems } from './generate';

export interface AssumeSlot {
  pick: number | null;
  status: Status | null;
}

export type Answer = number | string | AssumeSlot[] | undefined;
export type Answers = Record<string, Answer>;
/** Selbstbewertung offener Antworten: angehakte Kriterien je Item */
export type Checks = Record<string, boolean[]>;

const within = (v: number, target: number, tol: number) => Math.abs(v - target) <= tol + 1e-9;

/** Punkte eines Eingabefelds; offene Antworten zählen erst mit Selbstbewertung */
export function scoreItem(item: Item, a: Answer, checks?: boolean[]): number {
  switch (item.kind) {
    case 'mc':
      return a === item.correct ? item.points : 0;
    case 'select':
      return typeof a === 'number' && item.accept.includes(a) ? item.points : 0;
    case 'num': {
      if (typeof a !== 'string') return 0;
      const v = parse(a);
      if (v == null) return 0;
      const ok = [item.answer, ...(item.alt ?? [])].some((t) => within(v, t, item.tol));
      return ok ? item.points : 0;
    }
    case 'open':
      return item.criteria.reduce((s, c, i) => s + (checks?.[i] ? c.points : 0), 0);
    case 'assume': {
      if (!Array.isArray(a)) return 0;
      const seen = new Set<number>();
      let p = 0;
      for (const slot of a.slice(0, item.slots)) {
        if (slot.pick == null || seen.has(slot.pick)) continue;
        seen.add(slot.pick);
        const opt = item.options[slot.pick];
        if (!opt || opt.status == null) continue;
        p += slot.status === opt.status ? 1 : 0.5;
      }
      return Math.min(item.points, p);
    }
  }
}

/** Ist das Feld beantwortet? */
export function answered(item: Item, a: Answer): boolean {
  if (item.kind === 'assume') return Array.isArray(a) && a.some((s) => s.pick != null);
  if (typeof a === 'string') return a.trim() !== '';
  return a != null;
}

export function scoreExam(exam: ProbeExam, answers: Answers, checks: Checks) {
  const perAufgabe = exam.aufgaben.map((au) => {
    const items = au.parts.flatMap((p) => p.body.filter((s): s is Item => typeof s !== 'string'));
    const pts = items.reduce((s, it) => s + scoreItem(it, answers[it.id], checks[it.id]), 0);
    return { nr: au.nr, title: au.title, points: pts, max: au.points };
  });
  const total = perAufgabe.reduce((s, x) => s + x.points, 0);
  const items = allItems(exam);
  return {
    perAufgabe,
    total,
    max: exam.total,
    answered: items.filter((it) => answered(it, answers[it.id])).length,
    count: items.length,
  };
}

/** Punkte hübsch: 7,5 */
export const pts = (v: number) => String(Math.round(v * 100) / 100).replace('.', ',');
