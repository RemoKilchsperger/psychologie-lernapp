import { useId, useState } from 'react';
import { Rich } from './Rich';

/*
 * Grafiken zu den Kapiteln 8–13 (Emotionen, Sprache, Selbstkonzept, Soziale Beziehungen,
 * Jugendalter, Entwicklungsabweichungen). Nachgezeichnet nach den Abbildungen der Zusammenfassungen
 * bzw. Folien – als SVG, damit sie in hellem und dunklem Modus lesbar bleiben.
 */

/* ───────────── Gemeinsame Bausteine ───────────── */

interface Series {
  name: string;
  color: string;
  dash?: string;
  /** Punkte [x, y]; null = Lücke */
  pts: [number, number][];
}

function LineChart({
  title,
  source,
  series,
  xMin,
  xMax,
  xTicks,
  yMin,
  yMax,
  yTicks,
  xLabel,
  yLabel,
  note,
  showDots = true,
}: {
  title: string;
  source: string;
  series: Series[];
  xMin: number;
  xMax: number;
  xTicks: { x: number; label: string }[];
  yMin: number;
  yMax: number;
  yTicks: number[];
  xLabel?: string;
  yLabel?: string;
  note?: string;
  showDots?: boolean;
}) {
  const [hover, setHover] = useState<string | null>(null);
  const L = 48;
  const R = 540;
  const T = 14;
  const B = 178;
  const sx = (x: number) => L + ((x - xMin) / (xMax - xMin)) * (R - L);
  const sy = (y: number) => B - ((y - yMin) / (yMax - yMin)) * (B - T);
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        {title} <span className="ew-src">{source}</span>
      </div>
      <div className="ew-legend">
        {series.map((s) => (
          <button
            key={s.name}
            className="ew-legend-item"
            onMouseEnter={() => setHover(s.name)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(s.name)}
            onBlur={() => setHover(null)}
          >
            <svg width="22" height="10" aria-hidden="true">
              <line x1="1" y1="5" x2="21" y2="5" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dash} />
            </svg>
            {s.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 560 214" className="ew-chart ew-n-chart" role="img" aria-label={title}>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={L} x2={R} y1={sy(t)} y2={sy(t)} className="ew-n-grid" />
            <text x={L - 6} y={sy(t) + 4} textAnchor="end" className="ew-axis-label">
              {String(t).replace('.', ',')}
            </text>
          </g>
        ))}
        <line x1={L} y1={B} x2={R} y2={B} className="ew-axis" />
        {xTicks.map((t) => (
          <text key={t.label} x={sx(t.x)} y={B + 15} textAnchor="middle" className="ew-axis-label">
            {t.label}
          </text>
        ))}
        {xLabel && (
          <text x={(L + R) / 2} y={B + 31} textAnchor="middle" className="ew-axis-label">
            {xLabel}
          </text>
        )}
        {yLabel && (
          <text x={12} y={(T + B) / 2} textAnchor="middle" className="ew-axis-label" transform={`rotate(-90 12 ${(T + B) / 2})`}>
            {yLabel}
          </text>
        )}
        {series.map((s) => {
          const d = s.pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');
          const dim = hover !== null && hover !== s.name;
          return (
            <g key={s.name} style={{ opacity: dim ? 0.18 : 1 }} onMouseEnter={() => setHover(s.name)} onMouseLeave={() => setHover(null)}>
              <polyline points={d} fill="none" stroke="transparent" strokeWidth="14" />
              <polyline points={d} fill="none" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dash} strokeLinejoin="round" strokeLinecap="round" />
              {showDots &&
                s.pts.map(([x, y], i) => (
                  <circle key={i} cx={sx(x)} cy={sy(y)} r="3.8" fill={s.color} stroke="var(--surface)" strokeWidth="1.5">
                    <title>{`${s.name}: ${String(y).replace('.', ',')}`}</title>
                  </circle>
                ))}
            </g>
          );
        })}
      </svg>
      {note && <p className="ew-widget-note">{note}</p>}
    </div>
  );
}

/** Klickbares Detail unter einer Grafik */
function Detail({ title, text, extra }: { title: string; text: string; extra?: string }) {
  return (
    <div className="ew-n-detail">
      <h4>{title}</h4>
      <p>
        <Rich text={text} />
      </p>
      {extra && (
        <p className="muted small">
          <Rich text={extra} />
        </p>
      )}
    </div>
  );
}

const keyAct = (fn: () => void) => (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn();
  }
};

/* ───────────── 8 Emotionen: funktionalistischer Ansatz (F. 6) ───────────── */

export function EmoFunktional() {
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Funktionalistischer Ansatz <span className="ew-src">F. 6</span>
      </div>
      <div className="ew-n-flow">
        <div className="ew-n-flowbox muted-box">Umweltreiz</div>
        <span className="ew-n-arrow">→</span>
        <div className="ew-n-flowcol">
          <div className="ew-n-flowbox">
            <Rich text="**Bewertung** als motiv- oder zielrelevant = Emotionsauslösung" />
          </div>
          <span className="ew-n-arrow down">↓</span>
          <div className="ew-n-flowbox">
            <Rich text="Veränderung der **Handlungsbereitschaft**" />
          </div>
          <span className="ew-n-arrow down">↓</span>
          <div className="ew-n-flowbox">
            <Rich text="Auslösung einer **Handlung**skonsequenz" />
          </div>
        </div>
        <div className="ew-n-flowside">
          <Rich text="**Entwicklung:** Handlungsbereitschaft und Handlung **koppeln sich ab** – Ärger spüren, aber nicht zuschlagen." />
        </div>
      </div>
    </div>
  );
}

/* ───────────── 8 Emotionen: Modal-Modell und Regulationsstrategien (F. 7, F. 24) ───────────── */

