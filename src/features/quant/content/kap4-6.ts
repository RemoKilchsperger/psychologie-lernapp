import type { Chapter } from '../model';

export const kap4: Chapter = {
  id: 'korrelation',
  nr: 4,
  short: 'Korrelation',
  title: 'Korrelation: Zusammenhang zweier Variablen',
  pages: 'Kap. 4 · F. 82–114',
  color: '#f59e0b',
  kern: [
    'Bivariat: Jede Person liefert ein Wertepaar (x | y) = ein Punkt im **Streudiagramm** (F. 84–85).',
    'Gefragt sind **Form** (linear/kurvilinear), **Richtung** (positiv/negativ) und **Stärke** (F. 82–83).',
    'Kreuzprodukte → Kovarianz (÷ n − 1) → **r** (÷ s_{x} · s_{y}); r liegt zwischen −1 und +1 (F. 98–105).',
    'Cohen: |r| ≈ .10 schwach, ≈ .30 mittel, ≈ .50 stark (F. 106). r misst nur **lineare** Zusammenhänge.',
    'Fallstricke: Ausreisser, Varianzeinschränkung, heterogene Untergruppen → Streudiagramm ist Pflicht (F. 107–110).',
    '**Korrelation ≠ Kausalität**: X → Y, Y → X oder Drittvariable Z. Prüfen z. B. mit der **Partialkorrelation** (F. 111–113).',
  ],
  sections: [
    {
      id: 'streudiagramm',
      title: 'Streudiagramm: Form, Richtung, Stärke',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Positiver Zusammenhang', text: 'Je mehr x, desto mehr y (Punktwolke von links unten nach rechts oben).' },
            { term: 'Negativer Zusammenhang', text: 'Je mehr x, desto weniger y, z. B. Fahrerfahrung – Risikokennziffer (F. 92).' },
            { term: 'Deterministisch vs. stochastisch', text: 'Alle Punkte auf der Geraden = deterministisch; Punkte streuen = stochastisch (in der Psychologie fast immer) (F. 93–94).' },
            { term: 'Kurvilinearer Zusammenhang', text: 'Nicht linear, z. B. Aktivierung – Leistung (umgekehrtes U), Geldvermögen – Lebenszufriedenheit (Sättigungskurve). r erfasst ihn nicht: r = 0 heisst nur «kein **linearer** Zusammenhang» (F. 87–90, 97).' },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: '**Stärke ≠ Steilheit** der Geraden! Stark heisst: Die Punkte liegen eng an der Geraden. Eine flache Gerade kann eine perfekte Korrelation haben.',
        },
        { t: 'widget', w: 'scatter' },
      ],
    },
    {
      id: 'berechnung',
      title: 'Vom Kreuzprodukt über die Kovarianz zu r',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Kreuzprodukt pro Person', text: '(x_{i} − x̄)(y_{i} − ȳ). Die Mittelwertlinien teilen das Diagramm in vier Quadranten: unten links und oben rechts → positive Produkte, die anderen negative (F. 98–99).' },
            { title: 'Produkt-Moment', text: 'Summe aller Kreuzprodukte. Gross positiv → starker positiver, gross negativ → starker negativer, nahe 0 → schwacher Zusammenhang (F. 100–103).' },
            { title: 'Kovarianz', text: 'Das Produkt-Moment wächst mit n → durch n − 1 teilen: cov = Σ(x_{i} − x̄)(y_{i} − ȳ)/(n − 1) (F. 104).' },
            { title: 'Korrelation r', text: 'Die Kovarianz hängt von der Masseinheit ab (cm statt m → 100-mal grösser) → durch beide Standardabweichungen teilen (F. 105).' },
          ],
        },
        {
          t: 'formula',
          name: 'Produkt-Moment-Korrelation (Pearson)',
          formula: 'r = cov(x, y) / (s_{x} · s_{y}) = Σ(x_{i} − x̄)(y_{i} − ȳ) / √(Σ(x_{i} − x̄)² · Σ(y_{i} − ȳ)²)',
          legend: ['s_{x}, s_{y} = Standardabweichungen (mit n − 1)', 'Rechte Abkürzung: Die (n − 1) kürzen sich weg. [Ergänzung]'],
          source: 'F. 104–105',
        },
        { t: 'widget', w: 'kreuzprodukt' },
        {
          t: 'example',
          title: 'Lernstunden und Testpunkte',
          task: 'x = Lernstunden, y = Testpunkte (n = 5). Berechne r.',
          table: {
            head: ['x', 'y', 'x − x̄', 'y − ȳ', 'Kreuzprodukt', '(x − x̄)²', '(y − ȳ)²'],
            rows: [
              ['1', '2', '−2', '−2', '4', '4', '4'],
              ['2', '4', '−1', '0', '0', '1', '0'],
              ['3', '5', '0', '1', '0', '0', '1'],
              ['4', '4', '1', '0', '0', '1', '0'],
              ['5', '5', '2', '1', '2', '4', '1'],
              ['x̄ = 3', 'ȳ = 4', 'Σ = 0', 'Σ = 0', 'Σ = 6', 'Σ = 10', 'Σ = 6'],
            ],
          },
          solution: ['cov = 6/4 = 1,5', 's_{x} = √(10/4) ≈ 1,581; s_{y} = √(6/4) ≈ 1,225', 'r = 1,5/(1,581 · 1,225) ≈ **0,77** → starker positiver Zusammenhang. Kontrolle: −1 ≤ r ≤ +1.'],
        },
      ],
    },
    {
      id: 'interpretation',
      title: 'Interpretation von r',
      blocks: [
        {
          t: 'table',
          head: ['|r|', 'Stärke (Cohen)', 'R² = aufgeklärte Varianz'],
          rows: [
            ['≈ .10', 'schwach', '1 %'],
            ['≈ .30', 'mittel', '9 %'],
            ['≈ .50', 'stark', '25 %'],
          ],
          caption: 'Konvention nach Cohen (F. 106, 149). Werte über .60 sind in der Psychologie selten (viele Einflussgrössen).',
        },
        {
          t: 'callout',
          tone: 'rezept',
          title: 'Interpretationssatz',
          text: '«Zwischen X und Y besteht ein [schwacher/mittlerer/starker] [positiver/negativer] linearer Zusammenhang (r = …). Je höher X, desto [höher/tiefer] Y.»',
        },
        { t: 'list', items: ['Vorzeichen = Richtung, Betrag = Stärke: r = −.60 ist stärker als r = +.40.', 'Voraussetzung: beide Variablen mind. intervallskaliert (F. 107).'] },
      ],
    },
    {
      id: 'fallstricke',
      title: 'Fallstricke von r',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Extremwerte', text: 'Wenige extreme Punkte können r massiv verändern (r = .03 vs. .87). Ausreisser auf Messfehler prüfen; echte Werte nicht einfach ausschliessen; r mit und ohne berichten (F. 107–109).' },
            { title: 'Varianzeinschränkung', text: 'Ungünstige Stichprobe: IQ – Fahrkönnen nur bei Studierenden (alle eher hoher IQ) → Korrelation kann verschwinden. Bsp. Körpergrösse – Basketballerfolg unter NBA-Profis ≈ 0 (F. 109). [Ergänzung]' },
            { title: 'Heterogene Untergruppen', text: 'Zwei Gruppen mit je deutlichem Zusammenhang, versetzt → gesamt r = .06. Umgekehrt können Gruppen ohne Zusammenhang gemeinsam ein hohes r vortäuschen → getrennt auswerten (F. 110).' },
          ],
        },
      ],
    },
    {
      id: 'kausalitaet',
      title: 'Korrelation und Kausalität',
      blocks: [
        { t: 'callout', tone: 'merke', text: '«Korrelation ist eine **notwendige, aber nicht hinreichende** Bedingung für Kausalität» (F. 111). Kausale Schlüsse erlaubt das Forschungsdesign (Experiment), nicht das statistische Verfahren.' },
        {
          t: 'list',
          title: 'Drei Möglichkeiten bei einer Korrelation X–Y',
          items: ['X → Y', 'Y → X (z. B. aggressive Kinder wählen eher gewalthaltige Medien)', 'Eine Drittvariable Z verursacht beide (z. B. Alter → Kirchgang und Einstellungen)'],
        },
        { t: 'widget', w: 'kausal-sort' },
      ],
    },
    {
      id: 'partial',
      title: 'Partialkorrelation',
      blocks: [
        {
          t: 'formula',
          name: 'Partialkorrelation',
          formula: 'r_{xy.z} = (r_{xy} − r_{xz} · r_{yz}) / (√(1 − r_{xz}²) · √(1 − r_{yz}²))',
          legend: ['Korrelation von x und y, bereinigt um z (Drittvariable «herausgerechnet» statt z. B. nur Gleichaltrige zu untersuchen) (F. 112–113).', 'Quadrate im Nenner und Wurzeln einzeln ziehen.'],
          source: 'F. 112–113',
        },
        {
          t: 'example',
          title: 'Kirchgang und Ausländerfeindlichkeit (fiktiv)',
          task: 'X = Kirchgang, Y = Ausländerfeindlichkeit, Z = Alter; r_{xy} = .42, r_{xz} = .70, r_{yz} = .44. Berechne r_{xy.z} und interpretiere.',
          solution: [
            'Zähler: 0,42 − 0,70 · 0,44 = 0,112',
            'Nenner: √(1 − 0,49) · √(1 − 0,1936) = 0,714 · 0,898 = 0,641',
            'r_{xy.z} = 0,112/0,641 ≈ **0,17**',
            'Die Korrelation sinkt von .42 auf .17 → Alter ist eine mögliche Erklärung des Zusammenhangs (andere bleiben möglich). Bliebe r gleich, wäre Z als Erklärung unwahrscheinlich (F. 113).',
          ],
        },
        { t: 'widget', w: 'partial' },
        {
          t: 'callout',
          tone: 'rezept',
          title: 'Checkliste Korrelation (F. 114)',
          text: ['1. Streudiagramm: linear? Ausreisser? Untergruppen?', '2. Beide Variablen mind. intervallskaliert?', '3. r berechnen, Richtung + Stärke benennen.', '4. Keine Kausalaussage, mögliche Drittvariablen nennen.'],
        },
      ],
    },
  ],
};

