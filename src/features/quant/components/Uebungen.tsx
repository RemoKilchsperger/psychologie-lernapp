import { useMemo, useState } from 'react';
import type { ChapterId } from '../model';
import { chapterById, chapters } from '../content';
import { generators, type Task } from '../content/generators';
import { f, num } from '../stats';
import { Rich } from './Rich';

type Answer = string | number | null;

/**
 * Übungsgenerator: unbegrenzt neue Rechen- und Interpretationsaufgaben mit zufälligen Zahlen,
 * Teilaufgaben einzeln geprüft, danach vollständiger Lösungsweg.
 */
export function Uebungen({ initialChapter }: { initialChapter?: ChapterId }) {
  const [ch, setCh] = useState<ChapterId | 'alle'>(initialChapter ?? 'alle');
  const [genId, setGenId] = useState<string | 'mix'>('mix');
  const [seed, setSeed] = useState(0);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const pool = generators.filter((g) => ch === 'alle' || g.ch === ch);
  const chaptersWithGens = chapters.filter((c) => generators.some((g) => g.ch === c.id));

  const task = useMemo<Task>(() => {
    const candidates = genId === 'mix' ? pool : pool.filter((g) => g.id === genId);
    const g = candidates[Math.floor(Math.random() * candidates.length)] ?? generators[0];
    return g.make();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, genId, ch]);

  return (
    <div className="ew-panel">
      <h2>Übungen: Anwenden mit immer neuen Zahlen</h2>
      <p className="muted">
        Jede Aufgabe wird zufällig erzeugt – du kannst also beliebig oft üben. Rechne mit Taschenrechner und Formelsammlung (wie in der Open-Book-Prüfung), gib deine
        Ergebnisse ein und vergleiche danach mit dem Lösungsweg. Rundungsabweichungen werden toleriert.
      </p>

      <div className="ew-chiprow ew-filter">
        <button
          className={'ew-chipbtn' + (ch === 'alle' ? ' on' : '')}
          onClick={() => {
            setCh('alle');
            setGenId('mix');
          }}
        >
          Alle Themen
        </button>
        {chaptersWithGens.map((c) => (
          <button
            key={c.id}
            className={'ew-chipbtn' + (ch === c.id ? ' on' : '')}
            style={{ ['--ch' as string]: c.color }}
            onClick={() => {
              setCh(c.id);
              setGenId('mix');
            }}
          >
            <span className="ew-dot" /> {c.nr} {c.short}
          </button>
        ))}
      </div>
      <div className="ew-chiprow ew-filter">
        <button className={'ew-chipbtn' + (genId === 'mix' ? ' on' : '')} onClick={() => setGenId('mix')}>
          gemischt
        </button>
        {pool.map((g) => (
          <button key={g.id} className={'ew-chipbtn' + (genId === g.id ? ' on' : '')} onClick={() => setGenId(g.id)}>
            {g.title}
          </button>
        ))}
      </div>

      {score.total > 0 && (
        <p className="muted small">
          Diese Sitzung: {score.ok} von {score.total} Teilaufgaben richtig
        </p>
      )}

      <TaskView
        key={seed + task.prompt}
        task={task}
        onChecked={(ok, total) => setScore((s) => ({ ok: s.ok + ok, total: s.total + total }))}
        onNext={() => setSeed((s) => s + 1)}
      />
    </div>
  );
}

function TaskView({ task, onChecked, onNext }: { task: Task; onChecked: (ok: number, total: number) => void; onNext: () => void }) {
  const [answers, setAnswers] = useState<Answer[]>(task.parts.map((p) => (p.kind === 'num' ? '' : null)));
  const [checked, setChecked] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const ch = chapterById[task.ch];

  const correct = task.parts.map((p, i) => {
    const a = answers[i];
    if (p.kind === 'num') {
      const v = typeof a === 'string' ? num(a) : null;
      return v !== null && Math.abs(v - p.answer) <= p.tol + 1e-9;
    }
    return a === p.correct;
  });
  const complete = task.parts.every((p, i) => (p.kind === 'num' ? typeof answers[i] === 'string' && num(answers[i] as string) !== null : answers[i] !== null));

  const check = () => {
    setChecked(true);
    onChecked(correct.filter(Boolean).length, task.parts.length);
  };

  return (
    <article className="qm-task" style={{ ['--ch' as string]: ch.color }}>
      <header className="ew-chiprow">
        <span className="ew-chip" style={{ ['--ch' as string]: ch.color }}>
          {ch.short}
        </span>
        <strong>{task.title}</strong>
      </header>
      <p className="qm-task-prompt">
        <Rich text={task.prompt} />
      </p>
      {task.table && (
        <div className="ew-table-scroll lr-numdata">
          <table>
            <thead>
              <tr>
                {task.table.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {task.table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{typeof c === 'number' ? f(c, 2) : c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ol className="qm-parts">
        {task.parts.map((p, i) => {
          const state = checked ? (correct[i] ? ' ok' : ' bad') : '';
          return (
            <li key={i} className={'qm-part' + state}>
              <span className="qm-part-label">
                <Rich text={p.label} />
              </span>
              {p.kind === 'num' ? (
                <span className="qm-part-input">
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    className="lr-num-input"
                    value={answers[i] as string}
                    disabled={checked}
                    aria-label={p.label}
                    onChange={(e) => setAnswers(answers.map((a, k) => (k === i ? e.target.value : a)))}
                    onKeyDown={(e) => e.key === 'Enter' && complete && !checked && check()}
                  />
                  {p.unit && <span className="lr-num-unit">{p.unit}</span>}
                  {checked && !correct[i] && (
                    <span className="qm-sol">
                      richtig: {f(p.answer, 3)}
                      {p.unit ? ' ' + p.unit : ''}
                    </span>
                  )}
                  {checked && correct[i] && <span className="qm-sol ok">✓</span>}
                </span>
              ) : (
                <span className="qm-choices">
                  {p.options.map((o, k) => {
                    let cls = 'option';
                    if (checked) {
                      if (k === p.correct) cls += ' correct';
                      else if (k === answers[i]) cls += ' wrong';
                    } else if (answers[i] === k) cls += ' picked';
                    return (
                      <button key={k} className={cls} disabled={checked} aria-pressed={answers[i] === k} onClick={() => setAnswers(answers.map((a, j) => (j === i ? k : a)))}>
                        <Rich text={o} />
                      </button>
                    );
                  })}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="ew-chiprow">
        {!checked ? (
          <>
            <button className="btn" disabled={!complete} onClick={check}>
              Prüfen
            </button>
            <button className="btn ghost" onClick={() => setShowSteps(!showSteps)}>
              {showSteps ? 'Lösungsweg verbergen' : 'Lösungsweg zeigen'}
            </button>
          </>
        ) : (
          <button className="btn" onClick={onNext} autoFocus>
            Neue Aufgabe
          </button>
        )}
        {!checked && (
          <button className="ew-link" onClick={onNext}>
            überspringen
          </button>
        )}
      </div>

      {(checked || showSteps) && (
        <div className="qm-steps">
          <div className="ew-label">Lösungsweg</div>
          <ol className="qm-solution">
            {task.steps.map((s, i) => (
              <li key={i}>
                <Rich text={s} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
}
