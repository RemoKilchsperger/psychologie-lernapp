import type { Case, CaseSet, CaseStep } from '../model';

/** Kurzform für Fälle mit einem einzigen Schritt und festen Antwortkategorien */
const one = (title: string, text: string, q: string, options: string[], correct: number | number[], why: string): Case => ({
  title,
  text,
  steps: [{ q, options, correct, why }],
});

/* ───────────── Kapitel 1 ───────────── */

const KRIT = ['empirisch untersuchbar', 'allgemein gültig', 'Konditionalsatz (Wenn-Dann / Je-Desto)', 'falsifizierbar'];
const ART = ['keine wissenschaftliche Hypothese', 'Unterschiedshypothese, gerichtet', 'Unterschiedshypothese, ungerichtet', 'Zusammenhangshypothese, gerichtet', 'Zusammenhangshypothese, ungerichtet'];

const hyp = (text: string, ok: number[], whyK: string, art: number, whyA: string): Case => ({
  title: 'Aussage prüfen',
  text: `«${text}»`,
  steps: [
    { q: 'Welche der vier Kriterien sind erfüllt?', options: KRIT, correct: ok, why: whyK },
    { q: 'Was für eine Aussage ist das?', options: ART, correct: art, why: whyA },
  ],
});

const hypothesenCheck: CaseSet = {
  id: 'hypothesen-check',
  ch: 'hypothesen',
  title: 'Hypothesen-Check',
  intro: 'Prüfe Aussagen an den vier Kriterien (F. 22) und bestimme die Art der Hypothese. Nur wenn alle vier Kriterien erfüllt sind, ist es eine wissenschaftliche Hypothese.',
  cases: [
    hyp('Vollmond macht aggressiv.', [0, 1, 2, 3], 'Implizit: «Wenn Vollmond ist, dann sind Menschen aggressiver als sonst» – alle vier Kriterien erfüllt (F. 24).', 1, 'Vergleich Vollmond vs. kein Vollmond mit Richtung «aggressiver» → gerichtete Unterschiedshypothese.'),
    hyp('Mit zunehmender Müdigkeit sinkt die Konzentration.', [0, 1, 2, 3], 'Je-Desto-Aussage über zwei messbare Variablen, allgemein und widerlegbar (F. 24).', 3, '«Je müder, desto weniger konzentriert» → Zusammenhang mit festgelegter Richtung.'),
    hyp('Zigaretten können zu Herzinfarkt führen.', [0, 1], 'Messbar und allgemein, aber «**können**» ist nur eine Möglichkeit: kein klarer Konditionalsatz und nicht falsifizierbar – kein Befund widerspricht einem «kann» (F. 19, 24).', 0, 'Ein Kriterium fehlt → keine wissenschaftliche Hypothese.'),
    hyp('Frau Meier isst am 26.10. Salat.', [0, 3], 'Beobachtbar und prüfbar, aber ein **singuläres Ereignis** – nicht allgemein, und es wird keine Beziehung zwischen Variablen behauptet (F. 17, 24).', 0, 'Einzelfall → keine wissenschaftliche Hypothese.'),
    hyp('Es gibt Kinder, die nie weinen.', [0], '**Existenzaussage**: nicht allgemein, kein Konditionalsatz und nicht falsifizierbar – man müsste alle Kinder aller Zeiten beobachten (F. 21, 24).', 0, 'Existenzaussagen sind nach den Folien keine wissenschaftlichen Hypothesen.'),
    hyp('Menschen im 16. Jahrhundert waren zufriedener als heute.', [1, 2], 'Allgemein formuliert und als Vergleich lesbar, aber die Zufriedenheit damals ist **nicht mehr empirisch untersuchbar** und damit auch nicht falsifizierbar (F. 15).', 0, 'Nicht empirisch untersuchbar → keine wissenschaftliche Hypothese.'),
    hyp('Frauen und Männer unterscheiden sich in ihrer Kreativität.', [0, 1, 2, 3], 'Implizit: «Wenn eine Person eine Frau ist, dann ist ihre Kreativität anders als …» – alle Kriterien erfüllt (vgl. F. 24).', 2, 'Es wird ein Unterschied behauptet, aber nicht, wer kreativer ist → ungerichtet.'),
    hyp('Es besteht ein Zusammenhang zwischen Bildschirmzeit und Schlafqualität.', [0, 1, 2, 3], 'Implizite Je-Desto-Aussage über zwei messbare Variablen.', 4, 'Zusammenhang ohne Richtung («hängt zusammen») → ungerichtete Zusammenhangshypothese.'),
    hyp('Wer Tagebuch schreibt, ist zufrieden oder unzufrieden.', [0, 1, 2], 'Wenn-Dann-Form, aber eine **Tautologie**: Jede mögliche Beobachtung passt – nicht falsifizierbar (F. 20).', 0, 'Tautologien sind nie falsifizierbar → keine wissenschaftliche Hypothese.'),
    hyp('Wenn Studierende vorne sitzen, dann erzielen sie eine bessere Note als hinten.', [0, 1, 2, 3], 'Klassische Wenn-Dann-Hypothese (F. 33).', 1, 'Zwei Gruppen (vorne/hinten), Richtung «besser» → gerichtete Unterschiedshypothese.'),
  ],
};

const H = (q: string, options: string[], correct: number, why: string): CaseStep => ({ q, options, correct, why });

