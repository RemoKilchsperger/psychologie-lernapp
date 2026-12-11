import { mean, pearson, phi, pick, rint, sd, sum } from '../stats';
import type { Aufgabe, Exhibit, Item, ProbeExam, Status } from './model';

/* ───────────── Hilfen ───────────── */

let seq = 0;
const nid = (p: string) => `${p}-${++seq}`;

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/** Zahl im SPSS-Stil: Dezimalkomma, ohne führende Null (,965  -,251  4,368) */
export function sp(v: number, d = 3) {
  let s = Math.abs(v).toFixed(d).replace('.', ',');
  if (s.startsWith('0,')) s = s.slice(1);
  return (v < 0 && Number(Math.abs(v).toFixed(d)) !== 0 ? '-' : '') + s;
}
/** Zahl im Text: Dezimalkomma mit führender Null */
const de = (v: number, d = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d).replace('.', ',');
const round = (v: number, d = 3) => Math.round(v * 10 ** d) / 10 ** d;

const pFromT = (t: number) => 2 * (1 - phi(Math.abs(t)));
const sig = (p: number) => (p < 0.001 ? '<,001' : sp(p, 3));
const pFromR = (r: number, n: number) => pFromT(r * Math.sqrt((n - 2) / Math.max(1e-9, 1 - r * r)));

/** MC mit gemischten Optionen */
function mc(options: string[], correct: number, why: string, points = 1): Item {
  const order = shuffle(options.map((o, i) => ({ o, i })));
  return { id: nid('mc'), kind: 'mc', options: order.map((x) => x.o), correct: order.findIndex((x) => x.i === correct), points, why };
}
function select(options: string[], accept: number[], points: number, why?: string): Item {
  return { id: nid('sel'), kind: 'select', options, accept, points, why };
}
function num(answer: number, tol: number, points: number, why?: string, alt?: number[]): Item {
  return { id: nid('num'), kind: 'num', answer, tol, points, why, alt, width: 'short' };
}
function open(criteria: [string, number][], model: string): Item {
  return { id: nid('open'), kind: 'open', criteria: criteria.map(([text, points]) => ({ text, points })), model, points: sum(criteria.map((c) => c[1])) };
}

/** Stärke nach Cohen (|r| .10 / .30 / .50) */
const STRENGTH = ['vernachlässigbaren', 'schwachen', 'mittleren', 'starken'];
const STRENGTH_NOM = ['vernachlässigbarer', 'schwacher', 'mittlerer', 'starker'];
const STRENGTH_ADV = ['kaum', 'schwach', 'mittelstark', 'stark'];
const strengthIdx = (r: number) => (Math.abs(r) >= 0.5 ? 3 : Math.abs(r) >= 0.3 ? 2 : Math.abs(r) >= 0.1 ? 1 : 0);
const RICHTUNG_OPTIONS = [...STRENGTH.map((s) => `${s} positiven`), ...STRENGTH.map((s) => `${s} negativen`)];
const richtungIdx = (r: number) => strengthIdx(r) + (r < 0 ? 4 : 0);
/** Werte, die nicht zu nahe an einer Grenze .10/.30/.50 liegen */
const clearR = (r: number) => [0.1, 0.3, 0.5].every((g) => Math.abs(Math.abs(r) - g) > 0.025);

/* ───────────── Aufgabe 1: MC zur Interpretation ───────────── */

