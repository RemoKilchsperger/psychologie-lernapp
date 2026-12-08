import type { Chapter } from '../model';

export const kap5: Chapter = {
  id: 'stichproben',
  nr: 5,
  short: 'Stichproben',
  title: 'Stichprobenauswahl und externe Validität',
  pages: 'S. 10–12',
  lit: 'F. 169–197 · LB Huber S. 115',
  color: '#ec4899',
  kern: [
    'Ziel der Stichprobe: Ergebnisse angemessen auf die **Population** zurückgeneralisieren (Induktionsschluss) (F. 169).',
    '**Repräsentativität ≠ Stichprobengrösse**: Auswahlfehler führen zu Verzerrungen, auch bei riesigen Stichproben (Literary Digest 1936) (F. 173).',
    '**Probabilistische** Verfahren (einfach, systematisch, geschichtet, Klumpen) können repräsentativ sein; **nicht-probabilistische** (Gelegenheit, Quote, Schneeball, gezielt) nicht (F. 176, 185).',
    '**Zufallsauswahl** (→ externe Validität) und **Zufallszuteilung** (→ interne Validität) sind zwei unabhängige Schritte (F. 192).',
  ],
  sections: [
    {
      id: 'grundbegriffe',
      title: 'Grundbegriffe',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Population', text: 'Grundgesamtheit: alle *N* Beobachtungseinheiten, über die Aussagen gemacht werden. **Vollerhebung** = alle *N*; **Stichprobenerhebung** = Ausschnitt mit *n* Objekten (F. 170). Vollerhebung ist meist unmöglich (unendlich, unbekannt, zu gross).' },
            { term: 'Repräsentative Stichprobe', text: 'Ihre Zusammensetzung ähnelt der Population möglichst stark: **spezifisch** repräsentativ (einige relevante Merkmale) vs. **global** repräsentativ (nahezu alle Merkmale) (F. 172).' },
          ],
        },
        {
          t: 'study',
          title: 'Literary-Digest-Umfrage',
          source: '1936, Roosevelt vs. Landon (F. 173)',
          method: 'Eine Zeitschrift befragte eine riesige Zahl Personen zur US-Präsidentschaftswahl.',
          result: 'Die Vorhersage lag falsch – die Auswahl war verzerrt.',
          takeaway: '**Repräsentativität ≠ Stichprobengrösse.** Ein Auswahlfehler führt zu Verzerrungen und falschen Schätzungen, egal wie gross die Stichprobe ist.',
        },
      ],
    },
    {
      id: 'verfahren',
      title: 'Auswahlverfahren',
      blocks: [
        { t: 'figure', fig: 'stichproben' },
        {
          t: 'compare',
          items: [
            { title: 'Probabilistisch', text: 'Alle Elemente haben eine gleiche (bekannte) Auswahlwahrscheinlichkeit; nur so repräsentativ, aber aufwändig und teuer (F. 176).' },
            { title: 'Nicht-probabilistisch', text: 'Auswahlwahrscheinlichkeiten unbekannt → nicht repräsentativ (F. 176, 185).' },
          ],
        },
        {
          t: 'table',
          head: ['Verfahren', 'Vorgehen', 'Vor-/Nachteile'],
          rows: [
            ['**Einfache Zufallsstichprobe**', 'aus **vollständiger Liste** zufällig ziehen (Zufallszahlen, random.org) (F. 177)', '+ global repräsentativ; − aufwändig, kleine Subgruppen kaum erfassbar (F. 178)'],
            ['**Systematische Stichprobe**', 'ab Startpunkt **jedes n-te** Element (jeder 10. Website-Besucher) (F. 179)', '+ pragmatische Annäherung, auch für unendliche Populationen; − kleine Subgruppen'],
            ['**Geschichtete Zufallsstichprobe**', 'Population in homogene **Schichten** (relevante Merkmale), Zufallsziehung **je Schicht**; proportional oder disproportional (F. 180)', '+ spezifisch repräsentativ, Minderheiten erfasst, genauer; − Liste pro Schicht, nicht alle Merkmale schichtbar (F. 181)'],
            ['**Klumpenstichprobe**', 'zufällig **ganze natürliche Gruppen** (Klumpen) ziehen und **vollständig** untersuchen (F. 182)', '+ Liste der Klumpen genügt; − eingeschränkt repräsentativ, Klumpeneffekt (F. 183)'],
            ['**Gelegenheits-/Ad-hoc-Stichprobe**', 'willkürlich: wer verfügbar ist (F. 185)', 'häufigste Art (oft Studierende) (LB S. 115); nicht repräsentativ'],
            ['**Quotenstichprobe**', 'bewusst: Merkmale in vorgegebener Häufigkeit, Auswahl durch Interviewende (F. 185)', 'kontrolliert die Struktur, aber **nicht** probabilistisch'],
            ['**Schneeballverfahren; gezielte Auswahl**', 'Teilnehmende vermitteln weitere [Ergänzung]; extreme oder (un)typische Fälle (F. 185)', 'nicht repräsentativ'],
          ],
          caption: 'Theoretische Stichprobe und qualitativer Stichprobenplan sind nicht prüfungsrelevant (F. 186).',
        },
        {
          t: 'defs',
          items: [
            { term: 'Einfache Zufallsstichprobe', text: 'Zufällige Ziehung aus einer vollständigen Liste der Population; global repräsentativ, aber aufwändig (F. 177–178).' },
            { term: 'Systematische Stichprobe', text: 'Ab einem Startpunkt wird jedes n-te Element gezogen (jeder 10. Website-Besucher); auch für unendliche Populationen (F. 179).' },
            { term: 'Geschichtete Zufallsstichprobe', text: 'Population wird in homogene Schichten geteilt, in **jeder Schicht** wird zufällig gezogen; proportional (Anteile wie in der Population) oder disproportional (F. 180).' },
            { term: 'Klumpenstichprobe', text: 'Zufällig gezogen werden ganze natürliche Gruppen (Schulklassen, Spitäler), die **vollständig** untersucht werden (F. 182).' },
            { term: 'Klumpeneffekt', text: 'Klumpen sind in sich homogen und untereinander verschieden → die Schätzung wird ungenauer (F. 183).' },
            { term: 'Quotenstichprobe', text: 'Bewusste Auswahl: Merkmale kommen in vorgegebener Häufigkeit vor, die Interviewenden wählen die Personen aus → **nicht probabilistisch** (F. 185).' },
            { term: 'Gelegenheitsstichprobe', text: 'Ad-hoc-Stichprobe: Wer verfügbar ist, nimmt teil (z. B. Mail-Aufruf, Studierende) → nicht repräsentativ (F. 185).' },
          ],
        },
        { t: 'figure', fig: 'geschichtet' },
        { t: 'callout', tone: 'achtung', text: '**Geschichtet** = in **jeder** Schicht wird gezogen (einzelne Personen). **Klumpen** = es werden **ganze Gruppen** gezogen und vollständig untersucht. Die **Quotenstichprobe** sieht aus wie eine geschichtete, ist aber nicht zufällig.' },
        { t: 'uebung', id: 'stichprobe' },
      ],
    },
    {
      id: 'zufall',
      title: 'Zufallsauswahl vs. Zufallszuteilung',
      blocks: [
        { t: 'figure', fig: 'zufall' },
        {
          t: 'defs',
          items: [
            { term: 'Zufallsauswahl (random selection)', text: 'Zufällige Ziehung der Stichprobe aus der Population → **Repräsentativität** → relevant für die **externe** Validität (F. 192).' },
            { term: 'Zufallszuteilung (random assignment)', text: 'Zufällige Verteilung der Stichprobe auf die Bedingungen → **vergleichbare Gruppen** → relevant für die **interne** Validität (F. 192).' },
          ],
        },
        { t: 'callout', tone: 'merke', text: 'Zwei **unabhängige** Schritte: Eine Gelegenheitsstichprobe kann zufällig auf Gruppen verteilt werden → **hohe interne, eingeschränkte externe** Validität (F. 192).' },
      ],
    },
    {
      id: 'gefahren',
      title: 'Gefahren für die externe Validität',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Stichprobe → Population', bullets: ['Selektionsverzerrung (unvollständige Liste)', 'Studierendenstichproben', '*volunteer bias*, Selbstselektion', 'sehr spezifische Teilnehmende', 'selektive Drop-outs (F. 195)'] },
            { title: 'Studie → Alltag', bullets: ['Labor vs. Feld', '*novelty effect*: Verhalten wegen der neuen Studiensituation verändert', 'Versuchsleitereffekt (F. 196)'] },
            { title: 'Studie → andere Studie', bullets: ['Replikation', 'Reproducibility Project: Psychology (Open Science Collaboration 2015): nur **39 von 100** Befunden repliziert → Zurückhaltung bei der Interpretation (F. 197)'] },
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Volunteer bias', text: 'Freiwillige Teilnehmende unterscheiden sich systematisch von Nicht-Teilnehmenden (Selbstselektion) → Gefahr für die externe Validität (F. 195).' },
            { term: 'Novelty effect', text: 'Verhalten verändert sich, weil die Studiensituation neu ist → Gefahr für die Generalisierung Studie → Alltag (F. 196).' },
          ],
        },
      ],
    },
  ],
};

