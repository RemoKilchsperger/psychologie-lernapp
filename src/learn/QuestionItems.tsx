import { useState, type ComponentType } from 'react';
import { isKprim, kprimScore, type DeckChapter, type KprimQuestion, type MCQuestion, type QuizQuestion } from './types';
import { shuffle } from './srs';

type RichC = ComponentType<{ text: string }>;

const LETTERS = 'ABCDEFG';

/** Antwortoptionen bzw. Kprim-Aussagen mischen, damit die Position nichts verrät */
export function prepareQuestion(q: QuizQuestion): QuizQuestion {
  if (isKprim(q)) return { ...q, statements: shuffle(q.statements) };
  const opts = shuffle(q.options.map((text, i) => ({ text, ok: i === q.correct })));
  return { ...q, options: opts.map((o) => o.text), correct: opts.findIndex((o) => o.ok) };
}

/** Frage mit sofortiger Rückmeldung (Quiz, «Heute lernen») */
export function QuestionItem({ q, Rich, answered, onSubmit }: { q: QuizQuestion; Rich: RichC; answered: boolean; onSubmit: (pts: number) => void }) {
  return isKprim(q) ? (
    <KprimItem key={q.id} q={q} Rich={Rich} answered={answered} onSubmit={onSubmit} />
  ) : (
    <AItem key={q.id} q={q} Rich={Rich} answered={answered} onSubmit={onSubmit} />
  );
}

function AItem({ q, Rich, answered, onSubmit }: { q: MCQuestion; Rich: RichC; answered: boolean; onSubmit: (pts: number) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <>
      <div className="options">
        {q.options.map((o, i) => {
          let cls = 'option';
          if (picked !== null) {
            if (i === q.correct) cls += ' correct';
            else if (i === picked) cls += ' wrong';
          }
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
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="feedback">
          <strong>{picked === q.correct ? 'Richtig!' : 'Leider falsch.'}</strong> <Rich text={q.why} />
        </div>
      )}
    </>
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
  answer?: number | null | (boolean | null)[];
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
        <span className="ew-chip">{isKprim(q) ? 'Kprim' : 'A-Typ'}</span>
        {points !== undefined && <span className={'lr-pts' + (points === 1 ? ' ok' : points > 0 ? ' half' : ' bad')}>{points.toLocaleString('de-CH')} P.</span>}
      </div>
      <p>
        <strong>{q.q}</strong>
      </p>
      {isKprim(q) ? (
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
        </div>
      )}
    </div>
  );
}