const h0h1: CaseSet = {
  id: 'h0-h1',
  ch: 'hypothesen',
  title: 'Vom Satz zum Hypothesenpaar',
  intro: 'Übersetze Sachhypothesen in statistische Hypothesen. Denk daran: H1 postuliert den Effekt, die Gleichheit gehört immer zur H0 (F. 31).',
  cases: [
    {
      title: 'Stadt und Land',
      text: '«Leben in der Stadt ist psychisch belastender als Leben auf dem Land.» (F. 30)',
      steps: [
        H('Welche H1 passt?', ['µStadt ≠ µLand', 'µStadt > µLand', 'µStadt ≤ µLand', 'MStadt = MLand'], 1, 'Gerichtet («belastender») → H1: µStadt > µLand.'),
        H('Und die dazugehörige H0?', ['µStadt = µLand', 'µStadt < µLand', 'µStadt ≤ µLand', 'µStadt ≥ µLand'], 2, 'H0 negiert H1 und deckt mit ihr **alle** Möglichkeiten ab: µStadt ≤ µLand. «=» allein würde den Fall «Land belastender» nicht abdecken.'),
      ],
    },
    {
      title: 'Musik beim Lernen',
      text: '«Ob man beim Lernen Musik hört oder nicht, beeinflusst die Gedächtnisleistung.»',
      steps: [
        H('Gerichtet oder ungerichtet?', ['gerichtet', 'ungerichtet'], 1, '«beeinflusst» sagt nicht, in welche Richtung → ungerichtet (zweiseitig).'),
        H('Welches Hypothesenpaar passt?', ['H0: µMusik = µStille; H1: µMusik ≠ µStille', 'H0: µMusik ≤ µStille; H1: µMusik > µStille', 'H0: µMusik ≠ µStille; H1: µMusik = µStille', 'H0: MMusik = MStille; H1: MMusik > MStille'], 0, 'Ungerichtet: H1 «ungleich», H0 «gleich» (F. 31).'),
      ],
    },
    {
      title: 'Schlafmittel',
      text: '«Wenn Personen ein Schlafmittel einnehmen, schlafen sie länger als ohne Schlafmittel.»',
      steps: [
        H('Was ist die UV, was die AV?', ['UV Schlafdauer, AV Schlafmittel', 'UV Schlafmittel, AV Schlafdauer', 'UV Schlafmittel (ja/nein), AV Personen', 'keine UV, deskriptive Aussage'], 1, 'Wenn-Teil = UV (Schlafmittel ja/nein), Dann-Teil = AV (Schlafdauer) (F. 65).'),
        H('Welche H0 ist korrekt?', ['µmit > µohne', 'µmit ≤ µohne', 'µmit = µohne', 'µmit ≥ µohne'], 1, 'H1: µmit > µohne → H0: µmit ≤ µohne.'),
      ],
    },
    {
      title: 'Smartphone im Unterricht',
      text: '«Studierende, die im Unterricht ihr Smartphone nutzen, verstehen den Stoff schlechter als Studierende ohne Smartphone-Nutzung.»',
      steps: [
        H('Welche H1 passt?', ['µmit < µohne', 'µmit > µohne', 'µmit ≠ µohne', 'µmit ≥ µohne'], 0, '«schlechter» → das Verständnis der Smartphone-Gruppe ist kleiner: H1: µmit < µohne.'),
        H('Und die H0?', ['µmit ≤ µohne', 'µmit ≥ µohne', 'µmit = µohne', 'µmit > µohne'], 1, 'Gegenteil inkl. Gleichheit: H0: µmit ≥ µohne.'),
      ],
    },
    {
      title: 'M oder µ?',
      text: 'In einer Stichprobe von 60 Personen erzielt die Trainingsgruppe einen mittleren Wert von 24, die Kontrollgruppe von 21.',
      steps: [
        H('Wie notiert man diese Werte korrekt?', ['µTraining = 24, µKontrolle = 21', 'MTraining = 24, MKontrolle = 21', 'H1: 24 > 21', 'N = 60, µ = 22.5'], 1, 'Werte aus der **Stichprobe** sind *M*; *µ* steht für den (unbekannten) Populationsmittelwert, auf den sich die Hypothesen beziehen (F. 30).'),
      ],
    },
  ],
};

/* ───────────── Kapitel 2 ───────────── */

