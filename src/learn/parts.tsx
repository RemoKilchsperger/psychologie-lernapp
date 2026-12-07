import type { DeckChapter } from './types';
import { MAX_BOX, type SrsEntry } from './srs';

/** Fortschrittsbalken neu / lernen / sicher */
export function SrsBar({ counts }: { counts: { neu: number; lernen: number; sicher: number; due: number } }) {
  const total = counts.neu + counts.lernen + counts.sicher || 1;
  return (
    <div className="lr-srs">
      <div className="lr-srs-bar" aria-hidden>
        <span className="sicher" style={{ width: `${(counts.sicher / total) * 100}%` }} />
        <span className="lernen" style={{ width: `${(counts.lernen / total) * 100}%` }} />
      </div>
      <div className="lr-srs-legend small">
        <span>
          <i className="sicher" /> {counts.sicher} sicher
        </span>
        <span>
          <i className="lernen" /> {counts.lernen} am Lernen
        </span>
        <span>
          <i className="neu" /> {counts.neu} neu
        </span>
        <span className="lr-due">
          <strong>{counts.due}</strong> heute fällig
        </span>
      </div>
    </div>
  );
}

/** Fach der Lernkartei als Punkte ●●●○○ */
export function BoxDots({ entry }: { entry: SrsEntry | undefined }) {
  const box = entry?.box ?? 0;
  return (
    <span className="lr-dots" title={box ? `Fach ${box} von ${MAX_BOX}` : 'neu'} aria-label={box ? `Fach ${box} von ${MAX_BOX}` : 'neu'}>
      {Array.from({ length: MAX_BOX }, (_, i) => (
        <i key={i} className={i < box ? 'on' : ''} />
      ))}
    </span>
  );
}

/**
 * Themenwahl als Chips. Mehrfachauswahl: Ein Klick nimmt ein Thema dazu oder wieder weg,
 * eine leere Auswahl bedeutet «Alle».
 */
export function ChapterFilter({ chapters, value, onChange }: { chapters: DeckChapter[]; value: string[]; onChange: (v: string[]) => void }) {
  const toggle = (id: string) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  return (
    <div className="ew-chiprow ew-filter" role="group" aria-label="Themen auswählen (mehrere möglich)">
      <button className={'ew-chipbtn' + (value.length === 0 ? ' on' : '')} aria-pressed={value.length === 0} onClick={() => onChange([])}>
        Alle
      </button>
      {chapters.map((c) => {
        const on = value.includes(c.id);
        return (
          <button key={c.id} className={'ew-chipbtn' + (on ? ' on' : '')} aria-pressed={on} style={{ ['--ch' as string]: c.color }} onClick={() => toggle(c.id)}>
            <span className="ew-dot" /> {c.nr} {c.short}
          </button>
        );
      })}
    </div>
  );
}

export function formatTime(sec: number) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`;
}
