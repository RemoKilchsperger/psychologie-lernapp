import { Fragment, useEffect, useMemo, useState } from 'react';
import { useProgress } from '../../../lib/progress';
import { formatTime } from '../../../learn/parts';
import { withSubs } from '../components/Rich';
import { Formelsammlung } from '../components/Formelsammlung';
import { ExhibitView } from './Exhibits';
import { makeProbeExam } from './generate';
import { STATUS_LABEL, type ExamPart, type Item, type ProbeExam as Exam, type Status } from './model';
import { pts, scoreExam, scoreItem, type Answer, type Answers, type AssumeSlot, type Checks } from './scoring';

const HISTORY_KEY = 'qm-probe';
const STORE_KEY = 'qm-probe-run-v1';
const LETTERS = 'ABCDEFGH';
const STATUSES: Status[] = ['erfuellt', 'nicht', 'unklar'];

interface Run {
  exam: Exam;
  answers: Answers;
  checks: Checks;
  startedAt: number;
  /** Zeitlimit in Sekunden, null = ohne Zeitlimit */
  seconds: number | null;
  phase: 'run' | 'review';
  usedSeconds?: number;
  timeUp?: boolean;
  saved?: boolean;
}

function loadRun(): Run | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Run) : null;
  } catch {
    return null;
  }
}

const itemsOf = (p: ExamPart) => p.body.filter((s): s is Item => typeof s !== 'string');
const fmtAnswer = (v: number) => String(Math.round(v * 1000) / 1000).replace('.', ',');

/**
 * Probeprüfung QM I im Aufbau der echten Probeprüfung: 4 Aufgaben mit 33 Punkten, Fälle mit
 * SPSS-Output, Lückentexte und offene Antworten. Zahlen und Fälle werden jedes Mal neu erzeugt.
 * Offene Antworten werden nach der Abgabe anhand eines Bewertungsrasters selbst bewertet.
 */
export function ProbeExam({ onQuick }: { onQuick?: () => void }) {
  const { progress, recordExam } = useProgress();
  const [run, setRun] = useState<Run | null>(loadRun);
  const history = progress.exams[HISTORY_KEY] ?? [];

  useEffect(() => {
    if (run) localStorage.setItem(STORE_KEY, JSON.stringify(run));
    else localStorage.removeItem(STORE_KEY);
  }, [run]);

  const start = (minutes: number | null) => {
    setRun({ exam: makeProbeExam(), answers: {}, checks: {}, startedAt: Date.now(), seconds: minutes == null ? null : minutes * 60, phase: 'run' });
    window.scrollTo({ top: 0 });
  };

  const submit = (timeUp: boolean) => {
    if (!run) return;
    const used = (Date.now() - run.startedAt) / 1000;
    setRun({ ...run, phase: 'review', usedSeconds: run.seconds == null ? used : Math.min(run.seconds, used), timeUp });
    window.scrollTo({ top: 0 });
  };

  const save = () => {
    if (!run) return;
    const s = scoreExam(run.exam, run.answers, run.checks);
    recordExam(HISTORY_KEY, { at: new Date().toISOString(), score: s.total / s.max, questions: s.max, seconds: Math.round(run.usedSeconds ?? 0) });
    setRun({ ...run, saved: true });
  };

  if (!run) return <Setup history={history} onStart={start} onQuick={onQuick} />;
  return <Paper run={run} setRun={setRun} onSubmit={submit} onSave={save} onClose={() => setRun(null)} />;
}