const PHASES = ['Situation', 'Aufmerksamkeit', 'Bewertung', 'Reaktion'] as const;
const PHASE_INFO = [
  'Eine Situation (intern oder extern) liefert Hinweisreize.',
  'Die Aufmerksamkeit wird auf ausgewählte Aspekte der Situation gelenkt.',
  'Die Aspekte werden in Bezug auf aktive **Ziele** bewertet (blockiert oder fördert die Zielerreichung).',
  'Positive oder negative **Emotion** (Erleben, Verhalten, Physiologie) – sie wirkt auf die Situation zurück.',
];
const STRATS = [
  { name: 'Situationsselektion', at: 0, text: 'Situation **aufsuchen oder meiden**, bevor sie eintritt.', ex: 'Dem Hund aus dem Weg gehen.' },
  { name: 'Situationsmodifikation', at: 0, text: 'Die Situation **verändern**.', ex: 'Bei Dunkelangst das Licht anmachen.' },
  { name: 'Aufmerksamkeitslenkung', at: 1, text: '**Ablenken oder fokussieren** – besonders wichtig, wenn die Situation **nicht beeinflussbar** ist.', ex: 'Beim Zahnarzt an die Decke schauen.' },
  { name: 'Bewertungsänderung', at: 2, text: 'Die Situation **kognitiv neu bewerten**.', ex: '«Die Spritze hilft mir, gesund zu werden.»' },
  { name: 'Reaktionsmodulation', at: 3, text: 'Setzt als einzige Strategie **nach** dem Entstehen der Emotion an.', ex: 'Sich Mut zusprechen, tief durchatmen.' },
];

export function GrossModell() {
  const [sel, setSel] = useState<number | null>(2);
  const [phase, setPhase] = useState<number | null>(null);
  const s = sel === null ? null : STRATS[sel];
  const activePhase = s ? s.at : phase;
  const W = 120;
  const G = 22;
  const x0 = 10;
  const px = (i: number) => x0 + i * (W + G);
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Interaktiv: Modal-Modell und fünf Regulationsstrategien (Gross) <span className="ew-src">F. 7, F. 24</span>
      </div>
      <svg viewBox="0 0 560 210" className="ew-n-svg" role="group" aria-label="Modal-Modell der Emotionsentstehung mit Regulationsstrategien">
        <defs>
          <marker id="ew-n-arr-gross" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="ew-n-arrowhead" />
          </marker>
        </defs>
        {STRATS.map((st, i) => {
          const bx = 6 + i * 110;
          const on = sel === i;
          const tx = px(st.at) + W / 2 + (st.at === 0 ? (i === 0 ? -22 : 22) : 0);
          return (
            <g key={st.name} className={'ew-n-strat' + (on ? ' on' : '')} role="button" tabIndex={0} aria-pressed={on} onClick={() => setSel(on ? null : i)} onKeyDown={keyAct(() => setSel(on ? null : i))}>
              <rect x={bx} y={6} width={104} height={44} rx={8} />
              <text x={bx + 52} y={24} textAnchor="middle">
                {st.name.replace(/(selektion|modifikation|lenkung|änderung|modulation)$/, '-')}
              </text>
              <text x={bx + 52} y={39} textAnchor="middle">
                {st.name.match(/(selektion|modifikation|lenkung|änderung|modulation)$/)?.[0]}
              </text>
              <line x1={bx + 52} y1={50} x2={tx} y2={104} className="ew-n-link" markerEnd="url(#ew-n-arr-gross)" />
            </g>
          );
        })}
        {PHASES.map((p, i) => (
          <g
            key={p}
            className={'ew-n-phase' + (activePhase === i ? ' on' : '')}
            role="button"
            tabIndex={0}
            onClick={() => {
              setSel(null);
              setPhase(i);
            }}
            onKeyDown={keyAct(() => {
              setSel(null);
              setPhase(i);
            })}
          >
            <rect x={px(i)} y={108} width={W} height={42} rx={8} />
            <text x={px(i) + W / 2} y={134} textAnchor="middle">
              {p}
            </text>
            {i < 3 && <line x1={px(i) + W + 2} y1={129} x2={px(i + 1) - 3} y2={129} className="ew-n-link" markerEnd="url(#ew-n-arr-gross)" />}
          </g>
        ))}
        <path d={`M${px(3) + W / 2} 150 V178 H${px(0) + W / 2} V154`} className="ew-n-link dashed" fill="none" markerEnd="url(#ew-n-arr-gross)" />
        <text x={(px(0) + px(3) + W) / 2} y={196} textAnchor="middle" className="ew-axis-label">
          Emotion → Reaktion/Regulation → Veränderung der Situation
        </text>
      </svg>
      {s ? (
        <Detail title={s.name} text={`Setzt an bei **${PHASES[s.at]}**. ${s.text}`} extra={`**Beispiel:** ${s.ex}`} />
      ) : activePhase !== null ? (
        <Detail title={PHASES[activePhase]} text={PHASE_INFO[activePhase]} />
      ) : (
        <p className="ew-widget-note">Klicke auf eine Strategie oder eine Phase.</p>
      )}
    </div>
  );
}

/* ───────────── 9 Sprache: kategoriale Wahrnehmung (Eimas et al., 1971) ───────────── */

const VOTS = [-20, 0, 20, 40, 60, 80];
const GRENZE = 30;

