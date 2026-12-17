# Psychologie Lernapp

Lern-Web-App für die Semesterprüfungen: pro Fach eine Theorie-Seite (je nach Thema unterschiedlich dargestellt) und ein Quiz. Der Fortschritt wird im Browser gespeichert.

## Starten

```bash
npm install
npm run dev      # Entwicklungsserver, http://localhost:5173
npm run build    # Produktions-Build nach dist/
```

## Als App installieren (ohne Server)

Bei jedem Push auf `main` baut GitHub Actions die App und veröffentlicht sie auf GitHub Pages:
https://remokilchsperger.github.io/psychologie-lernapp/

Die App ist eine PWA (`vite-plugin-pwa`): Beim ersten Öffnen werden alle Inhalte inkl. Abbildungen
im Gerät gespeichert, danach läuft sie auch offline. Neue Versionen werden beim nächsten Öffnen mit
Internet automatisch geladen.

- **Laptop (Edge/Chrome):** Seite öffnen → in der Adressleiste auf «App installieren» klicken.
- **Android (Chrome):** Menü ⋮ → «App installieren».
- **iPhone (Safari):** Teilen → «Zum Home-Bildschirm».

Der Lernfortschritt wird pro Gerät und Browser gespeichert. Optional lässt er sich über Dropbox
zwischen Geräten synchronisieren (siehe unten).

## Fortschritt über Dropbox synchronisieren

Auf der Startseite «Mit Dropbox verbinden». Die App speichert den Fortschritt dann als
`lernfortschritt.json` im eigenen App-Ordner (`Dropbox/Apps/<App-Name>/`) und hat nur Zugriff auf diesen Ordner.
Synchronisiert wird beim Start, beim Zurückkehren in die App, nach jeder Änderung (nach ein paar Sekunden)
und wenn wieder Internet da ist. Pro Karte / Abschnitt gewinnt der neuere Stand, Prüfungsergebnisse werden vereinigt.
Code: `src/sync/` (Anmeldung per OAuth PKCE ohne Server, Dropbox-API).

Einrichtung (einmalig): App in der Dropbox App Console registrieren und den App-Key in
`src/sync/config.ts` (`APP_KEY`) eintragen; ohne ID ist die Funktion ausgeblendet. Details stehen in der Datei.

## Struktur

```
src/
  content/
    index.ts                 Liste aller Semester und Fächer
    semester-1/<fach>.ts     Theorie + Quiz eines Fachs
  components/
    theory/TheoryBlockView   Darstellungsarten der Theorie
    Quiz.tsx
  pages/                     Übersicht und Fachseite
  types.ts                   Datenmodell
```

## Darstellungsarten (`block.kind`)

| kind         | Darstellung                          | Gedacht für                     |
|--------------|--------------------------------------|---------------------------------|
| `timeline`   | Klickbarer Zeitstrahl                | Entwicklungsstufen, Geschichte  |
| `conceptmap` | Konzeptkarte mit aufklappbaren Ästen | Modelle, Gedächtnis, Kognition  |
| `formulas`   | Formelkarten                         | Statistik                       |
| `process`    | Nummerierter Ablauf                  | Forschungsprozess, Methoden     |
| `table`      | Vergleichstabelle                    | Gütekriterien, Testverfahren    |
| `dimensions` | Pole mit Schieberegler               | Persönlichkeitsfaktoren         |
| `cards`      | Umdrehbare Lernkarten                | Begriffe, Paradigmen            |
| `text`       | Fliesstext                           | Allgemeines                     |
| `studies`    | Studienkarten mit Kernaussage        | Studien, Experimente            |
| `definitions`| Begriffe mit Definition              | Definitionen                    |
| `points`     | Stichpunkt-Gruppen                   | Merkmale, Aufzählungen          |

Jeder Abschnitt eines Fachs kann eine andere Darstellung verwenden. Ein Abschnitt hat entweder
einen `block` oder mehrere `parts` (Unterteile mit je eigenem Block) sowie optional `literature`
(prüfungsrelevante Kapitel). Enthält ein Fach `studies`-Blöcke, erscheint automatisch der Tab
„Studien“ mit Filter, Suche und Selbsttest-Modus. Im Quiz werden Fragen und Antwortoptionen gemischt.

