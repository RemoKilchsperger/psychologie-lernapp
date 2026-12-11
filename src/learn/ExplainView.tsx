import { useMemo, useState } from 'react';
import { srsEntry, useProgress } from '../lib/progress';
import { chapterMap, explainChapters, explainKey, type Deck, type ExplainPrompt } from './types';
import { isDue, shuffle, today } from './srs';
import { ChapterFilter } from './parts';
import './learn.css';

type Mode = 'faellig' | 'neu' | 'alle' | 'nochmals';
type Rating = 'ok' | 'half' | 'wrong';

/** Eigene Antworten bleiben auf dem Gerät, damit man sie beim nächsten Mal vergleichen kann (nicht synchronisiert). */
const DRAFTS = 'psy-lernapp-erklaeren-v1';
function loadDrafts(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(DRAFTS) ?? '{}');
  } catch {
    return {};
  }
}
function saveDraft(key: string, text: string) {
  try {
    const d = loadDrafts();
    if (text.trim()) d[key] = text;
    else delete d[key];
    localStorage.setItem(DRAFTS, JSON.stringify(d));
  } catch {
    /* ignorieren */
  }
}

const RATINGS: { r: Rating; label: string; hint: string }[] = [
  { r: 'ok', label: '✓ Sass', hint: 'Alle Kernpunkte drin und richtig verknüpft' },
  { r: 'half', label: '≈ Teilweise', hint: 'Grundidee stimmt, Kernpunkte fehlen' },
  { r: 'wrong', label: '✗ Noch nicht', hint: 'Lücken oder Fehler' },
];

/**
 * «Aktives Erklären» (Feynman-Methode): Auftrag lesen, eigene Erklärung schreiben, dann mit Musterlösung und
 * Kernpunkten vergleichen und sich selbst bewerten. Die Bewertung fliesst in die Lernkartei
 * («Sass» = gewusst, «Teilweise» und «Noch nicht» kommen bald wieder).
 */