const MC_POOL: (() => Item)[] = [
  () =>
    mc(
      [
        'Es gibt einen starken negativen Zusammenhang; über Kausalität sagt die Korrelation nichts aus.',
        'Hoher Stress verursacht schlechten Schlaf; das zeigt die stark negative Korrelation eindeutig.',
        'Es gibt einen mittleren negativen Zusammenhang; Stress erklärt 65 % der Varianz im Schlaf.',
        'Die Korrelation ist zu niedrig, um relevant zu sein; Stress und Schlaf sind praktisch unabhängig.',
      ],
      0,
      '|r| = .65 ist nach Cohen stark (≥ .50), das Vorzeichen zeigt die Richtung. Eine Korrelation erlaubt keine Kausalaussage (F. 106, 111).',
    ),
  () =>
    mc(
      [
        'Höhere Werte in X gehen tendenziell mit tieferen Werten in Y einher; der Zusammenhang ist mittel.',
        'Die Korrelation ist nicht interpretierbar, weil die Variablen auf unterschiedlichen Skalen gemessen wurden.',
        'Ein Punkt mehr in X entspricht im Mittel 0,40 Punkten weniger in Y; der Zusammenhang ist mittel.',
        'Die negative Korrelation zeigt, dass X die Ursache von Y ist und Y mit steigendem X sinkt.',
      ],
      0,
      'r ist einheitenfrei – verschiedene Skalen sind kein Problem (F. 105). r = −.40 ist ein mittlerer negativer Zusammenhang; eine Austauschrate wäre b (Regression), nicht r.',
    ),
  () =>
    mc(
      [
        'Die mittlere Korrelation liefert begrenzte Information für Prognosen; weitere Prädiktoren könnten helfen.',
        'Die Korrelation ist für Prognosen unbrauchbar, weil r² = .09 praktisch keine Varianz aufklärt.',
        'Die Korrelation zeigt, dass es keinen linearen, aber einen starken nicht-linearen Zusammenhang gibt.',
        'Die Korrelation ist mittel und erlaubt damit recht genaue Vorhersagen für einzelne Personen.',
      ],
      0,
      'r = .30 ist mittel, erklärt aber nur r² = 9 % der Varianz (F. 149) – nützlich, aber begrenzt. Genaue Einzelprognosen sind unmöglich.',
    ),
  () =>
    mc(
      [
        'Es handelt sich um einen kleinen positiven Zusammenhang.',
        'Der Zusammenhang ist so schwach, dass er als Messfehler zu verwerfen ist.',
        'Die positive Korrelation bedeutet, dass mehr Sport das Wohlbefinden verringert.',
        'Der Zusammenhang ist mittel und reicht als Grundlage für Interventionen.',
      ],
      0,
      'r = .18 liegt zwischen .10 und .30 → klein bzw. schwach (Cohen). Positiv heisst: mehr Sport geht mit mehr Wohlbefinden einher.',
    ),
  () =>
    mc(
      [
        'Es gibt keinen linearen Zusammenhang; ein nicht-linearer ist damit nicht ausgeschlossen.',
        'Die beiden Variablen hängen sicher nicht zusammen, weder linear noch kurvilinear.',
        'Es gibt keinen linearen Zusammenhang; die Variablen sind damit sicher unabhängig.',
        'r = 0 zeigt, dass die Messung einer der beiden Variablen unzuverlässig war.',
      ],
      0,
      'r erfasst nur lineare Zusammenhänge; darum immer das Streudiagramm prüfen (F. 97, 114).',
    ),
  () =>
    mc(
      [
        'Varianzeinschränkung: Tiefe Werte fehlen, darum fällt r kleiner aus.',
        'Der Test misst offensichtlich nichts, was mit dem Kriterium zu tun hat.',
        'Eine Drittvariable unterdrückt den Zusammenhang zwischen Test und Kriterium.',
        'Das Kriterium ist nominalskaliert, darum darf r nicht berechnet werden.',
      ],
      0,
      'Wird nur ein Ausschnitt des Wertebereichs untersucht (z. B. nur Aufgenommene), kann eine vorhandene Korrelation verschwinden (F. 109).',
    ),
  () =>
    mc(
      [
        'Das Streudiagramm prüfen: Ein Extremwert kann r stark erhöhen.',
        'Der Zusammenhang ist sicher kausal, weil r so hoch und deutlich ist.',
        'Den Extremwert immer löschen und nur r ohne ihn berichten.',
        'Auf r verzichten und nur Mittelwert und Standardabweichung berichten.',
      ],
      0,
      'Ausreisser können r massiv verändern (.03 vs. .87). Auf Messfehler prüfen, echte Werte nicht einfach löschen, r mit und ohne berichten (F. 107–109).',
    ),
  () =>
    mc(
      [
        'Der Zusammenhang sinkt; das Alter erklärt einen Teil davon.',
        'Das Alter hat keinen Einfluss, weil ein Zusammenhang bestehen bleibt.',
        'Die Partialkorrelation beweist, dass der Rest kausal ist.',
        'Der Zusammenhang wird durch das Alter verstärkt, nicht erklärt.',
      ],
      0,
      'Sinkt r_{xy} nach Herauspartialisieren von z deutlich (z. B. .42 → .17), ist z eine mögliche Erklärung des Zusammenhangs (F. 113).',
    ),
  () =>
    mc(
      [
        'Mehr Bildschirmzeit geht im Schnitt mit etwas weniger Schlaf einher; der Zusammenhang ist schwach.',
        'Bildschirmzeit verursacht Schlafmangel, allerdings nur in schwachem Ausmass.',
        'Mehr Bildschirmzeit geht im Schnitt mit deutlich weniger Schlaf einher; der Zusammenhang ist stark.',
        '22 % der Varianz der Schlafdauer werden durch die Bildschirmzeit erklärt.',
      ],
      0,
      'r = −.22: Vorzeichen negativ, Betrag zwischen .10 und .30 → schwach. R² = .22² ≈ 5 %, nicht 22 %.',
    ),
  () =>
    mc(
      [
        'r = −.58, weil der Betrag die Stärke angibt.',
        'r = .45, weil positive Korrelationen stärker sind.',
        'r = .12, weil er die kleinste Streuung hat.',
        'Alle drei, weil sie signifikant sind.',
      ],
      0,
      'Die Stärke ist der Betrag |r|; das Vorzeichen gibt nur die Richtung an (F. 106).',
    ),
  () =>
    mc(
      [
        'Versetzt liegende Untergruppen können einen Zusammenhang verdecken – getrennt auswerten.',
        'Ein r nahe 0 beweist, dass auch innerhalb der Gruppen kein Zusammenhang besteht.',
        'Gruppen dürfen nie getrennt ausgewertet werden, weil sonst n zu klein wird.',
        'Der Zusammenhang ist sicher kurvilinear, darum ist r so nahe bei 0.',
      ],
      0,
      'Heterogene Untergruppen können Zusammenhänge verdecken oder vortäuschen (F. 110).',
    ),
  () =>
    mc(
      [
        'R² = .25 bedeutet, dass 25 % der Varianz des Kriteriums aufgeklärt werden.',
        'R² = .25 bedeutet, dass 25 % der Personen richtig vorhergesagt werden.',
        'R² = .25 entspricht einer Korrelation von r = .0625.',
        'R² kann negativ werden, wenn der Zusammenhang negativ ist.',
      ],
      0,
      'R² = Anteil aufgeklärter Varianz, ohne Vorzeichen; r = √.25 = ±.50 (F. 148–149).',
    ),
];

function aufgabe1(): Aufgabe {
  const prompts = [
    'Eine Forscherin findet zwischen täglichem Stressniveau und Schlafqualität r = −.65. Welche Interpretation ist am angemessensten?',
    'Zwischen einer Leistungsskala (offen nach oben) und einer Angstskala (0–40) ergibt sich r = −.40. Welche Interpretation ist statistisch zulässig?',
    'In einer Studie zu Intelligenz und Studienleistung liegt r = .30 vor. Was beschreibt die praktische Bedeutung für Prognosen am besten?',
    'Bei 135 Studierenden ergibt sich zwischen sportlicher Aktivität und Wohlbefinden r = .18. Welche Aussage beschreibt die Effektstärke am besten?',
    'Zwei Variablen korrelieren zu r = .02. Welche Aussage ist zulässig?',
    'Eine Firma testet nur bereits eingestellte Personen und findet zwischen Eignungstest und Leistung r = .09. Was ist die wahrscheinlichste Erklärung?',
    'In einer kleinen Stichprobe ergibt sich r = .81. Im Streudiagramm liegt ein Punkt weit rechts oben, die übrigen bilden eine runde Wolke. Was ist zu tun?',
    'Kirchgang und Ausländerfeindlichkeit korrelieren zu r = .42; mit dem Alter herausgerechnet bleibt r_{xy.z} = .17. Was folgt daraus?',
    'Bildschirmzeit und Schlafdauer korrelieren zu r = −.22. Welche Aussage ist korrekt?',
    'Drei Studien finden r = .45, r = −.58 und r = .12. Welche beschreibt den stärksten linearen Zusammenhang?',
    'Für Frauen und Männer getrennt ergibt sich je r ≈ .60, gemeinsam aber r = .06. Was ist die beste Erklärung?',
    'Welche Aussage zum Determinationskoeffizienten ist korrekt?',
  ];
  // Prompts passend zum gezogenen Pool-Eintrag: Pool und Prompts haben dieselbe Reihenfolge
  const idx = shuffle(MC_POOL.map((_, i) => i)).slice(0, 4);
  const chosen = idx.map((i) => ({ prompt: prompts[i], item: MC_POOL[i]() }));
  return {
    nr: 1,
    title: 'Interpretation',
    points: 4,
    intro: 'Bitte markieren Sie jeweils die richtige Antwort.',
    parts: chosen.map((c, i) => ({ nr: `1.${i + 1}`, prompt: c.prompt, body: [c.item] })),
  };
}

/* ───────────── Aufgabe 2: Korrelation mit SPSS-Output ───────────── */

interface Theme2 {
  people: string;
  x: string;
  xs: string;
  y: string;
  ys: string;
  xr: [number, number];
  y0: number;
  b: number;
  noise: number;
  step: number;
  dritt: string;
  einheit: string;
}

