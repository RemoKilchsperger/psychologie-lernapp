import type { FigureKey } from './model';
import donders from './img/donders.png';
import sternbergRt from './img/sternberg-rt.png';
import sternbergStufen from './img/sternberg-stufen.png';
import ebenen from './img/wahrnehmung-ebenen.png';
import gestalt from './img/gestaltprinzipien.png';
import biederman from './img/biederman-rbc.png';
import roc from './img/roc.png';
import rotation from './img/mentale-rotation.png';
import lea from './img/lea-1975.png';
import kosslyn from './img/kosslyn-1978.png';
import tms from './img/tms-v1.png';
import broadbent from './img/broadbent.png';
import treisman from './img/treisman.png';
import deutsch from './img/deutsch.png';
import load from './img/perceptual-load.png';
import cueing from './img/spatial-cueing.png';
import soa from './img/cueing-soa.png';
import merkmale from './img/elementare-merkmale.png';
import suchfunktionen from './img/suchfunktionen.png';
import fit from './img/fit.png';
import wolfe from './img/wolfe-szenen.png';
import wolfeKontrolle from './img/wolfe-kontrolle.png';
import illusorisch from './img/illusorische-verbindungen.png';
import protoObjekt from './img/proto-objekt.png';
import reachspace from './img/reachspace.jpg';
import dualPfad from './img/dual-pfad.png';
import praevalenz from './img/praevalenz.png';
import attentionalBlink from './img/attentional-blink.png';
import laberge from './img/laberge.png';
import muellerVerhalten from './img/mueller-verhalten.png';
import muellerV1 from './img/mueller-v1.png';
import behrmannReize from './img/behrmann-reize.png';
import behrmannRt from './img/behrmann-rt.png';
import ocraven from './img/ocraven.png';
import shiffrin from './img/shiffrin-schneider.png';
import strayer from './img/strayer.png';
import mot from './img/mot.png';
import gbAction from './img/green-bavelier-action.png';
import gbTetris from './img/green-bavelier-tetris.png';
import bewusstsein from './img/bewusstsein.png';
import mehrspeicher from './img/mehrspeicher.png';
import sperling from './img/sperling.png';
import chaseSimon from './img/chase-simon.png';
import seriellePosition from './img/serielle-position.png';
import ebbinghaus from './img/ebbinghaus.png';
import craikTulving from './img/craik-tulving.png';
import goddenBaddeley from './img/godden-baddeley.png';
import eichMetcalfe from './img/eich-metcalfe.png';
import baddeleyHitch from './img/baddeley-hitch.png';
import arbeitsgedaechtnis from './img/arbeitsgedaechtnis.png';
import luckVogel from './img/luck-vogel.png';
import popcorn from './img/popcorn.png';
import vergessenskurve from './img/vergessenskurve.png';
import interferenzRichtung from './img/interferenz-richtung.png';
import jenkinsDallenbach from './img/jenkins-dallenbach.png';
import wickens from './img/wickens.png';

export interface Figure {
  nr: number;
  src: string;
  title: string;
  caption: string;
  source: string;
}

/**
 * Abbildungen aus der Zusammenfassung, in der Reihenfolge des PDFs nummeriert.
 * Viele sind zusätzlich als interaktive Grafik nachgebaut (components/Widgets*.tsx).
 */