export const kap5: Chapter = {
  id: 'regression',
  nr: 5,
  short: 'Regression',
  title: 'Einfache lineare Regression',
  pages: 'Kap. 5 · F. 118–153',
  color: '#ef4444',
  kern: [
    'Regression nutzt eine Korrelation zur **Vorhersage**: je höher r, desto präziser (F. 118).',
    '**Prädiktor** x sagt vorher, **Kriterium** y wird vorhergesagt (F. 119).',
    'ŷ = bx + a; b = cov/s_{x}², a = ȳ − b·x̄ (Methode der kleinsten Quadrate) (F. 122, 132–133).',
    '**Residuum** e = y − ŷ; Summe der Residuen = 0 (F. 137).',
    '**R²** = Anteil aufgeklärter Varianz, bei einem Prädiktor R² = r² (F. 148–149).',
    '**Standardschätzfehler** s_{e} = s_{y} · √(1 − r²): ca. 68 % der echten Werte liegen in ŷ ± s_{e} (F. 150–152).',
  ],
  sections: [
    {
      id: 'gleichung',
      title: 'Die Regressionsgleichung',
      blocks: [
        {
          t: 'formula',
          name: 'Regressionsgerade',
          formula: 'ŷ = b · x + a',
          legend: [
            'ŷ = vorhergesagter Wert',
            '**b** = Steigung (Regressionsgewicht): Veränderung von ŷ, wenn x um 1 Einheit steigt',
            '**a** = y-Achsenabschnitt (Konstante): ŷ bei x = 0 (F. 122)',
          ],
          source: 'F. 122',
        },
        {
          t: 'defs',
          items: [
            { term: 'Prädiktor', text: 'Vorhersagende Variable x (bekannt), z. B. Eignungsprüfung (F. 119).' },
            { term: 'Kriterium', text: 'Vorhergesagte Variable y (gesucht), z. B. Studienerfolg (F. 119).' },
            { term: 'Regressionsgewicht b', text: 'Steigung der Geraden: Um wie viel ändert sich ŷ, wenn x um 1 Einheit steigt.' },
            { term: 'Regressionskonstante a', text: 'Achsenabschnitt: vorhergesagter Wert bei x = 0.' },
          ],
        },
        { t: 'p', text: 'Deterministische Beispiele: Treppenstufen = 18 · Stockwerk + 5 → 6. Stock: 18 · 6 + 5 = 113 Stufen (a = 5 Stufen bis Hochparterre). Stromrechnung = 0,30 · kWh + 10,72 → 200 kWh: 70,72 (F. 120–122).' },
        { t: 'p', text: 'Ablauf: Erst x und y an einer Stichprobe erheben und die Gleichung bestimmen, dann bei neuen Personen y aus x vorhersagen (F. 119).' },
      ],
    },
    {
      id: 'kq',
      title: 'Methode der kleinsten Quadrate',
      blocks: [
        { t: 'p', text: 'Die Bedingung «Summe der Abstände zur Geraden = 0» erfüllen viele Geraden. Darum wird die **Summe der quadrierten Abstände** minimiert → genau eine Gerade (F. 132). Gleiche Logik wie bei der Varianz.' },
        {
          t: 'formula',
          name: 'Koeffizienten',
          formula: 'b = cov(x, y) / s_{x}²        a = ȳ − b · x̄',
          legend: ['cov und s_{x}² beide mit n − 1. Alternative: b = r · s_{y}/s_{x} [Ergänzung]', 'Die Gerade geht immer durch den Schwerpunkt (x̄ | ȳ) (F. 133).'],
          source: 'F. 133',
        },
        { t: 'p', text: 'Beispiel Lernstunden: b = 1,5/2,5 = 0,6; a = 4 − 0,6 · 3 = 2,2 → ŷ = 0,6x + 2,2. [Ergänzung]' },
      ],
    },
    {
      id: 'beispiel',
      title: 'Durchgerechnet: Prüfung 1 → Prüfung 2',
      blocks: [
        {
          t: 'table',
          head: ['Tn', 'P1 x', 'P2 y', 'x − x̄', 'y − ȳ', '(x − x̄)²', '(y − ȳ)²', 'Kreuzprodukt', 'ŷ', 'y − ŷ'],
          rows: [
            ['1', '7', '7', '−1,40', '−4,5', '1,96', '20,25', '6,30', '9,89', '−2,89'],
            ['2', '3', '3', '−5,40', '−8,5', '29,16', '72,25', '45,90', '5,29', '−2,29'],
            ['3', '8', '5', '−0,40', '−6,5', '0,16', '42,25', '2,60', '11,04', '−6,04'],
            ['4', '6', '10', '−2,40', '−1,5', '5,76', '2,25', '3,60', '8,74', '1,26'],
            ['5', '9', '12', '0,60', '0,5', '0,36', '0,25', '0,30', '12,19', '−0,19'],
            ['6', '5', '13', '−3,40', '1,5', '11,56', '2,25', '−5,10', '7,59', '5,41'],
            ['7', '10', '12', '1,60', '0,5', '2,56', '0,25', '0,80', '13,34', '−1,34'],
            ['8', '14,5', '16', '6,10', '4,5', '37,21', '20,25', '27,45', '18,52', '−2,52'],
            ['9', '9,5', '17', '1,10', '5,5', '1,21', '30,25', '6,05', '12,77', '4,24'],
            ['10', '12', '20', '3,60', '8,5', '12,96', '72,25', '30,60', '15,64', '4,36'],
            ['Σ', '84', '115', '0', '0', '102,9', '262,5', '118,5', '115,0', '≈ 0'],
          ],
          caption: 'Rechentabelle P1 → P2 (F. 126, 134, 137); ŷ mit gerundeter Gleichung 1,15x + 1,84.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Mittelwerte', text: 'x̄ = 84/10 = 8,4; ȳ = 115/10 = 11,5' },
            { title: 'Varianz und Kovarianz', text: 's_{x}² = 102,9/9 = 11,43; s_{y}² = 262,5/9 = 29,17; cov = 118,5/9 = 13,16' },
            { title: 'Koeffizienten', text: 'b = 13,16/11,43 = 1,15; a = 11,5 − 1,15 · 8,4 = 1,84 → **ŷ = 1,15x + 1,84** (F. 134)' },
            { title: 'Korrelation', text: 'r = 13,16/(3,38 · 5,40) ≈ 0,72' },
            { title: 'Interpretation', text: 'Pro zusätzlichem Punkt in P1 werden in P2 im Mittel 1,15 Punkte mehr erwartet; bei 0 Punkten in P1 vorhergesagt 1,84 Punkte.' },
            { title: 'Vorhersage', text: 'P1 = 13 → ŷ = 1,15 · 13 + 1,84 = 16,79 (F. 129, 134)' },
            { title: 'Rückwärts', text: 'Welcher P1-Wert für 18 Punkte in P2? x = (ŷ − a)/b = (18 − 1,84)/1,15 ≈ 14,05 (F. 130)' },
          ],
        },
        { t: 'widget', w: 'regression' },
      ],
    },
    {
      id: 'guete',
      title: 'Güte der Vorhersage: Residuen, R², Standardschätzfehler',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Residuum', text: 'e_{i} = y_{i} − ŷ_{i} (tatsächlich − vorhergesagt). Positiv: besser als vorhergesagt. Summe aller Residuen = 0. Residuen-Plot ohne Muster um 0 = gut; Bogen → Zusammenhang wohl nicht linear (F. 137).' },
            { term: 'Determinationskoeffizient R²', text: 'Anteil der durch den Prädiktor aufgeklärten Varianz: R² = s_{ŷ}²/s_{y}²; bei einem Prädiktor R² = r². Liegt zwischen 0 und 1, ohne Vorzeichen (F. 148–149).' },
            { term: 'Standardschätzfehler', text: 's_{e} = s_{y} · √(1 − r²): typische Abweichung der tatsächlichen von den vorhergesagten Werten, in Rohwerteinheiten (F. 150–151).' },
          ],
        },
        {
          t: 'formula',
          name: 'Varianzzerlegung',
          formula: 'y_{i} − ȳ = (ŷ_{i} − ȳ) + (y_{i} − ŷ_{i})     Gesamtvarianz = Regressionsvarianz + Fehlervarianz',
          legend: [
            'Ohne Prädiktor wäre die beste Vorhersage für alle ȳ (= 11,5). Die Frage ist, wie viel der Abweichungen davon die Gerade «erklärt» (F. 139–146).',
            'Hier wird durch **n** geteilt (Stichprobenebene) (F. 143). Bsp.: s_{ŷ}² = 13,62; s_{e}² = 12,60; s_{y}² = 26,22 (F. 147).',
          ],
          source: 'F. 142–147',
        },
        { t: 'widget', w: 'varianz-zerlegung' },
        {
          t: 'example',
          title: 'R² und Standardschätzfehler im P1/P2-Beispiel',
          task: 'r = .72, s_{y} = 5,12 (÷ n). Wie viel Varianz ist aufgeklärt, wie gross ist s_{e}, und in welchem Bereich liegen ca. 68 % der echten Werte bei P1 = 13?',
          solution: [
            'R² = 13,62/26,22 = 0,52 = 0,72² → «52 % der Varianz der Punkte in P2 können durch P1 aufgeklärt werden.» Die übrigen 48 % gehen auf andere Einflüsse zurück (F. 148–149).',
            's_{e} = 5,12 · √(1 − 0,52) = 5,12 · 0,693 = **3,55 Punkte** (Kontrolle √12,60 = 3,55) (F. 150–151)',
            'ŷ = 16,79 → ca. 68 % der echten Werte zwischen 16,79 − 3,55 = **13,2** und 16,79 + 3,55 = **20,3** Punkten (F. 151–152)',
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: ['Ein «mittleres» r = .30 erklärt nur **9 %** der Varianz! (F. 149)', 'Hier gilt s_{y} = 5,12 mit ÷ n (√26,22), nicht 5,40 (÷ n − 1). Angaben der Aufgabe genau lesen.'],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Einschränkungen (F. 153)',
          text: 'Wie bei r: nur linear, Ausreisser, eingeschränkte Stichprobe, Untergruppen. **Vorhersage ≠ Ursache**: P1 sagt P2 vorher, verursacht es aber nicht (beides hängt z. B. vom Vorwissen ab).',
        },
      ],
    },
  ],
};