export const kap6: Chapter = {
  id: 'faktoriell',
  nr: 6,
  short: 'Faktoriell & Within',
  title: 'Faktorielle Designs und Within-Subjects-Designs',
  pages: 'S. 13',
  lit: 'F. 205–224 · LB Huber S. 162–167',
  color: '#14b8a6',
  kern: [
    '**Faktoren = Anzahl UVn**, **Gruppen/Bedingungen = Stufen**. Ein Zwei-Gruppen-Plan ist **einfaktoriell** (F. 205).',
    'Notation a × b: Anzahl Zahlen = Anzahl UVn, jede Zahl = Stufen, **Produkt = Anzahl Bedingungen** (F. 212).',
    'Ein zweifaktorieller Plan prüft **3 Hypothesen**: Haupteffekt A, Haupteffekt B, Interaktion A×B (F. 213).',
    '**Interaktion**: Die Wirkung eines Faktors hängt von der Stufe des anderen ab – im Diagramm nicht-parallele Linien (F. 224; LB S. 162–163).',
    '**Within-Subjects**: jede Person erlebt mehrere Bedingungen – ökonomisch und sensitiv, aber Reihenfolge-Effekte. **Within ≠ Messwiederholung** (F. 215–217).',
  ],
  sections: [
    {
      id: 'faktoriell',
      title: 'Faktorielle Designs',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Faktor', text: 'Eine UV im Versuchsplan. Anzahl Faktoren = Anzahl UVn; Anzahl Gruppen = Anzahl Ausprägungen (Stufen) der UV (F. 205).' },
            { term: 'Einfaktorielles Design', text: 'Eine UV: mit 2 Stufen Zwei-Gruppen-Plan, mit >2 Stufen Mehr-Gruppen-Plan. Treatment- + Kontrollgruppe (unbehandelt oder scheinbar unbehandelt) oder zwei Treatmentgruppen (F. 206–207).' },
            { term: 'Mehrfaktorielles Design', text: 'Mehrere UVn, eine AV; 2 UVn = zweifaktoriell usw. Meist Mehr-Gruppen-/Between-Subjects-Pläne (F. 209, 212).' },
            { term: 'Haupteffekt', text: 'Wirkung **eines** Faktors auf die AV, gemittelt über die Stufen der anderen Faktoren (F. 213).' },
            { term: 'Interaktion', text: 'Wechselwirkung: Die Wirkung eines Faktors **hängt von der Ausprägung des anderen ab** (F. 224); im Diagramm nicht-parallele Linien (LB S. 162–163). Bei 2 Faktoren: Interaktion 1. Ordnung.' },
          ],
        },
        {
          t: 'list',
          title: 'Warum mehrfaktoriell? (F. 210–211)',
          items: [
            '**realitätsnäher**: mehrere Faktoren wirken zusammen',
            '**Interaktionen entdecken**: Yoga wirkt nur bei Älteren gegen Depression',
            '**vermutete Störvariable als UV kontrollieren**: Kaffee bei TV-Konsum → Schlafqualität',
          ],
        },
        { t: 'figure', fig: 'zwei-mal-zwei' },
        {
          t: 'formula',
          name: 'Faktorielle Pläne zählen',
          formula: 'a × b × c  →  Bedingungen = a · b · c',
          legend: [
            'Anzahl Zahlen = Anzahl **UVn** (Faktoren); jede Zahl = **Stufen** dieser UV (F. 212).',
            'Haupteffekte = Anzahl Faktoren *k*; Interaktionen 1. Ordnung = Paare von Faktoren; bei 3 Faktoren zusätzlich 1 Interaktion 2. Ordnung (F. 221).',
            '**Between**: Personen = Bedingungen × Personen pro Bedingung. **Within**: alle erleben alle Bedingungen → Personen = Personen pro Bedingung (F. 221).',
          ],
          source: 'F. 212, 221',
        },
        { t: 'callout', tone: 'beispiel', title: 'Beispiel 2 × 3 × 2 (F. 221)', text: ['3 Faktoren, 2 · 3 · 2 = **12 Bedingungen**.', 'Between mit 30 pro Bedingung → **360 Personen**; Within → **30 Personen**.', '**3 Haupteffekte**, **3 Interaktionen 1. Ordnung** (A×B, A×C, B×C), **1 Interaktion 2. Ordnung** (A×B×C).'] },
        { t: 'uebung', id: 'design-rechner' },
        { t: 'p', text: 'Beispiel (F. 213): Placebo vs. Beruhigungsmittel × Geschlecht, AV Erregung → Haupteffekt Medikament, Haupteffekt Geschlecht, Interaktion Medikament × Geschlecht (wirkt das Mittel bei Frauen anders als bei Männern?).' },
        { t: 'uebung', id: 'interaktion' },
      ],
    },
    {
      id: 'within',
      title: 'Within-Subjects-Designs',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Between-Subjects-Design', text: 'Jede Person erlebt **eine** Bedingung; verglichen werden verschiedene Personen (F. 215).' },
            { term: 'Within-Subjects-Design', text: 'Jede Person erlebt **mehrere bzw. alle** Bedingungen, die AV wird mehrfach gemessen (kurze und lange Wörter → Wiedergabeleistung) (F. 215).' },
            { term: 'Messwiederholung', text: 'Die AV wird unter **derselben** Bedingung mehrmals gemessen (Ziel: reliablere Messung; meist zu einem Wert zusammengefasst). Möglich in Between- **und** Within-Designs (F. 217).' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Vorteile (F. 216)', bullets: ['ökonomischer (weniger Personen)', 'personengebundene Störvariablen perfekt parallelisiert', 'sensitiver: Treatment-Effekt von der Fehlervarianz zwischen Personen trennbar'] },
            { title: 'Nachteile (F. 216)', bullets: ['nicht bei allen Fragestellungen anwendbar', 'kein Blindversuch', 'Reihenfolge-Effekte, Übung, Ermüdung/Abbruch'] },
          ],
        },
        { t: 'callout', tone: 'achtung', text: '**Within-Subjects ≠ Messwiederholung** (F. 217): Within = verschiedene Bedingungen pro Person; Messwiederholung = dieselbe Bedingung mehrmals messen.' },
        { t: 'callout', tone: 'lb', text: 'Huber verwendet beide Begriffe zusammen («Within-subjects-Designs – Versuchspläne mit Messwiederholung», LB S. 167). Prüfungsrelevant ist die Trennung der Folien.' },
      ],
    },
  ],
};
