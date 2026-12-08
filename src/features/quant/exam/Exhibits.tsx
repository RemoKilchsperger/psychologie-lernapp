import type { ReactNode } from 'react';
import type { Exhibit } from './model';
import { withSubs } from '../components/Rich';

/** Kopfzeilen im SPSS-Stil: eine Zelle mit leeren Nachbarn in Zeile 1 überspannt die Gruppe in Zeile 2 */
function SpssHead({ head, labelCols }: { head: string[][]; labelCols: number }) {
  if (head.length === 1) {
    const row = head[0];
    return (
      <thead>
        <tr>
          <th colSpan={labelCols} className="pe-spss-lab">
            {row.slice(0, labelCols).join(' ')}
          </th>
          {row.slice(labelCols).map((h, i) => (
            <th key={i}>{withSubs(h, `h${i}`)}</th>
          ))}
        </tr>
      </thead>
    );
  }
  const [r0, r1] = head;
  const top: ReactNode[] = [];
  const bottom: ReactNode[] = [];
  top.push(
    <th key="lab" colSpan={labelCols} rowSpan={2} className="pe-spss-lab">
      {r0.slice(0, labelCols).filter(Boolean).join(' ')}
    </th>,
  );
  for (let j = labelCols; j < r0.length; j++) {
    if (r0[j] === '' && r1[j] !== '') continue; // gehört zur Gruppe links
    let span = 1;
    while (j + span < r0.length && r0[j + span] === '' && r1[j + span] !== '') span++;
    const grouped = span > 1 || r1[j] !== '';
    top.push(
      <th key={j} colSpan={span} rowSpan={grouped ? 1 : 2}>
        {r0[j]}
      </th>,
    );
    if (grouped) for (let k = j; k < j + span; k++) bottom.push(<th key={k}>{r1[k]}</th>);
  }
  return (
    <thead>
      <tr>{top}</tr>
      <tr>{bottom}</tr>
    </thead>
  );
}

function SpssTable({ ex }: { ex: Extract<Exhibit, { kind: 'spss' }> }) {
  const labelCols = ex.rows[0]?.label.length ?? 1;
  return (
    <figure className="pe-spss">
      <figcaption>{ex.title}</figcaption>
      <div className="pe-scroll">
        <table>
          <SpssHead head={ex.head} labelCols={labelCols} />
          <tbody>
            {ex.rows.map((r, i) => (
              <tr key={i} className={r.label[0] && i > 0 ? 'pe-spss-grp' : undefined}>
                {r.label.map((l, k) => (
                  <th key={k} scope="row" className="pe-spss-lab">
                    {l}
                  </th>
                ))}
                {r.cells.map((c, k) => (
                  <td key={k}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {ex.foot && (
        <div className="pe-spss-foot">
          {ex.foot.map((f) => (
            <div key={f}>{f}</div>
          ))}
        </div>
      )}
    </figure>
  );
}

function PlainTable({ ex }: { ex: Extract<Exhibit, { kind: 'table' }> }) {
  return (
    <div className="pe-scroll">
      <table className="pe-table">
        <thead>
          <tr>
            {ex.head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ex.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, k) =>
                k === 0 ? (
                  <th key={k} scope="row">
                    {c}
                  </th>
                ) : (
                  <td key={k} className={c.startsWith('█') ? 'pe-black' : undefined}>
                    {c.startsWith('█') ? <span aria-label="geschwärzt">████</span> : c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const niceStep = (range: number) => {
  const raw = range / 5;
  const p = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw) ?? raw;
};
const ticks = (lo: number, hi: number) => {
  const s = niceStep(hi - lo || 1);
  const out: number[] = [];
  for (let v = Math.floor(lo / s) * s; v <= hi + 1e-9; v += s) out.push(Math.round(v * 1000) / 1000);
  return out;
};
const lab = (v: number) => String(v).replace('.', ',');

/** Streudiagramm im SPSS-Stil (hohle Kreise, Achsen mit Variablennamen) */
function Scatter({ ex }: { ex: Extract<Exhibit, { kind: 'scatter' }> }) {
  const xs = ex.pts.map((p) => p[0]);
  const ys = ex.pts.map((p) => p[1]);
  const tx = ticks(Math.min(...xs), Math.max(...xs));
  const ty = ticks(Math.min(...ys), Math.max(...ys));
  const W = 420;
  const H = 300;
  const L = 52;
  const B = 42;
  const T = 10;
  const R = 12;
  const x0 = tx[0];
  const x1 = tx[tx.length - 1];
  const y0 = ty[0];
  const y1 = ty[ty.length - 1];
  const px = (v: number) => L + ((v - x0) / (x1 - x0 || 1)) * (W - L - R);
  const py = (v: number) => H - B - ((v - y0) / (y1 - y0 || 1)) * (H - B - T);
  return (
    <figure className="pe-scatter">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Streudiagramm ${ex.xLabel} und ${ex.yLabel}`}>
        <rect x={L} y={T} width={W - L - R} height={H - B - T} className="pe-plot" />
        {tx.map((v) => (
          <g key={`x${v}`}>
            <line x1={px(v)} x2={px(v)} y1={H - B} y2={H - B + 4} className="pe-tick" />
            <text x={px(v)} y={H - B + 15} textAnchor="middle">
              {lab(v)}
            </text>
          </g>
        ))}
        {ty.map((v) => (
          <g key={`y${v}`}>
            <line x1={L - 4} x2={L} y1={py(v)} y2={py(v)} className="pe-tick" />
            <text x={L - 7} y={py(v) + 3.5} textAnchor="end">
              {lab(v)}
            </text>
          </g>
        ))}
        {ex.pts.map(([x, y], i) => (
          <circle key={i} cx={px(x)} cy={py(y)} r={3.4} className="pe-dot" />
        ))}
        <text x={L + (W - L - R) / 2} y={H - 6} textAnchor="middle" className="pe-axlab">
          {ex.xLabel}
        </text>
        <text transform={`translate(13 ${T + (H - B - T) / 2}) rotate(-90)`} textAnchor="middle" className="pe-axlab">
          {ex.yLabel}
        </text>
      </svg>
    </figure>
  );
}

export function ExhibitView({ ex }: { ex: Exhibit }) {
  if (ex.kind === 'scatter') return <Scatter ex={ex} />;
  if (ex.kind === 'spss') return <SpssTable ex={ex} />;
  return <PlainTable ex={ex} />;
}
