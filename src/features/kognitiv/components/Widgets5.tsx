import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Rich } from './Rich';
import { Seg, Shell, SortTrainer, keyAct, type SortItem } from './WidgetKit';

/**
 * Interaktive Grafiken zu Aufmerksamkeit Teil 3 (F. 43–64) und Teil 4 (F. 65–73).
 * Werte aus den Abbildungen der Zusammenfassung abgelesen (≈).
 */

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ══════════════ Kleines Diagramm-Gerüst (Linien) ══════════════ */

export interface Series {
  label: string;
  /** Farbklasse: s1 (blau), s2 (orange), s3 (grün), mu (grau) */
  cls: 's1' | 's2' | 's3' | 'mu';
  pts: [number, number][];
  dashed?: boolean;
  hollow?: boolean;
  faint?: boolean;
}

export function LineChart({
  series,
  x: [x0, x1],
  y: [y0, y1],
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  fmtY = (v) => String(v),
  fmtX = (v) => String(v),
  W = 420,
  H = 230,
  label,
  children,
}: {
  series: Series[];
  x: [number, number];
  y: [number, number];
  xTicks: number[];
  yTicks: number[];
  xLabel: string;
  yLabel: string;
  fmtY?: (v: number) => string;
  fmtX?: (v: number) => string;
  W?: number;
  H?: number;
  label: string;
  children?: (sx: (v: number) => number, sy: (v: number) => number) => ReactNode;
}) {
  const sx = (v: number) => 50 + ((v - x0) / (x1 - x0)) * (W - 66);
  const sy = (v: number) => H - 34 - ((v - y0) / (y1 - y0)) * (H - 52);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pk-svg" role="img" aria-label={label}>
      {yTicks.map((t) => (
        <g key={t}>
          <line className="pk-grid" x1={sx(x0)} x2={sx(x1)} y1={sy(t)} y2={sy(t)} />
          <text className="pk-t s" x={34} y={sy(t) + 4}>
            {fmtY(t)}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <text key={t} className="pk-t s" x={sx(t)} y={H - 18}>
          {fmtX(t)}
        </text>
      ))}
      <text className="pk-t s" x={sx((x0 + x1) / 2)} y={H - 3}>
        {xLabel}
      </text>
      <text className="pk-t s" x={11} y={sy((y0 + y1) / 2)} transform={`rotate(-90 11 ${sy((y0 + y1) / 2)})`}>
        {yLabel}
      </text>
      <line className="pk-axis-line" x1={sx(x0)} x2={sx(x1)} y1={sy(y0)} y2={sy(y0)} />
      <line className="pk-axis-line" x1={sx(x0)} x2={sx(x0)} y1={sy(y1)} y2={sy(y0)} />
      {children?.(sx, sy)}
      {series.map((s) => (
        <g key={s.label} className={'kg-ser ' + s.cls + (s.faint ? ' faint' : '')}>
          <path d={s.pts.map(([a, b], k) => `${k ? 'L' : 'M'} ${sx(a).toFixed(1)} ${sy(b).toFixed(1)}`).join(' ')} className={'kg-ser-line' + (s.dashed ? ' dashed' : '')} />
          {s.pts.map(([a, b]) => (
            <circle key={a} cx={sx(a)} cy={sy(b)} r={4.5} className={'kg-ser-pt' + (s.hollow ? ' hollow' : '')} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Legend({ items }: { items: { label: string; cls: Series['cls']; dashed?: boolean }[] }) {
  return (
    <div className="kg-legend-row">
      {items.map((it) => (
        <span key={it.label}>
          <span className={'kg-lg ' + it.cls + (it.dashed ? ' dashed' : '')} /> {it.label}
        </span>
      ))}
    </div>
  );
}

/** Horizontale Balken mit Wert */
export function Bars({ rows, max, unit = '' }: { rows: { label: ReactNode; value: number; color?: string; text?: string; on?: boolean }[]; max: number; unit?: string }) {
  return (
    <div className="ew-bars kg-bars">
      {rows.map((r, k) => (
        <div key={k} className={'ew-bar-row' + (r.on ? ' kg-bar-on' : '')}>
          <span>{r.label}</span>
          <span className="ew-bar-track">
            <span className="ew-bar-fill" style={{ width: `${Math.min(100, (r.value / max) * 100)}%`, background: r.color ?? 'var(--ch)' }} />
          </span>
          <span className="ew-bar-value">{r.text ?? `${r.value}${unit}`}</span>
        </div>
      ))}
    </div>
  );
}

/* ══════════════ Teil 3 · Prävalenz (Wolfe et al., 2007) ══════════════ */

const SET_SIZES = [3, 6, 12, 18];
const PREV = {
  50: { miss: [0.17, 0.2, 0.19, 0.26], fa: [0.13, 0.15, 0.17, 0.19] },
  2: { miss: [0.38, 0.46, 0.52, 0.48], fa: [0.005, 0.005, 0.005, 0.005] },
};

function norm(x: number, m: number, s = 1) {
  return Math.exp(-((x - m) ** 2) / (2 * s * s));
}

export function Praevalenz() {
  const [prev, setPrev] = useState<'50' | '2'>('50');
  const d = PREV[prev === '50' ? 50 : 2];
  const crit = prev === '50' ? 0.9 : 1.9;
  const W = 300;
  const H = 130;
  const sx = (v: number) => 20 + ((v + 2.5) / 7) * (W - 40);
  const sy = (v: number) => H - 22 - v * (H - 40);
  const curve = (m: number) =>
    Array.from({ length: 71 }, (_, k) => -2.5 + k * 0.1)
      .map((v, k) => `${k ? 'L' : 'M'} ${sx(v).toFixed(1)} ${sy(norm(v, m)).toFixed(1)}`)
      .join(' ');
  return (
    <Shell
      title="Interaktiv: Prävalenz 50 % vs. 2 % (Wolfe et al., 2007)"
      note="Werte aus Abb. 27 (F. 47) abgelesen. Die SDT-Skizze rechts ist eine Veranschaulichung der Web-Ergänzung (Kriterium verschoben, d′ gleich) – nicht auf der Folie."
    >
      <Seg
        label="Prävalenz"
        value={prev}
        onChange={setPrev}
        options={[
          ['50', '50 % Prävalenz (Labor)'],
          ['2', '2 % Prävalenz (Screening)'],
        ]}
      />
      <div className="pk-split kg-split-wide">
        <div>
          <div className="kg-mini-h">Miss Errors (übersehene Ziele)</div>
          <Bars rows={SET_SIZES.map((n, k) => ({ label: `Set Size ${n}`, value: d.miss[k], text: d.miss[k].toFixed(2), color: 'var(--ew-s2)' }))} max={0.6} />
          <div className="kg-mini-h pk-mt">False Alarms (Fehlalarme)</div>
          <Bars rows={SET_SIZES.map((n, k) => ({ label: `Set Size ${n}`, value: d.fa[k], text: d.fa[k] < 0.01 ? '≈ 0' : d.fa[k].toFixed(2), color: 'var(--ew-s1)' }))} max={0.6} />
        </div>
        <div className="pk-detail">
          <svg viewBox={`0 0 ${W} ${H}`} className="pk-svg" role="img" aria-label="Signalentdeckung: Kriterium">
            <path d={curve(0)} className="kg-ser-line kg-sdt-noise" />
            <path d={curve(2)} className="kg-ser-line kg-sdt-signal" />
            <line x1={sx(crit)} x2={sx(crit)} y1={sy(1.05)} y2={sy(0)} className="kg-crit" />
            <text className="pk-t s" x={sx(0)} y={sy(1.08)}>
              kein Ziel
            </text>
            <text className="pk-t s" x={sx(2)} y={sy(1.08)}>
              Ziel
            </text>
            <text className="pk-t s b" x={sx(crit)} y={H - 6}>
              Kriterium c
            </text>
            <line className="pk-axis-line" x1={sx(-2.5)} x2={sx(4.5)} y1={sy(0)} y2={sy(0)} />
          </svg>
          <p className="small">
            <Rich
              text={
                prev === '50'
                  ? 'Bei **50 %** antworten Personen ausgewogen: einige Misses (≈ 0,2), aber auch Fehlalarme (≈ 0,13–0,19).'
                  : 'Bei **2 %** wird das Kriterium nach rechts verschoben: **«im Zweifel Nein»** → etwa **doppelt so viele Misses** (≈ 0,4–0,5), aber praktisch **keine Fehlalarme**. Die Kurven (Sensitivität d′) bleiben gleich. [Web]'
              }
            />
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ Teil 3 · Attentional Blink: Kurve + RSVP-Selbstversuch ══════════════ */

const AB_CURVE: [number, number][] = [
  [90, 80],
  [180, 60],
  [270, 45],
  [360, 53],
  [450, 58],
  [540, 78],
  [630, 87],
  [720, 98],
];
const AB_LETTERS = 'ACDEFGHJKLMNPRTUVWXY'.split('');
const AB_DIGITS = [2, 3, 4, 5, 6, 7, 8, 9];
const AB_LAGS = [1, 3, 5, 7];
const AB_ITEM_MS = 100;
const AB_REPS = 4;

interface AbTrial {
  stream: string[];
  t1: number;
  t2: number;
  lag: number;
  d1: number;
  d2: number;
}

function makeAbTrial(lag: number): AbTrial {
  const t1 = 4 + Math.floor(Math.random() * 3);
  const t2 = t1 + lag;
  const len = t2 + 5;
  const [d1, d2] = shuffle(AB_DIGITS).slice(0, 2);
  const stream: string[] = [];
  for (let k = 0; k < len; k++) {
    if (k === t1) stream.push(String(d1));
    else if (k === t2) stream.push(String(d2));
    else {
      let l = AB_LETTERS[Math.floor(Math.random() * AB_LETTERS.length)];
      while (l === stream[k - 1]) l = AB_LETTERS[Math.floor(Math.random() * AB_LETTERS.length)];
      stream.push(l);
    }
  }
  return { stream, t1, t2, lag, d1, d2 };
}

function abInterp(ms: number) {
  if (ms <= AB_CURVE[0][0]) return AB_CURVE[0][1];
  for (let k = 1; k < AB_CURVE.length; k++) {
    const [a, va] = AB_CURVE[k - 1];
    const [b, vb] = AB_CURVE[k];
    if (ms <= b) return va + ((ms - a) / (b - a)) * (vb - va);
  }
  return AB_CURVE[AB_CURVE.length - 1][1];
}

type AbStage = 'fix' | 'stream' | 'resp' | 'fb';

export function AttentionalBlink() {
  const [mode, setMode] = useState<'kurve' | 'versuch'>('kurve');
  const [ms, setMs] = useState(270);
  const [trials, setTrials] = useState<AbTrial[]>([]);
  const [i, setI] = useState(0);
  const [stage, setStage] = useState<AbStage>('fix');
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [res, setRes] = useState<{ lag: number; t1: boolean; t2: boolean }[]>([]);
  const trial = trials[i];
  const running = trials.length > 0 && i < trials.length;

  useEffect(() => {
    if (!running) return;
    let id: number | undefined;
    if (stage === 'fix') id = window.setTimeout(() => setStage('stream'), 700);
    else if (stage === 'stream') {
      if (pos >= trial.stream.length) setStage('resp');
      else id = window.setTimeout(() => setPos((p) => p + 1), AB_ITEM_MS);
    }
    return () => window.clearTimeout(id);
  }, [running, stage, pos, trial]);

  const start = () => {
    setTrials(shuffle(AB_LAGS.flatMap((l) => Array.from({ length: AB_REPS }, () => makeAbTrial(l)))));
    setI(0);
    setRes([]);
    setPicked([]);
    setPos(0);
    setStage('fix');
  };
  const submit = () => {
    if (!trial) return;
    setRes((r) => [...r, { lag: trial.lag, t1: picked.includes(trial.d1), t2: picked.includes(trial.d2) }]);
    setStage('fb');
  };
  const next = () => {
    setI((k) => k + 1);
    setPicked([]);
    setPos(0);
    setStage('fix');
  };
  const pick = (d: number) => setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : p.length >= 2 ? p : [...p, d]));

  const own: [number, number][] = AB_LAGS.map((l) => {
    const rs = res.filter((r) => r.lag === l && r.t1);
    return [l * AB_ITEM_MS, rs.length ? (rs.filter((r) => r.t2).length / rs.length) * 100 : NaN] as [number, number];
  }).filter(([, v]) => !Number.isNaN(v));

  const zone = (sx: (v: number) => number, sy: (v: number) => number) => (
    <rect x={sx(200)} y={sy(100)} width={sx(500) - sx(200)} height={sy(0) - sy(100)} className="kg-zone" />
  );

  const chart = (marker?: number) => (
    <LineChart
      label="T2-Erkennung nach Zeit seit T1"
      series={[
        { label: 'Folie (F. 51)', cls: 's2', pts: AB_CURVE, hollow: true, faint: mode === 'versuch' && own.length > 0 },
        ...(mode === 'versuch' && own.length ? [{ label: 'Du', cls: 's1' as const, pts: own }] : []),
      ]}
      x={[0, 800]}
      y={[0, 100]}
      xTicks={[0, 90, 270, 450, 630, 800]}
      yTicks={[0, 25, 50, 75, 100]}
      xLabel="Zeit nach T1 (ms) = SOA"
      yLabel="T2 korrekt (%)"
    >
      {(sx, sy) => (
        <>
          {zone(sx, sy)}
          {marker !== undefined && <line className="pk-marker" x1={sx(marker)} x2={sx(marker)} y1={sy(100)} y2={sy(0)} />}
        </>
      )}
    </LineChart>
  );

  return (
    <Shell
      title="Interaktiv: Attentional Blink (RSVP)"
      note="Kurve nach Abb. 28 (F. 51); blau hinterlegt = kritischer Bereich ≈ 200–500 ms. Im Selbstversuch erscheint alle 100 ms ein Zeichen am selben Ort; ausgewertet wird T2 nur, wenn T1 richtig war – wie auf der Folie."
    >
      <Seg
        label="Ansicht"
        value={mode}
        onChange={setMode}
        options={[
          ['kurve', 'Kurve erkunden'],
          ['versuch', 'Selbstversuch'],
        ]}
      />
      {mode === 'kurve' ? (
        <div className="pk-split kg-split-wide">
          {chart(ms)}
          <div className="pk-detail">
            <label className="pk-slider">
              <span>
                Zeit nach T1: <strong>{ms} ms</strong>
              </span>
              <input type="range" min={90} max={720} step={10} value={ms} onChange={(e) => setMs(+e.target.value)} />
            </label>
            <p>
              T2 korrekt: <strong>≈ {Math.round(abInterp(ms))} %</strong>
            </p>
            <p className="small">
              <Rich
                text={
                  ms < 200
                    ? '**Direkt nach T1** kann die Aufmerksamkeit T2 noch «mitziehen» (Notiz) → gute Erkennung («Lag-1-Sparing» [Web]).'
                    : ms <= 500
                      ? '**Kritischer Bereich:** Die Aufmerksamkeit ist **noch mit T1 beschäftigt** → T2 wird oft übersehen (Minimum ≈ 45 % bei ≈ 270 ms).'
                      : 'Die Aufmerksamkeit hat sich **erholt** → T2 wird wieder gut erkannt (bis ≈ 700 ms).'
                }
              />
            </p>
          </div>
        </div>
      ) : !running ? (
        <div className="pk-split kg-split-wide">
          {chart()}
          <div className="pk-detail">
            <p className="small">
              Ein Strom aus Buchstaben läuft am selben Ort ab (<strong>100 ms</strong> pro Zeichen). Darin stecken <strong>zwei Ziffern</strong> (T1 und T2). Gib
              danach beide Ziffern an – die Reihenfolge ist egal.
            </p>
            {res.length > 0 && (
              <p className="small">
                {AB_LAGS.map((l) => {
                  const rs = res.filter((r) => r.lag === l && r.t1);
                  return (
                    <span key={l} className="kg-chip-stat">
                      {l * AB_ITEM_MS} ms: {rs.length ? `${Math.round((rs.filter((r) => r.t2).length / rs.length) * 100)} %` : '–'}
                    </span>
                  );
                })}
              </p>
            )}
            <button className="btn small" onClick={start}>
              {res.length ? 'Nochmals' : 'Versuch starten'} ({AB_LAGS.length * AB_REPS} Durchgänge, ca. 2 min)
            </button>
          </div>
        </div>
      ) : (
        <div className="kg-stroop">
          <div className="muted small">
            Durchgang {i + 1} / {trials.length}
          </div>
          <div className="kg-stroop-stage kg-rsvp" aria-live="off">
            {stage === 'fix' && <span className="kg-fix">+</span>}
            {stage === 'stream' && pos < trial.stream.length && <span>{trial.stream[pos]}</span>}
            {(stage === 'resp' || stage === 'fb') && <span className="kg-fix">?</span>}
          </div>
          {(stage === 'resp' || stage === 'fb') && (
            <>
              <div className="kg-ic-digits">
                {AB_DIGITS.map((d) => {
                  let cls = 'btn small ghost';
                  if (picked.includes(d)) cls = 'btn small';
                  if (stage === 'fb' && (d === trial.d1 || d === trial.d2)) cls += ' kg-ok-ring';
                  return (
                    <button key={d} className={cls} disabled={stage === 'fb'} onClick={() => pick(d)}>
                      {d}
                    </button>
                  );
                })}
              </div>
              {stage === 'resp' ? (
                <button className="btn small" onClick={submit}>
                  {picked.length < 2 ? `Bestätigen (${picked.length} gewählt)` : 'Bestätigen'}
                </button>
              ) : (
                <div className={'ew-trainer-fb ' + (res[res.length - 1]?.t1 && res[res.length - 1]?.t2 ? 'ok' : 'bad')}>
                  T1 = <strong>{trial.d1}</strong> {res[res.length - 1]?.t1 ? '✓' : '✗'} · T2 = <strong>{trial.d2}</strong> {res[res.length - 1]?.t2 ? '✓' : '✗'} ·
                  Abstand {trial.lag * AB_ITEM_MS} ms
                  <div>
                    <button className="btn small" autoFocus onClick={next}>
                      {i + 1 >= trials.length ? 'Auswertung' : 'Weiter'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </Shell>
  );
}

/* ══════════════ Teil 3 · Gummilinse: LaBerge (1983) + Müller et al. (2003) ══════════════ */

const LB_LETTER: [number, number][] = [
  [1, 555],
  [2, 550],
  [3, 500],
  [4, 530],
  [5, 550],
];
const LB_WORD: [number, number][] = [
  [1, 475],
  [2, 475],
  [3, 480],
  [4, 490],
  [5, 493],
];
const MUELLER = [
  { id: 'S', label: 'klein (1 Position)', rt: 545, err: 11, area: 240, bold: 0.8 },
  { id: 'M', label: 'mittel (2 Positionen)', rt: 615, err: 16, area: 460, bold: 0.5 },
  { id: 'L', label: 'gross (4 Positionen)', rt: 680, err: 22, area: 960, bold: 0.4 },
];

export function Gummilinse() {
  const [view, setView] = useState<'laberge' | 'mueller'>('laberge');
  const [cond, setCond] = useState<'wort' | 'buchstabe'>('buchstabe');
  const [size, setSize] = useState(0);
  const m = MUELLER[size];
  const word = cond === 'wort' ? 'ALICE' : 'LACIE';
  return (
    <Shell
      title="Interaktiv: Gummilinse – Fokusgrösse und «Auflösung»"
      note="LaBerge-Werte aus Abb. 29 (F. 55), Müller-Werte aus Abb. 30–31 (F. 57–58) abgelesen."
    >
      <Seg
        label="Studie"
        value={view}
        onChange={setView}
        options={[
          ['laberge', 'Verhalten: LaBerge (1983)'],
          ['mueller', 'Gehirn: Müller et al. (2003)'],
        ]}
      />
      {view === 'laberge' ? (
        <div className="pk-split kg-split-wide">
          <div>
            <LineChart
              label="RT nach Position der 7"
              series={[
                { label: 'Buchstabe', cls: 's2', pts: LB_LETTER, faint: cond === 'wort' },
                { label: 'Wort', cls: 's1', pts: LB_WORD, faint: cond === 'buchstabe' },
              ]}
              x={[0.5, 5.5]}
              y={[440, 580]}
              xTicks={[1, 2, 3, 4, 5]}
              yTicks={[460, 500, 540, 580]}
              xLabel="Position der «7» im Probe-Reiz"
              yLabel="RT (ms)"
            />
            <Legend
              items={[
                { label: 'Buchstabe (enger Fokus)', cls: 's2' },
                { label: 'Wort (weiter Fokus)', cls: 's1' },
              ]}
            />
          </div>
          <div className="pk-detail">
            <Seg
              label="Bedingung"
              value={cond}
              onChange={setCond}
              options={[
                ['buchstabe', 'Buchstaben-Bedingung'],
                ['wort', 'Wort-Bedingung'],
              ]}
            />
            <div className="kg-lb-display" aria-label="Display 1 mit Aufmerksamkeitsfokus">
              {word.split('').map((c, k) => (
                <span key={k} className={cond === 'buchstabe' ? (k === 2 ? 'in' : 'out') : 'in'}>
                  {c}
                </span>
              ))}
            </div>
            <p className="small">
              <Rich
                text={
                  cond === 'buchstabe'
                    ? 'Frage: Liegt der **mittlere Buchstabe** zwischen A und G? → **enger Fokus** auf die Mitte → die «7» in der Mitte wird am schnellsten entdeckt → **V-Form**. (F. 54–55)'
                    : 'Frage: Ist das Wort ein **Name**? → **weiter Fokus** über alle 5 Buchstaben → alle Positionen ≈ gleich schnell → **flache Kurve**. (F. 54–55)'
                }
              />
            </p>
          </div>
        </div>
      ) : (
        <div className="pk-split kg-split-wide">
          <div>
            <svg viewBox="0 0 260 150" className="pk-svg kg-zoom-svg" role="img" aria-label="Fokusgrösse">
              {[0, 1, 2, 3].map((k) => {
                const ang = (k * Math.PI) / 2 + Math.PI / 4;
                return <circle key={k} cx={130 + Math.cos(ang) * 46} cy={75 + Math.sin(ang) * 46} r={9} className="kg-zoom-pos" />;
              })}
              <circle cx={130} cy={75} r={[24, 46, 70][size]} className="kg-zoom-lens" style={{ opacity: [0.85, 0.5, 0.32][size] }} />
              <text className="pk-t" x={130} y={80}>
                +
              </text>
              <text className="pk-t s" x={130} y={146}>
                Fokus: {m.label}
              </text>
            </svg>
            <label className="pk-slider">
              <span>
                Beachteter Bereich: <strong>{m.label}</strong>
              </span>
              <input type="range" min={0} max={2} step={1} value={size} onChange={(e) => setSize(+e.target.value)} />
            </label>
          </div>
          <div className="pk-detail">
            <div className="kg-mini-h">Verhalten (F. 57)</div>
            <Bars
              rows={[
                { label: 'Reaktionszeit', value: m.rt - 450, text: `≈ ${m.rt} ms`, color: 'var(--ew-s2)' },
                { label: 'Fehlerrate', value: m.err, text: `≈ ${m.err} %`, color: 'var(--ew-s2)' },
              ]}
              max={260}
            />
            <div className="kg-mini-h pk-mt">V1 im fMRT (F. 58)</div>
            <Bars rows={[{ label: 'aktivierte Fläche', value: m.area, text: `≈ ${m.area} mm²`, color: 'var(--ew-s1)' }]} max={1000} />
            <Bars rows={[{ label: 'BOLD pro Ort', value: m.bold, text: `≈ ${m.bold.toFixed(1)} %`, color: 'var(--ew-s3)' }]} max={1} />
            <p className="small pk-mt">
              <Rich
                text={
                  size === 0
                    ? '**Enger Fokus:** kleine Fläche, aber **starke** Aktivierung pro Ort → schnell und genau.'
                    : size === 1
                      ? 'Mittel: Fläche fast verdoppelt, Aktivierung pro Ort schwächer; RT und Fehler steigen (Small vs. Medium **signifikant**).'
                      : '**Weiter Fokus:** grösste Fläche, **schwächste** Aktivierung pro Ort → langsamer, fehlerhafter (Medium vs. Large **n. s.**, gleiche Richtung).'
                }
              />
            </p>
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ══════════════ Teil 3 · Behrmann, Zemel & Mozer (1998) ══════════════ */

const BEHRMANN = { gleich: { ein: 702, zwei: 734 }, verschieden: { ein: 750, zwei: 775 } };

export function Behrmann() {
  const [obj, setObj] = useState<'ein' | 'zwei'>('ein');
  const [ans, setAns] = useState<'gleich' | 'verschieden'>('gleich');
  // Balken A: von oben links nach unten rechts; Balken B: von unten links nach oben rechts
  const bump = (x: number, y: number, n: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={(k - (n - 1) / 2) * 9} cy={0} r={4.5} className="kg-bump" />
      ))}
    </g>
  );
  const nB = ans === 'gleich' ? 2 : 3;
  return (
    <Shell
      title="Interaktiv: Objektvorteil (Behrmann, Zemel & Mozer, 1998)"
      note="Schema nach Abb. 32–33 (F. 59–60). Die Höcker liegen entweder an beiden Enden desselben Balkens (ein Objekt, 2,9 cm) oder an benachbarten Enden zweier Balken (zwei Objekte, 2,0 cm)."
    >
      <div className="ew-chiprow">
        <Seg
          label="Objekte"
          value={obj}
          onChange={setObj}
          options={[
            ['ein', 'Höcker auf einem Objekt'],
            ['zwei', 'Höcker auf zwei Objekten'],
          ]}
        />
        <Seg
          label="Antwort"
          value={ans}
          onChange={setAns}
          options={[
            ['gleich', 'gleich viele'],
            ['verschieden', 'verschieden viele'],
          ]}
        />
      </div>
      <div className="pk-split kg-split-wide">
        <svg viewBox="0 0 240 200" className="pk-svg kg-behr" role="img" aria-label="Zwei gekreuzte Balken mit Höckern">
          <g transform="rotate(40 120 100)">
            <rect x={20} y={84} width={200} height={32} rx={14} className="kg-bar-b" />
          </g>
          <g transform="rotate(-40 120 100)">
            <rect x={20} y={84} width={200} height={32} rx={14} className="kg-bar-a" />
          </g>
          {obj === 'ein' ? (
            <>
              {bump(43, 36, 2, -40)}
              {bump(197, 164, nB, -40)}
              <line x1={43} y1={36} x2={197} y2={164} className="kg-dist" />
              <text className="pk-t s b" x={140} y={96}>
                2,9 cm
              </text>
            </>
          ) : (
            <>
              {bump(43, 36, 2, -40)}
              {bump(43, 164, nB, 40)}
              <line x1={43} y1={36} x2={43} y2={164} className="kg-dist" />
              <text className="pk-t s b" x={66} y={104}>
                2,0 cm
              </text>
            </>
          )}
        </svg>
        <div className="pk-detail">
          <Bars
            rows={(['gleich', 'verschieden'] as const).flatMap((a) =>
              (['ein', 'zwei'] as const).map((o) => ({
                label: `${a === 'gleich' ? 'gleich' : 'versch.'} · ${o === 'ein' ? '1 Obj.' : '2 Obj.'}`,
                value: BEHRMANN[a][o] - 680,
                text: `${BEHRMANN[a][o]} ms`,
                color: o === 'ein' ? 'var(--ew-s2)' : 'var(--ew-s1)',
                on: a === ans && o === obj,
              })),
            )}
            max={100}
          />
          <p className="small pk-mt">
            <Rich
              text={
                obj === 'ein'
                  ? `**Ein Objekt:** grösserer Abstand (2,9 cm) – trotzdem **schneller** (${BEHRMANN[ans].ein} ms). Ein beachtetes Objekt wird **als Ganzes** verarbeitet.`
                  : `**Zwei Objekte:** kleinerer Abstand (2,0 cm) – ein rein **räumliches** Modell sagt hier einen Vorteil vorher. Gefunden: **langsamer** (${BEHRMANN[ans].zwei} ms) → der Wechsel zum zweiten Objekt kostet Zeit.`
              }
            />
          </p>
          <p className="small muted">Objektvorteil ≈ 25–30 ms; «gleich» generell schneller als «verschieden».</p>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ Teil 3 · O'Craven, Downing & Kanwisher (1999) ══════════════ */

type Attr = 'face' | 'house' | 'motion';
type Mover = 'face' | 'house';
const OC: Record<Attr, Record<Mover, { FFA: number; PPA: number; MT: number }>> = {
  face: { face: { FFA: 2.4, PPA: 0.4, MT: 1.4 }, house: { FFA: 2.2, PPA: 0.4, MT: 1.2 } },
  house: { face: { FFA: 1.3, PPA: 1.0, MT: 0.8 }, house: { FFA: 1.3, PPA: 0.9, MT: 1.0 } },
  motion: { face: { FFA: 2.0, PPA: 0.3, MT: 1.5 }, house: { FFA: 1.4, PPA: 0.6, MT: 1.4 } },
};
const ATTR_LABEL: Record<Attr, string> = { face: 'Gesicht', house: 'Haus', motion: 'Bewegung' };

export function OCraven() {
  const [att, setAtt] = useState<Attr>('motion');
  const [mov, setMov] = useState<Mover>('face');
  const d = OC[att][mov];
  const other = OC[att][mov === 'face' ? 'house' : 'face'];
  let text = '';
  if (att === 'face')
    text = `Gesicht beachtet → **FFA stark** (${d.FFA}), PPA schwach (${d.PPA}). Gleicher Ort wie das Haus – also wählt die Aufmerksamkeit **das Attribut/Objekt**, nicht den Ort.`;
  else if (att === 'house')
    text = `Haus beachtet → **PPA stärker** (${d.PPA}) als bei beachtetem Gesicht (0,4); FFA nur ${d.FFA} (vs. 2,4 bei beachtetem Gesicht).`;
  else
    text =
      mov === 'face'
        ? `Bewegung beachtet, das **Gesicht bewegt sich** → FFA **${d.FFA}** (vs. ${other.FFA}, wenn sich das Haus bewegt): Das **aufgabenirrelevante Attribut** (Gesicht) des beachteten Objekts wird **mitverstärkt**.`
        : `Bewegung beachtet, das **Haus bewegt sich** → PPA **${d.PPA}** (vs. ${other.PPA}, wenn sich das Gesicht bewegt), FFA nur ${d.FFA}: Das Haus als bewegtes Objekt wird **als Ganzes** verstärkt.`;
  return (
    <Shell
      title="Interaktiv: Gesicht und Haus am selben Ort (O'Craven et al., 1999)"
      note="Werte aus Abb. 34 (F. 64). Ortsbasierte Vorhersage: alle Attribute am beachteten Ort gleich verstärkt – egal, worauf man achtet. Objektbasierte Vorhersage: beachtetes Attribut + irrelevante Attribute desselben Objekts verstärkt (F. 63)."
    >
      <div className="ew-chiprow">
        <Seg
          label="Beachtetes Attribut"
          value={att}
          onChange={setAtt}
          options={[
            ['face', 'achte auf: Gesicht'],
            ['house', 'achte auf: Haus'],
            ['motion', 'achte auf: Bewegung'],
          ]}
        />
        <Seg
          label="Bewegtes Objekt"
          value={mov}
          onChange={setMov}
          options={[
            ['face', 'Gesicht bewegt sich'],
            ['house', 'Haus bewegt sich'],
          ]}
        />
      </div>
      <div className="pk-split kg-split-wide">
        <div className="kg-oc-stage" aria-label="Gesicht und Haus überlagert">
          <svg viewBox="0 0 200 150" className={'kg-oc-house' + (mov === 'house' ? ' moving' : '') + (att === 'house' || (att === 'motion' && mov === 'house') ? ' on' : '')} aria-hidden="true">
            <path d="M 40 75 L 100 25 L 160 75 Z" />
            <rect x={52} y={75} width={96} height={62} />
            <rect x={88} y={102} width={24} height={35} />
            <rect x={62} y={86} width={18} height={16} />
            <rect x={120} y={86} width={18} height={16} />
          </svg>
          <svg viewBox="0 0 200 150" className={'kg-oc-face' + (mov === 'face' ? ' moving' : '') + (att === 'face' || (att === 'motion' && mov === 'face') ? ' on' : '')} aria-hidden="true">
            <ellipse cx={100} cy={75} rx={42} ry={54} />
            <circle cx={84} cy={64} r={5} />
            <circle cx={116} cy={64} r={5} />
            <path d="M 82 98 Q 100 112 118 98" />
          </svg>
          <span className="kg-oc-label">beachtet: {ATTR_LABEL[att]}</span>
        </div>
        <div className="pk-detail">
          <Bars
            rows={[
              { label: 'FFA (Gesichter)', value: d.FFA, text: d.FFA.toFixed(1), color: 'var(--ew-s2)' },
              { label: 'PPA (Orte/Häuser)', value: d.PPA, text: d.PPA.toFixed(1), color: 'var(--ew-s3)' },
              { label: 'MT/MST (Bewegung)', value: d.MT, text: d.MT.toFixed(1), color: 'var(--ew-s1)' },
            ]}
            max={2.6}
          />
          <p className="small pk-mt">
            <Rich text={text} />
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ Teil 3 · Zuordnen: Ort, Objekt oder Zeit? ══════════════ */

const OO_CATS = [
  { id: 'ort', label: 'ortsbasiert', color: '#2a78d6' },
  { id: 'obj', label: 'objektbasiert', color: '#eb6834' },
  { id: 'zeit', label: 'zeitliche Selektion', color: '#1baf7a' },
];
const OO_ITEMS: SortItem[] = [
  { text: 'Scheinwerfer fester Grösse (Posner, 1980)', cat: 'ort', why: '(F. 52)' },
  { text: 'Gummilinse (Eriksen & St. James, 1986)', cat: 'ort', why: 'Fokus verschiebbar und in der Grösse verstellbar. (F. 53)' },
  { text: 'LaBerge (1983): flache vs. V-förmige RT-Kurve', cat: 'ort', why: 'Verhaltensbeleg für die Gummilinse. (F. 54–55)' },
  { text: 'Müller et al. (2003): grössere, aber schwächere V1-Aktivierung', cat: 'ort', why: 'Neuronaler Beleg für die Gummilinse. (F. 56–58)' },
  { text: 'Behrmann et al. (1998): Höcker auf einem Balken schneller verglichen', cat: 'obj', why: 'Objektvorteil trotz grösserem Abstand. (F. 59–60)' },
  { text: "O'Craven et al. (1999): Gesicht und Haus am selben Ort", cat: 'obj', why: 'Beachtetes Attribut + irrelevante Attribute desselben Objekts verstärkt. (F. 61–64)' },
  { text: 'Irrelevante Attribute desselben Objekts werden mitverarbeitet', cat: 'obj', why: '(F. 63–64)' },
  { text: 'Alle Attribute am beachteten Ort werden gleich verstärkt (Vorhersage)', cat: 'ort', why: 'Vorhersage der ortsbasierten Theorie. (F. 63)' },
  { text: 'T2 wird 200–500 ms nach T1 oft nicht erkannt', cat: 'zeit', why: 'Attentional Blink. (F. 50–51)' },
  { text: 'RSVP: Buchstaben schnell nacheinander am selben Ort', cat: 'zeit', why: 'Methode des Attentional Blink. (F. 50)' },
  { text: 'Je weiter der Fokus, desto geringer die «Auflösung»', cat: 'ort', why: 'Trade-off der Gummilinse. (F. 53)' },
  { text: 'Wechsel zu einem zweiten Objekt kostet Zeit', cat: 'obj', why: '(F. 60)' },
];

export function OrtObjektSort() {
  return (
    <Shell title="Zuordnen üben: Was wählt die Aufmerksamkeit aus?">
      <SortTrainer categories={OO_CATS} items={OO_ITEMS} prompt="Wohin gehört" />
    </Shell>
  );
}

/* ══════════════ Teil 4 · Doppelaufgaben: Flaschenhals, Telefonieren, Bremsweg ══════════════ */

export function Doppelaufgabe() {
  const [view, setView] = useState<'strayer' | 'bremsweg' | 'flaschenhals'>('strayer');
  const [phone, setPhone] = useState(true);
  const [kmh, setKmh] = useState(80);
  const [delay, setDelay] = useState(250);
  const v = kmh / 3.6;
  const s = v * (delay / 1000);
  return (
    <Shell
      title="Interaktiv: Wenn zwei Aufgaben um die zentrale Kognition konkurrieren"
      note="Strayer & Johnston (2001) aus Abb. 36 (F. 67); Byrne & Anderson (2001) und Schumacher et al. (2001) aus dem Lehrbuch (LB S. 68–69)."
    >
      <Seg
        label="Ansicht"
        value={view}
        onChange={setView}
        options={[
          ['strayer', 'Fahren + Handy'],
          ['bremsweg', 'Bremsweg-Rechner'],
          ['flaschenhals', 'Zentraler Flaschenhals'],
        ]}
      />
      {view === 'strayer' && (
        <div className="pk-split kg-split-wide">
          <div>
            <div className="kg-mini-h">Übersehene rote Ampeln</div>
            <Bars
              rows={[
                { label: 'ohne Handy', value: 0.03, text: '≈ 0,03', color: 'var(--ew-s3)', on: !phone },
                { label: 'mit Handy', value: 0.07, text: '≈ 0,07', color: 'var(--ew-s2)', on: phone },
              ]}
              max={0.08}
            />
            <div className="kg-mini-h pk-mt">Reaktionszeit</div>
            <Bars
              rows={[
                { label: 'ohne Handy', value: 530 - 450, text: '≈ 530 ms', color: 'var(--ew-s3)', on: !phone },
                { label: 'mit Handy', value: 585 - 450, text: '≈ 585 ms', color: 'var(--ew-s2)', on: phone },
              ]}
              max={150}
            />
          </div>
          <div className="pk-detail">
            <label className="ew-check">
              <input type="checkbox" checked={phone} onChange={(e) => setPhone(e.target.checked)} /> Telefongespräch während der Fahrt
            </label>
            <p className="small">
              <Rich
                text={
                  phone
                    ? 'Mit Handy etwa **doppelt so viele übersehene rote Ampeln** und **≈ 55 ms langsamer**. **Freisprechen hilft nicht** (Strayer & Drews, 2007): Das **Gespräch** belastet die zentrale Kognition. (LB S. 69)'
                    : 'Ohne Handy. **Radio/Hörbuch** stören **nicht**, und **Beifahrer** passen ihr Gespräch an die Verkehrslage an. (LB S. 69)'
                }
              />
            </p>
          </div>
        </div>
      )}
      {view === 'bremsweg' && (
        <div className="pk-detail">
          <div className="pk-sliders3 two">
            <label className="pk-slider">
              <span>
                Geschwindigkeit: <strong>{kmh} km/h</strong> (= {v.toFixed(1)} m/s)
              </span>
              <input type="range" min={30} max={130} step={5} value={kmh} onChange={(e) => setKmh(+e.target.value)} />
            </label>
            <label className="pk-slider">
              <span>
                Reaktionsverzögerung: <strong>{delay} ms</strong>
              </span>
              <input type="range" min={50} max={1000} step={5} value={delay} onChange={(e) => setDelay(+e.target.value)} />
            </label>
          </div>
          <div className="kg-road" aria-label={`Zusätzlicher Weg ${s.toFixed(1)} Meter`}>
            <span className="kg-road-car">🚗</span>
            <span className="kg-road-extra" style={{ width: `${Math.min(100, (s / 40) * 100)}%` }} />
          </div>
          <p>
            <strong>s = v · t</strong> = {v.toFixed(1)} m/s · {(delay / 1000).toFixed(2)} s ≈ <strong>{s.toFixed(1)} m</strong> zusätzlicher Weg vor dem Bremsen.
          </p>
          <div className="ew-chiprow">
            <button className="btn ghost small" onClick={() => { setKmh(80); setDelay(250); }}>
              Folie: 80 km/h, 250 ms
            </button>
            <button className="btn ghost small" onClick={() => { setKmh(80); setDelay(55); }}>
              Strayer: +55 ms bei 80 km/h
            </button>
          </div>
          <p className="small muted pk-mt">Folie: «250 ms ≙ 5,5 m bei 80 km/h» – exakt 5,6 m (Rundung). (F. 67)</p>
        </div>
      )}
      {view === 'flaschenhals' && (
        <div className="pk-detail">
          <div className="kg-timeline">
            <div className="kg-tl-row">
              <span>Aufgabe A allein</span>
              <span className="kg-tl-track">
                <span className="kg-seg p1" style={{ width: `${(0.88 / 2.1) * 100}%` }}>
                  0,88 s
                </span>
              </span>
            </div>
            <div className="kg-tl-row">
              <span>Aufgabe B allein</span>
              <span className="kg-tl-track">
                <span className="kg-seg p2" style={{ width: `${(1.05 / 2.1) * 100}%` }}>
                  1,05 s
                </span>
              </span>
            </div>
            <div className="kg-tl-row">
              <span>A + B gleichzeitig</span>
              <span className="kg-tl-track">
                <span className="kg-seg mo" style={{ width: `${(1.99 / 2.1) * 100}%` }}>
                  1,99 s &gt; 0,88 + 1,05
                </span>
              </span>
            </div>
          </div>
          <p className="small">
            <Rich text="**Byrne & Anderson (2001):** Zwei **denkintensive** Aufgaben gleichzeitig dauern **länger als die Summe** → kein Parallelbetrieb, **zusätzliche Wechselkosten**. **Schumacher et al. (2001):** Zwei **sehr einfache** Aufgaben laufen nach mehrtägiger Übung fast **ohne Zeitverlust** parallel (**perfect time-sharing**) – die zentrale Kognition wird nur kurz gebraucht. (LB S. 68–69)" />
          </p>
          <p className="small muted">Wahrnehmung und Motorik können parallel laufen – der Engpass ist die zentrale Kognition. (LB S. 70)</p>
        </div>
      )}
    </Shell>
  );
}

/* ══════════════ Teil 4 · Multiple Object Tracking (Selbstversuch) ══════════════ */

const MOT_LIMIT: [number, number][] = [
  [1, 15.8],
  [2, 11.1],
  [3, 8.3],
  [4, 5.8],
  [5, 3.4],
  [6, 2],
  [7, 1],
  [8, 0.5],
];
const MOT_N = 10;
const MOT_W = 400;
const MOT_H = 260;
const MOT_R = 11;
const MOT_SPEED: Record<string, number> = { langsam: 60, mittel: 120, schnell: 200 };

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function makeDots(): Dot[] {
  const dots: Dot[] = [];
  while (dots.length < MOT_N) {
    const x = MOT_R + 10 + Math.random() * (MOT_W - 2 * MOT_R - 20);
    const y = MOT_R + 10 + Math.random() * (MOT_H - 2 * MOT_R - 20);
    if (dots.every((d) => Math.hypot(d.x - x, d.y - y) > 3 * MOT_R)) {
      const a = Math.random() * Math.PI * 2;
      dots.push({ x, y, vx: Math.cos(a), vy: Math.sin(a) });
    }
  }
  return dots;
}

type MotStage = 'idle' | 'cue' | 'move' | 'pick' | 'fb';

export function Mot() {
  const [k, setK] = useState(3);
  const [speed, setSpeed] = useState<'langsam' | 'mittel' | 'schnell'>('mittel');
  const [stage, setStage] = useState<MotStage>('idle');
  const [dots, setDots] = useState<Dot[]>([]);
  const [targets, setTargets] = useState<number[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [log, setLog] = useState<{ k: number; speed: string; ok: number }[]>([]);
  const ref = useRef<Dot[]>([]);

  useEffect(() => {
    if (stage === 'cue') {
      const id = window.setTimeout(() => setStage('move'), 2000);
      return () => window.clearTimeout(id);
    }
    if (stage !== 'move') return;
    let raf = 0;
    let last = performance.now();
    const end = last + 6000;
    const px = MOT_SPEED[speed];
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ds = ref.current.map((d) => {
        let { x, y, vx, vy } = d;
        // leichte Richtungsänderungen
        const turn = (Math.random() - 0.5) * 0.25;
        const c = Math.cos(turn);
        const s = Math.sin(turn);
        [vx, vy] = [vx * c - vy * s, vx * s + vy * c];
        x += vx * px * dt;
        y += vy * px * dt;
        if (x < MOT_R || x > MOT_W - MOT_R) {
          vx = -vx;
          x = Math.max(MOT_R, Math.min(MOT_W - MOT_R, x));
        }
        if (y < MOT_R || y > MOT_H - MOT_R) {
          vy = -vy;
          y = Math.max(MOT_R, Math.min(MOT_H - MOT_R, y));
        }
        return { x, y, vx, vy };
      });
      ref.current = ds;
      setDots(ds);
      if (now < end) raf = requestAnimationFrame(step);
      else setStage('pick');
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [stage, speed]);

  const start = () => {
    const ds = makeDots();
    ref.current = ds;
    setDots(ds);
    setTargets(shuffle(Array.from({ length: MOT_N }, (_, i) => i)).slice(0, k));
    setPicked([]);
    setStage('cue');
  };
  const click = (i: number) => {
    if (stage !== 'pick') return;
    const p = picked.includes(i) ? picked.filter((x) => x !== i) : picked.length < k ? [...picked, i] : picked;
    setPicked(p);
    if (p.length === k) {
      setLog((l) => [...l, { k, speed, ok: p.filter((x) => targets.includes(x)).length }]);
      setStage('fb');
    }
  };
  const lastRun = log[log.length - 1];

  return (
    <Shell
      title="Selbstversuch: Multiple Object Tracking"
      note="Ablauf wie F. 68: (a) Ziele kurz rot markiert → (b) alle gleich und in Bewegung (6 s) → (c) Stopp – klicke die Ziele an. Probiere mehr Ziele und höhere Geschwindigkeit: Der Trade-off Anzahl ↔ Geschwindigkeit wird spürbar."
    >
      <div className="ew-chiprow">
        <Seg
          label="Anzahl Ziele"
          value={String(k)}
          onChange={(v) => setK(+v)}
          options={[1, 2, 3, 4, 5].map((n) => [String(n), `${n} ${n === 1 ? 'Ziel' : 'Ziele'}`] as [string, string])}
        />
        <Seg
          label="Geschwindigkeit"
          value={speed}
          onChange={setSpeed}
          options={[
            ['langsam', 'langsam'],
            ['mittel', 'mittel'],
            ['schnell', 'schnell'],
          ]}
        />
      </div>
      <div className="pk-split kg-split-wide">
        <div className="kg-mot-stage">
          <svg viewBox={`0 0 ${MOT_W} ${MOT_H}`} role="img" aria-label="Bewegte Punkte">
            {stage === 'idle' ? (
              <text x={MOT_W / 2} y={MOT_H / 2} className="kg-search-fix">
                Start drücken
              </text>
            ) : (
              dots.map((d, i) => {
                let cls = 'kg-mot-dot';
                if (stage === 'cue' && targets.includes(i)) cls += ' target';
                if (stage === 'pick' && picked.includes(i)) cls += ' picked';
                if (stage === 'fb') {
                  if (targets.includes(i)) cls += picked.includes(i) ? ' hit' : ' target';
                  else if (picked.includes(i)) cls += ' wrong';
                }
                return (
                  <circle
                    key={i}
                    cx={d.x}
                    cy={d.y}
                    r={MOT_R}
                    className={cls}
                    role={stage === 'pick' ? 'button' : undefined}
                    tabIndex={stage === 'pick' ? 0 : undefined}
                    onClick={() => click(i)}
                    onKeyDown={keyAct(() => click(i))}
                  />
                );
              })
            )}
          </svg>
        </div>
        <div className="pk-detail">
          <p className="small">
            {stage === 'idle' && 'Merke dir die rot markierten Punkte und verfolge sie nur mit den Augen bzw. der Aufmerksamkeit.'}
            {stage === 'cue' && <strong>Merke dir die roten Punkte …</strong>}
            {stage === 'move' && <strong>Verfolgen!</strong>}
            {stage === 'pick' && (
              <strong>
                Klicke die {k} Ziele an ({picked.length}/{k}).
              </strong>
            )}
            {stage === 'fb' && lastRun && (
              <>
                <strong>
                  {lastRun.ok} von {lastRun.k} Zielen gefunden.
                </strong>{' '}
                Grün = getroffen, rot = verpasstes Ziel, grau-rot = falsch gewählt.
              </>
            )}
          </p>
          {stage !== 'cue' && stage !== 'move' && (
            <button className="btn small" onClick={start}>
              {stage === 'idle' ? 'Start' : 'Nächster Durchgang'}
            </button>
          )}
          {log.length > 0 && (
            <table className="kg-slope-table pk-mt">
              <thead>
                <tr>
                  <th>Ziele</th>
                  <th>Tempo</th>
                  <th>gefunden</th>
                </tr>
              </thead>
              <tbody>
                {log.slice(-6).map((r, i) => (
                  <tr key={i}>
                    <td>{r.k}</td>
                    <td>{r.speed}</td>
                    <td>
                      {r.ok}/{r.k}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <details className="pk-mt">
        <summary className="small">Ergebnis der Folie: «Speed limit» je Anzahl Ziele (F. 68)</summary>
        <LineChart
          label="Speed limit nach Anzahl Ziele"
          series={[{ label: 'Speed limit', cls: 's1', pts: MOT_LIMIT }]}
          x={[0, 9]}
          y={[0, 18]}
          xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
          yTicks={[0, 4, 8, 12, 16]}
          xLabel="Anzahl Ziele"
          yLabel="Speed limit (°/s)"
          H={200}
        />
      </details>
    </Shell>
  );
}

/* ══════════════ Teil 4 · Green & Bavelier (2006) ══════════════ */

const GB = {
  action: {
    pre: [0.97, 0.91, 0.855, 0.67, 0.625, 0.57, 0.555],
    post: [0.97, 0.935, 0.895, 0.83, 0.7, 0.71, 0.625],
  },
  tetris: {
    pre: [0.95, 0.94, 0.865, 0.75, 0.665, 0.645, 0.57],
    post: [0.95, 0.9, 0.815, 0.75, 0.665, 0.59, 0.57],
  },
};

export function GreenBavelier() {
  const [grp, setGrp] = useState<'action' | 'tetris'>('action');
  const d = GB[grp];
  const pts = (v: number[]) => v.map((y, i) => [i + 1, y * 100] as [number, number]);
  return (
    <Shell
      title="Interaktiv: Action-Videospiel vs. Tetris (Green & Bavelier, 2006)"
      note="MOT-Leistung im Prä-Post-Vergleich, je N = 16; Werte aus Abb. 38–39 (F. 70–71) abgelesen. ** = signifikant (bei 4 und 6 Kreisen in der Action-Gruppe)."
    >
      <Seg
        label="Gruppe"
        value={grp}
        onChange={setGrp}
        options={[
          ['action', 'Experimentalgruppe: Action (30 h)'],
          ['tetris', 'Kontrollgruppe: Tetris'],
        ]}
      />
      <div className="pk-split kg-split-wide">
        <div>
          <LineChart
            label="Anteil korrekt nach Anzahl Kreise"
            series={[
              { label: 'Vortest', cls: 'mu', pts: pts(d.pre) },
              { label: 'Nachtest', cls: grp === 'action' ? 's2' : 's1', pts: pts(d.post), dashed: true, hollow: true },
            ]}
            x={[0.5, 7.5]}
            y={[50, 100]}
            xTicks={[1, 2, 3, 4, 5, 6, 7]}
            yTicks={[50, 60, 70, 80, 90, 100]}
            xLabel="Anzahl zu verfolgender Kreise"
            yLabel="% korrekt"
            fmtY={(v) => `${v}`}
          >
            {(sx, sy) =>
              grp === 'action' ? (
                <>
                  <text className="pk-t b" x={sx(4)} y={sy(76)}>
                    **
                  </text>
                  <text className="pk-t b" x={sx(6)} y={sy(66)}>
                    **
                  </text>
                </>
              ) : null
            }
          </LineChart>
          <Legend
            items={[
              { label: 'Vortest', cls: 'mu' },
              { label: 'Nachtest', cls: grp === 'action' ? 's2' : 's1', dashed: true },
            ]}
          />
        </div>
        <div className="pk-detail">
          <p className="small">
            <Rich
              text={
                grp === 'action'
                  ? 'Nach **30 h Action-Videospiel** deutlich besser – vor allem bei **vielen Kreisen** (signifikant bei **4 und 6**). → Aufmerksamkeit ist **trainierbar**, wenn das Training **verteilte Aufmerksamkeit auf viele Objekte** fordert.'
                  : '**Tetris:** Vor- und Nachtest **praktisch gleich**. Die Kontrollgruppe schliesst aus, dass schon **Testwiederholung** oder **Videospielen allgemein** wirkt.'
              }
            />
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ Teil 4 · Aufmerksamkeit und Bewusstsein (F. 72) ══════════════ */

type BwNode = 'input' | 'beachtet' | 'nicht' | 'bewusst' | 'unbewusst';
const BW_TEXT: Record<BwNode, string> = {
  input: '**Inputs** aus der Umwelt werden entweder **beachtet** oder **nicht beachtet**. (F. 72)',
  beachtet: '**Beachtet:** kann **bewusst** werden – muss aber nicht. Aufmerksamkeit ist **notwendig, aber nicht hinreichend** für Bewusstsein. (F. 72)',
  nicht:
    '**Nicht beachtet:** bleibt **nur unbewusst**. Beispiel: **Gorilla** im Lungen-CT (83 % der Radiologen übersahen ihn; Drew et al., 2013) bzw. im Basketball-Video (Simons & Chabris, 1999). (F. 73; LB S. 62–63)',
  bewusst: '**Bewusst** = kann **berichtet** werden («bewusstes» berichten). Nur Beachtetes kann hierher gelangen. (F. 72)',
  unbewusst:
    '**Unbewusst:** zeigt sich höchstens in verschiedenen Stufen des **Primings** (erleichterte Verarbeitung eines zuvor gesehenen Reizes **ohne Erinnerung**). Erreichbar von beachteten **und** nicht beachteten Inputs. (F. 72)',
};

export function Bewusstsein() {
  const [sel, setSel] = useState<BwNode>('nicht');
  const node = (id: BwNode, x: number, y: number, w: number, h: number, label: string, cls: string) => (
    <g className={'pk-hit kg-bw ' + cls + (sel === id ? ' on' : '')} role="button" tabIndex={0} onClick={() => setSel(id)} onKeyDown={keyAct(() => setSel(id))}>
      <rect x={x} y={y} width={w} height={h} rx={8} />
      <text className="pk-t b" x={x + w / 2} y={y + h / 2 + 4}>
        {label}
      </text>
    </g>
  );
  const arrow = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} className="kg-arrow-line" markerEnd="url(#kg-bw-arr)" />;
  return (
    <Shell title="Interaktiv: Aufmerksamkeit und Bewusstsein (F. 72)" note="Kästchen anklicken. Schema nach Abb. 40.">
      <div className="pk-split kg-split-wide">
        <svg viewBox="0 0 420 190" className="pk-svg" role="img" aria-label="Modell Aufmerksamkeit und Bewusstsein">
          <defs>
            <marker id="kg-bw-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="kg-arrow-head" />
            </marker>
          </defs>
          {node('input', 6, 70, 64, 44, 'Inputs', 'in')}
          {node('beachtet', 120, 14, 100, 84, 'beachtet', 'att')}
          {node('nicht', 120, 116, 100, 56, 'nicht beachtet', 'natt')}
          {node('bewusst', 290, 14, 110, 52, 'bewusst', 'con')}
          {node('unbewusst', 290, 100, 110, 72, 'unbewusst', 'uncon')}
          {arrow(70, 84, 118, 56)}
          {arrow(70, 100, 118, 142)}
          {arrow(220, 40, 288, 40)}
          {arrow(220, 80, 288, 124)}
          {arrow(220, 144, 288, 148)}
          <text className="pk-t s" x={345} y={82}>
            → berichten
          </text>
          <text className="pk-t s" x={345} y={186}>
            → Priming
          </text>
        </svg>
        <div className="pk-detail">
          <p className="small">
            <Rich text={BW_TEXT[sel]} />
          </p>
        </div>
      </div>
    </Shell>
  );
}
