import { useState, type ReactNode } from 'react';
import type { WidgetId } from '../model';
import { Seg, Shell, SortTrainer, type SortItem } from '../../kognitiv/components/WidgetKit';
import { Rich } from './Rich';
import {
  betas,
  f,
  fr,
  geoMean,
  mean,
  meanAbsDev,
  median,
  modes,
  parseList,
  partial,
  pearson,
  phi,
  quartiles,
  regression,
  saq,
  sd,
  sorted,
  sum,
  variance,
} from '../stats';

export function Widget({ id }: { id: WidgetId }) {
  switch (id) {
    case 'skalen-sort':
      return <SkalenSort />;
    case 'lage-rechner':
      return <LageRechner />;
    case 'kennwert-sort':
      return <KennwertSort />;
    case 'gewichtet':
      return <Gewichtet />;
    case 'streuung-rechner':
      return <StreuungRechner />;
    case 'verteilungen':
      return <Verteilungen />;
    case 'normal':
      return <Normal />;
    case 'schiefe-sort':
      return <SchiefeSort />;
    case 'quartile':
      return <Quartile />;
    case 'scatter':
      return <Scatter />;
    case 'kreuzprodukt':
      return <Scatter quadrants />;
    case 'partial':
      return <Partial />;
    case 'kausal-sort':
      return <KausalSort />;
    case 'regression':
      return <RegressionWidget />;
    case 'varianz-zerlegung':
      return <VarianzZerlegung />;
    case 'zwert':
      return <ZWert />;
    case 'beta':
      return <Beta />;
  }
}

/* ───────────── Bausteine ───────────── */

function Stat({ label, value, sub }: { label: ReactNode; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="qm-stat">
      <span className="qm-stat-label">{label}</span>
      <span className="qm-stat-value">{value}</span>
      {sub && <span className="qm-stat-sub">{sub}</span>}
    </div>
  );
}