const THEMES2: Theme2[] = [
  { people: 'Theo und Sabrina', x: 'Sonnenstunden (h)', xs: 'Sonnenstunden', y: 'Eiskonsum (Kugeln)', ys: 'Eiskonsum', xr: [1, 12], y0: 1.4, b: 0.45, noise: 0.4, step: 0.2, dritt: 'Temperatur, Ferienzeit, Aufenthaltsort (mehr Glacéstände)', einheit: 'Stunden bzw. Kugeln' },
  { people: 'Mia und Luca', x: 'Lernzeit (h/Woche)', xs: 'Lernzeit', y: 'Prüfungspunkte', ys: 'Punkte', xr: [0, 14], y0: 12, b: 1.6, noise: 3.5, step: 1, dritt: 'Vorwissen, Motivation, Intelligenz', einheit: 'Stunden bzw. Punkte' },
  { people: 'Nora und Elias', x: 'Bildschirmzeit (h/Tag)', xs: 'Bildschirmzeit', y: 'Schlafdauer (h)', ys: 'Schlafdauer', xr: [1, 9], y0: 9, b: -0.35, noise: 0.5, step: 0.1, dritt: 'Stress, Alter, Schichtarbeit, Freizeitverhalten', einheit: 'Stunden' },
  { people: 'Lea und Jan', x: 'Training (h/Woche)', xs: 'Training', y: 'Ruhepuls (Schläge/min)', ys: 'Ruhepuls', xr: [0, 10], y0: 78, b: -2, noise: 4, step: 1, dritt: 'Alter, Gewicht, Rauchen, genetische Faktoren', einheit: 'Stunden bzw. Schläge pro Minute' },
];