## Karteikarten, Quiz, Prüfungssimulation und «Heute lernen»

Die Lernumgebungen (Geschichte, Entwicklung, Kognitiv, Persönlichkeit, Quantitative Methoden, Grundlagen Methoden) nutzen gemeinsame Bausteine in `src/learn/`:

```
src/learn/
  types.ts           Deck-Modell (Kapitel, Karten, Fragen, Prüfungsformat)
  srs.ts             Lernkartei (Leitner, 5 Fächer: 1, 3, 7, 16, 35 Tage)
  Flashcards.tsx     Karteikarten mit «Fällig & neu», Tastatur (Leertaste, 1, 2, ←/→)
  QuizView.tsx       Quiz (A-Typ, Kprim, Rechenaufgaben) inkl. Modus «Fällig zur Wiederholung»
  ExamSim.tsx        Prüfungssimulation mit Zeitlimit und Auswertung pro Kapitel (optional Hilfsmittel `examAid`
                     und Mindestanteil Rechenaufgaben `exam.numShare`)
  TodayPage.tsx      «Heute lernen» (#/heute): fällige Karten und Fragen aller Fächer
  decks.ts           Liste aller Decks
```

Jedes Modul hat eine `features/<fach>/deck.ts`, die Inhalte und Prüfungsformat an die Bausteine übergibt.
Neues Modul: `deck.ts` anlegen und in `src/learn/decks.ts` eintragen.

## Lernplan

`#/lernplan` (Kachel auf der Startseite): Module und Prüfungsdaten wählen, im Kalender eintragen, an welchen Tagen
wie viel Zeit da ist (Wochenvorlage + einzelne Tage), «Plan erstellen».

- **Aufwand** pro Kapitel wird aus dem Stoff geschätzt (`src/learn/effort.ts`, im Deck als `effort`): Textmenge mit
  45 Wörtern/min plus Zuschläge für Grafiken, Abbildungen, Studien, Formeln, Übungen; Üben = 0.6 min pro Karte + 1 min pro Quizfrage.
- **Verteilung** (`src/plan/model.ts`): grosse Kapitel werden nach Abschnitten in Blöcke (30–90 min, je nach typischer
  Tageszeit) zerlegt, danach folgt «Üben». Höchstens zwei Module pro Tag, gewählt nach nötigem Tempo (Stoff pro
  verbleibendem Lerntag) und danach, wie lange ein Modul nicht dran war (durchmischen); wird es knapp, frühere Prüfung zuerst.
  Jeder Tag wird voll genutzt: fällige Kurz-Repetitionen (10 min, 2 und 6 Tage nach einem Kapitel), neuer Stoff (Blöcke
  werden bei Bedarf geteilt), Rest = Repetition. So ist der Stoff früh durch und die Zeit danach dient der Repetition.
  Vor jeder Prüfung: Wiederholung (1 h) und Prüfungssimulation. Was nicht passt, steht unter «Passt nicht mehr vor die Prüfung».
- **Synchron mit den Modulen:** Ist das Kapitel im Modul «gelernt», sind alle seine Plan-Einträge erledigt. Wer im Plan
  den letzten offenen Teil eines Kapitels abhakt, markiert das Kapitel im Modul als gelernt. Die Simulation hakt sich selbst ab.
- Der Plan liegt im Fortschritt (`progress.plan`) und wird mit Dropbox synchronisiert (neuerer Plan gewinnt).

```
src/plan/
  model.ts         Planerstellung, bekannte Prüfungsdaten, Erledigt-Status
  PlanPage.tsx     Erstellen (Kalender), Tagesansicht, Stand pro Modul
  PlanCalendar.tsx Monatskalender mit Lernzeit pro Tag
  PlanCard.tsx     «Lernplan heute» auf der Startseite
  PlanHint.tsx     Hinweis oben in jedem Modul (nächstes Kapitel laut Plan)
```

## Vorlesen

