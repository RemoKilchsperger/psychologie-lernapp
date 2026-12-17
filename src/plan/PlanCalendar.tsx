import type { CSSProperties } from 'react';
import { dayString } from '../learn/srs';
import { addDay, parseDay } from './model';

export const HOUR_OPTIONS = [0, 30, 60, 90, 120, 180, 240, 300, 360, 480];

/** «1½ h», «30′», «frei» */
export function fmtHours(min: number) {
  if (!min) return 'frei';
  if (min < 60) return `${min}′`;
  const h = min / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1).replace('.5', '½').replace('.0', '')} h`;
}

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

export interface CalMarker {
  date: string;
  color: string;
  title: string;
}

/**
 * Monatskalender von `start` bis `end`. Tage antippen = auswählen (für die Zeiteingabe darunter).
 * Jeder Tag zeigt die eingetragene Lernzeit; Prüfungstage tragen einen farbigen Punkt pro Modul.
 */
export function PlanCalendar({
  start,
  end,
  minutes,
  selected,
  markers,
  onToggle,
  planned,
}: {
  start: string;
  end: string;
  minutes: (d: string) => number;
  selected: Set<string>;
  markers: CalMarker[];
  onToggle: (d: string) => void;
  /** optional: bereits geplante Minuten pro Tag */
  planned?: (d: string) => number;
}) {
  const months: { y: number; m: number }[] = [];
  const s = parseDay(start);
  const e = parseDay(end);
  for (let y = s.getFullYear(), m = s.getMonth(); y < e.getFullYear() || (y === e.getFullYear() && m <= e.getMonth()); m === 11 ? (y++, (m = 0)) : m++) months.push({ y, m });

  return (
    <div className="lp-cal-wrap">
      {months.map(({ y, m }) => {
        const first = dayString(new Date(y, m, 1));
        const offset = (new Date(y, m, 1).getDay() + 6) % 7; // Montag zuerst
        const n = new Date(y, m + 1, 0).getDate();
        const cells: (string | null)[] = [...Array(offset).fill(null), ...Array.from({ length: n }, (_, i) => addDay(first, i))];
        return (
          <div key={`${y}-${m}`} className="lp-cal">
            <div className="lp-cal-title">
              {MONTHS[m]} {y}
            </div>
            <div className="lp-cal-grid">
              {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((w) => (
                <div key={w} className="lp-cal-wd">
                  {w}
                </div>
              ))}
              {cells.map((d, i) => {
                if (!d) return <div key={`x${i}`} />;
                const out = d < start || d > end;
                const min = out ? 0 : minutes(d);
                const exams = markers.filter((x) => x.date === d);
                const sel = selected.has(d);
                const pl = planned?.(d);
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={out}
                    className={'lp-day' + (out ? ' out' : '') + (min ? ' on' : '') + (sel ? ' sel' : '') + (exams.length ? ' exam' : '')}
                    style={{ '--fill': Math.min(1, min / 300) } as CSSProperties}
                    onClick={() => !out && onToggle(d)}
                    title={exams.map((x) => `Prüfung ${x.title}`).join(', ') || undefined}
                    aria-pressed={sel}
                  >
                    <span className="lp-day-nr">{parseDay(d).getDate()}</span>
                    {!out && <span className="lp-day-h">{fmtHours(min)}</span>}
                    {pl !== undefined && pl > 0 && <span className="lp-day-pl">{fmtHours(pl)} geplant</span>}
                    {exams.length > 0 && (
                      <span className="lp-day-dots">
                        {exams.map((x) => (
                          <span key={x.title} style={{ background: x.color }} />
                        ))}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
