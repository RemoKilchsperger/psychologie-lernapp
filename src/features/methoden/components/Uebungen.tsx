import { useMemo, useState } from 'react';
import type { Case, CaseSet, ChapterId, UebungId } from '../model';
import { caseSetById, caseSets } from '../content/uebungen';
import { chapters } from '../content';
import { useProgress } from '../../../lib/progress';
import { Rich } from './Rich';

/* ───────────── Hilfsfunktionen ───────────── */

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const rnd = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export const ubFlag = (id: string) => `gm:ub:${id}`;

/** Generierte Übungen (keine Fallsammlung) */
const GENERATED: Record<'randomisierung' | 'design-rechner' | 'interaktion', { ch: ChapterId; title: string; intro: string }> = {
  randomisierung: {
    ch: 'design',
    title: 'Randomisierung ausprobieren',
    intro: 'Verteile eine Stichprobe zufällig auf zwei Gruppen und sieh, wie stark sich die Gruppen in einer Störvariable (Vorwissen) unterscheiden – bei kleinen und grossen Gruppen.',
  },
  'design-rechner': {
    ch: 'faktoriell',
    title: 'Faktorielle Pläne durchrechnen',
    intro: 'Zufällig erzeugte Designs: Bestimme Faktoren, Bedingungen, Haupteffekte, Interaktionen und die benötigte Anzahl Personen (F. 212, 221).',
  },
  interaktion: {
    ch: 'faktoriell',
    title: 'Haupteffekte und Interaktion im Diagramm',
    intro: 'Lies aus einem 2×2-Ergebnisdiagramm ab, ob Haupteffekte und eine Interaktion vorliegen (F. 213, 224; LB S. 162–163).',
  },
};

export function uebungMeta(id: UebungId): { ch: ChapterId; title: string; intro: string; count?: number } {
  const s = caseSetById[id];
  if (s) return { ch: s.ch, title: s.title, intro: s.intro, count: s.cases.length };
  return GENERATED[id as keyof typeof GENERATED];
}

export const ALL_UEBUNGEN: UebungId[] = [
  'hypothesen-check',
  'h0-h1',
  'variablentyp',
  'uv-av',
  'skalenniveau',
  'untersuchungsart',
  'validitaet',
  'design-gefahren',
  'randomisierung',
  'stichprobe',
  'design-rechner',
  'interaktion',
  'stoervariablen',
  'ethik-fall',
];

/* ───────────── Einstieg ───────────── */

export function Uebung({ id, embedded = false }: { id: UebungId; embedded?: boolean }) {
  const meta = uebungMeta(id);
  let body;
  if (id === 'randomisierung') body = <RandomisierungSim />;
  else if (id === 'design-rechner') body = <DesignRechner id={id} />;
  else if (id === 'interaktion') body = <InteraktionTrainer id={id} />;
  else body = <CaseTrainer set={caseSetById[id]} />;
  return (
    <div className={'ew-widget gm-uebung' + (embedded ? ' embedded' : '')}>
      <div className="ew-widget-title">
        <span aria-hidden>✍</span> Übung · {meta.title}
      </div>
      <p className="gm-intro">
        <Rich text={meta.intro} />
      </p>
      {body}
    </div>
  );
}

/* ───────────── Fallaufgaben ───────────── */

const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

interface Played {
  c: Case;
  setTitle?: string;
}

