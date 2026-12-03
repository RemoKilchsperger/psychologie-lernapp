import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChapterId } from '../model';
import { chapterById, chapters } from '../content';
import { studyPairs, type StudyPair } from '../content/studien';
import { useProgress } from '../../../lib/progress';
import { Rich } from './Rich';

/**
 * Studien-Memory: Studienkarten (Autor:innen + Jahr) mit der passenden Kernaussage verbinden.
 * «Verdeckt» = klassisches Memory (zwei Karten aufdecken), «Offen» = alle Karten sichtbar, Paare anklicken.
 */

type Kind = 's' | 'c';
interface Card {
  key: string;
  pair: StudyPair;
  kind: Kind;
}
type Mode = 'verdeckt' | 'offen';

const SIZES = [6, 8, 10] as const;
const FLIP_BACK_MS = 1500;
const bestFlag = (ch: string, size: number, mode: Mode) => `kog:memory:${mode}:${ch}:${size}`;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function deal(pool: StudyPair[], size: number): Card[] {
  const picked = shuffle(pool).slice(0, size);
  return shuffle(picked.flatMap((p) => [{ key: p.id + ':s', pair: p, kind: 's' as const }, { key: p.id + ':c', pair: p, kind: 'c' as const }]));
}

export function StudyMemory() {
  const { progress, setFlag } = useProgress();
  const [ch, setCh] = useState<ChapterId | 'alle'>('alle');
  const [size, setSize] = useState<number>(8);
  const [mode, setMode] = useState<Mode>('verdeckt');
  const [hints, setHints] = useState(false);

  const pool = useMemo(() => studyPairs.filter((p) => ch === 'alle' || p.ch === ch), [ch]);
  const n = Math.min(size, pool.length);

  const [deck, setDeck] = useState<Card[]>(() => deal(pool, n));
  const [up, setUp] = useState<number[]>([]);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState(false);
  const [moves, setMoves] = useState(0);
  const [errors, setErrors] = useState(0);
  const [last, setLast] = useState<StudyPair | null>(null);
  const [record, setRecord] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const clearTimer = () => window.clearTimeout(timer.current);
  useEffect(() => clearTimer, []);

  const newGame = (nextPool = pool, nextN = n) => {
    clearTimer();
    setDeck(deal(nextPool, nextN));
    setUp([]);
    setFound(new Set());
    setWrong(false);
    setMoves(0);
    setErrors(0);
    setLast(null);
    setRecord(false);
  };

  // Bei geänderten Einstellungen neu mischen
  useEffect(() => {
    newGame(pool, n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, n, mode]);

  const pairs = deck.length / 2;
  const done = pairs > 0 && found.size === pairs;
  const flagKey = bestFlag(ch, n, mode);
  const best = progress.flags[flagKey] ? Number(progress.flags[flagKey]) : null;

  const finish = (finalMoves: number) => {
    if (best === null || finalMoves < best) {
      setFlag(flagKey, String(finalMoves));
      setRecord(true);
    }
  };

  const click = (i: number) => {
    const card = deck[i];
    if (found.has(card.pair.id) || up.includes(i)) {
      // im offenen Modus: erneutes Klicken hebt die Auswahl auf
      if (mode === 'offen' && up.length === 1 && up[0] === i) setUp([]);
      return;
    }
    // Zwei falsche Karten liegen noch offen → sofort zudecken und mit der neuen Karte weitermachen
    if (up.length === 2) {
      clearTimer();
      setWrong(false);
      setUp([i]);
      return;
    }
    if (up.length === 0) {
      setUp([i]);
      return;
    }
    const first = deck[up[0]];
    const m = moves + 1;
    setMoves(m);
    if (first.pair.id === card.pair.id) {
      const next = new Set(found).add(card.pair.id);
      setFound(next);
      setUp([]);
      setLast(card.pair);
      if (next.size === pairs) finish(m);
    } else {
      setUp([up[0], i]);
      setWrong(true);
      // nur «echte» Fehlversuche zählen: Studie + falsche Aussage (zwei gleiche Kartentypen sind kein Zuordnungsfehler)
      if (first.kind !== card.kind) setErrors((e) => e + 1);
      timer.current = window.setTimeout(() => {
        setUp([]);
        setWrong(false);
      }, FLIP_BACK_MS);
    }
  };

  const roundPairs = useMemo(() => deck.filter((c) => c.kind === 's').map((c) => c.pair), [deck]);

  return (
    <div className="ew-panel">
      <h2>Studien-Memory</h2>
      <p className="muted">
        Finde zu jeder <strong>Studie</strong> die passende <strong>Kernaussage</strong>. Ein Paar besteht immer aus einer Studien- und einer Aussagekarte.{' '}
        {studyPairs.length} Studien aus allen Kapiteln, pro Runde zufällig gezogen.
      </p>

      <div className="ew-chiprow ew-filter">
        <button className={'ew-chipbtn' + (ch === 'alle' ? ' on' : '')} onClick={() => setCh('alle')}>
          Alle
        </button>
        {chapters.map((c) => (
          <button key={c.id} className={'ew-chipbtn' + (ch === c.id ? ' on' : '')} style={{ ['--ch' as string]: c.color }} onClick={() => setCh(c.id)}>
            <span className="ew-dot" /> {c.nr} {c.short}
          </button>
        ))}
      </div>

      <div className="ew-toolbar kg-mem-toolbar">
        <div className="ew-seg" role="radiogroup" aria-label="Spielart">
          {(['verdeckt', 'offen'] as Mode[]).map((m) => (
            <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
              {m === 'verdeckt' ? 'Memory (verdeckt)' : 'Offen zuordnen'}
            </button>
          ))}
        </div>
        <div className="ew-seg" role="radiogroup" aria-label="Anzahl Paare">
          {SIZES.map((s) => (
            <button key={s} role="radio" aria-checked={size === s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>
              {s} Paare
            </button>
          ))}
        </div>
        <label className="ew-check">
          <input type="checkbox" checked={hints} onChange={(e) => setHints(e.target.checked)} /> Stichwort auf Studienkarten
        </label>
      </div>

      <div className="kg-mem-status" aria-live="polite">
        <span>
          Paare <strong>{found.size}</strong>/{pairs}
        </span>
        <span>
          Züge <strong>{moves}</strong>
        </span>
        <span>
          Fehlzuordnungen <strong>{errors}</strong>
        </span>
        {best !== null && <span className="muted">Bestwert: {best} Züge</span>}
        <button className="btn ghost" onClick={() => newGame()}>
          Neu mischen
        </button>
      </div>

      <div className="kg-mem-grid">
        {deck.map((c, i) => {
          const isFound = found.has(c.pair.id);
          const isUp = mode === 'offen' || isFound || up.includes(i);
          const sel = up.includes(i);
          const color = chapterById[c.pair.ch].color;
          return (
            <button
              key={c.key}
              className={
                'kg-mem-card ' +
                c.kind +
                (isUp ? ' up' : '') +
                (isFound ? ' found' : '') +
                (sel ? ' sel' : '') +
                (sel && wrong ? ' bad' : '')
              }
              style={{ ['--ch' as string]: color }}
              onClick={() => click(i)}
              disabled={isFound}
              aria-label={isUp ? undefined : c.kind === 's' ? 'Verdeckte Studienkarte' : 'Verdeckte Aussagekarte'}
            >
              <span className="kg-mem-inner">
                <span className="kg-mem-face kg-mem-back" aria-hidden={isUp}>
                  <span className="kg-mem-mark">{c.kind === 's' ? '🔬' : '💬'}</span>
                  <span className="kg-mem-kind">{c.kind === 's' ? 'Studie' : 'Kernaussage'}</span>
                </span>
                <span className="kg-mem-face kg-mem-front" aria-hidden={!isUp}>
                  <span className="kg-mem-kind">{c.kind === 's' ? 'Studie' : 'Kernaussage'}</span>
                  {c.kind === 's' ? (
                    <>
                      <span className="kg-mem-study">{c.pair.study}</span>
                      {(hints || isFound) && <span className="kg-mem-hint">{c.pair.hint}</span>}
                    </>
                  ) : (
                    <span className="kg-mem-claim">
                      <Rich text={c.pair.claim} />
                    </span>
                  )}
                  {isFound && <span className="kg-mem-ok">✓</span>}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {last && !done && (
        <div className="kg-mem-last" style={{ ['--ch' as string]: chapterById[last.ch].color }}>
          <span className="ew-eyebrow">Gefunden · {chapterById[last.ch].short}</span>
          <p>
            <strong>{last.study}</strong> ({last.hint}): <Rich text={last.claim} /> <span className="muted small">({last.src})</span>
          </p>
        </div>
      )}

      {done && (
        <div className="kg-mem-done">
          <h3>{record ? '🏆 Neuer Bestwert!' : '🎉 Alle Paare gefunden!'}</h3>
          <p>
            {pairs} Paare in <strong>{moves} Zügen</strong> ({errors} Fehlzuordnungen
            {mode === 'verdeckt' ? `; Minimum wären ${pairs} Züge bei perfektem Gedächtnis` : ''}).
          </p>
          <div className="kg-mem-review">
            {roundPairs.map((p) => (
              <div key={p.id} className="kg-mem-row" style={{ ['--ch' as string]: chapterById[p.ch].color }}>
                <div>
                  <strong>{p.study}</strong>
                  <span className="muted small">
                    {' '}
                    · {p.hint} · {chapterById[p.ch].short}
                  </span>
                </div>
                <div>
                  <Rich text={p.claim} /> <span className="muted small">({p.src})</span>
                </div>
              </div>
            ))}
          </div>
          <button className="btn" onClick={() => newGame()}>
            Neue Runde
          </button>
        </div>
      )}
    </div>
  );
}
