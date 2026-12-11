import type { Section } from '../model';

/**
 * Aufmerksamkeit Teil 3 (F. 43–64, Vorlesung 26.11.2026; kein Lehrbuch zugeordnet) und
 * Teil 4 (F. 65–73; Anderson 2013, Kap. 3). Quelle: KogPsy_Aufmerksamkeit-Teil3/-Teil4_Zusammenfassung.pdf.
 * Wird in Kapitel 4 an die Abschnitte von Teil 1 und 2 angehängt.
 * (Notiz) = Mitschrift der Vorlesung, [Web] = «Ergänzung (Internet)» der Zusammenfassung.
 */

/* ═════════════════════ Teil 3 ═════════════════════ */

export const teil3: Section[] = [
  {
    id: 'szenenwissen',
    title: 'Teil 3 · Exkurs: Szenenwissen ohne Auswahl',
    blocks: [
      {
        t: 'callout',
        tone: 'notiz',
        title: 'Teil 3 – Raum, Zeit, Orte und Objekte',
        text: 'Ab hier folgt die **Zusammenfassung «Aufmerksamkeit, Teil 3»** (Folien 43–64, Vorlesung vom 26.11.2026). **Kein Lehrbuch zugeordnet:** Grundlage sind Folien und Mitschrift. Der erste Abschnitt setzt den **Exkurs zum Dual-Pfad-Modell** (F. 42) fort: Was liefert der **nicht-selektive Pfad**?',
      },
      {
        t: 'defs',
        items: [
          {
            term: 'Ensemble-Statistiken (ensemble summary statistics)',
            text: 'Zusammenfassung über eine **Gruppe von (Proto-)Objekten**, v. a. **Mittelwert und Verteilung** (mittlere Grösse, Bewegungsrichtung, typische Farbe) – ohne ein Objekt einzeln zu betrachten. (F. 43)',
          },
          {
            term: 'Gist (einer Szene)',
            text: '**Kern, Grobbedeutung** der Szene; vereinfacht die **Basic-Level-Kategorie** («Strand», «Wald»). Verfügbar in **< 50 ms**, ohne Objekterkennung. (F. 44)',
          },
          {
            term: 'Räumliches Layout',
            text: 'Grobe Struktur der Szene, z. B. **offen vs. geschlossen**, **Tiefe**. Wie der Gist über die Analyse **räumlicher Frequenzen** (grobe vs. feine Helligkeitsmuster) gewonnen. (F. 44)',
          },
        ],
      },
      {
        t: 'callout',
        tone: 'beispiel',
        title: 'Fischschwarm',
        text: 'Man weiss sofort «**nach rechts, leicht nach oben, gelblich, klein**», ohne einen einzigen Fisch einzeln betrachtet zu haben → Ensemble-Statistik. (F. 43)',
      },
      {
        t: 'compare',
        items: [
          {
            title: 'Nicht-selektiver Pfad',
            sub: 'ohne Flaschenhals',
            bullets: ['**Ensemble-Statistiken**', '**Gist** und **räumliches Layout**', 'extrem schnell (**< 50 ms**)', 'über **räumliche Frequenzen**, ohne Objekterkennung'],
          },
          {
            title: 'Selektiver Pfad',
            sub: 'durch den Flaschenhals',
            bullets: ['einzelne Objekte **auswählen**', 'Merkmale **binden** (FIT)', '**erkennen** (z. B. Wasserhahn)', 'kapazitätsbegrenzt'],
          },
        ],
      },
      {
        t: 'callout',
        tone: 'ergaenzung',
        text: '**Oliva & Torralba (2001)** beschreiben Szenen über wenige **globale Dimensionen** wie Natürlichkeit und Offenheit, geschätzt aus Frequenzinformation. [Web]',
      },
    ],
  },
  {
    id: 'praevalenz',
    title: 'Teil 3 · Suche in der Realität: Prävalenz',
    blocks: [
      {
        t: 'defs',
        items: [
          {
            term: 'Prävalenz (bei der visuellen Suche)',
            text: 'Wie **häufig das Zielobjekt vorkommt**. Labor: in **50 %** der Durchgänge; Gepäck- oder Mammographie-Screening: **sehr selten**. (F. 45)',
          },
          {
            term: 'Prävalenzeffekt',
            text: 'Seltene Ziele werden **viel öfter übersehen**: mehr **Misses**, aber **kaum Fehlalarme** → **konservatives** Antworten («im Zweifel Nein»). (F. 45–47)',
          },
        ],
      },
      {
        t: 'study',
        title: 'Waffe oder Messer im Koffer?',
        source: 'Wolfe et al. (2007) (F. 46–47)',
        method:
          'Realistische **Röntgenbilder von Koffern**, Ja/Nein-Antwort. **UV:** Prävalenz (**2 % vs. 50 %**), Set Size (**3, 6, 12, 18** Objekte), Ziel an-/abwesend. **AV:** (Schnelligkeit &) Genauigkeit.',
        result:
          'Bei **2 %** Prävalenz etwa **doppelt so viele Misses** (≈ 0,4–0,5 vs. ≈ 0,2), dafür praktisch **keine Fehlalarme**.',
        takeaway: 'Seltene Ziele verschieben zu **konservativem Antworten** – im Labor (50 %) wird die reale Fehlerrate unterschätzt.',
      },
      { t: 'widget', w: 'praevalenz' },
      { t: 'figure', fig: 'praevalenz' },
      {
        t: 'p',
        text: 'Bereits **Wolfe, Horowitz & Kenner (2005)** fanden eine **höhere Miss-Rate** (Rate übersehener Ziele) bei **1 %** als bei **50 %** Prävalenz. (F. 45)',
      },
      {
        t: 'callout',
        tone: 'ergaenzung',
        text: 'Die Autoren deuten das als **Verschiebung des Entscheidungskriteriums (c)** ohne Verlust an **Sensitivität (d′)** im Sinne der **Signalentdeckungstheorie** (→ Kap. 2, SDT). [Web]',
      },
      {
        t: 'list',
        title: 'Reale Suchen sind zusätzlich schwer (F. 48)',
        items: [
          'Meist wird nach **mehr als einem Zielobjekt** gleichzeitig gesucht, z. B. metallische Bedrohungen **und** improvisierte Sprengkörper (**Menneer et al., 2009**).',
          '[Web] Gleichzeitige Suche nach zwei Kategorien ist **weniger genau** als zwei Einzelsuchen (**«dual-target cost»**).',
        ],
      },
      {
        t: 'steps',
        items: [
          { title: '«Richtigere» Personen auswählen', text: 'Personalauswahl (**Rusconi et al., 2015**). (F. 48)' },
          { title: 'Training', text: 'Training an **zielobjekt-ähnlichen Distraktoren** (**Geng et al., 2017**). (F. 48)' },
          {
            title: 'Fake-Ziele einblenden',
            text: '**Fake-Zielobjekte** im realen Setting einblenden, **inkl. Feedback bei Misses** (**Hofer & Schwaninger, 2005**) → die **erlebte Prävalenz steigt**. (F. 48)',
          },
        ],
      },
      {
        t: 'callout',
        tone: 'achtung',
        text: [
          'Prävalenzeffekt ≠ «schlechtere Wahrnehmung»: Die **Misses steigen**, aber die **Fehlalarme sinken** – es ist eine **Verschiebung zu konservativem Antworten**.',
          'Prävalenz **2 % vs. 50 %** (Wolfe et al., 2007); **1 % vs. 50 %** (Wolfe, Horowitz & Kenner, 2005).',
        ],
      },
    ],
  },
  {
    id: 'blink',
    title: 'Teil 3 · Zeitliche Selektion: Attentional Blink',
    blocks: [
      {
        t: 'callout',
        tone: 'merke',
        text: '**«Aufmerksamkeit ist eine limitierte Ressource in Raum und Zeit!»** (F. 49)',
      },
      {
        t: 'defs',
        items: [
          {
            term: 'Attentional Blink (Aufmerksamkeitsblinzeln)',
            text: 'Ein **zweites Ziel (T2)** wird ca. **200–500 ms** nach dem ersten (T1) oft **nicht erkannt**, weil die Aufmerksamkeit **noch mit T1 beschäftigt** ist. (F. 49–51)',
          },
          {
            term: 'RSVP (rapid serial visual presentation)',
            text: '**Schnelle serielle visuelle Präsentation:** Buchstaben erscheinen **schnell nacheinander am selben Ort**; zwei Ziele **T1 und T2** sind eingebettet. (F. 50)',
          },
          {
            term: 'SOA (stimulus onset asynchrony)',
            text: '**Reizbeginn-Asynchronie:** Zeit vom **Beginn von T1** bis zum **Beginn von T2**. (F. 50)',
          },
        ],
      },
      { t: 'widget', w: 'attentional-blink' },
      { t: 'figure', fig: 'attentional-blink' },
      {
        t: 'table',
        head: ['Zeit nach T1', 'T2 korrekt (bei korrektem T1)', 'Deutung'],
        rows: [
          ['≈ **90 ms**', '≈ **80 %**', 'Aufmerksamkeit kann T2 noch **«mitziehen»** (Notiz)'],
          ['≈ **270 ms**', '≈ **45 %** (Minimum)', 'Aufmerksamkeit noch mit T1 beschäftigt'],
          ['≈ **200–500 ms**', 'tief', '**kritischer Bereich**'],
          ['bis ≈ **700 ms**', 'erholt (≈ 100 %)', 'Aufmerksamkeit wieder frei'],
        ],
        caption: 'Verlauf der T2-Erkennung (F. 51; Werte aus Abb. 28 abgelesen).',
      },
      {
        t: 'callout',
        tone: 'ergaenzung',
        text: 'Die gute Leistung direkt nach T1 heisst **«Lag-1-Sparing»**. [Web]',
      },
      {
        t: 'callout',
        tone: 'achtung',
        text: [
          '**SOA** misst **Beginn T1 bis Beginn T2** – nicht Ende T1 bis Beginn T2.',
          'T2 **direkt** nach T1 (≈ 90 ms) wird **gut** erkannt; das **Tief** liegt erst bei ca. **200–500 ms**.',
          'T2 wird nur in Durchgängen ausgewertet, in denen **T1 korrekt** identifiziert wurde.',
        ],
      },
    ],
  },
  {
    id: 'orte',
    title: 'Teil 3 · Orte: Scheinwerfer vs. Gummilinse',
    blocks: [
      {
        t: 'list',
        title: 'Was wählt die Aufmerksamkeit aus? (F. 52)',
        items: ['**A) Orte** – ortsbasierte Theorien', '**B) Objekte** – objektbasierte Theorien', '**C) Weiteres**'],
      },
      {
        t: 'compare',
        items: [
          {
            title: 'Scheinwerfer (spotlight)',
            sub: 'Posner (1980)',
            bullets: ['Lichtkegel **fester Grösse**', 'wandert über das Sehfeld'],
          },
          {
            title: 'Gummilinse (zoom lens)',
            sub: 'Eriksen & St. James (1986); LaBerge (1983)',
            bullets: [
              'Fokus **verschiebbar und in der Grösse verstellbar**',
              '**kleiner** Bereich → **hohe «Auflösung»** (intensive Verarbeitung)',
              '**weiter** Bereich → **geringere «Auflösung»**: begrenzte Kapazität wird «dünner» verteilt (**Trade-off**)',
            ],
          },
        ],
      },
      { t: 'widget', w: 'gummilinse' },
      {
        t: 'study',
        title: 'Name oder mittlerer Buchstabe? – dann «7» suchen',
        source: 'LaBerge (1983) (F. 54–55)',
        method:
          '**Display 1:** fünf Buchstaben; die Aufgabe stellt den Fokus ein. **Wort-Bedingung (weiter Fokus):** Ist das Wort ein Name (z. B. ALICE)? **Buchstaben-Bedingung (enger Fokus):** Liegt der mittlere Buchstabe zwischen A und G (z. B. LACIE)? **Display 2 (Probe):** Ziffer «7» an einer von 5 Positionen (z. B. «++7++»); Taste nur, wenn **beide Displays positiv**. RT nur für Display 2.',
        result:
          '**Buchstabe → V-förmige** RT-Kurve (Mitte am schnellsten, ≈ 500 vs. ≈ 550 ms). **Wort → flache** Kurve (alle Positionen ≈ gleich, ≈ 475–495 ms).',
        takeaway: 'Enger Fokus **bündelt** die Verarbeitung auf die Mitte, weiter Fokus **verteilt** sie gleichmässig → Verhaltensbeleg für die **Gummilinse**.',
      },
      { t: 'figure', fig: 'laberge' },
      {
        t: 'callout',
        tone: 'notiz',
        text: 'Mitschrift: Die Mitte der Buchstabenbedingung war **nicht so schnell wie erwartet**, weil die benachbarten Buchstaben sehr nah sind und **viele Ressourcen zum Ausblenden** brauchen. (Notiz)',
      },
      {
        t: 'study',
        title: 'Fokusgrösse im fMRT',
        source: 'Müller et al. (2003) (F. 56–58)',
        method:
          '**fMRT.** Ablauf: Fixation → **Cueing** (Ziel an **1, 2 oder 4** Positionen möglich; **ohne Augenbewegung**) → Entdeckung des Ziels (blauer Kreis) → Fixation.',
        result:
          '**Verhalten:** je grösser der beachtete Bereich, desto **langsamer** (≈ 545 → 615 → 680 ms) und **fehlerhafter** (≈ 11 → 16 → 22 %); Small vs. Medium signifikant, Medium vs. Large n. s. **Gehirn:** grössere **aktivierte Fläche in V1** (≈ 240 → 460 → 960 mm²), aber **schwächere BOLD-Antwort pro Ort** (≈ 0,8 → 0,5 → 0,4 % Signal Change).',
        takeaway: 'Neuronaler Beleg für die Gummilinse: **mehr Fläche, weniger Aktivierung pro Ort**.',
      },
      { t: 'figure', fig: 'mueller-verhalten' },
      { t: 'figure', fig: 'mueller-v1' },
      {
        t: 'defs',
        items: [
          {
            term: 'BOLD (blood oxygen level dependent)',
            text: 'fMRT-Signal; misst Neuronenaktivität **indirekt über die Durchblutung**, mit Verzögerung (Höhepunkt ca. **4–6 s**). (Notiz)',
          },
          {
            term: 'Retinotope Organisation',
            text: '**Benachbarte Orte im Sehfeld** werden an **benachbarten Kortexstellen** verarbeitet → die Fokusgrösse wird als **Kortexfläche** sichtbar. (F. 58)',
          },
        ],
      },
      {
        t: 'callout',
        tone: 'merke',
        text: '**Je weiter man aufzieht, desto mehr sieht man gleichzeitig, aber desto weniger genau.**',
      },
      {
        t: 'callout',
        tone: 'achtung',
        text: [
          '**Scheinwerfer** = **feste** Grösse; **Gummilinse** = Grösse **verstellbar**.',
          'LaBerge: **Wort** (weiter Fokus) → **flach**; **Buchstabe** (enger Fokus) → **V-Form**.',
          'Müller et al.: grösserer Fokus → **grössere Fläche**, aber **schwächere** Aktivierung pro Ort (nicht «mehr Aktivierung»).',
        ],
      },
    ],
  },
  {
    id: 'objekte',
    title: 'Teil 3 · Objekte: objektbasierte Aufmerksamkeit',
    blocks: [
      {
        t: 'study',
        title: 'Höcker auf gekreuzten Balken',
        source: 'Behrmann, Zemel & Mozer (1998) (F. 59–60)',
        method:
          'Zwei wie ein **X gekreuzte Balken** mit «Höckern» an zwei Enden. Aufgabe: **gleich viele** oder **verschieden viele** Höcker? Höcker auf **einem Objekt** (gleicher Balken): **grösserer Abstand (2,9 cm)**; auf **zwei Objekten**: **kleinerer Abstand (2,0 cm)**.',
        result:
          '**Ein Objekt schneller** (gleich: **702 vs. 734 ms**; verschieden: **750 vs. 775 ms**) → **Objektvorteil ≈ 25–30 ms**. «Gleich» generell schneller als «verschieden».',
        takeaway: 'Ein rein räumliches Modell sagt einen Vorteil für die **näheren** Höcker (zwei Objekte) vorher – gefunden wurde das Gegenteil → **widerspricht rein ortsbasierten Modellen**.',
      },
      { t: 'widget', w: 'behrmann' },
      { t: 'figure', fig: 'behrmann-reize' },
      { t: 'figure', fig: 'behrmann-rt' },
      {
        t: 'p',
        text: '**Deutung:** Ein beachtetes Objekt wird **als Ganzes bevorzugt** verarbeitet; der **Wechsel zu einem zweiten Objekt kostet Zeit**. (F. 60)',
      },
      {
        t: 'study',
        title: 'Gesicht und Haus am selben Ort',
        source: "O'Craven, Downing & Kanwisher (1999) (F. 61–64)",
        method:
          '**Gesicht und Haus transparent übereinander** am selben Ort; **eines bewegt sich**. Zu beachten: Gesicht, Haus **oder** Bewegung. Gemessen in **FFA**, **PPA** und **MT/MST**.',
        result:
          '(1) Das **beachtete Attribut** aktiviert sein Areal stärker (z. B. FFA **2,4** bei Gesicht vs. **1,3** bei Haus) – **trotz identischem Ort**. (2) **Irrelevante Attribute desselben Objekts** werden **mitverstärkt** (FFA bei beachteter Bewegung **2,0**, wenn das Gesicht sich bewegt, vs. **1,4**, wenn das Haus sich bewegt).',
        takeaway: 'Aufmerksamkeit **wählt Objekte aus**, nicht bloss Orte – die **Gummilinse kann das nicht erklären**.',
      },
      {
        t: 'table',
        head: ['Areal', 'Verarbeitet', 'Abkürzung'],
        rows: [
          ['**FFA**', '**Gesichter**', 'fusiform face area – fusiformes Gesichtsareal'],
          ['**PPA**', '**Orte/Häuser**', 'parahippocampal place area – parahippocampales Ortsareal'],
          ['**MT/MST**', '**Bewegung**', 'mediotemporales / medial-superior-temporales Areal [Ergänzung]'],
        ],
        caption: 'Messareale (F. 62)',
      },
      { t: 'widget', w: 'hirn-aufmerksamkeit' },
      {
        t: 'compare',
        items: [
          {
            title: 'Vorhersage ortsbasiert',
            sub: 'Gummilinse',
            text: '**Alle** Attribute am beachteten Ort werden verstärkt → **kein Unterschied**, worauf man achtet. (F. 63)',
          },
          {
            title: 'Vorhersage objektbasiert',
            text: 'Nur das **beachtete Attribut** wird verstärkt, **plus automatisch** die aufgabenirrelevanten Attribute **desselben Objekts**. (F. 63)',
          },
        ],
      },
      { t: 'widget', w: 'ocraven' },
      { t: 'figure', fig: 'ocraven' },
      { t: 'widget', w: 'ort-objekt-sort' },
      {
        t: 'callout',
        tone: 'achtung',
        text: [
          'Behrmann et al.: Der Objektvorteil tritt auf, **obwohl** der Abstand innerhalb des Objekts **grösser** ist (2,9 vs. 2,0 cm).',
          '**FFA = Gesichter**, **PPA = Orte/Häuser**, **MT/MST = Bewegung** – nicht verwechseln.',
          "O'Craven: Ort ist **identisch** – deshalb kann eine rein ortsbasierte Theorie die Unterschiede nicht erklären.",
        ],
      },
    ],
  },
];