function DataInput({ value, onChange, presets }: { value: string; onChange: (v: string) => void; presets?: [string, string][] }) {
  return (
    <div className="qm-datainput">
      <label>
        <span className="muted small">Deine Daten (mit Leerzeichen oder Semikolon trennen, Dezimalkomma erlaubt)</span>
        <input type="text" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
      {presets && (
        <div className="ew-chiprow">
          {presets.map(([label, data]) => (
            <button key={label} className="ew-chipbtn" onClick={() => onChange(data)}>
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, show }: { label: ReactNode; value: number; min: number; max: number; step: number; onChange: (v: number) => void; show?: string }) {
  return (
    <label className="pk-slider">
      <span>
        {label}: <strong>{show ?? f(value)}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </label>
  );
}

/* ───────────── Kapitel 1 ───────────── */

const SKALEN_ITEMS: SortItem[] = [
  { text: 'Lieblingsfarbe', cat: 'nom', why: 'Nur gleich/verschieden, keine Rangfolge.' },
  { text: 'Kanton des Wohnorts', cat: 'nom', why: 'Kategorien ohne Rangfolge (F. 18).' },
  { text: 'Diagnose (Depression, Angststörung, …)', cat: 'nom', why: 'Kategorien ohne Rangfolge.' },
  { text: 'Rückennummer im Fussball', cat: 'nom', why: 'Die Zahl ist nur ein Name – Nummer 10 ist nicht «mehr» als 5.' },
  { text: 'Höchster Bildungsabschluss', cat: 'ord', why: 'Rangfolge, aber ungleiche Abstände (F. 26).' },
  { text: 'Schulnoten', cat: 'ord', why: 'Auf den Folien als ordinal behandelt (F. 32).' },
  { text: 'Antwort «nie – selten – manchmal – oft»', cat: 'ord', why: 'Rangfolge ohne gesicherte gleiche Abstände.' },
  { text: 'Windstärke (Beaufort)', cat: 'ord', why: 'Rangfolge (F. 26).' },
  { text: 'Platzierung im Marathon (1., 2., 3.)', cat: 'ord', why: 'Der Abstand zwischen 1. und 2. kann 2 Sekunden oder 2 Minuten sein.' },
  { text: 'Temperatur in °C', cat: 'int', why: 'Gleiche Abstände, aber 0 °C ist kein echter Nullpunkt (F. 33).' },
  { text: 'IQ', cat: 'int', why: 'Gleiche Abstände, willkürlicher Nullpunkt (F. 33).' },
  { text: 'Jahreszahl (z. B. 1879)', cat: 'int', why: 'Das Jahr 0 ist willkürlich gesetzt.' },
  { text: 'Reaktionszeit in ms', cat: 'ver', why: 'Echter Nullpunkt, «doppelt so lang» sinnvoll.' },
  { text: 'Einkommen in CHF', cat: 'ver', why: 'Echter Nullpunkt (F. 38).' },
  { text: 'Körpergewicht in kg', cat: 'ver', why: 'Echter Nullpunkt (F. 38).' },
  { text: 'Anzahl Geschwister', cat: 'ver', why: 'Natürliche Zähleinheit (streng genommen Absolutskala) mit echtem Nullpunkt.' },
];

function SkalenSort() {
  return (
    <Shell title="Training: Welches Skalenniveau?" note="Prüffragen: Rangfolge? → ordinal. Gleiche Abstände? → intervall. Echter Nullpunkt? → verhältnis.">
      <SortTrainer
        categories={[
          { id: 'nom', label: 'Nominal' },
          { id: 'ord', label: 'Ordinal' },
          { id: 'int', label: 'Intervall' },
          { id: 'ver', label: 'Verhältnis/Absolut' },
        ]}
        items={SKALEN_ITEMS}
        prompt="Skalenniveau von"
        limit={10}
      />
    </Shell>
  );
}

/* ───────────── Kapitel 2 ───────────── */

function LageRechner() {
  const [text, setText] = useState('2 3 5 5 6 7 7 8 10');
  const data = parseList(text);
  const n = data.length;
  const s = sorted(data);
  const ok = n > 0;
  const m = ok ? modes(data) : null;
  const pos = (n + 1) / 2;
  const midIdx = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
  const geo = ok && data.every((v) => v > 0) ? geoMean(data) : null;
  return (
    <Shell
      title="Rechner: Lagemasse"
      note="Probier es aus: Füge einen Extremwert hinzu (z. B. 100) und beobachte, wie stark sich das Mittel verschiebt – der Median kaum."
    >
      <DataInput
        value={text}
        onChange={setText}
        presets={[
          ['Folie 28', '2 3 5 5 6 7 7 8 10'],
          ['Folie 35', '1 2 7 8 9 21'],
          ['mit Ausreisser', '2 2 3 4 200000'],
          ['n gerade', '9 2 7 6 3 9 4 8 9 6'],
        ]}
      />
      {ok ? (
        <>
          <div className="qm-sorted" aria-label="Sortierte Werte">
            {s.map((v, i) => (
              <span key={i} className={'qm-cell' + (midIdx.includes(i) ? ' mid' : '')}>
                <small>{i + 1}</small>
                {f(v, 3)}
              </span>
            ))}
          </div>
          <p className="muted small">
            Sortiert, n = {n}. Median-Position (n+1)/2 = {f(pos, 1)}
            {n % 2 === 0 ? ` → Mittel der Positionen ${n / 2} und ${n / 2 + 1}` : ''}.
          </p>
          <div className="qm-stats">
            <Stat label="Modus" value={m && m.count > 1 ? m.values.map((v) => f(v, 3)).join(' / ') : '–'} sub={m && m.count > 1 ? `${m.count}-mal${m.values.length > 1 ? ', mehrgipflig' : ''}` : 'jeder Wert nur einmal'} />
            <Stat label="Median" value={f(median(data), 3)} />
            <Stat label="Arithm. Mittel" value={f(mean(data), 3)} sub={`Σ = ${f(sum(data), 3)} / ${n}`} />
            <Stat label="Geom. Mittel" value={geo === null ? '–' : f(geo, 3)} sub={geo === null ? 'nur für positive Werte' : undefined} />
          </div>
        </>
      ) : (
        <p className="muted">Gib mindestens einen Wert ein.</p>
      )}
    </Shell>
  );
}

const KENNWERT_ITEMS: SortItem[] = [
  { text: 'Häufigste Parteipräferenz in einer Umfrage', cat: 'modus', why: 'Nominal → Modus.' },
  { text: 'Typisches Monatseinkommen in einem Dorf mit einem Milliardär', cat: 'median', why: 'Extremer Ausreisser → Median (F. 45).' },
  { text: 'Mittlere Zufriedenheit «gar nicht – wenig – mittel – sehr»', cat: 'median', why: 'Ordinal → Median.' },
  { text: 'Durchschnittliche Punktzahl in einem symmetrisch verteilten Test', cat: 'mittel', why: 'Intervall, keine Ausreisser → arithmetisches Mittel.' },
  { text: 'Durchschnittliche jährliche Zinsrate über 5 Jahre', cat: 'geo', why: 'Multiplikative Veränderung → geometrisches Mittel (F. 39).' },
  { text: 'Mittlere Körpergrösse von Erwachsenen eines Geschlechts', cat: 'mittel', why: 'Verhältnisskala, annähernd normalverteilt.' },
  { text: 'Typische Reaktionszeit (stark rechtsschief, einzelne sehr lange Zeiten)', cat: 'median', why: 'Schiefe Verteilung → Median zusätzlich bzw. stattdessen, mit Begründung.' },
  { text: 'Häufigster Studiengang im Jahrgang', cat: 'modus', why: 'Nominal → Modus.' },
  { text: 'Mittlere Tonhöhe zwischen zwei Tönen', cat: 'geo', why: 'Nicht-lineare Wahrnehmung → geometrisches Mittel (F. 39).' },
  { text: 'Durchschnittliche Anzahl Therapiesitzungen (symmetrisch, 8–14)', cat: 'mittel', why: 'Zählvariable ohne Ausreisser → arithmetisches Mittel.' },
];

function KennwertSort() {
  return (
    <Shell title="Training: Welcher Mittelwert passt?" note="Rezept: 1. Skalenniveau → maximal zulässig. 2. Ausreisser/Schiefe → Median. 3. Wachstum/Verhältnisse → geometrisch (F. 45).">
      <SortTrainer
        categories={[
          { id: 'modus', label: 'Modus' },
          { id: 'median', label: 'Median' },
          { id: 'mittel', label: 'Arithm. Mittel' },
          { id: 'geo', label: 'Geom. Mittel' },
        ]}
        items={KENNWERT_ITEMS}
        prompt="Bester Kennwert für"
      />
    </Shell>
  );
}

function Gewichtet() {
  const [g, setG] = useState([
    { n: 3, m: 12000 },
    { n: 15, m: 5000 },
  ]);
  const N = g.reduce((a, x) => a + x.n, 0);
  const weighted = g.reduce((a, x) => a + x.n * x.m, 0) / N;
  const unweighted = mean(g.map((x) => x.m));
  const set = (i: number, k: 'n' | 'm', v: number) => setG(g.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <Shell title="Rechner: Gewichtetes Mittel" note="Je ungleicher die Gruppengrössen, desto grösser der Fehler des ungewichteten Mittels.">
      <div className="qm-groups">
        {g.map((x, i) => (
          <div key={i} className="qm-group">
            <strong>Gruppe {i + 1}</strong>
            <label>
              n = <input type="number" min={1} value={x.n} onChange={(e) => set(i, 'n', Math.max(1, +e.target.value || 1))} />
            </label>
            <label>
              ȳ = <input type="number" value={x.m} onChange={(e) => set(i, 'm', +e.target.value || 0)} />
            </label>
          </div>
        ))}
        <div className="ew-chiprow">
          {g.length < 4 && (
            <button className="ew-chipbtn" onClick={() => setG([...g, { n: 5, m: 8000 }])}>
              + Gruppe
            </button>
          )}
          {g.length > 2 && (
            <button className="ew-chipbtn" onClick={() => setG(g.slice(0, -1))}>
              − Gruppe
            </button>
          )}
        </div>
      </div>
      <p className="pk-calc">
        ȳ = ({g.map((x) => `${x.n} · ${f(x.m)}`).join(' + ')}) / {N} = <strong className="pk-big">{f(weighted)}</strong>
      </p>
      <p className="muted small">
        Ungewichtet (falsch bei ungleichen Gruppen): {f(unweighted)} · Unterschied {f(unweighted - weighted)}
      </p>
    </Shell>
  );
}

/* ───────────── Kapitel 3 ───────────── */

function StreuungRechner() {
  const [text, setText] = useState('2 4 4 5 10');
  const data = parseList(text);
  const n = data.length;
  if (n < 2)
    return (
      <Shell title="Rechner: Streuungsmasse">
        <DataInput value={text} onChange={setText} />
        <p className="muted">Gib mindestens zwei Werte ein.</p>
      </Shell>
    );
  const m = mean(data);
  const SAQ = saq(data);
  return (
    <Shell title="Rechner: Streuungsmasse mit Rechenschema" note="Die Spalte y − ȳ summiert sich immer zu 0 – deshalb quadriert man (oder nimmt Beträge).">
      <DataInput
        value={text}
        onChange={setText}
        presets={[
          ['Beispiel', '2 4 4 5 10'],
          ['Kontrollfrage 1', '3 8 5 5 12 7'],
          ['Überholabstände (F. 57)', '29 27 29 25 30 29 30 37 27 29'],
        ]}
      />
      <div className="ew-table-scroll qm-mini-table">
        <table>
          <thead>
            <tr>
              <th>y</th>
              <th>y − ȳ</th>
              <th>|y − ȳ|</th>
              <th>(y − ȳ)²</th>
            </tr>
          </thead>
          <tbody>
            {data.map((v, i) => (
              <tr key={i}>
                <td>{f(v, 3)}</td>
                <td>{f(v - m, 3)}</td>
                <td>{f(Math.abs(v - m), 3)}</td>
                <td>{f((v - m) ** 2, 3)}</td>
              </tr>
            ))}
            <tr className="qm-sum">
              <td>Σ = {f(sum(data), 3)}</td>
              <td>{f(0)} ✓</td>
              <td>{f(sum(data.map((v) => Math.abs(v - m))), 3)}</td>
              <td>SAQ = {f(SAQ, 3)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="qm-stats">
        <Stat label="ȳ" value={f(m, 3)} />
        <Stat label="Range" value={f(Math.max(...data) - Math.min(...data), 3)} sub={`${f(Math.max(...data), 3)} − ${f(Math.min(...data), 3)}`} />
        <Stat label="e" value={f(meanAbsDev(data), 3)} sub={`Σ|y − ȳ| / ${n}`} />
        <Stat label="s² (n − 1)" value={f(variance(data), 3)} sub={`${f(SAQ, 3)} / ${n - 1}`} />
        <Stat label="s (n − 1)" value={f(sd(data), 3)} sub="√s²" />
        <Stat label="s (÷ n)" value={f(sd(data, true), 3)} sub="zum Vergleich" />
      </div>
    </Shell>
  );
}

const DISTS: Record<string, { label: string; counts: number[]; text: string }> = {
  A: { label: 'A', counts: [0, 0, 20, 0, 0], text: 'Alle haben 3 Punkte: keine Streuung.' },
  B: { label: 'B', counts: [10, 0, 0, 0, 10], text: 'Maximale Streuung – niemand hat 3 Punkte.' },
  C: { label: 'C', counts: [4, 4, 4, 4, 4], text: 'Gleichverteilt: kein typischer Wert.' },
  D: { label: 'D', counts: [1, 5, 8, 5, 1], text: 'Werte nahe am Mittel, symmetrisch.' },
};

function Verteilungen() {
  const [k, setK] = useState<keyof typeof DISTS>('D');
  const d = DISTS[k];
  const data = d.counts.flatMap((c, i) => Array(c).fill(i + 1) as number[]);
  const max = 20;
  return (
    <Shell title="Vier Kurse, gleiches Mittel" note="Daten wie F. 50–53 (je 20 Personen, Punkte 1–5).">
      <Seg value={k} onChange={setK} label="Verteilung" options={Object.keys(DISTS).map((x) => [x, `Kurs ${x}`]) as [keyof typeof DISTS, string][]} />
      <svg viewBox="0 0 300 130" className="qm-svg" role="img" aria-label={`Häufigkeiten Kurs ${k}`}>
        {d.counts.map((c, i) => (
          <g key={i}>
            <rect x={20 + i * 55} y={110 - (c / max) * 100} width={40} height={(c / max) * 100} className="qm-bar" />
            <text x={40 + i * 55} y={124} textAnchor="middle" className="qm-axis">
              {i + 1}
            </text>
            {c > 0 && (
              <text x={40 + i * 55} y={106 - (c / max) * 100} textAnchor="middle" className="qm-axis">
                {c}
              </text>
            )}
          </g>
        ))}
        <line x1={40 + 2 * 55} x2={40 + 2 * 55} y1={5} y2={112} className="qm-meanline" />
      </svg>
      <p className="small">{d.text}</p>
      <div className="qm-stats">
        <Stat label="ȳ" value={f(mean(data))} />
        <Stat label="e" value={f(meanAbsDev(data))} />
        <Stat label="s² (n − 1)" value={f(variance(data))} />
        <Stat label="s" value={f(sd(data))} />
      </div>
    </Shell>
  );
}

/** Normalverteilungskurve mit schraffierter Fläche */
function NormalCurve({ from, to, label }: { from: number; to: number; label?: string }) {
  const X = (z: number) => 150 + z * 40;
  const Y = (z: number) => 120 - Math.exp((-z * z) / 2) * 100;
  const path = (a: number, b: number) => {
    const pts: string[] = [];
    for (let z = a; z <= b + 1e-9; z += 0.05) pts.push(`${X(z).toFixed(1)},${Y(z).toFixed(1)}`);
    return pts;
  };
  const lo = Math.max(-3.6, from);
  const hi = Math.min(3.6, to);
  return (
    <svg viewBox="0 0 300 140" className="qm-svg" role="img" aria-label={label ?? 'Normalverteilung'}>
      {hi > lo && <polygon points={[`${X(lo)},120`, ...path(lo, hi), `${X(hi)},120`].join(' ')} className="qm-area" />}
      <polyline points={path(-3.6, 3.6).join(' ')} className="qm-curve" />
      <line x1={0} x2={300} y1={120} y2={120} className="qm-axisline" />
      {[-3, -2, -1, 0, 1, 2, 3].map((z) => (
        <g key={z}>
          <line x1={X(z)} x2={X(z)} y1={120} y2={124} className="qm-axisline" />
          <text x={X(z)} y={135} textAnchor="middle" className="qm-axis">
            {z === 0 ? 'ȳ' : `${z > 0 ? '+' : '−'}${Math.abs(z)}s`}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Normal() {
  const [mode, setMode] = useState<'unter' | 'ueber' | 'zwischen'>('unter');
  const [iq, setIq] = useState(115);
  const z = (iq - 100) / 15;
  const p = mode === 'unter' ? phi(z) : mode === 'ueber' ? 1 - phi(z) : phi(Math.abs(z)) - phi(-Math.abs(z));
  const [from, to] = mode === 'unter' ? [-4, z] : mode === 'ueber' ? [z, 4] : [-Math.abs(z), Math.abs(z)];
  return (
    <Shell title="Normalverteilung am Beispiel IQ (ȳ = 100, s = 15)" note="Exakte Fläche aus der Standardnormalverteilung; die Faustregel 68–95–99,7 gilt bei z = 1, 2, 3.">
      <Seg
        value={mode}
        onChange={setMode}
        label="Fläche"
        options={[
          ['unter', 'unterhalb'],
          ['ueber', 'oberhalb'],
          ['zwischen', 'zwischen ± '],
        ]}
      />
      <Slider label="IQ" value={iq} min={55} max={145} step={1} onChange={setIq} show={String(iq)} />
      <NormalCurve from={from} to={to} />
      <p className="pk-calc">
        z = ({iq} − 100)/15 = {f(z)} → {mode === 'zwischen' ? `zwischen ${f(100 - Math.abs(iq - 100), 0)} und ${f(100 + Math.abs(iq - 100), 0)}` : mode === 'unter' ? `IQ unter ${iq}` : `IQ über ${iq}`}:{' '}
        <strong className="pk-big">{f(p * 100, 1)} %</strong>
      </p>
    </Shell>
  );
}

const SCHIEFE_ITEMS: SortItem[] = [
  { text: 'Mittel 52, Median 45', cat: 'rechts', why: 'Mittel > Median → rechtsschief.' },
  { text: 'Mittel 4,1, Median 4,8 (sehr leichte Prüfung)', cat: 'links', why: 'Mittel < Median → linksschief (rechtssteil) (F. 72).' },
  { text: 'Modus = Median = Mittel = 100', cat: 'sym', why: 'Symmetrisch (F. 70).' },
  { text: 'Einkommen in der Schweiz', cat: 'rechts', why: 'Wenige sehr hohe Einkommen → langer Schwanz rechts (F. 71).' },
  { text: 'Reaktionszeiten', cat: 'rechts', why: 'Nach unten begrenzt, einzelne sehr lange Zeiten (F. 71).' },
  { text: 'Q_{1} = 7, Q_{2} = 9, Q_{3} = 10', cat: 'links', why: '(10 − 9) − (9 − 7) = −1 → linksschief (F. 78).' },
  { text: 'Q_{1} = 10, Q_{2} = 12, Q_{3} = 20', cat: 'rechts', why: '(20 − 12) − (12 − 10) = 6 → rechtsschief.' },
  { text: 'Anzahl Verkehrsunfälle pro Person', cat: 'rechts', why: 'Seltenes Ereignis: die meisten 0, wenige viele (F. 73).' },
  { text: 'Gipfel rechts, langer Schwanz nach links', cat: 'links', why: 'Benannt nach dem Schwanz: linksschief = rechtssteil.' },
  { text: 'IQ in der Gesamtbevölkerung', cat: 'sym', why: 'Annähernd normalverteilt.' },
];

function SchiefeSort() {
  return (
    <Shell title="Training: Welche Schiefe?" note="Merkhilfe: Das Mittel liegt immer auf der Seite des Schwanzes.">
      <SortTrainer
        categories={[
          { id: 'rechts', label: 'rechtsschief (linkssteil)' },
          { id: 'links', label: 'linksschief (rechtssteil)' },
          { id: 'sym', label: 'symmetrisch' },
        ]}
        items={SCHIEFE_ITEMS.map((x) => ({ ...x, text: x.text.replace(/_\{(\d)\}/g, (_, d: string) => '₀₁₂₃'[+d]) }))}
        prompt="Welche Schiefe passt zu"
      />
    </Shell>
  );
}

function Quartile() {
  const [text, setText] = useState('4 5 6 7 8 8 9 9 9 9 10 10 10 11 11');
  const data = parseList(text);
  if (data.length < 3)
    return (
      <Shell title="Rechner: Quartile">
        <DataInput value={text} onChange={setText} />
        <p className="muted">Gib mindestens drei Werte ein.</p>
      </Shell>
    );
  const q = quartiles(data);
  const s = sorted(data);
  const lo = s[0];
  const hi = s[s.length - 1];
  const X = (v: number) => 20 + ((v - lo) / (hi - lo || 1)) * 260;
  const skew = q.q3 - q.q2 - (q.q2 - q.q1);
  return (
    <Shell title="Rechner: Quartile, Quartilabstand und Boxplot" note="Bei nicht ganzzahligen Positionen wird zwischen den Nachbarwerten interpoliert (Ergänzung; die Folien regeln das nicht).">
      <DataInput
        value={text}
        onChange={setText}
        presets={[
          ['Folie 77', '4 5 6 7 8 8 9 9 9 9 10 10 10 11 11'],
          ['n = 11', '2 4 5 5 6 7 8 8 9 10 12'],
          ['rechtsschief', '1 2 2 3 3 3 4 5 8 12 20'],
        ]}
      />
      <svg viewBox="0 0 300 60" className="qm-svg" role="img" aria-label="Boxplot">
        <line x1={X(lo)} x2={X(q.q1)} y1={28} y2={28} className="qm-axisline" />
        <line x1={X(q.q3)} x2={X(hi)} y1={28} y2={28} className="qm-axisline" />
        <rect x={X(q.q1)} y={14} width={Math.max(1, X(q.q3) - X(q.q1))} height={28} className="qm-box" />
        <line x1={X(q.q2)} x2={X(q.q2)} y1={14} y2={42} className="qm-meanline" />
        {[lo, q.q1, q.q2, q.q3, hi].map((v, i) => (
          <text key={i} x={X(v)} y={56} textAnchor="middle" className="qm-axis">
            {f(v)}
          </text>
        ))}
      </svg>
      <p className="muted small">
        n = {data.length} · Positionen: Q₁ bei {f(q.p1)}, Q₂ bei {f((data.length + 1) / 2)}, Q₃ bei {f(q.p3)}
      </p>
      <div className="qm-stats">
        <Stat label="Q₁" value={f(q.q1)} />
        <Stat label="Q₂ = Median" value={f(q.q2)} />
        <Stat label="Q₃" value={f(q.q3)} />
        <Stat label="QA" value={f(q.q3 - q.q1)} sub="Q₃ − Q₁" />
        <Stat label="MQ" value={f((q.q3 - q.q1) / 2)} sub="QA / 2" />
        <Stat label="Schiefe" value={f(skew)} sub={skew > 0 ? 'rechtsschief' : skew < 0 ? 'linksschief' : 'symmetrisch'} />
      </div>
    </Shell>
  );
}

/* ───────────── Kapitel 4 ───────────── */

type Pt = [number, number];

const SCATTER_PRESETS: Record<string, { label: string; pts: Pt[] }> = {
  stark: { label: 'stark positiv', pts: [[1, 2], [2, 2.5], [2.5, 3.5], [3, 3], [4, 4.5], [5, 5], [5.5, 6.2], [6, 5.6], [7, 7.2], [8, 7.6], [8.5, 8.8], [9, 8.4]] },
  schwach: { label: 'schwach', pts: [[1, 4], [2, 6], [2.5, 2], [3, 5], [4, 3], [5, 7], [5.5, 4], [6, 6.5], [7, 3.5], [8, 6], [8.5, 8], [9, 4.5]] },
  negativ: { label: 'negativ', pts: [[1, 8.5], [2, 8], [2.5, 6.5], [3, 7.5], [4, 6], [5, 5.5], [5.5, 4], [6, 4.8], [7, 3], [8, 3.5], [8.5, 1.8], [9, 2.2]] },
  ausreisser: { label: 'mit Ausreisser', pts: [[1, 4], [1.5, 5], [2, 3.5], [2.5, 4.6], [3, 4], [1.8, 4.3], [2.2, 5.2], [1.2, 3.6], [9.5, 9.5]] },
  kurve: { label: 'umgekehrtes U', pts: [[1, 1.5], [2, 4], [3, 6], [4, 7.5], [5, 8], [6, 7.6], [7, 6], [8, 4], [9, 1.6]] },
  gruppen: {
    label: 'zwei Untergruppen',
    pts: [[1, 5], [1.5, 5.8], [2, 6.4], [2.5, 7.2], [3, 8], [3.5, 8.6], [6, 1.5], [6.5, 2.2], [7, 3], [7.5, 3.6], [8, 4.4], [8.5, 5]],
  },
};

function Scatter({ quadrants = false }: { quadrants?: boolean }) {
  const [pts, setPts] = useState<Pt[]>(SCATTER_PRESETS.stark.pts);
  const [showQ, setShowQ] = useState(quadrants);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const n = pts.length;
  const enough = n >= 3 && new Set(xs).size > 1 && new Set(ys).size > 1;
  const r = enough ? pearson(xs, ys) : 0;
  const reg = enough ? regression(xs, ys) : { b: 0, a: 0 };
  const mx = n ? mean(xs) : 5;
  const my = n ? mean(ys) : 5;
  const S = (v: number) => 20 + v * 26; // 0..10 → 20..280
  const SY = (v: number) => 280 - v * 26;
  const crossSum = sum(pts.map(([x, y]) => (x - mx) * (y - my)));

  const add = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 300;
    const y = ((e.clientY - rect.top) / rect.height) * 300;
    const vx = Math.round(((x - 20) / 26) * 10) / 10;
    const vy = Math.round(((280 - y) / 26) * 10) / 10;
    if (vx < 0 || vx > 10 || vy < 0 || vy > 10) return;
    setPts([...pts, [vx, vy]]);
  };

  const strength = Math.abs(r) >= 0.5 ? 'stark' : Math.abs(r) >= 0.3 ? 'mittel' : Math.abs(r) >= 0.1 ? 'schwach' : 'kaum vorhanden';
  return (
    <Shell
      title={quadrants ? 'Kreuzprodukte und Quadranten' : 'Streudiagramm: r live'}
      note="Klicke ins Diagramm, um einen Punkt hinzuzufügen; klicke auf einen Punkt, um ihn zu entfernen. Setze z. B. einen einzelnen Ausreisser oben rechts und beobachte r."
    >
      <div className="ew-chiprow">
        {Object.entries(SCATTER_PRESETS).map(([k, p]) => (
          <button key={k} className="ew-chipbtn" onClick={() => setPts(p.pts)}>
            {p.label}
          </button>
        ))}
        <button className="ew-chipbtn" onClick={() => setPts([])}>
          leeren
        </button>
        <label className="ew-check">
          <input type="checkbox" checked={showQ} onChange={(e) => setShowQ(e.target.checked)} /> Quadranten
        </label>
      </div>
      <svg viewBox="0 0 300 300" className="qm-svg qm-scatter" onClick={add} role="img" aria-label={`Streudiagramm mit ${n} Punkten, r = ${fr(r)}`}>
        <rect x={20} y={20} width={260} height={260} className="qm-plot" />
        {showQ && n > 0 && (
          <>
            <rect x={S(mx)} y={20} width={280 - S(mx)} height={SY(my) - 20} className="qm-q pos" />
            <rect x={20} y={SY(my)} width={S(mx) - 20} height={280 - SY(my)} className="qm-q pos" />
            <rect x={20} y={20} width={S(mx) - 20} height={SY(my) - 20} className="qm-q neg" />
            <rect x={S(mx)} y={SY(my)} width={280 - S(mx)} height={280 - SY(my)} className="qm-q neg" />
            <line x1={S(mx)} x2={S(mx)} y1={20} y2={280} className="qm-meanline" />
            <line x1={20} x2={280} y1={SY(my)} y2={SY(my)} className="qm-meanline" />
            <text x={S(mx) + 3} y={30} className="qm-axis">x̄</text>
            <text x={272} y={SY(my) - 3} className="qm-axis">ȳ</text>
          </>
        )}
        {enough && (
          <line x1={S(0)} y1={SY(reg.a)} x2={S(10)} y2={SY(reg.b * 10 + reg.a)} className="qm-regline" clipPath="url(#qm-clip)" />
        )}
        <clipPath id="qm-clip">
          <rect x={20} y={20} width={260} height={260} />
        </clipPath>
        {pts.map(([x, y], i) => (
          <circle
            key={i}
            cx={S(x)}
            cy={SY(y)}
            r={6}
            className={'qm-pt' + (showQ ? ((x - mx) * (y - my) >= 0 ? ' pos' : ' neg') : '')}
            onClick={(e) => {
              e.stopPropagation();
              setPts(pts.filter((_, j) => j !== i));
            }}
          />
        ))}
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <text x={S(v)} y={295} textAnchor="middle" className="qm-axis">
              {v}
            </text>
            <text x={12} y={SY(v) + 4} textAnchor="middle" className="qm-axis">
              {v}
            </text>
          </g>
        ))}
      </svg>
      <div className="qm-stats">
        <Stat label="n" value={n} />
        <Stat label="r" value={enough ? fr(r) : '–'} sub={enough ? `${strength}${Math.abs(r) >= 0.1 ? (r > 0 ? ', positiv' : ', negativ') : ''}` : 'mind. 3 Punkte'} />
        <Stat label="R² = r²" value={enough ? `${f(r * r * 100, 0)} %` : '–'} />
        <Stat label="Gerade" value={enough ? `ŷ = ${f(reg.b)}x ${reg.a < 0 ? '−' : '+'} ${f(Math.abs(reg.a))}` : '–'} />
        {showQ && <Stat label="Σ Kreuzprodukte" value={f(crossSum)} sub={n > 1 ? `cov = ${f(crossSum / (n - 1))}` : undefined} />}
      </div>
      {showQ && (
        <p className="small">
          <span className="qm-dot pos" /> Punkte unten links und oben rechts liefern positive Kreuzprodukte, <span className="qm-dot neg" /> Punkte oben links und unten rechts negative (F. 99).
        </p>
      )}
    </Shell>
  );
}

function Partial() {
  const [rxy, setRxy] = useState(0.42);
  const [rxz, setRxz] = useState(0.7);
  const [ryz, setRyz] = useState(0.44);
  const det = 1 - rxy ** 2 - rxz ** 2 - ryz ** 2 + 2 * rxy * rxz * ryz;
  const valid = det >= 0 && Math.abs(rxz) < 1 && Math.abs(ryz) < 1;
  const p = partial(rxy, rxz, ryz);
  const num = rxy - rxz * ryz;
  const drop = Math.abs(rxy) - Math.abs(p);
  return (
    <Shell title="Rechner: Partialkorrelation" note="Voreinstellung: Beispiel F. 113 (Kirchgang, Ausländerfeindlichkeit, Alter).">
      <div className="pk-sliders3">
        <Slider label={<Rich text="r_{xy}" />} value={rxy} min={-0.95} max={0.95} step={0.01} onChange={setRxy} show={fr(rxy)} />
        <Slider label={<Rich text="r_{xz}" />} value={rxz} min={-0.95} max={0.95} step={0.01} onChange={setRxz} show={fr(rxz)} />
        <Slider label={<Rich text="r_{yz}" />} value={ryz} min={-0.95} max={0.95} step={0.01} onChange={setRyz} show={fr(ryz)} />
      </div>
      {valid ? (
        <>
          <ol className="qm-solution">
            <li>
              Zähler: {f(rxy)} − {f(rxz)} · {f(ryz)} = {f(num, 3)}
            </li>
            <li>
              Nenner: √(1 − {f(rxz ** 2, 4)}) · √(1 − {f(ryz ** 2, 4)}) = {f(Math.sqrt(1 - rxz ** 2), 3)} · {f(Math.sqrt(1 - ryz ** 2), 3)} ={' '}
              {f(Math.sqrt(1 - rxz ** 2) * Math.sqrt(1 - ryz ** 2), 3)}
            </li>
            <li>
              <Rich text="r_{xy.z}" /> = <strong className="pk-big">{fr(p)}</strong>
            </li>
          </ol>
          <p className="small">
            {Math.abs(p) < 0.05
              ? 'Der Zusammenhang verschwindet praktisch: Er geht (rechnerisch) ganz auf z zurück.'
              : drop > 0.1
                ? `Der Zusammenhang sinkt von ${fr(rxy)} auf ${fr(p)} → z ist eine mögliche Erklärung eines Teils des Zusammenhangs.`
                : drop < -0.05
                  ? `Der Zusammenhang wird ohne z sogar stärker (${fr(p)}) – z hat ihn überdeckt (Suppression, Ergänzung).`
                  : 'Der Zusammenhang bleibt etwa gleich → z als Erklärung unwahrscheinlich.'}
          </p>
        </>
      ) : (
        <p className="small bad">Diese Kombination von Korrelationen ist mathematisch nicht möglich – verändere einen Regler.</p>
      )}
    </Shell>
  );
}

const KAUSAL_ITEMS: SortItem[] = [
  { text: 'Je mehr Feuerwehrleute am Brandort, desto grösser der Schaden', cat: 'z', why: 'Die Grösse des Brandes bestimmt beides.' },
  { text: 'Schuhgrösse und Lesefähigkeit bei Primarschulkindern', cat: 'z', why: 'Das Alter beeinflusst beides.' },
  { text: 'Glacéverkauf und Anzahl Badeunfälle', cat: 'z', why: 'Temperatur/Jahreszeit als Drittvariable.' },
  { text: 'Aggressive Kinder schauen häufiger gewalthaltige Filme – aggressive Kinder suchen solche Filme gezielt aus', cat: 'yx', why: 'Die Aggressivität könnte die Medienwahl bestimmen (F. 111).' },
  { text: 'Erfolgreiche Berufsleute haben mehr Selbstbewusstsein – Erfolg könnte das Selbstbewusstsein stärken', cat: 'yx', why: 'Beide Richtungen sind denkbar (F. 111).' },
  { text: 'Menschen mit mehr Arztbesuchen sind kränker', cat: 'yx', why: 'Wer krank ist, geht häufiger zum Arzt – nicht umgekehrt.' },
  { text: 'Anzahl Störche und Geburtenrate in Gemeinden', cat: 'z', why: 'Ländlichkeit: auf dem Land mehr Störche und mehr Kinder.' },
  { text: 'Schlafmangel und Depressivität – depressive Menschen schlafen schlechter', cat: 'yx', why: 'Die Depression kann den Schlaf beeinträchtigen.' },
];

function KausalSort() {
  return (
    <Shell title="Training: Was steckt hinter der Korrelation?" note="Korrelation allein beweist keine Richtung. Kausale Schlüsse erlaubt nur das Design (Experiment).">
      <SortTrainer
        categories={[
          { id: 'z', label: 'Drittvariable Z' },
          { id: 'yx', label: 'umgekehrte Richtung Y → X' },
        ]}
        items={KAUSAL_ITEMS}
        prompt="Welche alternative Erklärung ist naheliegend bei"
      />
    </Shell>
  );
}

/* ───────────── Kapitel 5 ───────────── */

const P1 = [7, 3, 8, 6, 9, 5, 10, 14.5, 9.5, 12];
const P2 = [7, 3, 5, 10, 12, 13, 12, 16, 17, 20];

function RegressionWidget() {
  const opt = regression(P1, P2);
  const [mode, setMode] = useState<'vorhersage' | 'selbst'>('vorhersage');
  const [x, setX] = useState(13);
  const [b, setB] = useState(0.6);
  const [a, setA] = useState(6);
  const r = pearson(P1, P2);
  const se = sd(P2, true) * Math.sqrt(1 - r * r);
  const S = (v: number) => 30 + v * 16; // x 0..16
  const SY = (v: number) => 270 - v * 11; // y 0..22
  const lineB = mode === 'selbst' ? b : opt.b;
  const lineA = mode === 'selbst' ? a : opt.a;
  const resid = P2.map((y, i) => y - (lineB * P1[i] + lineA));
  const saqRes = sum(resid.map((e) => e * e));
  const optSaq = sum(P2.map((y, i) => (y - (opt.b * P1[i] + opt.a)) ** 2));
  const yhat = opt.b * x + opt.a;
  return (
    <Shell title="Regression P1 → P2 (Daten F. 126)" note={mode === 'selbst' ? 'Verschiebe die Gerade so, dass die Summe der quadrierten Residuen möglichst klein wird. Die beste Gerade schafft genau die kleinste Quadratsumme (F. 132).' : 'Der Bereich ŷ ± s_{e} enthält bei normalverteilten Fehlern ca. 68 % der tatsächlichen Werte (F. 151–152).'}>
      <Seg
        value={mode}
        onChange={setMode}
        label="Modus"
        options={[
          ['vorhersage', 'Vorhersagen'],
          ['selbst', 'Gerade selbst anpassen'],
        ]}
      />
      {mode === 'vorhersage' ? (
        <Slider label="P1-Punkte x" value={x} min={0} max={16} step={0.5} onChange={setX} />
      ) : (
        <div className="pk-sliders3 two">
          <Slider label="Steigung b" value={b} min={-0.5} max={2.5} step={0.01} onChange={setB} />
          <Slider label="Konstante a" value={a} min={-8} max={14} step={0.1} onChange={setA} />
        </div>
      )}
      <svg viewBox="0 0 300 290" className="qm-svg" role="img" aria-label="Streudiagramm P1 und P2 mit Regressionsgerade">
        <rect x={30} y={28} width={256} height={242} className="qm-plot" />
        {mode === 'vorhersage' && (
          <polygon
            points={`${S(0)},${SY(opt.a + se)} ${S(16)},${SY(opt.b * 16 + opt.a + se)} ${S(16)},${SY(opt.b * 16 + opt.a - se)} ${S(0)},${SY(opt.a - se)}`}
            className="qm-band"
            clipPath="url(#qm-clip2)"
          />
        )}
        <clipPath id="qm-clip2">
          <rect x={30} y={28} width={256} height={242} />
        </clipPath>
        {P1.map((px, i) => (
          <line key={i} x1={S(px)} x2={S(px)} y1={SY(P2[i])} y2={SY(lineB * px + lineA)} className="qm-resid" />
        ))}
        <line x1={S(0)} y1={SY(lineA)} x2={S(16)} y2={SY(lineB * 16 + lineA)} className="qm-regline" clipPath="url(#qm-clip2)" />
        {P1.map((px, i) => (
          <circle key={i} cx={S(px)} cy={SY(P2[i])} r={5} className="qm-pt" />
        ))}
        {mode === 'vorhersage' && (
          <>
            <line x1={S(x)} x2={S(x)} y1={270} y2={SY(yhat)} className="qm-meanline" />
            <line x1={30} x2={S(x)} y1={SY(yhat)} y2={SY(yhat)} className="qm-meanline" />
            <circle cx={S(x)} cy={SY(yhat)} r={6} className="qm-pred" />
          </>
        )}
        {[0, 4, 8, 12, 16].map((v) => (
          <text key={v} x={S(v)} y={284} textAnchor="middle" className="qm-axis">
            {v}
          </text>
        ))}
        {[0, 10, 20].map((v) => (
          <text key={v} x={18} y={SY(v) + 4} textAnchor="middle" className="qm-axis">
            {v}
          </text>
        ))}
      </svg>
      {mode === 'vorhersage' ? (
        <p className="pk-calc">
          ŷ = {f(opt.b, 3)} · {f(x)} + {f(opt.a, 3)} = <strong className="pk-big">{f(yhat)}</strong> · 68 %-Bereich: {f(yhat - se)} bis {f(yhat + se)} (s<sub>e</sub> = {f(se)})
        </p>
      ) : (
        <div className="qm-stats">
          <Stat label="deine Gerade" value={`ŷ = ${f(b)}x ${a < 0 ? '−' : '+'} ${f(Math.abs(a))}`} />
          <Stat label="Σ Residuen" value={f(sum(resid))} sub="ist 0 für viele Geraden" />
          <Stat label="Σ Residuen²" value={f(saqRes)} sub={saqRes - optSaq < 0.5 ? 'optimal!' : `Minimum: ${f(optSaq)}`} />
          <Stat label="beste Gerade" value={`ŷ = ${f(opt.b)}x + ${f(opt.a)}`} />
        </div>
      )}
    </Shell>
  );
}

function VarianzZerlegung() {
  const [r, setR] = useState(0.72);
  const sy = 5.12;
  const r2 = r * r;
  const se = sy * Math.sqrt(1 - r2);
  return (
    <Shell title="Von r zu R² und Standardschätzfehler" note="Beispiel P1/P2: s_{y} = 5,12 (÷ n). Achte darauf, wie langsam R² bei kleinen r wächst.">
      <Slider label="Korrelation r" value={r} min={-1} max={1} step={0.01} onChange={setR} show={fr(r)} />
      <div className="qm-split" role="img" aria-label={`Aufgeklärt ${f(r2 * 100, 0)} Prozent`}>
        <span className="qm-split-a" style={{ width: `${r2 * 100}%` }}>
          {r2 > 0.12 ? `aufgeklärt ${f(r2 * 100, 0)} %` : ''}
        </span>
        <span className="qm-split-b">{r2 < 0.88 ? `nicht aufgeklärt ${f((1 - r2) * 100, 0)} %` : ''}</span>
      </div>
      <div className="qm-stats">
        <Stat label="R² = r²" value={`${f(r2 * 100, 1)} %`} />
        <Stat label={<>s<sub>e</sub> = s<sub>y</sub>√(1 − r²)</>} value={f(se)} sub={`5,12 · ${f(Math.sqrt(1 - r2), 3)}`} />
        <Stat label={<>± 1 s<sub>e</sub> um ŷ</>} value={`± ${f(se)}`} sub="ca. 68 % der echten Werte" />
      </div>
    </Shell>
  );
}

/* ───────────── Kapitel 6 ───────────── */

function ZWert() {
  const [p, setP] = useState([
    { name: 'Anna', y: 52, m: 40, s: 6 },
    { name: 'Ben', y: 75, m: 60, s: 10 },
  ]);
  const set = (i: number, k: 'y' | 'm' | 's', v: number) => setP(p.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const zs = p.map((x) => (x.s > 0 ? (x.y - x.m) / x.s : NaN));
  const best = zs[0] === zs[1] ? null : zs[0] > zs[1] ? 0 : 1;
  return (
    <Shell title="Rechner: z-Werte vergleichen" note="Rohwerte aus verschiedenen Tests sind nicht vergleichbar – z-Werte schon. Prozentrang unter Annahme einer Normalverteilung.">
      <div className="qm-groups">
        {p.map((x, i) => (
          <div key={i} className="qm-group">
            <strong>{x.name}</strong>
            <label>
              Wert <input type="number" value={x.y} onChange={(e) => set(i, 'y', +e.target.value)} />
            </label>
            <label>
              ȳ <input type="number" value={x.m} onChange={(e) => set(i, 'm', +e.target.value)} />
            </label>
            <label>
              s <input type="number" min={0.1} step={0.1} value={x.s} onChange={(e) => set(i, 's', +e.target.value)} />
            </label>
            <p className="pk-calc">
              z = ({f(x.y)} − {f(x.m)})/{f(x.s)} = <strong className="pk-big">{f(zs[i])}</strong>
              <br />
              <span className="muted small">besser als ca. {f(phi(zs[i]) * 100, 1)} % der Bezugsgruppe</span>
            </p>
          </div>
        ))}
      </div>
      {best !== null && Number.isFinite(zs[0]) && Number.isFinite(zs[1]) && (
        <p className="small">
          <strong>{p[best].name}</strong> hat relativ zur eigenen Bezugsgruppe besser abgeschnitten.
        </p>
      )}
    </Shell>
  );
}

function Beta() {
  const [ry1, setRy1] = useState(0.72);
  const [ry2, setRy2] = useState(0.64);
  const [r12, setR12] = useState(0.23);
  const det = 1 - ry1 ** 2 - ry2 ** 2 - r12 ** 2 + 2 * ry1 * ry2 * r12;
  const valid = det >= 0 && Math.abs(r12) < 1;
  const { b1, b2 } = betas(ry1, ry2, r12);
  const R2 = b1 * ry1 + b2 * ry2;
  return (
    <Shell title="Rechner: β-Gewichte und multiples R" note="Voreinstellung: Beispiel F. 164 (P2 aus P1 und Vorbereitungszeit). Erhöhe r_{12} und beobachte, wie die β-Gewichte instabil werden (Multikollinearität).">
      <div className="pk-sliders3">
        <Slider label={<Rich text="r_{y1}" />} value={ry1} min={-0.95} max={0.95} step={0.01} onChange={setRy1} show={fr(ry1)} />
        <Slider label={<Rich text="r_{y2}" />} value={ry2} min={-0.95} max={0.95} step={0.01} onChange={setRy2} show={fr(ry2)} />
        <Slider label={<Rich text="r_{12}" />} value={r12} min={-0.95} max={0.95} step={0.01} onChange={setR12} show={fr(r12)} />
      </div>
      {valid ? (
        <>
          <ol className="qm-solution">
            <li>
              β₁ = ({f(ry1)} − {f(ry2)} · {f(r12)}) / (1 − {f(r12 ** 2, 4)}) = <strong>{f(b1, 3)}</strong>
            </li>
            <li>
              β₂ = ({f(ry2)} − {f(ry1)} · {f(r12)}) / (1 − {f(r12 ** 2, 4)}) = <strong>{f(b2, 3)}</strong>
            </li>
            <li>
              R = √({f(b1, 3)} · {f(ry1)} + {f(b2, 3)} · {f(ry2)}) = <strong>{f(Math.sqrt(Math.max(0, R2)), 3)}</strong> → R² = {f(R2 * 100, 1)} %
            </li>
          </ol>
          <p className="small">
            {Math.abs(b1) > Math.abs(b2) ? 'Prädiktor 1' : 'Prädiktor 2'} trägt mehr zur Vorhersage bei (grösseres |β|). Allein hätte Prädiktor 1 {f(ry1 ** 2 * 100, 0)} % aufgeklärt.
            {Math.abs(r12) > 0.7 && <strong className="bad"> Achtung: |r₁₂| &gt; .70 → Multikollinearität (F. 176).</strong>}
          </p>
        </>
      ) : (
        <p className="small bad">Diese Kombination von Korrelationen ist mathematisch nicht möglich – verändere einen Regler.</p>
      )}
    </Shell>
  );
}