Jedes Kapitel der Lernumgebungen kann vorgelesen werden (Knopf «Kapitel vorlesen» oben im Kapitel,
🔊 bei jedem Abschnitt für «ab hier»). Genutzt werden die Stimmen des Geräts über die Web Speech API,
also kein Server und keine Kosten. Am natürlichsten klingen die «Natural»-Stimmen in Microsoft Edge
(Schweizer Hochdeutsch: Leni, Jan); sie werden automatisch bevorzugt. Stimme, Tempo und Mitscrollen
lassen sich unter ⚙ einstellen und bleiben gespeichert. In Geschichte werden am Schluss die Leitfragen
mit Denkpause vor der Antwort gelesen.

```
src/learn/narration/
  chapterText.ts       Kapitel → Vorlesetext (Markup und Quellenmarken entfernen, Tabellen, Studien …)
  ChapterNarrator.tsx  Vorlese-Leiste, 🔊-Knopf pro Abschnitt, Hervorheben und Mitscrollen
src/lib/useNarrator.ts Vorlese-Engine (auch vom Zeitstrahl genutzt)
```

Abbildungen und interaktive Übungen werden übersprungen. Neue Lernumgebungen binden das Vorlesen in ihrer
`ChapterView` mit `useChapterNarration(chapter)`, `<ChapterNarratorBar>` und `<ListenHere>` ein.

## Eigene Lernumgebung: Entwicklungspsychologie

Entwicklungspsychologie hat statt der Standard-Fachseite eine eigene Lernumgebung (`custom: 'entwicklung'` im Fach).
Quellen: `Entwicklungspsychologie_Kindes-und-Jugendalter_Zusammenfassung.pdf` (Kap. 1–6, Abb. 1–10),
`Entwicklungspsychologie_Bindung_Zusammenfassung.pdf` (Kap. 7 «Bindung», eigener Foliensatz Fol. 1–24, Abb. 11–12),
die Zusammenfassungen der Foliensätze zu Emotionen, Sprache, Selbstkonzept, sozialen Beziehungen, Jugendalter und
Entwicklungsabweichungen (Kap. 8–13), die Glossare des Kurses (je Kapitel ein Abschnitt «Prüfungsbegriffe aus dem Glossar»)
und Lohaus (2024, 5. Aufl.) gemäss Liste der prüfungsrelevanten Literatur.

```
src/features/entwicklung/
  EntwicklungApp.tsx         Tabs: Übersicht · Kapitel · Karteikarten · Stolperfallen · Kontrollfragen · Quiz
  model.ts                   Datenmodell (Kapitel → Abschnitte → Blöcke)
  figures.ts + img/          Abbildungen aus der Zusammenfassung
  content/kap1…kap13-*.ts    ein Kapitel pro Vorlesung bzw. Foliensatz
  content/extras.ts          Altersachse, Stolperfallen, Kontrollfragen
  content/quiz.ts            MC-Fragen (mit Kapitel-Zuordnung)
  components/                Blöcke, interaktive Widgets (Bindung: WidgetsBindung.tsx), Quiz, Karteikarten …
```

Im Text: `**fett**` = Fachbegriff, `(Fol. 3)`, `(F. 3)`, `(VL)`, `(LB S. 55)`, `(LB Kap. 12)`, `(Notiz)` werden als Quellenmarke dargestellt.
Karteikarten entstehen automatisch aus allen `defs`-Blöcken.

## Eigene Lernumgebung: Einführung in die Psychologie und ihre Geschichte

`custom: 'geschichte'` im Fach. Quelle: `Psychologie_Geschichte-der-Psychologie_Zusammenfassung.pdf`
(Blöcke 1–12, inkl. Zeitstrahl und Abbildungen) und die offiziellen Leitfragen der Blöcke 1–11. Nutzt die Grundstile von `entwicklung.css` (ew-*) plus `geschichte.css` (gs-*).