export const figures: Record<FigureKey, Figure> = {
  donders: {
    nr: 1,
    src: donders,
    title: 'Donders: einfache vs. Wahlreaktionsaufgabe',
    caption:
      'Aufgabe A: Lichtblitz wahrnehmen (Prozess 1) → Taste. Aufgabe B: zusätzlich binäre Entscheidung (Prozess 2). Die RT-Differenz B − A schätzt die Dauer der Entscheidung.',
    source: 'Einf. F. 32',
  },
  'sternberg-rt': {
    nr: 2,
    src: sternbergRt,
    title: 'Sternberg (1966): RT nach Umfang der Ziffernmenge',
    caption: 'RT = 397 + 38 · u. Die RT steigt linear; Treffer und Nieten haben dieselbe Steigung → erschöpfende Suche.',
    source: 'Einf. F. 38',
  },
  'sternberg-stufen': {
    nr: 3,
    src: sternbergStufen,
    title: 'Sternberg: Stufen und je ein manipulierter Faktor',
    caption:
      'Stimuluskodierung ← Stimulusqualität; serieller Vergleich ← Umfang der Ziffern; binäre Entscheidung ← Art der Antwort; Übersetzung & Organisation der Antwort ← relative Häufigkeit der Antwortarten.',
    source: 'Einf. F. 39',
  },
  ebenen: {
    nr: 4,
    src: ebenen,
    title: 'Ablauf der Wahrnehmung',
    caption:
      'Untere Ebene (Merkmale: Orientierung, Farbe, Bewegung) → mittlere Ebene (Konturintegration, Gestaltprinzipien, Figur-Grund) → obere Ebene (Objektidentifizierung & Kategorisierung); parallel «Was»- und «Wo»-Bahn.',
    source: 'Wahrn. F. 11',
  },
  gestalt: {
    nr: 5,
    src: gestalt,
    title: 'Klassische Gestaltprinzipien A–J',
    caption:
      'A keine Gruppierung, B Nähe, C–E Ähnlichkeit (Farbe, Grösse, Orientierung), F gemeinsames Schicksal, G Symmetrie, H Parallelität, I glatter Verlauf, J Geschlossenheit.',
    source: 'Wahrn. F. 36',
  },
  biederman: {
    nr: 6,
    src: biederman,
    title: 'Komponentiale Erkennung (Biederman, 1987)',
    caption:
      'Bottom-up: Kanten-Extraktion → nicht-zufällige Merkmale + Parsing an konkaven Regionen → Komponenten (Geone) → Vergleich der Anordnung mit der Objektrepräsentation → Identifikation (z. B. Bogen 5 seitlich an Zylinder 3 = Tasse).',
    source: 'Wahrn. F. 70',
  },
  roc: {
    nr: 7,
    src: roc,
    title: 'ROC-Kurven',
    caption:
      'x = Falschalarmrate, y = Trefferrate. Diagonale = Zufall; je stärker gebogen, desto höher d′. Ein Kriteriumswechsel verschiebt den Punkt entlang derselben Kurve (konservativ unten links, liberal oben rechts).',
    source: 'Wahrn. F. 61',
  },
  rotation: {
    nr: 8,
    src: rotation,
    title: 'Mentale Rotation (Shepard & Metzler, 1971)',
    caption: 'RT steigt linear mit dem Rotationswinkel – in der Bildebene (links) wie in der Bildtiefe (rechts); Tiefe ist nicht langsamer.',
    source: 'Vorst. F. 5',
  },
  lea: {
    nr: 9,
    src: lea,
    title: 'Lea (1975): RT nach Anzahl Zwischenobjekte n',
    caption: 'Innerhalb gleicher n steigt die RT kaum mit der Distanz; die Sprünge entstehen durch die Anzahl Zwischenobjekte → listen-/netzwerkartige Repräsentation.',
    source: 'Vorst. F. 13',
  },
  kosslyn: {
    nr: 10,
    src: kosslyn,
    title: 'Kosslyn et al. (1978): Scanzeit linear zur Distanz',
    caption: 'Fiktive Insel, Zwischenobjekte kontrolliert: Die Scanzeit steigt linear mit der Distanz.',
    source: 'Vorst. F. 16',
  },
  tms: {
    nr: 11,
    src: tms,
    title: 'TMS über V1: Sham vs. Real (Kosslyn et al., 1999)',
    caption: 'Echte TMS über Area 17 verlängert die RT bei allen fünf Versuchspersonen – in der Wahrnehmungs- und in der Vorstellungsbedingung → V1 ist ursächlich beteiligt.',
    source: 'Vorst. F. 38',
  },
  broadbent: {
    nr: 12,
    src: broadbent,
    title: 'Filtertheorie (Broadbent, 1958)',
    caption: 'Alles-oder-nichts-Filter nach dem sensorischen Gedächtnis, vor der Bedeutungsanalyse; Kriterien: physikalische Merkmale (Tonhöhe, Lautstärke, Ohr).',
    source: 'Aufm. F. 8',
  },
  treisman: {
    nr: 13,
    src: treisman,
    title: 'Dämpfungstheorie (Treisman)',
    caption: 'Unbeachteter Input wird abgeschwächt, nicht blockiert. «Dictionary Units» mit Schwellen: Wörter mit tiefer Schwelle (eigener Name) werden auch gedämpft erkannt.',
    source: 'Aufm. F. 11',
  },
  deutsch: {
    nr: 14,
    src: deutsch,
    title: 'Späte Auswahl (Deutsch & Deutsch, 1963)',
    caption: 'Alle Inputs werden bis zur Bedeutung verarbeitet; erst ein Gewichtungs-/Bedeutungsfilter vor dem Kurzzeitgedächtnis bzw. der Reaktion wählt aus.',
    source: 'Aufm. F. 13',
  },
  load: {
    nr: 15,
    src: load,
    title: 'Perceptual Load (Forster & Lavie, 2008)',
    caption: 'Der irrelevante Comic-Distraktor verlangsamt nur bei der einfachen Aufgabe (478 vs. 538 ms, ***); bei der schwierigen nicht (694 vs. 713 ms, n. s.).',
    source: 'Aufm. F. 17',
  },
  cueing: {
    nr: 16,
    src: cueing,
    title: 'Spatial Cueing (Posner et al., 1978): Durchgangstypen und RT',
    caption:
      'Neutral (zentrales Kreuz), valide (Pfeil zeigt zum Zielort) und invalide (Pfeil zeigt zur Gegenseite); Ablauf Cue → Delay → Test. Valide ≈ 300 ms (Gewinn), neutral ≈ 335 ms (Baseline), invalide ≈ 370 ms (Kosten).',
    source: 'Aufm. F. 22',
  },
  soa: {
    nr: 17,
    src: soa,
    title: 'Nutzen eines validen Cues nach SOA',
    caption:
      'Peripherer Cue (orange): Nutzen steigt kurz nach 0 ms, Plateau ≈ 20 ms ab ca. 150 ms SOA → zieht automatisch an. Symbolischer Cue (blau): bis ca. 100 ms kein Nutzen, Plateau erst bei ca. 300 ms → wird willentlich befolgt.',
    source: 'Aufm. F. 23',
  },
  merkmale: {
    nr: 18,
    src: merkmale,
    title: 'Elementare Merkmale',
    caption:
      'Farbe, Orientierung, Grösse, Form/Geschlossenheit, Krümmung, 3D-Lage/Schattierung und neu Anzahl: Das abweichende Element springt jeweils ohne Absuchen ins Auge (Pop-out).',
    source: 'Aufm. F. 26',
  },
  suchfunktionen: {
    nr: 19,
    src: suchfunktionen,
    title: 'Suchfunktionen: RT × Set Size',
    caption:
      'Merkmalssuche (orange) flach ≈ 450 ms (~0 ms/Objekt); Verbindungssuche (blau) steigt linear: Ziel anwesend (gefüllt) 5–15 ms/Objekt, abwesend (leer) 10–30 ms/Objekt → selbstabbrechende Suche.',
    source: 'Aufm. F. 29',
  },
  fit: {
    nr: 20,
    src: fit,
    title: 'Merkmals-Integrations-Theorie (Treisman & Gelade, 1980)',
    caption:
      'Input → Ortskarte; Farb- und Orientierungskarten erfassen Merkmale parallel. Nur am Ort des Aufmerksamkeitsfokus werden die Merkmale (durchgezogene Linien) zur temporären Objektrepräsentation verbunden und mit dem Wiedererkennungs-Netzwerk abgeglichen. Impliziert eine «zufällige» Suche.',
    source: 'Aufm. F. 30',
  },
  wolfe: {
    nr: 21,
    src: wolfe,
    title: 'Suche in realen Szenen (Wolfe et al., 2011)',
    caption:
      'Zielwort (z. B. «Wasserhahn») 500 ms → leerer Bildschirm 500 ms → Szene bis zur Antwort. Ziel abwesend 4 ms/Item, anwesend 5 ms/Item (Hauptbereich Set Size 25–85) → extrem effizient.',
    source: 'Aufm. F. 38',
  },
  'wolfe-kontrolle': {
    nr: 22,
    src: wolfeKontrolle,
    title: 'Kontrollanalyse: Singletons vs. alle Treffer',
    caption:
      '(A) Mehr Zielinstanzen → kürzere RT, höhere Trefferquote. (B) Singletons insgesamt langsamer, aber gleiche Steigungen (korrekt abwesend 5, Singletons 4, alle Treffer 7 ms/Item).',
    source: 'Aufm. F. 39',
  },
  illusorisch: {
    nr: 23,
    src: illusorisch,
    title: 'Exkurs: Illusorische Verbindungen (Demo)',
    caption:
      'Tatsächlich gezeigtes Bild der Demo: Die Aufmerksamkeit liegt auf den Ziffern 6 und 7. Berichtet werden danach oft falsche Farb-Form-Kombinationen (z. B. ein «gelbes Dreieck») – die Merkmale sind erfasst, aber falsch gebunden (Treisman & Schmidt, 1982).',
    source: 'Aufm. F. 32',
  },
  'proto-objekt': {
    nr: 24,
    src: protoObjekt,
    title: 'Exkurs: Proto-Objekt vs. gebundenes Objekt',
    caption:
      'Dasselbe Kreuz vor (links) und während (rechts) der Aufmerksamkeit: vorher ein loses Bündel («oranges, blaues, vertikales, horizontales Ding»), mit Aufmerksamkeit ein erkennbares Objekt («PLUS mit blauen, horizontalen und orangen, vertikalen Regionen»).',
    source: 'Aufm. F. 33–34',
  },
  reachspace: {
    nr: 25,
    src: reachspace,
    title: 'Exkurs: Was ist eine Szene?',
    caption: 'Objekt (Brotlaib) · «reachspace» (Tablett mit Teller und Besteck) · Szene (Küche) · «?» (Boden mit Krümeln – auf der Folie offen gelassen).',
    source: 'Aufm. F. 40',
  },
  'dual-pfad': {
    nr: 26,
    src: dualPfad,
    title: 'Exkurs: Dual-Pfad-Modell der Suche in Szenen (Wolfe et al., 2011)',
    caption:
      '(a) Early vision verarbeitet das ganze Bild parallel. (b) Der selektive Pfad läuft durch den kapazitätsbegrenzten Aufmerksamkeits-Flaschenhals; Merkmalslenkung (Farbe, Orientierung, Grösse, Tiefe, Bewegung …) → Bindung → Objekt (Wasserhahn). (c) Der nicht-selektive Pfad liefert direkt die Szene (Küche), von der die Szenenlenkung zurückwirkt.',
    source: 'Aufm. F. 42',
  },
  /* ── Aufmerksamkeit Teil 3 (F. 43–64) ── */
  praevalenz: {
    nr: 27,
    src: praevalenz,
    title: 'Prävalenzeffekt (Wolfe et al., 2007)',
    caption:
      'Links Miss Errors, rechts False Alarms je Set Size (3, 6, 12, 18); schwarz = 50 %, grau = 2 % Prävalenz. Bei seltenen Zielen etwa doppelt so viele Misses (≈ 0,4–0,5 vs. ≈ 0,2), aber praktisch keine Fehlalarme → «konservativer!»',
    source: 'Aufm. F. 47',
  },
  'attentional-blink': {
    nr: 28,
    src: attentionalBlink,
    title: 'Attentional Blink',
    caption:
      'Korrekte T2-Identifikation (bei korrekter T1-Identifikation) nach Zeit seit T1: ≈ 80 % bei 90 ms, Tief ≈ 45 % bei 270 ms, Erholung bis ≈ 700 ms. Blau = kritischer Bereich (≈ 200–500 ms).',
    source: 'Aufm. F. 51',
  },
  laberge: {
    nr: 29,
    src: laberge,
    title: 'LaBerge (1983): RT nach Position der «7»',
    caption: 'Hellrot = Buchstaben-Bedingung (enger Fokus) → V-Form, Mitte am schnellsten (≈ 500 vs. ≈ 550 ms). Blau = Wort-Bedingung (weiter Fokus) → flach (≈ 475–495 ms).',
    source: 'Aufm. F. 55',
  },
  'mueller-verhalten': {
    nr: 30,
    src: muellerVerhalten,
    title: 'Müller et al. (2003): Verhalten',
    caption: 'Kleiner → mittlerer → grosser Fokus: RT ≈ 545 → 615 → 680 ms, Fehler ≈ 11 → 16 → 22 %. Small vs. Medium signifikant, Medium vs. Large n. s.',
    source: 'Aufm. F. 57',
  },
  'mueller-v1': {
    nr: 31,
    src: muellerV1,
    title: 'Müller et al. (2003): Aktivierung in V1',
    caption: 'Grösserer Fokus → grössere aktivierte Fläche (≈ 240 → 460 → 960 mm²), aber schwächere BOLD-Antwort pro Ort (≈ 0,8 → 0,5 → 0,4 % Signal Change).',
    source: 'Aufm. F. 58',
  },
  'behrmann-reize': {
    nr: 32,
    src: behrmannReize,
    title: 'Behrmann, Zemel & Mozer (1998): Reize',
    caption: 'Zwei gekreuzte Balken mit «Höckern». a/d: Höcker auf einem Objekt (Abstand 2,9 cm); b/e: auf zwei Objekten (2,0 cm). Links gleich viele, rechts verschieden viele Höcker.',
    source: 'Aufm. F. 59',
  },
  'behrmann-rt': {
    nr: 33,
    src: behrmannRt,
    title: 'Behrmann et al. (1998): Reaktionszeiten',
    caption: 'Hellrot = ein Objekt, blau = zwei Objekte. «gleich» 702 vs. 734 ms, «verschieden» 750 vs. 775 ms → Objektvorteil ≈ 25–30 ms trotz grösserem Abstand.',
    source: 'Aufm. F. 60',
  },
  ocraven: {
    nr: 34,
    src: ocraven,
    title: "O'Craven, Downing & Kanwisher (1999): Ergebnisse",
    caption:
      'Aktivierung von FFA, PPA und MT/MST je nach beachtetem Attribut (Face, House, Motion) und bewegtem Objekt. Beachtetes Attribut → sein Areal stärker; bei beachteter Bewegung wird auch das Areal des bewegten Objekts mitverstärkt (FFA 2,0 vs. 1,4).',
    source: 'Aufm. F. 64',
  },
  /* ── Aufmerksamkeit Teil 4 (F. 65–73) ── */
  'shiffrin-schneider': {
    nr: 35,
    src: shiffrin,
    title: 'Shiffrin & Schneider (1977): Automatisierung',
    caption: 'Leistung in der Doppelaufgabe (Ziffern behalten + schnelle Bildfolge absuchen) über die Durchgänge: von ≈ 57 % auf ≈ 90 % → «Automatisierung».',
    source: 'Aufm. F. 66',
  },
  strayer: {
    nr: 36,
    src: strayer,
    title: 'Strayer & Johnston (2001): Fahren und Telefonieren',
    caption: '(a) Anteil übersehener roter Ampeln ≈ 0,03 → 0,07, (b) Reaktionszeit ≈ 530 → 585 ms – ohne vs. mit Handy.',
    source: 'Aufm. F. 67',
  },
  mot: {
    nr: 37,
    src: mot,
    title: 'Multiple Object Tracking (MOT)',
    caption: '(a) Ziele kurz rot markiert → (b) alle schwarz und in Bewegung → (c) Stopp, Abfrage. Grafik: «Speed limit» sinkt mit der Zahl der Ziele (1 Ziel ≈ 16 °/s, 4 ≈ 6 °/s, 8 < 1 °/s).',
    source: 'Aufm. F. 68',
  },
  'gb-action': {
    nr: 38,
    src: gbAction,
    title: 'Green & Bavelier (2006): Action-Gruppe',
    caption: 'MOT-Leistung (Anteil korrekt) nach Anzahl Kreise; Vortest (gefüllt) vs. Nachtest (offen) nach 30 h Action-Videospiel (N = 16). Signifikant besser bei 4 und 6 Kreisen (**).',
    source: 'Aufm. F. 70',
  },
  'gb-tetris': {
    nr: 39,
    src: gbTetris,
    title: 'Green & Bavelier (2006): Tetris-Kontrollgruppe',
    caption: 'Vor- und Nachtest praktisch gleich → Testwiederholung bzw. Videospielen allgemein erklären den Effekt nicht.',
    source: 'Aufm. F. 71',
  },
  bewusstsein: {
    nr: 40,
    src: bewusstsein,
    title: 'Aufmerksamkeit und Bewusstsein',
    caption: 'Inputs sind beachtet oder nicht beachtet. Beachtetes kann bewusst (berichtbar) oder unbewusst sein; nicht Beachtetes bleibt unbewusst und zeigt sich höchstens im Priming.',
    source: 'Aufm. F. 72',
  },
  /* ── Gedächtnis Teil 1 (F. 1–27) ── */
  mehrspeicher: {
    nr: 41,
    src: mehrspeicher,
    title: 'Mehrspeichermodell (Atkinson & Shiffrin, 1968)',
    caption: 'Input → sensorisches Gedächtnis (Verlust: Zerfall) → Aufmerksamkeit → KZG (Verlust: Displacement; Wiederholen hält) ⇄ LZG (Speicherung/Abruf; Verlust: Interferenz?).',
    source: 'Gedächtnis F. 4',
  },
  sperling: {
    nr: 42,
    src: sperling,
    title: 'Sperling (1960): Dauer des sensorischen Gedächtnisses',
    caption: 'Verfügbare Buchstaben (%) nach Verzögerung des Tons: ≈ 82 % bei 0 s → ≈ 60 % bei 0,1 s → ≈ 51 % bei 0,3 s → ≈ 40 % bei 1 s. Quadrat = Ganzbericht (≈ 36 %).',
    source: 'Gedächtnis F. 8',
  },
  'chase-simon': {
    nr: 43,
    src: chaseSimon,
    title: 'Chase & Simon (1973): Schach',
    caption: 'Korrekt platzierte Figuren über die Durchgänge; Profis (orange) vs. Anfänger (blau), echte Stellungen (durchgezogen) vs. Zufallsstellungen (gestrichelt). Vorteil nur bei echten Stellungen.',
    source: 'Gedächtnis F. 12',
  },
  'serielle-position': {
    nr: 44,
    src: seriellePosition,
    title: 'Serielle Positionskurve',
    caption: '10- und 20-Wort-Listen; unmittelbare Wiedergabe (durchgezogen) mit Primacy und Recency (U-Form), verzögerte Wiedergabe (gestrichelt) nur noch mit Primacy.',
    source: 'Gedächtnis F. 17',
  },
  ebbinghaus: {
    nr: 45,
    src: ebbinghaus,
    title: 'Ebbinghaus: Ersparnis beim Wiedererlernen',
    caption: 'Je öfter die Liste am 1. Tag wiederholt wurde (8 → 64), desto weniger Zeit brauchte das Wiedererlernen am 2. Tag (≈ 20 → 7 min).',
    source: 'Gedächtnis F. 18',
  },
  'craik-tulving': {
    nr: 46,
    src: craikTulving,
    title: 'Craik & Tulving (1975): Verarbeitungstiefe',
    caption: 'Erinnerte Wörter je Verarbeitungsebene; schwarz = 1, weiss = 2 Darbietungen. Aussehen ≈ 10/17 %, Klang ≈ 14/30 %, Bedeutung ≈ 29/68 %.',
    source: 'Gedächtnis F. 27',
  },
  'godden-baddeley': {
    nr: 47,
    src: goddenBaddeley,
    title: 'Godden & Baddeley (1975): Lernen an Land / unter Wasser',
    caption: 'Ø reproduzierte Wörter nach Lern- und Reproduktionsort: Land→Land 13,5 vs. Land→Wasser 8,6; Wasser→Wasser 11,4 vs. Wasser→Land 8,4. Gekreuztes Muster = Interaktion: Die Passung zählt.',
    source: 'Gedächtnis F. 29',
  },
  'eich-metcalfe': {
    nr: 48,
    src: eichMetcalfe,
    title: 'Eich & Metcalfe (1989): zustandsabhängiges Lernen',
    caption: 'Anteil reproduzierter Wörter nach Stimmung bei Enkodierung und Reproduktion (Achse «in %», Werte = Anteile): glücklich→glücklich 0,32, traurig→traurig 0,27, bei Wechsel je 0,17.',
    source: 'Gedächtnis F. 30',
  },
  'baddeley-hitch': {
    nr: 49,
    src: baddeleyHitch,
    title: 'Baddeley & Hitch (1974): Mehrfachtätigkeitsaufgabe',
    caption: 'Lösungszeit (weiss, linke Achse) steigt mit der Zahl zu behaltender Zahlen nur leicht (≈ 2,1 → 2,9 s); Fehler (schwarz, rechte Achse) bleiben bei ≈ 2–4 % ohne Trend.',
    source: 'Gedächtnis F. 33',
  },
  'arbeitsgedaechtnis': {
    nr: 50,
    src: arbeitsgedaechtnis,
    title: 'Arbeitsgedächtnis: 3-Komponenten-Modell',
    caption: 'Zentrale Exekutive steuert phonologische Schleife und visuell-räumlichen Notizblock. «LFXPVBG» behalten = Speichern; zusätzlich alphabetisch ordnen = Manipulation (zentrale Exekutive).',
    source: 'Gedächtnis F. 34',
  },
  'luck-vogel': {
    nr: 51,
    src: luckVogel,
    title: 'Luck & Vogel (1997): Change Detection',
    caption: 'Oben: Quadrate 100 ms → 900 ms Pause → Testdisplay 2000 ms (gleich oder verschieden?). Unten: % korrekt nach Anzahl Quadrate – bis 3 fast perfekt, danach Abfall → oberes Limit ≈ 4 Items.',
    source: 'Gedächtnis F. 37',
  },
  'popcorn': {
    nr: 52,
    src: popcorn,
    title: 'Popcorn-Studie (Topolinski et al., 2013)',
    caption: 'Wahrscheinlichkeit, die beworbene Option zu wählen: weiss = Kontrolle (Zuckerwürfel) meist > 0,5, schwarz = orale Interferenz (Popcorn/Kaugummi) < 0,5.',
    source: 'Gedächtnis F. 39',
  },
  'vergessenskurve': {
    nr: 53,
    src: vergessenskurve,
    title: 'Ebbinghaus (1885): Vergessenskurve',
    caption: 'Ersparnis in % nach dem Behaltensintervall: Absturz in den ersten Stunden auf ≈ 35–40 %, danach sehr flach bis ≈ 25 % nach 31 Tagen.',
    source: 'Gedächtnis F. 40',
  },
  'interferenz-richtung': {
    nr: 54,
    src: interferenzRichtung,
    title: 'Proaktive und retroaktive Interferenz',
    caption: 'Proaktiv: früher gelerntes A stört neues B. Retroaktiv: später gelerntes B stört altes A.',
    source: 'Gedächtnis F. 42',
  },
  'jenkins-dallenbach': {
    nr: 55,
    src: jenkinsDallenbach,
    title: 'Jenkins & Dallenbach (1924): Schlaf vs. Wachsein',
    caption: 'Erinnerte Silben nach 1–8 Std.: nach Schlaf ab 2 Std. stabil (≈ 5,5), im Wachzustand weiter abfallend (≈ 0,5–1,5 nach 8 Std.) → retroaktive Interferenz.',
    source: 'Gedächtnis F. 44',
  },
  'wickens': {
    nr: 56,
    src: wickens,
    title: 'Wickens et al. (1976): Release from PI',
    caption: '% korrekt über die Durchgänge: Abfall mit gleicher Kategorie (Obst), Erholung im Wechseldurchgang – am stärksten bei Berufen, kaum bei Gemüse.',
    source: 'Gedächtnis F. 46',
  },
};
