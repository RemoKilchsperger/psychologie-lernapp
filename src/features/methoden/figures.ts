import type { FigureKey } from './model';
import forschungskreislauf from './img/forschungskreislauf.png';
import moderator from './img/moderator.png';
import operationalisieren from './img/operationalisieren.png';
import angstLernen from './img/angst-lernen.png';
import homomorph from './img/homomorph.png';
import skalen from './img/skalen.png';
import designSetting from './img/design-setting.png';
import drittvariable from './img/drittvariable.png';
import alternativerklaerungen from './img/alternativerklaerungen.png';
import stichproben from './img/stichproben.png';
import geschichtet from './img/geschichtet.png';
import zufall from './img/zufall.png';
import zweiMalZwei from './img/zwei-mal-zwei.png';
import rosenthal from './img/rosenthal.png';
import ethikZeitstrahl from './img/ethik-zeitstrahl.png';

export interface Figure {
  nr: number;
  src: string;
  title: string;
  caption: string;
  source: string;
}

/** Abbildungen aus der Zusammenfassung (Reihenfolge wie im PDF) */
export const figures: Record<FigureKey, Figure> = {
  forschungskreislauf: {
    nr: 1,
    src: forschungskreislauf,
    title: 'Hypothesenprüfender Forschungskreislauf',
    caption: 'Theorie → Hypothese → Studiendesign → Durchführung → Datenanalyse → Interpretation → zurück zur Theorie. Untersucht wird eine Stichprobe, die Hypothese gilt für die Population.',
    source: 'F. 8',
  },
  moderator: {
    nr: 2,
    src: moderator,
    title: 'Moderatorvariable',
    caption: 'Der Moderator wirkt auf die Beziehung UV → AV (verstärkt oder schwächt sie), nicht auf UV oder AV allein.',
    source: 'F. 67',
  },
  operationalisieren: {
    nr: 3,
    src: operationalisieren,
    title: 'Operationalisieren und Messen',
    caption: 'Untersuchungsgegenstand (latent, z. B. Angst) → Operationalisieren → Indikator (manifest, z. B. Gesichtsausdruck) → Messen → Skala (Zahlen).',
    source: 'F. 94',
  },
  'angst-lernen': {
    nr: 4,
    src: angstLernen,
    title: 'Ängstlichkeit und «Lernen»',
    caption: 'Lernen als Konditionierbarkeit: positiver Zusammenhang (Taylor 1951). Lernen als Schulleistung: negativer Zusammenhang (Spielberger 1966). Unterschiedliche Operationalisierung → gegensätzliche Befunde.',
    source: 'F. 90',
  },
  homomorph: {
    nr: 5,
    src: homomorph,
    title: 'Homomorphe Abbildung',
    caption: 'Jede Person erhält genau einen Motivationswert; die empirische Relation «motivierter als» bleibt als «grösser als» erhalten.',
    source: 'F. 98',
  },
  skalen: {
    nr: 6,
    src: skalen,
    title: 'Skalenniveaus',
    caption: 'Nominal → ordinal → intervall → verhältnis: der Informationsgehalt nimmt nach unten zu. SPSS fasst Intervall und Verhältnis als «metrisch» zusammen.',
    source: 'F. 100',
  },
  'design-setting': {
    nr: 7,
    src: designSetting,
    title: 'Design × Setting',
    caption: 'Experiment im Feld: relativ hohe interne und externe Validität; Quasi-Experiment im Labor: relativ tiefe. Die zwei übrigen Felder sind auf der Folie leer.',
    source: 'F. 138',
  },
  drittvariable: {
    nr: 8,
    src: drittvariable,
    title: 'Drittvariable',
    caption: 'Die Sonne erklärt den Zusammenhang zwischen Glacekonsum und Aggression – keine Kausalität zwischen den beiden.',
    source: 'F. 147',
  },
  alternativerklaerungen: {
    nr: 9,
    src: alternativerklaerungen,
    title: 'Alternativerklärungen',
    caption: 'Alternativerklärungen konkurrieren mit der UV als Ursache für Veränderungen der AV.',
    source: 'F. 149',
  },
  stichproben: {
    nr: 10,
    src: stichproben,
    title: 'Übersicht Stichprobenauswahl',
    caption: 'Orange = probabilistisch (einfache, geschichtete, Klumpenstichprobe), grün = nicht-probabilistisch (willkürlich, bewusst: Quoten, Schneeball, gezielt).',
    source: 'F. 175',
  },
  geschichtet: {
    nr: 11,
    src: geschichtet,
    title: 'Proportional vs. disproportional geschichtet',
    caption: 'Rätoromanen 0.5 % / übrige Schweiz 99.5 % (proportional) vs. 20 % / 80 % (disproportional, um die Minderheit genauer zu erfassen).',
    source: 'F. 180',
  },
  zufall: {
    nr: 12,
    src: zufall,
    title: 'Zufallsziehung vs. Zufallszuteilung',
    caption: 'Zufallsziehung (random selection) → externe Validität; Zufallszuteilung (random assignment) → interne Validität.',
    source: 'F. 192',
  },
  'zwei-mal-zwei': {
    nr: 13,
    src: zweiMalZwei,
    title: '2×2-Design',
    caption: 'Alkohol (0.5 vs. 2 Gläser Wein) × Kaffee (Espresso vs. Milchkaffee) = 4 Bedingungen.',
    source: 'F. 212',
  },
  rosenthal: {
    nr: 14,
    src: rosenthal,
    title: 'Rattenexperiment von Rosenthal',
    caption: 'Identische Ratten, Versuchsleitende glauben an «intelligente» bzw. «dumme» Ratten → guter bzw. schlechter Lernerfolg.',
    source: 'F. 234',
  },
  'ethik-zeitstrahl': {
    nr: 15,
    src: ethikZeitstrahl,
    title: 'Umstrittene Experimente und Regelwerke',
    caption: 'Oben umstrittene Experimente (Little Albert 1920, Milgram 1963, Stanford Prison 1971), unten Regelwerke (Nürnberger Kodex 1947, APA Ethics Code 1952, Helsinki 1964 …).',
    source: 'F. 257',
  },
};