```
src/features/geschichte/
  GeschichteApp.tsx          Tabs: Übersicht · Zeitstrahl · Blöcke 1–12 · Karteikarten · Stolperfallen · Leitfragen · Quiz
  model.ts                   Datenmodell (Kapitel, Zeitstrahl, A-Typ- und Kprim-Fragen)
  content/timeline.ts        Einträge des PDF-Zeitstrahls (6 Spuren, Achse mit Massstabswechseln, bis 1975)
  content/kap1-3/…/10-12.ts ein Kapitel pro Block
  content/extras.ts          Stolperfallen, Widersprüche Folie ↔ LB, Kontroll- und Leitfragen
  content/quiz.ts            MC-Fragen im A-Typ und Kprim
  components/Timeline.tsx    interaktiver Zeitstrahl, Listenansicht, Chronologie-Übung
  components/Widgets.tsx     interaktive Grafiken (Teilseelen, Temperamente, Weber/Fechner, Lewin, Freud, Jung, Konditionieren …)
```

Im Text: `(B3/F. 54)` (Blöcke 1–9 durchgehend nummeriert), `(B10/F. 4)` (ab Block 10 pro Foliensatz), `(LB S. 83)`, `(Notiz)`, `(Leitfrage)` = Quellenmarke, `[Ergänzung]` = gelbe Marke.

## Eigene Lernumgebung: Persönlichkeitspsychologie

`custom: 'persoenlichkeit'` im Fach. Quellen: `Persönlichkeitspsychologie_Alle_Themen_Zusammenfassung.pdf`
(Gesamtzusammenfassung der 14 Foliensätze, 13 Kapitel inkl. Transferaufgaben Psychoanalyse, Behaviorismus, Methoden)
und der frühere OneNote-Export (`Semesterstoff-HS26`). Abb. 6–26 als Bilder, die übrigen Grafiken interaktiv nachgebaut.
Aufbau wie Entwicklungspsychologie, nutzt `entwicklung.css` (ew-*) plus `persoenlichkeit.css` (pk-*). Prüfung: MC im A-Typ und Kprim.

```
src/features/persoenlichkeit/
  PersoenlichkeitApp.tsx     Tabs: Übersicht · Kapitel · Karteikarten · Stolperfallen · Kontrollfragen · Quiz
  model.ts                   Datenmodell (Kapitel, Blöcke inkl. Formelkarte, A-Typ- und Kprim-Fragen)
  figures.ts + img/          Abb. 6–26 aus den Zusammenfassungen
  content/kap*-*.ts          ein Kapitel pro Foliensatz (Reihenfolge über `nr` und content/index.ts)
  content/extras.ts          Schlüsselzahlen, Stolperfallen, Kontrollfragen, rote Fäden, Personen
  content/quiz.ts            MC-Fragen (A-Typ + Kprim)
  content/quiz-altpruefung.ts, quiz-probe.ts  Fragen im Stil der Altprüfungen G5/G9 (Marke oldExam); keine genauen Studienwerte
  components/WidgetKit.tsx   Rahmen, Zuordnungs-Trainer, Hilfsfunktionen
  components/Widgets*.tsx    interaktive Grafiken (IQ-/Falconer-Rechner, Temperamente, FA, Plomin, Arold, Rotter …)
```

Im Text: `(F. 13)` = Folie im Foliensatz des jeweiligen Kapitels, `(S. 13)` = Seite im OneNote-Export, `(Notiz)` = Quellenmarke,
`[Ergänzung]` = gelbe Marke, `r_MZ` → Index.

## Eigene Lernumgebung: Kognitive Psychologie

`custom: 'kognitiv'` im Fach. Quellen: `Kognitive_Psychologie_Gesamt_Zusammenfassung.pdf` (Vorlesungen 1–4, 15 Abbildungen),
`Kognition_Aufmerksamkeit-Teil2_Zusammenfassung.pdf`, `KogPsy_Aufmerksamkeit-Teil3_Zusammenfassung.pdf` und `KogPsy_Aufmerksamkeit-Teil4_Zusammenfassung.pdf`
(alle in Kapitel 4 eingearbeitet, Abschnitte «Teil 2 · …» bis «Teil 4 · …») sowie `KogPsy_Gedaechtnis-Teil1_Zusammenfassung.pdf` (Kapitel 5).
Aufbau wie Persönlichkeitspsychologie, nutzt `entwicklung.css` (ew-*), `persoenlichkeit.css` (pk-*) plus `kognitiv.css` (kg-*).
Prüfung: MC 2 h, A-Typ **1 aus 5** und Kprim.