export function ExplainView({ deck }: { deck: Deck }) {
  const prompts = deck.explain ?? [];
  const { progress, review } = useProgress();
  const [chs, setChs] = useState<string[]>([]);
  const [mode, setMode] = useState<Mode>('alle');
  const [run, setRun] = useState<ExplainPrompt[] | null>(null);
  const flag = (p: ExplainPrompt) => progress.flags[explainKey(deck, p.id)];

  const pool = useMemo(() => {
    const day = today();
    return prompts
      .filter((p) => !chs.length || explainChapters(p).some((c) => chs.includes(c)))
      .filter((p) => {
        if (mode === 'neu') return !flag(p);
        if (mode === 'nochmals') return flag(p) === 'half' || flag(p) === 'wrong';
        if (mode === 'faellig') return isDue(srsEntry(progress, explainKey(deck, p.id)), day);
        return true;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompts, chs, mode, progress.flags, progress.srs]);

  if (run) {
    return (
      <Runner
        deck={deck}
        items={run}
        onRate={(p, r) => review(explainKey(deck, p.id), r === 'ok', r)}
        onExit={() => setRun(null)}
      />
    );
  }

  const count = (r: Rating) => prompts.filter((p) => flag(p) === r).length;
  const used = new Set(prompts.flatMap(explainChapters));
  const modes: [Mode, string][] = [
    ['alle', 'Alle'],
    ['faellig', 'Fällig zur Wiederholung'],
    ['neu', 'Noch nie erklärt'],
    ['nochmals', 'Zuletzt nicht gesessen'],
  ];

  return (
    <div className="ew-panel">
      <h2>Aktiv erklären</h2>
      <p className="muted">
        Erkläre in eigenen Worten, statt nur wiederzuerkennen (Feynman-Methode). Schreib deine Antwort ins Feld, als würdest du es jemandem ohne
        Vorwissen erklären. Danach vergleichst du mit der Musterlösung, hakst die Kernpunkte ab, die du drin hattest, und bewertest dich selbst. Was nicht
        sass, kommt bald wieder.
      </p>
      <p className="muted small">
        {prompts.length} Aufträge · {count('ok')} sassen · {count('half')} teilweise · {count('wrong')} noch nicht
      </p>
      <ChapterFilter chapters={deck.chapters.filter((c) => used.has(c.id))} value={chs} onChange={setChs} />
      <div className="ew-chiprow" style={{ margin: '12px 0' }}>
        <div className="ew-seg" role="radiogroup" aria-label="Modus">
          {modes.map(([m, l]) => (
            <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="ew-quiz-start">
        <span>
          <strong>{pool.length}</strong> Aufträge ausgewählt
        </span>
        <div className="ew-chiprow">
          <button className="btn" disabled={!pool.length} onClick={() => setRun(shuffle(pool).slice(0, 5))}>
            5 Aufträge
          </button>
          <button className="btn ghost" disabled={!pool.length} onClick={() => setRun(shuffle(pool))}>
            Alle {pool.length}
          </button>
        </div>
      </div>
      {mode === 'faellig' && !pool.length && <p className="muted small">Heute ist in dieser Auswahl nichts zur Wiederholung fällig.</p>}
      {mode === 'nochmals' && !pool.length && <p className="muted small">Alles, was du erklärt hast, sass beim letzten Mal.</p>}
    </div>
  );
}

function Runner({ deck, items, onRate, onExit }: { deck: Deck; items: ExplainPrompt[]; onRate: (p: ExplainPrompt, r: Rating) => void; onExit: () => void }) {
  const chById = useMemo(() => chapterMap(deck), [deck]);
  const [idx, setIdx] = useState(0);
  const [ratings, setRatings] = useState<Rating[]>([]);
  if (idx >= items.length) {
    const n = (r: Rating) => ratings.filter((x) => x === r).length;
    return (
      <div className="ew-panel">
        <div className="ew-result">
          <div className="ew-result-big">
            {n('ok')}/{items.length}
          </div>
          <p>
            sassen · {n('half')} teilweise · {n('wrong')} noch nicht
          </p>
        </div>
        <p className="muted small">Was nicht sass, ist ab sofort zur Wiederholung fällig.</p>
        <button className="btn" onClick={onExit}>
          Zurück
        </button>
      </div>
    );
  }
  const p = items[idx];
  return (
    <div className="ew-panel">
      <div className="ew-quiz-top">
        <span>
          Auftrag {idx + 1} / {items.length}
        </span>
        {explainChapters(p).map((c) =>
          chById[c] ? (
            <span key={c} className="ew-chip" style={{ ['--ch' as string]: chById[c].color }}>
              {chById[c].nr} · {chById[c].short}
            </span>
          ) : null,
        )}
        <button className="ew-link" onClick={onExit}>
          Abbrechen
        </button>
      </div>
      <div className="bar">
        <div style={{ width: `${(idx / items.length) * 100}%` }} />
      </div>
      <ExplainItem
        key={p.id}
        deck={deck}
        p={p}
        last={idx + 1 >= items.length}
        onRate={(r) => {
          onRate(p, r);
          setRatings((x) => [...x, r]);
          setIdx(idx + 1);
        }}
      />
    </div>
  );
}

function ExplainItem({ deck, p, last, onRate }: { deck: Deck; p: ExplainPrompt; last: boolean; onRate: (r: Rating) => void }) {
  const Rich = deck.Rich;
  const key = explainKey(deck, p.id);
  const [previous] = useState(() => loadDrafts()[key] ?? '');
  const [text, setText] = useState('');
  const [hint, setHint] = useState(false);
  const [shown, setShown] = useState(false);
  const [hit, setHit] = useState<boolean[]>(p.points.map(() => false));
  const nHit = hit.filter(Boolean).length;
  const suggested: Rating = nHit === p.points.length ? 'ok' : nHit >= p.points.length / 2 ? 'half' : 'wrong';
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const reveal = () => {
    saveDraft(key, text);
    setShown(true);
  };

  return (
    <>
      <h3 className="ew-q">{p.q}</h3>
      {!shown ? (
        <>
          <textarea
            className="lr-explain-input"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Deine Erklärung in eigenen Worten …"
            aria-label="Deine Erklärung"
            autoFocus
          />
          <div className="ew-chiprow">
            <button className="btn" disabled={words < 5} onClick={reveal}>
              Mit Musterlösung vergleichen
            </button>
            {p.hint && !hint && (
              <button className="btn ghost" onClick={() => setHint(true)}>
                Tipp
              </button>
            )}
            <button className="ew-link" onClick={reveal}>
              Ich weiss es nicht – Lösung zeigen
            </button>
            <span className="muted small">{words} Wörter</span>
          </div>
          {hint && p.hint && (
            <p className="lr-explain-hint small">
              <strong>Tipp:</strong> <Rich text={p.hint} />
            </p>
          )}
          {previous && (
            <details className="lr-optnotes">
              <summary>Deine Antwort vom letzten Mal</summary>
              <p className="lr-explain-mine small">{previous}</p>
            </details>
          )}
        </>
      ) : (
        <>
          <div className="lr-explain-compare">
            <div>
              <div className="ew-label">Deine Erklärung</div>
              <p className="lr-explain-mine">{text.trim() || <span className="muted">(keine Antwort geschrieben)</span>}</p>
            </div>
            <div>
              <div className="ew-label">Musterlösung</div>
              <p>
                <Rich text={p.model} />
              </p>
            </div>
          </div>
          <div className="ew-label">Kernpunkte – welche hattest du drin?</div>
          <ul className="lr-explain-points">
            {p.points.map((pt, i) => (
              <li key={i}>
                <label>
                  <input type="checkbox" checked={hit[i]} onChange={() => setHit(hit.map((h, k) => (k === i ? !h : h)))} />
                  <span>
                    <Rich text={pt} />
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <p className="muted small">
            {nHit} von {p.points.length} Kernpunkten. Wie gut war deine Erklärung?
          </p>
          <div className="ew-chiprow">
            {RATINGS.map(({ r, label, hint: h }) => (
              <button key={r} className={'btn' + (r === suggested ? '' : ' ghost')} title={h} onClick={() => onRate(r)}>
                {label}
              </button>
            ))}
            <span className="muted small">{last ? 'danach: Auswertung' : 'danach: nächster Auftrag'}</span>
          </div>
        </>
      )}
    </>
  );
}
