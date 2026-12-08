import type { ControlQuestion, Pitfall } from '../model';

export const pitfalls: Pitfall[] = [
  {
    ch: 'lage',
    topic: 'Median-Position vs. Median-Wert',
    a: { label: 'Position (n+1)/2', text: 'Sagt nur, **wo** in der sortierten Reihe der Median steht (n = 9 → Position 5).' },
    b: { label: 'Median', text: 'Der **Wert** an dieser Position (2, 3, 5, 5, **6**, 7, 7, 8, 10 → Z = 6).' },
    tipp: 'Immer zuerst sortieren, dann die Position abzählen und den Wert dort ablesen.',
  },
  {
    ch: 'lage',
    topic: 'Modus vs. Häufigkeit',
    a: { label: 'Modus', text: 'Die häufigste **Ausprägung** («blau», «Matura», 1,75 m).' },
    b: { label: 'Häufigkeit', text: 'Wie oft sie vorkommt («3-mal»). Range bei Nominaldaten = Differenz der Häufigkeiten.' },
    tipp: 'Frage dich: Ist meine Antwort eine Kategorie bzw. ein Messwert? Dann ist es der Modus.',
  },
  {
    ch: 'lage',
    topic: 'Gewichtetes vs. ungewichtetes Gesamtmittel',
    a: { label: 'Ungewichtet', text: 'Gruppenmittel einfach mitteln – nur korrekt bei gleich grossen Gruppen.' },
    b: { label: 'Gewichtet', text: 'Σ n_{j}·ȳ_{j}/n – bei ungleich grossen Gruppen Pflicht (6’166,67 statt 8’500 CHF).' },
    tipp: 'Plausibilitätscheck: Das Gesamtmittel muss näher bei der grösseren Gruppe liegen.',
  },
  {
    ch: 'lage',
    topic: 'Median bei Ordinaldaten und geradem n',
    a: { label: 'Intervalldaten', text: 'Beide mittleren Werte mitteln: ½(6 + 7) = 6,5.' },
    b: { label: 'Ordinaldaten', text: 'Keine Kommazahl («selten» und «manchmal» → beide nennen bzw. Zufall entscheidet) (F. 30).' },
    tipp: 'Mitteln setzt gleiche Abstände voraus – die gibt es erst ab Intervallskala.',
  },
  {
    ch: 'streuung',
    topic: 'n vs. n − 1',
    a: { label: '÷ (n − 1)', text: 's², s und cov für Aussagen über die Population (Standard), z. B. s_{y} = 5,40 im P1/P2-Beispiel.' },
    b: { label: '÷ n', text: 'Varianzzerlegung, R², s_{e} und Kennwerte der multiplen Regression auf den Folien (s_{y} = 5,12).' },
    tipp: 'Angaben der Aufgabe genau lesen; in der App steht immer dabei, womit gerechnet wird.',
  },
  {
    ch: 'streuung',
    topic: 'Rechtsschief vs. linksschief',
    a: { label: 'Rechtsschief = linkssteil', text: 'Schwanz rechts, Gipfel links; Modus < Median < Mittel (Einkommen).' },
    b: { label: 'Linksschief = rechtssteil', text: 'Schwanz links, Gipfel rechts; Mittel < Median < Modus (leichte Prüfung).' },
    tipp: 'Nicht nach dem Gipfel benennen! Das Mittel «wird vom Schwanz gezogen»: Mittel > Median → rechtsschief.',
  },
  {
    ch: 'streuung',
    topic: 'Varianz vs. Standardabweichung',
    a: { label: 'Varianz s²', text: 'Quadrierte Einheit (Punkte², cm²) – schwer interpretierbar.' },
    b: { label: 'Standardabweichung s', text: 'Originaleinheit – «typische Abweichung vom Mittel». s = √s².' },
    tipp: 'Wird nach der Streuung «in Punkten» gefragt, ist s gemeint. Aus s² = 9 folgt s = 3.',
  },
  {
    ch: 'korrelation',
    topic: 'Stärke vs. Steilheit',
    a: { label: 'Korrelation r', text: 'Wie **eng** die Punkte an der Geraden liegen (einheitenfrei, −1 bis +1).' },
    b: { label: 'Steigung b', text: 'Wie **steil** die Gerade ist (in Einheiten von y pro Einheit x).' },
    tipp: 'Eine flache Gerade kann r = 1 haben; eine steile Gerade mit viel Streuung ein kleines r.',
  },
  {
    ch: 'korrelation',
    topic: 'r = 0 vs. «kein Zusammenhang»',
    a: { label: 'r = 0', text: 'Kein **linearer** Zusammenhang.' },
    b: { label: 'Kein Zusammenhang', text: 'Erst nach Blick ins Streudiagramm: Ein umgekehrtes U (Aktivierung–Leistung) ergibt r ≈ 0.' },
    tipp: 'Streudiagramm ist Pflicht (F. 114).',
  },
  {
    ch: 'korrelation',
    topic: 'Korrelation vs. Kausalität',
    a: { label: 'Korrelation', text: 'Notwendige, aber nicht hinreichende Bedingung für Kausalität.' },
    b: { label: 'Kausalität', text: 'Nur durch das Design (Experiment) belegbar – X → Y, Y → X oder Drittvariable Z.' },
    tipp: 'Formuliere «hängt zusammen mit», nie «führt zu» oder «bewirkt».',
  },
  {
    ch: 'regression',
    topic: 'r vs. R²',
    a: { label: 'r', text: 'Richtung und Stärke, mit Vorzeichen. r = .30 gilt als «mittel».' },
    b: { label: 'R²', text: 'Anteil aufgeklärter Varianz, ohne Vorzeichen. r = .30 → nur 9 %!' },
    tipp: 'Aus r = −.60 wird R² = .36 (36 %), nicht −36 %.',
  },
  {
    ch: 'regression',
    topic: 'Prädiktor vs. Kriterium',
    a: { label: 'Prädiktor x', text: 'Bekannt, vorhersagend (z. B. Eignungstest).' },
    b: { label: 'Kriterium y', text: 'Gesucht, vorhergesagt (z. B. Studienerfolg).' },
    tipp: 'Bei der Regression sind die Rollen nicht vertauschbar – anders als bei r.',
  },
  {
    ch: 'regression',
    topic: 'Residuum: y − ŷ, nicht ŷ − y',
    a: { label: 'Positives Residuum', text: 'Person schneidet **besser** ab als vorhergesagt.' },
    b: { label: 'Negatives Residuum', text: 'Person schneidet **schlechter** ab als vorhergesagt.' },
    tipp: 'Residuum = tatsächlich − vorhergesagt. Summe aller Residuen = 0.',
  },
  {
    ch: 'multipel',
    topic: 'b vs. β',
    a: { label: 'b (unstandardisiert)', text: 'Rohwerteinheiten; für Vorhersagen in Punkten. Zwischen Prädiktoren **nicht** vergleichbar.' },
    b: { label: 'β (standardisiert)', text: 'In SD-Einheiten; zeigt, welcher Prädiktor **wichtiger** ist.' },
    tipp: 'b_{IQ} > b_{Motivation}, aber β_{Motivation} > β_{IQ} ist kein Widerspruch – vergleichen darf man nur β.',
  },
  {
    ch: 'multipel',
    topic: 'R² vs. korrigiertes R²',
    a: { label: 'R²', text: 'Aufgeklärte Varianz in der Stichprobe – steigt mit jedem zusätzlichen Prädiktor.' },
    b: { label: 'korrigiertes R²', text: 'Bestraft viele Prädiktoren bei kleinem n; realistischer für die Population (.757 → .687).' },
    tipp: 'Bei kleinen Stichproben das korrigierte R² berichten.',
  },
];