export function VotWahrnehmung() {
  const [a, setA] = useState(20);
  const [b, setB] = useState(40);
  const cat = (v: number) => (v < GRENZE ? 'ba' : 'pa');
  const wechsel = cat(a) !== cat(b);
  const same = a === b;
  const L = 30;
  const R = 530;
  const sx = (v: number) => L + ((v + 30) / 120) * (R - L);
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Interaktiv: Gewöhnungslaut und Testlaut wählen <span className="ew-src">LB S. 215 · schematisch</span>
      </div>
      <svg viewBox="0 0 560 96" className="ew-n-svg" role="img" aria-label="Voice Onset Time mit Kategoriegrenze bei etwa 30 Millisekunden">
        <rect x={L} y={22} width={sx(GRENZE) - L} height={26} className="ew-n-cat ba" />
        <rect x={sx(GRENZE)} y={22} width={R - sx(GRENZE)} height={26} className="ew-n-cat pa" />
        <text x={(L + sx(GRENZE)) / 2} y={40} textAnchor="middle" className="ew-n-cattext">
          wird als «ba» gehört
        </text>
        <text x={(sx(GRENZE) + R) / 2} y={40} textAnchor="middle" className="ew-n-cattext">
          wird als «pa» gehört
        </text>
        <line x1={sx(GRENZE)} x2={sx(GRENZE)} y1={14} y2={56} className="ew-n-boundary" />
        <text x={sx(GRENZE)} y={11} textAnchor="middle" className="ew-axis-label">
          Kategoriegrenze ≈ 30 ms
        </text>
        {VOTS.map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={56} y2={62} className="ew-axis" />
            <text x={sx(v)} y={76} textAnchor="middle" className="ew-axis-label">
              {v > 0 ? `+${v}` : v} ms
            </text>
            {(v === a || v === b) && <circle cx={sx(v)} cy={35} r={6} className={'ew-n-pick' + (v === a ? ' a' : ' b')} />}
          </g>
        ))}
        <text x={(L + R) / 2} y={92} textAnchor="middle" className="ew-axis-label">
          Voice Onset Time (Zeit bis zum Einsetzen der Stimmbandvibration)
        </text>
      </svg>
      <div className="ew-n-pickrow">
        <span className="muted small">Gewöhnung an:</span>
        {VOTS.map((v) => (
          <button key={v} className={'ew-chipbtn' + (a === v ? ' on' : '')} onClick={() => setA(v)}>
            {v > 0 ? `+${v}` : v} ms
          </button>
        ))}
      </div>
      <div className="ew-n-pickrow">
        <span className="muted small">Testlaut:</span>
        {VOTS.map((v) => (
          <button key={v} className={'ew-chipbtn' + (b === v ? ' on' : '')} onClick={() => setB(v)}>
            {v > 0 ? `+${v}` : v} ms
          </button>
        ))}
      </div>
      <p className={'ew-n-result ' + (same ? '' : wechsel ? 'up' : 'flat')}>
        {same ? (
          'Gleicher Laut: Die Saugrate sinkt weiter (Habituation).'
        ) : wechsel ? (
          <Rich text={`Der Unterschied beträgt ${Math.abs(b - a)} ms und **überschreitet die Kategoriegrenze** («${cat(a)}» → «${cat(b)}»): Die **Saugrate steigt** wieder (Dishabituation).`} />
        ) : (
          <Rich text={`Ebenfalls ${Math.abs(b - a)} ms Unterschied, aber **innerhalb derselben Kategorie** («${cat(a)}»): Die Saugrate **bleibt tief** – der Unterschied wird nicht bemerkt.`} />
        )}
      </p>
      <p className="ew-widget-note">Gleich grosse physikalische Unterschiede wirken nur über die Kategoriegrenze hinweg – das ist kategoriale Wahrnehmung. Die Millisekundenwerte sind zur Veranschaulichung gewählt.</p>
    </div>
  );
}

/* ───────────── 10 Selbstkonzept: Shavelson-Modell (LB S. 232) ───────────── */

type SNode = { id: string; label: string[]; x: number; y: number; w: number; level: 'global' | 'bereich' | 'facette' | 'sub' };
const SNODES: SNode[] = [
  { id: 'global', label: ['Globales Selbstkonzept'], x: 320, y: 28, w: 180, level: 'global' },
  { id: 'schul', label: ['Schulisches', 'Selbstkonzept'], x: 140, y: 88, w: 130, level: 'bereich' },
  { id: 'nicht', label: ['Nichtschulisches', 'Selbstkonzept'], x: 470, y: 88, w: 150, level: 'bereich' },
  { id: 'mutter', label: ['Mutter-', 'sprache'], x: 44, y: 172, w: 66, level: 'facette' },
  { id: 'gesch', label: ['Ge-', 'schichte'], x: 113, y: 172, w: 64, level: 'facette' },
  { id: 'mathe', label: ['Mathe-', 'matik'], x: 181, y: 172, w: 64, level: 'facette' },
  { id: 'natur', label: ['Natur-', 'wiss.'], x: 249, y: 172, w: 64, level: 'facette' },
  { id: 'sozial', label: ['Soziales', 'SK'], x: 378, y: 152, w: 82, level: 'facette' },
  { id: 'emo', label: ['Emotionales', 'SK'], x: 470, y: 152, w: 90, level: 'facette' },
  { id: 'koerper', label: ['Körperliches', 'SK'], x: 568, y: 152, w: 92, level: 'facette' },
  { id: 'freunde', label: ['Freunde'], x: 346, y: 214, w: 60, level: 'sub' },
  { id: 'andere', label: ['Andere'], x: 410, y: 214, w: 58, level: 'sub' },
  { id: 'gefuehle', label: ['Gefühle'], x: 470, y: 214, w: 58, level: 'sub' },
  { id: 'faehig', label: ['Fähigk.'], x: 538, y: 214, w: 58, level: 'sub' },
  { id: 'aussehen', label: ['Aussehen'], x: 602, y: 214, w: 62, level: 'sub' },
];
const SEDGES: [string, string][] = [
  ['global', 'schul'],
  ['global', 'nicht'],
  ['schul', 'mutter'],
  ['schul', 'gesch'],
  ['schul', 'mathe'],
  ['schul', 'natur'],
  ['nicht', 'sozial'],
  ['nicht', 'emo'],
  ['nicht', 'koerper'],
  ['sozial', 'freunde'],
  ['sozial', 'andere'],
  ['emo', 'gefuehle'],
  ['koerper', 'faehig'],
  ['koerper', 'aussehen'],
];
const SLEVEL: Record<SNode['level'] | 'verhalten', { title: string; text: string; extra: string }> = {
  global: {
    title: 'Globales Selbstkonzept (Spitze)',
    text: 'Die **stabilste** Ebene: Sie verändert sich nur durch **viele** spezifische Erfahrungen.',
    extra: 'Zusammenhang mit Schulleistung nur **r = .21** (Sparfeldt et al., 2003).',
  },
  bereich: {
    title: 'Schulisches vs. nichtschulisches Selbstkonzept',
    text: 'Zweite Ebene. **Modifikation (Marsh et al., 1988):** Das schulische Selbstkonzept zerfällt in zwei **voneinander unabhängige** Facetten – **sprachlich** und **mathematisch**.',
    extra: 'Schulisches Selbstkonzept ↔ Leistung: **r = .42**.',
  },
  facette: {
    title: 'Facetten (Fächer bzw. soziale, emotionale, körperliche Bereiche)',
    text: 'Bilden sich mit dem Entwicklungsstand heraus (**Ausdifferenzierung**); Erfahrungen in einer Facette wirken nicht zwingend auf andere. **Bezüge zu Drittvariablen**, z. B. körperliches Selbstkonzept ↔ Interesse an Sport.',
    extra: 'Fachspezifisches Selbstkonzept ↔ Note: **bis r = .70** – je spezifischer, desto enger der Bezug zur Leistung.',
  },
  sub: {
    title: 'Untere Facetten',
    text: 'Noch spezifischere Bereiche (z. B. Beziehung zu Freunden, Aussehen). Je tiefer, desto **veränderlicher**.',
    extra: 'Alle Ebenen zusammen zeigen: Das Selbstkonzept ist **strukturiert, mehrdimensional und hierarchisch**.',
  },
  verhalten: {
    title: 'Basis: Wahrnehmung konkreten Verhaltens',
    text: 'Unten stehen konkrete Erfahrungen in spezifischen Situationen («Ich habe den Vortrag gut gehalten»). Daraus werden Schlussfolgerungen gezogen, die nach oben verallgemeinert werden.',
    extra: 'Diese Ebene ist am **veränderlichsten**.',
  },
};

