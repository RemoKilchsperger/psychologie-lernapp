import { withSubs } from './Rich';

const FORMULAS: [string, [string, string][]][] = [
  [
    'Lage',
    [
      ['Median', 'Position (n+1)/2 der sortierten Reihe; n gerade: Mittel der zwei mittleren Werte'],
      ['Arithm. Mittel', 'ȳ = Σy_{i} / n'],
      ['Gewichtetes Mittel', 'ȳ = Σ n_{j}·ȳ_{j} / n'],
      ['Geom. Mittel', 'ⁿ√(y_{1} · y_{2} · … · y_{n})'],
    ],
  ],
  [
    'Streuung',
    [
      ['Range', 'y_{max} − y_{min} (nominal: f_{max} − f_{min})'],
      ['Durchschn. Abweichung', 'e = Σ|y_{i} − ȳ| / n'],
      ['Varianz', 's² = Σ(y_{i} − ȳ)² / (n − 1)'],
      ['Standardabweichung', 's = √s²'],
      ['Quartile', 'Positionen (n+1)/4, (n+1)/2, 3(n+1)/4; MQ = (Q_{3} − Q_{1})/2'],
      ['Schiefe (Quartile)', '(Q_{3} − Q_{2}) − (Q_{2} − Q_{1}): > 0 rechtsschief, < 0 linksschief'],
      ['Normalverteilung', 'ȳ ± 1s ≈ 68 % (34,1 % je Seite), ± 2s ≈ 95 % (+13,6 %), ± 3s ≈ 99,7 % (+2,1 %)'],
    ],
  ],
  [
    'Korrelation',
    [
      ['Kovarianz', 'cov = Σ(x_{i} − x̄)(y_{i} − ȳ) / (n − 1)'],
      ['Korrelation', 'r = cov / (s_{x} · s_{y}); |r| ≈ .10 schwach, .30 mittel, .50 stark'],
      ['Partialkorrelation', 'r_{xy.z} = (r_{xy} − r_{xz}·r_{yz}) / (√(1 − r_{xz}²) · √(1 − r_{yz}²))'],
    ],
  ],
  [
    'Einfache Regression',
    [
      ['Gerade', 'ŷ = b·x + a'],
      ['Steigung', 'b = cov / s_{x}² = r · s_{y}/s_{x}'],
      ['Konstante', 'a = ȳ − b·x̄'],
      ['Residuum', 'e = y − ŷ'],
      ['Aufgeklärte Varianz', 'R² = r² = s_{ŷ}² / s_{y}²'],
      ['Standardschätzfehler', 's_{e} = s_{y} · √(1 − r²); ca. 68 % in ŷ ± s_{e}'],
    ],
  ],
  [
    'z-Werte und multiple Regression',
    [
      ['z-Wert', 'z = (y − ȳ)/s; zurück: y = z·s + ȳ'],
      ['β-Gewichte', 'β_{1} = (r_{y1} − r_{y2}·r_{12}) / (1 − r_{12}²); β_{2} analog'],
      ['Standardisiert', 'ẑ_{y} = β_{1}·z_{x1} + β_{2}·z_{x2}'],
      ['Unstandardisiert', 'b_{j} = β_{j} · s_{y}/s_{xj}; a = ȳ − b_{1}x̄_{1} − b_{2}x̄_{2}'],
      ['Multiples R', 'R = √(β_{1}·r_{y1} + β_{2}·r_{y2}); s_{e} = s_{y}·√(1 − R²)'],
      ['Stichprobe', 'n ≥ 50 + 8q (q = Anzahl Prädiktoren); Multikollinearität ab ca. r > .70'],
    ],
  ],
];

/** Formelsammlung (Spickzettel F. 177 erweitert) – im Kapitel «Übersicht» und als Hilfsmittel in der Prüfungssimulation */
export function Formelsammlung() {
  return (
    <div className="qm-formeln">
      {FORMULAS.map(([group, items]) => (
        <section key={group}>
          <h4>{group}</h4>
          <dl>
            {items.map(([name, formula]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{withSubs(formula, name)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