export const controlQuestions: ControlQuestion[] = [
  {
    ch: ['lage', 'streuung'],
    q: 'Daten: 3, 8, 5, 5, 12, 7. Bestimme Modus, Median, arithmetisches Mittel und Standardabweichung (n − 1). Welches Lagemass würdest du bei Intervalldaten berichten und warum?',
    answer: [
      'Sortiert 3, 5, 5, 7, 8, 12: Modus 5; Median ½(5 + 7) = 6; ȳ = 40/6 ≈ 6,67.',
      'SAQ = 13,44 + 2,78 + 2,78 + 0,11 + 1,78 + 28,44 ≈ 49,33 → s² ≈ 9,87, s ≈ 3,14.',
      'Maximal zulässig ist das Mittel; wegen des Ausreissers 12 kann man den Median zusätzlich (begründet) angeben.',
    ],
  },
  {
    ch: ['streuung'],
    q: 'In einer Verteilung ist das Mittel 52, der Median 45. Welche Schiefe liegt vor, und wo liegt vermutlich der Modus?',
    answer: ['Mittel > Median → rechtsschief (linkssteil).', 'Modus < Median, also unter 45.'],
  },
  {
    ch: ['korrelation'],
    q: 'r_{xy} = .50, r_{xz} = .60, r_{yz} = .50. Berechne r_{xy.z} und interpretiere.',
    answer: ['(0,50 − 0,30)/(√0,64 · √0,75) = 0,20/(0,8 · 0,866) ≈ 0,29.', 'Der Zusammenhang sinkt von .50 auf .29: Z erklärt einen Teil, aber nicht alles.'],
  },
  {
    ch: ['regression'],
    q: 'Gegeben ŷ = 1,15x + 1,84, s_{y} = 5,12, r = .72. Welche Punktzahl wird bei x = 10 vorhergesagt, in welchem Bereich liegen ca. 68 % der tatsächlichen Werte, und wie viel Varianz ist aufgeklärt?',
    answer: ['ŷ = 1,15 · 10 + 1,84 = 13,34.', 's_{e} = 5,12 · √(1 − 0,5184) ≈ 3,55 → ca. 9,8 bis 16,9 Punkte.', 'R² = 0,72² ≈ 0,52 → 52 %.'],
  },
  {
    ch: ['multipel'],
    q: 'In einer multiplen Regression gilt β_{Motivation} = .40 und β_{IQ} = .25, aber b_{IQ} > b_{Motivation}. Ist das ein Widerspruch? Welcher Prädiktor ist «wichtiger»?',
    answer: ['Kein Widerspruch: b hängt von der Masseinheit ab (IQ-Punkte vs. Skalenpunkte).', 'Vergleichen darf man nur β → Motivation ist der stärkere Prädiktor.'],
  },
  {
    ch: ['grundlagen', 'lage', 'streuung'],
    q: 'Eine Umfrage erfasst die Zufriedenheit mit «sehr unzufrieden – unzufrieden – neutral – zufrieden – sehr zufrieden». Welche Kennwerte für Lage und Streuung berichtest du, und warum nicht Mittel und SD?',
    answer: [
      'Ordinalskala: Rangfolge, aber keine gesicherten gleichen Abstände.',
      'Lage: Median (maximal zulässig), Streuung: (mittlerer) Quartilabstand.',
      'Mittel und SD setzen gleiche Abstände (Intervallskala) voraus.',
    ],
  },
  {
    ch: ['korrelation'],
    q: 'Eine Studie findet bei Schulkindern r = .45 zwischen Schuhgrösse und Lesefähigkeit. Wie interpretierst du das?',
    answer: [
      'Mittlerer bis starker positiver linearer Zusammenhang (Cohen).',
      'Keine Kausalität: Drittvariable Alter beeinflusst beides.',
      'Prüfbar mit der Partialkorrelation r_{xy.Alter} – sinkt sie stark, erklärt das Alter den Zusammenhang.',
    ],
  },
  {
    ch: ['korrelation', 'regression'],
    q: 'Ein Unternehmen testet nur bereits eingestellte (also gut abschneidende) Bewerbende und findet r = .10 zwischen Eignungstest und Arbeitsleistung. Ist der Test nutzlos?',
    answer: [
      'Nicht zwingend: Varianzeinschränkung – im Datensatz fehlen die tiefen Testwerte.',
      'Dadurch wird r kleiner als in der ganzen Bewerberpopulation.',
      'Für eine faire Beurteilung bräuchte es eine repräsentative Stichprobe.',
    ],
  },
  {
    ch: ['regression'],
    q: 'Erkläre an der Gleichung ŷ = 0,6x + 2,2 (x = Lernstunden, y = Testpunkte), was b, a, ein Residuum von +1,4 und R² = .60 bedeuten.',
    answer: [
      'b = 0,6: Pro zusätzliche Lernstunde werden im Mittel 0,6 Punkte mehr vorhergesagt.',
      'a = 2,2: Vorhergesagte Punktzahl bei 0 Lernstunden.',
      'Residuum +1,4: Die Person erreichte 1,4 Punkte mehr als vorhergesagt.',
      'R² = .60: 60 % der Varianz der Testpunkte werden durch die Lernstunden aufgeklärt (r ≈ .77).',
    ],
  },
  {
    ch: ['multipel'],
    q: 'Du willst Prüfungserfolg aus drei Prädiktoren vorhersagen. Wie gross sollte die Stichprobe mindestens sein, und worauf musst du bei den Prädiktoren achten?',
    answer: ['n ≥ 50 + 8 · 3 = 74 Personen.', 'Multikollinearität: Die Prädiktoren sollten nicht zu hoch korrelieren (z. B. r < .70).', 'Bei kleinem n das korrigierte R² berichten.'],
  },
];
