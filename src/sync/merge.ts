import { empty, type Progress } from '../lib/progress';

type Section = 'read' | 'quizBest' | 'flags' | 'srs';
const SECTIONS: Section[] = ['read', 'quizBest', 'flags', 'srs'];

/**
 * Führt zwei Fortschrittsstände zusammen (dieses Gerät = a, Dropbox = b).
 * Pro Eintrag gewinnt der neuere (Zeitstempel in t); beim besten Quiz-Ergebnis das höhere.
 * Prüfungsergebnisse werden vereinigt. Einträge vor dem letzten Zurücksetzen fallen weg.
 */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const a = { ...empty(), ...local };
  const b = { ...empty(), ...remote };
  const resetAt = Math.max(a.resetAt ?? 0, b.resetAt ?? 0);
  const out: Progress = { ...empty(), resetAt: resetAt || undefined };
  const alive = (p: Progress, tk: string) => (p.t[tk] ?? 0) >= resetAt;

  for (const sec of SECTIONS) {
    const keys = new Set([...Object.keys(a[sec]), ...Object.keys(b[sec]), ...tsKeys(a, sec), ...tsKeys(b, sec)]);
    for (const key of keys) {
      const tk = `${sec}:${key}`;
      const ta = a.t[tk] ?? 0;
      const tb = b.t[tk] ?? 0;
      const inA = key in a[sec] && alive(a, tk);
      const inB = key in b[sec] && alive(b, tk);
      let value: unknown;
      if (sec === 'quizBest') {
        const vals = [inA ? a.quizBest[key] : undefined, inB ? b.quizBest[key] : undefined].filter((v) => v !== undefined) as number[];
        if (vals.length) value = Math.max(...vals);
      } else if (tb > ta) {
        value = inB ? b[sec][key] : undefined;
      } else if (ta > tb) {
        value = inA ? a[sec][key] : undefined;
      } else {
        // gleich alt (z. B. beide ohne Zeitstempel): dieses Gerät bevorzugen, sonst den anderen Stand übernehmen
        value = inA ? a[sec][key] : inB ? b[sec][key] : undefined;
      }
      if (value !== undefined) (out[sec] as Record<string, unknown>)[key] = value;
      const t = Math.max(ta, tb);
      if (t >= resetAt && t > 0) out.t[tk] = t;
    }
  }

  for (const deck of new Set([...Object.keys(a.exams), ...Object.keys(b.exams)])) {
    const byAt = new Map<string, Progress['exams'][string][number]>();
    for (const r of [...(a.exams[deck] ?? []), ...(b.exams[deck] ?? [])]) {
      if (new Date(r.at).getTime() >= resetAt) byAt.set(r.at, r);
    }
    const list = [...byAt.values()].sort((x, y) => x.at.localeCompare(y.at)).slice(-20);
    if (list.length) out.exams[deck] = list;
  }

  // Lernplan: der zuletzt geänderte gilt (auch das Löschen)
  const pa = a.t.plan ?? 0;
  const pb = b.t.plan ?? 0;
  const plan = pb > pa ? b.plan : a.plan ?? (pa === pb ? b.plan : undefined);
  const pt = Math.max(pa, pb);
  if (pt >= resetAt && pt > 0) {
    out.t.plan = pt;
    if (plan) out.plan = plan;
  }
  return out;
}

/** Schlüssel, die nur als Zeitstempel existieren (z. B. gelöschte Markierung) */
function tsKeys(p: Progress, sec: Section) {
  const prefix = `${sec}:`;
  return Object.keys(p.t)
    .filter((k) => k.startsWith(prefix))
    .map((k) => k.slice(prefix.length));
}
