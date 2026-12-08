import type { Chapter } from '../model';

export const kap1: Chapter = {
  id: 'grundlagen',
  nr: 1,
  short: 'Skalenniveaus',
  title: 'Grundlagen: deskriptive Statistik und Skalenniveaus',
  pages: 'F. 12–18, 26, 33, 38, 41, 79',
  color: '#64748b',
  kern: [
    '**Deskriptive Statistik** fasst grosse Datenmengen mit wenigen Kennwerten zusammen; **Inferenzstatistik** schliesst von der Stichprobe auf die Population (F. 13, 15).',
    'Eine Verteilung beschreibt man immer mit **Lage + Streuung** zusammen (F. 16, 54).',
    'Das **Skalenniveau** bestimmt, welche Kennwerte erlaubt sind: nominal → Modus/Range, ordinal → Median/Quartilabstand, intervall+ → Mittel/Varianz/SD (F. 41, 79).',
    'Grundregel: immer den **maximal zulässigen** Kennwert berichten; Abweichungen (z. B. Median bei Ausreissern) begründen (F. 45).',
  ],
  sections: [
    {
      id: 'deskriptiv',
      title: 'Deskriptiv vs. inferenziell, Lage vs. Streuung',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Deskriptive Statistik', text: 'Beschreibende Statistik: grosse Datenmengen mit wenigen Kennwerten zusammenfassen (F. 13).' },
            { term: 'Inferenzstatistik', text: 'Schliessende Statistik: von der Stichprobe auf die Population schliessen (F. 15).' },
            { term: 'Lagemass', text: 'Mass der zentralen Tendenz: Wo liegt die Mitte der Verteilung? (Modus, Median, Mittelwerte) (F. 16)' },
            { term: 'Streuungsmass', text: 'Dispersionsmass: Wie weit liegen die Werte von der Mitte weg? (Range, Quartilabstand, e, s², s) (F. 16)' },
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          text: 'Zwei Orte haben je 15 °C Durchschnitt. Ort A schwankt zwischen 13 und 17 °C, Ort B zwischen −5 und 35 °C → gleiche Lage, völlig andere Streuung. Darum nie nur einen Mittelwert berichten (F. 16).',
        },
        { t: 'p', text: 'Notation: Messwerte heissen y_{i} (y = abhängige, gemessene Variable; i = Person 1 … n) (F. 27).' },
      ],
    },
    {
      id: 'skalen',
      title: 'Skalenniveaus und zulässige Kennwerte',
      blocks: [
        {
          t: 'table',
          head: ['Skala', 'Aussage (kumulativ)', 'Beispiele', 'Lagemass', 'Streuungsmass'],
          rows: [
            ['**Nominal**', 'gleich / verschieden', 'Geschlecht, Ja/Nein, Partei, Kanton', 'Modus', 'Range f_{max} − f_{min}'],
            ['**Ordinal**', '+ grösser / kleiner', 'häufig–selten–nie, Windstärke, Bildungsabschluss, Schulnoten', '+ Median', '+ (mittlerer) Quartilabstand, Range y_{max} − y_{min}'],
            ['**Intervall**', '+ gleiche Abstände', 'Temperatur °C, IQ', '+ arithm. Mittel, geom. Mittel*', '+ e, s², s'],
            ['**Verhältnis**', '+ echter Nullpunkt, «doppelt so viel»', 'Länge, Gewicht, Einkommen', 'alle', 'alle'],
            ['**Absolut**', 'natürliche Zähleinheit', 'Anzahl Gruppenmitglieder', 'alle', 'alle'],
          ],
          caption: 'Skalenniveaus mit zulässigen Kennwerten (F. 18, 26, 33, 38, 41, 79). * Folie: geom. Mittel «mind. Intervallskala»; streng genommen braucht es positive Werte mit echtem Nullpunkt.',
        },
        {
          t: 'callout',
          tone: 'rezept',
          title: 'Prüffragen zum Skalenniveau',
          text: [
            '«Gibt es eine Rangordnung?» → ja: mind. ordinal.',
            '«Sind die Abstände gleich gross?» → ja: mind. intervall.',
            '«Ergibt ‹doppelt so viel› Sinn?» → ja: Verhältnis. 20 °C ist nicht doppelt so warm wie 10 °C (kein echter Nullpunkt).',
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Nominalskala', text: 'Nur gleich/verschieden (Kategorien ohne Rangfolge), z. B. Geschlecht, Kanton. Zulässig: **Modus**, Range der Häufigkeiten.' },
            { term: 'Ordinalskala', text: 'Zusätzlich Rangordnung, aber ungleiche Abstände, z. B. Schulnoten, Bildungsabschluss. Zulässig: zusätzlich **Median**, Quartilabstand.' },
            { term: 'Intervallskala', text: 'Zusätzlich gleiche Abstände, aber kein echter Nullpunkt, z. B. Temperatur in °C, IQ. Zulässig: zusätzlich **arithmetisches Mittel**, e, s², s.' },
            { term: 'Verhältnisskala', text: 'Zusätzlich echter Nullpunkt, Verhältnisse («doppelt so viel») sinnvoll, z. B. Gewicht, Einkommen, Reaktionszeit.' },
            { term: 'Absolutskala', text: 'Natürliche Zähleinheit, z. B. Anzahl Gruppenmitglieder (F. 38).' },
          ],
        },
        { t: 'widget', w: 'skalen-sort' },
      ],
    },
  ],
};

