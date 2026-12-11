import type { ExplainPrompt } from '../../../learn/types';

/**
 * «Aktiv erklären»: Statistik-Konzepte in eigenen Worten erklären und interpretieren (Open-Book-Prüfung prüft Anwenden).
 */
export const explain: ExplainPrompt[] = [
  {
    id: 'x-skalenniveau',
    ch: 'grundlagen',
    q: 'Erkläre, warum das Skalenniveau bestimmt, welche Kennwerte sinnvoll sind, mit je einem Beispiel für Nominal-, Ordinal- und Intervallskala.',
    points: [
      '**Nominal**: nur gleich/ungleich (Wohnkanton) → **Modus**, Häufigkeiten',
      '**Ordinal**: Rangordnung, Abstände unbekannt (Schulnoten als Ränge, Schmerzstufen) → **Median**, Quartile',
      '**Intervall**: gleiche Abstände, kein natürlicher Nullpunkt (IQ) → **Mittelwert, s**; Verhältnisse unzulässig',
      'Höhere Skalen erlauben **alle** Kennwerte der tieferen',
    ],
    model:
      'Das Skalenniveau legt fest, welche Rechenoperationen mit den Zahlen sinnvoll sind. Bei Nominaldaten wie dem Wohnkanton kann man nur zählen und den Modus angeben, ein Mittelwert der Codes wäre unsinnig. Bei Ordinaldaten wie Schmerzstufen ist die Reihenfolge bedeutsam, nicht aber die Abstände, darum passen Median und Quartile. Bei Intervalldaten wie dem IQ sind die Abstände gleich, sodass Mittelwert und Standardabweichung sinnvoll sind, Verhältnisaussagen aber nicht.',
  },
  {
    id: 'x-mittel-median',
    ch: ['lage', 'streuung'],
    q: 'Erkläre, wann der Median aussagekräftiger ist als das arithmetische Mittel und was das Verhältnis der beiden über die Schiefe verrät.',
    points: [
      'Mittel ist **ausreisserempfindlich**, Median **robust**',
      'Bei **schiefen** Verteilungen oder Ausreissern (Einkommen) Median berichten',
      'Mittel > Median → **rechtsschief** (lange Seite rechts), z. B. Reaktionszeiten',
      'Mittel < Median → linksschief',
    ],
    model:
      'Das arithmetische Mittel berücksichtigt jeden Wert mit seiner Grösse, darum ziehen Ausreisser es stark in ihre Richtung. Der Median ist der mittlere Wert und davon kaum betroffen. Verdient eine Person in einer kleinen Gruppe extrem viel, beschreibt der Median das typische Einkommen besser. Liegt das Mittel über dem Median, zieht ein langer rechter Ausläufer es nach oben, die Verteilung ist rechtsschief, wie es bei Reaktionszeiten typisch ist.',
  },
  {
    id: 'x-streuung',
    ch: 'streuung',
    q: 'Erkläre, warum man neben dem Mittelwert immer eine Streuung berichten sollte, an zwei Kursen mit gleichem Mittelwert.',
    points: [
      'Gleicher Mittelwert kann sehr **unterschiedliche Verteilungen** bedeuten',
      '**Standardabweichung**: durchschnittliche Abweichung vom Mittelwert (in Einheiten der Variable)',
      'Kleines s → Werte **nahe beieinander**; grosses s → **heterogen** / polarisiert',
      'Bei Ordinaldaten: **Interquartilsabstand** statt s',
    ],
    model:
      'Zwei Kurse können beide im Mittel 3 Punkte erreichen und trotzdem ganz verschieden sein. Hat Kurs A eine kleine Standardabweichung, liegen fast alle nahe bei 3. Hat Kurs B eine grosse, gibt es viele sehr tiefe und sehr hohe Werte, die Gruppe ist also heterogen oder polarisiert. Erst die Streuung zeigt, wie gut der Mittelwert die einzelnen Personen beschreibt. Bei Ordinaldaten nimmt man dafür den Interquartilsabstand.',
  },
  {
    id: 'x-korrelation',
    ch: 'korrelation',
    q: 'Erkläre, was ein Korrelationskoeffizient r aussagt und was er nicht aussagt.',
    points: [
      'r beschreibt **Richtung** (Vorzeichen) und **Stärke** (Betrag) eines **linearen** Zusammenhangs',
      'r = 0 heisst nur «**kein linearer**» Zusammenhang, ein kurvilinearer ist möglich → **Streudiagramm** prüfen',
      'Keine **Kausalität** (Drittvariablen, Richtung unklar)',
      'Verzerrt durch **eingeschränkte Varianz** oder vermischte **Teilgruppen**',
    ],
    model:
      'Der Korrelationskoeffizient zeigt mit dem Vorzeichen die Richtung und mit dem Betrag die Stärke eines linearen Zusammenhangs. Er erfasst aber nur lineare Muster: Ein umgekehrtes U kann r nahe null ergeben, obwohl ein starker Zusammenhang besteht, darum muss man das Streudiagramm anschauen. r sagt nichts über Ursache und Wirkung, und es kann durch eingeschränkte Varianz, etwa an einer Elite-Uni, oder durch das Mischen verschiedener Gruppen stark verzerrt werden.',
  },
  {
    id: 'x-partial',
    ch: 'korrelation',
    q: 'Erkläre, was eine Partialkorrelation leistet, am Beispiel Kirchgang, Ausländerfeindlichkeit und Alter.',
    points: [
      'Partialkorrelation: Zusammenhang zwischen x und y, wenn der Einfluss einer **Drittvariablen z herausgerechnet** wird',
      'Sinkt r stark, erklärt z einen grossen Teil des Zusammenhangs (**Scheinkorrelation** / gemeinsame Ursache)',
      'Beispiel: Ältere gehen öfter zur Kirche **und** sind ausländerfeindlicher → nach Kontrolle des Alters bleibt wenig übrig',
      'Kontrolliert nur **gemessene** Drittvariablen',
    ],
    model:
      'Eine Partialkorrelation zeigt den Zusammenhang zwischen zwei Variablen, nachdem der Einfluss einer dritten Variable aus beiden herausgerechnet wurde. Zwischen Kirchgang und Ausländerfeindlichkeit findet man einen mittleren Zusammenhang, der nach Kontrolle des Alters deutlich kleiner wird. Das spricht dafür, dass das Alter beide Variablen beeinflusst und den Zusammenhang grösstenteils erklärt. Die Methode kontrolliert aber nur Drittvariablen, die man tatsächlich gemessen hat.',
  },
  {
    id: 'x-regression-b',
    ch: 'regression',
    q: 'Erkläre, wie man die Steigung b und den Achsenabschnitt a einer einfachen Regression interpretiert, an ŷ = −0,25x + 5,1 (Note aus Handyzeit in Stunden).',
    points: [
      'b: Pro **zusätzlicher Einheit** x verändert sich ŷ **im Mittel** um b Einheiten (hier: pro Stunde Handyzeit 0,25 Notenpunkte tiefer)',
      'a: vorhergesagter Wert bei **x = 0** (hier Note 5,1 ohne Handyzeit)',
      'Vorhersage, **keine Kausalität**',
      'Interpretation nur im **Wertebereich** der Daten sinnvoll',
    ],
    model:
      'Die Steigung b gibt an, um wie viel sich der vorhergesagte Wert im Mittel ändert, wenn x um eine Einheit steigt: Pro zusätzlicher Stunde Handyzeit wird eine um 0,25 Punkte tiefere Note vorhergesagt. Der Achsenabschnitt a ist die vorhergesagte Note bei null Stunden, hier 5,1. Es handelt sich um eine Vorhersage, nicht um einen kausalen Effekt, und sie gilt nur im Bereich der beobachteten Werte.',
  },
  {
    id: 'x-r2',
    ch: 'regression',
    q: 'Erkläre, was der Determinationskoeffizient R² bedeutet und warum ein «mittlerer» Zusammenhang von r = .30 bescheidener ist, als er klingt.',
    points: [
      'R² = Anteil der **Varianz** des Kriteriums, der durch den Prädiktor **erklärt** wird',
      'In der einfachen Regression ist R² = **r²**',
      'r = .30 → R² = .09 → nur **9 %** der Unterschiede erklärt',
      '91 % der Varianz bleiben **unerklärt**',
    ],
    model:
      'R² gibt an, welcher Anteil der Unterschiede im Kriterium durch den Prädiktor erklärt wird. In der einfachen Regression ist R² gleich dem Quadrat der Korrelation. Ein Zusammenhang von r = .30 ergibt R² = .09, der Test erklärt also nur 9 % der Unterschiede in der Arbeitsleistung, der grösste Teil bleibt unerklärt. Darum klingt «mittlerer Zusammenhang» grösser, als die praktische Vorhersagekraft ist.',
  },
  {
    id: 'x-residuen',
    ch: 'regression',
    q: 'Erkläre, was Residuen sind und was ein Residuen-Plot mit deutlichem Bogen über das Regressionsmodell aussagt.',
    points: [
      'Residuum = **beobachteter minus vorhergesagter** Wert (y − ŷ)',
      'Im guten Modell streuen Residuen **unsystematisch** um null',
      'Ein **Bogen** zeigt einen **nicht linearen** Zusammenhang → Linearitätsannahme verletzt',
      'Folge: Modell anpassen (z. B. quadratischer Term, Transformation)',
    ],
    model:
      'Ein Residuum ist die Differenz zwischen dem beobachteten und dem vom Modell vorhergesagten Wert. Passt eine lineare Regression, streuen die Residuen ohne Muster um null. Zeigt der Residuen-Plot einen deutlichen Bogen, sagt das Modell systematisch in einem Bereich zu hohe und in einem anderen zu tiefe Werte vorher: Der Zusammenhang ist nicht linear. Dann sollte man das Modell anpassen, etwa mit einem quadratischen Term.',
  },
  {
    id: 'x-beta',
    ch: 'multipel',
    q: 'Erkläre, warum man in der multiplen Regression die standardisierten Beta-Gewichte und nicht die B-Gewichte vergleicht, um die Bedeutung der Prädiktoren zu beurteilen.',
    points: [
      'B hängt von der **Einheit** des Prädiktors ab (Punkte, Stunden, IQ-Punkte)',
      'Beta ist **standardisiert** (in Standardabweichungen) → **vergleichbar**',
      'Beta: Veränderung von ŷ in SD, wenn x um 1 SD steigt, **bei Konstanthalten** der anderen Prädiktoren',
      'Beispiel: IQ hat kleineres B, aber grösseres Beta → trägt mehr bei',
    ],
    model:
      'Die unstandardisierten B-Gewichte hängen von den Einheiten der Prädiktoren ab: Ein IQ-Punkt ist eine viel kleinere Einheit als ein Motivationspunkt, darum sagt ein grosses B nichts über die Wichtigkeit aus. Die Beta-Gewichte sind standardisiert und geben an, um wie viele Standardabweichungen sich die Vorhersage ändert, wenn ein Prädiktor um eine Standardabweichung steigt und die anderen konstant bleiben. Erst so lassen sich die Prädiktoren vergleichen.',
  },
  {
    id: 'x-kollinearitaet',
    ch: 'multipel',
    q: 'Erkläre, was Multikollinearität ist und warum das korrigierte R² bei wenigen Personen und mehreren Prädiktoren wichtig ist.',
    points: [
      '**Multikollinearität**: Prädiktoren korrelieren **hoch** miteinander (z. B. Verbal-IQ und Gesamt-IQ)',
      'Folge: Gewichte werden **instabil**, schwer interpretierbar, der einzelne Beitrag lässt sich kaum trennen',
      'R² **steigt mit jedem zusätzlichen Prädiktor**, auch durch Zufall',
      'Korrigiertes R² berücksichtigt **n und Anzahl Prädiktoren** → realistischere Schätzung für die Population',
    ],
    model:
      'Multikollinearität liegt vor, wenn Prädiktoren stark miteinander korrelieren. Dann überschneidet sich ihre Information, die einzelnen Gewichte werden instabil und sind kaum noch interpretierbar. R² wird mit jedem zusätzlichen Prädiktor grösser, auch wenn dieser nur Zufallsrauschen erklärt, besonders bei kleinen Stichproben. Das korrigierte R² bestraft deshalb viele Prädiktoren im Verhältnis zur Stichprobengrösse und schätzt die erklärte Varianz in der Population realistischer.',
  },
];