export function Shavelson() {
  const [sel, setSel] = useState<string>('global');
  const node = SNODES.find((n) => n.id === sel);
  const lvl = node ? node.level : 'verhalten';
  const info = SLEVEL[lvl];
  const pos = (id: string) => SNODES.find((n) => n.id === id)!;
  const nh = (n: SNode) => (n.label.length > 1 ? 34 : 24);
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Interaktiv: Hierarchisches Selbstkonzeptmodell (Shavelson et al., 1976) <span className="ew-src">LB S. 232</span>
      </div>
      <svg viewBox="0 0 660 290" className="ew-n-svg" role="group" aria-label="Hierarchisches Modell des Selbstkonzepts">
        {SEDGES.map(([a, b]) => {
          const p = pos(a);
          const c = pos(b);
          return <line key={a + b} x1={p.x} y1={p.y + nh(p) / 2} x2={c.x} y2={c.y - nh(c) / 2} className="ew-n-tree" />;
        })}
        {SNODES.map((n) => {
          const h = nh(n);
          const on = node?.level === n.level;
          return (
            <g
              key={n.id}
              className={'ew-n-node lvl-' + n.level + (on ? ' on' : '') + (sel === n.id ? ' sel' : '')}
              role="button"
              tabIndex={0}
              aria-label={n.label.join('')}
              onClick={() => setSel(n.id)}
              onKeyDown={keyAct(() => setSel(n.id))}
            >
              <rect x={n.x - n.w / 2} y={n.y - h / 2} width={n.w} height={h} rx={7} />
              {n.label.map((l, i) => (
                <text key={i} x={n.x} y={n.y + 4 + (n.label.length > 1 ? (i - 0.5) * 13 : 0)} textAnchor="middle">
                  {l}
                </text>
              ))}
            </g>
          );
        })}
        <g className={'ew-n-node lvl-verhalten' + (sel === 'verhalten' ? ' on sel' : '')} role="button" tabIndex={0} onClick={() => setSel('verhalten')} onKeyDown={keyAct(() => setSel('verhalten'))}>
          <rect x={10} y={244} width={600} height={24} rx={4} />
          <text x={310} y={260} textAnchor="middle">
            Wahrnehmung konkreten Verhaltens in spezifischen Situationen
          </text>
        </g>
        <g className="ew-n-stab">
          <line x1={642} y1={262} x2={642} y2={22} markerEnd="url(#ew-n-arr-shav)" />
          <text x={636} y={16} textAnchor="end">
            stabiler
          </text>
          <text x={636} y={284} textAnchor="end">
            veränderlicher
          </text>
        </g>
        <defs>
          <marker id="ew-n-arr-shav" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="ew-n-arrowhead" />
          </marker>
        </defs>
      </svg>
      <Detail title={info.title} text={info.text} extra={info.extra} />
    </div>
  );
}

/* ───────────── 10 Selbstkonzept: I/E-Modell (LB S. 234) ───────────── */