```
src/features/kognitiv/
  KognitivApp.tsx            Tabs: Übersicht · Kapitel · Karteikarten · Studien-Memory · Stolperfallen · Kontrollfragen · Quiz · Prüfungssimulation
  model.ts                   Datenmodell (5 Kapitel, Blöcke, A-Typ- und Kprim-Fragen)
  figures.ts + img/          46 Abbildungen (16–26 Aufm. Teil 2, 27–34 Teil 3, 35–40 Teil 4, 41–46 Gedächtnis)
  content/kap1…kap5-*.ts     Einführung · Wahrnehmung · Mentale Vorstellungen · Aufmerksamkeit · Gedächtnis
  content/kap4-teil3-4.ts    Abschnitte Aufmerksamkeit Teil 3 und 4 (in kap4 angehängt)
  content/extras.ts          Schlüsselzahlen, Stolperfallen, Kontrollfragen
  content/quiz.ts            212 MC-Fragen (A-Typ mit 5 Optionen + Kprim; IDs e*, w*, v*, a1–a97, g1–g37)
  content/quiz-levin.ts      Probeklausur 21.12.2023 (pk01–pk14) + Fragen in deren Stil (lv-*)
  content/quiz-stil.ts       74 weitere Fragen im Probeklausur-Stil (ks-*): Theorie ↔ Studie, keine Studienwerte
  content/studien.ts         Studienpaare fürs Studien-Memory
  components/Widgets*.tsx    53 interaktive Grafiken; Widgets5.tsx = Aufm. Teil 3–4 (RSVP-, MOT-Selbstversuch, Gummilinse,
                             O'Craven …), WidgetsGedaechtnis.tsx = Gedächtnis (Sperling-, Zahlenspanne-, Serielle-Position- und
                             Verarbeitungstiefe-Selbstversuch, Mehrspeichermodell …)
```

Im Text: `(F. 32)`, `(LB S. 7)`, `(Notiz)` (= Mitschrift) = Quellenmarke, `[Web]` = blaue Marke (Internetquelle der Notizen), `[Ergänzung]` = gelbe Marke.

## Eigene Lernumgebung: Quantitative Methoden

`custom: 'quant'` im Fach. Quelle: `Quantitative_Methoden_I_Lagemasse_bis_Regression_Zusammenfassung.pdf` (F. 12–178).
Prüfung: Gruppenprüfung, open book (11.01.2027) – darum liegt der Schwerpunkt auf Anwenden. Neuer Fragetyp
`kind: 'num'` (Zahl eingeben, Toleranz, Lösungsweg) in `src/learn/types.ts`; er funktioniert in Quiz, Lernkartei und Prüfungssimulation.

```
src/features/quant/
  QuantApp.tsx               Tabs: Übersicht · Kapitel · Übungen · Karteikarten · Stolperfallen · Kontrollfragen · Quiz · Probeprüfung
  stats.ts                   Statistikfunktionen (Median, Quartile, s, r, Regression, Partialkorrelation, β, Normalverteilung)
  content/kap1-3.ts, kap4-6.ts  Skalenniveaus · Lagemasse · Streuung · Korrelation · Regression · z-Werte & multiple Regression
  content/quiz.ts            81 Fragen (47 Rechenaufgaben, A-Typ-Interpretationsfragen, Kprim)
  content/generators.ts      13 Aufgabengeneratoren mit Zufallszahlen und Lösungsweg (Tab «Übungen»)
  content/extras.ts          Stolperfallen, Kontrollfragen
  components/Widgets.tsx     16 Rechner/Trainer (eigene Daten eingeben, Streudiagramm mit r live, Regression anpassen …)
  components/Formelsammlung.tsx  Formelsammlung (Übersicht und aufklappbar in der Probeprüfung)
  exam/model.ts              Datenmodell der Probeprüfung (Aufgaben, Teilaufgaben, Lückentext-Segmente, SPSS-Tabellen)
  exam/generate.ts           erzeugt Probeprüfungen im Aufbau der echten Probeprüfung (4 Aufgaben, 33 P.) mit neuen Fällen/Zahlen
  exam/scoring.ts            Punkte: MC/Auswahl/Zahl automatisch, offene Antworten per Bewertungsraster (Selbstbewertung)
  exam/Exhibits.tsx          SPSS-Tabellen, Ergebnistabelle, Streudiagramm
  exam/ProbeExam.tsx         Tab «Probeprüfung»: Zeitlimit oder ohne, Zwischenstand bleibt bei Reload, Auswertung pro Aufgabe
```