const uvAv: CaseSet = {
  id: 'uv-av',
  ch: 'messen',
  title: 'UV und AV erkennen',
  intro: 'Prüfungsaufgaben-Typ der Folien (F. 73–77): Lies die Studienbeschreibung und bestimme UV, AV und weitere Variablen.',
  cases: [
    {
      title: 'Lärm und Konzentration',
      text: '60 Studierende lösen einen Konzentrationstest. Die Hälfte arbeitet bei Baustellenlärm (80 dB), die andere Hälfte in Stille. Gemessen wird die Anzahl korrekt gelöster Aufgaben in 10 Minuten.',
      steps: [
        H('Was ist die UV?', ['Anzahl gelöster Aufgaben', 'Lärm (80 dB vs. Stille)', 'Konzentrationsfähigkeit der Studierenden', 'Dauer von 10 Minuten'], 1, 'Die Lärmbedingung wird variiert → UV mit 2 Stufen.'),
        H('Was ist die AV und wie wird sie gemessen?', ['Lärm, über den Schalldruckpegel in dB', 'Konzentration, über die Anzahl gelöster Aufgaben', 'Studierende, über die Anzahl Personen', 'Zeit, über die Bearbeitungsdauer in Minuten'], 1, 'Gemessen wird die Konzentration (latent) über die Anzahl gelöster Aufgaben (manifest).'),
      ],
    },
    {
      title: 'Lob im Sportunterricht',
      text: 'Eine Lehrerin lobt in einer Gruppe nach jeder Übung, in einer zweiten Gruppe nur bei Fehlern korrigierend, in einer dritten gar nicht. Nach 6 Wochen werden die Motivation (Fragebogen) und die Sprintzeit über 60 m erhoben.',
      steps: [
        H('Wie viele Stufen hat die UV?', ['2', '3', '6', 'Die UV ist die Sprintzeit'], 1, 'Lob nach jeder Übung / korrigierend / kein Lob → 3 Stufen (Mehr-Gruppen-Plan).'),
        H('Welche Aussage zu den AVn stimmt?', ['Es gibt nur eine AV: Motivation', 'Es gibt zwei AVn: Motivation und Sprintzeit', 'Die Sprintzeit ist eine Moderatorvariable', 'Die Motivation ist die UV, die Sprintzeit die AV'], 1, 'Studien können mehrere AVn haben (F. 73–77).'),
      ],
    },
    {
      title: 'Schlafmittel und Lärm',
      text: 'Ein Schlafmittel verlängert die Schlafdauer. In lauten Wohnungen ist der Effekt aber deutlich kleiner als in ruhigen.',
      steps: [
        H('Welche Rolle spielt der Lärm?', ['UV', 'AV', 'Moderatorvariable', 'Mediatorvariable'], 2, 'Lärm schwächt den Zusammenhang Schlafmittel → Schlafdauer ab → Moderator (F. 67).'),
      ],
    },
    {
      title: 'Mediennutzung und Schulleistung',
      text: 'Viel abendliche Mediennutzung führt zu Schlafproblemen, und diese verschlechtern die Schulleistung.',
      steps: [
        H('Welche Rolle spielen die Schlafprobleme?', ['Moderatorvariable', 'Mediatorvariable', 'Störvariable, die man konstant halten muss', 'UV'], 1, 'Sie liegen in der Kausalkette UV → Mediator → AV und werden von der UV beeinflusst (F. 71–72; nicht prüfungsrelevant, aber gut zur Abgrenzung).'),
      ],
    },
    {
      title: 'Rauchen und Lungenvolumen',
      text: 'Bei 200 Rauchenden und 200 Nichtrauchenden wird das Lungenvolumen gemessen.',
      steps: [
        H('Wie werden die Ausprägungen der UV festgelegt?', ['durch Manipulation', 'durch Selektion', 'durch Randomisierung', 'Es gibt keine UV'], 1, 'Man wählt Personen aus, die bereits rauchen bzw. nicht rauchen → Selektion (F. 63–64). Deshalb ist das kein Experiment.'),
      ],
    },
    {
      title: 'Umfrage Mobilität',
      text: 'Eine Gemeinde erhebt, wie viel Prozent der Einwohnenden täglich den Bus nutzen und wie alt sie im Mittel sind.',
      steps: [
        H('Was gilt für UV und AV?', ['UV Alter, AV Busnutzung', 'UV Busnutzung, AV Alter', 'Keine UV/AV – deskriptive Studie', 'Alter ist Moderator der Busnutzung'], 2, 'Es wird nur beschrieben (Prozentanteil, Mittelwert), keine Beziehung geprüft → keine UV/AV (F. 64, 128).'),
      ],
    },
  ],
};

const VT = ['manifest, diskret dichotom', 'manifest, diskret polytom', 'manifest, stetig', 'latent'];
const variablentyp: CaseSet = {
  id: 'variablentyp',
  ch: 'messen',
  title: 'Variablentypen bestimmen',
  intro: 'Bestimme für jede Variable die empirische Zugänglichkeit und die Art der Ausprägungen (F. 49–62). Latente Variablen werden hier nicht weiter unterteilt.',
  cases: [
    one('Variable', 'Schwangerschaftstest (positiv/negativ)', 'Welcher Typ?', VT, 0, 'Direkt ablesbar, genau 2 Ausprägungen → dichotom (F. 58).'),
    one('Variable', 'Anzahl Geschwister', 'Welcher Typ?', VT, 1, 'Abzählbar mit mehr als 2 Ausprägungen → polytom (F. 58).'),
    one('Variable', 'Bearbeitungszeit eines Tests, erfasst in ganzen Minuten', 'Welcher Typ?', VT, 2, 'Zeit ist **stetig** – auch wenn sie nur in Minuten erfasst wird. Entscheidend ist das Merkmal (F. 60).'),
    one('Variable', 'Prüfungsnote in Halbnoten (1.0–6.0)', 'Welcher Typ?', VT, 1, '11 mögliche Ausprägungen → diskret polytom (F. 62).'),
    one('Variable', 'Grosszügigkeit', 'Welcher Typ?', VT, 3, 'Hypothetisches Konstrukt, nicht direkt beobachtbar → latent; manifest wäre z. B. die Höhe des Trinkgelds (F. 50, 52).'),
    one('Variable', 'Pupillendurchmesser in mm', 'Welcher Typ?', VT, 2, 'Direkt messbar, beliebig fein → manifest, stetig (F. 54).'),
    one('Variable', 'Stresslevel', 'Welcher Typ?', VT, 3, 'Latentes Konstrukt; Herzrate oder Cortisol wären manifeste Indikatoren (F. 54).'),
    one('Variable', 'Wahlberechtigt (ja/nein)', 'Welcher Typ?', VT, 0, 'Genau zwei Ausprägungen → dichotom (F. 55).'),
    one('Variable', 'Körpergewicht', 'Welcher Typ?', VT, 2, 'Unendlich viele Ausprägungen in jedem Intervall → stetig (F. 56).'),
  ],
};