/* ═════════════════════ Teil 4 ═════════════════════ */

export const teil4: Section[] = [
  {
    id: 'geteilt',
    title: 'Teil 4 · Geteilte Aufmerksamkeit und Automatisierung',
    blocks: [
      {
        t: 'callout',
        tone: 'notiz',
        title: 'Teil 4 – Multitasking, Training, Bewusstsein',
        text: 'Ab hier folgt die **Zusammenfassung «Aufmerksamkeit, Teil 4»** (Folien 65–73, Lehrbuch **Anderson (2013) Kap. 3**). Damit ist das Thema Aufmerksamkeit **vollständig**.',
      },
      {
        t: 'defs',
        items: [
          {
            term: 'Geteilte Aufmerksamkeit (Multitasking)',
            text: 'Aufmerksamkeit auf **zwei oder mehr Aufgaben** verteilen – **parallel** (wirklich gleichzeitig) oder durch **schnelles Wechseln (seriell)**. (F. 65)',
          },
          {
            term: 'Zentraler Flaschenhals (central bottleneck)',
            text: 'Mehrere **Wahrnehmungsmodalitäten** und **motorische Systeme** können parallel arbeiten, aber man kann **nicht an zwei Dinge gleichzeitig denken** → Engpass ist die **zentrale Kognition**. (LB S. 70)',
          },
          {
            term: 'Automatisierung',
            text: 'Mit **Übung** sinkt der Anteil **zentraler Kognition** an einer Aufgabe; Automatisiertheit ist **graduell** (z. B. Autofahren bei Geübten). (F. 66; LB S. 70)',
          },
          {
            term: 'Perfect time-sharing',
            text: '**Perfekte Zeitaufteilung:** Zwei sehr einfache Aufgaben laufen nach Übung **fast ohne Zeitverlust parallel**, weil die zentrale Kognition nur kurz beansprucht wird (**Schumacher et al., 2001**). (LB S. 68–69)',
          },
        ],
      },
      {
        t: 'compare',
        items: [
          { title: 'Selektive Aufmerksamkeit', text: 'Einen Reiz/Kanal **auswählen**, den Rest **ausblenden**. (F. 65)' },
          { title: 'Geteilte Aufmerksamkeit', text: '**Mehreres gleichzeitig** bearbeiten, z. B. Schlüssel suchen (visuell) **und** Radio hören (auditiv). (F. 65)' },
        ],
      },
      {
        t: 'table',
        head: ['Studie', 'Befund', 'Bedeutung'],
        rows: [
          [
            '**Byrne & Anderson (2001)**',
            'zwei **denkintensive** Aufgaben gleichzeitig: **1,99 s** > Summe der Einzelzeiten (**0,88 + 1,05 s**)',
            'kein Parallelbetrieb, **zusätzliche Wechselkosten** (LB S. 68)',
          ],
          [
            '**Schumacher et al. (2001)**',
            'zwei **sehr einfache** Aufgaben nach **mehrtägiger Übung** fast ohne Zeitverlust',
            '**perfect time-sharing** (LB S. 68–69)',
          ],
          [
            '**Spelke, Hirst & Neisser (1976)**',
            'nach **6 Wochen** Übung gleichzeitig **verstehend lesen** und **diktierte Wörter schreiben**, ohne Einbussen beim Lesen',
            'Übung ermöglicht Doppelaufgaben (LB S. 70–71)',
          ],
        ],
        caption: 'Lehrbuch-Befunde zum zentralen Flaschenhals',
      },
      {
        t: 'study',
        title: 'Ziffern behalten + Bildfolge absuchen',
        source: 'Shiffrin & Schneider (1977) (F. 66)',
        method:
          '**Aufgabe 1 (Gedächtnis):** 4 Zielobjekte (Zahlen, z. B. «4781») behalten. **Aufgabe 2 (Suche):** 20 Bilder in schneller Folge (**1 Bild / 200 ms**) mit Buchstaben als Distraktoren – kommt ein Zielobjekt vor?',
        result: 'Leistung zu Beginn **niedrig**, steigt mit vielen Durchgängen auf ca. **90 %**.',
        takeaway: 'Erklärung: **Automatisierung** – mit Übung gelingt die Doppelaufgabe.',
      },
      { t: 'figure', fig: 'shiffrin-schneider' },
      {
        t: 'callout',
        tone: 'ergaenzung',
        text: 'Automatisierung entsteht nur bei **konsistenter Zuordnung** (Ziele sind **nie** Distraktoren). **Kontrollierte** Verarbeitung ist **langsam, seriell und anstrengend**, **automatische** **schnell, parallel und mühelos**. [Web]',
      },
      {
        t: 'callout',
        tone: 'achtung',
        text: [
          '**Selektiv** = auswählen und ausblenden; **geteilt** = mehreres gleichzeitig bearbeiten.',
          'Der Engpass liegt in der **zentralen Kognition** – **nicht** in Wahrnehmung oder Motorik.',
        ],
      },
    ],
  },
  {
    id: 'autofahren',
    title: 'Teil 4 · Autofahren und Telefonieren',
    blocks: [
      {
        t: 'p',
        text: '«**Was aber, wenn die Aufgaben schwierig sind?**» Bei anspruchsvollen Aufgaben hilft Übung nicht mehr. (F. 66 → 67)',
      },
      {
        t: 'study',
        title: 'Rote Ampeln im Fahrsimulator',
        source: 'Strayer & Johnston (2001) (F. 67)',
        method: '**Simuliertes Fahren:** bei rotem Signal bremsen. Gemessen: **übersehene rote Ampeln** und **Reaktionszeit** – ohne vs. mit Handy.',
        result: 'Mit Handy etwa **doppelt so viele übersehene rote Ampeln** (≈ **0,03 → 0,07**) und **langsamere Reaktion** (≈ **530 → 585 ms**).',
        takeaway: 'Telefonieren beim Fahren belastet die **zentrale Kognition** – schon kleine Verzögerungen verlängern den Bremsweg deutlich.',
      },
      { t: 'widget', w: 'doppelaufgabe' },
      { t: 'figure', fig: 'strayer' },
      {
        t: 'formula',
        name: 'Zusätzlicher Weg vor dem Bremsen',
        formula: 's = v · t = 22,2 m/s · 0,25 s ≈ 5,6 m',
        legend: [
          's: zusätzlich zurückgelegter Weg vor dem Bremsen',
          'v: Geschwindigkeit (80 km/h ≈ 22,2 m/s; km/h ÷ 3,6)',
          't: Reaktionsverzögerung (250 ms = 0,25 s)',
          'Folie: «250 ms ≙ 5,5 m bei 80 km/h» (Rundung)',
        ],
        source: 'F. 67',
      },
      {
        t: 'list',
        title: 'Lehrbuch: Strayer & Drews (2007) (LB S. 69)',
        items: [
          '**Freisprechen ist nicht besser** als Handy in der Hand.',
          '**Radio/Hörbuch stören nicht.**',
          '**Gespräche** belasten die **zentrale Kognition** (man erwartet Antworten).',
          '**Beifahrer** passen ihr Gespräch an die **Verkehrslage** an.',
        ],
      },
      {
        t: 'callout',
        tone: 'achtung',
        text: '**Freisprechanlage hilft nicht:** Das Problem ist das **Gespräch** (zentrale Kognition), nicht das Halten des Telefons. Radio/Hörbuch stören dagegen **nicht**.',
      },
    ],
  },
  {
    id: 'training',
    title: 'Teil 4 · Training: MOT und Videospiele',
    blocks: [
      {
        t: 'defs',
        items: [
          {
            term: 'Multiple Object Tracking (MOT)',
            text: '(a) Einige Punkte **kurz rot markiert** = Ziele → (b) alle schwarz, **bewegen sich durcheinander**; Ziele nur mit **Aufmerksamkeit** verfolgen → (c) **Stopp**: War der markierte Punkt ein Ziel? (F. 68)',
          },
          {
            term: '«Speed limit»',
            text: '**Maximale Geschwindigkeit**, bei der Verfolgen noch gelingt; **sinkt mit der Zahl der Ziele** (1 Ziel ≈ **16 °/s**, 4 Ziele ≈ **6 °/s**, 8 Ziele **< 1 °/s**). (F. 68)',
          },
        ],
      },
      { t: 'widget', w: 'mot' },
      { t: 'figure', fig: 'mot' },
      {
        t: 'callout',
        tone: 'merke',
        text: '**Trade-off Anzahl vs. Geschwindigkeit:** wenige Objekte schnell, viele nur langsam – **keine fixe Obergrenze** von «x Objekten». (F. 68)',
      },
      {
        t: 'study',
        title: 'Action-Videospiel vs. Tetris',
        source: 'Green & Bavelier (2006) (F. 69–71)',
        method:
          'Leitfrage: **Kann man Aufmerksamkeit mit Videospielen trainieren?** **Prä-Post-Vergleich** mit MOT (Anteil korrekter Antworten je Anzahl zu verfolgender Kreise). **Experimentalgruppe:** Action-Videospiel, **30 h** (N = 16). **Kontrollgruppe:** **Tetris** (N = 16).',
        result: 'Action-Gruppe im Nachtest **deutlich besser**, vor allem bei vielen Kreisen (**signifikant bei 4 und 6**). Tetris-Gruppe: Vor- und Nachtest **praktisch gleich**.',
        takeaway: '**Aufmerksamkeit ist trainierbar** – mit Aufgaben, die **verteilte Aufmerksamkeit auf viele Objekte** fordern.',
      },
      { t: 'widget', w: 'green-bavelier' },
      { t: 'figure', fig: 'gb-action' },
      { t: 'figure', fig: 'gb-tetris' },
      {
        t: 'callout',
        tone: 'pruefung',
        title: 'Warum eine Kontrollgruppe?',
        text: '**Testwiederholung allein** kann die Leistung verbessern. Die **Tetris-Gruppe** (auch ein Videospiel!) zeigt, dass **gerade das Actionspiel** wirkt – nicht Videospielen allgemein. (F. 71)',
      },
    ],
  },
  {
    id: 'bewusstsein',
    title: 'Teil 4 · Aufmerksamkeit und Bewusstsein',
    blocks: [
      { t: 'widget', w: 'bewusstsein' },
      { t: 'figure', fig: 'bewusstsein' },
      {
        t: 'list',
        title: 'Modell (F. 72)',
        items: [
          'Inputs werden **beachtet** oder **nicht beachtet**.',
          '**Beachtet** → **bewusst** (kann berichtet werden) **oder unbewusst**.',
          '**Nicht beachtet** → **nur unbewusst** → zeigt sich höchstens in verschiedenen Stufen des **Primings**.',
          '→ Aufmerksamkeit ist **notwendig, aber nicht hinreichend** für Bewusstsein.',
        ],
      },
      {
        t: 'defs',
        items: [
          {
            term: 'Priming',
            text: '**Erleichterte Verarbeitung** eines zuvor gesehenen Reizes **ohne Erinnerung** an ihn. (F. 72)',
          },
          {
            term: 'Unaufmerksamkeitsblindheit (inattentional blindness)',
            text: 'Ein **unerwartetes, gut sichtbares Objekt** wird **übersehen**, wenn die Aufmerksamkeit anderswo ist. (F. 73)',
          },
        ],
      },
      {
        t: 'p',
        text: '**Lehrbuch:** Nach **James (1890)** galt Aufmerksamkeit lange als an Bewusstsein gebunden; heute gilt das als unglücklich, weil viele Aufmerksamkeitsprozesse **unbewusst** laufen. Aufmerksamkeit **teilt die parallelen Systeme** (Wahrnehmung, Motorik, zentrale Kognition) mit ihren Flaschenhälsen **konkurrierenden Anforderungen zu**. (LB S. 74)',
      },
      {
        t: 'study',
        title: 'Gorilla im Lungen-CT',
        source: 'Drew, Võ & Wolfe (2013) (F. 73)',
        method: '**Radiologen** suchten in Lungen-CTs nach **Knoten**; im letzten Fall war ein **Gorilla** eingefügt, **48-mal grösser** als ein durchschnittlicher Knoten.',
        result: '**83 %** sahen den Gorilla **nicht**.',
        takeaway: 'Auch **hochgeübte Expertensuche** schützt nicht vor Unaufmerksamkeitsblindheit.',
      },
      {
        t: 'callout',
        tone: 'ergaenzung',
        text: 'Laut **Blickaufzeichnung** hatten die meisten, die den Gorilla übersahen, **direkt auf ihn geschaut**. [Web]',
      },
      {
        t: 'study',
        title: 'Gorilla im Basketball-Video',
        source: 'Simons & Chabris (1999) (LB S. 62–63)',
        method: 'Versuchspersonen **zählen die Pässe** eines Teams; ein Gorilla läuft durchs Bild.',
        result: 'Beim Zählen für das **weisse Team** bemerkten ihn nur ca. **8 %**, beim **schwarzen Team 67 %**; **passive Zuschauer** bemerkten ihn **immer**.',
        takeaway: 'Vorbild für Drew et al.: Was nicht beachtet wird, wird nicht bewusst.',
      },
      {
        t: 'callout',
        tone: 'achtung',
        text: '«**Ohne Aufmerksamkeit kein Bewusstsein**» heisst **nicht** «alles Beachtete wird bewusst» – Aufmerksamkeit ist **notwendig, nicht hinreichend**.',
      },
    ],
  },
];