export const kap2: Chapter = {
  id: 'lage',
  nr: 2,
  short: 'Lagemasse',
  title: 'Lagemasse: Modus, Median, Mittelwerte',
  pages: 'Kap. 2 · F. 19–45',
  color: '#0ea5e9',
  kern: [
    '**Modus** = häufigste Ausprägung (nicht die Häufigkeit!), einziges Lagemass für Nominaldaten (F. 19).',
    '**Median** = Wert an Position (n+1)/2 der **sortierten** Reihe; zulässig ab Ordinalskala, robust gegen Ausreisser (F. 27–30).',
    '**Arithmetisches Mittel** ȳ = Σy_{i}/n; ab Intervallskala; Schwerpunkt, Abweichungen summieren sich zu 0 (F. 35, 41).',
    'Gruppenmittel bei ungleich grossen Gruppen immer **gewichten** (F. 36–37).',
    '**Geometrisches Mittel** für multiplikative Veränderungen (Wachstumsraten, Tonhöhe) (F. 39–40).',
    'Rezept: Skalenniveau → maximal zulässiges Mass; bei Ausreissern/Schiefe zusätzlich Median mit Begründung (F. 45).',
  ],
  sections: [
    {
      id: 'modus',
      title: 'Modus (Modalwert)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Modus', text: 'Der am häufigsten vorkommende Wert bzw. die Kategorie mit den meisten Personen. Keine Rechnung: auszählen. Zulässig auf allen Skalen; einziges Lagemass bei Nominaldaten (F. 19).' },
            { term: 'Bimodal / multimodal', text: 'Zwei bzw. drei oder mehr gleich hohe Gipfel → kein eindeutiger Modus; alle nennen oder besser die ganze Häufigkeitsverteilung berichten (F. 23–25). Mehrgipflige Verteilungen deuten oft auf vermischte Teilgruppen hin (F. 24).' },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Der Modus ist die **Ausprägung**, nicht die Häufigkeit! Lieblingsfarben rot, blau, blau, grün, blau, rot → Modus = «blau», nicht «3». [Ergänzung]',
        },
        { t: 'p', text: 'Beispiele: Kurs mit ca. 41 Frauen und 7 Männern → Modus = weiblich. Abschlüsse Sek 3, Matura 26, Hochschule 18 → Modus = Matura (F. 20/21). AG, ZH, BE je ca. 45 Personen → drei Modi (F. 25).' },
      ],
    },
    {
      id: 'median',
      title: 'Median (Zentralwert)',
      blocks: [
        {
          t: 'formula',
          name: 'Median',
          formula: 'n ungerade: Z = y_{((n+1)/2)}     n gerade: Z = ½ · (y_{(n/2)} + y_{(n/2+1)})',
          legend: ['y_{(k)} = Wert an Position k der **sortierten** Reihe; n = Anzahl Werte', 'Halbiert die Verteilung: 50 % darunter, 50 % darüber. Zulässig ab Ordinalskala (F. 27–29).'],
          source: 'F. 27–29',
        },
        {
          t: 'steps',
          items: [
            { title: 'Sortieren', text: 'Auf- oder absteigend – egal, aber unbedingt sortieren (F. 32).' },
            { title: 'Position bestimmen', text: '(n+1)/2. Bei n = 9 → Position 5. Achtung: «5» ist die Position, nicht der Median!' },
            { title: 'Wert ablesen', text: 'Bei geradem n die beiden mittleren Werte mitteln (nur ab Intervallskala; bei Ordinaldaten mit verschiedenen Werten beide nennen, keine Kommazahl) (F. 30).' },
          ],
        },
        {
          t: 'example',
          title: 'Median bei geradem n',
          task: 'Bestimme den Median: 9, 2, 7, 6, 3, 9, 4, 8, 9, 6',
          solution: ['Sortiert: 2, 3, 4, 6, **6 | 7**, 8, 9, 9, 9 (n = 10)', 'Positionen 5 und 6: y_{5} = 6, y_{6} = 7', 'Z = ½(6 + 7) = **6,5** (F. 29/30)'],
        },
        {
          t: 'example',
          title: 'Median aus einer Häufigkeitstabelle',
          task: 'Körpergrössen (n = 10): 1,65 m (1×), 1,71 m (2×), 1,75 m (3×), 1,76 m (2×), 1,78 m (1×), 1,90 m (1×). Median?',
          solution: ['Kumulierte Häufigkeiten: 1 → 3 → 6 → 8 → 9 → 10', 'Positionen 5 und 6 liegen beide in der Kategorie 1,75 m', 'Z = **1,75 m** (auch Modus = 1,75 m; Mittel = 17,52/10 = 1,752 m) (F. 31)'],
        },
      ],
    },
    {
      id: 'mittel',
      title: 'Arithmetisches und gewichtetes Mittel',
      blocks: [
        {
          t: 'formula',
          name: 'Arithmetisches Mittel',
          formula: 'ȳ = Σ y_{i} / n',
          legend: ['ȳ = «y quer»; y_{i} = Wert der Person i; n = Anzahl Werte; Σ = alles aufsummieren', 'Voraussetzung: mind. Intervallskala (F. 34). Bsp. 1, 2, 7, 8, 9, 21 → 48/6 = 8 (F. 35).'],
          source: 'F. 35',
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Kontrolle: Die Summe der Abweichungen vom Mittel ist **immer 0** (Bsp. −7 −6 −1 +0 +1 +13 = 0). Das Mittel ist der Schwerpunkt der Verteilung («Wippe im Gleichgewicht») und liegt zwischen Min und Max (F. 35, 41).',
        },
        {
          t: 'formula',
          name: 'Gewichtetes Mittel (Gesamtmittel aus Gruppenmitteln)',
          formula: 'ȳ = Σ n_{j} · ȳ_{j} / n',
          legend: ['j = Gruppe, n_{j} = Grösse von Gruppe j, ȳ_{j} = Mittel von Gruppe j, n = Gesamtzahl aller Personen', 'Gruppenmittel nicht einfach mitteln, wenn die Gruppen unterschiedlich gross sind (F. 36–37).'],
          source: 'F. 36–37',
        },
        {
          t: 'example',
          title: 'Einkommen zweier Gruppen',
          task: '3 Personen verdienen im Mittel 12’000 CHF, 15 Personen 5’000 CHF. Wie hoch ist das Gesamtmittel?',
          solution: ['Falsch: (12’000 + 5’000)/2 = 8’500', 'Richtig: (3 · 12’000 + 15 · 5’000)/18 = 111’000/18 = **6’166,67 CHF** (F. 36)', 'Plausibilitätscheck: Das Gesamtmittel liegt näher bei der grösseren Gruppe.'],
        },
        { t: 'widget', w: 'gewichtet' },
      ],
    },
    {
      id: 'geo',
      title: 'Geometrisches Mittel',
      blocks: [
        {
          t: 'formula',
          name: 'Geometrisches Mittel',
          formula: 'ȳ_{geom} = ⁿ√(y_{1} · y_{2} · … · y_{n})',
          legend: ['Alle Werte multiplizieren (Produktzeichen Π), dann die n-te Wurzel ziehen (F. 40).', 'Nur positive Werte; ein Wert 0 macht das Produkt (und das Mittel) 0 (F. 44).'],
          source: 'F. 39–40',
        },
        {
          t: 'list',
          title: 'Wann geometrisch?',
          items: [
            'Multiplikative Veränderungen: Wachstumsraten, Zinsen (F. 39).',
            'Nicht-lineare Wahrnehmungsskalen: Tonhöhen 300 Hz und 3300 Hz → √(300 · 3300) ≈ 995 Hz klingt wie die Mitte (arithm.: 1800 Hz). Lampen 10 W und 1000 W → √10’000 = 100 W (F. 39–40).',
            'Wachstum +10 % und +30 % → √(1,10 · 1,30) ≈ 1,196 → im Schnitt ca. **19,6 %** pro Jahr, nicht 20 %. [Ergänzung]',
          ],
        },
      ],
    },
    {
      id: 'vergleich',
      title: 'Vergleich und Einfluss von Extremwerten',
      blocks: [
        {
          t: 'table',
          head: ['Lagemass', 'Voraussetzung', 'Aussage', '2, 2, 3, 4, 200’000', 'Einfluss Extremwert'],
          rows: [
            ['Modus', 'alle Skalen', 'häufigster Wert', '2', 'keiner'],
            ['Median Z', 'mind. ordinal', 'halbiert die Verteilung', '3', 'keiner/kaum'],
            ['Arithm. Mittel ȳ', 'mind. intervall', 'Schwerpunkt der linearen Verteilung', '40’002,2', 'sehr gross'],
            ['Geom. Mittel', 'mind. intervall (Folie)', 'Schwerpunkt der geometrischen Verteilung', '≈ 24,9', 'relativiert'],
          ],
          caption: 'Übersicht Lagemasse (F. 41–42, 44).',
        },
        {
          t: 'callout',
          tone: 'rezept',
          title: 'Rezept «Welcher Mittelwert?» (F. 45)',
          text: [
            '1. Skalenniveau bestimmen → nominal: Modus, ordinal: Median, intervall/verhältnis: arithmetisches Mittel (maximal zulässiges).',
            '2. Starke Ausreisser oder schiefe Verteilung → zusätzlich/stattdessen Median, mit Begründung. Bsp. Einkommen 9 × 60’000 + 1 × 5 Mio. → Mittel 554’000, Median 60’000.',
            '3. Wachstumsfaktoren/Verhältnisse → geometrisches Mittel.',
          ],
        },
        { t: 'widget', w: 'lage-rechner' },
        { t: 'widget', w: 'kennwert-sort' },
      ],
    },
  ],
};

