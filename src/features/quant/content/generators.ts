import type { ChapterId } from '../model';
import { betas, f, fr, mean, median, partial, pearson, phi, pick, quartiles, regression, rint, saq, sd, sorted, sum, variance } from '../stats';

/*
 * Übungsgenerator: Jede Funktion erzeugt eine neue Aufgabe mit zufälligen, «schönen» Zahlen,
 * den richtigen Lösungen und einem vollständigen Lösungsweg. Mehrteilige Aufgaben kombinieren
 * Rechnen (Zahl eingeben) und Interpretieren (Auswahl).
 */

export type Part =
  | { kind: 'num'; label: string; answer: number; tol: number; unit?: string }
  | { kind: 'choice'; label: string; options: string[]; correct: number };

export interface Task {
  ch: ChapterId;
  title: string;
  prompt: string;
  table?: { head: string[]; rows: (string | number)[][] };
  parts: Part[];
  steps: string[];
}

export interface Generator {
  id: string;
  ch: ChapterId;
  title: string;
  make: () => Task;
}

const num = (label: string, answer: number, tol: number, unit?: string): Part => ({ kind: 'num', label, answer, tol, unit });
const choice = (label: string, options: string[], correct: number): Part => {
  // Optionen mischen, richtige Antwort mitführen
  const order = options.map((o, i) => ({ o, i })).sort(() => Math.random() - 0.5);
  return { kind: 'choice', label, options: order.map((x) => x.o), correct: order.findIndex((x) => x.i === correct) };
};
const list = (a: number[]) => a.map((v) => f(v, 2)).join(', ');

/** n ganze Zahlen mit ganzzahligem Mittel m, Abweichungen höchstens ±k */
function withMean(n: number, m: number, k: number): number[] {
  for (;;) {
    const d = Array.from({ length: n - 1 }, () => rint(-k, k));
    const last = -sum(d);
    if (Math.abs(last) <= k) return [...d, last].map((x) => m + x).sort(() => Math.random() - 0.5);
  }
}

/** Fünf verschiedene x-Werte mit ganzzahligem Mittel und y-Werte mit linearem Trend + Rauschen */
function bivariate(neg = false) {
  for (;;) {
    const mx = rint(4, 8);
    const devs = [-4, -3, -2, -1, 0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 4);
    const last = -sum(devs);
    if (Math.abs(last) > 5 || devs.includes(last)) continue;
    const x = [...devs, last].map((d) => mx + d).sort((p, q) => p - q);
    const b = (neg ? -1 : 1) * pick([0.5, 1, 1.5, 2]);
    const a = rint(neg ? 20 : 2, neg ? 30 : 10);
    let y = x.map((v) => Math.round(a + b * v + rint(-3, 3)));
    const rest = sum(y) % 5;
    y = y.map((v, i) => (i === 2 ? v - rest : v));
    const r = pearson(x, y);
    if (Math.abs(r) < 0.3 || Math.abs(r) > 0.98 || y.some((v) => v < 0)) continue;
    return { x, y };
  }
}

const strengthIdx = (r: number) => (Math.abs(r) >= 0.5 ? 2 : Math.abs(r) >= 0.3 ? 1 : 0);