export function IEModell() {
  const [show, setShow] = useState<'beide' | 'external' | 'internal'>('beide');
  const ext = show !== 'internal';
  const int = show !== 'external';
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Interaktiv: I/E-Modell am Beispiel Simone (Marsh, 1986) <span className="ew-src">LB S. 234</span>
      </div>
      <div className="ew-chiprow" style={{ marginBottom: 8 }}>
        {(['beide', 'external', 'internal'] as const).map((k) => (
          <button key={k} className={'ew-chipbtn' + (show === k ? ' on' : '')} onClick={() => setShow(k)}>
            {k === 'beide' ? 'Beide Vergleiche' : k === 'external' ? 'External (mit anderen)' : 'Internal (eigene Fächer)'}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 560 232" className="ew-n-svg" role="img" aria-label="Externaler und internaler Vergleich im I/E-Modell">
        <defs>
          <marker id="ew-n-arr-ie-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="ew-n-head-pos" />
          </marker>
          <marker id="ew-n-arr-ie-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="ew-n-head-neg" />
          </marker>
        </defs>
        {[
          { x: 10, y: 14, t: ['Leistung Mathematik', 'Simone: 2 (Top)'] },
          { x: 10, y: 178, t: ['Leistung Englisch', 'Simone: 2 (erwartet: 1)'] },
          { x: 390, y: 14, t: ['Selbstkonzept', 'Mathematik'] },
          { x: 390, y: 178, t: ['Selbstkonzept', 'Englisch'] },
        ].map((b) => (
          <g key={b.t[0] + b.y} className="ew-n-iebox">
            <rect x={b.x} y={b.y} width={160} height={40} rx={7} />
            <text x={b.x + 80} y={b.y + 17} textAnchor="middle" className="strong">
              {b.t[0]}
            </text>
            <text x={b.x + 80} y={b.y + 32} textAnchor="middle">
              {b.t[1]}
            </text>
          </g>
        ))}
        <g style={{ opacity: ext ? 1 : 0.12 }}>
          <line x1={172} y1={34} x2={386} y2={34} className="ew-n-pos" markerEnd="url(#ew-n-arr-ie-p)" />
          <text x={279} y={27} textAnchor="middle" className="ew-n-pos-t">
            external: + (besser als Klasse)
          </text>
          <line x1={172} y1={198} x2={386} y2={198} className="ew-n-pos" markerEnd="url(#ew-n-arr-ie-p)" />
          <text x={279} y={191} textAnchor="middle" className="ew-n-pos-t">
            external: + (besser als Klasse)
          </text>
        </g>
        <g style={{ opacity: int ? 1 : 0.12 }}>
          <line x1={172} y1={50} x2={386} y2={182} className="ew-n-neg dashed" markerEnd="url(#ew-n-arr-ie-n)" />
          <line x1={172} y1={182} x2={386} y2={50} className="ew-n-pos dashed" markerEnd="url(#ew-n-arr-ie-p)" />
          <text x={326} y={149} textAnchor="middle" className="ew-n-neg-t ew-n-halo">
            internal: Englisch −
          </text>
          <text x={326} y={91} textAnchor="middle" className="ew-n-pos-t ew-n-halo">
            internal: Mathe +
          </text>
        </g>
      </svg>
      <p className="ew-widget-note">
        {show === 'external' ? (
          <Rich text="**External = interindividuell:** Simone ist in beiden Fächern besser als der Klassenschnitt → beide Selbstkonzepte steigen." />
        ) : show === 'internal' ? (
          <Rich text="**Internal = intraindividuell:** Simone vergleicht ihre Fächer. Mathe ist ihr stärkeres Fach → Mathe-Selbstkonzept steigt, Englisch-Selbstkonzept sinkt (die 2 enttäuscht sie)." />
        ) : (
          <Rich text="Beide Prozesse wirken zusammen: Darum korrelieren Mathe- und Sprachselbstkonzept **kaum**, obwohl die Leistungen relativ stark korrelieren." />
        )}
      </p>
    </div>
  );
}

/* ───────────── 10 Selbstwert: Zimmerman et al. (1997) ───────────── */

export function Zimmerman() {
  return (
    <LineChart
      title="Selbstwert in vier Verlaufsgruppen (Zimmerman et al., 1997)"
      source="LB S. 244, Abb. 13.6 · schematisch"
      xMin={6}
      xMax={10}
      xTicks={[
        { x: 6, label: '6. Kl.' },
        { x: 7, label: '7. Kl.' },
        { x: 8, label: '8. Kl.' },
        { x: 10, label: '10. Kl.' },
      ]}
      yMin={7}
      yMax={15}
      yTicks={[7, 9, 11, 13, 15]}
      xLabel="Klassenstufe"
      yLabel="Selbstwert"
      series={[
        { name: 'Stabil hoch (48 %)', color: 'var(--ew-s1)', pts: [[6, 12.8], [7, 12.9], [8, 13.0], [10, 13.2]] },
        { name: 'Fallend (20 %)', color: 'var(--bad)', dash: '7 4', pts: [[6, 12.5], [7, 11.4], [8, 10.3], [10, 8.8]] },
        { name: 'Steigend', color: 'var(--ew-s3)', dash: '4 3', pts: [[6, 9.8], [7, 10.8], [8, 11.8], [10, 13.0]] },
        { name: 'Stabil niedrig', color: 'var(--muted)', dash: '2 3', pts: [[6, 9.2], [7, 9.1], [8, 9.0], [10, 9.0]] },
      ]}
      note="Die Gruppe mit ursprünglich hohem, dann fallendem Selbstwert (mehr Mädchen) zeigt die ungünstigsten Werte bei Alkohol, Devianz und Gruppeneinflüssen. Werte nachgezeichnet, nicht exakt."
    />
  );
}

/* ───────────── 11 Soziale Beziehungen: Soziogramm und soziometrischer Status ───────────── */

const SG_NODES: Record<string, [number, number]> = {
  B: [130, 18],
  A: [64, 64],
  C: [176, 64],
  G: [18, 118],
  P: [104, 118],
  D: [214, 118],
  F: [58, 178],
  E: [156, 178],
};
const SG_EDGES: [string, string][] = [
  ['B', 'C'],
  ['B', 'D'],
  ['A', 'G'],
  ['A', 'P'],
  ['C', 'P'],
  ['C', 'D'],
  ['G', 'P'],
  ['D', 'P'],
  ['P', 'F'],
  ['P', 'E'],
  ['F', 'E'],
  ['E', 'F'],
  ['F', 'D'],
];
const STATUS = [
  { id: 'abgelehnt', name: 'Abgelehnt', col: 0, row: 0, text: 'Wenige Wahlen, viele Ablehnungen. **Aggressiv-abgelehnt** (störend, aggressiv) oder **verschlossen-abgelehnt** (zurückgezogen, ängstlich).', extra: 'Am stärksten gefährdet: stabiler Status, mehr externalisierende und internalisierende Probleme, Mobbingrisiko.' },
  { id: 'kontrovers', name: 'Kontrovers', col: 1, row: 0, text: 'Viele Wahlen **und** viele Ablehnungen: störend, schnell wütend – und zugleich kooperativ und sozial aktiv.', extra: '' },
  { id: 'ignoriert', name: 'Ignoriert', col: 0, row: 1, text: 'Wenige Wahlen und wenige Ablehnungen: wenig gesellig, wenig Interaktion, wenig aggressiv.', extra: '' },
  { id: 'beliebt', name: 'Beliebt', col: 1, row: 1, text: 'Viele Wahlen, wenige Ablehnungen: initiieren und halten Interaktionen, kooperativ, freundlich, gute Emotionsregulation.', extra: '' },
];

export function Soziometrie() {
  const [sel, setSel] = useState('beliebt');
  const s = STATUS.find((x) => x.id === sel)!;
  const id = useId().replace(/:/g, '');
  const off = (a: [number, number], b: [number, number]) => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy);
    return [a[0] + (dx / l) * 13, a[1] + (dy / l) * 13, b[0] - (dx / l) * 15, b[1] - (dy / l) * 15];
  };
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Soziogramm und zweidimensionales Modell des soziometrischen Status <span className="ew-src">F. 13–15</span>
      </div>
      <div className="ew-n-two">
        <figure className="ew-n-fig">
          <svg viewBox="0 0 232 200" className="ew-n-svg" role="img" aria-label="Soziogramm einer Schulklasse: P erhält die meisten Wahlen">
            <defs>
              <marker id={`m${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" className="ew-n-arrowhead" />
              </marker>
            </defs>
            {SG_EDGES.map(([a, b], i) => {
              const [x1, y1, x2, y2] = off(SG_NODES[a], SG_NODES[b]);
              const bend = a === 'E' && b === 'F' ? 5 : a === 'F' && b === 'E' ? -5 : 0;
              return <line key={i} x1={x1} y1={y1 + bend} x2={x2} y2={y2 + bend} className="ew-n-link" markerEnd={`url(#m${id})`} />;
            })}
            {Object.entries(SG_NODES).map(([k, [x, y]]) => (
              <g key={k} className={'ew-n-sgnode' + (k === 'P' ? ' star' : '')}>
                <circle cx={x} cy={y} r={12} />
                <text x={x} y={y + 4} textAnchor="middle">
                  {k}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="muted small">Pfeil = «mag ich». P wird am häufigsten gewählt.</figcaption>
        </figure>
        <div>
          <div className="ew-n-quad">
            <span className="ew-n-ylab">Unbeliebtheit ↑</span>
            <div className="ew-n-quadgrid">
              {STATUS.map((x) => (
                <button key={x.id} className={'ew-n-qcell' + (sel === x.id ? ' on' : '') + (x.id === 'abgelehnt' ? ' risk' : '')} onClick={() => setSel(x.id)}>
                  {x.name}
                </button>
              ))}
            </div>
            <span className="ew-n-xlab">Beliebtheit →</span>
          </div>
          <Detail title={s.name} text={s.text} extra={s.extra || undefined} />
        </div>
      </div>
    </div>
  );
}

/* ───────────── 12 Jugendalter: Wachstumsgeschwindigkeit (F. 8) ───────────── */

function velo(a: number, peakAge: number, peakH: number, trough: number) {
  if (a > peakAge) return (trough + peakH) * Math.exp(-((a - peakAge) ** 2) / (2 * 1.5 ** 2));
  const base = a < 3 ? 6 + 18 * Math.exp(-a / 0.9) : Math.max(trough, 6.6 - ((a - 3) * (6.6 - trough)) / (peakAge - 5));
  return base + peakH * Math.exp(-((a - peakAge) ** 2) / (2 * 1.1 ** 2));
}

export function Wachstum() {
  const ages = Array.from({ length: 37 }, (_, i) => i * 0.5);
  const girls = ages.map((a) => [a, +velo(a, 11.5, 4, 5).toFixed(2)] as [number, number]);
  const boys = ages.map((a) => [a, +velo(a, 13.5, 5.5, 4.5).toFixed(2)] as [number, number]);
  return (
    <LineChart
      title="Wachstumsgeschwindigkeit in Kindheit und Jugend"
      source="F. 8 · schematisch"
      showDots={false}
      xMin={0}
      xMax={18}
      xTicks={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((x) => ({ x, label: String(x) }))}
      yMin={0}
      yMax={24}
      yTicks={[0, 6, 12, 18, 24]}
      xLabel="Alter (Jahre)"
      yLabel="cm pro Jahr"
      series={[
        { name: 'Mädchen', color: 'var(--ew-s2)', pts: girls },
        { name: 'Jungen', color: 'var(--ew-s1)', pts: boys },
      ]}
      note="Ausser pränatal und im 1. Lebensjahr wächst man nie so schnell wie im Pubertätsschub: bei Mädchen früher (ca. 11–12 J.), bei Jungen später und stärker (ca. 13–14 J.). Zudem steigt bei Jungen das Verhältnis Schulter- zu Hüftbreite, bei Mädchen sinkt es."
    />
  );
}

/* ───────────── 12 Jugendalter: pubertäres Timing und Depressivität (Ge et al., 2001) ───────────── */

export function TimingDepression() {
  return (
    <LineChart
      title="Depressive Symptome von Mädchen nach pubertärem Timing (Ge, Conger & Elder, 2001)"
      source="F. 11 · schematisch"
      xMin={7}
      xMax={12}
      xTicks={[7, 8, 9, 10, 11, 12].map((x) => ({ x, label: `${x}. Kl.` }))}
      yMin={16}
      yMax={24}
      yTicks={[16, 18, 20, 22, 24]}
      xLabel="Klassenstufe"
      yLabel="Depressive Symptome"
      series={[
        { name: 'Früh reif', color: 'var(--bad)', pts: [[7, 20.6], [8, 20.5], [9, 21.4], [10, 21.9], [12, 23.0]] },
        { name: 'Normal', color: 'var(--ew-s1)', dash: '4 3', pts: [[7, 20.1], [8, 18.3], [9, 19.5], [10, 20.3], [12, 20.9]] },
        { name: 'Spät reif', color: 'var(--muted)', dash: '2 3', pts: [[7, 19.4], [8, 17.9], [9, 18.9], [10, 19.3], [12, 19.0]] },
      ]}
      note="Früh reife Mädchen zeigen in allen Klassenstufen die meisten depressiven Symptome, mit wachsendem Abstand. Für Mädchen ist frühes, für Jungen spätes Timing ungünstig. Werte nachgezeichnet, nicht exakt."
    />
  );
}

/* ───────────── 12 Jugendalter: Dual-Systems-Modell (Casey et al., 2008) ───────────── */

export function Casey() {
  const id = useId().replace(/:/g, '');
  const L = 40;
  const R = 470;
  const T = 20;
  const B = 190;
  const pt = (t: number, k: number) => {
    const x = L + t * (R - L);
    const y = B - (1 - Math.exp(-k * t)) / (1 - Math.exp(-k)) * (B - T);
    return [x, y];
  };
  const steps = Array.from({ length: 41 }, (_, i) => i / 40);
  const limb = steps.map((t) => pt(t, 6.5));
  const pfc = steps.map((t) => pt(t, 1.6));
  const line = (p: number[][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const path = (p: number[][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
  const area = `M${path(limb)} L${path([...pfc].reverse())} Z`;
  const adoX = L + 0.27 * (R - L);
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Dual-Systems-Modell: Reifungsungleichgewicht (Casey et al., 2008) <span className="ew-src">F. 15 · schematisch</span>
      </div>
      <svg viewBox="0 0 560 226" className="ew-chart ew-n-chart" role="img" aria-label="Limbisches System reift früh, präfrontaler Kortex spät; die Lücke ist in der Adoleszenz am grössten">
        <defs>
          <pattern id={`h${id}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" className="ew-n-hatch" />
          </pattern>
        </defs>
        <path d={area} fill={`url(#h${id})`} />
        <polyline points={line(limb)} fill="none" stroke="var(--bad)" strokeWidth="2.5" />
        <polyline points={line(pfc)} fill="none" stroke="var(--ew-s1)" strokeWidth="2.5" />
        <line x1={L} y1={B} x2={R + 10} y2={B} className="ew-axis" />
        <line x1={L} y1={B} x2={L} y2={T - 8} className="ew-axis" />
        <text x={R + 12} y={B + 4} className="ew-axis-label">
          Alter
        </text>
        <text x={L - 4} y={T - 10} className="ew-axis-label">
          Reifung
        </text>
        <line x1={adoX} y1={B} x2={adoX} y2={T + 30} className="ew-n-boundary" />
        <text x={adoX} y={B + 16} textAnchor="middle" className="ew-axis-label">
          Adoleszenz
        </text>
        <text x={96} y={22} className="ew-direct-label ew-n-halo" fill="var(--bad)">
          Limbische Belohnungsareale (früh, schnell)
        </text>
        <text x={290} y={110} className="ew-direct-label ew-n-halo" fill="var(--ew-s1)">
          Präfrontaler Kortex (langsam)
        </text>
        <text x={290} y={124} className="ew-axis-label ew-n-halo">
          Handlungs- und Impulskontrolle, Planen
        </text>
        <rect x={150} y={150} width={14} height={12} fill={`url(#h${id})`} className="ew-n-hatchbox" />
        <text x={170} y={160} className="ew-axis-label">
          Risikophase (grösste Lücke)
        </text>
      </svg>
      <p className="ew-widget-note">In emotional aufgeladenen Situationen «gewinnt» das früh gereifte limbische System – Risikoverhalten und ein emotionaler Reaktionsstil sind die Folge.</p>
    </div>
  );
}

/* ───────────── 12 Jugendalter: Depressivität nach Alter und Geschlecht ───────────── */

export function CdiGeschlecht() {
  const ages = [8, 9, 10, 11, 12, 13, 14, 15, 16];
  const m = [8.8, 8.7, 8.7, 8.4, 9.4, 9.1, 10.4, 10.5, 10.1];
  const j = [9.0, 9.0, 9.2, 8.5, 10.0, 8.7, 9.0, 8.7, 9.1];
  return (
    <LineChart
      title="Depressivität (CDI) nach Alter und Geschlecht (Twenge & Nolen-Hoeksema, 2002)"
      source="F. 19 · schematisch"
      xMin={8}
      xMax={16}
      xTicks={ages.map((x) => ({ x, label: String(x) }))}
      yMin={7}
      yMax={11}
      yTicks={[7, 8, 9, 10, 11]}
      xLabel="Alter (Jahre)"
      yLabel="CDI-Wert"
      series={[
        { name: 'Mädchen', color: 'var(--ew-s2)', pts: ages.map((a, i) => [a, m[i]] as [number, number]) },
        { name: 'Jungen', color: 'var(--ew-s1)', dash: '4 3', pts: ages.map((a, i) => [a, j[i]] as [number, number]) },
      ]}
      note="Bis ca. 12 Jahre kein systematischer Unterschied; ab 13–14 Jahren liegen Mädchen deutlich höher. Werte nachgezeichnet, nicht exakt."
    />
  );
}

/* ───────────── 13 Abweichungen: BELLA-Prävalenzen (LB S. 367) ───────────── */

const BELLA = [
  { age: '7–10 J.', m: 18.2, j: 21.4 },
  { age: '11–13 J.', m: 21.0, j: 22.9 },
  { age: '14–17 J.', m: 19.6, j: 15.1 },
];

export function Bella() {
  const B = 170;
  const T = 16;
  const max = 25;
  const sy = (v: number) => B - (v / max) * (B - T);
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Psychisch auffällige Kinder und Jugendliche (BELLA-Studie, Klasen et al., 2017) <span className="ew-src">LB S. 367</span>
      </div>
      <div className="ew-legend">
        <span className="ew-legend-item">
          <span className="ew-swatch" style={{ background: 'var(--ew-s2)' }} /> Mädchen
        </span>
        <span className="ew-legend-item">
          <span className="ew-swatch" style={{ background: 'var(--ew-s1)' }} /> Jungen
        </span>
      </div>
      <svg viewBox="0 0 460 196" className="ew-chart ew-n-chart" role="img" aria-label="Mädchen 18,2 / 21,0 / 19,6 Prozent; Jungen 21,4 / 22,9 / 15,1 Prozent">
        {[0, 5, 10, 15, 20, 25].map((t) => (
          <g key={t}>
            <line x1={44} x2={450} y1={sy(t)} y2={sy(t)} className="ew-n-grid" />
            <text x={38} y={sy(t) + 4} textAnchor="end" className="ew-axis-label">
              {t} %
            </text>
          </g>
        ))}
        {BELLA.map((g, i) => {
          const cx = 110 + i * 130;
          return (
            <g key={g.age}>
              {[
                { v: g.m, x: cx - 36, c: 'var(--ew-s2)' },
                { v: g.j, x: cx + 2, c: 'var(--ew-s1)' },
              ].map((b) => (
                <g key={b.x}>
                  <rect x={b.x} y={sy(b.v)} width={34} height={B - sy(b.v)} rx={3} fill={b.c} />
                  <text x={b.x + 17} y={sy(b.v) - 4} textAnchor="middle" className="ew-axis-label strong">
                    {b.v.toFixed(1).replace('.', ',')}
                  </text>
                </g>
              ))}
              <text x={cx} y={B + 16} textAnchor="middle" className="ew-axis-label">
                {g.age}
              </text>
            </g>
          );
        })}
        <line x1={44} x2={450} y1={B} y2={B} className="ew-axis" />
      </svg>
      <p className="ew-widget-note">Mädchen: Raten steigen und bleiben hoch (v. a. internalisierend). Jungen: leichtes Absinken ab ca. 14 J. – die Gesamtrate ändert sich nicht dramatisch, wohl aber die Art der Störungen.</p>
    </div>
  );
}

/* ───────────── 13 Abweichungen: Moffitt – zwei Pfade und Alters-Kriminalitäts-Kurve ───────────── */

export function MoffittPfade() {
  const [hover, setHover] = useState<'al' | 'lcp' | null>(null);
  const L = 44;
  const R = 520;
  const T = 18;
  const B = 170;
  const aMin = 5;
  const aMax = 40;
  const sx = (a: number) => L + ((a - aMin) / (aMax - aMin)) * (R - L);
  const max = 5;
  const sy = (v: number) => B - (v / max) * (B - T);
  const ages = Array.from({ length: 71 }, (_, i) => aMin + i * 0.5);
  const lcp = (a: number) => (a < 6 ? 0 : Math.min(1, (a - 6) / 8) * (a > 28 ? Math.max(0.75, 1 - (a - 28) * 0.02) : 1));
  const al = (a: number) => 3.6 * Math.exp(-((a - 18) ** 2) / (2 * (a < 18 ? 2.2 : 3.4) ** 2));
  const lower = ages.map((a) => [sx(a), sy(lcp(a))]);
  const upper = ages.map((a) => [sx(a), sy(lcp(a) + al(a))]);
  const p = (pts: number[][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
  const lcpArea = `M${sx(aMin)},${B} L${p(lower)} L${sx(aMax)},${B} Z`;
  const alArea = `M${p(lower)} L${p([...upper].reverse())} Z`;
  return (
    <div className="ew-widget">
      <div className="ew-widget-title">
        Zwei Entwicklungspfade nach Moffitt (1993) und die Alters-Kriminalitäts-Kurve <span className="ew-src">LB S. 375 · schematisch</span>
      </div>
      <div className="ew-legend">
        <button className="ew-legend-item" onMouseEnter={() => setHover('al')} onMouseLeave={() => setHover(null)} onFocus={() => setHover('al')} onBlur={() => setHover(null)}>
          <span className="ew-swatch" style={{ background: 'var(--ew-s1)' }} /> Auf das Jugendalter begrenzt
        </button>
        <button className="ew-legend-item" onMouseEnter={() => setHover('lcp')} onMouseLeave={() => setHover(null)} onFocus={() => setHover('lcp')} onBlur={() => setHover(null)}>
          <span className="ew-swatch" style={{ background: 'var(--bad)' }} /> Persistent (ab Kindheit)
        </button>
      </div>
      <svg viewBox="0 0 560 206" className="ew-chart ew-n-chart" role="img" aria-label="Die Kriminalitätskurve gipfelt zwischen 16 und 20 Jahren, getragen vom jugendbegrenzten Pfad; der persistente Pfad beginnt in der Kindheit und hält an">
        {[
          { a: 5, b: 12, t: 'Kindheit' },
          { a: 12, b: 21, t: 'Jugend' },
          { a: 21, b: 40, t: 'Erwachsenenalter' },
        ].map((ph, i) => (
          <g key={ph.t}>
            <rect x={sx(ph.a)} y={T - 6} width={sx(ph.b) - sx(ph.a)} height={B - T + 6} className={'ew-n-band' + (i === 1 ? ' on' : '')} />
            <text x={(sx(ph.a) + sx(ph.b)) / 2} y={T + 6} textAnchor="middle" className="ew-axis-label">
              {ph.t}
            </text>
          </g>
        ))}
        <path d={lcpArea} fill="var(--bad)" style={{ opacity: hover === 'al' ? 0.15 : 0.75 }} onMouseEnter={() => setHover('lcp')} onMouseLeave={() => setHover(null)} />
        <path d={alArea} fill="var(--ew-s1)" style={{ opacity: hover === 'lcp' ? 0.15 : 0.7 }} onMouseEnter={() => setHover('al')} onMouseLeave={() => setHover(null)} />
        <line x1={L} x2={R} y1={B} y2={B} className="ew-axis" />
        {[5, 10, 15, 20, 25, 30, 35, 40].map((a) => (
          <text key={a} x={sx(a)} y={B + 15} textAnchor="middle" className="ew-axis-label">
            {a}
          </text>
        ))}
        <text x={(L + R) / 2} y={B + 31} textAnchor="middle" className="ew-axis-label">
          Alter (Jahre)
        </text>
        <text x={12} y={(T + B) / 2} textAnchor="middle" className="ew-axis-label" transform={`rotate(-90 12 ${(T + B) / 2})`}>
          Delinquenz
        </text>
        <text x={sx(22.5)} y={sy(3.6)} className="ew-direct-label">
          ← Gipfel 16–20 J.
        </text>
      </svg>
      <p className="ew-widget-note">
        {hover === 'lcp' ? (
          <Rich text="**Persistent (life-course persistent):** kleine Gruppe, früher Beginn (Störung des Sozialverhaltens), hohe Risikobelastung, Delinquenz bis ins Erwachsenenalter – **schlechte Prognose**." />
        ) : hover === 'al' ? (
          <Rich text="**Jugendbegrenzt (adolescence-limited):** viele Jugendliche, Beginn in der Jugend, passager – **günstige Prognose**, sofern kein Strafregister entsteht." />
        ) : (
          <Rich text="Der Gipfel der Kurve wird vor allem von den vielen **jugendbegrenzten** Delinquenten getragen. Fahre über eine Fläche, um den Pfad zu sehen." />
        )}
      </p>
    </div>
  );
}
