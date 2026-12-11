import { useState, type ComponentType } from 'react';
import {
  fmtNum,
  isKprim,
  isNum,
  kprimScore,
  numCorrect,
  parseNum,
  typeLabel,
  type DeckChapter,
  type KprimQuestion,
  type MCQuestion,
  type NumQuestion,
  type QuizQuestion,
} from './types';
import { shuffle } from './srs';

type RichC = ComponentType<{ text: string }>;

const LETTERS = 'ABCDEFG';
const KEINE = /^Keine der Antworten/;

/** Antwortoptionen bzw. Kprim-Aussagen mischen, damit die Position nichts verrät */
export function prepareQuestion(q: QuizQuestion): QuizQuestion {
  if (isNum(q)) return q;
  if (isKprim(q)) return { ...q, statements: shuffle(q.statements) };
  if (q.fixedOrder) return q;
  const all = q.options.map((text, i) => ({ text, ok: i === q.correct, why: q.optWhy?.[i] ?? '' }));
  // «Keine der Antworten ist richtig» bleibt wie in der Prüfung an letzter Stelle
  const last = all.filter((o) => KEINE.test(o.text));
  const opts = [...shuffle(all.filter((o) => !KEINE.test(o.text))), ...last];
  return {
    ...q,
    options: opts.map((o) => o.text),
    correct: opts.findIndex((o) => o.ok),
    ...(q.optWhy ? { optWhy: opts.map((o) => o.why) } : {}),
  };
}

/** Abbildung zur Frage, falls vorhanden (z. B. «Für was steht diese Abbildung?») */
export function QuestionImg({ q }: { q: QuizQuestion }) {
  if (isNum(q) || !q.img) return null;
  return (
    <figure className="lr-qimg">
      <img src={q.img.src} alt={q.img.alt} loading="lazy" />
    </figure>
  );
}

/** Frage mit sofortiger Rückmeldung (Quiz, «Heute lernen») */
export function QuestionItem({ q, Rich, answered, onSubmit }: { q: QuizQuestion; Rich: RichC; answered: boolean; onSubmit: (pts: number) => void }) {
  if (isNum(q)) return <NumItem key={q.id} q={q} Rich={Rich} answered={answered} onSubmit={onSubmit} />;
  return (
    <>
      <QuestionImg q={q} />
      {isKprim(q) ? (
        <KprimItem key={q.id} q={q} Rich={Rich} answered={answered} onSubmit={onSubmit} />
      ) : (
        <AItem key={q.id} q={q} Rich={Rich} answered={answered} onSubmit={onSubmit} />
      )}
    </>
  );
}