export const kap6: Chapter = {
  id: 'multipel',
  nr: 6,
  short: 'Multiple Regression',
  title: 'z-Werte und multiple lineare Regression',
  pages: 'F. 155–177',
  color: '#8b5cf6',
  kern: [
    'Multiple Regression: ein Kriterium aus **mehreren Prädiktoren** vorhersagen (F. 155).',
    '**z-Werte**: z = (y − ȳ)/s; Mittel 0, SD 1, einheitenfrei vergleichbar (F. 158–159).',
    '**β-Gewichte** (standardisiert) sind untereinander vergleichbar; **b-Gewichte** gelten in Rohwerten «bei Konstanthaltung der anderen Prädiktoren» (F. 162–171).',
    'Multiple Korrelation R = √(β_{1}r_{y1} + β_{2}r_{y2}); R² = gemeinsam aufgeklärte Varianz (F. 173).',
    'Daumenregel n ≥ 50 + 8q; **Multikollinearität** (Prädiktoren r > .70) vermeiden (F. 176).',
  ],
  sections: [
    {
      id: 'z',
      title: 'z-Standardisierung',
      blocks: [
        {
          t: 'formula',
          name: 'z-Wert',
          formula: 'z_{i} = (y_{i} − ȳ) / s',
          legend: ['z = Abstand vom Mittelwert in Standardabweichungen', 'Eigenschaften: Mittel 0, SD 1, gleiche Verteilungsform und relative Abstände, Masseinheit irrelevant, universell vergleichbar (F. 158–159).'],
          source: 'F. 158',
        },
        { t: 'p', text: 'Bsp. P1 (ȳ = 8,4, s = 3,38): Person 8 mit 14,5 → z = (14,5 − 8,4)/3,38 = 1,80 (besonders hoch); Person 2 mit 3 → z = −1,60 (besonders tief) (F. 158). IQ 130 → z = (130 − 100)/15 = 2. [Ergänzung]' },
        { t: 'callout', tone: 'merke', text: 'Faustregel: |z| < 1 durchschnittlich (ca. 68 %), |z| > 2 auffällig (ca. 5 %). Rückwärts: y = z · s + ȳ. [Ergänzung]' },
        { t: 'widget', w: 'zwert' },
      ],
    },
    {
      id: 'beta',
      title: 'Standardisierte Gleichung und β-Gewichte',
      blocks: [
        { t: 'p', text: 'Problem: Prädiktoren haben verschiedene Einheiten (Punkte, Stunden) → «Äpfel mit Birnen» → zuerst z-standardisieren (F. 155).' },
        {
          t: 'formula',
          name: 'Standardisierte Regressionsgleichung (2 Prädiktoren)',
          formula: 'ẑ_{y} = β_{1} · z_{x1} + β_{2} · z_{x2}',
          legend: ['β = standardisierte Regressionsgewichte, untereinander vergleichbar', 'Kein Achsenabschnitt, weil alle Mittelwerte 0 sind (F. 162).'],
          source: 'F. 162',
        },
        {
          t: 'formula',
          name: 'β-Gewichte aus den Interkorrelationen',
          formula: 'β_{1} = (r_{y1} − r_{y2} · r_{12}) / (1 − r_{12}²)        β_{2} = (r_{y2} − r_{y1} · r_{12}) / (1 − r_{12}²)',
          legend: ['r_{y1} = Korrelation Kriterium–Prädiktor 1; r_{12} = Korrelation der Prädiktoren untereinander', 'Der gemeinsame Anteil der Prädiktoren wird herausgerechnet (ähnlich Partialkorrelation) (F. 164).'],
          source: 'F. 164',
        },
        {
          t: 'formula',
          name: 'Zurück in Rohwerte',
          formula: 'b_{j} = β_{j} · s_{y}/s_{xj}        a = ȳ − b_{1}x̄_{1} − b_{2}x̄_{2}',
          legend: ['ŷ = b_{1}x_{1} + b_{2}x_{2} + a (F. 169)'],
          source: 'F. 169',
        },
        {
          t: 'example',
          title: 'P2 aus P1 und Vorbereitungszeit (F. 164–171)',
          task: 'Kennwerte (÷ n): x̄_{1} = 8,4, s_{x1} = 3,21; x̄_{2} = 20,5, s_{x2} = 2,97; ȳ = 11,5, s_{y} = 5,12. Interkorrelationen: r(P2, P1) = .72; r(P2, Zeit) = .64; r(P1, Zeit) = .23. Bestimme die β- und b-Gewichte.',
          solution: [
            'β_{1} = (0,72 − 0,64 · 0,23)/(1 − 0,23²) = 0,573/0,947 ≈ **0,60**',
            'β_{2} = (0,64 − 0,72 · 0,23)/0,947 = 0,474/0,947 ≈ **0,50** → ẑ_{y} = 0,60 z_{x1} + 0,50 z_{x2}. P1 hat etwas mehr Gewicht.',
            'Vorhersage in z: z = 1 in P1 und in der Lernzeit → ẑ_{y} = 1,1 → y = 1,1 · 5,12 + 11,5 = 17,13 Punkte (F. 166–168)',
            'b_{1} = 0,60 · 5,12/3,21 = 0,96; b_{2} = 0,50 · 5,12/2,97 = 0,86',
            'a = 11,5 − 0,96 · 8,4 − 0,86 · 20,5 = 11,5 − 8,06 − 17,63 = −14,19 (Folie «−14,9» = Tippfehler)',
            '→ ŷ = 0,96 x_{1} + 0,86 x_{2} − 14,19. Person 1 (P1 = 7, Zeit 20): 6,72 + 17,2 − 14,19 = **9,73 Punkte**',
          ],
        },
        {
          t: 'callout',
          tone: 'rezept',
          title: 'Interpretation b (F. 171)',
          text: '«Steigt P1 um einen Punkt (Vorbereitungszeit **konstant gehalten**), steigt P2 um 0,967 Punkte. Steigt die Vorbereitungszeit um eine Einheit (P1 konstant), steigt P2 um 0,861 Punkte.» Der Zusatz «konstant gehalten» gehört immer dazu.',
        },
        { t: 'widget', w: 'beta' },
      ],
    },
    {
      id: 'spss',
      title: 'SPSS-Ausgabe lesen',
      blocks: [
        {
          t: 'table',
          head: ['Koeffizienten', 'B (nicht standardisiert)', 'Beta (standardisiert)', 't', 'Sig.'],
          rows: [
            ['(Konstante)', '−14,281 = a', '–', '', '.071'],
            ['P1', '0,967 = b_{1}', '0,606 = β_{1}', '3,161', '.016'],
            ['Vorbereitungszeit', '0,861 = b_{2}', '0,500 = β_{2}', '2,609', '.035'],
          ],
          caption: 'SPSS-Koeffiziententabelle (F. 171, 175).',
        },
        {
          t: 'list',
          items: [
            'Spalte **B** → Rohwert-Gleichung (b, a); Spalte **Beta** → Vergleich der Prädiktoren.',
            '**Sig.** = p-Wert (Inferenzstatistik, später): < .05 gilt üblicherweise als signifikant. Abweichungen zur Handrechnung (0,96 vs. 0,967) = Rundung.',
            'Modellzusammenfassung: R = .870, R-Quadrat = .757, **korrigiertes R-Quadrat** = .687 (bestraft viele Prädiktoren bei kleinem n, realistischer für die Population), Standardfehler des Schätzers = 3,02.',
          ],
        },
      ],
    },
    {
      id: 'guete-multipel',
      title: 'Güte und Voraussetzungen',
      blocks: [
        {
          t: 'formula',
          name: 'Multiple Korrelation und Standardschätzfehler',
          formula: 'R = √(β_{1} · r_{y1} + β_{2} · r_{y2})        s_{e} = s_{y} · √(1 − R²)',
          legend: ['R = Korrelation zwischen tatsächlichen und vorhergesagten Werten (F. 173–174)'],
          source: 'F. 173–174',
        },
        {
          t: 'list',
          items: [
            'R = √(0,60 · 0,72 + 0,50 · 0,64) = √0,752 ≈ 0,87; R² ≈ 0,76 → 76 % der Varianz in P2 werden durch P1 und Vorbereitungszeit **gemeinsam** aufgeklärt (vorher P1 allein: 52 %) (F. 173).',
            's_{e} = 5,12 · √(1 − 0,75) = 2,56 Punkte (Folie rechnet mit 0,75) – deutlich kleiner als 3,55 → bessere Vorhersage. SPSS zeigt 3,02, weil es durch n − k − 1 = 7 statt n teilt (F. 174).',
            '**Stichprobengrösse** (Daumenregel): n ≥ 50 + 8q (q = Anzahl Prädiktoren). 2 Prädiktoren → n ≥ 66. Das Beispiel mit n = 10 dient nur der Anschauung (F. 176).',
            '**Multikollinearität**: Prädiktoren dürfen nicht zu hoch korrelieren (z. B. r < .70), sonst ist unklar, welcher wie stark wirkt, und R² wird unzuverlässig. Im Beispiel r = .23 → unproblematisch (F. 176).',
          ],
        },
        {
          t: 'callout',
          tone: 'rezept',
          title: 'Spickzettel Regression (F. 177)',
          text: [
            'Einfach: b = cov(x,y)/s_{x}² · a = ȳ − b·x̄ · ŷ = bx + a · R² = r² · s_{e} = s_{y}√(1 − r²)',
            'Multipel (2 Prädiktoren): β_{1}, β_{2} aus Interkorrelationen · b_{j} = β_{j} · s_{y}/s_{xj} · a = ȳ − b_{1}x̄_{1} − b_{2}x̄_{2} · R = √(β_{1}r_{y1} + β_{2}r_{y2}) · s_{e} = s_{y}√(1 − R²)',
          ],
        },
      ],
    },
  ],
};
