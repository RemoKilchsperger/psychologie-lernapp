import { useState } from 'react';
import type { ChapterId } from '../model';
import { chapterById, chapters } from '../content';
import { controlQuestions, pitfalls } from '../content/extras';
import { useProgress } from '../../../lib/progress';
import { Flashcards as SharedFlashcards } from '../../../learn/Flashcards';
import { deck } from '../deck';
import { Rich } from './Rich';

/* ───────────── Kapitelfilter (gemeinsam) ───────────── */

function ChapterFilter({ value, onChange }: { value: ChapterId | 'alle'; onChange: (v: ChapterId | 'alle') => void }) {
  return (
    <div className="ew-chiprow ew-filter">
      <button className={'ew-chipbtn' + (value === 'alle' ? ' on' : '')} onClick={() => onChange('alle')}>
        Alle
      </button>
      {chapters.map((c) => (
        <button
          key={c.id}
          className={'ew-chipbtn' + (value === c.id ? ' on' : '')}
          style={{ ['--ch' as string]: c.color }}
          onClick={() => onChange(c.id)}
        >
          <span className="ew-dot" /> {c.nr} {c.short}
        </button>
      ))}
    </div>
  );
}

/* ───────────── Karteikarten (gemeinsame Umsetzung in src/learn) ───────────── */


export function Flashcards() {
  return <SharedFlashcards deck={deck} />;
}

/* ───────────── Stolperfallen ───────────── */

export function Pitfalls() {
  const [ch, setCh] = useState<ChapterId | 'alle'>('alle');
  const [hidden, setHidden] = useState(false);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const list = pitfalls.map((p, i) => ({ ...p, i })).filter((p) => ch === 'alle' || p.ch === ch);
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
    </div>
  );
}

/* ───────────── Kontrollfragen ───────────── */

const cqFlag = (i: number) => `gm:cq:${i}`;

export function ControlQuestions() {
  const { progress, setFlag } = useProgress();
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <div className="ew-panel">
      <h2>Fallanalysen</h2>
      <p className="muted">
        Offene Fallaufgaben wie in einer schriftlichen Prüfung: Analysiere die Studie oder plane sie selbst. Formuliere deine Antwort zuerst (laut oder schriftlich), vergleiche dann mit der Musterantwort und
        schätze dich selbst ein.
      </p>
      <ol className="ew-cq">
        {controlQuestions.map((c, i) => {
          const flag = progress.flags[cqFlag(i)];
          return (
            <li key={i} className={'ew-cq-item' + (flag ? ` ${flag}` : '')}>
              <div className="ew-cq-head">
                <span className="ew-cq-nr">{i + 1}</span>
                <div>
                  <div className="ew-chiprow">
                    {c.ch.map((id) => (
                      <span key={id} className="ew-chip" style={{ ['--ch' as string]: chapterById[id].color }}>
                        {chapterById[id].short}
                      </span>
                    ))}
                  </div>
                  <p className="ew-cq-q">{c.q}</p>
                </div>
              </div>
              {open[i] ? (
                <div className="ew-cq-answer">
                  <div className="ew-label">Musterantwort</div>
                  <ul>
                    {c.answer.map((a, k) => (
                      <li key={k}>
                        <Rich text={a} />
                      </li>
                    ))}
                  </ul>
                  <div className="ew-chiprow">
                    <span className="muted small">Wie gut war deine Antwort?</span>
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
                  Musterantwort zeigen
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