function AItem({ q, Rich, answered, onSubmit }: { q: MCQuestion; Rich: RichC; answered: boolean; onSubmit: (pts: number) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const shown = picked !== null;
  return (
    <>
      <div className="options">
        {q.options.map((o, i) => {
          let cls = 'option';
          if (shown) {
            if (i === q.correct) cls += ' correct';
            else if (i === picked) cls += ' wrong';
          }
          const note = shown && i !== q.correct ? q.optWhy?.[i] : '';
          return (
            <button
              key={i}
              className={cls}
              disabled={answered}
              onClick={() => {
                setPicked(i);
                onSubmit(i === q.correct ? 1 : 0);
              }}
            >
              <span className="ew-opt-letter">{LETTERS[i]}</span> {o}
              {note && (
                <span className={'lr-optwhy' + (i === picked ? ' mine' : '')}>
                  <Rich text={note} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      {shown && (
        <div className="feedback">
          <strong>{picked === q.correct ? 'Richtig!' : 'Leider falsch.'}</strong> <Rich text={q.why} />
        </div>
      )}
    </>
  );
}

/** Begründungen der falschen Optionen (Auswertungen) */
function OptionNotes({ q, Rich, mine }: { q: MCQuestion; Rich: RichC; mine?: number | null }) {
  if (!q.optWhy) return null;
  const rows = q.options.map((o, i) => ({ o, i, why: q.optWhy![i] })).filter((r) => r.i !== q.correct && r.why);
  if (!rows.length) return null;
  return (
    <details className="lr-optnotes" open={typeof mine === 'number' && mine !== q.correct}>
      <summary>Warum die anderen Antworten nicht stimmen</summary>
      <ul>
        {rows.map((r) => (
          <li key={r.i} className={r.i === mine ? 'bad' : ''}>
            <strong>{r.o}</strong> – <Rich text={r.why} />
          </li>
        ))}
      </ul>
    </details>
  );
}

function KprimItem({ q, Rich, answered, onSubmit }: { q: KprimQuestion; Rich: RichC; answered: boolean; onSubmit: (pts: number) => void }) {
  const [ans, setAns] = useState<(boolean | null)[]>(q.statements.map(() => null));
  const complete = ans.every((a) => a !== null);
  const nOk = q.statements.filter((s, i) => ans[i] === s.ok).length;
  return (
    <>
      <KprimRows q={q} Rich={Rich} value={ans} onChange={setAns} reveal={answered} />
      {!answered ? (
        <button className="btn lr-mt" disabled={!complete} onClick={() => onSubmit(kprimScore(nOk))}>
          Antwort prüfen
        </button>
      ) : (
        <div className="feedback">
          <strong>{nOk === 4 ? 'Alles richtig – 1 Punkt!' : nOk === 3 ? '3 von 4 richtig – ½ Punkt.' : `${nOk} von 4 richtig – 0 Punkte.`}</strong>
        </div>
      )}
    </>
  );
}

/** Datentabelle einer Rechenaufgabe */
export function NumData({ q }: { q: NumQuestion }) {
  if (!q.table) return null;
  return (
    <div className="ew-table-scroll lr-numdata">
      <table>
        <thead>
          <tr>
            {q.table.head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {q.table.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{typeof c === 'number' ? fmtNum(c) : c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Eingabefeld für eine Zahl (Quiz und Prüfung) */
export function NumInput({ q, value, onChange, onEnter, disabled }: { q: NumQuestion; value: string; onChange: (v: string) => void; onEnter?: () => void; disabled?: boolean }) {
  const invalid = value.trim() !== '' && parseNum(value) === null;
  return (
    <>
      <NumData q={q} />
      <div className="lr-num">
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className={'lr-num-input' + (invalid ? ' invalid' : '')}
          value={value}
          disabled={disabled}
          placeholder="Ergebnis"
          aria-label="Ergebnis"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onEnter?.()}
        />
        {q.unit && <span className="lr-num-unit">{q.unit}</span>}
      </div>
      <p className="muted small">{invalid ? 'Bitte nur eine Zahl eingeben (Komma oder Punkt).' : `Runde sinnvoll; akzeptiert wird ± ${fmtNum(q.tol)}.`}</p>
    </>
  );
}

/** Lösungsweg einer Rechenaufgabe */
export function NumSteps({ q, Rich }: { q: NumQuestion; Rich: RichC }) {
  return (
    <>
      <ol className="lr-steps">
        {q.steps.map((s, i) => (
          <li key={i}>
            <Rich text={s} />
          </li>
        ))}
      </ol>
      {q.why && (
        <p className="small">
          <Rich text={q.why} />
        </p>
      )}
    </>
  );
}

function NumItem({ q, Rich, answered, onSubmit }: { q: NumQuestion; Rich: RichC; answered: boolean; onSubmit: (pts: number) => void }) {
  const [val, setVal] = useState('');
  const ok = numCorrect(q, val);
  const check = () => parseNum(val) !== null && !answered && onSubmit(ok ? 1 : 0);
  return (
    <>
      <NumInput q={q} value={val} onChange={setVal} onEnter={check} disabled={answered} />
      {!answered ? (
        <button className="btn lr-mt" disabled={parseNum(val) === null} onClick={check}>
          Antwort prüfen
        </button>
      ) : (
        <div className="feedback">
          <strong>{ok ? 'Richtig!' : `Leider falsch – richtig ist ${fmtNum(q.answer)}${q.unit ? ' ' + q.unit : ''}.`}</strong>
          <NumSteps q={q} Rich={Rich} />
        </div>
      )}
    </>
  );
}

/** Kprim-Zeilen mit +/− Knöpfen; mit `reveal` werden Lösung und Begründung gezeigt */
export function KprimRows({
  q,
  Rich,
  value,
  onChange,
  reveal = false,
}: {
  q: KprimQuestion;
  Rich: RichC;
  value: (boolean | null)[];
  onChange?: (v: (boolean | null)[]) => void;
  reveal?: boolean;
}) {
  return (
    <>
      <p className="muted small">Beurteile jede Aussage als richtig (+) oder falsch (−).</p>
      <div className="lr-kprim">
        {q.statements.map((s, i) => {
          const res = reveal ? (value[i] === s.ok ? ' ok' : ' bad') : '';
          return (
            <div key={i} className={'lr-kprim-row' + res}>
              <span className="lr-kprim-text">
                {s.text}
                {reveal && (
                  <span className="lr-kprim-why">
                    <strong>{s.ok ? 'Richtig.' : 'Falsch.'}</strong> <Rich text={s.why} />
                  </span>
                )}
              </span>
              <span className="lr-kprim-btns">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    className={'lr-kprim-btn' + (value[i] === v ? ' on' : '')}
                    disabled={reveal || !onChange}
                    onClick={() => onChange?.(value.map((a, k) => (k === i ? (a === v ? null : v) : a)))}
                    aria-pressed={value[i] === v}
                    aria-label={v ? 'richtig' : 'falsch'}
                  >
                    {v ? '+' : '−'}
                  </button>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

/** A-Typ ohne Rückmeldung (Prüfungssimulation): Auswahl kann geändert werden */
export function AChoice({ q, value, onChange }: { q: MCQuestion; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <div className="options">
      {q.options.map((o, i) => (
        <button key={i} className={'option' + (value === i ? ' picked' : '')} aria-pressed={value === i} onClick={() => onChange(value === i ? null : i)}>
          <span className="ew-opt-letter">{LETTERS[i]}</span> {o}
        </button>
      ))}
    </div>
  );
}

/** Lösung einer Frage für Auswertungen; `answer` = eigene Antwort (Index bzw. Kprim-Werte) */
export function SolutionItem({
  q,
  ch,
  Rich,
  answer,
  points,
}: {
  q: QuizQuestion;
  ch?: DeckChapter;
  Rich: RichC;
  answer?: number | string | null | (boolean | null)[];
  points?: number;
}) {
  return (
    <div className="ew-review-item">
      <div className="ew-chiprow">
        {ch && (
          <span className="ew-chip" style={{ ['--ch' as string]: ch.color }}>
            {ch.short}
          </span>
        )}
        <span className="ew-chip">{typeLabel(q)}</span>
        {points !== undefined && <span className={'lr-pts' + (points === 1 ? ' ok' : points > 0 ? ' half' : ' bad')}>{points.toLocaleString('de-CH')} P.</span>}
      </div>
      <p>
        <strong>{q.q}</strong>
      </p>
      {isNum(q) ? (
        <div className="small lr-sol">
          <NumData q={q} />
          {typeof answer === 'string' && !numCorrect(q, answer) && <p className="bad">✗ Deine Antwort: {answer.trim() || 'nicht beantwortet'}</p>}
          <p className="ok">
            ✓ {fmtNum(q.answer)}
            {q.unit ? ' ' + q.unit : ''}
          </p>
          <NumSteps q={q} Rich={Rich} />
        </div>
      ) : isKprim(q) ? (
        <ul className="small lr-sol">
          {q.statements.map((s, i) => {
            const mine = Array.isArray(answer) ? answer[i] : undefined;
            return (
              <li key={s.text} className={mine === undefined || mine === null ? '' : mine === s.ok ? 'ok' : 'bad'}>
                <strong>{s.ok ? 'richtig' : 'falsch'}:</strong> {s.text}{' '}
                {mine !== undefined && <span className="lr-mine">(deine Antwort: {mine === null ? '–' : mine ? '+' : '−'})</span>}
                <span className="muted">
                  {' '}
                  – <Rich text={s.why} />
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="small lr-sol">
          {typeof answer === 'number' && answer !== q.correct && <p className="bad">✗ Deine Antwort: {q.options[answer]}</p>}
          {answer === null && <p className="bad">✗ Nicht beantwortet</p>}
          <p className="ok">
            ✓ {q.options[q.correct]}{' '}
            <span className="muted">
              – <Rich text={q.why} />
            </span>
          </p>
          <OptionNotes q={q} Rich={Rich} mine={typeof answer === 'number' ? answer : null} />
        </div>
      )}
    </div>
  );
}