const SK = ['Nominal', 'Ordinal', 'Intervall', 'Verhältnis'];
const skalenniveau: CaseSet = {
  id: 'skalenniveau',
  ch: 'messen',
  title: 'Skalenniveau bestimmen',
  intro: 'Welches Skalenniveau hat die Messung? Prüfe nacheinander: Rangfolge? Gleiche Abstände? Natürlicher Nullpunkt? (F. 99–104)',
  cases: [
    one('Messung', 'Geschlecht (1 = Frau, 2 = Mann, 3 = divers)', 'Skalenniveau?', SK, 0, 'Zahlen sind nur Namen → nominal. Ein Mittelwert wäre sinnlos (F. 99–100).'),
    one('Messung', 'Höchster Bildungsabschluss (obligatorisch, Lehre, Matura, Hochschule)', 'Skalenniveau?', SK, 1, 'Rangfolge, aber die Abstände sind unbekannt → ordinal (F. 101).'),
    one('Messung', 'Temperatur in °C', 'Skalenniveau?', SK, 2, 'Gleiche Abstände, aber willkürlicher Nullpunkt → intervall; 20 °C ist nicht doppelt so warm wie 10 °C (F. 104).'),
    one('Messung', 'IQ-Wert', 'Skalenniveau?', SK, 2, 'IQ ist intervallskaliert (F. 101) – IQ 0 heisst nicht «keine Intelligenz».'),
    one('Messung', 'Fernsehkonsum in Minuten pro Tag', 'Skalenniveau?', SK, 3, 'Natürlicher Nullpunkt (0 Min. = kein Konsum), «doppelt so viel» ist sinnvoll → Verhältnis (F. 104).'),
    one('Messung', 'Militärischer Rang', 'Skalenniveau?', SK, 1, 'Rangfolge ohne bekannte Abstände → ordinal (F. 100).'),
    one('Messung', 'Telefonnummer', 'Skalenniveau?', SK, 0, 'Reine Bezeichnung → nominal (F. 100).'),
    one('Messung', 'Reaktionszeit in Millisekunden', 'Skalenniveau?', SK, 3, 'Zeit mit natürlichem Nullpunkt → Verhältnis.'),
    one('Messung', 'Platzierung in einem Marathon (1., 2., 3. …)', 'Skalenniveau?', SK, 1, 'Ränge sagen nichts über Abstände (Sekunden oder Minuten) → ordinal.'),
    one('Messung', 'Diagnose nach Krankheits-Klassifikation (z. B. F32, F41)', 'Skalenniveau?', SK, 0, 'Kategorien ohne Rangfolge → nominal (F. 100).'),
  ],
};

/* ───────────── Kapitel 3 ───────────── */

const UA = ['Experiment', 'Quasi-Experiment', 'korrelative Studie', 'deskriptive Studie'];
const untersuchungsart: CaseSet = {
  id: 'untersuchungsart',
  ch: 'untersuchungsarten',
  title: 'Untersuchungsart bestimmen',
  intro: 'Lies die Studie und bestimme die Untersuchungsart. Frage dich: UV vorhanden? Von der Forschung gesetzt? Personen zufällig zugeteilt? (F. 122–128)',
  cases: [
    one('Gewalt im Film', '80 Kinder werden per Los einem gewalthaltigen oder einem gewaltfreien Film zugeteilt. Danach wird ihr Spielverhalten auf Aggression hin beobachtet.', 'Untersuchungsart?', UA, 0, 'UV gesetzt + Randomisierung → Experiment (F. 123).'),
    one('Zwei KiTas', 'KiTa 1 sieht einen gewalthaltigen, KiTa 2 einen gewaltfreien Film. Danach wird Aggression beobachtet.', 'Untersuchungsart?', UA, 1, 'UV gesetzt, aber an bestehenden Gruppen ohne Randomisierung → Quasi-Experiment (F. 125).'),
    one('TV-Konsum', 'Eltern geben an, wie viele Stunden ihr Kind pro Woche fernsieht; Lehrpersonen schätzen die Aggressivität des Kindes ein.', 'Untersuchungsart?', UA, 2, 'Nichts wird gesetzt, beide Variablen werden gemessen → korrelativ (F. 127).'),
    one('Wahlumfrage', 'Ein Institut befragt 1000 Stimmberechtigte; 59 % wollen Ja stimmen, das mittlere Alter beträgt 38.5 Jahre (SD = 15.8).', 'Untersuchungsart?', UA, 3, 'Nur Beschreibung, keine UV/AV → deskriptiv (F. 128).'),
    one('Neues Lernprogramm', 'Klasse 3a arbeitet ein Semester mit einer Lern-App, Klasse 3b mit dem Buch. Am Ende schreiben beide Klassen denselben Test.', 'Untersuchungsart?', UA, 1, 'Die Forschung setzt die UV, aber die Klassen bestehen bereits → Quasi-Experiment.'),
    one('Rauchen und Angst', 'Rauchende und Nichtrauchende füllen einen Angstfragebogen aus.', 'Untersuchungsart?', UA, 2, 'Der Raucherstatus wird nicht gesetzt, sondern selektiert/erfragt → kein (Quasi-)Experiment, sondern korrelativ (Gruppenvergleich ohne Manipulation).'),
    one('Koffein und Reaktionszeit', '50 Freiwillige trinken – per Zufallszahl zugeteilt – Kaffee mit oder ohne Koffein (doppelblind). Danach wird ihre Reaktionszeit gemessen.', 'Untersuchungsart?', UA, 0, 'Manipulation + Randomisierung → Experiment. Dass es Freiwillige sind, betrifft die externe, nicht die interne Validität.'),
    one('Homeoffice', 'Abteilung A eines Unternehmens arbeitet ab März im Homeoffice, Abteilung B nicht. Die Zufriedenheit wird vorher und nachher erhoben.', 'Untersuchungsart?', UA, 1, 'Bestehende Abteilungen, keine Zufallszuteilung → Quasi-Experiment (mit Pretest, was Selektionsunterschiede sichtbar macht).'),
  ],
};