export const generators: Generator[] = [
  /* ───────── Lagemasse ───────── */
  {
    id: 'median',
    ch: 'lage',
    title: 'Median bestimmen',
    make: () => {
      const n = rint(7, 10);
      const data = Array.from({ length: n }, () => rint(1, 20));
      const s = sorted(data);
      const md = median(data);
      const pos = (n + 1) / 2;
      return {
        ch: 'lage',
        title: 'Median bestimmen',
        prompt: `Bestimme den Median der folgenden ${n} Werte (Intervallskala): ${list(data)}`,
        parts: [num('Median', md, 0.001)],
        steps: [
          `Sortieren: ${list(s)}`,
          `n = ${n} → Position (n+1)/2 = ${f(pos)}`,
          n % 2
            ? `Median = Wert an Position ${pos} = **${f(md)}**`
            : `n gerade → Mittel der Werte an den Positionen ${n / 2} und ${n / 2 + 1}: ½(${f(s[n / 2 - 1])} + ${f(s[n / 2])}) = **${f(md)}**`,
        ],
      };
    },
  },
  {
    id: 'gewichtet',
    ch: 'lage',
    title: 'Gewichtetes Mittel',
    make: () => {
      const k = rint(2, 3);
      const groups = Array.from({ length: k }, () => ({ n: rint(3, 25), m: rint(30, 90) / 10 }));
      const N = sum(groups.map((g) => g.n));
      const w = sum(groups.map((g) => g.n * g.m)) / N;
      const u = mean(groups.map((g) => g.m));
      return {
        ch: 'lage',
        title: 'Gewichtetes Mittel',
        prompt: `${k} Seminargruppen haben einen Test geschrieben. Berechne den Durchschnitt aller ${N} Teilnehmenden.`,
        table: { head: ['Gruppe', 'n', 'Mittel'], rows: groups.map((g, i) => [String.fromCharCode(65 + i), g.n, g.m]) },
        parts: [num('Gesamtmittel', w, 0.01), choice('Was wäre das ungewichtete Mittel der Gruppenmittel – und ist es hier korrekt?', [`${f(u)} – falsch, die Gruppen sind verschieden gross`, `${f(u)} – ebenfalls korrekt, jede Gruppe zählt gleich`, `${f(w)} – identisch mit dem gewichteten Mittel`], 0)],
        steps: [
          `Gewichten: ${groups.map((g) => `${g.n} · ${f(g.m)} = ${f(g.n * g.m)}`).join('; ')}`,
          `Summe ${f(sum(groups.map((g) => g.n * g.m)))} / n = ${N}`,
          `Gesamtmittel = **${f(w)}** (ungewichtet ${f(u)} – nur bei gleich grossen Gruppen richtig)`,
        ],
      };
    },
  },
  {
    id: 'lage-ausreisser',
    ch: 'lage',
    title: 'Mittel, Median und Ausreisser',
    make: () => {
      const base = Array.from({ length: rint(6, 8) }, () => rint(40, 70) * 100);
      const out = rint(30, 90) * 1000;
      const data = [...base, out].sort(() => Math.random() - 0.5);
      const m = mean(data);
      const md = median(data);
      return {
        ch: 'lage',
        title: 'Mittel, Median und Ausreisser',
        prompt: `Monatliche Mieten (CHF) in einer kleinen Siedlung: ${data.map((v) => v.toLocaleString('de-CH')).join(', ')}.`,
        parts: [
          num('Arithmetisches Mittel', m, 0.5, 'CHF'),
          num('Median', md, 0.5, 'CHF'),
          choice('Welcher Kennwert beschreibt die «typische» Miete besser?', ['Der Median, weil ein Ausreisser das Mittel stark nach oben zieht', 'Das Mittel, weil es maximal zulässig ist – Ausreisser sind egal', 'Der Modus, weil Mieten nominal sind'], 0),
        ],
        steps: [`Σ = ${f(sum(data))}, n = ${data.length} → ȳ = **${f(m)}**`, `Sortiert: ${list(sorted(data))} → Median = **${f(md)}**`, `Der Wert ${out.toLocaleString('de-CH')} verschiebt das Mittel stark; der Median bleibt robust → Median berichten bzw. zusätzlich angeben, mit Begründung (F. 45).`],
      };
    },
  },
  {
    id: 'geo',
    ch: 'lage',
    title: 'Geometrisches Mittel (Wachstum)',
    make: () => {
      const r1 = rint(2, 30);
      const r2 = rint(2, 30);
      const g = Math.sqrt((1 + r1 / 100) * (1 + r2 / 100));
      return {
        ch: 'lage',
        title: 'Geometrisches Mittel (Wachstum)',
        prompt: `Die Zahl der Anmeldungen steigt im ersten Jahr um ${r1} %, im zweiten um ${r2} %. Wie gross ist das durchschnittliche jährliche Wachstum?`,
        parts: [num('Durchschnittliches Wachstum', (g - 1) * 100, 0.1, '%')],
        steps: [`Faktoren: ${f(1 + r1 / 100)} und ${f(1 + r2 / 100)}`, `√(${f(1 + r1 / 100)} · ${f(1 + r2 / 100)}) = √${f((1 + r1 / 100) * (1 + r2 / 100), 4)} = ${f(g, 4)}`, `→ **${f((g - 1) * 100)} %** pro Jahr (arithmetisch wären es ${f((r1 + r2) / 2)} % – zu hoch)`],
      };
    },
  },

  /* ───────── Streuung ───────── */
  {
    id: 'sd',
    ch: 'streuung',
    title: 'Varianz und Standardabweichung',
    make: () => {
      const n = rint(5, 6);
      const m = rint(5, 15);
      const data = withMean(n, m, 5);
      const S = saq(data);
      return {
        ch: 'streuung',
        title: 'Varianz und Standardabweichung',
        prompt: `Berechne für die Werte ${list(data)} die Varianz und die Standardabweichung (Stichprobe, mit n − 1).`,
        parts: [num('Mittel ȳ', m, 0.001), num('SAQ', S, 0.01), num('Varianz s²', variance(data), 0.01), num('Standardabweichung s', sd(data), 0.01)],
        steps: [
          `ȳ = ${f(sum(data))}/${n} = ${f(m)}`,
          `Abweichungen: ${data.map((v) => f(v - m)).join(', ')} (Summe 0 ✓)`,
          `Quadrate: ${data.map((v) => f((v - m) ** 2)).join(', ')} → SAQ = ${f(S)}`,
          `s² = ${f(S)}/${n - 1} = **${f(variance(data), 3)}**`,
          `s = √${f(variance(data), 3)} = **${f(sd(data), 3)}**`,
        ],
      };
    },
  },
  {
    id: 'quartile',
    ch: 'streuung',
    title: 'Quartile und Schiefe',
    make: () => {
      const n = pick([7, 11, 15]);
      const data = Array.from({ length: n }, () => rint(1, 20));
      const s = sorted(data);
      const q = quartiles(data);
      const skew = q.q3 - q.q2 - (q.q2 - q.q1);
      return {
        ch: 'streuung',
        title: 'Quartile und Schiefe',
        prompt: `Bestimme Q₁, Q₃, den mittleren Quartilabstand und die Schiefe für: ${list(data)}`,
        parts: [
          num('Q₁', q.q1, 0.001),
          num('Q₃', q.q3, 0.001),
          num('Mittlerer Quartilabstand MQ', (q.q3 - q.q1) / 2, 0.001),
          choice('Schiefe nach (Q₃ − Q₂) − (Q₂ − Q₁)', ['rechtsschief (linkssteil)', 'linksschief (rechtssteil)', 'symmetrisch'], skew > 0 ? 0 : skew < 0 ? 1 : 2),
        ],
        steps: [
          `Sortiert: ${list(s)}`,
          `Positionen: (n+1)/4 = ${(n + 1) / 4}, (n+1)/2 = ${(n + 1) / 2}, 3(n+1)/4 = ${(3 * (n + 1)) / 4}`,
          `Q₁ = ${f(q.q1)}, Q₂ = ${f(q.q2)}, Q₃ = ${f(q.q3)}`,
          `QA = ${f(q.q3 - q.q1)} → MQ = **${f((q.q3 - q.q1) / 2)}**`,
          `Schiefe: (${f(q.q3)} − ${f(q.q2)}) − (${f(q.q2)} − ${f(q.q1)}) = ${f(skew)} → ${skew > 0 ? 'positiv = rechtsschief' : skew < 0 ? 'negativ = linksschief' : '0 = symmetrisch'} (F. 78)`,
        ],
      };
    },
  },
  {
    id: 'normal',
    ch: 'streuung',
    title: 'Normalverteilung (68–95–99,7)',
    make: () => {
      const m = pick([50, 60, 80, 100, 120]);
      const s = pick([5, 8, 10, 12, 15, 20]);
      const k = pick([-2, -1, 1, 2]);
      const above = Math.random() < 0.5;
      const v = m + k * s;
      const below = { [-2]: 2.3, [-1]: 15.9, 1: 84.1, 2: 97.7 }[k] as number;
      const p = above ? 100 - below : below;
      return {
        ch: 'streuung',
        title: 'Normalverteilung (68–95–99,7)',
        prompt: `Ein Merkmal ist normalverteilt mit ȳ = ${m} und s = ${s}. Wie viel Prozent der Personen liegen ${above ? 'über' : 'unter'} ${v}?`,
        parts: [num('z-Wert der Grenze', k, 0.001), num('Anteil', p, 0.4, '%')],
        steps: [`z = (${v} − ${m})/${s} = ${k}`, `Flächen: ȳ bis ±1s je 34,1 %, ±1s bis ±2s je 13,6 %, darüber hinaus je 2,3 %`, `Unter z = ${k}: ${f(below, 1)} % → ${above ? 'über' : 'unter'} ${v}: **${f(p, 1)} %**`],
      };
    },
  },

  /* ───────── Korrelation ───────── */
  {
    id: 'r',
    ch: 'korrelation',
    title: 'Korrelation r berechnen',
    make: () => {
      const neg = Math.random() < 0.35;
      const { x, y } = bivariate(neg);
      const mx = mean(x);
      const my = mean(y);
      const kp = x.map((v, i) => (v - mx) * (y[i] - my));
      const sxx = sum(x.map((v) => (v - mx) ** 2));
      const syy = sum(y.map((v) => (v - my) ** 2));
      const r = pearson(x, y);
      const strengths = ['schwacher', 'mittlerer', 'starker'];
      return {
        ch: 'korrelation',
        title: 'Korrelation r berechnen',
        prompt: `Fünf Personen: x = Stunden Sport pro Woche, y = Wohlbefinden. Berechne die Kovarianz und r.`,
        table: { head: ['Person', '1', '2', '3', '4', '5'], rows: [['x', ...x], ['y', ...y]] },
        parts: [
          num('Kovarianz', sum(kp) / 4, 0.01),
          num('r', r, 0.01),
          choice('Interpretation', [
            `${strengths[strengthIdx(r)][0].toUpperCase() + strengths[strengthIdx(r)].slice(1)} ${r > 0 ? 'positiver' : 'negativer'} linearer Zusammenhang`,
            `${strengths[strengthIdx(r)][0].toUpperCase() + strengths[strengthIdx(r)].slice(1)} ${r > 0 ? 'negativer' : 'positiver'} linearer Zusammenhang`,
            `Sport ${r > 0 ? 'steigert' : 'senkt'} das Wohlbefinden nachweislich`,
          ], 0),
        ],
        steps: [
          `x̄ = ${f(mx)}, ȳ = ${f(my)}`,
          `Kreuzprodukte: ${kp.map((v) => f(v)).join(', ')} → Σ = ${f(sum(kp))}`,
          `cov = ${f(sum(kp))}/4 = **${f(sum(kp) / 4, 3)}**`,
          `Σ(x − x̄)² = ${f(sxx)}; Σ(y − ȳ)² = ${f(syy)}`,
          `r = ${f(sum(kp))}/√(${f(sxx)} · ${f(syy)}) = **${fr(r, 3)}** (gleich: cov/(s_{x}·s_{y}) = ${f(sum(kp) / 4, 3)}/(${f(Math.sqrt(sxx / 4), 3)} · ${f(Math.sqrt(syy / 4), 3)}))`,
          'Keine Kausalaussage: Korrelation ist nicht hinreichend für Kausalität (F. 111).',
        ],
      };
    },
  },
  {
    id: 'partial',
    ch: 'korrelation',
    title: 'Partialkorrelation',
    make: () => {
      for (;;) {
        const rxy = rint(25, 70) / 100;
        const rxz = rint(20, 85) / 100;
        const ryz = rint(20, 85) / 100;
        const det = 1 - rxy ** 2 - rxz ** 2 - ryz ** 2 + 2 * rxy * rxz * ryz;
        if (det < 0.02) continue;
        const p = partial(rxy, rxz, ryz);
        const drop = rxy - p;
        const correct = drop > 0.15 ? 0 : Math.abs(drop) <= 0.08 ? 1 : drop < -0.08 ? 2 : -1;
        if (correct < 0) continue;
        return {
          ch: 'korrelation',
          title: 'Partialkorrelation',
          prompt: `Zusammenhang zwischen Bildschirmzeit (x) und Schlafproblemen (y) bei Jugendlichen, Drittvariable Stress (z): r_{xy} = ${fr(rxy)}, r_{xz} = ${fr(rxz)}, r_{yz} = ${fr(ryz)}.`,
          parts: [
            num('r_{xy.z}', p, 0.01),
            choice('Interpretation', ['Der Zusammenhang sinkt deutlich – Stress erklärt einen Teil davon', 'Der Zusammenhang bleibt etwa gleich – Stress als Erklärung unwahrscheinlich', 'Der Zusammenhang wird stärker – Stress hat ihn überdeckt'], correct),
          ],
          steps: [
            `Zähler: ${f(rxy)} − ${f(rxz)} · ${f(ryz)} = ${f(rxy - rxz * ryz, 4)}`,
            `Nenner: √(1 − ${f(rxz ** 2, 4)}) · √(1 − ${f(ryz ** 2, 4)}) = ${f(Math.sqrt(1 - rxz ** 2), 3)} · ${f(Math.sqrt(1 - ryz ** 2), 3)} = ${f(Math.sqrt(1 - rxz ** 2) * Math.sqrt(1 - ryz ** 2), 3)}`,
            `r_{xy.z} = **${fr(p, 3)}** (vorher ${fr(rxy)})`,
          ],
        };
      }
    },
  },

  /* ───────── Regression ───────── */
  {
    id: 'regression',
    ch: 'regression',
    title: 'Regressionsgerade und Vorhersage',
    make: () => {
      const { x, y } = bivariate(Math.random() < 0.25);
      const mx = mean(x);
      const my = mean(y);
      const { b, a } = regression(x, y);
      const sxx = sum(x.map((v) => (v - mx) ** 2));
      const sxy = sum(x.map((v, i) => (v - mx) * (y[i] - my)));
      const xn = mx + pick([-3, -2, 2, 3, 5]);
      const i = rint(0, 4);
      const res = y[i] - (b * x[i] + a);
      return {
        ch: 'regression',
        title: 'Regressionsgerade und Vorhersage',
        prompt: `x = Übungsaufgaben gelöst, y = Prüfungspunkte. Bestimme die Regressionsgerade ŷ = bx + a, die Vorhersage für x = ${xn} und das Residuum von Person ${i + 1}.`,
        table: { head: ['Person', '1', '2', '3', '4', '5'], rows: [['x', ...x], ['y', ...y]] },
        parts: [num('b', b, 0.01), num('a', a, 0.03 + 0.006 * Math.abs(mx)), num(`ŷ für x = ${xn}`, b * xn + a, 0.05 + 0.006 * Math.abs(xn)), num(`Residuum Person ${i + 1}`, res, 0.05 + 0.006 * Math.abs(x[i]))],
        steps: [
          `x̄ = ${f(mx)}, ȳ = ${f(my)}`,
          `cov = Σ Kreuzprodukte/(n − 1) = ${f(sxy)}/4 = ${f(sxy / 4, 3)}; s_{x}² = ${f(sxx)}/4 = ${f(sxx / 4, 3)}`,
          `b = ${f(sxy / 4, 3)}/${f(sxx / 4, 3)} = **${f(b, 3)}**`,
          `a = ȳ − b · x̄ = ${f(my)} − ${f(b, 3)} · ${f(mx)} = **${f(a, 3)}**`,
          `ŷ(${xn}) = ${f(b, 3)} · ${xn} + ${f(a, 3)} = **${f(b * xn + a, 3)}**`,
          `Person ${i + 1}: ŷ = ${f(b * x[i] + a, 3)} → Residuum y − ŷ = ${f(y[i])} − ${f(b * x[i] + a, 3)} = **${f(res, 3)}** (${res > 0 ? 'besser' : 'schlechter'} als vorhergesagt)`,
        ],
      };
    },
  },
  {
    id: 'guete',
    ch: 'regression',
    title: 'R², Standardschätzfehler, Vorhersagebereich',
    make: () => {
      const r = (Math.random() < 0.3 ? -1 : 1) * (rint(30, 85) / 100);
      const sy = rint(30, 150) / 10;
      const yhat = rint(200, 800) / 10;
      const se = sy * Math.sqrt(1 - r * r);
      return {
        ch: 'regression',
        title: 'R², Standardschätzfehler, Vorhersagebereich',
        prompt: `In einer einfachen Regression gilt r = ${fr(r)} und s_{y} = ${f(sy)}. Für eine Person wird ŷ = ${f(yhat)} vorhergesagt.`,
        parts: [
          num('R²', r * r * 100, 0.5, '%'),
          num('Standardschätzfehler s_{e}', se, 0.02),
          num('Untere Grenze des 68 %-Bereichs', yhat - se, 0.03),
          num('Obere Grenze des 68 %-Bereichs', yhat + se, 0.03),
        ],
        steps: [
          `R² = r² = ${f(r * r, 4)} → **${f(r * r * 100, 1)} %** aufgeklärte Varianz (ohne Vorzeichen)`,
          `s_{e} = s_{y} · √(1 − r²) = ${f(sy)} · √${f(1 - r * r, 4)} = ${f(sy)} · ${f(Math.sqrt(1 - r * r), 4)} = **${f(se, 3)}**`,
          `68 %-Bereich: ${f(yhat)} ± ${f(se, 3)} → **${f(yhat - se, 2)}** bis **${f(yhat + se, 2)}**`,
        ],
      };
    },
  },

  /* ───────── z-Werte und multiple Regression ───────── */
  {
    id: 'z',
    ch: 'multipel',
    title: 'z-Werte vergleichen',
    make: () => {
      const mA = rint(20, 60);
      const sA = rint(4, 12);
      const mB = rint(50, 120);
      const sB = rint(8, 20);
      const zA = rint(-15, 25) / 10;
      let zB = rint(-15, 25) / 10;
      if (zB === zA) zB += 0.3;
      const yA = mA + zA * sA;
      const yB = mB + zB * sB;
      return {
        ch: 'multipel',
        title: 'z-Werte vergleichen',
        prompt: `Lea erreicht im Mathe-Test ${f(yA)} Punkte (Klasse: ȳ = ${mA}, s = ${sA}), Noah im Sprachtest ${f(yB)} Punkte (Klasse: ȳ = ${mB}, s = ${sB}).`,
        parts: [num('z (Lea)', zA, 0.01), num('z (Noah)', zB, 0.01), choice('Wer hat relativ zur eigenen Klasse besser abgeschnitten?', ['Lea', 'Noah'], zA > zB ? 0 : 1)],
        steps: [`z_{Lea} = (${f(yA)} − ${mA})/${sA} = **${f(zA)}**`, `z_{Noah} = (${f(yB)} − ${mB})/${sB} = **${f(zB)}**`, `${zA > zB ? 'Lea' : 'Noah'} liegt weiter über (bzw. weniger unter) dem Mittel der eigenen Gruppe. Prozentrang ≈ ${f(phi(Math.max(zA, zB)) * 100, 0)} %.`],
      };
    },
  },
  {
    id: 'beta',
    ch: 'multipel',
    title: 'Multiple Regression mit zwei Prädiktoren',
    make: () => {
      for (;;) {
        const ry1 = rint(25, 75) / 100;
        const ry2 = rint(20, 70) / 100;
        const r12 = rint(5, 50) / 100;
        const { b1, b2 } = betas(ry1, ry2, r12);
        const R2 = b1 * ry1 + b2 * ry2;
        if (R2 <= 0 || R2 >= 0.95 || b1 < 0 || b2 < 0 || Math.abs(b1 - b2) < 0.05) continue;
        const sy = rint(30, 80) / 10;
        const sx1 = rint(20, 60) / 10;
        const B1 = (b1 * sy) / sx1;
        return {
          ch: 'multipel',
          title: 'Multiple Regression mit zwei Prädiktoren',
          prompt: `Prüfungsleistung (y) wird aus Motivation (x₁) und Vorwissen (x₂) vorhergesagt. r_{y1} = ${fr(ry1)}, r_{y2} = ${fr(ry2)}, r_{12} = ${fr(r12)}; s_{y} = ${f(sy)}, s_{x1} = ${f(sx1)}.`,
          parts: [
            num('β₁', b1, 0.01),
            num('β₂', b2, 0.01),
            num('Multiples R', Math.sqrt(R2), 0.01),
            num('b₁ (unstandardisiert)', B1, 0.02 + 0.01 * B1),
            choice('Welcher Prädiktor trägt mehr zur Vorhersage bei?', ['Motivation', 'Vorwissen'], b1 > b2 ? 0 : 1),
          ],
          steps: [
            `β₁ = (${f(ry1)} − ${f(ry2)} · ${f(r12)})/(1 − ${f(r12 ** 2, 4)}) = ${f(ry1 - ry2 * r12, 4)}/${f(1 - r12 ** 2, 4)} = **${f(b1, 3)}**`,
            `β₂ = (${f(ry2)} − ${f(ry1)} · ${f(r12)})/(1 − ${f(r12 ** 2, 4)}) = ${f(ry2 - ry1 * r12, 4)}/${f(1 - r12 ** 2, 4)} = **${f(b2, 3)}**`,
            `R = √(${f(b1, 3)} · ${f(ry1)} + ${f(b2, 3)} · ${f(ry2)}) = √${f(R2, 4)} = **${f(Math.sqrt(R2), 3)}** → R² = ${f(R2 * 100, 1)} %`,
            `b₁ = β₁ · s_{y}/s_{x1} = ${f(b1, 3)} · ${f(sy)}/${f(sx1)} = **${f(B1, 3)}**`,
            `Vergleich nur über β: ${b1 > b2 ? 'Motivation' : 'Vorwissen'} hat das grössere Gewicht.`,
          ],
        };
      }
    },
  },
];
