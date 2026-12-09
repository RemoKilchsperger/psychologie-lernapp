import { useMemo, useState } from 'react';
import { srsEntry, useProgress } from '../lib/progress';
import { chapterMap, isA, isKprim, isNum, isOldExam, questionKey, typeLabel, type Deck, type QuizQuestion } from './types';
import { isDue, shuffle, today } from './srs';
import { prepareQuestion, QuestionItem, SolutionItem } from './QuestionItems';
import './learn.css';

type Mode = 'alle' | 'faellig' | 'neu' | 'falsch';
type Typ = 'beide' | 'a' | 'kprim' | 'num';

/**
 * MC-Quiz (A-Typ und, falls vorhanden, Kprim). Mit `fixedChapter` als kompakter Selbstcheck am
 * Kapitelende, sonst mit Kapitel-, Typ- und Modusauswahl. Jede Antwort fliesst in die Lernkartei.
 */
export function QuizView({
  deck,
  fixedChapter,
  onFullRun,
  onExam,
}: {
  deck: Deck;
  fixedChapter?: string;
  onFullRun?: (score: number) => void;
  /** öffnet die Prüfungssimulation */
  onExam?: () => void;
}) {
  const { progress, review } = useProgress();
  const allIds = deck.chapters.map((c) => c.id);
  const [selected, setSelected] = useState<string[]>(fixedChapter ? [fixedChapter] : allIds);
  const [mode, setMode] = useState<Mode>('alle');
  const [typ, setTyp] = useState<Typ>('beide');
  const [onlyOld, setOnlyOld] = useState(false);
  const hasOld = deck.quiz.some(isOldExam);
  const [run, setRun] = useState<{ qs: QuizQuestion[]; full: boolean } | null>(null);
  const hasKprim = deck.quiz.some(isKprim);
  const hasNum = deck.quiz.some(isNum);
  const flag = (q: QuizQuestion) => progress.flags[questionKey(deck, q.id)];

  const pool = useMemo(() => {
    let base = deck.quiz.filter((q) => selected.includes(q.ch));
    if (typ === 'a') base = base.filter(isA);
    if (typ === 'kprim') base = base.filter(isKprim);
    if (typ === 'num') base = base.filter(isNum);
    if (onlyOld) base = base.filter(isOldExam);
    if (mode === 'falsch') return base.filter((q) => flag(q) === 'wrong');
    if (mode === 'neu') return base.filter((q) => !flag(q));
    if (mode === 'faellig') {
      const day = today();
      return base.filter((q) => isDue(srsEntry(progress, questionKey(deck, q.id)), day));
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, selected, mode, typ, onlyOld, progress.flags, progress.srs]);

  const start = (limit?: number) => {
    const qs = shuffle(pool)
      .slice(0, limit ?? pool.length)
      .map(prepareQuestion);
    setRun({ qs, full: !fixedChapter && mode === 'alle' && typ === 'beide' && selected.length === allIds.length && !onlyOld && !limit });
  };

  if (run) {
    return (
      <Runner
        deck={deck}
        qs={run.qs}
        compact={!!fixedChapter}
        onAnswer={(id, ok) => review(questionKey(deck, id), ok, ok ? 'ok' : 'wrong')}
        onDone={(score) => run.full && onFullRun?.(score)}
        onExit={() => setRun(null)}
      />
    );
  }

  const stats = (ch: string) => {
    const qs = deck.quiz.filter((q) => q.ch === ch);
    const ok = qs.filter((q) => flag(q) === 'ok').length;
    const wrong = qs.filter((q) => flag(q) === 'wrong').length;
    return { total: qs.length, ok, wrong };
  };

  if (fixedChapter) {
    const s = stats(fixedChapter);
    return (
      <div className="ew-selfcheck">
        <div>
          <h3>Selbstcheck</h3>
          <p className="muted small">
            {s.total} Fragen{hasNum ? ' (inkl. Rechenaufgaben)' : hasKprim ? ' (A-Typ & Kprim)' : ''} · {s.ok} zuletzt richtig · {s.wrong} zuletzt falsch
          </p>
        </div>
        <div className="ew-chiprow">
          <button className="btn" disabled={!s.total} onClick={() => start(5)}>
            5 zufällige Fragen
          </button>
          <button className="btn ghost" disabled={!s.total} onClick={() => start()}>
            Alle {s.total} Fragen
          </button>
        </div>
      </div>
    );
  }

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const modes: [Mode, string][] = [
    ['alle', 'Alle'],
    ['faellig', 'Fällig zur Wiederholung'],
    ['neu', 'Noch nie beantwortet'],
    ['falsch', 'Zuletzt falsch'],
  ];

  return (
    <div className="ew-panel">
      <h2>Quiz</h2>
      <p className="muted">
        Prüfungsformat: {deck.exam.info}.{hasKprim && ' Kprim-Bewertung hier: 4 richtig = 1 Punkt, 3 richtig = ½ Punkt.'} Fragen und Antworten werden jedes Mal
        gemischt. Richtig beantwortete Fragen kommen nach und nach seltener, falsche bald wieder.
      </p>
      <div className="ew-quiz-chapters">
        {deck.chapters.map((c) => {
          const s = stats(c.id);
          const on = selected.includes(c.id);
          return (
            <button key={c.id} className={'ew-qch' + (on ? ' on' : '')} style={{ ['--ch' as string]: c.color }} onClick={() => toggle(c.id)} aria-pressed={on}>
              <span className="ew-qch-top">
                <span className="ew-nr">{c.nr}</span> {c.short}
              </span>
              <span className="ew-mini-bar">
                <span className="ok" style={{ width: `${(s.ok / (s.total || 1)) * 100}%` }} />
                <span className="bad" style={{ width: `${(s.wrong / (s.total || 1)) * 100}%` }} />
              </span>
              <span className="muted small">
                {s.ok}/{s.total} richtig{s.wrong ? ` · ${s.wrong} falsch` : ''}
              </span>
            </button>
          );
        })}
      </div>
      <div className="ew-chiprow" style={{ margin: '12px 0' }}>
        <button className="ew-chipbtn" onClick={() => setSelected(allIds)}>
          Alle Kapitel
        </button>
        <button className="ew-chipbtn" onClick={() => setSelected([])}>
          Keine
        </button>
      </div>
      <div className="ew-chiprow">
        {(hasKprim || hasNum) && (
          <div className="ew-seg" role="radiogroup" aria-label="Fragetyp">
            {(
              [
                ['beide', hasNum ? 'Alle Typen' : 'A-Typ + Kprim'],
                ['a', 'nur A-Typ'],
                ...(hasKprim ? [['kprim', 'nur Kprim']] : []),
                ...(hasNum ? [['num', 'nur Rechnen']] : []),
              ] as [Typ, string][]
            ).map(([m, l]) => (
              <button key={m} role="radio" aria-checked={typ === m} className={typ === m ? 'on' : ''} onClick={() => setTyp(m)}>
                {l}
              </button>
            ))}
          </div>
        )}
        {hasOld && (
          <div className="ew-seg" role="radiogroup" aria-label="Fragestil">
            {(
              [
                [false, 'Alle Fragen'],
                [true, 'Stil Altprüfungen'],
              ] as [boolean, string][]
            ).map(([v, l]) => (
              <button key={l} role="radio" aria-checked={onlyOld === v} className={onlyOld === v ? 'on' : ''} onClick={() => setOnlyOld(v)}>
                {l}
              </button>
            ))}
          </div>
        )}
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
          <strong>{pool.length}</strong> Fragen ausgewählt
        </span>
        <div className="ew-chiprow">
          <button className="btn" disabled={!pool.length} onClick={() => start()}>
            Quiz starten
          </button>
          {pool.length > 10 && (
            <button className="btn ghost" onClick={() => start(10)}>
              10 zufällige
            </button>
          )}
          {onExam && (
            <button className="btn ghost" onClick={onExam}>
              Zur Prüfungssimulation
            </button>
          )}
        </div>
      </div>
      {mode === 'falsch' && !pool.length && <p className="muted small">Keine falsch beantworteten Fragen in der Auswahl – sehr gut!</p>}
      {mode === 'faellig' && !pool.length && <p className="muted small">Heute ist in dieser Auswahl keine Frage zur Wiederholung fällig.</p>}
    </div>
  );
}

function Runner({
  deck,
  qs,
  compact,
  onAnswer,
  onDone,
  onExit,
}: {
  deck: Deck;
  qs: QuizQuestion[];
  compact: boolean;
  onAnswer: (id: string, ok: boolean) => void;
  onDone: (score: number) => void;
  onExit: () => void;
}) {
  const chById = useMemo(() => chapterMap(deck), [deck]);
  const [idx, setIdx] = useState(0);
  const [points, setPoints] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);
  const done = idx >= qs.length;

  if (done) {
    const total = points.reduce((a, b) => a + b, 0);
    const pct = Math.round((total / qs.length) * 100);
    const wrongQs = qs.map((q, i) => ({ q, p: points[i] })).filter((x) => x.p < 1);
    return (
      <div className={compact ? 'ew-selfcheck col' : 'ew-panel'}>
        <div className="ew-result">
          <div className="ew-result-big">{pct}%</div>
          <p>
            {total.toLocaleString('de-CH')} von {qs.length} Punkten
          </p>
        </div>
        {wrongQs.length > 0 && (
          <div className="ew-review">
            <h4>Nochmals anschauen</h4>
            <p className="muted small">Diese Fragen sind ab sofort für die Wiederholung fällig.</p>
            {wrongQs.map(({ q, p }) => (
              <SolutionItem key={q.id} q={q} ch={chById[q.ch]} Rich={deck.Rich} points={p} />
            ))}
          </div>
        )}
        <button className="btn" onClick={onExit}>
          Zurück
        </button>
      </div>
    );
  }

  const q = qs[idx];
  const ch = chById[q.ch];
  const finish = (pts: number) => {
    setAnswered(true);
    onAnswer(q.id, pts === 1);
    setPoints((p) => [...p, pts]);
  };
  const next = () => {
    if (idx + 1 >= qs.length) onDone(points.reduce((a, b) => a + b, 0) / qs.length);
    setIdx(idx + 1);
    setAnswered(false);
  };

  return (
    <div className={compact ? 'ew-selfcheck col' : 'ew-panel'}>
      <div className="ew-quiz-top">
        <span>
          Frage {idx + 1} / {qs.length}
        </span>
        {ch && (
          <span className="ew-chip" style={{ ['--ch' as string]: ch.color }}>
            {ch.nr} · {ch.short}
          </span>
        )}
        <span className="ew-chip">{typeLabel(q)}</span>
        {isOldExam(q) && <span className="ew-chip">Stil Altprüfung</span>}
        <button className="ew-link" onClick={onExit}>
          Abbrechen
        </button>
      </div>
      <div className="bar">
        <div style={{ width: `${(idx / qs.length) * 100}%` }} />
      </div>
      <h3 className="ew-q">{q.q}</h3>
      <QuestionItem key={q.id} q={q} Rich={deck.Rich} answered={answered} onSubmit={finish} />
      {answered && (
        <div style={{ marginTop: 10 }}>
          <button className="btn" onClick={next} autoFocus>
            {idx + 1 >= qs.length ? 'Auswertung' : 'Weiter'}
          </button>
        </div>
      )}
    </div>
  );
}
