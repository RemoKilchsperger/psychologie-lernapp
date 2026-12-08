/** Kleine Statistik-Bibliothek für Rechner und Übungsgenerator (Formeln wie in QM I). */

export const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
export const mean = (a: number[]) => sum(a) / a.length;
export const sorted = (a: number[]) => [...a].sort((x, y) => x - y);

/** Median: Position (n+1)/2 der sortierten Reihe, bei geradem n Mittel der beiden mittleren Werte */
export function median(a: number[]) {
  const s = sorted(a);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

/** Alle Modi (bei mehrgipfligen Verteilungen mehrere) */
export function modes(a: number[]) {
  const c = new Map<number, number>();
  a.forEach((v) => c.set(v, (c.get(v) ?? 0) + 1));
  const max = Math.max(...c.values());
  return { values: [...c.entries()].filter(([, k]) => k === max).map(([v]) => v).sort((x, y) => x - y), count: max };
}

export const geoMean = (a: number[]) => Math.exp(mean(a.map(Math.log)));

/** Summe der Abweichungsquadrate */
export const saq = (a: number[]) => {
  const m = mean(a);
  return sum(a.map((v) => (v - m) ** 2));
};
/** Varianz mit n − 1 (Standard) bzw. mit n */
export const variance = (a: number[], byN = false) => saq(a) / (byN ? a.length : a.length - 1);
export const sd = (a: number[], byN = false) => Math.sqrt(variance(a, byN));
/** durchschnittliche Abweichung e */
export const meanAbsDev = (a: number[]) => {
  const m = mean(a);
  return sum(a.map((v) => Math.abs(v - m))) / a.length;
};

/** Quartile nach Folie: Positionen (n+1)/4, (n+1)/2, 3(n+1)/4; nicht ganzzahlige Positionen linear interpoliert */
export function quartiles(a: number[]) {
  const s = sorted(a);
  const n = s.length;
  const at = (pos: number) => {
    const lo = Math.max(1, Math.min(n, Math.floor(pos)));
    const hi = Math.max(1, Math.min(n, Math.ceil(pos)));
    return s[lo - 1] + (pos - Math.floor(pos)) * (s[hi - 1] - s[lo - 1]);
  };
  const p1 = (n + 1) / 4;
  const p3 = (3 * (n + 1)) / 4;
  return { q1: at(p1), q2: median(a), q3: at(p3), p1, p3 };
}

export function cov(x: number[], y: number[]) {
  const mx = mean(x);
  const my = mean(y);
  return sum(x.map((v, i) => (v - mx) * (y[i] - my))) / (x.length - 1);
}

export function pearson(x: number[], y: number[]) {
  const mx = mean(x);
  const my = mean(y);
  const sxy = sum(x.map((v, i) => (v - mx) * (y[i] - my)));
  const sxx = sum(x.map((v) => (v - mx) ** 2));
  const syy = sum(y.map((v) => (v - my) ** 2));
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
}

/** Einfache lineare Regression ŷ = bx + a (kleinste Quadrate) */
export function regression(x: number[], y: number[]) {
  const b = cov(x, y) / variance(x);
  const a = mean(y) - b * mean(x);
  return { b, a };
}

/** Partialkorrelation r_xy.z */
export const partial = (rxy: number, rxz: number, ryz: number) => (rxy - rxz * ryz) / (Math.sqrt(1 - rxz ** 2) * Math.sqrt(1 - ryz ** 2));

/** β-Gewichte bei zwei Prädiktoren */
export function betas(ry1: number, ry2: number, r12: number) {
  const d = 1 - r12 ** 2;
  return { b1: (ry1 - ry2 * r12) / d, b2: (ry2 - ry1 * r12) / d };
}

/** Standardnormalverteilung: Fläche links von z (Abramowitz & Stegun 26.2.17, Fehler < 1e-7) */
export function phi(z: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}

/** Zahl im Schweizer Format: Dezimalkomma, echtes Minus, d Nachkommastellen (ohne überflüssige Nullen, wenn trim) */
export function f(v: number, d = 2, trim = true) {
  if (!Number.isFinite(v)) return '–';
  let s = Math.abs(v).toFixed(d);
  if (trim && s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  s = s.replace('.', ',');
  const neg = v < 0 && Number(s.replace(',', '.')) !== 0;
  return (neg ? '−' : '') + s;
}

/** Korrelation im Statistikstil ohne führende Null: .52 bzw. −.30 */
export const fr = (v: number, d = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d).replace(/^0/, '').replace('.', ',');

/** Zahl aus einer Eingabe lesen (Komma oder Punkt) */
export function num(input: string): number | null {
  const s = input.trim().replace(/[\s'’]/g, '').replace(/[−–]/g, '-').replace(',', '.');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  return Number(s);
}

/** Zahlenliste aus Freitext lesen: «3; 5 7,5 8» → [3, 5, 7.5, 8]. Komma als Dezimalzeichen, wenn ohne Leerzeichen zwischen Ziffern */
export function parseList(text: string): number[] {
  return text
    .replace(/[−–]/g, '-')
    .split(/[\s;|/]+|,(?=\s)|,(?=-)/)
    .map((t) => t.replace(/,$/, '').replace(',', '.'))
    .filter((t) => t !== '')
    .map(Number)
    .filter((v) => Number.isFinite(v));
}

/* Zufall für den Übungsgenerator */
export const rint = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));
export const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