const IV = ['vor allem die interne Validität', 'vor allem die externe Validität'];
const validitaet: CaseSet = {
  id: 'validitaet',
  ch: 'untersuchungsarten',
  title: 'Interne oder externe Validität?',
  intro: 'Welche Art von Validität ist durch den beschriebenen Punkt in erster Linie gefährdet? (F. 131–134)',
  cases: [
    one('Prüfungsangst', 'Gruppe A wird im Dezember (kurz vor den Prüfungen), Gruppe B im September zur Prüfungsangst befragt.', 'Was ist gefährdet?', IV, 0, 'Die Jahreszeit ist eine Alternativerklärung für Unterschiede → intern (F. 134).'),
    one('Begabte Kinder', 'Eine Leseförderung wird nur mit hochbegabten 6-Jährigen getestet.', 'Was ist gefährdet?', IV, 1, 'Generalisierung auf alle Kinder fraglich → extern (F. 134).'),
    one('Labor', 'Ein Experiment zu Hilfsbereitschaft findet in einem schallisolierten Labor mit standardisierter Instruktion statt.', 'Was ist eher eingeschränkt?', IV, 1, 'Hohe Kontrolle → hohe interne, aber künstliche Situation → eingeschränkte externe Validität (Trade-off, F. 132, 136).'),
    one('Drop-out', 'In der Trainingsgruppe brechen vor allem Unmotivierte ab, in der Kontrollgruppe niemand.', 'Was ist gefährdet?', IV, 0, 'Unterschiedliche Drop-out-Raten erzeugen Gruppenunterschiede, die nichts mit dem Training zu tun haben → intern (F. 159, 161).'),
    one('Studierendenstichprobe', 'Eine Studie zu Stressbewältigung bei Führungskräften wird mit Psychologie-Studierenden durchgeführt.', 'Was ist gefährdet?', IV, 1, 'Stichprobe → Population: Studierendenstichprobe (F. 195).'),
    one('Unterschiedliche Versuchsleitende', 'Die Experimentalgruppe wird von einer freundlichen, die Kontrollgruppe von einer strengen Versuchsleiterin getestet.', 'Was ist gefährdet?', IV, 0, 'Versuchsleitung variiert mit der UV → Konfundierung → intern (F. 233, 244).'),
    one('Replikation', 'Ein Befund wurde nur einmal gefunden; zwei Nachfolgestudien finden ihn nicht.', 'Was ist gefährdet?', IV, 1, 'Generalisierbarkeit auf andere Studien (Replikation) → extern (F. 197).'),
  ],
};

/* ───────────── Kapitel 4 ───────────── */

const GF = ['externe zeitliche Einflüsse', 'Reifungsprozesse', 'experimentelle Mortalität', 'Selektionseffekt'];
const designGefahren: CaseSet = {
  id: 'design-gefahren',
  ch: 'design',
  title: 'Was bedroht das Design?',
  intro: 'Welche Gefährdung der internen Validität beschreibt der Fall? (F. 159–161)',
  cases: [
    one('Führungstraining', 'Während eines dreimonatigen Führungskräftetrainings erscheint die viel gelesene Biografie einer erfolgreichen Chefin. Im Posttest führen alle besser.', 'Gefährdung?', GF, 0, 'Ein Ereignis ausserhalb der Studie zwischen Pre- und Posttest (F. 159).'),
    one('Sprachförderung', 'Kleinkinder erhalten ein Jahr lang Sprachförderung; danach ist ihr Wortschatz deutlich grösser.', 'Gefährdung?', GF, 1, 'Kinder entwickeln sich auch ohne Förderung → Reifung (F. 159).'),
    one('Abbruch', 'Von 40 Teilnehmenden einer Diät brechen 15 ab – vor allem jene, die nicht abnehmen. Die Verbleibenden haben im Schnitt 5 kg verloren.', 'Gefährdung?', GF, 2, 'Systematische Drop-outs verzerren den Posttest → experimentelle Mortalität (F. 159).'),
    one('Freiwillige Kursgruppe', 'Wer will, besucht einen Achtsamkeitskurs; die anderen bilden die Kontrollgruppe. Die Kursgruppe ist danach weniger gestresst.', 'Gefährdung?', GF, 3, 'Wer sich freiwillig meldet, unterscheidet sich schon vorher (Motivation, Stress) → Selektionseffekt (F. 161).'),
    one('Langes Training', 'Ein Motoriktraining für Seniorinnen und Senioren dauert zwei Jahre. Die Leistung im Posttest ist schlechter als im Pretest.', 'Gefährdung?', GF, 1, 'Altersbedingte Veränderungen unabhängig vom Treatment → Reifung (gilt auch für Verschlechterung).'),
    one('Zwei Klassen', 'Eine Klasse mit sehr motivierter Lehrperson erhält das neue Lehrmittel, die Parallelklasse nicht.', 'Gefährdung?', GF, 3, 'Vorbestehende Gruppenunterschiede → Selektionseffekt; Randomisierung wäre die Lösung (F. 161).'),
  ],
};