export const kap3: Chapter = {
  id: 'streuung',
  nr: 3,
  short: 'Streuung',
  title: 'Streuungsmasse, Normalverteilung und Schiefe',
  pages: 'Kap. 3 · F. 49–79',
  color: '#14b8a6',
  kern: [
    'Gleiches Mittel heisst nicht gleiche Verteilung → Streuung immer mitberichten (F. 49–53).',
    '**Range** hängt nur von zwei Werten ab: sehr ausreisseranfällig, wächst mit n (F. 55–58).',
    'Abweichungen vom Mittel summieren sich zu 0 → **Beträge** (e) oder **Quadrate** (s², s) (F. 60–64).',
    '**Varianz** s² = SAQ/(n − 1), **Standardabweichung** s = √s² in der Originaleinheit (F. 64–67).',
    'Normalverteilung: ȳ ± 1s ≈ 68 %, ± 2s ≈ 95 %, ± 3s ≈ 99,7 % (F. 68).',
    '**Rechtsschief** = Schwanz rechts = linkssteil: Modus < Median < Mittel (F. 71).',
    '**Quartile** teilen in 4 × 25 %; mittlerer Quartilabstand = Streuungsmass für Ordinaldaten (F. 74–79).',
  ],
  sections: [
    {
      id: 'verteilungen',
      title: 'Gleiches Mittel, andere Verteilung',
      blocks: [
        { t: 'p', text: 'Vier Kurse à 20 Personen haben alle ein Mittel von 3 Punkten – und trotzdem völlig verschiedene Verteilungen (F. 49–53).' },
        { t: 'widget', w: 'verteilungen' },
      ],
    },
    {
      id: 'range',
      title: 'Range (Spannweite)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Range (nominal)', text: 'R = f_{max} − f_{min}, die Differenz der Häufigkeiten. Bsp. 51 Frauen, 25 Männer → R = 26 (Personen, keine Ausprägung!) (F. 55).' },
            { term: 'Range (ab ordinal)', text: 'R = y_{max} − y_{min}. Bsp. Alter 19–26 → R = 7 Jahre; eine zusätzliche 81-jährige Person → R = 62 (F. 56).' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Vorteile', bullets: ['leicht verständlich, schnell', 'zeigt die Extreme (z. B. knappster Überholabstand als Risiko) (F. 58)'] },
            { title: 'Nachteile', bullets: ['hängt nur von zwei Werten ab → sehr anfällig für Ausreisser', 'wächst mit n → Stichproben verschiedener Grösse nicht vergleichbar', 'keine Aussagen über die Population (F. 58)'] },
          ],
        },
        { t: 'p', text: 'Überholabstände 29, 27, 29, 25, 30, 29, 30, 37, 27, 29 cm → R = 37 − 25 = 12 cm; ohne den Wert 37 nur 5 cm (F. 57).' },
      ],
    },
    {
      id: 'e',
      title: 'Durchschnittliche Abweichung e',
      blocks: [
        {
          t: 'formula',
          name: 'Durchschnittliche Abweichung',
          formula: 'e = Σ |y_{i} − ȳ| / n',
          legend: ['|y_{i} − ȳ| = Betrag des Abstands zum Mittel (ohne Vorzeichen). Voraussetzung: Intervallskala (F. 59–61).', 'Warum Beträge? Σ(y_{i} − ȳ) ist immer 0 (F. 60).'],
          source: 'F. 59–62',
        },
        { t: 'p', text: 'Verteilung D (ȳ = 3): e = (1·2 + 5·1 + 8·0 + 5·1 + 1·2)/20 = 14/20 = 0,7 → «Die Resultate weichen im Schnitt 0,7 Punkte vom Mittel ab.» (F. 62). Nachteil: Fünf kleine Abweichungen zählen gleich viel wie eine grosse (F. 63).' },
      ],
    },
    {
      id: 'varianz',
      title: 'Varianz und Standardabweichung',
      blocks: [
        {
          t: 'formula',
          name: 'Varianz und Standardabweichung',
          formula: 's² = Σ (y_{i} − ȳ)² / (n − 1)        s = √s²',
          legend: [
            'Σ (y_{i} − ȳ)² = **SAQ**, Summe der Abweichungsquadrate (sum of squares) (F. 64)',
            'n − 1 = Freiheitsgrade df. Standardmässig n − 1, weil man auf die Population schliessen will (konservativer, etwas grössere Streuung) (F. 65–67).',
            'Voraussetzung: mind. Intervallskala, laut Folie zudem Normalverteilung (F. 69).',
          ],
          source: 'F. 64–69',
        },
        {
          t: 'example',
          title: 'Rechenschema Varianz',
          task: 'Berechne s² und s für die Werte 2, 4, 4, 5, 10.',
          table: {
            head: ['y_{i}', '2', '4', '4', '5', '10', 'Σ'],
            rows: [
              ['y_{i} − ȳ', '−3', '−1', '−1', '0', '5', '0 ✓'],
              ['(y_{i} − ȳ)²', '9', '1', '1', '0', '25', '36 = SAQ'],
            ],
          },
          solution: ['ȳ = 25/5 = 5', 's² = 36/(5 − 1) = **9**', 's = √9 = **3**', 'Beachte: Der Wert 10 allein liefert 25 der 36 SAQ – Quadrieren gewichtet grosse Abweichungen stark. [Ergänzung]'],
        },
        {
          t: 'list',
          items: [
            'Varianz hat quadrierte Einheiten (cm²); s hat die Originaleinheit → anschaulicher.',
            'Taschenrechner: Taste «s» bzw. «σ_{n−1}» teilt durch n − 1, «σ_{n}» durch n. [Ergänzung]',
            'Intuition n − 1: Bei 3 Werten mit Mittel 10 ist nach zwei Werten (8, 11) der dritte festgelegt (11) → nur n − 1 Werte «frei». [Ergänzung]',
          ],
        },
        { t: 'widget', w: 'streuung-rechner' },
      ],
    },
    {
      id: 'normal',
      title: 'Normalverteilung: 68–95–99,7',
      blocks: [
        {
          t: 'callout',
          tone: 'merke',
          title: 'Faustregel bei Normalverteilung (F. 68)',
          text: ['ȳ ± 1s ≈ 68 % (genau 68,27 %)', 'ȳ ± 2s ≈ 95 %', 'ȳ ± 3s ≈ 99,7 %'],
        },
        {
          t: 'example',
          title: 'IQ (ȳ = 100, s = 15)',
          task: 'Wie viel Prozent haben einen IQ über 115? Wie viel zwischen 70 und 130?',
          solution: ['115 = ȳ + 1s → oberhalb liegen 50 % − 34,1 % = **15,9 %**', '70 bis 130 = ȳ ± 2s → 2 · (34,1 % + 13,6 %) = **95,4 %**'],
        },
        { t: 'widget', w: 'normal' },
      ],
    },
    {
      id: 'schiefe',
      title: 'Schiefe der Verteilung',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Symmetrisch', sub: 'normalverteilt', text: 'Modus = Median = Mittel (F. 70).' },
            { title: 'Rechtsschief = linkssteil', sub: 'Gipfel links, Schwanz rechts', text: 'Modus < Median < Mittel. Bsp. Einkommen, Reaktionszeiten (F. 71).' },
            { title: 'Linksschief = rechtssteil', sub: 'Gipfel rechts, Schwanz links', text: 'Mittel < Median < Modus. Bsp. sehr leichte Prüfung (F. 72).' },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Merkhilfe: **Schiefe** heisst nach der Seite des Schwanzes, **Steilheit** nach der Seite des steilen Anstiegs. Das Mittel liegt immer auf der Seite des Schwanzes. Mittel > Median → rechtsschief.',
        },
        { t: 'p', text: 'Schiefe Verteilungen erwarten bei: Teilgruppen (z. B. Schuhgrösse ohne Trennung nach Geschlecht), seltenen Ereignissen (Unfälle pro Person), abgeschnittener Kurve (Alter von Erstsemestern) → zuerst Schiefe prüfen, dann erst s berechnen (F. 73).' },
        { t: 'widget', w: 'schiefe-sort' },
      ],
    },
    {
      id: 'quartile',
      title: 'Quartile und Quartilabstand',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Quartile', text: 'Teilen die sortierten Daten in vier Teile à 25 %. Positionen (n+1)/4, (n+1)/2, 3(n+1)/4. Q_{2} = Median (F. 74–76).' },
            { term: 'Quartilabstand', text: 'QA = Q_{3} − Q_{1}: enthält die mittleren 50 % der Daten (F. 76).' },
            { term: 'Mittlerer Quartilabstand', text: 'MQ = (Q_{3} − Q_{1})/2: Streuungsmass für Ordinaldaten («Die Werte streuen um ± MQ um den Median») (F. 76–77).' },
          ],
        },
        {
          t: 'example',
          title: 'Quartile (n = 15)',
          task: '4, 5, 6, 7, 8, 8, 9, 9, 9, 9, 10, 10, 10, 11, 11 – bestimme Q_{1}, Q_{2}, Q_{3}, QA, MQ und die Schiefe.',
          solution: [
            'Positionen: (15+1)/4 = 4, (15+1)/2 = 8, 3·16/4 = 12',
            'Q_{1} = y_{4} = 7, Q_{2} = y_{8} = 9, Q_{3} = y_{12} = 10',
            'QA = 10 − 7 = 3; MQ = 1,5 → «Die Werte streuen um ± 1,5 um den Median 9.» (F. 77)',
            'Schiefe: (Q_{3} − Q_{2}) − (Q_{2} − Q_{1}) = 1 − 2 = **−1** → negativ = linksschief (rechtssteil) (F. 78)',
          ],
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          text: 'Die Folien sagen nicht, was bei nicht-ganzzahliger Position (z. B. n = 10 → 2,75) passiert. Üblich: zwischen Nachbarwerten interpolieren (y_{2} + 0,75 · (y_{3} − y_{2})); bei Ordinaldaten den nächstliegenden Wert nehmen. Die Rechner dieser App interpolieren.',
        },
        { t: 'widget', w: 'quartile' },
        {
          t: 'table',
          head: ['Lagemass', 'Sinnvoll bei', 'Passendes Streuungsmass', 'Bericht (Bsp.)'],
          rows: [
            ['Modus', 'nominalen Daten, bi-/multimodalen Verteilungen', 'Range R', 'Modus = weiblich, R = 26'],
            ['Median', 'ordinalen Daten, schiefen Verteilungen', 'mittlerer Quartilabstand', 'Md = 9; MQ = 1,5'],
            ['Arithm. Mittel', 'Intervall-/Verhältnisdaten', 'Varianz s², Standardabweichung s', 'M = 5,0; SD = 3,0'],
          ],
          caption: 'Passende Paare aus Lage- und Streuungsmass (F. 79).',
        },
      ],
    },
  ],
};
