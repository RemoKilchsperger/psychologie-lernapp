import type { Chapter } from '../model';

export const kapHumor: Chapter = {
  id: 'humor',
  nr: 12,
  short: 'Humor',
  title: 'Humor und Heiterkeit',
  pages: 'Foliensatz 09 · 23 Folien',
  color: '#ea580c',
  kern: [
    '**Humor** ist ein Schirmbegriff; Humor, Lachen, Sinn für Humor, Erheiterung und Heiterkeit sind **eigenständige Konzepte**. (F. 4–5)',
    '**Sinn für Humor** ist ein enges Persönlichkeitsmerkmal mit vielen Ebenen: Stil, Fähigkeit, Einstellung, Temperament, Tugend, Coping. (F. 5)',
    'Humor kann **Tugend** (Ressource) und **Laster** (Waffe, Spott) sein; **Gelotophobie** = Angst, ausgelacht zu werden. (F. 9–10)',
    'Zwei Wege zum Wohlbefinden: über **Erheiterung** und über das **Ausbleiben negativer Emotionen** (Humor als Puffer). (F. 13–14)',
    '**State-Trait-Modell der Erheiterbarkeit** (Ruch): **Heiterkeit** (+), **Ernst** (−), **schlechte Laune** (−). (F. 16)',
    'Trait-Heiterkeit **moderiert** Reaktionen: Lachgas-Experiment, Puffer gegen Belastungen. (F. 17–19)',
    '**Wohlwollender Humor** hängt positiv mit Lebenszufriedenheit zusammen, **Sarkasmus und Zynismus** negativ. (F. 20)',
  ],
  sections: [
    {
      id: 'begriffe',
      title: 'Begriffe und Kernfragen',
      blocks: [
        {
          t: 'p',
          text: 'Auf der Landkarte lässt sich Humor mehrfach verorten: als **Temperament** (Heiterkeit), als **Charakterstärke** (VIA, Tugend Transzendenz), als **Stil** (typisches Verhalten) oder als **Fähigkeit** (maximales Verhalten). (F. 3)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Sinn für Humor',
              text: 'Beschreibendes, **nicht direkt beobachtbares** Konstrukt; lässt sich als Stil (typisch), Fähigkeit (maximal), Einstellung, ästhetisches Empfinden, Temperament, Tugend oder Coping auffassen. Nach Ruch (2008) noch eher ein **Alltagskonzept**. (F. 5)',
            },
            {
              term: 'Lachen vs. Humor',
              text: '**Lachen ≠ Humor:** Lachen kann auch sozial, nervös oder höflich sein. Frühe Studien grenzten das zu wenig ab → bei Befunden Vorsicht (Roeckelein 2002). (F. 4)',
            },
            {
              term: 'Gelotophobie',
              text: '**Angst, ausgelacht zu werden** (nicht: Angst vor dem Lachen). Gehört zur Schattenseite von Humor als «Laster». (F. 10)',
            },
          ],
        },
        {
          t: 'list',
          title: 'Ein ideales Humormodell … (F. 6)',
          items: [
            'ist nicht eindimensional und nicht einpolig (auch **Humorlosigkeit** gehört dazu),',
            'umfasst **kognitive und affektive** Aspekte,',
            'erklärt **inter- und intraindividuelle** Unterschiede,',
            'berücksichtigt Kultur- und Zeitabhängigkeit,',
            'postuliert eine **temperamentelle Basis** (Ruch & Köhler 1998).',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: '«What is funny to whom and why?» (F. 7–8)',
          text: [
            '**What:** Art des Materials (Witze, Cartoons) und Reaktion (z. B. Mimik).',
            '**To whom:** Persönlichkeit der Person.',
            '**Why:** Theorien – Freud, Inkongruenz-Lösung, Superiorität.',
            'Zweite Frage: «**Ond för was esch das guet?**» – wozu ist Humor nützlich?',
          ],
        },
      ],
    },
    {
      id: 'tugend',
      title: 'Tugend oder Laster?',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Tugend (F. 9)',
              sub: 'Stärke und Ressource',
              bullets: ['moralisch gut (VIA-Charakterstärke)', 'fördert Wohlbefinden und Stressbewältigung', 'Lebenseinstellung: Fehler gelassen nehmen'],
            },
            {
              title: 'Laster (F. 10)',
              sub: 'Humor als Waffe',
              bullets: ['Auslachen, Spott, Mobbing', 'Sarkasmus, Zynismus, unangebrachter Humor', 'Selbstabwertung', '**Gelotophobie** = Angst, ausgelacht zu werden'],
            },
          ],
        },
        {
          t: 'p',
          text: 'Ratgeber versprechen viel (Immunsystem, Kalorienverbrauch, Produktivität …). **Empirisch belegt** ist nur ein Teil, z. B. bessere Stimmung, weniger negative Emotionen, höhere Arbeitszufriedenheit, geringere Kündigungsabsicht. (F. 11–12)',
        },
      ],
    },
    {
      id: 'wege',
      title: 'Zwei Wege von Humor zu Wohlbefinden',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Weg 1: Erheiterung (F. 13)',
              text: '(Un)freiwillig komische Situationen → mit Humor die Komik wahrnehmen und geniessen → **Erheiterung** → subjektives Wohlbefinden (lustig, ausgelassen).',
            },
            {
              title: 'Weg 2: Ausbleiben negativer Emotionen (F. 14)',
              text: 'Stressauslösende Situationen → Humor **puffert** (Coping) → keine negativen Emotionen → Wohlbefinden (heiter, gelassen).',
            },
          ],
        },
      ],
    },
    {
      id: 'erheiterbarkeit',
      title: 'State-Trait-Modell der Erheiterbarkeit (Ruch et al. 1996/97)',
      blocks: [
        {
          t: 'table',
          head: ['Komponente', 'Art', 'Wirkung auf die Schwelle für Humor und Lachen'],
          rows: [
            ['**Heiterkeit** (+)', 'affektiv', '**senkt** die Schwelle'],
            ['**Ernst** (−)', '**kognitiv** (Sachlichkeit, Vernunft)', '**erhöht** die Schwelle'],
            ['**Schlechte Laune** (−)', 'affektiv (Missmut, Traurigkeit)', '**erhöht** die Schwelle'],
          ],
          caption: 'Drei Komponenten, jeweils als **Trait** (Erheiterbarkeit als Eigenschaft) und als **State** (als Zustand). Je kürzer der erfragte Zeitraum («im Moment»), desto mehr State; je länger («allgemein»), desto mehr Trait. (F. 16)',
        },
        { t: 'figure', fig: 'erheiterbarkeit' },
        { t: 'widget', w: 'erheiterbarkeit' },
        {
          t: 'defs',
          items: [
            {
              term: 'State-Trait-Modell der Erheiterbarkeit',
              text: 'Modell von Ruch et al. (1996/97): **Heiterkeit** (affektiv, senkt die Schwelle für Humor und Lachen), **Ernst** (kognitiv, erhöht sie) und **schlechte Laune** (affektiv, erhöht sie) – jeweils als Trait und als State. (F. 16)',
            },
            {
              term: 'Heitere Gelassenheit',
              text: 'Facette der Trait-Heiterkeit: Wer hoch ausgeprägt ist, bleibt trotz vieler Belastungen heiter (r = .03 zwischen Belastungen und Stimmung); wer gering ausgeprägt ist, wird mit mehr Belastungen weniger heiter (r = −.29). (F. 19)',
            },
          ],
        },
      ],
    },
    {
      id: 'befunde',
      title: 'Befunde: Traits als Moderatoren',
      blocks: [
        {
          t: 'study',
          title: 'Lachgas-Experiment',
          source: 'Ruch 1995 (F. 17–18)',
          method: 'Personen mit hoher vs. niedriger Trait-Heiterkeit; Bedingungen Baseline – Sauerstoff (Placebo) – Lachgas (Distickstoffmonoxid). Gemessen: State-Heiterkeit und Freudeausdruck (Verhaltensbeobachtung).',
          result: 'Nur die Hochheiteren steigerten ihre State-Heiterkeit unter Lachgas deutlich und zeigten häufigere und intensivere Freudeausdrücke.',
          takeaway: 'Der **Trait moderiert die Wirkung der Situation** – dieselbe «Droge» wirkt je nach Persönlichkeit verschieden.',
        },
        { t: 'figure', fig: 'lachgas' },
        { t: 'figure', fig: 'gelassenheit' },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Die heitere Gelassenheit belegt **Weg 2**: Humor als Puffer – bei hoher Ausprägung bleibt die Stimmung trotz vieler negativer Lebensereignisse stabil (*r* = .03), bei geringer sinkt sie (*r* = −.29). (F. 19)',
        },
        { t: 'figure', fig: 'humorstile' },
        {
          t: 'list',
          title: 'Weitere Befunde',
          items: [
            '**Humorstile** (N = 987): Humor (ca. .20), Witz und Spass hängen **positiv** mit Lebenszufriedenheit zusammen; Satire, Ironie, Sarkasmus und **Zynismus** (ca. −.25) **negativ**. (F. 20)',
            '**Klassenclowns** (Ruch, Platt & Hofmann 2014): störendes Verhalten nur, wenn Humor eine **Signaturstärke** und **Vorsicht gering** ist – die Kombination ist das Problem, nicht der Humor allein. (F. 21)',
            '**Training** (Niemiec): 7 Tage lang Humor auf neue Art einsetzen; «big use» vs. «little use». (F. 22)',
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Im Alltag meiden (F. 23)', bullets: ['Sarkasmus und Ironie bei Unbekannten, bei Hierarchieunterschieden, bei Kindern', 'Humor, bevor die eigene Kompetenz etabliert ist', 'zu viele Witze auf eigene Kosten'] },
            { title: 'Hilfreich (F. 23)', bullets: ['«harmloser» Humor ohne Opfer', 'die Situation beachten', 'zuerst Kompetenz zeigen'] },
          ],
        },
      ],
    },
  ],
};
