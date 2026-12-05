import { useState } from 'react';
import type { ChapterId, Leitfrage } from '../model';
import { chapterById, chapters } from '../content';
import { contradictions, controlQuestions, leitfragen, pitfalls } from '../content/extras';
import { useProgress } from '../../../lib/progress';
import { Flashcards as SharedFlashcards } from '../../../learn/Flashcards';
import { deck } from '../deck';
import { Rich } from './Rich';

/* ───────────── Kapitelfilter (gemeinsam) ───────────── */

export function ChapterFilter({ value, onChange }: { value: ChapterId | 'alle'; onChange: (v: ChapterId | 'alle') => void }) {
  return (
    <div className="ew-chiprow ew-filter">
      <button className={'ew-chipbtn' + (value === 'alle' ? ' on' : '')} onClick={() => onChange('alle')}>
        Alle
      </button>
      {chapters.map((c) => (
        <button key={c.id} className={'ew-chipbtn' + (value === c.id ? ' on' : '')} style={{ ['--ch' as string]: c.color }} onClick={() => onChange(c.id)}>
          <span className="ew-dot" /> {c.nr} {c.short}
        </button>
      ))}
    </div>
  );
}

/* ───────────── Karteikarten (gemeinsame Umsetzung in src/learn) ───────────── */

export { fcFlag } from '../deck';

export function Flashcards() {
  return <SharedFlashcards deck={deck} />;
}

/* ───────────── Stolperfallen + Widersprüche ───────────── */

