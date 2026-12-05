import type { FigureKey } from './model';
import rotter from './img/rotter-modell.png';
import bigfiveWb from './img/bigfive-wohlbefinden.png';
import perma from './img/perma.png';
import lucas from './img/lucas-lebensereignisse.png';
import youyou from './img/youyou-likes.png';
import deary from './img/deary-stabilitaet.png';
import pDimension from './img/p-dimension.png';
import pendel from './img/nature-nurture-pendel.png';
import eisberg from './img/eisbergmodell.png';
import watson from './img/watson-gewohnheiten.png';
import barOn from './img/bar-on.png';
import msceit from './img/msceit.png';
import erheiterbarkeit from './img/erheiterbarkeit.png';
import lachgas from './img/lachgas.png';
import gelassenheit from './img/heitere-gelassenheit.png';
import humorstile from './img/humorstile.png';
import dunkleTriade from './img/dunkle-triade.png';
import korrelationen from './img/korrelationen.png';
import katDim from './img/kategorial-dimensional.png';
import pclr from './img/pcl-r.png';
import psychopathieB5 from './img/psychopathie-big-five.png';

export interface Figure {
  nr: number;
  src: string;
  title: string;
  caption: string;
  source: string;
}

/**
 * Abbildungen aus den Zusammenfassungen. Abb. 1–5 sind in der App als interaktive Grafiken nachgebaut
 * (siehe components/Widgets*.tsx), Abb. 6–9 stammen aus dem OneNote-Export, ab Abb. 10 aus der
 * Gesamtzusammenfassung HS26 (Folienangaben beziehen sich auf den Foliensatz des jeweiligen Kapitels).
 */
