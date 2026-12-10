import { useEffect, useMemo, useState } from 'react';
import { useProgress } from '../lib/progress';
import { chapterMap, isA, isKprim, isNum, isOldExam, kprimScore, numCorrect, questionKey, typeLabel, type Deck, type ExamPreset, type QuizQuestion } from './types';
import { shuffle } from './srs';
import { AChoice, KprimRows, NumInput, prepareQuestion, QuestionImg, SolutionItem } from './QuestionItems';
import { formatTime } from './parts';
import './learn.css';

type Answer = number | string | null | (boolean | null)[];

interface Exam {
  qs: QuizQuestion[];
  answers: Answer[];
  marked: boolean[];
  startedAt: number;
  seconds: number;
}

interface Finished {
  exam: Exam;
  points: number[];
  usedSeconds: number;
  timeUp: boolean;
}

function emptyAnswer(q: QuizQuestion): Answer {
  return isKprim(q) ? q.statements.map(() => null) : isNum(q) ? '' : null;
}

function isAnswered(a: Answer) {
  if (typeof a === 'string') return a.trim() !== '';
  return Array.isArray(a) ? a.every((v) => v !== null) : a !== null;
}

/** Wurde die Frage überhaupt bearbeitet? */
function isTouched(a: Answer) {
  if (typeof a === 'string') return a.trim() !== '';
  return Array.isArray(a) ? a.some((v) => v !== null) : a !== null;
}

function pointsFor(q: QuizQuestion, a: Answer): number {
  if (isKprim(q)) {
    const arr = Array.isArray(a) ? a : [];
    return kprimScore(q.statements.filter((s, i) => arr[i] === s.ok).length);
  }
  if (isNum(q)) return typeof a === 'string' && numCorrect(q, a) ? 1 : 0;
  return a === q.correct ? 1 : 0;
}

/**
 * Prüfungsbogen nach dem Vorbild einer Altprüfung: Kapitel gleichmässig abdecken, Fragen im Stil der
 * Altprüfungen bevorzugen, im Bogen zuerst alle A-Fragen, dann alle Kprim-Fragen, je in Kapitelreihenfolge.
 */
export function buildPresetExam(deck: Deck, p: ExamPreset): QuizQuestion[] {
  const chIds = p.chapters ?? deck.chapters.map((c) => c.id);
  const order = new Map(deck.chapters.map((c, i) => [c.id, i]));
  const pick = (ofType: (q: QuizQuestion) => boolean, k: number) => {
    const pool = deck.quiz.filter((q) => chIds.includes(q.ch) && ofType(q));
    // pop() nimmt von hinten: Altprüfungs-Fragen ans Ende, damit sie zuerst gezogen werden
    const stacks = shuffle(chIds).map((id) => {
      const qs = pool.filter((q) => q.ch === id);
      return [...shuffle(qs.filter((q) => !isOldExam(q))), ...shuffle(qs.filter(isOldExam))];
    });
    const out: QuizQuestion[] = [];
    while (out.length < k && stacks.some((s) => s.length)) {
      for (const s of stacks) if (s.length && out.length < k) out.push(s.pop()!);
    }
    return out.sort((a, b) => (order.get(a.ch) ?? 0) - (order.get(b.ch) ?? 0));
  };
  return [...pick(isA, p.a), ...pick(isKprim, p.kprim)].map(prepareQuestion);
}

/**
 * Prüfungssimulation: Fragen aus allen (oder ausgewählten) Kapiteln, Zeitlimit wie in der echten
 * Prüfung, keine Rückmeldung während der Prüfung, Antworten bis zur Abgabe änderbar.
 * Danach Auswertung nach Kapiteln; alle Antworten fliessen in die Lernkartei.
 */
export function ExamSim({ deck, onFinish }: { deck: Deck; onFinish?: (score: number) => void }) {
  const { progress, reviewMany, recordExam } = useProgress();
  const [exam, setExam] = useState<Exam | null>(null);
  const [result, setResult] = useState<Finished | null>(null);
  const history = progress.exams[deck.id] ?? [];

  const submit = (e: Exam, timeUp: boolean) => {
    const points = e.qs.map((q, i) => pointsFor(q, e.answers[i]));
    const usedSeconds = Math.min(e.seconds, (Date.now() - e.startedAt) / 1000);
    const score = points.reduce((a, b) => a + b, 0) / e.qs.length;
    // nur bearbeitete Fragen in die Lernkartei: nicht angefasste (z. B. bei früher Abgabe) bleiben unverändert
    const touched = e.qs.map((q, i) => ({ q, i })).filter(({ i }) => isTouched(e.answers[i]));
    reviewMany(touched.map(({ q, i }) => ({ key: questionKey(deck, q.id), ok: points[i] === 1, flag: points[i] === 1 ? 'ok' : 'wrong' })));
    recordExam(deck.id, { at: new Date().toISOString(), score, questions: e.qs.length, seconds: Math.round(usedSeconds) });
    onFinish?.(score);
    setResult({ exam: e, points, usedSeconds, timeUp });
    setExam(null);
    window.scrollTo({ top: 0 });
  };

  if (result) return <ExamResult deck={deck} result={result} onBack={() => setResult(null)} />;
  if (exam) return <ExamRunner deck={deck} exam={exam} setExam={setExam} onSubmit={submit} />;
  return (
    <ExamSetup
      deck={deck}
      history={history}
      onStart={(qs, minutes) => {
        setExam({ qs, answers: qs.map(emptyAnswer), marked: qs.map(() => false), startedAt: Date.now(), seconds: minutes * 60 });
        window.scrollTo({ top: 0 });
      }}
    />
  );
}