export function Pitfalls() {
  const [ch, setCh] = useState<ChapterId | 'alle'>('alle');
  const [hidden, setHidden] = useState(false);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const list = pitfalls.map((p, i) => ({ ...p, i })).filter((p) => ch === 'alle' || p.ch === ch);
  const contra = contradictions.filter((c) => ch === 'alle' || c.ch === ch);
  return (
    <div className="ew-panel">
      <h2>Stolperfallen & Verwechslungsgefahren</h2>
      <p className="muted">Die Begriffspaare, die in MC-Fragen gerne vertauscht werden. Im Übungsmodus siehst du nur die Begriffe und erklärst den Unterschied zuerst selbst.</p>
      <ChapterFilter value={ch} onChange={setCh} />
      <label className="ew-check" style={{ margin: '8px 0 16px' }}>
        <input
          type="checkbox"
          checked={hidden}
          onChange={(e) => {
            setHidden(e.target.checked);
            setShown({});
          }}
        />{' '}
        Übungsmodus (Erklärungen verdecken)
      </label>
      <div className="ew-pitfalls">
        {list.map((p) => {
          const open = !hidden || shown[p.i];
          return (
            <article key={p.i} className="ew-pitfall" style={{ ['--ch' as string]: chapterById[p.ch].color }}>
              <header>
                <span className="ew-eyebrow">{chapterById[p.ch].short}</span>
                <h4>{p.topic}</h4>
              </header>
              <div className="ew-pit-pair">
                {[p.a, p.b].map((s, k) => (
                  <div key={k} className="ew-pit-side">
                    <strong>{s.label}</strong>
                    {open && (
                      <span>
                        <Rich text={s.text} />
                      </span>
                    )}
                  </div>
                ))}
                <span className="ew-vs">vs.</span>
              </div>
              {open ? (
                <p className="ew-pit-tipp">
                  <span aria-hidden>💡</span> <Rich text={p.tipp} />
                </p>
              ) : (
                <button className="ew-reveal" onClick={() => setShown({ ...shown, [p.i]: true })}>
                  Unterschied aufdecken
                </button>
              )}
            </article>
          );
        })}
      </div>

      {contra.length > 0 && (
        <>
          <h3 className="gs-h3">Widersprüche Folien ↔ Lehrbuch</h3>
          <p className="muted small">Für die Prüfung gilt jeweils die Folienvariante.</p>
          <figure className="ew-table">
            <div className="ew-table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Thema</th>
                    <th>Folie (gilt)</th>
                    <th>Lehrbuch</th>
                  </tr>
                </thead>
                <tbody>
                  {contra.map((c) => (
                    <tr key={c.topic}>
                      <td data-label="Thema">{c.topic}</td>
                      <td data-label="Folie (gilt)">
                        <strong>{c.folie}</strong>
                      </td>
                      <td data-label="Lehrbuch" className="muted">
                        {c.lb}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        </>
      )}
    </div>
  );
}

/* ───────────── Leitfragen & Kontrollfragen ───────────── */

export const lfFlag = (q: string) => `gesch:lf:${q.slice(0, 60)}`;
const cqFlag = (i: number) => `gesch:cq:${i}`;

export function LeitfragenList({ items, compact = false }: { items: Leitfrage[]; compact?: boolean }) {
  const { progress, setFlag } = useProgress();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <ol className={'ew-cq' + (compact ? ' gs-compact' : '')}>
      {items.map((l, i) => {
        const flag = progress.flags[lfFlag(l.q)];
        return (
          <li key={l.q} className={'ew-cq-item' + (flag ? ` ${flag}` : '')} style={{ ['--ch' as string]: chapterById[l.ch].color }}>
            <div className="ew-cq-head">
              <span className="ew-cq-nr gs-ch-nr">{i + 1}</span>
              <div>
                {!compact && (
                  <div className="ew-chiprow">
                    <span className="ew-chip">
                      {chapterById[l.ch].nr} · {chapterById[l.ch].short}
                    </span>
                    {!l.official && <span className="ew-chip">eigene Frage</span>}
                  </div>
                )}
                <p className="ew-cq-q">{l.q}</p>
              </div>
            </div>
            {open[l.q] ? (
              <div className="ew-cq-answer">
                <div className="ew-label">Antwort</div>
                <ul>
                  {l.a.map((a, k) => (
                    <li key={k}>
                      <Rich text={a} />
                    </li>
                  ))}
                </ul>
                <div className="ew-chiprow">
                  <span className="muted small">Wie gut war deine Antwort?</span>
                  <button className={'ew-chipbtn' + (flag === 'known' ? ' on' : '')} onClick={() => setFlag(lfFlag(l.q), 'known')}>
                    ✓ Sass
                  </button>
                  <button className={'ew-chipbtn' + (flag === 'again' ? ' on' : '')} onClick={() => setFlag(lfFlag(l.q), 'again')}>
                    ↻ Nochmals üben
                  </button>
                </div>
              </div>
            ) : (
              <button className="ew-reveal" onClick={() => setOpen({ ...open, [l.q]: true })}>
                Erst selbst antworten – dann Antwort zeigen
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function Questions() {
  const { progress, setFlag } = useProgress();
  const [ch, setCh] = useState<ChapterId | 'alle'>('alle');
  const [onlyAgain, setOnlyAgain] = useState(false);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const lf = leitfragen.filter((l) => (ch === 'alle' || l.ch === ch) && (!onlyAgain || progress.flags[lfFlag(l.q)] !== 'known'));
  const known = leitfragen.filter((l) => progress.flags[lfFlag(l.q)] === 'known').length;

  return (
    <div className="ew-panel">
      <h2>Leit- & Kontrollfragen</h2>
      <p className="muted">
        Offene Fragen: Formuliere die Antwort zuerst selbst (laut oder schriftlich), decke dann auf und schätze dich ein. Blöcke 1–11: offizielle Leitfragen; Block 12
        (keine offiziellen Leitfragen) und einzelne Zusatzfragen: eigene Repetitionsfragen.
      </p>

      <h3 className="gs-h3">Kontrollfragen der Zusammenfassung</h3>
      <ol className="ew-cq">
        {controlQuestions.map((c, i) => {
          const flag = progress.flags[cqFlag(i)];
          return (
            <li key={i} className={'ew-cq-item' + (flag ? ` ${flag}` : '')}>
              <div className="ew-cq-head">
                <span className="ew-cq-nr">{i + 1}</span>
                <p className="ew-cq-q">{c.q}</p>
              </div>
              {open[i] ? (
                <div className="ew-cq-answer">
                  <div className="ew-label">Lösungshinweis</div>
                  <ul>
                    {c.answer.map((a, k) => (
                      <li key={k}>
                        <Rich text={a} />
                      </li>
                    ))}
                  </ul>
                  <div className="ew-chiprow">
                    <button className={'ew-chipbtn' + (flag === 'known' ? ' on' : '')} onClick={() => setFlag(cqFlag(i), 'known')}>
                      ✓ Sass
                    </button>
                    <button className={'ew-chipbtn' + (flag === 'again' ? ' on' : '')} onClick={() => setFlag(cqFlag(i), 'again')}>
                      ↻ Nochmals üben
                    </button>
                  </div>
                </div>
              ) : (
                <button className="ew-reveal" onClick={() => setOpen({ ...open, [i]: true })}>
                  Lösungshinweis zeigen
                </button>
              )}
            </li>
          );
        })}
      </ol>

      <h3 className="gs-h3">
        Leitfragen <span className="muted small">· {known}/{leitfragen.length} sitzen</span>
      </h3>
      <ChapterFilter value={ch} onChange={setCh} />
      <label className="ew-check gs-mb">
        <input type="checkbox" checked={onlyAgain} onChange={(e) => setOnlyAgain(e.target.checked)} /> nur Fragen, die noch nicht sitzen
      </label>
      {lf.length ? <LeitfragenList items={lf} /> : <p className="muted">Keine Fragen in dieser Auswahl. 🎉</p>}
    </div>
  );
}
