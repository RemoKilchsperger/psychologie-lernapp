import type { ExplainPrompt } from '../../../learn/types';

/**
 * «Aktiv erklären»: Methodenbegriffe in eigenen Worten erklären und auf ein Beispiel anwenden.
 */
export const explain: ExplainPrompt[] = [
  {
    id: 'x-hypothese',
    ch: 'hypothesen',
    q: 'Erkläre, was eine wissenschaftliche Hypothese ausmacht, und formuliere eine eigene, die alle Kriterien erfüllt.',
    points: [
      '**Allgemeingültig** (über den Einzelfall hinaus)',
      '**Konditionalsatz** (Wenn-dann / Je-desto) mindestens implizit',
      '**Falsifizierbar**: es gibt denkbare Ergebnisse, die sie widerlegen',
      '**Empirisch prüfbar**, Begriffe sind messbar; passendes eigenes Beispiel',
    ],
    model:
      'Eine wissenschaftliche Hypothese ist eine allgemeine Aussage, die über den Einzelfall hinaus gilt, mindestens implizit als Wenn-dann- oder Je-desto-Satz formuliert ist und an der Erfahrung scheitern kann. Ihre Begriffe müssen sich messen lassen. Ein Beispiel: «Je mehr Stunden Studierende pro Woche schlafen, desto besser ist ihre Konzentrationsleistung.» Eine Aussage wie «Sport verbessert, verschlechtert oder ändert den Schlaf nicht» ist dagegen nicht falsifizierbar.',
  },
  {
    id: 'x-sach-stat',
    ch: 'hypothesen',
    q: 'Erkläre den Weg von einer Sachhypothese zum statistischen Hypothesenpaar an einem eigenen Beispiel.',
    points: [
      'Sachhypothese: inhaltliche Vermutung in Worten',
      '**H1** bildet die Sachhypothese mit **Populationsparametern** (µ, ρ) ab',
      '**H0** verneint sie und enthält die **Gleichheit**',
      'Gerichtete Hypothese → **einseitig** (≤ / >), ungerichtete → zweiseitig (= / ≠)',
    ],
    model:
      'Die Sachhypothese «Personen mit Haustier sind weniger einsam» wird zuerst in Populationsparameter übersetzt. Die H1 übernimmt die vermutete Richtung: µ mit Haustier < µ ohne Haustier. Die H0 verneint sie inklusive Gleichheit: µ mit ≥ µ ohne. Weil die Sachhypothese eine Richtung nennt, wird einseitig getestet, und man verwendet griechische Populationswerte, nicht Stichprobenmittelwerte.',
  },
  {
    id: 'x-operationalisierung',
    ch: 'messen',
    q: 'Erkläre, was Operationalisierung bedeutet und warum zwei Studien zum selben Konstrukt zu gegensätzlichen Ergebnissen kommen können.',
    points: [
      'Operationalisierung: Festlegen, **wie** ein theoretisches Konstrukt **gemessen** wird',
      'Ein Konstrukt (z. B. «Lernen») kann ganz **unterschiedlich** operationalisiert werden',
      'Verschiedene Operationalisierungen erfassen **verschiedene Aspekte** → widersprüchliche Ergebnisse möglich',
      'Darum Operationalisierung immer **prüfen**, bevor man Studien vergleicht',
    ],
    model:
      'Operationalisieren heisst festlegen, mit welchen beobachtbaren Messungen ein theoretischer Begriff erfasst wird. Dasselbe Konstrukt kann sehr verschieden gemessen werden: «Lernen» etwa als Konditionierbarkeit oder als Leistung in einer Prüfung. Dann misst man eigentlich unterschiedliche Dinge, und Studien können gegensätzliche Zusammenhänge finden, etwa zwischen Ängstlichkeit und Lernen. Bevor man Studien vergleicht, muss man darum prüfen, wie sie ihre Variablen gemessen haben.',
  },
  {
    id: 'x-reliab-valid',
    ch: 'messen',
    q: 'Erkläre den Unterschied zwischen Reliabilität und Validität an einem Beispiel, bei dem die eine gegeben ist, die andere nicht.',
    points: [
      '**Reliabilität**: Genauigkeit / Zuverlässigkeit, gleiche Messung → gleiches Ergebnis',
      '**Validität**: misst das Instrument, was es messen **soll**?',
      'Beispiel: Waage zeigt immer exakt gleich, aber **3 kg zu wenig** → reliabel, nicht valide',
      'Reliabilität ist **notwendig, aber nicht hinreichend** für Validität',
    ],
    model:
      'Reliabilität bedeutet, dass ein Instrument zuverlässig misst, also bei wiederholter Messung dasselbe Ergebnis liefert. Validität bedeutet, dass es tatsächlich das misst, was es messen soll. Eine Waage, die bei derselben Person immer genau gleich viel anzeigt, aber stets 3 kg zu wenig, ist reliabel, aber nicht valide. Ohne Reliabilität ist keine Validität möglich, Reliabilität allein garantiert sie aber nicht.',
  },
  {
    id: 'x-experiment-quasi',
    ch: 'untersuchungsarten',
    q: 'Erkläre den Unterschied zwischen Experiment, Quasi-Experiment und korrelativer Studie und was das für kausale Schlüsse bedeutet.',
    points: [
      'Experiment: UV wird **aktiv variiert** und Personen werden **zufällig** zugeteilt (Randomisierung)',
      'Quasi-Experiment: UV variiert, aber **keine Randomisierung** (z. B. bestehende Gruppen, Spitäler)',
      'Korrelative Studie: Variablen werden nur **gemessen**',
      'Nur das Experiment erlaubt einen sicheren **Kausalschluss**; sonst Störvariablen möglich',
    ],
    model:
      'Im Experiment variiert die Forscherin die unabhängige Variable selbst und teilt die Personen zufällig den Bedingungen zu. Dadurch verteilen sich Störvariablen gleichmässig und Unterschiede lassen sich kausal auf die UV zurückführen. Beim Quasi-Experiment fehlt die Zufallszuteilung, etwa wenn zwei bestehende Spitäler verglichen werden, darum bleiben Gruppenunterschiede als Alternativerklärung. Korrelative Studien messen Variablen nur und erlauben keinen Kausalschluss.',
  },
  {
    id: 'x-validitaeten',
    ch: ['untersuchungsarten', 'design'],
    q: 'Erkläre interne und externe Validität und warum sie oft in einem Spannungsverhältnis stehen.',
    points: [
      '**Interne Validität**: Unterschiede in der AV sind **eindeutig** auf die UV zurückzuführen',
      '**Externe Validität**: Ergebnisse lassen sich auf andere **Personen, Situationen, Zeiten** verallgemeinern',
      'Labor: viel **Kontrolle** → hohe interne, oft geringere externe Validität',
      'Feld: **natürlich** → höhere externe, aber weniger Kontrolle',
    ],
    model:
      'Interne Validität liegt vor, wenn sich ein Effekt eindeutig auf die unabhängige Variable zurückführen lässt. Externe Validität bedeutet, dass das Ergebnis auch für andere Personen, Situationen und Zeitpunkte gilt. Im Labor kann man Störvariablen gut kontrollieren, was die interne Validität erhöht, die künstliche Situation schränkt aber die Übertragbarkeit ein. Im Feld ist es umgekehrt, darum muss man je nach Fragestellung abwägen.',
  },
  {
    id: 'x-kontrollgruppe',
    ch: 'design',
    q: 'Erkläre, warum ein Vorher-Nachher-Design ohne Kontrollgruppe (O X O) kaum kausale Schlüsse erlaubt, und was eine Kontrollgruppe leistet.',
    points: [
      'Zwischen den Messungen können andere Dinge passieren: **Zwischengeschehen** (Geschichte), **Reifung**',
      'Weitere Gefahren: **Testeffekte**, Regression zur Mitte',
      'Eine **Kontrollgruppe** erlebt alles ausser der Intervention',
      'Der **Unterschied** in der Veränderung zwischen den Gruppen zeigt den Effekt',
    ],
    model:
      'Misst man nur vor und nach einer Intervention, kann eine Veränderung viele Ursachen haben: Ereignisse in der Zwischenzeit, etwa die Pensionierung eines unbeliebten Chefs, natürliche Reifung, Gewöhnung an den Test oder Regression zur Mitte. Eine Kontrollgruppe erlebt dieselben Einflüsse, nur ohne Intervention. Der Effekt zeigt sich dann im Unterschied der Veränderungen zwischen den beiden Gruppen.',
  },
  {
    id: 'x-drittvariable',
    ch: 'design',
    q: 'Erkläre an einem eigenen Beispiel, warum eine Korrelation keinen Kausalschluss erlaubt, und nenne die drei Kausalitätskriterien.',
    points: [
      'Korrelation kann durch eine **Drittvariable** entstehen (Glace und Badeunfälle ← Temperatur)',
      'Auch die **Richtung** ist unklar (umgekehrte Kausalität)',
      'Kriterien: **Kovariation**, **zeitliche Reihenfolge** (Ursache vor Wirkung), **Ausschluss von Alternativerklärungen**',
      'Querschnittsstudien erfüllen meist nur die Kovariation',
    ],
    model:
      'Im Sommer steigen Glacéverkäufe und Badeunfälle gemeinsam, doch weder verursacht das eine das andere: Die Drittvariable Temperatur treibt beide an. Für einen Kausalschluss braucht es drei Dinge: Die Variablen müssen kovariieren, die Ursache muss zeitlich vor der Wirkung liegen, und Alternativerklärungen müssen ausgeschlossen sein. Eine Querschnittsbefragung zeigt meist nur die Kovariation.',
  },
  {
    id: 'x-stichproben',
    ch: 'stichproben',
    q: 'Erkläre, warum eine riesige, aber selbst ausgewählte Stichprobe (z. B. 25 000 Leserantworten) weniger aussagekräftig sein kann als eine kleine Zufallsstichprobe.',
    points: [
      '**Repräsentativität** hängt vom **Auswahlverfahren** ab, nicht von der Grösse',
      '**Selbstselektion**: Wer antwortet, unterscheidet sich systematisch (z. B. stark Unzufriedene)',
      'Eine **Zufallsstichprobe** gibt allen die gleiche Chance → unverzerrte Schätzung',
      'Grösse verringert nur den **Zufallsfehler**, nicht den systematischen Fehler',
    ],
    model:
      'Ob eine Stichprobe die Population gut abbildet, hängt vom Auswahlverfahren ab, nicht von der Anzahl Personen. Bei einer Leserumfrage wählen sich die Teilnehmenden selbst aus, oft antworten besonders Engagierte oder Verärgerte, das Ergebnis ist also systematisch verzerrt. Eine grosse Stichprobe verringert nur den Zufallsfehler, nicht diese Verzerrung. Eine kleine echte Zufallsstichprobe gibt allen die gleiche Chance und liefert darum die verlässlichere Schätzung.',
  },
  {
    id: 'x-interaktion',
    ch: 'faktoriell',
    q: 'Erkläre, was ein Interaktionseffekt in einem faktoriellen Design ist, an einem eigenen Beispiel.',
    points: [
      'Faktorielles Design: **zwei oder mehr UVs** werden kombiniert (z. B. 2 × 2)',
      '**Haupteffekt**: Wirkung einer UV gemittelt über die Stufen der anderen',
      '**Interaktion**: Die Wirkung einer UV **hängt von der Stufe der anderen UV ab**',
      'Grafisch: **nicht parallele** Linien',
    ],
    model:
      'In einem faktoriellen Design werden mehrere unabhängige Variablen gleichzeitig variiert. Ein Haupteffekt beschreibt die Wirkung einer UV im Durchschnitt über alle Stufen der anderen. Eine Interaktion liegt vor, wenn die Wirkung einer UV davon abhängt, auf welcher Stufe die andere UV liegt. Beispiel: Ein Lernvideo hilft Anfänger:innen stark, Fortgeschrittenen gar nicht. Im Diagramm zeigt sich das an nicht parallelen Linien.',
  },
  {
    id: 'x-within',
    ch: ['faktoriell', 'stoervariablen'],
    q: 'Erkläre Vor- und Nachteile eines Within-Designs und wie man Reihenfolgeeffekte kontrolliert.',
    points: [
      'Within: **dieselben Personen** durchlaufen alle Bedingungen',
      'Vorteil: **weniger Personen** nötig, Personenunterschiede kontrolliert (höhere Teststärke)',
      'Nachteil: **Reihenfolge-/Übertragungseffekte** (Übung, Ermüdung, Carry-over)',
      'Kontrolle durch **Ausbalancieren** der Reihenfolge (z. B. AB / BA)',
    ],
    model:
      'Im Within-Design bearbeitet jede Person alle Bedingungen. Das spart Versuchspersonen und kontrolliert Unterschiede zwischen Personen, weil jede ihre eigene Vergleichsbasis ist. Dafür können Reihenfolgeeffekte auftreten: Übung, Ermüdung oder Nachwirkungen einer Bedingung beeinflussen die nächste. Man kontrolliert sie, indem man die Reihenfolge ausbalanciert, also die Hälfte zuerst A und dann B, die andere Hälfte umgekehrt bearbeiten lässt.',
  },
  {
    id: 'x-stoervariablen',
    ch: 'stoervariablen',
    q: 'Erkläre die wichtigsten Techniken zur Kontrolle von Störvariablen und wann Randomisierung den anderen überlegen ist.',
    points: [
      '**Eliminieren** (Störvariable ausschalten) und **Konstanthalten** (gleich für alle, z. B. nur 30- bis 35-Jährige → geringere Generalisierbarkeit)',
      '**Parallelisieren / Matching** nach bekannten Störvariablen',
      '**Randomisierung**: verteilt auch **unbekannte** Störvariablen gleichmässig',
      'Darum ist Randomisierung die stärkste Technik; «nach Gefühl» zuteilen ist keine',
    ],
    model:
      'Störvariablen kann man eliminieren, etwa Lärm ausschalten, oder konstant halten, etwa nur eine Altersgruppe untersuchen, was aber die Generalisierbarkeit einschränkt. Bekannte Störvariablen wie Vorwissen lassen sich durch Parallelisieren auf die Gruppen verteilen. Randomisierung ist am stärksten, weil sie auch unbekannte Störvariablen im Mittel gleichmässig auf die Bedingungen verteilt. Eine Zuteilung «nach Gefühl» ist dagegen keine Randomisierung und kann systematische Fehler erzeugen.',
  },
  {
    id: 'x-ethik-taeuschung',
    ch: 'ethik',
    q: 'Erkläre, unter welchen Bedingungen Täuschung in einer Studie ethisch vertretbar ist und was danach geschehen muss.',
    points: [
      'Nur wenn die Fragestellung **ohne Täuschung nicht untersuchbar** ist und der **Nutzen** überwiegt',
      'Kein ernsthafter **Schaden**, Teilnahme **freiwillig**, jederzeit **abbrechbar**',
      '**Debriefing**: wahren Zweck und Grund der Täuschung erklären',
      'Möglichkeit, die eigenen **Daten zurückzuziehen**',
    ],
    model:
      'Täuschung ist nur vertretbar, wenn sich die Frage anders nicht untersuchen lässt, der erwartete Erkenntnisgewinn die Belastung rechtfertigt und den Teilnehmenden kein ernsthafter Schaden droht. Die Teilnahme muss freiwillig sein und jederzeit abgebrochen werden können. Nach der Studie folgt ein Debriefing, in dem der wahre Zweck und der Grund für die Täuschung erklärt werden, und die Teilnehmenden dürfen ihre Daten zurückziehen.',
  },
];
