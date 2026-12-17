import type { ExplainPrompt } from '../../../learn/types';

/**
 * «Aktiv erklären»: offene Aufträge, die Theorien mit Studien verknüpfen (keine Studienwerte).
 * Kernpunkte = woran man eine gute Erklärung erkennt.
 */
export const explain: ExplainPrompt[] = [
  {
    id: 'x-donders',
    ch: 'einfuehrung',
    q: 'Erkläre in 3 Sätzen, wie Donders mit der Subtraktionsmethode einen unsichtbaren geistigen Prozess messbar macht.',
    points: [
      'Zwei Aufgaben, die sich nur in **einem** zusätzlichen Verarbeitungsschritt unterscheiden (z. B. einfache Reaktion vs. Wahlreaktion)',
      'Differenz der **Reaktionszeiten** = Dauer dieses eingeschobenen Schritts',
      'Grundidee der Kognitionspsychologie: Geistiges ist nicht direkt beobachtbar, aber über Verhalten **erschliessbar**',
    ],
    model:
      'Donders liess Personen eine einfache Reaktionsaufgabe und eine Wahlreaktionsaufgabe lösen, die sich nur durch den zusätzlichen Schritt «Entscheiden» unterscheiden. Die Differenz der Reaktionszeiten zeigt, wie lange dieser Schritt dauert. Damit zeigt er, dass man geistige Prozesse zwar nicht sehen, aber aus Verhalten erschliessen kann.',
    hint: 'Was ist bei einer Wahlreaktion anders als bei einer einfachen Reaktion?',
  },
  {
    id: 'x-sternberg',
    ch: 'einfuehrung',
    q: 'Erkläre, woran Sternberg (1966) erkannte, dass wir das Kurzzeitgedächtnis erschöpfend und nicht selbstabbrechend durchsuchen.',
    points: [
      'Aufgabe: Ist ein Testitem in der gerade gelernten **Menge** enthalten? Mengengrösse wird variiert',
      'RT steigt **linear** mit der Mengengrösse → Items werden **seriell** verglichen',
      'Steigung bei **Treffern und Nieten gleich**',
      'Selbstabbrechend hätte bei Treffern eine flachere Steigung ergeben (man hört früher auf) → also **erschöpfend**',
    ],
    model:
      'Personen lernten kurze Ziffernmengen und entschieden dann, ob eine Testziffer dazugehört. Die Reaktionszeit stieg linear mit der Grösse der Menge, also wird Item für Item verglichen. Entscheidend ist, dass die Steigung bei Ja- und Nein-Antworten gleich war: Bei einer selbstabbrechenden Suche müssten Ja-Antworten im Schnitt schneller werden, weil man beim Fund aufhört. Also wird immer die ganze Menge durchsucht.',
    hint: 'Vergleiche die Vorhersage für Ja- und für Nein-Antworten.',
  },
  {
    id: 'x-searle',
    ch: 'einfuehrung',
    q: 'Erkläre mit Searles «Chinesischem Zimmer», wo die Computermetapher des Geistes an ihre Grenze kommt.',
    points: [
      'Computermetapher: Denken = **Informationsverarbeitung** / Symbolmanipulation nach Regeln',
      'Im Zimmer werden chinesische Zeichen nach einem Regelbuch korrekt beantwortet, **ohne Chinesisch zu verstehen**',
      'Korrektes Verhalten (Syntax) ist nicht dasselbe wie **Verstehen / Bedeutung** (Semantik)',
    ],
    model:
      'Die Computermetapher beschreibt Denken als regelgeleitete Verarbeitung von Symbolen. Searle stellt sich eine Person vor, die mit einem Regelbuch chinesische Fragen perfekt beantwortet, ohne ein Wort Chinesisch zu verstehen. Von aussen wirkt das intelligent, innen fehlt aber jede Bedeutung. Damit zeigt er, dass Symbolmanipulation allein kein Verstehen erklärt.',
  },
  {
    id: 'x-milner-goodale',
    ch: 'wahrnehmung',
    q: 'Erkläre, welche Theorie Milner & Goodale aufstellten und wie Patientin D. F. sie stützt.',
    points: [
      'Zwei Pfade: **ventral** («Was», Erkennen) und **dorsal** («Wie», Handlungssteuerung)',
      'D. F. (Schädigung ventral) kann Orientierung eines Schlitzes **nicht angeben**',
      '… kann aber einen Brief **richtig einwerfen** (Handlung intakt)',
      'Erkennen und Handeln sind dissoziierbar → getrennte Systeme',
    ],
    model:
      'Milner & Goodale unterscheiden einen ventralen Pfad, der Objekte erkennt («Was»), und einen dorsalen Pfad, der Handlungen steuert («Wie»). Patientin D. F. hatte eine Schädigung im ventralen Pfad: Sie konnte nicht sagen oder zeigen, wie ein Schlitz ausgerichtet ist. Trotzdem konnte sie einen Brief korrekt hineinstecken. Erkennen und Handeln lassen sich also trennen, was für zwei getrennte Systeme spricht.',
    hint: 'Was konnte D. F., und was konnte sie nicht?',
  },
  {
    id: 'x-hubel-merkmal',
    ch: 'wahrnehmung',
    q: 'Erkläre, warum die Befunde von Hubel & Wiesel die Merkmalstheorien der Objekterkennung stützen.',
    points: [
      'Hubel & Wiesel fanden Neurone im visuellen Kortex, die auf **bestimmte Merkmale** reagieren (z. B. Linien einer Orientierung)',
      'Merkmalstheorien: Objekte werden aus **elementaren Merkmalen** zusammengesetzt erkannt (z. B. Pandämonium von Selfridge)',
      'Es gibt also eine **neuronale Grundlage** für Merkmalsdetektoren',
    ],
    model:
      'Hubel & Wiesel zeigten, dass einzelne Neurone im visuellen Kortex gezielt auf bestimmte Merkmale wie Linien einer bestimmten Orientierung reagieren. Merkmalstheorien, etwa Selfridges Pandämonium, nehmen an, dass wir Objekte erkennen, indem wir zuerst einfache Merkmale analysieren und dann zusammensetzen. Die Merkmalsdetektoren liefern dafür eine neuronale Grundlage.',
  },
  {
    id: 'x-rbc',
    ch: 'wahrnehmung',
    q: 'Erkläre die Grundidee von Biedermans Recognition-by-Components-Theorie und was Studien mit unvollständigen Objektbildern dazu zeigen.',
    points: [
      'Objekte bestehen aus einfachen 3D-Grundkörpern, den **Geonen**',
      'Geone sind aus vielen **Blickwinkeln** erkennbar → Erkennung ist blickwinkelunabhängig',
      'Schon **wenige Geone** reichen oft, um ein Objekt zu erkennen',
      'Bleiben die **Verbindungsstellen** der Geone erhalten, wird das Objekt erkannt; fehlen sie, gelingt es kaum',
    ],
    model:
      'Nach Biederman erkennen wir Objekte, indem wir sie in wenige einfache dreidimensionale Grundkörper zerlegen, die Geone. Geone sehen aus fast jedem Blickwinkel gleich aus, darum erkennen wir Objekte auch aus ungewohnten Ansichten. Studien mit unvollständigen Bildern zeigen, dass wenige Geone genügen und dass ein Objekt erkennbar bleibt, solange die Stellen erhalten sind, an denen die Geone verbunden sind.',
  },
  {
    id: 'x-topdown-szenen',
    ch: 'wahrnehmung',
    q: 'Erkläre an Biederman, Glass & Stacy (1973), warum Objekterkennung nicht nur bottom-up abläuft.',
    points: [
      'Bottom-up = von den Reizmerkmalen aus; top-down = Wissen und **Erwartungen** fliessen ein',
      'Objekte in **geordneten** Szenen werden besser erkannt als in **durcheinandergewürfelten** Szenen',
      'Die Reizmerkmale des Objekts sind gleich, nur der **Kontext** unterscheidet sich → Kontextwissen hilft',
    ],
    model:
      'Bottom-up hiesse, dass nur die Merkmale des Reizes zählen. Biederman und Kollegen zeigten Objekte in normalen und in zerschnittenen, durcheinandergewürfelten Szenen. In den geordneten Szenen wurden die Objekte besser erkannt, obwohl das Objekt selbst gleich aussah. Der Szenenkontext aktiviert also Wissen und Erwartungen, die die Erkennung top-down unterstützen.',
  },
  {
    id: 'x-dror',
    ch: 'wahrnehmung',
    q: 'Erkläre, was Dror, Charlton & Péron (2006) mit Fingerabdruck-Expert:innen zeigen wollten und warum das praktisch wichtig ist.',
    points: [
      'Expert:innen beurteilten Fingerabdrücke, die sie **früher selbst** als übereinstimmend eingestuft hatten',
      'Dazu bekamen sie **Kontextinformation**, die eine Nicht-Übereinstimmung nahelegte',
      'Viele änderten ihr Urteil → **top-down-Einfluss** auch bei Fachleuten',
      'Praktisch: forensische Urteile sind durch Erwartungen **verzerrbar**',
    ],
    model:
      'Dror und Kollegen legten Fingerabdruck-Expert:innen Abdrücke vor, die diese früher selbst als Treffer beurteilt hatten, zusammen mit Kontextinformation, dass es sich wohl um keinen Treffer handle. Mehrere änderten daraufhin ihr Urteil. Das zeigt, dass Erwartungen auch die Wahrnehmung von Fachleuten top-down beeinflussen. Für die Forensik heisst das, dass Beurteilende vor solchem Kontext geschützt werden sollten.',
  },
  {
    id: 'x-basisebene',
    ch: 'wahrnehmung',
    q: 'Erkläre das Konzept der Basisebene nach Rosch und wie Tanaka & Taylor (1991) es mit Expertise verknüpfen.',
    points: [
      'Kategorien haben Ebenen: übergeordnet (Tier) – **Basisebene** (Vogel) – untergeordnet (Amsel)',
      'Auf der Basisebene benennen und erkennen Laien Objekte **am schnellsten**',
      'Tanaka & Taylor: Vogelexpert:innen benennen Vögel spontan auf der **untergeordneten** Ebene',
      'Die bevorzugte Ebene hängt also vom **Wissen** ab',
    ],
    model:
      'Rosch zeigte, dass es eine bevorzugte mittlere Kategorienebene gibt, die Basisebene, etwa «Vogel» statt «Tier» oder «Amsel». Auf dieser Ebene benennen Laien Objekte spontan und erkennen sie am schnellsten. Tanaka & Taylor fanden, dass Vogel- oder Hundeexpert:innen in ihrem Fachgebiet dagegen die spezifischere Ebene nutzen. Expertise verschiebt also die Basisebene nach unten.',
  },
  {
    id: 'x-proffitt',
    ch: 'wahrnehmung',
    q: 'Erkläre, was Studien wie Proffitt et al. (2003) über den Zusammenhang von Wahrnehmung und Handlung behaupten.',
    points: [
      'Wahrnehmung dient dem **Handeln** und hängt von Handlungsmöglichkeiten ab',
      'Mit schwerem **Rucksack** schätzen Personen einen Hügel **steiler** bzw. Distanzen weiter ein',
      'Der eigene **körperliche Zustand / Aufwand** fliesst in die Wahrnehmung ein',
    ],
    model:
      'Diese Studien gehen davon aus, dass Wahrnehmung nicht nur die Umwelt abbildet, sondern im Dienst des Handelns steht. Personen mit schwerem Rucksack schätzten einen Hügel steiler ein als Personen ohne Rucksack. Der erwartete Aufwand für eine Handlung beeinflusst also, wie wir die Umgebung wahrnehmen.',
  },
  {
    id: 'x-shepard-metzler',
    ch: 'vorstellungen',
    q: 'Erkläre, was Shepard & Metzler (1971) mit der mentalen Rotation über die Natur von Vorstellungen zeigen.',
    points: [
      'Aufgabe: Sind zwei 3D-Figuren gleich, nur **gedreht**?',
      'RT steigt **linear mit dem Drehwinkel**',
      'Die Figur wird im Geist wie ein reales Objekt **schrittweise gedreht**',
      'Stützt **analoge / bildhafte** Repräsentation von Vorstellungen',
    ],
    model:
      'Personen beurteilten, ob zwei gezeichnete 3D-Figuren identisch und nur gedreht sind. Je grösser der Winkel zwischen den Figuren, desto länger dauerte die Antwort, und zwar linear. Das spricht dafür, dass die Figur im Kopf wie ein echtes Objekt Schritt für Schritt gedreht wird, also für eine bildhafte, analoge Repräsentation.',
  },
  {
    id: 'x-imagery-debatte',
    ch: 'vorstellungen',
    q: 'Erkläre die Imagery-Debatte zwischen Kosslyn und Pylyshyn: Was zeigt das mentale Scannen, und welche Einwände gab es?',
    points: [
      'Kosslyn: Vorstellungen sind **bildhaft / räumlich** (depiktional)',
      'Mentales Scannen (Insel-Karte): Zeit steigt mit der **Distanz** zwischen Punkten',
      'Pylyshyn: Vorstellungen sind **propositional**; Bilder sind nur ein Epiphänomen, Personen nutzen **implizites Wissen** über die Welt',
      'Intons-Peterson: **Versuchsleitererwartungen** können solche Befunde beeinflussen',
    ],
    model:
      'Kosslyn vertritt, dass Vorstellungen bildhaft und räumlich organisiert sind. Beim mentalen Scannen einer gelernten Inselkarte stieg die Zeit mit der Distanz zwischen zwei Punkten, wie beim Abfahren eines echten Bildes. Pylyshyn hielt dagegen, dass Vorstellungen propositional gespeichert sind und Personen nur ihr Wissen nutzen, dass längere Wege länger dauern. Intons-Peterson zeigte zudem, dass Erwartungen der Versuchsleitenden solche Ergebnisse beeinflussen können.',
    hint: 'Denke an die Karte der fiktiven Insel und an den Begriff «Epiphänomen».',
  },
  {
    id: 'x-imagery-neuro',
    ch: 'vorstellungen',
    q: 'Erkläre, wie neuropsychologische Fälle (z. B. R. M. und C. K.) zeigen, dass Wahrnehmung und Vorstellung teils getrennt sind.',
    points: [
      'Bildgebung: Wahrnehmen und Vorstellen aktivieren **ähnliche Areale** (Überlappung)',
      'Einige Patient:innen können **wahrnehmen, aber nicht vorstellen**, andere umgekehrt',
      'C. K.: erkennt Objekte nicht, kann sie sich aber **vorstellen** und zeichnen',
      'Diese **doppelte Dissoziation** zeigt: Die Systeme überlappen, sind aber nicht identisch',
    ],
    model:
      'Bildgebende Studien zeigen, dass Wahrnehmen und Vorstellen viele gleiche Hirnareale nutzen. Fallstudien zeigen aber auch Trennungen: C. K. konnte Objekte nicht visuell erkennen, sie sich aber vorstellen und aus dem Gedächtnis zeichnen, während andere Patient:innen das Umgekehrte zeigen. Diese doppelte Dissoziation spricht dafür, dass Wahrnehmung und Vorstellung zwar überlappen, aber teilweise auf unterschiedlichen Prozessen beruhen.',
  },
  {
    id: 'x-bilder-gedaechtnis',
    ch: ['vorstellungen', 'gedaechtnis'],
    q: 'Erkläre, warum bildhafte Vorstellungen das Behalten verbessern, und nenne eine Studie, die das zeigt.',
    points: [
      '**Duale Kodierung** (Paivio): konkrete Wörter werden verbal **und** bildhaft gespeichert',
      'Bower & Winzenz: Wortpaare in einem **interagierenden Bild** verbinden → besseres Erinnern als blosses Wiederholen',
      'Oder Pressley: Kinder, die sich zu einer Geschichte **Bilder vorstellen**, erinnern mehr',
      'Grund: mehr und reichere **Abrufwege**',
    ],
    model:
      'Bildhafte Vorstellungen schaffen eine zweite, bildliche Spur neben der verbalen, wie es die duale Kodierungstheorie annimmt. Bower & Winzenz liessen Personen Wortpaare entweder wiederholen oder in einem gemeinsamen Bild verbinden. Die Bild-Gruppe erinnerte deutlich mehr. Mehr Kodierungen bedeuten mehr Wege, über die ein Inhalt später abgerufen werden kann.',
  },
  {
    id: 'x-filter',
    ch: 'aufmerksamkeit',
    q: 'Erkläre, wie Broadbents Filtertheorie und Treismans Attenuationstheorie sich unterscheiden und welche Befunde zur Änderung führten.',
    points: [
      'Broadbent: **früher Filter** nach physikalischen Merkmalen, Unbeachtetes wird **nicht** semantisch verarbeitet',
      'Moray: der **eigene Name** im unbeachteten Ohr wird oft bemerkt',
      'Gray & Wedderburn / Treisman: Bedeutung kann über die Ohren hinweg wirken',
      'Treisman: unbeachtete Information wird **abgeschwächt**, nicht blockiert; wichtige Wörter haben tiefe Schwellen',
    ],
    model:
      'Broadbent nahm einen frühen Filter an, der nur die beachtete Botschaft nach physikalischen Merkmalen durchlässt, alles andere wird nicht nach Bedeutung verarbeitet. Moray zeigte aber, dass Personen ihren eigenen Namen im unbeachteten Ohr oft bemerken, und weitere Studien zeigten, dass Bedeutung über die Ohren hinweg wirkt. Treisman schlug darum vor, dass unbeachtete Information nur abgeschwächt wird. Wörter mit niedriger Schwelle, etwa der eigene Name, kommen trotzdem durch.',
    hint: 'Was passiert im unbeachteten Ohr mit dem eigenen Namen?',
  },
  {
    id: 'x-lavie',
    ch: 'aufmerksamkeit',
    q: 'Erkläre, wie die Load-Theorie von Lavie den Streit um frühe gegen späte Selektion auflöst.',
    points: [
      'Frühe Selektion (Broadbent) vs. späte Selektion (Deutsch & Deutsch: alles wird semantisch verarbeitet)',
      'Lavie: Es kommt auf die **perzeptuelle Belastung** der Hauptaufgabe an',
      '**Hohe** Belastung → keine Kapazität übrig → Ablenker werden kaum verarbeitet (früh)',
      '**Geringe** Belastung → freie Kapazität verarbeitet Ablenker mit (spät); Studien: Forster & Lavie',
    ],
    model:
      'Früher wurde gestritten, ob Information früh nach physikalischen Merkmalen oder erst spät nach Bedeutung ausgewählt wird. Lavie sagt: Beides kommt vor, je nach perzeptueller Belastung. Ist die Hauptaufgabe schwierig, bleibt keine Kapazität übrig und Ablenker werden kaum verarbeitet. Ist sie leicht, fliesst die freie Kapazität automatisch in die Ablenker, die dann stören, wie Forster & Lavie zeigten.',
  },
  {
    id: 'x-fit',
    ch: 'aufmerksamkeit',
    q: 'Erkläre die Merkmalsintegrationstheorie und zwei Befunde, die sie stützen.',
    points: [
      'Stufe 1: Merkmale (Farbe, Form) werden **parallel und automatisch** erfasst',
      'Stufe 2: **fokussierte Aufmerksamkeit** bindet die Merkmale zu einem Objekt',
      'Visuelle Suche (Treisman & Gelade): Merkmalssuche ist **pop-out**, Konjunktionssuche wird mit mehr Ablenkern **langsamer**',
      '**Illusorische Konjunktionen** bei abgelenkter Aufmerksamkeit (Treisman & Schmidt) bzw. bei Patient R. M. (Bálint)',
    ],
    model:
      'Nach Treisman werden einfache Merkmale wie Farbe und Form zuerst parallel und ohne Aufmerksamkeit erfasst. Erst fokussierte Aufmerksamkeit verbindet sie zu einem Objekt. Darum springt ein Ziel, das sich nur in einem Merkmal unterscheidet, sofort ins Auge, während die Suche nach einer Merkmalskombination mit jedem Ablenker langsamer wird. Fehlt Aufmerksamkeit, entstehen illusorische Konjunktionen, also falsch kombinierte Merkmale, etwa bei kurzer Darbietung oder bei Patient R. M.',
  },
  {
    id: 'x-posner',
    ch: 'aufmerksamkeit',
    q: 'Erkläre, was das Cueing-Paradigma von Posner über verdeckte Aufmerksamkeit zeigt.',
    points: [
      'Blick bleibt auf dem **Fixationspunkt**, ein Hinweisreiz zeigt den wahrscheinlichen Ort',
      '**Valide** Hinweise → schnellere Reaktion, **invalide** → langsamer',
      'Aufmerksamkeit kann **ohne Augenbewegung** verschoben werden (verdeckt)',
      'Aufmerksamkeit wirkt wie ein **Scheinwerfer**, der Verarbeitung an einem Ort verbessert',
    ],
    model:
      'Personen schauen auf einen Fixationspunkt, ein Pfeil zeigt an, wo der Zielreiz wahrscheinlich erscheint. Stimmt der Hinweis, reagieren sie schneller, stimmt er nicht, langsamer. Da sich die Augen nicht bewegen, zeigt das, dass man Aufmerksamkeit verdeckt an einen Ort lenken kann, wo Reize dann besser verarbeitet werden, ähnlich einem Scheinwerfer.',
  },
  {
    id: 'x-automatisch',
    ch: 'aufmerksamkeit',
    q: 'Erkläre den Unterschied zwischen automatischer und kontrollierter Verarbeitung und warum Telefonieren beim Autofahren gefährlich ist.',
    points: [
      'Shiffrin & Schneider: Automatisierung durch **viel Übung**; automatische Prozesse brauchen **kaum Kapazität**',
      'Kontrollierte Prozesse sind **langsam, kapazitätsbegrenzt** und bewusst',
      'Strayer & Johnston: auch **Freisprech**-Telefonieren verschlechtert die Fahrleistung',
      'Grund: das Gespräch beansprucht **Aufmerksamkeit**, nicht nur die Hände',
    ],
    model:
      'Shiffrin & Schneider zeigten, dass Aufgaben nach viel Übung automatisch ablaufen und kaum noch Aufmerksamkeit brauchen, während neue Aufgaben kontrolliert, langsam und kapazitätsbegrenzt sind. Ein Gespräch ist eine kontrollierte Aufgabe, die Aufmerksamkeit beansprucht. Strayer & Johnston fanden darum, dass auch Freisprech-Telefonieren die Reaktion auf Verkehrssignale verschlechtert. Das Problem ist also die geteilte Aufmerksamkeit, nicht das Halten des Telefons.',
  },
  {
    id: 'x-inattentional',
    ch: 'aufmerksamkeit',
    q: 'Erkläre, was Simons & Chabris (1999) und Drew, Võ & Wolfe (2013) zur Unaufmerksamkeitsblindheit zeigen.',
    points: [
      '**Unaufmerksamkeitsblindheit**: Auffällige Reize werden übersehen, wenn die Aufmerksamkeit auf eine andere Aufgabe gerichtet ist',
      'Simons & Chabris: Beim Zählen von Pässen übersehen viele einen **Gorilla**',
      'Drew et al.: Auch **Radiolog:innen** übersehen einen Gorilla im CT-Bild',
      'Sehen braucht Aufmerksamkeit; selbst **Expertise** schützt nicht',
    ],
    model:
      'Unaufmerksamkeitsblindheit bedeutet, dass wir auch auffällige Reize übersehen, wenn unsere Aufmerksamkeit auf eine andere Aufgabe gerichtet ist. Bei Simons & Chabris zählten Personen Basketball-Pässe, und viele bemerkten eine Person im Gorillakostüm nicht. Drew und Kollegen zeigten, dass sogar Radiolog:innen einen Gorilla in CT-Bildern übersehen, während sie nach Knoten suchen. Bewusstes Sehen setzt also Aufmerksamkeit voraus, auch bei Fachleuten.',
  },
  {
    id: 'x-modalmodell',
    ch: 'gedaechtnis',
    q: 'Erkläre das Modalmodell von Atkinson & Shiffrin und wie der serielle Positionseffekt es stützt.',
    points: [
      'Drei Speicher: **sensorisches Register → KZG → LZG**; Kontrollprozesse wie Wiederholen',
      '**Primacy**: erste Wörter werden öfter wiederholt → im LZG (Rundus)',
      '**Recency**: letzte Wörter sind noch im KZG',
      'Verzögerung mit Ablenkung löscht den Recency-Effekt, Primacy bleibt → zwei getrennte Speicher',
    ],
    model:
      'Atkinson & Shiffrin unterscheiden ein sensorisches Register, ein Kurzzeit- und ein Langzeitgedächtnis, verbunden durch Kontrollprozesse wie Wiederholen. Beim freien Erinnern einer Wortliste werden die ersten und die letzten Wörter am besten behalten. Rundus zeigte, dass die ersten Wörter öfter wiederholt werden und so ins LZG gelangen. Die letzten liegen noch im KZG: Wird der Abruf mit Ablenkung verzögert, verschwindet nur der Recency-Effekt. Das spricht für getrennte Speicher.',
    hint: 'Welcher der beiden Effekte verschwindet bei verzögertem Abruf?',
  },
  {
    id: 'x-sperling',
    ch: 'gedaechtnis',
    q: 'Erkläre, wie Sperling mit dem Teilberichtsverfahren das sensorische Gedächtnis nachwies.',
    points: [
      'Ganzbericht: Personen nennen nur **wenige** Buchstaben, obwohl sie mehr gesehen haben',
      'Teilbericht: Ein **Ton nach** der Darbietung bestimmt, welche Zeile berichtet wird',
      'Aus jeder beliebigen Zeile wird fast alles genannt → **fast alles war kurz verfügbar**',
      'Mit Verzögerung des Tons sinkt der Vorteil schnell → **rascher Zerfall** des ikonischen Gedächtnisses',
    ],
    model:
      'Beim Ganzbericht nannten Personen nur einige Buchstaben einer kurz gezeigten Matrix, sagten aber, sie hätten mehr gesehen. Beim Teilbericht zeigte ein Ton erst nach der Darbietung an, welche Zeile berichtet werden soll. Da sie aus jeder beliebigen Zeile fast alles nennen konnten, muss kurz fast die ganze Matrix verfügbar gewesen sein. Wurde der Ton verzögert, ging der Vorteil schnell verloren, das ikonische Gedächtnis zerfällt also sehr rasch.',
  },
  {
    id: 'x-chunking',
    ch: 'gedaechtnis',
    q: 'Erkläre Chunking und warum Chase & Simon (1973) Schachexpert:innen mit zufälligen Stellungen testeten.',
    points: [
      'KZG-Kapazität ist begrenzt (Miller), wird aber in **Chunks** gezählt, nicht in Einzelelementen',
      'Expert:innen erinnern **echte Spielstellungen** viel besser als Anfänger:innen',
      'Bei **zufälligen Stellungen** verschwindet der Vorteil',
      'Der Vorteil beruht also auf **Wissen im LZG** (bedeutsame Muster), nicht auf einem grösseren KZG',
    ],
    model:
      'Das KZG kann nur wenige Einheiten halten, aber eine Einheit kann ein ganzer sinnvoller Chunk sein. Schachexpert:innen erinnerten kurz gezeigte echte Spielstellungen viel besser als Anfänger:innen. Bei zufällig aufgestellten Figuren war ihr Vorteil weg. Damit zeigten Chase & Simon, dass Expert:innen kein grösseres KZG haben, sondern dank ihres Wissens viele Figuren zu bedeutsamen Mustern zusammenfassen.',
    hint: 'Was wäre, wenn Expert:innen einfach ein grösseres KZG hätten?',
  },
  {
    id: 'x-verarbeitungstiefe',
    ch: 'gedaechtnis',
    q: 'Erkläre die Theorie der Verarbeitungstiefe, wie Craik & Tulving (1975) sie prüften und welche Kritik es gibt.',
    points: [
      'Craik & Lockhart: Behalten hängt von der **Tiefe der Verarbeitung** ab, nicht vom Speicher',
      'Craik & Tulving: Fragen zu **Schrift** (flach), **Reim** (mittel), **Bedeutung** (tief) → beim späteren unangekündigten Test wird semantisch Verarbeitetes am besten erinnert',
      'Kritik: **Zirkularität** – «tief» ist, was gut behalten wird; Tiefe ist nicht unabhängig messbar',
    ],
    model:
      'Craik & Lockhart nehmen an, dass Inhalte umso besser behalten werden, je tiefer, also bedeutungshaltiger, sie verarbeitet werden. Craik & Tulving stellten zu Wörtern Fragen zur Schreibweise, zum Reim oder zur Bedeutung und testeten danach unangekündigt. Wörter mit Bedeutungsfragen wurden am besten erinnert. Kritisiert wird, dass die Theorie zirkulär ist, weil Tiefe oft erst über das Behalten bestimmt wird.',
  },
  {
    id: 'x-enkodierspezifitaet',
    ch: 'gedaechtnis',
    q: 'Erkläre die Enkodierspezifität mit Godden & Baddeley (1975) und grenze zustandsabhängiges Lernen und Stimmungskongruenz davon ab.',
    points: [
      'Der **Lernkontext wird mitgespeichert** und dient beim Abruf als Hinweis',
      'Godden & Baddeley: **gekreuztes Muster** (Interaktion) – die **Passung** von Lern- und Abrufort zählt, nicht der Ort',
      'Eich & Metcalfe: dasselbe für den **inneren Zustand** (Stimmung) → zustandsabhängiges Lernen',
      '**Stimmungskongruenz:** Inhalt passt zur aktuellen Stimmung, egal in welcher Stimmung gelernt wurde',
    ],
    model:
      'Nach dem Prinzip der Enkodierspezifität wird der Kontext beim Lernen mitgespeichert und hilft später als Abrufhinweis. Godden & Baddeley liessen Taucher an Land oder unter Wasser lernen und abrufen: Am besten erinnerten sie jeweils dort, wo sie gelernt hatten. Das gekreuzte Muster zeigt, dass die Passung zählt und nicht der Ort selbst. Eich & Metcalfe fanden dasselbe für die Stimmung, das nennt man zustandsabhängiges Lernen. Davon zu unterscheiden ist die Stimmungskongruenz, bei der Inhalte erinnert werden, die zur aktuellen Stimmung passen.',
    hint: 'Was würde ein reiner Ortseffekt im Diagramm zeigen?',
  },
  {
    id: 'x-arbeitsgedaechtnis',
    ch: 'gedaechtnis',
    q: 'Erkläre, warum Baddeley & Hitch (1974) das einheitliche KZG durch ein Arbeitsgedächtnis ersetzten, und beschreibe dessen drei Komponenten mit je einem Beleg.',
    points: [
      'Mehrspeichermodell: **ein** begrenztes KZG → voller Speicher müsste das Denken blockieren',
      'Mehrfachtätigkeitsaufgabe: Denken nur **etwas langsamer**, **nicht fehlerhafter** → mehrere Komponenten',
      '**Phonologische Schleife** (≈ 1,5–2 s): Wortlängeneffekt, Ähnlichkeitseffekt, Popcorn-Studie',
      '**Visuell-räumlicher Notizblock** (≈ 4 Objekte): Luck & Vogel',
      '**Zentrale Exekutive** steuert: Inhibition (Stroop), Shifting, Updating',
    ],
    model:
      'Im Mehrspeichermodell ist das KZG ein einziger begrenzter Speicher. Baddeley & Hitch liessen Personen bis zu acht Zahlen behalten und gleichzeitig logische Sätze prüfen. Das Denken wurde nur etwas langsamer und nicht fehlerhafter, also kann es keinen einzigen vollen Speicher geben. Sie nahmen darum ein Arbeitsgedächtnis an: Die phonologische Schleife hält sprachliches Material, was der Wortlängeneffekt zeigt. Der visuell-räumliche Notizblock hält Bilder, laut Luck & Vogel etwa vier Objekte. Die zentrale Exekutive steuert beide, etwa beim Hemmen des Lesens im Stroop-Test.',
    hint: 'Was hätte passieren müssen, wenn es nur einen KZG-Speicher gäbe?',
  },
  {
    id: 'x-interferenz',
    ch: 'gedaechtnis',
    q: 'Erkläre proaktive und retroaktive Interferenz und je eine Studie, die sie belegt. Wo stösst die Interferenztheorie an Grenzen?',
    points: [
      '**Proaktiv:** Altes stört Neues; im Design wird die **zweite Liste (A-C)** getestet',
      '**Retroaktiv:** Neues stört Altes; getestet wird die **erste Liste (A-B)**',
      '**Jenkins & Dallenbach:** nach Schlaf weniger Vergessen bei gleicher Zeit → retroaktive Interferenz statt reinem Zerfall',
      '**Wickens et al.:** PI baut sich auf, Kategorienwechsel befreit → bedeutungsabhängig',
      '**Bradshaw & Anderson:** begründende Zusatzfakten helfen (Redundanz) → nicht jede Zusatzinfo stört',
    ],
    model:
      'Bei proaktiver Interferenz stört früher Gelerntes den Abruf von Neuem, bei retroaktiver stört später Gelerntes das Alte. Jenkins & Dallenbach zeigten, dass nach Schlaf bei gleicher Zeit weniger vergessen wird als im Wachzustand, was für retroaktive Interferenz spricht. Wickens und Kollegen zeigten, dass sich proaktive Interferenz über Durchgänge mit derselben Kategorie aufbaut und beim Wechsel zu einer unähnlichen Kategorie löst. Bradshaw & Anderson schränken die Theorie ein: Zusatzfakten, die einen Fakt begründen, stören nicht, sondern helfen beim Erinnern.',
  },
];