/* ───────────── Kapitel 5 ───────────── */

const SP = ['einfache Zufallsstichprobe', 'systematische Stichprobe', 'geschichtete Zufallsstichprobe', 'Klumpenstichprobe', 'Quotenstichprobe', 'Gelegenheitsstichprobe', 'Schneeballverfahren'];
const stichprobe: CaseSet = {
  id: 'stichprobe',
  ch: 'stichproben',
  title: 'Stichprobenverfahren bestimmen',
  intro: 'Welches Auswahlverfahren wird beschrieben? Danach: Ist es probabilistisch, also potenziell repräsentativ? (F. 175–191)',
  cases: [
    {
      title: 'Semesterliste',
      text: 'Aus der Liste jedes Semesters (1.–6.) werden je 15 Studierende zufällig gezogen. Die Semester sind unterschiedlich gross. (F. 188)',
      steps: [
        H('Verfahren?', SP, 2, 'Zufallsziehung **innerhalb jeder Schicht** (Semester) → geschichtet.'),
        H('Proportional oder disproportional?', ['proportional', 'disproportional'], 1, 'Gleich viele pro Semester, obwohl die Semester verschieden gross sind → disproportional (F. 188).'),
      ],
    },
    one('Vereinsumfrage', 'Aus der vollständigen Mitgliederliste eines Vereins werden 30 Personen per Zufallszahlen gezogen. (F. 189)', 'Verfahren?', SP, 0, 'Vollständige Liste + Zufall → einfache Zufallsstichprobe.'),
    {
      title: 'Mail-Aufruf',
      text: 'Per Rundmail werden alle Studierenden eingeladen; wer Lust hat, füllt den Fragebogen aus. (F. 190)',
      steps: [
        H('Verfahren?', SP, 5, 'Wer verfügbar und bereit ist → Gelegenheitsstichprobe.'),
        H('Darf man auf alle Studierenden generalisieren?', ['ja, da alle Studierenden dieselbe Einladung erhielten', 'nein, Selbstselektion verzerrt'], 1, 'Eine Einladung an alle macht noch keine Zufallsauswahl: Wer antwortet, wählt sich selbst aus (volunteer bias, F. 195).'),
      ],
    },
    one('Quartierschule', 'An einer Quartierschule befragt eine Studentin je 20 Mädchen und 20 Jungen, die sie auf dem Pausenplatz anspricht. (F. 191)', 'Verfahren?', SP, 4, 'Vorgegebene Anteile, Auswahl durch die Interviewerin → Quotenstichprobe (nicht probabilistisch).'),
    one('Website', 'Jede 10. Person, die eine Website besucht, erhält ein Pop-up mit dem Fragebogen. (F. 179)', 'Verfahren?', SP, 1, 'Ab einem Startpunkt jedes n-te Element → systematische Stichprobe.'),
    one('Schulklassen', 'Aus allen Schulklassen des Kantons werden 25 Klassen zufällig gezogen; alle Kinder dieser Klassen werden befragt.', 'Verfahren?', SP, 3, 'Ganze natürliche Gruppen ziehen und vollständig untersuchen → Klumpenstichprobe (F. 182).'),
    one('Seltene Erkrankung', 'Personen mit einer seltenen Erkrankung werden über eine Selbsthilfegruppe gewonnen; Teilnehmende nennen weitere Betroffene.', 'Verfahren?', SP, 6, 'Teilnehmende vermitteln weitere → Schneeballverfahren (nicht probabilistisch).'),
    {
      title: 'Rätoromanen',
      text: 'Für eine Schweizer Sprachstudie werden Rätoromanen (0.5 % der Bevölkerung) mit 20 % in der Stichprobe vertreten, die übrige Schweiz mit 80 %; innerhalb beider Gruppen wird zufällig gezogen. (F. 180)',
      steps: [
        H('Verfahren?', SP, 2, 'Schichten + Zufallsziehung pro Schicht → geschichtet.'),
        H('Warum disproportional?', ['um Kosten zu sparen, weil weniger Personen nötig sind', 'damit die kleine Gruppe genug Personen hat', 'weil Rätoromanen leichter erreichbar sind', 'weil proportional nicht repräsentativ wäre'], 1, 'Bei 0.5 % wären in 1000 Personen nur 5 Rätoromanen – zu wenig für Aussagen über diese Gruppe.'),
      ],
    },
  ],
};

/* ───────────── Kapitel 7 ───────────── */