function ExamSetup({
  deck,
  history,
  onStart,
}: {
  deck: Deck;
  history: { at: string; score: number; questions: number; seconds: number }[];
  onStart: (qs: QuizQuestion[], minutes: number) => void;
}) {
  const allIds = deck.chapters.map((c) => c.id);
  const [selected, setSelected] = useState<string[]>(allIds);
  const pool = deck.quiz.filter((q) => selected.includes(q.ch));
  const [n, setN] = useState(Math.min(deck.exam.questions, deck.quiz.length));
  const count = Math.min(n, pool.length);
  // Zeit proportional zur Anzahl Fragen der echten Prüfung
  const minutes = Math.max(1, Math.round((deck.exam.minutes * count) / deck.exam.questions));
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const nNum = Math.min(Math.round((deck.exam.numShare ?? 0) * count), pool.filter(isNum).length);

  const start = () => {
    // Kapitel möglichst gleichmässig abdecken: reihum aus gemischten Kapitel-Stapeln ziehen
    const roundRobin = (from: QuizQuestion[], k: number) => {
      const byCh = selected.map((id) => shuffle(from.filter((q) => q.ch === id)));
      const out: QuizQuestion[] = [];
      while (out.length < k && byCh.some((s) => s.length)) {
        for (const s of byCh) if (s.length && out.length < k) out.push(s.pop()!);
      }
      return out;
    };
    // zuerst der gewünschte Anteil Rechenaufgaben, dann der Rest aus allen übrigen Fragen
    const nums = roundRobin(pool.filter(isNum), nNum);
    const picked = [...nums, ...roundRobin(pool.filter((q) => !nums.includes(q)), count - nums.length)];
    onStart(shuffle(picked).map(prepareQuestion), minutes);
  };

  return (
    <div className="ew-panel">
      <h2>Prüfungssimulation</h2>
      <p className="muted">
        Wie in der echten Prüfung: Zeitlimit, keine Rückmeldung während der Prüfung, Antworten bis zur Abgabe änderbar. Danach siehst du deine Punkte pro Kapitel,
        und alle Antworten fliessen in die Wiederholung.
      </p>
      <p className="lr-examinfo small">
        <strong>Echte Prüfung:</strong> {deck.exam.info}
        {deck.exam.estimated && ' · Dauer bzw. Anzahl Fragen geschätzt.'}
      </p>

      {!!deck.examPresets?.length && (
        <>
          <h3 className="lr-h3">Wie die Altprüfungen</h3>
          <div className="lr-presets">
            {deck.examPresets.map((p) => (
              <div key={p.id} className="lr-preset">
                <div>
                  <strong>{p.label}</strong>
                  <p className="muted small">{p.info}</p>
                  <span className="small">
                    <strong>{p.a + p.kprim}</strong> Fragen ({p.a} A-Typ, {p.kprim} Kprim) · <strong>{p.minutes} Minuten</strong>
                    {p.estimated && <span className="muted"> · Umfang bzw. Dauer geschätzt</span>}
                  </span>
                </div>
                <button className="btn" onClick={() => onStart(buildPresetExam(deck, p), p.minutes)}>
                  Starten
                </button>
              </div>
            ))}
          </div>
          <h3 className="lr-h3">Oder selbst zusammenstellen</h3>
        </>
      )}

      <h3 className="lr-h3">Kapitel</h3>
      <div className="ew-chiprow">
        {deck.chapters.map((c) => (
          <button
            key={c.id}
            className={'ew-chipbtn' + (selected.includes(c.id) ? ' on' : '')}
            style={{ ['--ch' as string]: c.color }}
            aria-pressed={selected.includes(c.id)}
            onClick={() => toggle(c.id)}
          >
            <span className="ew-dot" /> {c.nr} {c.short}
          </button>
        ))}
        <button className="ew-chipbtn" onClick={() => setSelected(allIds)}>
          Alle
        </button>
      </div>

      <h3 className="lr-h3">Umfang</h3>
      <div className="ew-chiprow">
        <div className="ew-seg" role="radiogroup" aria-label="Anzahl Fragen">
          {[...new Set([10, 20, deck.exam.questions])]
            .filter((x) => x <= deck.quiz.length)
            .sort((a, b) => a - b)
            .map((x) => (
              <button key={x} role="radio" aria-checked={n === x} className={n === x ? 'on' : ''} onClick={() => setN(x)}>
                {x} Fragen{x === deck.exam.questions ? ' (wie Prüfung)' : ''}
              </button>
            ))}
        </div>
      </div>

      <div className="ew-quiz-start">
        <span>
          <strong>{count}</strong> Fragen{nNum > 0 && <> (davon {nNum} Rechenaufgaben)</>} · <strong>{minutes} Minuten</strong>
          {count < n && <span className="muted small"> (nur {pool.length} Fragen in der Auswahl)</span>}
        </span>
        <button className="btn" disabled={!count} onClick={start}>
          Prüfung starten
        </button>
      </div>

      {history.length > 0 && (
        <>
          <h3 className="lr-h3">Bisherige Simulationen</h3>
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
                  <strong>{Math.round(h.score * 100)}%</strong>
                  <span className="muted small">
                    {h.questions} Fragen · {formatTime(h.seconds)}
                  </span>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}

function ExamRunner({
  deck,
  exam,
  setExam,
  onSubmit,
}: {
  deck: Deck;
  exam: Exam;
  setExam: (e: Exam) => void;
  onSubmit: (e: Exam, timeUp: boolean) => void;
}) {
  const chById = useMemo(() => chapterMap(deck), [deck]);
  const [idx, setIdx] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState(false);
  const left = exam.seconds - (now - exam.startedAt) / 1000;

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (left <= 0) onSubmit(exam, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left <= 0]);

  // Warnung beim Verlassen der Seite während der Prüfung
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, []);

  const q = exam.qs[idx];
  const ch = chById[q.ch];
  const answeredCount = exam.answers.filter(isAnswered).length;
  const setAnswer = (a: Answer) => setExam({ ...exam, answers: exam.answers.map((x, i) => (i === idx ? a : x)) });
  const toggleMark = () => setExam({ ...exam, marked: exam.marked.map((x, i) => (i === idx ? !x : x)) });
  const goto = (i: number) => {
    setIdx(i);
    setConfirm(false);
  };

  return (
    <div className="ew-panel lr-exam">
      <div className="lr-exam-top">
        <span className={'lr-timer' + (left < 300 ? ' low' : '')} role="timer" aria-live="off">
          ⏱ {formatTime(left)}
        </span>
        <span className="muted small">
          {answeredCount} / {exam.qs.length} beantwortet
        </span>
        <button className="btn small" onClick={() => setConfirm(true)}>
          Abgeben
        </button>
      </div>
      <div className="bar">
        <div style={{ width: `${Math.max(0, (left / exam.seconds) * 100)}%` }} />
      </div>

      {deck.examAid && (
        <details className="lr-aid">
          <summary>{deck.examAid.label}</summary>
          <deck.examAid.Content />
        </details>
      )}

      <nav className="lr-exam-nav" aria-label="Fragen">
        {exam.qs.map((qq, i) => (
          <button
            key={qq.id}
            className={(i === idx ? 'cur ' : '') + (isAnswered(exam.answers[i]) ? 'done ' : '') + (exam.marked[i] ? 'mark' : '')}
            onClick={() => goto(i)}
            aria-label={`Frage ${i + 1}${exam.marked[i] ? ', markiert' : ''}`}
            aria-current={i === idx}
          >
            {i + 1}
          </button>
        ))}
      </nav>

      {confirm ? (
        <div className="lr-confirm">
          <p>
            <strong>Prüfung abgeben?</strong>{' '}
            {answeredCount < exam.qs.length
              ? `${exam.qs.length - answeredCount} Fragen sind noch nicht (vollständig) beantwortet.`
              : 'Alle Fragen sind beantwortet.'}
            {exam.marked.some(Boolean) && ` ${exam.marked.filter(Boolean).length} Fragen hast du markiert.`}
          </p>
          <div className="ew-chiprow">
            <button className="btn" onClick={() => onSubmit(exam, false)}>
              Ja, abgeben
            </button>
            <button className="btn ghost" onClick={() => setConfirm(false)}>
              Weiter bearbeiten
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="ew-quiz-top">
            <span>
              Frage {idx + 1} / {exam.qs.length}
            </span>
            {ch && (
              <span className="ew-chip" style={{ ['--ch' as string]: ch.color }}>
                {ch.short}
              </span>
            )}
            <span className="ew-chip">{typeLabel(q)}</span>
            <button className={'ew-link' + (exam.marked[idx] ? ' lr-marked' : '')} onClick={toggleMark}>
              {exam.marked[idx] ? '★ markiert' : '☆ markieren'}
            </button>
          </div>
          <h3 className="ew-q">{q.q}</h3>
          <QuestionImg q={q} />
          {isNum(q) ? (
            <NumInput key={q.id} q={q} value={exam.answers[idx] as string} onChange={setAnswer} />
          ) : isKprim(q) ? (
            <KprimRows key={q.id} q={q} Rich={deck.Rich} value={exam.answers[idx] as (boolean | null)[]} onChange={setAnswer} />
          ) : (
            <AChoice key={q.id} q={q} value={exam.answers[idx] as number | null} onChange={setAnswer} />
          )}
          <div className="ew-chiprow lr-mt">
            <button className="btn ghost" disabled={idx === 0} onClick={() => goto(idx - 1)}>
              ← Zurück
            </button>
            {idx + 1 < exam.qs.length ? (
              <button className="btn" onClick={() => goto(idx + 1)}>
                Weiter →
              </button>
            ) : (
              <button className="btn" onClick={() => setConfirm(true)}>
                Zur Abgabe
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function ExamResult({ deck, result, onBack }: { deck: Deck; result: Finished; onBack: () => void }) {
  const chById = useMemo(() => chapterMap(deck), [deck]);
  const [filter, setFilter] = useState<'fehler' | 'alle'>('fehler');
  const { exam, points } = result;
  const total = points.reduce((a, b) => a + b, 0);
  const pct = Math.round((total / exam.qs.length) * 100);

  const perChapter = deck.chapters
    .map((c) => {
      const idx = exam.qs.map((q, i) => (q.ch === c.id ? i : -1)).filter((i) => i >= 0);
      const pts = idx.reduce((a, i) => a + points[i], 0);
      return { c, n: idx.length, pts };
    })
    .filter((x) => x.n > 0)
    .sort((a, b) => a.pts / a.n - b.pts / b.n);

  const items = exam.qs.map((q, i) => ({ q, i })).filter(({ i }) => filter === 'alle' || points[i] < 1);

  return (
    <div className="ew-panel">
      <h2>Auswertung</h2>
      {result.timeUp && <p className="lr-examinfo small">Die Zeit ist abgelaufen – die Prüfung wurde automatisch abgegeben.</p>}
      <div className="ew-result">
        <div className="ew-result-big">{pct}%</div>
        <p>
          {total.toLocaleString('de-CH')} von {exam.qs.length} Punkten · Zeit {formatTime(result.usedSeconds)} von {formatTime(exam.seconds)}
        </p>
      </div>

      <h3 className="lr-h3">Nach Kapitel</h3>
      <p className="muted small">Schwächste Kapitel zuerst – dort lohnt sich Wiederholen am meisten.</p>
      <div className="lr-chapter-results">
        {perChapter.map(({ c, n, pts }) => (
          <div key={c.id} className="lr-history-row" style={{ ['--ch' as string]: c.color }}>
            <span>
              <span className="ew-dot" /> {c.nr} {c.short}
            </span>
            <span className="ew-mini-bar">
              <span className="ok" style={{ width: `${(pts / n) * 100}%` }} />
            </span>
            <strong>{Math.round((pts / n) * 100)}%</strong>
            <span className="muted small">
              {pts.toLocaleString('de-CH')} / {n} P.
            </span>
          </div>
        ))}
      </div>

      <h3 className="lr-h3">Fragen</h3>
      <div className="ew-seg" role="radiogroup" aria-label="Fragen anzeigen">
        <button role="radio" aria-checked={filter === 'fehler'} className={filter === 'fehler' ? 'on' : ''} onClick={() => setFilter('fehler')}>
          Nur Fehler ({points.filter((p) => p < 1).length})
        </button>
        <button role="radio" aria-checked={filter === 'alle'} className={filter === 'alle' ? 'on' : ''} onClick={() => setFilter('alle')}>
          Alle ({exam.qs.length})
        </button>
      </div>
      <div className="ew-review">
        {items.map(({ q, i }) => (
          <SolutionItem key={q.id} q={q} ch={chById[q.ch]} Rich={deck.Rich} answer={exam.answers[i]} points={points[i]} />
        ))}
        {!items.length && <p className="muted">Keine Fehler – ausgezeichnet!</p>}
      </div>
      <p className="muted small">Falsch beantwortete Fragen sind ab sofort unter «Heute lernen» und im Quiz-Modus «Fällig» zur Wiederholung bereit. Nicht bearbeitete Fragen bleiben in der Lernkartei unverändert.</p>
      <button className="btn" onClick={onBack}>
        Neue Simulation
      </button>
    </div>
  );
}