Probeprüfung (Vorlage: Probeprüfung QM I, Juni 2026): 1 Interpretation (4 MC, 4 P.) · 2 Korrelationsfall mit
Streudiagramm und SPSS-Output (8 P.) · 3 Lückentext zu einer Ergebnistabelle (8 P.) · 4 multiple Regression mit
SPSS-Output: Voraussetzungen, Interpretation, Gleichung, Vorhersage (13 P.). Die Dauer steht nicht in der Vorlage (90 min
geschätzt). Ergebnisse unter `progress.exams['qm-probe']`; die Kurzprüfung aus dem Fragenpool bleibt unter `?tab=pruefung&mode=kurz`.

Im Text: `(F. 32)` = Folie, `[Ergänzung]` = gelbe Marke, `r_{xy}` → Index.

## Eigene Lernumgebung: Grundlagen Methoden

`custom: 'methoden'` im Fach. Quelle: `Grundlagen-Methoden-1_Gesamtfoliensatz-F2-1_Zusammenfassung.pdf` (Gesamtfoliensatz F2-1,
278 Folien, 8 Kapitel, Abb. 1–15) und Huber (2019). Aufbau wie Kognitive Psychologie, nutzt `entwicklung.css` (ew-*),
`persoenlichkeit.css` (pk-*) plus `methoden.css` (gm-*). Schwerpunkt Anwendung: Übungen und Prüfungsfragen sind Fallaufgaben.

```
src/features/methoden/
  MethodenApp.tsx            Tabs: Übersicht · Kapitel · Übungen · Karteikarten · Stolperfallen · Fallanalysen · Quiz · Prüfungssimulation
  model.ts                   Datenmodell (8 Kapitel, Blöcke inkl. `{ t: 'uebung' }`, Fallaufgaben, A-Typ- und Kprim-Fragen)
  figures.ts + img/          Abb. 1–15 aus der Zusammenfassung
  content/kap1-2 … kap7-8.ts Hypothesen · Variablen & Messen · Untersuchungsarten · Design · Stichproben · Faktoriell & Within · Störvariablen · Ethik
  content/uebungen.ts        Fallaufgaben (Vignette → ein oder mehrere Analyse-Schritte, auch Mehrfachauswahl)
  content/extras.ts          Stolperfallen, Fallanalysen (offen, mit Musterantwort)
  content/quiz.ts            75 Prüfungsfragen (A-Typ 4 Optionen + Kprim), fast alle mit Fallbeschreibung
  components/Uebungen.tsx    Fall-Trainer, Design-Rechner, Interaktions-Trainer (2×2-Diagramme), Randomisierungs-Simulation, Tab «Übungen»
```

Übungen erscheinen in den Kapiteln beim passenden Stoff und gesammelt im Tab «Übungen» (inkl. gemischter Fallrunde).
Prüfungsdauer und -umfang stehen nicht in den Unterlagen → in `deck.ts` geschätzt (60 min, 30 Fragen).

## Neues Fach / Semester hinzufügen

1. Datei `src/content/semester-X/<fach>.ts` anlegen (eine bestehende als Vorlage kopieren).
2. In `src/content/index.ts` importieren und im passenden Semester eintragen.
3. `placeholder: true` entfernen, sobald echte Inhalte drin sind.