const stoervariablen: CaseSet = {
  id: 'stoervariablen',
  ch: 'stoervariablen',
  title: 'Störvariablen kontrollieren',
  intro: 'Bestimme die Art der Störvariable und die passende Kontrolltechnik (F. 231–245).',
  cases: [
    {
      title: 'Intelligenz',
      text: 'In einem Experiment zu einer Lernmethode könnte die Intelligenz der Teilnehmenden das Ergebnis beeinflussen.',
      steps: [
        H('Art der Störvariable?', ['personengebunden', 'untersuchungsbedingt'], 0, 'Merkmal der Versuchspersonen, das mit der AV zusammenhängt (F. 241).'),
        H('Beste Kontrolle?', ['Ausschalten', 'Randomisierung', 'Ausbalancieren', 'Registrieren'], 1, 'Randomisierung neutralisiert personengebundene Störvariablen – sogar unbekannte (F. 241).'),
      ],
    },
    {
      title: 'Baustelle',
      text: 'Während der Testsitzungen der Experimentalgruppe ist vor dem Fenster eine laute Baustelle; die Kontrollgruppe wurde eine Woche früher getestet.',
      steps: [
        H('Art der Störvariable?', ['personengebunden', 'untersuchungsbedingt'], 1, 'Äussere Rahmenbedingung der Durchführung (F. 232).'),
        H('Was liegt vor?', ['Konfundierung', 'Positionseffekt', 'Carry-over-Effekt', 'Reifung'], 0, 'Lärm tritt systematisch nur in einer Bedingung auf → konfundiert mit der UV (F. 244).'),
        H('Welche Massnahme ist geeignet?', ['mehr Personen zufällig auf die Räume verteilen', 'Konstanthalten (ruhiger Raum für alle)', 'Ausbalancieren der Reihenfolge der Räume', 'Parallelisieren nach Lärmempfindlichkeit'], 1, 'Untersuchungsbedingte Störvariablen: Ausschalten, Konstanthalten, Registrieren oder als UV (F. 232). Randomisierung hilft hier nicht.'),
      ],
    },
    {
      title: 'Ermüdung',
      text: 'Alle Personen lösen zuerst Aufgaben unter Bedingung A, danach unter Bedingung B. Unter B sind sie langsamer.',
      steps: [
        H('Welcher Effekt droht?', ['Positionseffekt', 'Carry-over-Effekt', 'Versuchsleiter-Erwartungseffekt', 'Selektionseffekt'], 0, 'Ermüdung hängt von der Position in der Reihenfolge ab (F. 237).'),
        H('Kontrolle?', ['Randomisierung der Personen auf A und B', 'Ausbalancieren (Hälfte AB, Hälfte BA)', 'Doppelblindversuch mit Pausen', 'Konstanthalten des Alters der Personen'], 1, 'Ausbalancieren gleicht Positionseffekte aus (F. 238).'),
      ],
    },
    {
      title: 'Lösungsstrategie',
      text: 'In Bedingung A lernen die Personen eine Merkstrategie. In Bedingung B sollen sie ohne Strategie lernen – wer A schon hatte, verwendet sie aber weiter.',
      steps: [
        H('Welcher Effekt droht?', ['Positionseffekt', 'Carry-over-Effekt', 'Novelty effect', 'Reaktivität'], 1, 'Bedingung A beeinflusst B **inhaltlich** und asymmetrisch → Carry-over (F. 238).'),
        H('Hilft Ausbalancieren?', ['ja, mit allen möglichen Reihenfolgen', 'nein – lieber ein Between-Design'], 1, 'Carry-over ist asymmetrisch: AB ist nicht dasselbe wie BA → Ausbalancieren hilft nicht (F. 238).'),
      ],
    },
    {
      title: 'Erwartung der Versuchsleitung',
      text: 'Die Versuchsleiterin weiss, wer das Medikament und wer das Placebo erhält, und erwartet in der Medikamentengruppe bessere Werte.',
      steps: [
        H('Welcher Effekt droht?', ['Versuchsleiter-Erwartungseffekt', 'Carry-over-Effekt zwischen Bedingungen', 'Klumpeneffekt', 'Bodeneffekt bei der Leistung'], 0, 'Die Erwartung der Vl kann sich unbeabsichtigt auf die Vpn übertragen (F. 233–234).'),
        H('Beste Kontrolle?', ['Doppelblindversuch', 'Parallelisieren', 'Registrieren', 'grössere Stichprobe'], 0, 'Weder Vp noch Vl kennen die Bedingung (F. 235; LB S. 188).'),
      ],
    },
    {
      title: 'Sympathie',
      text: 'Manche Vpn finden die Versuchsleiterin sympathisch und strengen sich deshalb mehr an.',
      steps: [
        H('Art der Störvariable?', ['personengebunden', 'untersuchungsbedingt'], 1, 'Sympathie entsteht erst in der Situation → untersuchungsbedingt, nicht personengebunden (F. 240).'),
      ],
    },
    {
      title: 'Berufserfahrung',
      text: 'Physikerinnen und Informatiker werden in einer Problemlöseaufgabe verglichen. Die Berufserfahrung könnte das Ergebnis verfälschen; man nimmt deshalb nur Personen im 1. Berufsjahr.',
      steps: [
        H('Welche Technik wird angewendet?', ['Randomisierung', 'Konstanthalten', 'Parallelisieren', 'Ausbalancieren'], 1, 'Alle haben dieselbe Ausprägung der Störvariable (F. 243, 247).'),
        H('Welcher Preis wird dafür bezahlt?', ['tiefere interne Validität', 'tiefere externe Validität', 'Carry-over-Effekte', 'kein Preis'], 1, 'Ergebnisse gelten nur für Berufseinsteigende → eingeschränkte Generalisierbarkeit (F. 243).'),
      ],
    },
    {
      title: 'Matched Pairs',
      text: 'Vor einem Therapievergleich wird die Symptomschwere gemessen. Je zwei Personen mit ähnlichen Werten bilden ein Paar; per Münzwurf kommt eine in Therapie A, die andere in Therapie B.',
      steps: [
        H('Welche Technik?', ['Konstanthalten', 'Parallelisieren', 'Ausbalancieren', 'Registrieren'], 1, 'Störvariable messen, Paare bilden, zufällig verteilen (F. 243; LB S. 103–106).'),
      ],
    },
  ],
};