/** Fall für Fall, Schritt für Schritt: erst antworten, dann Erklärung. Am Ende Auswertung und «nur falsche». */
export function CaseTrainer({ set, mixed, limit }: { set?: CaseSet; mixed?: Played[]; limit?: number }) {
  const { setFlag } = useProgress();
  const source: Played[] = useMemo(() => mixed ?? set!.cases.map((c) => ({ c })), [set, mixed]);
  const [round, setRound] = useState(0);
  const [only, setOnly] = useState<Played[] | null>(null);
  const deck = useMemo(() => {
    const s = shuffle(only ?? source);
    return limit ? s.slice(0, limit) : s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, only, source, limit]);
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const [sel, setSel] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const [wrongCases, setWrongCases] = useState<Played[]>([]);
  const [caseWrong, setCaseWrong] = useState(false);

  const restart = (subset?: Played[]) => {
    setOnly(subset ?? null);
    setRound((r) => r + 1);
    setCi(0);
    setSi(0);
    setSel([]);
    setChecked(false);
    setScore({ ok: 0, n: 0 });
    setWrongCases([]);
    setCaseWrong(false);
  };

  const cur = deck[ci];
  if (!cur) {
    return (
      <div className="gm-result">
        <p className="pk-trainer-result">
          <strong>
            {score.ok} von {score.n}
          </strong>{' '}
          Schritten richtig {score.ok === score.n ? '🎉' : ''}
        </p>
        {wrongCases.length > 0 && (
          <ul className="pk-trainer-wrong">
            {wrongCases.map((w, i) => (
              <li key={i}>
                {w.setTitle ? `${w.setTitle}: ` : ''}
                {w.c.title}
              </li>
            ))}
          </ul>
        )}
        <div className="ew-chiprow">
          <button className="btn small" onClick={() => restart()}>
            Neue Runde
          </button>
          {wrongCases.length > 0 && (
            <button className="btn ghost small" onClick={() => restart(wrongCases)}>
              Nur die falschen Fälle ({wrongCases.length})
            </button>
          )}
        </div>
      </div>
    );
  }

  const step = cur.c.steps[si];
  const multi = Array.isArray(step.correct);
  const correctList = Array.isArray(step.correct) ? step.correct : [step.correct];
  const isOk = sameSet(sel, correctList);

  const check = (selection: number[]) => {
    const ok = sameSet(selection, correctList);
    setChecked(true);
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), n: s.n + 1 }));
    if (!ok) setCaseWrong(true);
  };
  const choose = (i: number) => {
    if (checked) return;
    if (multi) setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
    else {
      setSel([i]);
      check([i]);
    }
  };
  const next = () => {
    const lastStep = si + 1 >= cur.c.steps.length;
    if (!lastStep) {
      setSi(si + 1);
    } else {
      const wrong = caseWrong ? [...wrongCases, cur] : wrongCases;
      if (caseWrong) setWrongCases(wrong);
      setCaseWrong(false);
      setSi(0);
      setCi(ci + 1);
      if (ci + 1 >= deck.length && set && !only) {
        const final = { ok: score.ok, n: score.n };
        setFlag(ubFlag(set.id), `${final.ok}/${final.n}`);
      }
    }
    setSel([]);
    setChecked(false);
  };

  return (
    <div className="gm-case">
      <div className="gm-case-top">
        <span className="muted small">
          Fall {ci + 1} / {deck.length}
          {cur.c.steps.length > 1 && ` · Schritt ${si + 1} / ${cur.c.steps.length}`}
        </span>
        <span className="muted small">
          {score.ok}/{score.n} richtig
        </span>
      </div>
      <div className="gm-vignette">
        {cur.setTitle && <div className="ew-eyebrow">{cur.setTitle}</div>}
        <strong>{cur.c.title}</strong>
        <p>
          <Rich text={cur.c.text} />
        </p>
      </div>
      {cur.c.steps.slice(0, si).map((s, k) => (
        <p key={k} className="gm-done-step small">
          ✓ <Rich text={s.q} /> →{' '}
          <strong>{(Array.isArray(s.correct) ? s.correct : [s.correct]).map((x) => s.options[x]).join(', ')}</strong>
        </p>
      ))}
      <p className="gm-q">
        <Rich text={step.q} />
        {multi && <span className="muted small"> (mehrere Antworten möglich)</span>}
      </p>
      <div className={'gm-options' + (step.options.length > 4 || step.options.some((o) => o.length > 40) ? ' stacked' : '')}>
        {step.options.map((o, i) => {
          let cls = 'pk-cat';
          if (!checked && sel.includes(i)) cls += ' gm-sel';
          if (checked && correctList.includes(i)) cls += ' correct';
          else if (checked && sel.includes(i)) cls += ' wrong';
          return (
            <button key={i} className={cls} disabled={checked && !correctList.includes(i) && !sel.includes(i)} onClick={() => choose(i)} aria-pressed={sel.includes(i)}>
              {multi && <span aria-hidden>{sel.includes(i) ? '☑ ' : '☐ '}</span>}
              <Rich text={o} />
            </button>
          );
        })}
      </div>
      {multi && !checked && (
        <button className="btn small gm-mt" disabled={sel.length === 0} onClick={() => check(sel)}>
          Prüfen
        </button>
      )}
      {checked && (
        <div className={'gm-feedback ' + (isOk ? 'ok' : 'bad')}>
          <strong>{isOk ? 'Richtig.' : 'Nicht ganz.'}</strong> <Rich text={step.why} />
          <div>
            <button className="btn small gm-mt" onClick={next} autoFocus>
              {si + 1 < cur.c.steps.length ? 'Nächster Schritt →' : ci + 1 < deck.length ? 'Nächster Fall →' : 'Auswertung'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────── Randomisierung (Simulation) ───────────── */

/** Vorwissen von 0–100 (grob normalverteilt) */
const person = () => Math.round(Math.max(0, Math.min(100, 50 + 15 * ((Math.random() + Math.random() + Math.random() + Math.random() - 2) * 1.73))));

function RandomisierungSim() {
  const [n, setN] = useState(10);
  const [runs, setRuns] = useState<{ n: number; diff: number; a: number[]; b: number[] }[]>([]);
  const mean = (x: number[]) => x.reduce((s, v) => s + v, 0) / x.length;
  const run = (times = 1) => {
    const out: { n: number; diff: number; a: number[]; b: number[] }[] = [];
    for (let t = 0; t < times; t++) {
      const people = Array.from({ length: 2 * n }, person);
      const order = shuffle(people.map((_, i) => i));
      const a = order.slice(0, n).map((i) => people[i]);
      const b = order.slice(n).map((i) => people[i]);
      out.push({ n, a, b, diff: Math.abs(mean(a) - mean(b)) });
    }
    setRuns((r) => [...out, ...r].slice(0, 60));
  };
  const last = runs[0];
  const byN = [5, 10, 30, 100].map((k) => {
    const rs = runs.filter((r) => r.n === k);
    return { k, count: rs.length, avg: rs.length ? rs.reduce((s, r) => s + r.diff, 0) / rs.length : null, max: rs.length ? Math.max(...rs.map((r) => r.diff)) : null };
  });

  return (
    <div className="gm-sim">
      <div className="ew-chiprow">
        <span className="small">Personen pro Gruppe:</span>
        {[5, 10, 30, 100].map((k) => (
          <button key={k} className={'ew-chipbtn' + (n === k ? ' on' : '')} onClick={() => setN(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="ew-chiprow gm-mt">
        <button className="btn small" onClick={() => run(1)}>
          🎲 Zufällig zuteilen
        </button>
        <button className="btn ghost small" onClick={() => run(20)}>
          20 × wiederholen
        </button>
        {runs.length > 0 && (
          <button className="btn ghost small" onClick={() => setRuns([])}>
            Zurücksetzen
          </button>
        )}
      </div>
      {last && (
        <div className="gm-sim-groups">
          {[
            ['Gruppe A', last.a],
            ['Gruppe B', last.b],
          ].map(([label, xs]) => (
            <div key={label as string}>
              <div className="small">
                <strong>{label as string}</strong> · Vorwissen M = {mean(xs as number[]).toFixed(1)}
              </div>
              <svg viewBox="0 0 100 14" className="gm-strip" aria-hidden>
                <line x1="0" y1="7" x2="100" y2="7" className="gm-axis" />
                {(xs as number[]).map((v, i) => (
                  <circle key={i} cx={v} cy={7} r={last.n > 30 ? 0.9 : 1.6} className="gm-pt" />
                ))}
                <line x1={mean(xs as number[])} x2={mean(xs as number[])} y1="1" y2="13" className="gm-mean" />
              </svg>
            </div>
          ))}
          <p className="small">
            Unterschied der Gruppenmittelwerte: <strong>{last.diff.toFixed(1)} Punkte</strong> (Skala 0–100)
          </p>
        </div>
      )}
      {runs.length > 0 && (
        <table className="gm-sim-table small">
          <thead>
            <tr>
              <th>pro Gruppe</th>
              <th>Durchgänge</th>
              <th>Ø Unterschied</th>
              <th>grösster Unterschied</th>
            </tr>
          </thead>
          <tbody>
            {byN.map((r) => (
              <tr key={r.k}>
                <td>{r.k}</td>
                <td>{r.count}</td>
                <td>{r.avg === null ? '–' : r.avg.toFixed(1)}</td>
                <td>{r.max === null ? '–' : r.max.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="ew-widget-note">
        <Rich text="Probiere 20 Durchgänge mit 5 und mit 30 pro Gruppe. Mit kleinen Gruppen entstehen trotz Zufall oft deutliche Unterschiede – deshalb die Faustregel **mind. 30 Personen pro Bedingung** (F. 151). Randomisierung wirkt auch auf Störvariablen, die niemand gemessen hat. Die Simulation ist eine [Ergänzung]." />
      </p>
    </div>
  );
}

/* ───────────── Design-Rechner ───────────── */

const FACTOR_POOL: { name: string; levels: string[] }[] = [
  { name: 'Koffein', levels: ['kein', 'wenig', 'viel', 'sehr viel'] },
  { name: 'Musik', levels: ['keine', 'Klassik', 'Pop', 'Metal'] },
  { name: 'Tageszeit', levels: ['morgens', 'mittags', 'abends'] },
  { name: 'Feedback', levels: ['kein', 'positiv', 'negativ'] },
  { name: 'Aufgabenschwierigkeit', levels: ['leicht', 'mittel', 'schwer', 'sehr schwer'] },
  { name: 'Instruktion', levels: ['neutral', 'Wettbewerb'] },
  { name: 'Bildschirm', levels: ['Handy', 'Laptop', 'Papier'] },
  { name: 'Lärm', levels: ['still', 'Gespräch', 'Baustelle'] },
];

interface DesignTask {
  factors: { name: string; levels: string[] }[];
  within: boolean;
  perCell: number;
}

function newDesign(): DesignTask {
  const k = pick([1, 2, 2, 2, 3, 3]);
  const factors = shuffle(FACTOR_POOL)
    .slice(0, k)
    .map((f) => ({ name: f.name, levels: f.levels.slice(0, rnd(2, f.levels.length)) }));
  return { factors, within: Math.random() < 0.35, perCell: pick([20, 25, 30, 40]) };
}

function designAnswers(t: DesignTask) {
  const k = t.factors.length;
  const cells = t.factors.reduce((p, f) => p * f.levels.length, 1);
  return {
    faktoren: k,
    bedingungen: cells,
    haupteffekte: k,
    interaktionen1: (k * (k - 1)) / 2,
    interaktionen2: k === 3 ? 1 : 0,
    personen: t.within ? t.perCell : cells * t.perCell,
  };
}

function DesignRechner({ id }: { id: string }) {
  const { setFlag } = useProgress();
  const [task, setTask] = useState(newDesign);
  const [vals, setVals] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const ans = designAnswers(task);
  const fields: [keyof typeof ans, string][] = [
    ['faktoren', 'Faktoren (UVn)'],
    ['bedingungen', 'Bedingungen (Zellen)'],
    ['haupteffekte', 'Haupteffekte'],
    ['interaktionen1', 'Interaktionen 1. Ordnung'],
    ['interaktionen2', 'Interaktionen 2. Ordnung'],
    ['personen', 'benötigte Personen'],
  ];
  const notation = task.factors.map((f) => f.levels.length).join(' × ');
  const allOk = fields.every(([key]) => Number(vals[key]) === ans[key]);
  const check = () => {
    setChecked(true);
    const t = { ok: tally.ok + (allOk ? 1 : 0), n: tally.n + 1 };
    setTally(t);
    setFlag(ubFlag(id), `${t.ok}/${t.n}`);
  };

  return (
    <div className="gm-design">
      <div className="gm-vignette">
        <strong>
          {task.factors.length === 1 ? `Einfaktorielles Design mit ${task.factors[0].levels.length} Stufen` : `${notation}-Design`},{' '}
          {task.within ? 'Within-Subjects' : 'Between-Subjects'}
        </strong>
        <ul>
          {task.factors.map((f) => (
            <li key={f.name}>
              UV <strong>{f.name}</strong>: {f.levels.join(' / ')}
            </li>
          ))}
        </ul>
        <p className="small">
          Geplant sind {task.perCell} Messungen pro Bedingung
          {task.within ? ' – jede Person durchläuft alle Bedingungen.' : ' – jede Person erlebt genau eine Bedingung.'}
        </p>
      </div>
      <div className="gm-fields">
        {fields.map(([key, label]) => {
          const ok = Number(vals[key]) === ans[key];
          return (
            <label key={key} className={'gm-field' + (checked ? (ok ? ' ok' : ' bad') : '')}>
              <span>{label}</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={vals[key] ?? ''}
                disabled={checked}
                onChange={(e) => setVals({ ...vals, [key]: e.target.value })}
              />
              {checked && !ok && <span className="gm-sol">{ans[key]}</span>}
            </label>
          );
        })}
      </div>
      {!checked ? (
        <button className="btn small gm-mt" onClick={check}>
          Prüfen
        </button>
      ) : (
        <div className={'gm-feedback ' + (allOk ? 'ok' : 'bad')}>
          <strong>{allOk ? 'Alles richtig.' : 'Lösungsweg:'}</strong>{' '}
          <Rich
            text={`${task.factors.length} Zahl(en) in «${notation}» = ${ans.faktoren} Faktor(en); Produkt ${notation} = **${ans.bedingungen} Bedingungen**. Jeder Faktor hat einen Haupteffekt (${ans.haupteffekte}). ${
              ans.faktoren === 1
                ? 'Mit nur einem Faktor gibt es keine Interaktion.'
                : ans.faktoren === 2
                  ? 'Ein Faktorpaar → 1 Interaktion 1. Ordnung.'
                  : 'Drei Faktorpaare (A×B, A×C, B×C) → 3 Interaktionen 1. Ordnung, dazu A×B×C als Interaktion 2. Ordnung.'
            } ${task.within ? `Within: alle durchlaufen alle Bedingungen → **${ans.personen} Personen**.` : `Between: ${ans.bedingungen} × ${task.perCell} = **${ans.personen} Personen**.`} (F. 212, 221)`}
          />
          <div>
            <button
              className="btn small gm-mt"
              autoFocus
              onClick={() => {
                setTask(newDesign());
                setVals({});
                setChecked(false);
              }}
            >
              Neues Design →
            </button>
          </div>
        </div>
      )}
      {tally.n > 0 && (
        <p className="muted small">
          {tally.ok} von {tally.n} Designs vollständig richtig
        </p>
      )}
    </div>
  );
}

/* ───────────── Interaktions-Trainer ───────────── */

const SCENARIOS = [
  { av: 'Erregung', a: ['Placebo', 'Beruhigungsmittel'], b: ['Frauen', 'Männer'], aName: 'Medikament', bName: 'Geschlecht' },
  { av: 'Depressionswert', a: ['kein Yoga', 'Yoga'], b: ['Jüngere', 'Ältere'], aName: 'Yoga', bName: 'Alter' },
  { av: 'Konzentration', a: ['0.5 Glas Wein', '2 Gläser Wein'], b: ['Espresso', 'Milchkaffee'], aName: 'Alkohol', bName: 'Kaffee' },
  { av: 'Schlafqualität', a: ['wenig TV', 'viel TV'], b: ['kein Kaffee', 'Kaffee'], aName: 'TV-Konsum', bName: 'Kaffee' },
];

interface InterTask {
  sc: (typeof SCENARIOS)[number];
  cells: number[][]; // [a][b]
  A: boolean;
  B: boolean;
  I: boolean;
}

function newInter(): InterTask {
  const sc = pick(SCENARIOS);
  const A = Math.random() < 0.6;
  const B = Math.random() < 0.5;
  const I = Math.random() < 0.55;
  const ea = A ? pick([-1, 1]) * pick([8, 10, 12]) : 0;
  const eb = B ? pick([-1, 1]) * pick([8, 10, 12]) : 0;
  const ei = I ? pick([-1, 1]) * pick([8, 10, 12]) : 0;
  const m = 50;
  const s = [-0.5, 0.5];
  const cells = s.map((ai) => s.map((bj) => Math.round(m + ea * ai + eb * bj + ei * ai * bj * 2)));
  return { sc, cells, A, B, I };
}

function InteraktionTrainer({ id }: { id: string }) {
  const { setFlag } = useProgress();
  const [task, setTask] = useState(newInter);
  const [ans, setAns] = useState<Record<'A' | 'B' | 'I', boolean | null>>({ A: null, B: null, I: null });
  const [checked, setChecked] = useState(false);
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const { sc, cells } = task;
  const mA = cells.map((row) => (row[0] + row[1]) / 2);
  const mB = [0, 1].map((j) => (cells[0][j] + cells[1][j]) / 2);
  const allOk = ans.A === task.A && ans.B === task.B && ans.I === task.I;
  const ready = ans.A !== null && ans.B !== null && ans.I !== null;

  // Diagramm: x = Stufen von A, je eine Linie pro Stufe von B
  const W = 300;
  const Hh = 170;
  const y = (v: number) => Hh - 20 - ((v - 20) / 60) * (Hh - 40);
  const x = (i: number) => 70 + i * 170;
  const cls = ['gm-l1', 'gm-l2'];

  const questions: ['A' | 'B' | 'I', string][] = [
    ['A', `Haupteffekt ${sc.aName}?`],
    ['B', `Haupteffekt ${sc.bName}?`],
    ['I', `Interaktion ${sc.aName} × ${sc.bName}?`],
  ];

  return (
    <div className="gm-inter">
      <div className="gm-inter-grid">
        <svg viewBox={`0 0 ${W} ${Hh}`} className="gm-chart" role="img" aria-label="Liniendiagramm der vier Zellmittelwerte">
          <line x1="40" y1={Hh - 20} x2={W - 10} y2={Hh - 20} className="gm-axis" />
          <line x1="40" y1="10" x2="40" y2={Hh - 20} className="gm-axis" />
          <text x="46" y="14" className="gm-tick">
            {sc.av}
          </text>
          {[30, 50, 70].map((v) => (
            <g key={v}>
              <line x1="36" x2="40" y1={y(v)} y2={y(v)} className="gm-axis" />
              <text x="32" y={y(v) + 3} textAnchor="end" className="gm-tick">
                {v}
              </text>
            </g>
          ))}
          {[0, 1].map((i) => (
            <text key={i} x={x(i)} y={Hh - 5} textAnchor="middle" className="gm-tick">
              {sc.a[i]}
            </text>
          ))}
          {[0, 1].map((j) => (
            <g key={j} className={cls[j]}>
              <line x1={x(0)} y1={y(cells[0][j])} x2={x(1)} y2={y(cells[1][j])} />
              {[0, 1].map((i) => (
                <circle key={i} cx={x(i)} cy={y(cells[i][j])} r="4" />
              ))}
            </g>
          ))}
        </svg>
        <div className="small">
          <div>
            <span className={'gm-key ' + cls[0]} /> {sc.b[0]}
          </div>
          <div>
            <span className={'gm-key ' + cls[1]} /> {sc.b[1]}
          </div>
          <table className="gm-cells">
            <thead>
              <tr>
                <th />
                <th>{sc.b[0]}</th>
                <th>{sc.b[1]}</th>
                {checked && <th>Ø</th>}
              </tr>
            </thead>
            <tbody>
              {[0, 1].map((i) => (
                <tr key={i}>
                  <th>{sc.a[i]}</th>
                  <td>{cells[i][0]}</td>
                  <td>{cells[i][1]}</td>
                  {checked && <td className="gm-marg">{mA[i]}</td>}
                </tr>
              ))}
              {checked && (
                <tr>
                  <th>Ø</th>
                  <td className="gm-marg">{mB[0]}</td>
                  <td className="gm-marg">{mB[1]}</td>
                  <td />
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="gm-yn">
        {questions.map(([k, label]) => (
          <div key={k} className="gm-yn-row">
            <span>{label}</span>
            <span className="ew-seg">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  disabled={checked}
                  className={(ans[k] === v ? 'on' : '') + (checked && task[k] === v ? ' gm-right' : '')}
                  onClick={() => setAns({ ...ans, [k]: v })}
                >
                  {v ? 'ja' : 'nein'}
                </button>
              ))}
            </span>
            {checked && <span className={ans[k] === task[k] ? 'gm-okmark' : 'gm-badmark'}>{ans[k] === task[k] ? '✓' : '✗'}</span>}
          </div>
        ))}
      </div>
      {!checked ? (
        <button
          className="btn small gm-mt"
          disabled={!ready}
          onClick={() => {
            setChecked(true);
            const t = { ok: tally.ok + (allOk ? 1 : 0), n: tally.n + 1 };
            setTally(t);
            setFlag(ubFlag(id), `${t.ok}/${t.n}`);
          }}
        >
          Prüfen
        </button>
      ) : (
        <div className={'gm-feedback ' + (allOk ? 'ok' : 'bad')}>
          <strong>{allOk ? 'Richtig.' : 'Auflösung:'}</strong>{' '}
          <Rich
            text={`Haupteffekt ${sc.aName}: Zeilenmittel ${mA[0]} vs. ${mA[1]} → ${task.A ? '**ja**' : '**nein**'}. Haupteffekt ${sc.bName}: Spaltenmittel ${mB[0]} vs. ${mB[1]} → ${task.B ? '**ja**' : '**nein**'}. Interaktion: Die Wirkung von ${sc.aName} beträgt bei ${sc.b[0]} ${cells[1][0] - cells[0][0]}, bei ${sc.b[1]} ${cells[1][1] - cells[0][1]} → ${task.I ? '**ja**, die Linien sind nicht parallel' : '**nein**, die Linien sind parallel'}. Haupteffekte über Zeilen-/Spaltenmittel zu bestimmen ist eine [Ergänzung] zu den Folien.`}
          />
          <div>
            <button
              className="btn small gm-mt"
              autoFocus
              onClick={() => {
                setTask(newInter());
                setAns({ A: null, B: null, I: null });
                setChecked(false);
              }}
            >
              Neues Diagramm →
            </button>
          </div>
        </div>
      )}
      {tally.n > 0 && (
        <p className="muted small">
          {tally.ok} von {tally.n} Diagrammen vollständig richtig
        </p>
      )}
    </div>
  );
}

/* ───────────── Tab «Übungen» ───────────── */

export function UebungenPage() {
  const { progress } = useProgress();
  const [active, setActive] = useState<UebungId | 'mix' | null>(null);
  const mixed = useMemo<Played[]>(() => caseSets.flatMap((s) => s.cases.map((c) => ({ c, setTitle: s.title }))), []);

  if (active) {
    return (
      <div className="ew-panel">
        <button className="btn ghost small" onClick={() => setActive(null)}>
          ← Alle Übungen
        </button>
        <div className="gm-mt">
          {active === 'mix' ? (
            <div className="ew-widget gm-uebung">
              <div className="ew-widget-title">✍ Gemischte Fallrunde</div>
              <p className="gm-intro">12 zufällige Fälle aus allen Kapiteln – wie in der Prüfung weisst du nicht, welches Thema als Nächstes kommt.</p>
              <CaseTrainer mixed={mixed} limit={12} />
            </div>
          ) : (
            <Uebung id={active} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="ew-panel">
      <h2>Übungen: das Gelernte anwenden</h2>
      <p className="muted">
        Hier löst du Aufgaben wie in der Prüfung: Du bekommst eine Studienbeschreibung oder ein Ergebnis und analysierst es. Die Übungen stehen auch direkt in
        den Kapiteln beim passenden Stoff.
      </p>
      <button className="gm-mix" onClick={() => setActive('mix')}>
        <strong>🎲 Gemischte Fallrunde</strong>
        <span>12 zufällige Fälle aus allen Kapiteln</span>
      </button>
      {chapters.map((c) => {
        const ids = ALL_UEBUNGEN.filter((id) => uebungMeta(id).ch === c.id);
        if (!ids.length) return null;
        return (
          <section key={c.id} className="gm-ub-group" style={{ ['--ch' as string]: c.color }}>
            <h3 className="ew-h">
              <span className="ew-dot" /> {c.nr} · {c.short}
            </h3>
            <div className="gm-ub-grid">
              {ids.map((id) => {
                const m = uebungMeta(id);
                const last = progress.flags[ubFlag(id)];
                return (
                  <button key={id} className="gm-ub-card" onClick={() => setActive(id)}>
                    <strong>{m.title}</strong>
                    <span className="muted small">{m.count ? `${m.count} Fälle` : 'unbegrenzt viele Aufgaben'}</span>
                    {last && <span className="ew-done">zuletzt {last}</span>}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