function Setup({
  history,
  onStart,
  onQuick,
}: {
  history: { at: string; score: number; questions: number; seconds: number }[];
  onStart: (minutes: number | null) => void;
  onQuick?: () => void;
}) {
  const [minutes, setMinutes] = useState<number | null>(90);
  return (
    <div className="ew-panel">
      <h2>Probeprüfung</h2>
      <p className="muted">
        Aufgebaut wie die Probeprüfung QM I: vier Aufgaben, die das <strong>Anwenden</strong> prüfen – SPSS-Output lesen, Zusammenhänge interpretieren,
        Lückentexte ergänzen und Aussagen begründen. Fälle und Zahlen sind bei jedem Start neu.
      </p>
      <ol className="pe-overview">
        <li>
          <strong>Interpretation</strong> – vier Multiple-Choice-Fragen zu Korrelationen <span className="muted">(4 P.)</span>
        </li>
        <li>
          <strong>Korrelationsfall</strong> – Streudiagramm und SPSS-Output, Fragen zu Linearität, r, Kausalität und Skalenniveau <span className="muted">(8 P.)</span>
        </li>
        <li>
          <strong>Ergebnistabelle lesen</strong> – Lückentext zu Skalenniveaus, Lage- und Streuungsmassen und Korrelationen <span className="muted">(8 P.)</span>
        </li>
        <li>
          <strong>Multiple Regression</strong> – Voraussetzungen beurteilen, SPSS-Output interpretieren, Gleichung aufstellen und vorhersagen{' '}
          <span className="muted">(13 P.)</span>
        </li>
      </ol>
      <p className="lr-examinfo small">
        <strong>Echte Prüfung:</strong> 11.01.2027, Gruppenprüfung, open book, 33 Punkte. Die Dauer steht nicht in der Vorlage – 90 Minuten sind geschätzt. Die
        Formelsammlung ist während der Prüfung offen verfügbar.
      </p>

      <h3 className="lr-h3">Zeit</h3>
      <div className="ew-seg" role="radiogroup" aria-label="Zeitlimit">
        {[60, 90, 120, null].map((m) => (
          <button key={String(m)} role="radio" aria-checked={minutes === m} className={minutes === m ? 'on' : ''} onClick={() => setMinutes(m)}>
            {m == null ? 'ohne Zeitlimit' : `${m} min`}
          </button>
        ))}
      </div>

      <div className="ew-quiz-start">
        <span>
          <strong>4 Aufgaben</strong> · <strong>33 Punkte</strong> · {minutes == null ? 'ohne Zeitlimit' : <strong>{minutes} Minuten</strong>}
        </span>
        <button className="btn" onClick={() => onStart(minutes)}>
          Probeprüfung starten
        </button>
      </div>

      {onQuick && (
        <p className="muted small lr-mt">
          Lieber kurz?{' '}
          <button className="ew-link" onClick={onQuick}>
            Kurzprüfung aus dem Fragenpool (Einzelfragen mit Zeitlimit)
          </button>
        </p>
      )}

      {history.length > 0 && (
        <>
          <h3 className="lr-h3">Bisherige Probeprüfungen</h3>
          <div className="lr-history">
            {history
              .slice(-8)
              .reverse()
              .map((h) => (
                <div key={h.at} className="lr-history-row">
                  <span className="muted small">{new Date(h.at).toLocaleDateString('de-CH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="ew-mini-bar">
                    <span className="ok" style={{ width: `${h.score * 100}%` }} />
                  </span>
                  <strong>
                    {pts(h.score * h.questions)} / {h.questions} P.
                  </strong>
                  <span className="muted small">{formatTime(h.seconds)}</span>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}

function Paper({
  run,
  setRun,
  onSubmit,
  onSave,
  onClose,
}: {
  run: Run;
  setRun: (r: Run) => void;
  onSubmit: (timeUp: boolean) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  const review = run.phase === 'review';
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState(false);
  const score = useMemo(() => scoreExam(run.exam, run.answers, run.checks), [run]);
  const elapsed = (now - run.startedAt) / 1000;
  const left = run.seconds == null ? null : run.seconds - elapsed;

  useEffect(() => {
    if (review) return;
    const t = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(t);
  }, [review]);

  useEffect(() => {
    if (!review && left != null && left <= 0) onSubmit(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left != null && left <= 0]);

  const setAnswer = (id: string, a: Answer) => setRun({ ...run, answers: { ...run.answers, [id]: a } });
  const setChecks = (id: string, c: boolean[]) => setRun({ ...run, checks: { ...run.checks, [id]: c } });
  const openItems = run.exam.aufgaben.flatMap((a) => a.parts.flatMap(itemsOf)).filter((i) => i.kind === 'open');
  const openPending = openItems.filter((i) => !run.checks[i.id]).length;

  return (
    <div className="ew-panel lr-exam pe">
      {!review ? (
        <div className="lr-exam-top pe-sticky">
          <span className={'lr-timer' + (left != null && left < 300 ? ' low' : '')} role="timer" aria-live="off">
            ⏱ {left == null ? formatTime(elapsed) : formatTime(left)}
          </span>
          <span className="muted small">
            {score.answered} / {score.count} Felder ausgefüllt
          </span>
          <button className="btn small" onClick={() => setConfirm(true)}>
            Abgeben
          </button>
        </div>
      ) : (
        <ResultHead run={run} score={score} openPending={openPending} onSave={onSave} onClose={onClose} />
      )}

      {confirm && !review && (
        <div className="lr-confirm">
          <p>
            <strong>Probeprüfung abgeben?</strong>{' '}
            {score.answered < score.count ? `${score.count - score.answered} Felder sind noch leer.` : 'Alle Felder sind ausgefüllt.'} Danach siehst du die
            Lösungen und bewertest deine offenen Antworten selbst.
          </p>
          <div className="ew-chiprow">
            <button className="btn" onClick={() => onSubmit(false)}>
              Ja, abgeben
            </button>
            <button className="btn ghost" onClick={() => setConfirm(false)}>
              Weiter bearbeiten
            </button>
          </div>
        </div>
      )}

      <details className="lr-aid">
        <summary>Formelsammlung (open book)</summary>
        <Formelsammlung />
      </details>

      {run.exam.aufgaben.map((au, ai) => {
        const auScore = score.perAufgabe[ai];
        return (
          <section key={au.nr} className="pe-aufgabe">
            <h3 className="pe-aufgabe-title">
              Aufgabe {au.nr}: {au.title}
              <span className="pe-points">{review ? `${pts(auScore.points)} / ${au.points} P.` : `${au.points} Punkte`}</span>
            </h3>
            {au.intro && <p>{withSubs(au.intro)}</p>}
            {au.exhibits?.map((ex, i) => <ExhibitView key={i} ex={ex} />)}
            {au.parts.map((p) => (
              <Part
                key={p.nr}
                part={p}
                showNr={au.parts.length > 1}
                answers={run.answers}
                checks={run.checks}
                review={review}
                onAnswer={setAnswer}
                onChecks={setChecks}
              />
            ))}
          </section>
        );
      })}

      {!review && (
        <div className="ew-chiprow lr-mt">
          <button
            className="btn"
            onClick={() => {
              setConfirm(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Zur Abgabe
          </button>
        </div>
      )}
      {review && (
        <div className="ew-chiprow lr-mt">
          {!run.saved && (
            <button className="btn" onClick={onSave}>
              Ergebnis speichern
            </button>
          )}
          <button className="btn ghost" onClick={onClose}>
            Zurück zur Übersicht
          </button>
        </div>
      )}
    </div>
  );
}

function ResultHead({
  run,
  score,
  openPending,
  onSave,
  onClose,
}: {
  run: Run;
  score: ReturnType<typeof scoreExam>;
  openPending: number;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <div className="pe-result">
      <h2>Auswertung</h2>
      {run.timeUp && <p className="lr-examinfo small">Die Zeit ist abgelaufen – die Prüfung wurde automatisch abgegeben.</p>}
      <div className="ew-result">
        <div className="ew-result-big">
          {pts(score.total)} / {score.max}
        </div>
        <p>
          Punkte · Zeit {formatTime(run.usedSeconds ?? 0)}
          {run.seconds != null && ` von ${formatTime(run.seconds)}`}
        </p>
      </div>
      <div className="lr-chapter-results">
        {score.perAufgabe.map((a) => (
          <div key={a.nr} className="lr-history-row">
            <span>
              Aufgabe {a.nr} · {a.title}
            </span>
            <span className="ew-mini-bar">
              <span className="ok" style={{ width: `${(a.points / a.max) * 100}%` }} />
            </span>
            <strong>
              {pts(a.points)} / {a.max} P.
            </strong>
          </div>
        ))}
      </div>
      {openPending > 0 ? (
        <p className="lr-examinfo small">
          <strong>Noch {openPending} offene Antworten selbst bewerten:</strong> Vergleiche sie unten mit der Musterlösung und hake an, was deine Antwort
          enthält. Die Punkte zählen sofort mit.
        </p>
      ) : (
        <p className="muted small">Alle offenen Antworten sind bewertet.</p>
      )}
      <div className="ew-chiprow">
        {run.saved ? (
          <span className="muted small">✓ Ergebnis gespeichert</span>
        ) : (
          <button className="btn" onClick={onSave}>
            Ergebnis speichern
          </button>
        )}
        <button className="btn ghost" onClick={onClose}>
          Zurück zur Übersicht
        </button>
      </div>
    </div>
  );
}

function Part({
  part,
  showNr,
  answers,
  checks,
  review,
  onAnswer,
  onChecks,
}: {
  part: ExamPart;
  showNr: boolean;
  answers: Answers;
  checks: Checks;
  review: boolean;
  onAnswer: (id: string, a: Answer) => void;
  onChecks: (id: string, c: boolean[]) => void;
}) {
  const items = itemsOf(part);
  // in der Auswertung erhalten Lücken eine Nummer, die Lösungen stehen gesammelt darunter
  const solved: Item[] = items.filter((i) => i.kind === 'num' || i.kind === 'select');
  const noteNr = (it: Item) => solved.indexOf(it) + 1;
  const partMax = items.reduce((s, i) => s + i.points, 0);
  const partPts = items.reduce((s, i) => s + scoreItem(i, answers[i.id], checks[i.id]), 0);

  const field = (it: Item, inline: boolean) => (
    <Field
      key={it.id}
      item={it}
      value={answers[it.id]}
      checks={checks[it.id]}
      review={review}
      inline={inline}
      note={noteNr(it)}
      onChange={(a) => onAnswer(it.id, a)}
      onChecks={(c) => onChecks(it.id, c)}
    />
  );

  return (
    <div className="pe-part">
      <p className="pe-prompt">
        {showNr && <strong className="pe-nr">{part.nr}</strong>} {withSubs(part.prompt)}{' '}
        <span className="pe-points-sm">{review ? `${pts(partPts)} / ${pts(partMax)} P.` : `${pts(partMax)} P.`}</span>
      </p>
      {part.exhibits?.map((ex, i) => <ExhibitView key={i} ex={ex} />)}
      {part.cloze || part.body.some((s) => typeof s === 'string') ? (
        <div className="pe-cloze">
          {part.body.map((s, i) => (typeof s === 'string' ? <Fragment key={i}>{withSubs(s, `c${i}`)}</Fragment> : field(s, s.kind !== 'open')))}
        </div>
      ) : (
        part.body.map((s, i) => (typeof s === 'string' ? <p key={i}>{withSubs(s, `c${i}`)}</p> : field(s, false)))
      )}
      {review && solved.length > 0 && (
        <ol className="pe-solutions">
          {solved.map((it) => {
            const p = scoreItem(it, answers[it.id]);
            return (
              <li key={it.id} className={p > 0 ? 'ok' : 'bad'}>
                <span className="pe-mark">{p > 0 ? '✓' : '✗'}</span> <strong>{solutionText(it)}</strong>
                {'why' in it && it.why && <span className="muted"> – {withSubs(it.why)}</span>}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function solutionText(it: Item): string {
  if (it.kind === 'num') return [it.answer, ...(it.alt ?? [])].filter((v, i, a) => a.indexOf(v) === i).map(fmtAnswer).join(' oder ');
  if (it.kind === 'select') return it.accept.map((i) => it.options[i]).join(' oder ');
  return '';
}

function Field({
  item,
  value,
  checks,
  review,
  inline,
  note,
  onChange,
  onChecks,
}: {
  item: Item;
  value: Answer;
  checks?: boolean[];
  review: boolean;
  inline: boolean;
  note: number;
  onChange: (a: Answer) => void;
  onChecks: (c: boolean[]) => void;
}) {
  const got = scoreItem(item, value, checks);
  const state = review ? (got >= item.points - 1e-9 ? ' ok' : got > 0 ? ' half' : ' bad') : '';

  if (item.kind === 'select') {
    const v = typeof value === 'number' ? value : -1;
    return (
      <span className={'pe-inline' + state}>
        <select className="pe-select" value={v} disabled={review} onChange={(e) => onChange(Number(e.target.value) < 0 ? undefined : Number(e.target.value))} aria-label={`Lücke ${note}`}>
          <option value={-1}>…</option>
          {item.options.map((o, i) => (
            <option key={i} value={i}>
              {o}
            </option>
          ))}
        </select>
        {review && <sup className="pe-note">{note}</sup>}
      </span>
    );
  }

  if (item.kind === 'num') {
    return (
      <span className={'pe-inline' + state}>
        <input
          className={'pe-num' + (inline ? '' : ' block')}
          inputMode="decimal"
          value={typeof value === 'string' ? value : ''}
          readOnly={review}
          placeholder="Zahl"
          aria-label={`Lücke ${note}`}
          onChange={(e) => onChange(e.target.value)}
        />
        {review && <sup className="pe-note">{note}</sup>}
      </span>
    );
  }

  if (item.kind === 'mc') {
    return (
      <div className="options">
        {item.options.map((o, i) => {
          let cls = 'option';
          if (review) {
            if (i === item.correct) cls += ' correct';
            else if (i === value) cls += ' wrong';
          } else if (value === i) cls += ' picked';
          return (
            <button key={i} className={cls} disabled={review} aria-pressed={value === i} onClick={() => onChange(value === i ? undefined : i)}>
              <span className="ew-opt-letter">{LETTERS[i]}</span> {withSubs(o)}
            </button>
          );
        })}
        {review && (
          <div className="feedback">
            <strong>{got > 0 ? 'Richtig.' : value == null ? 'Nicht beantwortet.' : 'Leider falsch.'}</strong> {withSubs(item.why)}
          </div>
        )}
      </div>
    );
  }

  if (item.kind === 'open') {
    const c = checks ?? item.criteria.map(() => false);
    return (
      <div className={'pe-open' + state}>
        <textarea
          value={typeof value === 'string' ? value : ''}
          readOnly={review}
          rows={3}
          placeholder="Antwort in eigenen Worten"
          aria-label="Offene Antwort"
          onChange={(e) => onChange(e.target.value)}
        />
        {review && (
          <div className="pe-rubric">
            <div className="pe-model">
              <strong>Musterlösung:</strong> {withSubs(item.model)}
            </div>
            <div className="pe-rubric-head">
              Selbstbewertung – was enthält deine Antwort? <span className="muted">({pts(got)} / {pts(item.points)} P.)</span>
            </div>
            {item.criteria.map((cr, i) => (
              <label key={i} className="pe-check">
                <input
                  type="checkbox"
                  checked={!!c[i]}
                  onChange={(e) => onChecks(c.map((x, k) => (k === i ? e.target.checked : !!x)))}
                />
                <span>
                  {withSubs(cr.text)} <span className="muted">({pts(cr.points)} P.)</span>
                </span>
              </label>
            ))}
            {!checks && (
              <button className="ew-link small" onClick={() => onChecks(item.criteria.map(() => false))}>
                Nichts davon enthalten (0 Punkte)
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // assume: Voraussetzungen wählen und beurteilen
  const slots: AssumeSlot[] = Array.isArray(value) ? value : Array.from({ length: item.slots }, () => ({ pick: null, status: null }));
  const setSlot = (k: number, s: AssumeSlot) => onChange(slots.map((x, i) => (i === k ? s : x)));
  const seen = new Set<number>();
  return (
    <div className="pe-assume">
      {slots.map((s, k) => {
        const opt = s.pick != null ? item.options[s.pick] : null;
        const dup = s.pick != null && seen.has(s.pick);
        if (s.pick != null) seen.add(s.pick);
        const rowState = !review ? '' : !opt || dup || opt.status == null ? ' bad' : s.status === opt.status ? ' ok' : ' half';
        return (
          <div key={k} className={'pe-assume-row' + rowState}>
            <span className="pe-nr">{k + 1}.</span>
            <select
              className="pe-select"
              value={s.pick ?? -1}
              disabled={review}
              aria-label={`Voraussetzung ${k + 1}`}
              onChange={(e) => setSlot(k, { ...s, pick: Number(e.target.value) < 0 ? null : Number(e.target.value) })}
            >
              <option value={-1}>– Voraussetzung wählen –</option>
              {item.options.map((o, i) => (
                <option key={i} value={i}>
                  {o.text}
                </option>
              ))}
            </select>
            <div className="ew-seg pe-status" role="radiogroup" aria-label={`Beurteilung ${k + 1}`}>
              {STATUSES.map((st) => (
                <button
                  key={st}
                  role="radio"
                  aria-checked={s.status === st}
                  className={s.status === st ? 'on' : ''}
                  disabled={review}
                  onClick={() => setSlot(k, { ...s, status: s.status === st ? null : st })}
                >
                  {STATUS_LABEL[st]}
                </button>
              ))}
            </div>
            {review && (
              <div className="pe-assume-why small">
                {!opt
                  ? 'Keine Voraussetzung gewählt.'
                  : dup
                    ? 'Doppelt genannt – zählt nur einmal.'
                    : opt.status == null
                      ? `Keine Voraussetzung der Regression. ${opt.why}`
                      : `${s.status === opt.status ? '✓' : `Richtig wäre: ${STATUS_LABEL[opt.status]}.`} ${opt.why}`}
              </div>
            )}
          </div>
        );
      })}
      {review && (
        <div className="pe-model">
          <strong>Alle relevanten Voraussetzungen:</strong>
          <ul>
            {item.options
              .filter((o) => o.status)
              .map((o) => (
                <li key={o.text}>
                  {o.text}: <strong>{STATUS_LABEL[o.status!]}</strong> – {o.why}
                </li>
              ))}
          </ul>
          <span className="muted small">Pro Voraussetzung 1 Punkt mit richtiger Beurteilung, ½ Punkt bei falscher Beurteilung.</span>
        </div>
      )}
      {!review && <span className="muted small">Wähle vier verschiedene Voraussetzungen und beurteile jede anhand der Angaben oben.</span>}
    </div>
  );
}
