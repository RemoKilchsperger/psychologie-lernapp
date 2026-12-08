import type { Chapter } from '../model';

export const kap1: Chapter = {
  id: 'hypothesen',
  nr: 1,
  short: 'Hypothesen',
  title: 'Hypothesen',
  pages: 'S. 2–3',
  lit: 'F. 6–34 · LB Huber S. 31–62, 118–119',
  color: '#0ea5e9',
  kern: [
    'Eine wissenschaftliche Hypothese behauptet eine Beziehung zwischen **zwei oder mehr Variablen** (F. 13).',
    'Sie muss **alle vier Kriterien** erfüllen: empirisch untersuchbar, allgemein gültig, (implizit) Konditionalsatz, potentiell falsifizierbar (F. 22).',
    'Existenzaussagen («Es gibt …», «Manche …») und «kann»-Sätze sind nach den Folien **keine** wissenschaftlichen Hypothesen.',
    'Arten: **Unterschieds-** vs. **Zusammenhangshypothese**, **gerichtet** vs. **ungerichtet** (F. 26).',
    'Für die Prüfung wird die Sachhypothese in ein **statistisches Hypothesenpaar** übersetzt: H1 postuliert den Effekt, H0 negiert ihn (F. 31).',
    'Hypothesen und Auswertung werden **vor** der Datenerhebung festgelegt (LB S. 119).',
  ],
  sections: [
    {
      id: 'kreislauf',
      title: 'Hypothesen im Forschungskreislauf',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Hypothese', text: 'Vermutung bzw. Annahme über einen Sachverhalt oder Zusammenhang (F. 6); nach Huber die **vermutete Antwort auf eine Forschungsfrage** (LB S. 31), auch **Sachhypothese** genannt (LB S. 32).' },
          ],
        },
        { t: 'figure', fig: 'forschungskreislauf' },
        {
          t: 'list',
          items: [
            'Hypothesen werden aus der **Theorie** abgeleitet und geprüft → Hypothesenentscheidung (annehmen/ablehnen) → Erkenntnisse fliessen in die Theorie zurück → neue Hypothesen (F. 9).',
            'Untersucht wird eine **Stichprobe**, die Hypothese gilt für die **Population** (F. 8).',
            'Universelle Hypothesen lassen sich **nicht verifizieren**, nur bestätigen bzw. bewähren (LB S. 52).',
            'Entstehung: kein Rezept – Beschäftigung mit dem Gegenstand, Forschungsstand, Alltagserfahrung, qualitative Ansätze wie Grounded Theory (F. 10). Für die Wahrheit einer Hypothese ist ihre Herkunft egal (LB S. 38).',
          ],
        },
      ],
    },
    {
      id: 'kriterien',
      title: 'Die vier Kriterien einer wissenschaftlichen Hypothese',
      blocks: [
        { t: 'p', text: 'Grundbedingung: Die Hypothese behauptet eine mehr oder weniger präzise **Beziehung zwischen zwei oder mehr Variablen** (F. 13). Alltagshypothesen beziehen sich oft auf Einzelfälle oder sind Wertungen (F. 11). **Alle vier** Kriterien müssen erfüllt sein (F. 22).' },
        {
          t: 'table',
          head: ['Kriterium', 'Bedeutung', 'Gegenbeispiel (nicht erfüllt)'],
          rows: [
            ['1. empirisch untersuchbar', 'bezieht sich auf reale, beobachtbare Sachverhalte (F. 14)', '«Huckleberry Finn hätte es nie an die FH geschafft»; «Menschen im 16. Jh. waren zufriedener» (F. 15)'],
            ['2. allgemein gültig', 'geht über den Einzelfall hinaus (Generalisierbarkeit) (F. 16)', '«Es gibt Frauen, die gerne putzen» (Existenzaussage); «Herr X hat braune Augen» (F. 17)'],
            ['3. Konditionalsatz', 'zumindest implizit **Wenn-Dann** oder **Je-Desto** (F. 18)', '«Essen *kann* glücklich machen» – «kann» = nur Möglichkeit (F. 19)'],
            ['4. falsifizierbar', 'widersprechende Ereignisse müssen denkbar sein; Voraussetzung **begriffliche Invarianz**; Tautologien sind nie falsifizierbar (F. 20)', '«Manche Menschen sind niemals aggressiv» (F. 21)'],
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Empirisch untersuchbar', text: 'Kriterium 1: Die Hypothese bezieht sich auf reale, beobachtbare Sachverhalte (F. 14).' },
            { term: 'Allgemein gültig', text: 'Kriterium 2: Die Hypothese geht über den Einzelfall bzw. ein singuläres Ereignis hinaus (F. 16).' },
            { term: 'Konditionalsatz', text: 'Kriterium 3: Die Hypothese lässt sich (zumindest implizit) als **Wenn-Dann** oder **Je-Desto** formulieren (F. 18).' },
            { term: 'Falsifizierbarkeit', text: 'Kriterium 4: Es müssen Ereignisse denkbar sein, die der Hypothese widersprechen. Voraussetzung ist begriffliche Invarianz (F. 20). Huber: **Kritisierbarkeit** – eine Hypothese, die alles erklärt, erklärt nichts (LB S. 57–59).' },
            { term: 'Begriffliche Invarianz', text: 'Die Begriffe der Hypothese sind eindeutig definiert und bleiben gleich. «Jüngere sind cooler» ist nur falsifizierbar, wenn «cool» definiert ist (F. 21).' },
          ],
        },
        { t: 'callout', tone: 'beispiel', title: 'Implizit heisst umformulierbar', text: '«Frauen sind intelligenter als Männer» → «Wenn eine Person eine Frau ist, dann ist sie intelligenter als eine Person, die ein Mann ist» (F. 18).' },
        { t: 'uebung', id: 'hypothesen-check' },
        {
          t: 'callout',
          tone: 'lb',
          text: 'Huber behandelt **existenzielle Hypothesen** als (selten verwendete) Hypothesen mit eigenen Prüfbedingungen (LB S. 47–53) und gliedert die Vorbedingungen anders (Widerspruchsfreiheit, Kritisierbarkeit, Operationalisierbarkeit, Aufstellung vor Prüfung). **Für die Prüfung gelten die 4 Kriterien der Folien** → Existenzaussagen sind keine wissenschaftlichen Hypothesen. «Empirischer Gehalt» meint bei Huber den Informationsgehalt (LB S. 62), auf F. 14 die empirische Untersuchbarkeit.',
        },
      ],
    },
    {
      id: 'arten',
      title: 'Arten von Hypothesen',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Unterschiedshypothese', text: 'Behauptet einen Unterschied zwischen Gruppen oder Bedingungen; meist **Wenn-Dann** formuliert (F. 26).' },
            { term: 'Zusammenhangshypothese', text: 'Behauptet einen Zusammenhang (Korrelation) zweier Variablen; meist **Je-Desto**. Sie behauptet **keine Kausalität** (LB S. 34).' },
            { term: 'Gerichtete Hypothese', text: 'Die Richtung ist festgelegt: «grösser als», «je mehr, desto weniger» (F. 26). Statistisch einseitig.' },
            { term: 'Ungerichtete Hypothese', text: 'Behauptet nur, dass es einen Unterschied bzw. Zusammenhang gibt, ohne Richtung (F. 26). Statistisch zweiseitig.' },
          ],
        },
        { t: 'p', text: 'Daneben nennen die Folien die **Veränderungshypothese** (nicht weiter erläutert) (F. 26).' },
        {
          t: 'compare',
          items: [
            { title: 'Zusammenhang, gerichtet', text: '«**Je mehr** Stress, **desto tiefer** die Leistung.»' },
            { title: 'Unterschied, gerichtet', text: '«**Wenn** viel Stress, **dann** tiefere Leistung als bei wenig Stress.»' },
          ],
        },
        { t: 'callout', tone: 'merke', text: 'Dieselbe inhaltliche Aussage kann je nach Formulierung eine Zusammenhangs- oder eine Unterschiedshypothese sein (F. 28). Entscheidend ist, ob Gruppen verglichen werden (Wenn-Dann) oder ein kontinuierlicher Zusammenhang behauptet wird (Je-Desto).' },
      ],
    },
    {
      id: 'statistisch',
      title: 'Statistische Hypothesen',
      blocks: [
        { t: 'p', text: 'Die inhaltliche Hypothese wird transformiert, indem das erwartete Ergebnis **quantitativ** formuliert wird (F. 30). Beispiel: «Leben in der Stadt ist psychisch belastender als auf dem Land» → Stichprobe: *M*Stadt > *M*Dorf; Population: *µ*Stadt > *µ*Dorf.' },
        {
          t: 'defs',
          items: [
            { term: 'Alternativhypothese (H1)', text: 'Postuliert den Effekt; sie ist die Umsetzung der Sachhypothese (F. 31; LB S. 118).' },
            { term: 'Nullhypothese (H0)', text: 'Negiert den Effekt. H0 und H1 schliessen sich aus und decken zusammen alle Möglichkeiten ab (F. 31).' },
            { term: 'M vs. µ', text: '*M* = Mittelwert in der Stichprobe; *µ* = Mittelwert in der Population. Statistische Hypothesen beziehen sich eigentlich auf die Population (F. 30).' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'ungerichtet (2-seitig)', text: 'H0: µ1 = µ2   ·   H1: µ1 ≠ µ2' },
            { title: 'gerichtet (1-seitig)', text: 'H0: µ1 ≤ µ2   ·   H1: µ1 > µ2' },
          ],
        },
        {
          t: 'list',
          items: [
            'Prüfkriterien: **statistische Signifikanz** und **Effektgrösse** (F. 31).',
            'Hypothesen und Verfahren werden **vor der Datenerhebung** festgelegt (LB S. 119). Nachträglich angepasste Hypothesen können an den Daten nicht scheitern (LB S. 60–62).',
            'Beispiel Sitzordnung (F. 33): «Wenn Studierende vorne sitzen, dann erzielen sie eine bessere Note als hinten» → H1: *M*vorne > *M*hinten, H0: *M*vorne ≤ *M*hinten. UV = Sitzposition, AV = Prüfungsnote.',
          ],
        },
        { t: 'callout', tone: 'achtung', text: 'Das Gleichheitszeichen gehört **immer zur H0** (=, ≤ oder ≥). Bei einer gerichteten H1 «grösser als» lautet die H0 «kleiner **oder gleich**».' },
        { t: 'uebung', id: 'h0-h1' },
        { t: 'callout', tone: 'lb', text: 'Die Lösung auf F. 33 notiert mit *M*; nach F. 30 bezieht sich die statistische Hypothese eigentlich auf die Population (*µ*).' },
      ],
    },
  ],
};