function aufgabe2(): Aufgabe {
  const t = pick(THEMES2);
  const n = rint(60, 90);
  // Stärke variieren: meistens deutlich linear, manchmal nur mittel
  const noiseFactor = pick([0.6, 1, 1, 1.8, 2.6]);
  let pts: [number, number][] = [];
  let r = 0;
  for (let tries = 0; tries < 50; tries++) {
    pts = Array.from({ length: n }, () => {
      const x = rint(t.xr[0], t.xr[1]);
      const e = (Math.random() + Math.random() + Math.random() - 1.5) * 2 * t.noise * noiseFactor;
      const y = Math.max(0, Math.round((t.y0 + t.b * x + e) / t.step) * t.step);
      return [x, round(y, 2)] as [number, number];
    });
    r = pearson(
      pts.map((p) => p[0]),
      pts.map((p) => p[1]),
    );
    if (clearR(r)) break;
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const rr = round(r, 3);
  const p = pFromR(r, n);
  const ri = richtungIdx(rr);

  const exhibits: Exhibit[] = [
    { kind: 'scatter', pts, xLabel: t.x, yLabel: t.y },
    {
      kind: 'spss',
      title: 'Deskriptive Statistiken',
      head: [['', 'Mittelwert', 'Std.-Abweichung', 'N']],
      rows: [
        { label: [t.x], cells: [sp(mean(xs), 2), sp(sd(xs), 3), String(n)] },
        { label: [t.y], cells: [sp(mean(ys), 3), sp(sd(ys), 4), String(n)] },
      ],
    },
    {
      kind: 'spss',
      title: 'Korrelationen',
      head: [['', '', t.xs, t.ys]],
      rows: [
        { label: [t.xs, 'Pearson-Korrelation'], cells: ['1', `${sp(rr)}${p < 0.01 ? '**' : p < 0.05 ? '*' : ''}`] },
        { label: ['', 'Sig. (2-seitig)'], cells: ['', sig(p)] },
        { label: ['', 'N'], cells: [String(n), String(n)] },
        { label: [t.ys, 'Pearson-Korrelation'], cells: [`${sp(rr)}${p < 0.01 ? '**' : p < 0.05 ? '*' : ''}`, '1'] },
        { label: ['', 'Sig. (2-seitig)'], cells: [sig(p), ''] },
        { label: ['', 'N'], cells: [String(n), String(n)] },
      ],
      foot: p < 0.05 ? [`${p < 0.01 ? '**' : '*'}. Die Korrelation ist auf dem Niveau von ${p < 0.01 ? '0,01' : '0,05'} (2-seitig) signifikant.`] : undefined,
    },
  ];

  const lin = Math.abs(rr) >= 0.3;
  return {
    nr: 2,
    title: 'Korrelation im SPSS-Output',
    points: 8,
    intro: `${t.people} möchten untersuchen, ob es einen Zusammenhang zwischen ${t.xs} und ${t.ys} gibt. Dazu erfassen sie bei ${n} Personen beide Variablen und erhalten in SPSS das folgende Streudiagramm und die folgenden Tabellen.`,
    exhibits,
    parts: [
      {
        nr: '2.1',
        prompt: 'Schauen Sie sich die Verteilung der Werte im Streudiagramm an. Lässt sich daraus eine (gedachte) Gerade interpretieren? Begründen Sie kurz.',
        body: [
          select(
            [
              'Ja – die Punkte folgen einem linearen Trend',
              'Nein – der Zusammenhang ist eindeutig kurvilinear',
              'Nein – Ausreisser bzw. Untergruppen verzerren das Bild',
            ],
            [0],
            1,
            lin ? 'Die Punktwolke steigt bzw. fällt gleichmässig, ohne Bogen, Ausreisser oder getrennte Gruppen.' : 'Die Wolke ist breit, aber ohne Bogen, Ausreisser oder Untergruppen – eine Gerade ist interpretierbar, der Zusammenhang aber eher schwach.',
          ),
          open(
            [
              [`Begründung mit dem Bild: Punkte ${rr > 0 ? 'steigen' : 'fallen'} von links nach rechts gleichmässig (linear, kein Bogen)`, 0.5],
              ['Keine Ausreisser und keine getrennten Untergruppen erkennbar (Checkliste F. 114)', 0.5],
            ],
            `Ja. Die Punktwolke verläuft von links ${rr > 0 ? 'unten nach rechts oben' : 'oben nach rechts unten'}, etwa entlang einer Geraden; es gibt keinen Bogen, keine Ausreisser und keine Untergruppen. Darum ist eine Gerade (und r) sinnvoll interpretierbar.`,
          ),
        ],
      },
      {
        nr: '2.2',
        prompt: 'Beschreiben Sie kurz, inwiefern es sich um einen korrelativen Zusammenhang handelt. Nennen Sie den Korrelationskoeffizienten sowie Richtung und Stärke.',
        body: ['Korrelationskoeffizient r = ', num(rr, 0.0015, 1, `Aus der Tabelle «Korrelationen»: Pearson-Korrelation ${sp(rr)}.`), ' → es handelt sich um einen ', select(RICHTUNG_OPTIONS, [ri], 1, `|r| = ${sp(Math.abs(rr))} → ${STRENGTH_ADV[strengthIdx(rr)]} (Cohen: .10 / .30 / .50), Vorzeichen ${rr > 0 ? 'positiv' : 'negativ'}.`), ' linearen Zusammenhang.'],
      },
      {
        nr: '2.3',
        prompt: `Begründen Sie, weshalb aus der Korrelation kein kausaler Zusammenhang zwischen ${t.xs} und ${t.ys} abgeleitet werden kann. Formulieren Sie kurz eine inhaltliche Schlussfolgerung für ${t.people}.`,
        body: [
          open(
            [
              ['Korrelation ist notwendig, aber nicht hinreichend für Kausalität; Kausalität erfordert ein entsprechendes Design (Experiment), hier nur Beobachtungsdaten', 1],
              [`Alternative Erklärung genannt: Drittvariable (z. B. ${t.dritt}) oder umgekehrte Richtung`, 0.5],
              [`Schlussfolgerung: ${t.xs} und ${t.ys} hängen ${STRENGTH_ADV[strengthIdx(rr)]} ${rr > 0 ? 'positiv' : 'negativ'} zusammen – über Ursache und Wirkung lässt sich nichts sagen`, 0.5],
            ],
            `Eine Korrelation ist eine notwendige, aber keine hinreichende Bedingung für Kausalität (F. 111). Es handelt sich um Beobachtungsdaten, nicht um ein Experiment. Möglich sind auch eine Drittvariable (z. B. ${t.dritt}) oder die umgekehrte Richtung. Schlussfolgerung: «Zwischen ${t.xs} und ${t.ys} besteht ein ${STRENGTH_NOM[strengthIdx(rr)]} ${rr > 0 ? 'positiver' : 'negativer'} Zusammenhang (r = ${sp(rr)}); ob das eine das andere verursacht, kann man daraus nicht ableiten.»`,
          ),
        ],
      },
      {
        nr: '2.4',
        prompt: `Für beide Variablen haben ${t.people} das Intervallskalenniveau gewählt und sich als «Streuungsmasse» den Mittelwert und die Standardabweichung ausgeben lassen. Der Dozent meint, eine Ordinalskala wäre angemessener. Begründen Sie, was für das Intervallskalenniveau bzw. gegen eine Ordinalskala spricht, und kommentieren Sie die Wahl der Kennwerte.`,
        body: [
          open(
            [
              [`Gleich grosse Abstände (gemessen in ${t.einheit}) → mind. Intervallskala, wegen echtem Nullpunkt sogar Verhältnisskala; eine Ordinalskala würde Information verschenken (maximal zulässiges Niveau wählen)`, 1],
              ['Der Mittelwert ist ein Lagemass, kein Streuungsmass; Streuungsmass ist die Standardabweichung', 0.5],
              ['Mittelwert und SD sind ab Intervallskala zulässig und hier passend (bei Ordinaldaten wären es Median und Quartilabstand)', 0.5],
            ],
            `Die Variablen haben gleich grosse Abstände (${t.einheit}) und sogar einen echten Nullpunkt – sie sind mindestens intervall-, eigentlich verhältnisskaliert. Eine Ordinalskala würde nur die Rangfolge nutzen und Information verschenken; man wählt das maximal zulässige Niveau (F. 45). Der Mittelwert ist allerdings ein Lagemass, kein Streuungsmass. Mittelwert und Standardabweichung sind ab Intervallskala zulässig und passen (F. 79); bei Ordinaldaten wären Median und Quartilabstand angebracht.`,
          ),
        ],
      },
    ],
  };
}

/* ───────────── Aufgabe 3: Lückentext zu einer Ergebnistabelle ───────────── */

interface Theme3 {
  main: string;
  mainLong: string;
  level: number; // 2 = Intervall, 3 = Verhältnis
  range: [number, number];
  m: number;
  s: number;
  construct: string;
  gesamt: string;
  subs: string[];
  pole: [string, string];
  sample: string;
}

const LEVELS = ['Nominalskala', 'Ordinalskala', 'Intervallskala', 'Verhältnisskala'];

const THEMES3: Theme3[] = [
  { main: 'IQ', mainLong: 'dem IQ', level: 2, range: [72, 132], m: 103.4, s: 14.2, construct: 'der Präferenz für verschiedene Musikstile', gesamt: 'Musikpräferenz gesamt', subs: ['Klassik', 'Pop', 'Rock', 'Hip-Hop'], pole: ['sehr ungern', 'sehr gern'], sample: 'Studierende' },
  { main: 'Alter (Jahre)', mainLong: 'dem Alter', level: 3, range: [18, 64], m: 34.8, s: 11.6, construct: 'der Zufriedenheit mit verschiedenen Lebensbereichen', gesamt: 'Lebenszufriedenheit gesamt', subs: ['Arbeit', 'Freizeit', 'Gesundheit', 'Wohnen'], pole: ['gar nicht zufrieden', 'sehr zufrieden'], sample: 'Erwachsene' },
  { main: 'Sport (h/Woche)', mainLong: 'der wöchentlichen Sportzeit', level: 3, range: [0, 14], m: 4.6, s: 3.1, construct: 'dem Wohlbefinden in verschiedenen Bereichen', gesamt: 'Wohlbefinden gesamt', subs: ['Stimmung', 'Energie', 'Schlaf', 'Gelassenheit'], pole: ['trifft gar nicht zu', 'trifft völlig zu'], sample: 'Studierende' },
];

function aufgabe3(): Aufgabe {
  const t = pick(THEMES3);
  const n = rint(8, 30) * 10;
  // vier verschiedene SD für die Unterskalen, eindeutiges Max/Min
  const sds = shuffle([1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9]).slice(0, 4);
  const gesamtSd = rint(9, 13) / 10;
  const ms = t.subs.map(() => rint(30, 60) / 10);
  const pickR = (lo: number, hi: number) => {
    for (;;) {
      const r = rint(lo, hi) / 100;
      if (clearR(r) && r !== 0) return r;
    }
  };
  const rGes = pickR(22, 58);
  const rs = [pickR(5, 45), pickR(5, 45), pickR(5, 45), pickR(-35, -4)];
  const shuffledIdx = shuffle([0, 1, 2, 3]);
  // Reihenfolge der Unterskalen mischen, die negative Korrelation landet zufällig
  const subs = shuffledIdx.map((i) => ({ name: t.subs[i], sd: sds[i], m: ms[i], r: rs[i] }));
  const maxI = subs.reduce((a, s, i) => (s.sd > subs[a].sd ? i : a), 0);
  const minI = subs.reduce((a, s, i) => (s.sd < subs[a].sd ? i : a), 0);
  const fmt1 = (v: number) => v.toFixed(1);

  const rows = [
    [t.main, String(t.range[0]), String(t.range[1]), fmt1(t.m), fmt1(t.s), (t.s * t.s).toFixed(1), '████', '1.00'],
    [t.gesamt, '1', '7', fmt1(mean(ms)), fmt1(gesamtSd), (gesamtSd * gesamtSd).toFixed(2), '████', `.${String(Math.round(rGes * 100)).padStart(2, '0')}`],
    ...subs.map((s) => [`${t.gesamt.split(' ')[0]} ${s.name}`, '1', '7', fmt1(s.m), fmt1(s.sd), (s.sd * s.sd).toFixed(2), '████', `${s.r < 0 ? '-' : ''}.${String(Math.round(Math.abs(s.r) * 100)).padStart(2, '0')}`]),
  ];
  const varNames = rows.map((r) => r[0]);
  const subNames = subs.map((s) => s.name);
  const LAGE = ['Modus', 'Median', 'arithmetisches Mittel', 'geometrisches Mittel'];
  const STREU = ['Range', 'Quartilabstand', 'Standardabweichung', 'Varianz'];

  // Die letzte Unterskala im Text ist die mit der negativen Korrelation
  const negI = subs.findIndex((s) => s.r < 0);
  const others = subs.map((s, i) => ({ s, i })).filter((x) => x.i !== negI);
  const cloze = [
    'In einer psychologischen Studie wurde unter anderem die Beziehung zwischen ',
    select(varNames, [0], 0.5, `Die Tabelle korreliert alle Variablen mit ${t.main} (Spalte «Korrelation mit ${t.main.split(' ')[0]}»).`),
    ` und ${t.construct} untersucht. Die Stichprobe umfasste `,
    num(n, 0, 0.5, `Steht im Aufgabentext (${n} Versuchspersonen).`),
    ` ${t.sample}. ${t.main.split(' ')[0]} wurde auf der `,
    select(LEVELS, [t.level], 0.5, t.level === 2 ? 'IQ: gleiche Abstände, aber kein echter Nullpunkt → Intervallskala (F. 33).' : 'Gleiche Abstände und echter Nullpunkt → Verhältnisskala (F. 38).'),
    ` gemessen, während ${t.construct.replace(/^de[mnr] /, 'die ')} auf einer Skala von 1 = «${t.pole[0]}» bis 7 = «${t.pole[1]}» erfasst und in der Tabelle als `,
    select(LEVELS, [1, 2], 0.5, 'Streng genommen ordinal (Ratingskala). Weil aber M, SD und Pearson-r berechnet werden, wird sie wie eine (quasi-)intervallskalierte Variable behandelt – so auch in der Probeprüfung, Aufgabe 4. Beides wird akzeptiert, wenn begründet.'),
    ' behandelt wird. Als Lagemass wurde für die Variablen das ',
    select(LAGE, [2], 0.5, 'Spalte M = arithmetisches Mittel.'),
    ' und als Streuungsmass die ',
    select(STREU, [2, 3], 0.5, 'Die Tabelle enthält SD und Varianz (Varianz = SD²).'),
    ' berechnet. Die höchste Standardabweichung bei den Unterskalen zeigte sich bei ',
    select(subNames, [maxI], 0.5),
    ' mit einem Wert von ',
    num(subs[maxI].sd, 0.001, 0.5),
    '. Der niedrigste Wert der Standardabweichung wurde bei ',
    select(subNames, [minI], 0.5),
    ' mit ',
    num(subs[minI].sd, 0.001, 0.5),
    ` festgestellt. Der Korrelationskoeffizient zwischen ${t.main.split(' ')[0]} und ${t.gesamt} beträgt `,
    num(rGes, 0.001, 0.5),
    ' und deutet auf einen ',
    select(RICHTUNG_OPTIONS, [richtungIdx(rGes)], 0.5, `|r| = ${sp(rGes, 2)} → ${STRENGTH_ADV[strengthIdx(rGes)]} (Cohen .10 / .30 / .50).`),
    ` Zusammenhang hin. Zwischen ${t.main.split(' ')[0]} und ${others[0].s.name} liegt eine Korrelation von `,
    num(others[0].s.r, 0.001, 0.5),
    ` vor, zwischen ${t.main.split(' ')[0]} und ${others[1].s.name} eine von `,
    num(others[1].s.r, 0.001, 0.5),
    ` und zwischen ${t.main.split(' ')[0]} und ${others[2].s.name} eine von ${sp(others[2].s.r, 2)}. Die Korrelation zwischen ${t.main.split(' ')[0]} und ${subs[negI].name} beträgt `,
    num(subs[negI].r, 0.001, 0.5, 'Negatives Vorzeichen nicht vergessen.'),
    ' und zeigt somit einen ',
    select(RICHTUNG_OPTIONS, [richtungIdx(subs[negI].r)], 0.5, `|r| = ${sp(Math.abs(subs[negI].r), 2)} → ${STRENGTH_ADV[strengthIdx(subs[negI].r)]}, negativ.`),
    ' Zusammenhang.',
  ];

  return {
    nr: 3,
    title: 'Ergebnistabelle lesen',
    points: 8,
    intro: `Eine Gruppe Studierender schaut sich die Ergebnisse einer Studie mit ${n} Versuchspersonen an. Die Tabelle fasst die Ergebnisse zusammen, wobei der Drucker versehentlich die Skalenniveaus geschwärzt hat.`,
    exhibits: [{ kind: 'table', head: ['Variable', 'Minimum', 'Maximum', 'M', 'SD', 'Varianz', 'Skalenniveau', `Korrelation mit ${t.main.split(' ')[0]}`], rows }],
    parts: [{ nr: '3', prompt: 'Bitte ergänzen Sie die fehlenden Angaben im folgenden Text.', cloze: true, body: cloze }],
  };
}

/* ───────────── Aufgabe 4: Multiple Regression mit SPSS-Output ───────────── */

interface Theme4 {
  inst: string;
  crit: string;
  critShort: string;
  unit: string;
  person: string;
  preds: { name: string; spss: string; sign: 1 | -1 }[];
}

const THEMES4: Theme4[] = [
  {
    inst: 'Das Institut für Hochschuldidaktik möchte herausfinden, welche Faktoren die Nutzung von KI-Tools im Studium beeinflussen.',
    crit: 'Intensität der KI-Nutzung im Studium (Stunden pro Woche)',
    critShort: 'KI-Nutzung',
    unit: 'h pro Woche',
    person: 'Lena',
    preds: [
      { name: 'Selbstwirksamkeit im Umgang mit digitalen Tools', spss: 'Selbstwirksamkeit', sign: 1 },
      { name: 'wahrgenommener Nutzen von KI', spss: 'Wahrgenommener_Nutzen', sign: 1 },
      { name: 'Bedenken bezüglich Datenschutz', spss: 'Datenschutz_Bedenken', sign: -1 },
    ],
  },
  {
    inst: 'Die Studienberatung möchte herausfinden, welche Faktoren die wöchentliche Lernzeit von Studierenden vorhersagen.',
    crit: 'Lernzeit (Stunden pro Woche)',
    critShort: 'Lernzeit',
    unit: 'h pro Woche',
    person: 'Amir',
    preds: [
      { name: 'Lernmotivation', spss: 'Motivation', sign: 1 },
      { name: 'Interesse am Studienfach', spss: 'Interesse', sign: 1 },
      { name: 'Belastung durch Nebenjob', spss: 'Belastung_Nebenjob', sign: -1 },
    ],
  },
  {
    inst: 'Ein Gesundheitsprojekt möchte herausfinden, welche Faktoren die sportliche Aktivität junger Erwachsener vorhersagen.',
    crit: 'sportliche Aktivität (Stunden pro Woche)',
    critShort: 'Sportzeit',
    unit: 'h pro Woche',
    person: 'Sara',
    preds: [
      { name: 'Selbstdisziplin', spss: 'Selbstdisziplin', sign: 1 },
      { name: 'Freude an Bewegung', spss: 'Freude_Bewegung', sign: 1 },
      { name: 'wahrgenommene Barrieren (Zeit, Kosten)', spss: 'Barrieren', sign: -1 },
    ],
  },
  {
    inst: 'Eine Forschungsgruppe möchte herausfinden, welche Faktoren die Social-Media-Nutzung vorhersagen.',
    crit: 'Social-Media-Nutzung (Stunden pro Woche)',
    critShort: 'Social-Media-Nutzung',
    unit: 'h pro Woche',
    person: 'David',
    preds: [
      { name: 'Langeweile im Alltag', spss: 'Langeweile', sign: 1 },
      { name: 'Angst, etwas zu verpassen (FOMO)', spss: 'FOMO', sign: 1 },
      { name: 'Selbstkontrolle', spss: 'Selbstkontrolle', sign: -1 },
    ],
  },
];

/** Inverse einer 3×3-Matrix (für VIF) */
function inv3(m: number[][]) {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  const A = e * i - f * h;
  const B = -(d * i - f * g);
  const C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [
    [A / det, -(b * i - c * h) / det, (b * f - c * e) / det],
    [B / det, (a * i - c * g) / det, -(a * f - c * d) / det],
    [C / det, -(a * h - b * g) / det, (a * e - b * d) / det],
  ];
}

const R2_SIZE = ['kleine', 'mittlere', 'grosse'];
const r2Size = (r2: number) => (r2 >= 0.26 ? 2 : r2 >= 0.13 ? 1 : 0);

function aufgabe4(): Aufgabe {
  const t = pick(THEMES4);
  const q = 3;
  const smallN = Math.random() < 0.3;
  const n = smallN ? rint(40, 70) : rint(15, 80) * 10;
  const kollinear = Math.random() < 0.3;

  // Prädiktorkorrelationen und β-Gewichte so ziehen, dass R² plausibel ist
  let Rxx: number[][] = [];
  let beta: number[] = [];
  let R2 = 0;
  let pair: [number, number] = [0, 1];
  for (;;) {
    const r = [rint(-15, 25) / 100, rint(-15, 25) / 100, rint(-15, 25) / 100];
    if (kollinear) {
      const k = rint(0, 2);
      r[k] = rint(74, 88) / 100;
      pair = k === 0 ? [0, 1] : k === 1 ? [0, 2] : [1, 2];
    }
    Rxx = [
      [1, r[0], r[1]],
      [r[0], 1, r[2]],
      [r[1], r[2], 1],
    ];
    beta = t.preds.map((p) => p.sign * (rint(8, 50) / 100));
    const ry = Rxx.map((row) => sum(row.map((v, j) => v * beta[j])));
    R2 = sum(ry.map((v, j) => v * beta[j]));
    const det = inv3(Rxx)[0][0];
    if (!Number.isFinite(det) || R2 < 0.06 || R2 > 0.72 || Math.abs(R2 - 0.13) < 0.02 || Math.abs(R2 - 0.26) < 0.02) continue;
    if (Math.abs(Math.abs(beta[0]) - Math.abs(beta[1])) < 0.05 || Math.abs(Math.abs(beta[1]) - Math.abs(beta[2])) < 0.05 || Math.abs(Math.abs(beta[0]) - Math.abs(beta[2])) < 0.05) continue;
    break;
  }
  const vif = inv3(Rxx).map((row, j) => row[j]);
  const sy = rint(20, 60) / 10;
  const my = rint(40, 120) / 10;
  const sx = t.preds.map(() => rint(10, 18) / 10);
  const mx = t.preds.map(() => rint(30, 50) / 10);
  const b = beta.map((bt, j) => round((bt * sy) / sx[j], 3));
  const a = round(my - sum(b.map((bj, j) => bj * mx[j])), 3);
  const R2r = round(R2, 3);
  const adj = 1 - ((1 - R2) * (n - 1)) / (n - q - 1);
  const see = sy * Math.sqrt(((1 - R2) * (n - 1)) / (n - q - 1));
  const ssT = sy * sy * (n - 1);
  const ssR = R2 * ssT;
  const ssE = ssT - ssR;
  const F = ssR / q / (ssE / (n - q - 1));
  const seB = b.map((bj, j) => see / (sx[j] * Math.sqrt(n - 1)) * Math.sqrt(vif[j]));
  const tB = b.map((bj, j) => bj / seB[j]);
  const seA = see * Math.sqrt(1 / n + 0.6);
  const betaR = beta.map((v) => round(v, 3));

  const names = t.preds.map((p) => p.spss);
  const corrRows = names.flatMap((nm, i) => [
    { label: [nm, 'Pearson-Korrelation'], cells: names.map((_, j) => (i === j ? '1' : sp(Rxx[i][j]))) },
    { label: ['', 'Sig. (2-seitig)'], cells: names.map((_, j) => (i === j ? '' : sig(pFromR(Rxx[i][j], n)))) },
    { label: ['', 'N'], cells: names.map(() => String(n)) },
  ]);

  const best = beta.reduce((m, v, i) => (Math.abs(v) > Math.abs(beta[m]) ? i : m), 0);
  const posI = t.preds.findIndex((p, i) => p.sign > 0 && i !== best) >= 0 ? t.preds.findIndex((p, i) => p.sign > 0 && i !== best) : 0;
  const negI = t.preds.findIndex((p) => p.sign < 0);

  const statusN: Status = n >= 50 + 8 * q ? 'erfuellt' : 'nicht';
  const statusK: Status = kollinear ? 'nicht' : 'erfuellt';
  const assumeOptions: { text: string; status: Status | null; why: string }[] = [
    { text: 'Ausreichende Stichprobengrösse (n ≥ 50 + 8 · Anzahl Prädiktoren)', status: statusN, why: `n = ${n}; nötig sind 50 + 8 · 3 = 74 (F. 176).` },
    { text: 'Keine Multikollinearität (Prädiktoren korrelieren nicht zu hoch, z. B. r < .70)', status: statusK, why: kollinear ? `${names[pair[0]]} und ${names[pair[1]]} korrelieren zu ${sp(Rxx[pair[0]][pair[1]])} > .70 (F. 176).` : 'Alle Prädiktorkorrelationen sind klein (< .70) (F. 176).' },
    { text: 'Mindestens intervallskalierte (metrische) Variablen', status: 'erfuellt', why: 'Kriterium in Stunden (metrisch); Ratingskalen 1–7 werden hier als intervallskaliert behandelt (Aufgabentext).' },
    { text: 'Lineare Zusammenhänge zwischen Prädiktoren und Kriterium', status: 'unklar', why: 'Dafür bräuchte es Streudiagramme bzw. Residuenplots, die hier fehlen (F. 137, 153).' },
    { text: 'Keine extremen Ausreisser', status: 'unklar', why: 'Ohne Streudiagramme bzw. Residuen nicht beurteilbar (F. 107–109, 153).' },
    { text: 'Alle Prädiktoren müssen signifikant mit dem Kriterium korrelieren', status: null, why: 'Keine Voraussetzung – das ist ein mögliches Ergebnis der Analyse.' },
    { text: 'Die Prädiktoren müssen möglichst hoch miteinander korrelieren', status: null, why: 'Im Gegenteil: hohe Prädiktorkorrelationen sind problematisch (Multikollinearität).' },
    { text: 'Das Kriterium muss nominalskaliert sein', status: null, why: 'Falsch – das Kriterium muss metrisch sein.' },
  ];

  const pers = { nr: rint(10, 99), x: t.preds.map(() => rint(1, 7)) };
  const yhat = round(sum(b.map((bj, j) => bj * pers.x[j])) + a, 3);
  const noConst = round(sum(b.map((bj, j) => bj * pers.x[j])), 3);
  const minusConst = round(noConst - a, 3);
  const naive = round(a + pers.x[0] + pers.x[1] - pers.x[2], 3);
  const term = (j: number) => `${b[j] < 0 ? '− ' : j ? '+ ' : ''}${de(Math.abs(b[j]), 3)} · ${pers.x[j]}`;
  const eq = `${term(0)} ${term(1)} ${term(2)}`;

  const COLS = ['Nicht standardisierte Koeffizienten (B)', 'Standardfehler', 'Standardisierte Koeffizienten (Beta)', 'T', 'Sig.', 'Kollinearitätsstatistik (VIF)'];

  const SEE_POOL: { q: string; options: string[]; why: string }[] = [
    {
      q: `${t.person} ist unsicher, was der Standardschätzfehler bedeutet. Welche Aussage trifft NICHT zu?`,
      options: [
        'Der Standardschätzfehler kann nur Werte zwischen 0 und 1 annehmen.',
        'Er gibt an, wie stark die beobachteten Werte im Mittel von den vorhergesagten abweichen.',
        'Ein kleiner Standardschätzfehler deutet auf eine genauere Vorhersage des Kriteriums hin.',
        'Er wird in der Einheit des Kriteriums angegeben.',
      ],
      why: 'Der Standardschätzfehler ist in Rohwerteinheiten des Kriteriums angegeben (hier Stunden) und nicht auf 0–1 beschränkt (F. 150–151).',
    },
    {
      q: `${t.person} fragt sich, was die β-Gewichte bedeuten. Welche Aussage trifft NICHT zu?`,
      options: [
        'β-Gewichte hängen von der Masseinheit der Prädiktoren ab und sind darum nicht vergleichbar.',
        'β-Gewichte sind standardisiert und zwischen Prädiktoren vergleichbar.',
        'β = .40: Steigt der Prädiktor um 1 SD, steigt die Vorhersage um .40 SD (andere konstant).',
        'In der standardisierten Gleichung gibt es keinen Achsenabschnitt, da alle Mittel 0 sind.',
      ],
      why: 'Von der Masseinheit hängen die unstandardisierten b ab, nicht die β (F. 162, 171).',
    },
    {
      q: `${t.person} schaut sich R-Quadrat und korrigiertes R-Quadrat an. Welche Aussage trifft NICHT zu?`,
      options: [
        'Das korrigierte R-Quadrat ist immer grösser als R-Quadrat.',
        'Das korrigierte R-Quadrat bestraft viele Prädiktoren bei kleinem n.',
        'R-Quadrat gibt den Anteil aufgeklärter Varianz des Kriteriums an.',
        'Bei grossen Stichproben liegen R-Quadrat und korrigiertes R-Quadrat nahe beieinander.',
      ],
      why: 'Das korrigierte R² ist kleiner oder gleich R² – es ist die realistischere Schätzung für die Population (F. 175).',
    },
    {
      q: `${t.person} überlegt, was ein Residuum ist. Welche Aussage trifft NICHT zu?`,
      options: [
        'Ein positives Residuum bedeutet, dass die Person schlechter abschneidet als vorhergesagt.',
        'Das Residuum ist die Differenz zwischen tatsächlichem und vorhergesagtem Wert.',
        'Die Summe aller Residuen einer Regression ist immer 0.',
        'Ein Muster im Residuenplot spricht gegen einen linearen Zusammenhang.',
      ],
      why: 'Residuum = y − ŷ; positiv heisst: besser (höher) als vorhergesagt (F. 137).',
    },
  ];
  const s44 = pick(SEE_POOL);

  return {
    nr: 4,
    title: 'Multiple Regression',
    points: 13,
    intro: `${t.inst} In einer Befragung von ${n} Studierenden wurde die ${t.crit} erhoben. Geprüft wird, wie gut ${t.preds.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' und $1')} die ${t.critShort} vorhersagen – alle Prädiktoren erhoben mit einer Ratingskala von 1 «sehr gering» bis 7 «sehr hoch».`,
    parts: [
      {
        nr: '4.1',
        prompt: `${t.person} prüft zuerst, ob die Voraussetzungen für eine multiple Regression erfüllt sind. Nennen Sie vier relevante Voraussetzungen und beurteilen Sie jeweils, ob sie erfüllt sind.`,
        exhibits: [{ kind: 'spss', title: 'Korrelationen', head: [['', '', ...names]], rows: corrRows }],
        body: [{ id: nid('assume'), kind: 'assume', options: shuffle(assumeOptions), slots: 4, points: 4 }],
      },
      {
        nr: '4.2',
        prompt: `${t.person} lässt die multiple Regression rechnen. Ergänzen Sie die Lücken in den Notizen.`,
        exhibits: [
          {
            kind: 'spss',
            title: 'Modellzusammenfassung',
            head: [['Modell', 'R', 'R-Quadrat', 'Korrigiertes R-Quadrat', 'Standardfehler des Schätzers']],
            rows: [{ label: ['1'], cells: [sp(Math.sqrt(R2)), sp(R2r), sp(adj), sp(see, 5)] }],
            foot: [`a. Einflussvariablen: (Konstante), ${names.join(', ')}`, `b. Abhängige Variable: ${t.critShort}`],
          },
          {
            kind: 'spss',
            title: 'ANOVA',
            head: [['Modell', '', 'Quadratsumme', 'df', 'Mittel der Quadrate', 'F', 'Sig.']],
            rows: [
              { label: ['1', 'Regression'], cells: [sp(ssR), String(q), sp(ssR / q), sp(F), '<,001'] },
              { label: ['', 'Nicht standardisierte Residuen'], cells: [sp(ssE), String(n - q - 1), sp(ssE / (n - q - 1)), '', ''] },
              { label: ['', 'Gesamt'], cells: [sp(ssT), String(n - 1), '', '', ''] },
            ],
          },
          {
            kind: 'spss',
            title: 'Koeffizienten',
            head: [
              ['Modell', '', 'Nicht standardisierte Koeffizienten', '', 'Standardisierte Koeffizienten', 'T', 'Sig.', 'Kollinearitätsstatistik', ''],
              ['', '', 'Regressionskoeffizient B', 'Std.-Fehler', 'Beta', '', '', 'Toleranz', 'VIF'],
            ],
            rows: [
              { label: ['1', '(Konstante)'], cells: [sp(a), sp(seA), '', sp(a / seA), sig(pFromT(a / seA)), '', ''] },
              ...names.map((nm, j) => ({
                label: ['', nm],
                cells: [sp(b[j]), sp(seB[j]), sp(betaR[j]), sp(tB[j]), sig(pFromT(tB[j])), sp(1 / vif[j]), sp(vif[j])],
              })),
            ],
            foot: [`a. Abhängige Variable: ${t.critShort}`],
          },
        ],
        body: [
          'Der Determinationskoeffizient beträgt ',
          num(R2r, 0.0015, 1, `Spalte «R-Quadrat» = ${sp(R2r)} (das korrigierte R-Quadrat ${sp(adj)} wird auch akzeptiert).`, [round(adj, 3)]),
          '. Somit handelt es sich um eine ',
          select(R2_SIZE, [r2Size(R2)], 0.5, 'Konvention nach Cohen für R²: ≈ .02 klein, ≈ .13 mittel, ≈ .26 gross (Ergänzung; über r = √R²: .10 / .30 / .50 ergibt dasselbe).'),
          ' Varianzaufklärung. Inhaltlich bedeutet das in einem Satz: ',
          open(
            [
              [`Prozentangabe: rund ${Math.round(R2r * 100)} % der Varianz (Unterschiede)`, 0.5],
              [`… der ${t.critShort} werden durch die drei Prädiktoren gemeinsam erklärt`, 0.5],
            ],
            `Die drei Prädiktoren erklären zusammen rund ${Math.round(R2r * 100)} % der Unterschiede (Varianz) in der ${t.critShort} der Befragten.`,
          ),
          ' Möchte man die drei Prädiktoren miteinander vergleichen, muss man in der Spalte ',
          select(COLS, [2], 0.5, 'Nur die standardisierten Beta-Gewichte sind zwischen Prädiktoren vergleichbar (F. 162, 171).'),
          ' schauen. Den besten Beitrag zur Vorhersage leistet ',
          select(names, [best], 0.5, `Grösster Betrag |β| = ${sp(Math.abs(betaR[best]))}.`),
          ' mit dem Wert ',
          num(betaR[best], 0.0015, 0.5, undefined, [Math.abs(betaR[best])]),
          `. Steigt ${t.preds[posI].name} um einen Skalenpunkt an, dann `,
          select(['steigt', 'sinkt'], [b[posI] > 0 ? 0 : 1], 0.5, 'Vorzeichen von B.'),
          ` die ${t.critShort} um `,
          num(Math.abs(b[posI]), 0.0015, 0.5, `Spalte B: ${sp(b[posI])} ${t.unit} – bei Konstanthaltung der anderen Prädiktoren (F. 171).`, [b[posI]]),
          ` ${t.unit}. Steigen die ${t.preds[negI].name} um einen Skalenpunkt an, dann `,
          select(['steigt', 'sinkt'], [b[negI] > 0 ? 0 : 1], 0.5, 'Negatives Vorzeichen von B → sinkt.'),
          ` die ${t.critShort} um `,
          num(Math.abs(b[negI]), 0.0015, 0.5, `Spalte B: ${sp(b[negI])} ${t.unit} (andere Prädiktoren konstant).`, [b[negI]]),
          ` ${t.unit}.`,
        ],
        cloze: true,
      },
      {
        nr: '4.3',
        prompt: `${t.person} notiert die vollständige Regressionsgleichung (Rohwerte, Spalte B). Ergänzen Sie die Koeffizienten.`,
        cloze: true,
        body: [
          `${t.critShort} = `,
          num(b[0], 0.0015, 0.25),
          ` · ${names[0]} + `,
          num(b[1], 0.0015, 0.25),
          ` · ${names[1]} + `,
          num(b[2], 0.0015, 0.25, 'Negatives Gewicht mit Minus eintragen.'),
          ` · ${names[2]} + `,
          num(a, 0.0015, 0.25, 'Konstante a aus der Zeile «(Konstante)».'),
        ],
      },
      {
        nr: '4.3b',
        prompt: `Versuchsperson Nr. ${pers.nr} hat die Werte ${names.map((nm, j) => `${nm} = ${pers.x[j]}`).join(', ')}. Welche ${t.critShort} sagt das Modell voraus?`,
        body: [
          mc(
            [
              `${eq} ${a < 0 ? '−' : '+'} ${de(Math.abs(a), 3)} = ${de(yhat, 3)} ${t.unit}`,
              `${eq} = ${de(noConst, 3)} ${t.unit}`,
              `${eq} ${a < 0 ? '+' : '−'} ${de(Math.abs(a), 3)} = ${de(minusConst, 3)} ${t.unit}`,
              `${de(a, 3)} + ${pers.x[0]} + ${pers.x[1]} − ${pers.x[2]} = ${de(naive, 3)} ${t.unit}`,
            ],
            0,
            'ŷ = b₁x₁ + b₂x₂ + b₃x₃ + a: alle Rohwerte mit ihren B-Gewichten (Vorzeichen beachten) und die Konstante addieren.',
          ),
        ],
      },
      { nr: '4.4', prompt: s44.q, body: [mc(s44.options, 0, s44.why)] },
    ],
  };
}

/** Neue Probeprüfung mit zufälligen Fällen und Zahlen */
export function makeProbeExam(): ProbeExam {
  seq = 0;
  const aufgaben = [aufgabe1(), aufgabe2(), aufgabe3(), aufgabe4()];
  return { aufgaben, total: sum(aufgaben.map((a) => a.points)) };
}

/** Alle Eingabefelder einer Prüfung */
export function allItems(exam: ProbeExam): Item[] {
  return exam.aufgaben.flatMap((a) => a.parts.flatMap((p) => p.body.filter((s): s is Item => typeof s !== 'string')));
}