export const figures: Record<FigureKey, Figure> = {
  rotter: {
    nr: 6,
    src: rotter,
    title: 'Rotters Modell',
    caption:
      'Erwartung (E) und Verstärkungswert (VW) bestimmen gemeinsam das Verhaltenspotenzial (VP). Das Verhalten (beobachtbar oder nicht, auch Gedanken und Gefühle) hat eine Folge: den Verstärker.',
    source: 'Kap. 8, F. 19 · OneNote S. 129',
  },
  'bigfive-wb': {
    nr: 7,
    src: bigfiveWb,
    title: 'Big Five und Wohlbefinden',
    caption:
      'Neurotizismus und v. a. die Facette Ängstlichkeit hängen negativ mit Wohlbefinden zusammen; Extraversion am deutlichsten positiv, Verträglichkeit, Offenheit und Gewissenhaftigkeit schwächer positiv.',
    source: 'Kap. 11, F. 6 · OneNote S. 197',
  },
  perma: {
    nr: 8,
    src: perma,
    title: 'Seligmans Well-Being Theory (2011)',
    caption:
      'Positive Emotions, Engagement, Relationships, Meaning, Accomplishment = fünf unabhängige Indikatoren von Flourishing. Weiterentwicklung der drei Lebensformen (pleasure, engagement, meaning).',
    source: 'Kap. 11, F. 13 · OneNote S. 204',
  },
  lucas: {
    nr: 9,
    src: lucas,
    title: 'Lebenszufriedenheit vor und nach Lebensereignissen (Lucas 2007)',
    caption:
      'A: Heirat, Verwitwung, Scheidung. B: Arbeitslosigkeit, Behinderung, schwere Behinderung. Nach Heirat kehrt die Zufriedenheit fast zum Ausgangsniveau zurück; Arbeitslosigkeit und (schwere) Behinderung hinterlassen bleibende Einbussen.',
    source: 'Kap. 11, F. 15 · OneNote S. 206',
  },
  youyou: {
    nr: 10,
    src: youyou,
    title: 'Genauigkeit von Persönlichkeitsurteilen aus Facebook-Likes (Youyou et al. 2015)',
    caption:
      'Die Computervorhersage wird mit der Anzahl Likes genauer: ab ca. 10 Likes so gut wie Arbeitskolleg*innen (.27), ab ca. 70 wie Freund*innen (.45), ab ca. 150 wie Familienmitglieder (.50), ab ca. 300 wie Partner*innen (.58). Im Mittel Computer .56 vs. Menschen .49.',
    source: 'Kap. 1, F. 42',
  },
  deary: {
    nr: 11,
    src: deary,
    title: 'IQ mit 11 und mit 77 Jahren (Deary et al. 2000)',
    caption:
      'Moray House Test 1932 und 1998 bei denselben 101 Personen: r = .63 (korrigiert .73). A = Durchschnitt; B und C = Personen mit starken Abweichungen – hohe Rangstabilität schliesst individuelle Veränderung nicht aus.',
    source: 'Kap. 2, F. 49',
  },
  'p-dimension': {
    nr: 12,
    src: pDimension,
    title: 'Die gesamte P-Dimension (Eysenck 1992)',
    caption:
      'Kontinuierlicher Übergang zwischen Normalität und Psychose: von low P (altruistisch, sozialisiert, empathisch, konform) zu high P (kriminell, impulsiv, psychopathisch, schizoid … schizophren). P_A = Wahrscheinlichkeit einer psychotischen Erkrankung – quantitative, nicht qualitative Unterschiede.',
    source: 'Kap. 3, F. 41',
  },
  pendel: {
    nr: 13,
    src: pendel,
    title: 'Das Nature-Nurture-Pendel im 20. Jahrhundert (Plomin & Petrill 1997)',
    caption: 'Von Galton (1890er, Nature) über Watson (1920er, Nurture) bis heute: Die Positionen pendelten hin und her; heute liegt man in der Mitte.',
    source: 'Kap. 4, F. 7',
  },
  eisberg: {
    nr: 14,
    src: eisberg,
    title: 'Eisbergmodell der Psyche nach Freud',
    caption:
      'Die Prozesse im Es sind ausschliesslich unbewusst; Ich und Über-Ich haben auch vorbewusste und bewusste Anteile (nach Bourne & Ekstrand 1992).',
    source: 'Kap. 6, F. 24',
  },
  watson: {
    nr: 15,
    src: watson,
    title: 'Entstehung der Persönlichkeit nach Watson',
    caption:
      'Ungelernte Verhaltensweisen (Schreien, Lächeln, Saugen) werden als Reaktionen auf die Umwelt genutzt und koordiniert; jede Reaktion entwickelt sich zu einem Gewohnheitssystem (bis ca. 100, z. B. «Ehe»), die immer komplexer werden.',
    source: 'Kap. 7, F. 9',
  },
  'bar-on': {
    nr: 16,
    src: barOn,
    title: 'Mixed Model nach Bar-On (1997)',
    caption:
      'Fünf Komponenten mit Facetten: intrapersonal, interpersonal, Adaptation, Stressmanagement, generelle Stimmung. Viele Facetten sind klassische Persönlichkeitsmerkmale.',
    source: 'Kap. 10, F. 19',
  },
  msceit: {
    nr: 17,
    src: msceit,
    title: 'Aufbau des MSCEIT',
    caption: 'Gesamtwert → erfahrungsbasierte EI (Wahrnehmung, Nutzung) und strategische EI (Verständnis, Regulation) → 4 Zweige mit je 2 Untertests (8 Untertests).',
    source: 'Kap. 10, F. 27',
  },
  erheiterbarkeit: {
    nr: 18,
    src: erheiterbarkeit,
    title: 'State-Trait-Modell der Erheiterbarkeit (Ruch et al. 1996/97)',
    caption:
      'Heiterkeit (+, affektiv) senkt die Schwelle für Humor und Lachen; Ernst (−, kognitiv) und schlechte Laune (−, affektiv) erhöhen sie. Je kürzer der Zeitraum («im Moment»), desto mehr State; je länger («allgemein»), desto mehr Trait.',
    source: 'Kap. 12, F. 16',
  },
  lachgas: {
    nr: 19,
    src: lachgas,
    title: 'Trait-Heiterkeit und State-Heiterkeit unter Lachgas (Ruch 1995)',
    caption: 'Nur Personen mit hoher Trait-Heiterkeit steigern ihre State-Heiterkeit unter Lachgas deutlich – der Trait moderiert die Wirkung der Situation.',
    source: 'Kap. 12, F. 17',
  },
  gelassenheit: {
    nr: 20,
    src: gelassenheit,
    title: 'Heitere Gelassenheit, Belastungen und Stimmung',
    caption: 'Bei hoher heiterer Gelassenheit bleibt die heitere Stimmung trotz vieler negativer Lebensereignisse stabil (r = .03), bei geringer sinkt sie (r = −.29).',
    source: 'Kap. 12, F. 19',
  },
  humorstile: {
    nr: 21,
    src: humorstile,
    title: 'Humorstile und Lebenszufriedenheit (N = 987)',
    caption: 'Humor, Witz und Spass hängen positiv mit Lebenszufriedenheit zusammen; Satire, Ironie, Sarkasmus und Zynismus negativ (Sterne = signifikant).',
    source: 'Kap. 12, F. 20',
  },
  'dunkle-triade': {
    nr: 22,
    src: dunkleTriade,
    title: 'Die Dunkle Triade',
    caption: 'Narzissmus (grandioses Selbst), Machiavellismus (manipulatives Ausnutzen) und Psychopathie (Empathielosigkeit) mit dem gemeinsamen Kern −V = niedrige Verträglichkeit.',
    source: 'Kap. 13, F. 14',
  },
  korrelationen: {
    nr: 23,
    src: korrelationen,
    title: 'Wie sieht eine Korrelation aus?',
    caption: 'Streudiagramme von r = .9 bis r = .1. Eine Korrelation von r = .1 (rot umrandet) ist von einer Nullkorrelation kaum zu unterscheiden.',
    source: 'Kap. 13, F. 12',
  },
  'kat-dim': {
    nr: 24,
    src: katDim,
    title: 'Kategoriales vs. dimensionales Modell der Psychopathie',
    caption: 'Kategorial (Hare 1981): Psychopathie und Psychotizismus überlappen nur teilweise (v. a. Kriminalitätsmerkmale). Dimensional (Eysenck & Eysenck 1976): Psychopathie ist das extreme obere Ende von P.',
    source: 'Kap. 13, F. 22',
  },
  'pcl-r': {
    nr: 25,
    src: pclr,
    title: 'Struktur der PCL-R (Hare)',
    caption: 'Zwei Faktoren höherer Ordnung (Kern- und Verhaltensdimensionen) mit vier Facetten: interpersonal, affektiv, Lifestyle, antisozial.',
    source: 'Kap. 13, F. 27',
  },
  'psychopathie-b5': {
    nr: 26,
    src: psychopathieB5,
    title: 'Psychopathie im Big-Five-Profil (Miller & Lynam)',
    caption: 'Stärkster Zusammenhang mit niedriger Verträglichkeit (−.52), dann niedriger Gewissenhaftigkeit (−.36); Neurotizismus +.16 (hohe Impulsivität, aber niedrige Ängstlichkeit).',
    source: 'Kap. 13, F. 32',
  },
};
