import type { FigureKey } from './model';
import spirale from './img/spiralmodell.png';
import weberfechner from './img/weber-fechner.png';
import gestalt from './img/gestalt-punkte.png';
import struktur from './img/strukturmodell.png';
import reflex from './img/descartes-reflex.png';
import tiervergleich from './img/mensch-tier.png';
import schaedel from './img/gall-schaedel.png';
import wundtGefuehl from './img/wundt-gefuehl.png';
import pinel from './img/pinel.png';
import tranquillizer from './img/tranquillizer.png';
import jungSchichten from './img/jung-schichten.png';
import pawlow from './img/pawlow.png';
import lebenslauf from './img/lebenslauf.png';

export interface Figure {
  src: string;
  title: string;
  caption: string;
  source: string;
  narrow?: boolean;
}

/** Abbildungen aus der Zusammenfassung (Folien-Grafiken). */
export const figures: Record<FigureKey, Figure> = {
  spirale: {
    src: spirale,
    title: 'Spiralmodell',
    caption: 'Dieselben Grundfragen – Körper/Seele, Induktion/Deduktion, Glauben/Wissen, Objekt/Subjekt, Anlage/Umwelt, Wahrheit/Nutzen – kehren auf neuer Stufe wieder.',
    source: 'B1/F. 13',
  },
  weberfechner: {
    src: weberfechner,
    title: 'Konstante nach Weber und Erweiterung nach Fechner',
    caption: 'Links: Bei 400 g braucht es 10 g, bei 800 g 20 g für einen bemerkbaren Unterschied – ΔR/R bleibt konstant. Rechts: logarithmische Beziehung zwischen Reizintensität und Empfindung.',
    source: 'B6/F. 18',
  },
  gestalt: {
    src: gestalt,
    title: '17 Punkte',
    caption: 'Die Punkte werden als Winkelschar/«Drachen» gesehen – nicht als 17 Einzelelemente.',
    source: 'B7/F. 42; LB S. 344',
  },
  struktur: {
    src: struktur,
    title: 'Strukturmodell nach Freud',
    caption: 'Es, Ich, Über-Ich mit bewusst/vorbewusst/unbewusst und dem Verdrängten. «Wo Es war, soll Ich werden.»',
    source: 'B9/F. 77',
    narrow: true,
  },
  reflex: {
    src: reflex,
    title: 'Descartes’ Illustration des Reflexes',
    caption: 'Hitze des Feuers → Nervenfaden → Gehirn → Rückzug des Fusses, ohne dass gedacht werden muss: Der Körper funktioniert wie eine Maschine (De homine, 1632).',
    source: 'B4; LB S. 104 f.',
    narrow: true,
  },
  tiervergleich: {
    src: tiervergleich,
    title: 'Mensch-Tier-Vergleiche der Physiognomik',
    caption: 'Della Porta stellt Menschen- und Tierköpfe nebeneinander: Wer einem Tier ähnelt, soll auch dessen Charakter haben (Adler-, Schafs-, Eselmensch …).',
    source: 'B5; LB S. 137–139',
  },
  schaedel: {
    src: schaedel,
    title: 'Phrenologischer Schädel mit Vermögensfeldern',
    caption: 'Jedes «Vermögen» hat nach Gall ein eigenes Hirnfeld; eine Wölbung des Schädels zeigt ein stark, eine Delle ein schwach ausgeprägtes Vermögen.',
    source: 'B5; LB S. 274 f.',
    narrow: true,
  },
  'wundt-gefuehl': {
    src: wundtGefuehl,
    title: 'Wundts Gefühlsmessung und das Self-Assessment-Manikin',
    caption: 'Oben: Gefühlsverlauf (z. B. Freude) aufgezeichnet über Puls und Atmung. Unten: Die Figuren des heutigen Self-Assessment-Manikin (SAM) messen Valenz (Lust/Unlust) und Erregung – die beiden Dimensionen Wundts, die sich gehalten haben.',
    source: 'B6; LB S. 218',
    narrow: true,
  },
  pinel: {
    src: pinel,
    title: '«Pinel befreit die Irren von ihren Ketten» (Robert-Fleury, 1876)',
    caption: 'Das Bild zeigt Pinel an der Salpêtrière. Laut Lehrbuch ist die Szene romantisch verklärt; das moralische Regime verzichtete aber tatsächlich auf entbehrlichen Zwang.',
    source: 'B8; LB S. 154 f.',
  },
  tranquillizer: {
    src: tranquillizer,
    title: 'Zwangsmethoden im 19. Jahrhundert: «Tranquillizer» und Drehapparat',
    caption: 'Der Zwangsstuhl sollte Übererregte beruhigen, der Drehapparat (Drehbett) Untererregte «aufrütteln» – Krankheitskonzept der Über- und Unterreiztheit.',
    source: 'B8',
    narrow: true,
  },
  'jung-schichten': {
    src: jungSchichten,
    title: 'Schichtenmodell des kollektiven Unbewussten (Jung)',
    caption: 'Vom Individuum (Spitze, A) über Familie, Stamm, Nation, Volksgruppe und menschliche Urahnen bis zu den Tierahnen; zuunterst die «zentrale Kraft». Je tiefer die Schicht, desto mehr teilen die Menschen.',
    source: 'B10/F. 6',
  },
  pawlow: {
    src: pawlow,
    title: 'Pawlows Versuchsanordnung',
    caption: 'Der Hund erhält Fleischpulver; der Speichelfluss wird über einen Schlauch gemessen. Nach mehreren Kopplungen fliesst Speichel schon beim Geräusch vor der Fütterung (bedingter Reflex).',
    source: 'B12/F. 4; LB S. 313 f.',
  },
  lebenslauf: {
    src: lebenslauf,
    title: 'Lebenslaufkurven nach Charlotte Bühler (I und III)',
    caption: 'Verschiedene Lebensbereiche erreichen ihren Gipfel zu unterschiedlichen Zeiten im Leben (z. B. Vitalität früh, Produktivität später). Welcher Bereich zu welcher Kurve gehört, ist auf der Folie nicht beschriftet.',
    source: 'B12/F. 17; LB S. 375 f.',
    narrow: true,
  },
};