/* ───────────── Kapitel 8 ───────────── */

const PR = ['Freiwilligkeit', 'Informed consent', 'Schutz Vulnerabler', 'Vertraulichkeit / Anonymität', 'Täuschung nur begründet + Debriefing', 'Kein Schaden', 'Wissenschaftliche Integrität'];
const ethikFall: CaseSet = {
  id: 'ethik-fall',
  ch: 'ethik',
  title: 'Ethik-Fälle prüfen',
  intro: 'Welche Prinzipien werden verletzt? Mehrere Antworten können richtig sein (F. 264–273).',
  cases: [
    one(
      'Schlafentzug',
      'Mitarbeitende einer Firma werden zu einer «Traumstudie» eingeladen; wer mitmacht, erhält einen Bonus, und es gibt Gerüchte über Entlassungen. Tatsächlich wird extremer Schlafentzug untersucht; es gibt keine Aufklärung danach. Für den Bonus werden die Namen erfasst. (F. 277)',
      'Welche Prinzipien sind verletzt?',
      PR,
      [0, 1, 3, 4, 5],
      'Druck durch Bonus und Entlassungen (Freiwilligkeit); Teilnehmende wissen nicht, worauf sie sich einlassen (informed consent); Namen wegen Bonus (Anonymität); unnötige Täuschung ohne Debriefing; Schlafentzug schadet (F. 277).',
    ),
    one(
      'Tuskegee',
      '399 an Syphilis erkrankte afroamerikanische Männer werden über Jahrzehnte beobachtet. Sie werden nicht über ihre Krankheit informiert, und Behandlung wird ihnen vorenthalten. (F. 256)',
      'Welche Prinzipien sind verletzt?',
      PR,
      [1, 2, 4, 5],
      'Keine Information (informed consent, Täuschung), Ausnutzung einer stigmatisierten, armutsbetroffenen Gruppe (Vulnerable) und massiver Schaden (>100 Tote).',
    ),
    one(
      'Daten geschönt',
      'Eine Forscherin entfernt nachträglich Versuchspersonen, deren Werte ihre Hypothese widerlegen, und veröffentlicht die Ergebnisse in drei fast identischen Artikeln.',
      'Welches Prinzip ist verletzt?',
      PR,
      [6],
      'Datenmanipulation und Duplikate/Salami-Taktik verletzen die wissenschaftliche Integrität (F. 273).',
    ),
    one(
      'Video im Seminar',
      'In einem Seminar werden Studierende ohne Vorwarnung beim Lösen von Aufgaben gefilmt; die Videos werden später in einer Vorlesung gezeigt.',
      'Welche Prinzipien sind verletzt?',
      PR,
      [1, 3],
      'Video braucht ein **Zusatz-Einverständnis** (F. 265); die Teilnehmenden sind erkennbar → Vertraulichkeit verletzt.',
    ),
    one(
      'Wartezimmer',
      'In einer psychiatrischen Klinik werden Patientinnen und Patienten im Wartezimmer gebeten, «kurz» einen langen Fragebogen auszufüllen. Wer ablehnt, wird von der Ärztin darauf angesprochen.',
      'Welche Prinzipien sind verletzt?',
      PR,
      [0, 2],
      'Personen mit psychischen Störungen gelten als vulnerabel (F. 267); Ablehnung ist nicht ohne Nachteil möglich → Freiwilligkeit (F. 264).',
    ),
    one(
      'Gut gemacht?',
      'Studierende erhalten vor einer Reaktionszeitstudie ein verständliches Infoblatt (Zweck, Dauer, Recht auf Abbruch ohne Nachteil, Datenverwendung, Kontakt), unterschreiben und erhalten eine Kopie. Die Daten werden anonymisiert gespeichert.',
      'Welche Prinzipien sind verletzt?',
      [...PR, 'keines – vorbildlich'],
      [7],
      'Alle Punkte der Consent-Checkliste sind erfüllt (F. 266), die Daten sind anonymisiert (F. 268).',
    ),
  ],
};

export const caseSets: CaseSet[] = [
  hypothesenCheck,
  h0h1,
  variablentyp,
  uvAv,
  skalenniveau,
  untersuchungsart,
  validitaet,
  designGefahren,
  stichprobe,
  stoervariablen,
  ethikFall,
];

export const caseSetById = Object.fromEntries(caseSets.map((s) => [s.id, s])) as Record<string, CaseSet>;