export const kap2: Chapter = {
  id: 'messen',
  nr: 2,
  short: 'Variablen & Messen',
  title: 'Variablen, Operationalisieren und Messen',
  pages: 'S. 4–7',
  lit: 'F. 40–114 · LB Huber S. 24–26, 70–71, 87–97',
  color: '#10b981',
  kern: [
    'Eine **Variable** hat mindestens zwei Ausprägungen; Ausprägungen müssen **erschöpfend** und **gegenseitig ausschliessend** sein (F. 40–47).',
    'Drei Einteilungen: **manifest/latent**, **diskret/stetig**, Funktion als **UV, AV, Moderator** (F. 49).',
    '**Operationalisieren** = latenten Begriffen manifeste Indikatoren zuordnen; **Messen** = Zahlen so zuordnen, dass empirische Relationen erhalten bleiben (homomorphe Abbildung) (F. 87, 97–98).',
    'Das **Skalenniveau** (nominal < ordinal < intervall < verhältnis) bestimmt, welche Aussagen erlaubt sind (F. 99–102).',
    '**Reliabilität** = Genauigkeit der Messung, **Validität** = misst, was es messen soll. Validität setzt Reliabilität voraus, nicht umgekehrt (F. 105–106).',
  ],
  sections: [
    {
      id: 'variable',
      title: 'Variable und Merkmalsausprägung',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Variable', text: 'Symbol für die Menge der Ausprägungen eines Merkmals; hat **mindestens 2 Ausprägungen** (sonst Konstante) (F. 40). Merkmale variieren über die Zeit oder zwischen Personen.' },
            { term: 'Merkmalsausprägung', text: 'Konkreter Zustand bzw. Abstufung einer Variable. Faustregel: Ausprägungen sind oft Adjektive (rot, schlecht), Variablen eher abstrakte Begriffe (Farbe, Wettersituation) (F. 41, 43).' },
          ],
        },
        {
          t: 'list',
          items: [
            'Ausprägungen müssen **erschöpfend** sein (alle Antworten abgedeckt → Option «Andere») und **gegenseitig ausschliessend** («0–3 GB» und «3–5 GB» überlappen bei genau 3 GB) (F. 45–47).',
            'Variablen sind innerhalb eines Designs definiert: «Alter» kann exakte Jahre oder Kategorien sein, z. B. für Anonymität (F. 47–48). Huber: **Variablenselektion** – man wählt die relevant erscheinenden Variablen aus (LB S. 25–26).',
          ],
        },
      ],
    },
    {
      id: 'typen',
      title: 'Typen von Variablen',
      blocks: [
        { t: 'p', text: 'Drei Einteilungen (F. 49): nach **empirischer Zugänglichkeit**, nach **Art der Ausprägungen** und nach **Funktion in der Untersuchung**.' },
        {
          t: 'compare',
          items: [
            { title: 'Manifest', sub: 'direkt beobachtbar', text: 'Trinkgeld, Anzahl gelöster Aufgaben, Herzrate, Pupillendurchmesser (F. 49, 52, 54).' },
            { title: 'Latent', sub: 'nicht direkt beobachtbar', text: 'Hypothetisches Konstrukt hinter einer manifesten Variable: Grosszügigkeit, Wissen, Stresslevel, Motivation (F. 49–50). Huber: beobachtungsfern (LB S. 24).' },
          ],
        },
        { t: 'callout', tone: 'merke', text: 'Physiologische Messgrössen (Herzrate, Hautleitfähigkeit) sind **manifest**; das Konstrukt dahinter (Stress, Angst) ist **latent** (F. 54).' },
        {
          t: 'defs',
          items: [
            { term: 'Manifeste Variable', text: 'Direkt beobachtbare Variable, z. B. Trinkgeld, Anzahl gelöster Aufgaben, Herzrate (F. 49, 52).' },
            { term: 'Latente Variable', text: 'Nicht direkt beobachtbares, hypothetisches Konstrukt, das einer manifesten Variable zugrunde liegt, z. B. Motivation, Wissen (F. 49–50).' },
            { term: 'Diskrete Variable', text: 'Begrenzte Anzahl Ausprägungen. **Dichotom** = genau 2 (Wahlrecht, Schwangerschaftstest), **polytom** = mehr als 2 (Anzahl Geschwister; Note in Halbnoten 1.0–6.0 = 11 Ausprägungen) (F. 55, 58, 62).' },
            { term: 'Stetige Variable', text: 'Unendlich viele Ausprägungen in jedem Intervall: Gewicht, Länge, Zeit – Bearbeitungszeit auch dann, wenn sie in Minuten erfasst wird (F. 56, 60). Entscheidend ist das **Merkmal**, nicht die Messgenauigkeit.' },
          ],
        },
        { t: 'p', text: 'In der Statistik entspricht diskret ungefähr «kategorial» und stetig ungefähr «metrisch/quantitativ» (F. 56).' },
        { t: 'uebung', id: 'variablentyp' },
        {
          t: 'defs',
          items: [
            { term: 'Unabhängige Variable (UV)', text: 'Prädiktor (engl. *independent variable*): beeinflusst bzw. erklärt die AV. Ausprägungen werden durch **Selektion** (Rauchende vs. Nichtrauchende) oder **Manipulation** (Dosierung) festgelegt (F. 63–64). Im Experiment mind. 2 Stufen, auch Faktor/Treatment; Stufen = Bedingungen (LB S. 70).' },
            { term: 'Abhängige Variable (AV)', text: 'Kriterium (engl. *dependent variable*): wird nur **gemessen** (F. 64).' },
            { term: 'Moderatorvariable', text: 'Dritte Variable, die den Zusammenhang zwischen UV und AV **verstärkt oder abschwächt** (Lärm schwächt den Effekt Schlafmittel → Schlafdauer) (F. 67). Oft Eigenschaften von Situationen/Personen, unabhängig von der UV (F. 70). Wichtig für die Generalisierung (LB S. 71).' },
            { term: 'Mediatorvariable', text: 'Vermittler in der Kausalkette UV → Mediator → AV, von der UV beeinflusst (Mediennutzung → Schlafprobleme → Schulleistung) (F. 71–72). **Nicht prüfungsrelevant.**' },
          ],
        },
        { t: 'figure', fig: 'moderator' },
        {
          t: 'list',
          title: 'UV und AV in der Hypothese',
          items: [
            'Rein **deskriptive** Studien haben keine UV/AV (F. 64).',
            'UV steht im **Wenn-/Je-Teil**, AV im **Dann-/Desto-Teil**. Wenn-Dann v. a. bei diskreter UV (Schlafmittel ja/nein → Schlafdauer), Je-Desto bei stetiger UV (Lernzeit → Note) (F. 65–66).',
            'Prüfungsaufgaben-Typ: UV (mit Ausprägungen) und AV (mit Messung) in Studienbeschreibungen erkennen; Studien können mehrere UVn und AVn haben (F. 73–77).',
          ],
        },
        { t: 'uebung', id: 'uv-av' },
        {
          t: 'list',
          title: 'Störvariable, Konfundierung, Kontrolle (Einführung)',
          items: [
            'Übersehene Variablen werden zu **Störvariablen**; im Extremfall ist die Störvariable für den Effekt verantwortlich (F. 68).',
            '**Konfundierung**: Eine UV-Ausprägung tritt systematisch mit einer bestimmten Störvariablen-Ausprägung auf (Placebo-Gruppe immer bei offenem Fenster) → Effekt nicht trennbar (F. 68–69).',
            'Gegenmassnahmen: bei der Planung mitdenken, Kontrollvariable miterheben, Konstanthalten, Ausschalten (schallisolierter Raum), als weitere UV aufnehmen, bei der Interpretation Alternativerklärungen prüfen (F. 69–70).',
          ],
        },
      ],
    },
    {
      id: 'operationalisieren',
      title: 'Operationalisieren',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Operationalisieren', text: 'Den (latenten) Begriffen der Hypothese werden beobachtbare (manifeste) Phänomene zugeordnet → die Hypothese wird überprüfbar (F. 87). Die Wahl des Indikators beruht auf einer Theorie über den Zusammenhang latent–manifest (Angst → Gesichtsausdruck) (F. 88).' },
            { term: 'Indikator', text: 'Beobachtbares (manifestes) Phänomen, das einem latenten Begriff zugeordnet wird, z. B. Gesichtsausdruck für Angst (F. 88, 94).' },
          ],
        },
        { t: 'figure', fig: 'operationalisieren' },
        {
          t: 'list',
          items: [
            'Indikatoren **theoretisch begründen** und Entscheidungen transparent machen – verschiedene Operationalisierungen führen zu verschiedenen Ergebnissen (F. 89).',
            'Umgekehrt muss **jeder Indikator** (jede Fragebogenfrage) einem Begriff der Hypothese zugeordnet sein; Irrelevantes (Einkommen …) weglassen, auch aus ethischen Gründen (F. 91).',
            'Bsp. «Hunger» (F. 93; LB 87): Dauer des Nahrungsentzugs, Blutzucker, Magenkontraktion, Speichelfluss, gegessene Menge, Essgeschwindigkeit, Kosten/Nutzen-Verhalten, Befragung, subjektiver Wert.',
            'Huber: Eine schlechte Operationalisierung macht die Prüfung wertlos; ihre Güte heisst **Konstruktvalidität** (LB S. 88).',
          ],
        },
        { t: 'figure', fig: 'angst-lernen' },
      ],
    },
    {
      id: 'messen',
      title: 'Messen und Skalenniveaus',
      blocks: [
        {
          t: 'list',
          title: 'Erhebungsmethoden (F. 95–96)',
          items: [
            '**Verhaltensbeobachtung** (Analyseschema; mit standardisierten Kriterien eher objektiv)',
            '**Befragung** (häufigste Methode; schriftlich/mündlich, offen/geschlossen; Zugang zu innerem Erleben)',
            '**Tests** (Fähigkeiten, z. B. Reaktionszeit, IQ; objektiv, aber begrenzt einsetzbar)',
            '**Physiologische Messungen** (Hautleitfähigkeit, Eye-Tracking). Huber nennt zusätzlich die Analyse von **Verhaltensspuren** (LB S. 90–91).',
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Messen', text: 'Zuordnung von Zahlen (Messwerten) zu Objekten nach festgelegten Regeln, sodass **empirische Relationen** («ist ängstlicher als») durch **numerische Relationen** («ist grösser als») abgebildet werden (F. 97). Noten würfeln wäre regelgeleitet, aber keine sinnvolle Messung.' },
            { term: 'Homomorphe Abbildung', text: 'Ziel des Messens: jedes Objekt erhält **genau einen** Wert, die Beziehungen zwischen den Objekten bleiben erhalten (→ erschöpfend + ausschliessend) (F. 98).' },
          ],
        },
        { t: 'figure', fig: 'homomorph' },
        { t: 'figure', fig: 'skalen' },
        {
          t: 'table',
          head: ['Skala', 'Erlaubte Aussagen', 'Beispiele'],
          rows: [
            ['**Nominal**', 'nur gleich/verschieden', 'Geschlecht (1 = Frau, 2 = Mann; Mittelwert 1.6 sinnlos → Prozentverteilung), Telefonnummern (F. 99–100)'],
            ['**Ordinal**', 'Rangfolge (grösser/kleiner), Abstände unbekannt', 'Bildungsabschluss, militärische Ränge (F. 101). Faustregel: Komparativ möglich (LB S. 96)'],
            ['**Intervall**', 'gleiche Abstände, willkürlicher Nullpunkt → **keine** Verhältnisaussagen', 'Temperatur in °C, IQ (F. 101, 104)'],
            ['**Verhältnis**', 'natürlicher Nullpunkt (0 = nichts) → Verhältnisaussagen («doppelt so»)', 'Länge, Gewicht, Fernsehkonsum in Minuten (F. 101, 104)'],
          ],
          caption: 'Eine höhere Skala erlaubt alle Aussagen der tieferen (F. 102). Möglichst hohes Skalenniveau wählen (F. 111). SPSS: Intervall + Verhältnis = «metrisch» (F. 100).',
        },
        {
          t: 'defs',
          items: [
            { term: 'Nominalskala', text: 'Nur Aussagen über Gleichheit/Verschiedenheit; Zahlen sind Namen (Geschlecht, Telefonnummer). Kein Mittelwert, sondern Prozentverteilung (F. 99–100).' },
            { term: 'Ordinalskala', text: 'Rangfolge, aber unbekannte Abstände (Bildungsabschluss, militärische Ränge). Faustregel: Komparativ möglich (F. 101; LB S. 96).' },
            { term: 'Intervallskala', text: 'Gleiche Abstände, aber willkürlicher Nullpunkt → keine Verhältnisaussagen (°C, IQ) (F. 101, 104).' },
            { term: 'Verhältnisskala', text: 'Natürlicher Nullpunkt (0 = nichts vorhanden) → Verhältnisaussagen wie «doppelt so lang» (Länge, Minuten Fernsehkonsum) (F. 101, 104).' },
          ],
        },
        { t: 'callout', tone: 'achtung', text: '**IQ und °C sind Intervall**, nicht Verhältnis: Ein IQ von 140 ist nicht «doppelt so intelligent» wie 70, und 20 °C ist nicht «doppelt so warm» wie 10 °C.' },
        { t: 'uebung', id: 'skalenniveau' },
        { t: 'callout', tone: 'lb', text: 'Huber unterscheidet zusätzlich eine **Absolutskala** (natürlicher Nullpunkt und natürliche Einheit, z. B. Anzahl Gruppenmitglieder; LB S. 95, 97). Prüfungsrelevant sind die 4 Skalen der Folien.' },
      ],
    },
    {
      id: 'guete',
      title: 'Gütekriterien und Wahl der Operationalisierung',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Reliabilität', text: 'Zuverlässigkeit: Grad der **Genauigkeit** der Messung; betrifft v. a. das **Messen** (Fieberthermometer zeigt unter gleichen Bedingungen den gleichen Wert) (F. 105).' },
            { term: 'Validität (Messinstrument)', text: 'Gültigkeit: Misst das Instrument, **was es messen soll**? Betrifft v. a. das **Operationalisieren** (F. 106). Nicht zu verwechseln mit der internen/externen Validität einer Studie.' },
            { term: 'Decken-/Bodeneffekt', text: 'Antworten kleben am höchsten bzw. tiefsten möglichen Wert → Unterschiede werden unsichtbar; vermeiden (F. 111).' },
          ],
        },
        { t: 'callout', tone: 'merke', text: 'Validität setzt Reliabilität voraus – aber **reliabel ≠ valide**: Ein Fieberthermometer zur Intelligenzmessung misst sehr reliabel, aber nicht valide (F. 106; LB 88).' },
        {
          t: 'list',
          title: 'Auswahl der Operationalisierung (F. 109–111)',
          items: [
            'Zuerst Reliabilität/Validität → **bewährte Instrumente** bevorzugen; praktisch: Vergleichbarkeit, Zumutbarkeit.',
            'Im Experiment: **UV-Stufen ausreichend verschieden** (nicht 0.5 °C Unterschied), **AV ausreichend fein** (nicht nur 0/1/≥2 Fehler).',
            'Operationalisieren und Messen sind in der Praxis oft nicht klar trennbar (F. 114).',
          ],
        },
      ],
    },
  ],
};
