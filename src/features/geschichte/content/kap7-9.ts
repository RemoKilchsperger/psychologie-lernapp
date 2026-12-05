import type { Chapter } from '../model';

/* ═════════════════════════════ 7 Schulen um 1900 · Block 7 ═════════════════════════════ */

export const kap7: Chapter = {
  id: 'schulen',
  nr: 7,
  short: 'Schulen um 1900',
  title: 'Schulen um die Jahrhundertwende',
  period: 'ca. 1890–1940',
  epochs: '5 → 6',
  block: 'Block 7',
  color: '#0d9488',
  kern: [
    '**Münsterberg** = Pionier der Angewandten Psychologie (**Psychotechnik**, 1914).',
    '**Würzburger Schule** (Külpe, Ach, Bühler) erforscht das Denken – öffnet die Psychologie für **phänomenologische Richtungen**; Wundt nennt die Versuche «**Scheinexperimente**». (B7/F. 46)',
    '**Gestaltpsychologie** und **Lewin** betonen **Ganzheit** und **Person-Umwelt-Interaktion**: V = f(P, U).',
  ],
  sections: [
    {
      id: 'schulen',
      title: 'Was sind «Schulen»?',
      blocks: [
        {
          t: 'p',
          text: 'Schulen = **Wissenschaftlergemeinschaften** («scientific communities»), meist **nebeneinander statt nacheinander**; Erfolge werden gern einer zentralen Figur zugeschrieben (Leitfrage). Die Exkurs-Folien zum ZHAW-Departement (B7/F. 34–36) sind **nicht prüfungsrelevant**.',
        },
      ],
    },
    {
      id: 'muensterberg',
      title: 'Angewandte Psychologie – Hugo Münsterberg',
      blocks: [
        {
          t: 'person',
          name: 'Hugo Münsterberg',
          dates: '1863–1916',
          tag: 'Pionier der Angewandten Psychologie',
          items: [
            'Geboren 1863 in Danzig; Philosophie, Psychologie, Medizin; **Dissertation bei Wundt**; ab **1892** an der **Harvard University**. Anfang 20. Jh. war Anwendung psychologischer Erkenntnisse in der Schweiz und in Deutschland noch nahezu unbekannt → gilt als grosser Pionier der Angewandten Psychologie. (B7/F. 32 + Notiz)',
            '*Grundzüge der Psychotechnik* (**1914**): **Psychotechnik** = frühere Bezeichnung der angewandten Psychologie; vom Grundlagenwissen zur Praxis (Lehrer, Anwalt, Arzt, Kaufmann …), verhält sich zur Psychologie **wie Ingenieurwissenschaft zur Physik**. Begriff ursprünglich von **William Stern (1903)**. (B7/F. 33; LB S. 392)',
          ],
        },
      ],
    },
    {
      id: 'wuerzburg',
      title: 'Würzburger Schule – Oswald Külpe',
      blocks: [
        {
          t: 'person',
          name: 'Oswald Külpe',
          dates: '1862–1915',
          tag: 'Würzburger Schule · Denkpsychologie',
          items: [
            '**Schüler Wundts**, ab **1894** Lehrstuhl in Würzburg (LB S. 222); kritisierte das enge Methodenrepertoire der Leipziger Schule (Denken kaum erforschbar).',
            '**Methode:** systematische, **experimentelle Selbstbeobachtung bei Denkprozessen** – experimentelle Herbeiführung psychischer Vorgänge und genaue Schilderung der Erlebnisse (Versuchsleiter stellt Aufgaben und protokolliert). (B7/F. 37)',
            '**Experiment (Külpe, 1902):** Projektion von Figuren mit variierender Grösse/Helligkeit, Darbietungszeiten und Intervallen. Die Probanden **übersahen** gezeigte Figuren oder **«sahen» Nichtgezeigtes**; ihre Berichte waren eine Mischung aus Empfindung und **Urteil** → **«Es gibt keine Anschauung ohne Denken.»** (B7/F. 38; LB S. 222 f.)',
            '**Umgekehrt – Denken ohne Anschauung?** **Karl Bühler (1907):** Probanden (Professoren) sollten den Sinn von **Aphorismen** erfassen und ihr Erleben schildern → unanschauliches Denken. (B7/F. 38–39)',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Denken ohne Anschauung',
              text: 'Ja: Viele Gedanken sind **unanschaulich** (nicht über die Sinne vermittelt); nicht alle Urteile sind regelhaft hergeleitet (vieles unreflektiert, automatisch); gesonderte Einschätzungen des eigenen Denkens = **«Bewusstseinslagen»** (heute: Metakognition). Beispielaufgabe: «Von allen Seiten wohlwollend behandelt und selbst wohlwollend, müsste ein Genie furchtbar leiden.» (B7/F. 38–40; LB S. 223)',
            },
            {
              term: 'Determinierende Tendenz',
              text: '**Narziss Ach**: zielgerichtetes Denken – die **Aufgabe steuert den Denkablauf**. (B7/F. 40)',
            },
            {
              term: 'Aha-Erlebnis',
              text: '**Karl Bühler**: plötzliche, mühelose **Einsicht in die Lösung** (oft nach einer Phase der Ratlosigkeit). (B7/F. 40)',
            },
          ],
        },
      ],
    },
    {
      id: 'kontroverse',
      title: 'Kontroverse Würzburg vs. Leipzig',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Wundt (1907)',
              sub: 'Leipzig',
              bullets: [
                'Würzburger Versuche seien **«Scheinexperimente»**.',
                'Ein Experiment verlange: **genaue Bestimmung der Versuchsbedingungen** · **Erfassung der Probandenreaktionen** · **beliebige Wiederholbarkeit**.',
              ],
            },
            {
              title: 'Bühler (1908)',
              sub: 'Würzburg',
              bullets: ['Verteidigt: **Aufgabenstellung lenkt Denken und Aufmerksamkeit**.', 'Erlebnisse sind **nicht beliebig**.', 'Aussagen sind **vergleichbar**.'],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Heutige Forschung steht **methodisch näher bei Wundts Kriterien** (Standardisierung, Replizierbarkeit) [Ergänzung]; die Würzburger Schule verschaffte aber den **phänomenologischen Richtungen** Eingang in die wissenschaftliche Psychologie. (B7/F. 37, 41, 46)',
        },
      ],
    },
    {
      id: 'gestalt',
      title: 'Kognitivismus I – Gestaltpsychologie',
      blocks: [
        {
          t: 'list',
          items: [
            '**Max Wertheimer** (1880–1943), **Wolfgang Köhler** (1887–1967): Forschung zu Gestaltgesetzen **ab 1910** (Blütezeit 1920er, Berlin und Frankfurt). (B7/F. 42; LB S. 343)',
            '**Das Ganze ist mehr als die Summe seiner Teile** («mehr als eine Und-Summe»): Elemente erhalten ihre Rolle erst aus der **Beziehung zueinander**. (B7/F. 42; LB S. 344)',
            'Suche nach der **guten Gestalt** (einfach, geschlossen, gleichmässig/Prägnanz); ähnliche Tendenzen im Denken, v. a. beim Problemlösen. (B7/F. 42)',
          ],
        },
        { t: 'figure', fig: 'gestalt' },
        { t: 'widget', w: 'gestalt' },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Melodie-Beispiel (Leitfrage)',
          text: 'Transponiert man eine Melodie, sind **alle Töne anders**, die Melodie bleibt erkennbar; zerlegt man sie in Einzeltöne, geht die Gestalt verloren → **Zerlegung in Elemente (wie bei Wundt) verfehlt das Wesentliche**.',
        },
      ],
    },
    {
      id: 'lewin',
      title: 'Kognitivismus II – Kurt Lewin',
      blocks: [
        {
          t: 'person',
          name: 'Kurt Lewin',
          dates: '1890–1947',
          tag: 'kognitive Lerntheorie · Feldtheorie',
          items: [
            '1890 in Mogilno (Polen) geboren, jüdisches Elternhaus. Untersuchte die **Interaktion zwischen Individuum und Umwelt** bzw. zwischen Individuen; viel zur **Sozialpsychologie** beigetragen. (B7/F. 43 + Notiz)',
            '**Ganzheitliche Organisation des Handelns – Entstehung einer Willenshandlung:** P: Motiv («Kampf der Motive») → Entschluss/Vornahme → Zielvorstellung (**innere Spannung**, erst gelöst, wenn die Handlung abgeschlossen ist); U: situative Auslöser. Beispiel: Experiment mit Garnknäuel (**Ovsiankina, 1928**: unterbrochene Aufgaben werden wieder aufgenommen). (B7/F. 43; LB S. 341 f.)',
            '**Feldtheorie:** Der **Lebensraum** («life space») besteht aus **Regionen**, **Grenzen**, als **Vektoren** darzustellenden **Kräften** (Stärke, Richtung) sowie dem **Aufforderungscharakter** (engl. valence) der Regionen und den Bedürfnissen der Person; dargestellt mit mathematischer **Topologie**. Weitere Themen: Minderheiten, Demokratisierung (Führungsstile), Gruppendynamik. (B7/F. 44; LB S. 342 f.)',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Lewin-Formel',
          text: '**V = f(P, U)** – Verhalten V ist eine Funktion f der **Person** P und der **Umwelt** U. (B7/F. 43)',
        },
        { t: 'widget', w: 'lewin' },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Video «Hannah» (Leitfrage)',
          text: 'Der **Stein** hat für Hannah einen **positiven Aufforderungscharakter** – der Vektor zieht sie zu ihm hin. Um sich zu setzen, muss sie sich aber **abwenden und rückwärts bewegen**, also **gegen die Richtung der Kraft**. Sobald sie den Stein aus den Augen verliert, zieht es sie wieder hin → Konflikt im Feld. [Ergänzung]',
        },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Schule (scientific community)', text: '**Wissenschaftlergemeinschaft** mit gemeinsamer Lehre; Schulen bestanden meist **nebeneinander**, oft mit einer zentralen Figur (Freud, Watson, Külpe, Wertheimer) – obwohl Ideen meist gemeinsam entstanden. (B7, Einleitung Leitfragen)' },
            { term: 'Psychotechnik', text: 'Frühere Bezeichnung der **angewandten Psychologie** (Münsterberg, *Grundzüge der Psychotechnik*, 1914): verhält sich zur Psychologie wie **Ingenieurwissenschaft zur Physik**. Begriff von William Stern (1903). (B7/F. 33; LB S. 392)' },
            { term: 'Würzburger Schule', text: '**Oswald Külpe** (ab 1894), Narziss Ach, Karl Bühler: **systematische experimentelle Selbstbeobachtung** bei **Denkprozessen** – Wundt untersuchte nur einfache Prozesse. (B7/F. 37)' },
            { term: 'Bewusstseinslagen', text: 'Würzburger Schule: gesonderte Einschätzungen des eigenen Denkens (z. B. **Zweifel**, **Gewissheit**) – heute: **Metakognition**. (B7/F. 40)' },
            { term: 'Scheinexperimente', text: '**Wundts Kritik (1907)** an der Würzburger Schule: Es fehle die genaue Bestimmung der Bedingungen, die Erfassung der Reaktionen und die beliebige Wiederholbarkeit. (B7/F. 41)' },
            { term: 'Gestaltpsychologie', text: '**Wertheimer, Köhler** (ab 1910, Blüte 1920er Berlin/Frankfurt): «Das Ganze ist **mehr als die Summe seiner Teile**»; Suche nach der **guten Gestalt** (Prägnanz) – Gegenposition zu Wundts Elementenpsychologie. (B7/F. 42; LB S. 343 f.)' },
            { term: 'Prägnanz (gute Gestalt)', text: 'Tendenz, Wahrgenommenes als möglichst **einfache, geschlossene, gleichmässige** Gestalt zu organisieren; ähnliche Tendenzen beim Problemlösen (Aha-Erlebnis). (B7/F. 42)' },
            { term: 'Feldtheorie (Lewin)', text: 'Verhalten ergibt sich aus dem **Lebensraum** (life space): **Regionen**, **Grenzen** und **Kräfte (Vektoren)**; dargestellt mit mathematischer **Topologie**. (B7/F. 44; LB S. 342 f.)' },
            { term: 'Vektor (Lewin)', text: 'Darstellung einer **Kraft**, die eine Person in eine Region hinein oder aus ihr heraus zieht/drängt – mit **Stärke, Richtung** und Angriffspunkt; entsteht aus Bedürfnissen und dem Aufforderungscharakter. (B7/F. 44; LB S. 342)' },
            { term: 'Aufforderungscharakter (valence)', text: '**Lewin:** anziehende (positive) oder abstossende (negative) Wirkung einer Region des Lebensraums, abhängig von den Bedürfnissen der Person. (B7/F. 44; LB S. 342)' },
            { term: 'Quasibedürfnis (gespanntes System)', text: '**Lewin:** Ein Vorsatz erzeugt eine **innere Spannung**, die erst mit Abschluss der Handlung gelöst ist. Beleg: **Ovsiankina (1928)** – unterbrochene Aufgaben (Garnknäuel) werden bevorzugt wieder aufgenommen. (B7/F. 43; LB S. 341 f.)' },
            { term: 'Lewin-Formel', text: '**V = f(P, U)** – Verhalten ist eine Funktion von **Person** und **Umwelt**. (B7/F. 43)' },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 8 Psychiatriegeschichte · Block 8 ═════════════════════════════ */

export const kap8: Chapter = {
  id: 'psychiatrie',
  nr: 8,
  short: 'Psychiatrie',
  title: 'Psychiatriegeschichte',
  period: 'Längsschnitt Antike bis 20. Jh.',
  epochs: 'Längsschnitt',
  block: 'Block 8',
  color: '#be185d',
  kern: [
    '**Humoralpathologie** von der Antike bis in die Neuzeit. (B8/F. 64)',
    'Psychiatrie entsteht aus der **Not überforderter Familien**; Kranke wollte man ausserhalb haben.',
    'Ab **1790 moralisches Regime** (Pinel); im 19./20. Jh. Zwangsmassnahmen, Zwangssterilisation, Lobotomie, EKT – **Zwangsmassnahmen zur «Erziehung» erwiesen sich als verheerend**.',
  ],
  sections: [
    {
      id: 'leitfrage',
      title: 'Leitfrage',
      blocks: [
        {
          t: 'p',
          text: '*Wie war früher der Umgang mit psychisch kranken Menschen?* Quelle der Folien v. a. **Brückner (2023)**, *Kurze Geschichte der Psychiatrie*; im LB Kap. 5.3.5/5.3.6 und 9.3.3. (B8/F. 50)',
        },
        { t: 'widget', w: 'psychiatrie' },
      ],
    },
    {
      id: 'antike-ma',
      title: 'Antike und Mittelalter',
      blocks: [
        {
          t: 'list',
          title: 'Antike · ca. 800 v.d.Z.–500 n.d.Z.',
          items: [
            'Weniger «Individualität» und «Persönlichkeit» wichtig – **kollektive Werte** (soziale Rangfolge, Tugendhaftigkeit). Krankheiten im Kopf oder Fieber im Herzen: **Heilpflanzen**, Früchte, Öl, Honig; übernatürliche Methoden: **Amulette, Gebete, Rituale**. (B8/F. 51)',
            '**Hippokratische Texte** (Corpus Hippocraticum; Hippokrates ca. 460–370 v.d.Z.): «Über die heilige Krankheit» (= **Fallsucht/Epilepsie**), **Humoralpathologie** (Vier-Säfte-Lehre; Fall **Timokrates**: Raserei/Manie durch schwarze Galle, Abführmittel). (B8/F. 52 + Notiz)',
            '**Galen** (ca. 129–199 n.d.Z.): Denken im **Gehirn**, Wille im **Herzen**, Begehren in der **Leber**; Austausch von Leib und Seele über das feine Fluidum **pneuma**; **Theorie der Halluzinationen**: verdampfende, heisse Gallensäfte steigen ins Hirn/Auge. (B8/F. 52)',
          ],
        },
        {
          t: 'list',
          title: 'Mittelalter · 500–1500 n.d.Z.',
          items: [
            'Christliche Werte → neue Vorstellungen über Gesund- und Kranksein. Krankheit: **humoralpathologisch** oder **Strafe Gottes**. Psychische Grenzerfahrungen: Heiligenerscheinungen, Visionen. (B8/F. 53)',
            '**Betreuung:** meist **innerhalb der Familie**; **Spätmittelalter (ca. 1250–1500):** christliche **Hospitäler** mit ersten Abteilungen für «Wahnsinnige». (B8/F. 53)',
            '**Behandlung:** Hildegard von Bingen (Kräuter, Spruchformeln, Mütze zur Erwärmung des Kopfes; Epilepsie-Mischung aus Maulwurfsblut u. a.); Angehörige, **Barbier oder Bader** (Wunden säubern, Aderlässe, Kräuter, Amulette); extreme Fälle: kirchliche Armenspitäler, **Holzkäfige** oder **Verbannung** (man wollte die Kranken ausserhalb, nicht in der Nähe haben). (B8/F. 55 + Notiz)',
            '**Hospital St. Mary of Bethlehem** (London, «Bedlam»): **1403** 9 Plätze für Unzurechnungsfähige. (LB S. 153)',
            '**Fall Margery Kempe** (geb. ca. 1373, Norfolk): Weinkrämpfe, Körperwinden – als Epilepsie vermutet; Spott, Bespucken, Ausgrenzung → **Stigmatisierung**. (B8/F. 54)',
          ],
        },
      ],
    },
    {
      id: 'neuzeit',
      title: 'Neuzeit und 19. Jahrhundert',
      blocks: [
        {
          t: 'list',
          title: 'Neuzeit · Übergang 1450–1500, ab 1500',
          items: [
            '**Hexenverfolgungen:** auffälliges, «verrücktes» Verhalten konnte als **Hexerei oder Besessenheit** gedeutet werden – psychisch Kranke gerieten so in die Verfolgung [Ergänzung]. Melancholie als viel beachtetes Krankheitsbild; Sektionsunterricht durch **Andreas Vesalius** (1515–1564). (B8/F. 56)',
            'Unterteilung der Psyche: **Geistseele** (Vernunft, Urteilskraft, Ethik, freier Wille) vs. **Körperseele** (Sensorik, Bewegung, Wahrnehmung, Verstand, Gedächtnis); Behandlung: Saunatherapie, Diäten, Lebensführung, Schröpfen, Abführen, Aderlass, pflanzliche Drogen. (B8/F. 56)',
            '**17./18. Jh.:** Erklärung von «Manie» und «Melancholie»; chemische Substanzen, invasive Methoden (Drehstuhl, Aderlass). Kranke wurden **«wie wilde Tiere»** verwahrt und galten als unheilbar – z. B. **Salpêtrière (Paris, 1656)** zusammen mit Bettlern und Kriminellen. **18. Jh.: Tollhäuser** (z. B. Bayreuth: Bezahlung, keine ärztliche Versorgung; Männer Marmorfabrik, Frauen Spinnerei). (B8/F. 57; LB S. 153 f.)',
            '**Ab 1790** wird die soziale Lage psychisch Kranker verstärkt diskutiert → in Frankreich und England **«moralisches Regime»**: Verständnis, Freundlichkeit, geduldige Pflege, Verzicht auf entbehrliche Zwangsmassnahmen. Verfechter: **Philippe Pinel** (1745–1826; paternalistische Milieutherapie; Salpêtrière Paris; Bild «Pinel befreit die Irren von ihren Ketten», 1876). (B8/F. 57; LB S. 154 f.)',
          ],
        },
        { t: 'figure', fig: 'pinel' },
        {
          t: 'list',
          title: '19. Jahrhundert',
          items: [
            'Rechtlich: **Zwangseinweisungen** mehrheitlich durch Gerichtsentscheid. **Drastische Zunahme** an Institutionen und Patient·innen.',
            'Behandlung: «psychische Medizin» (Digitalis, Opium, Belladonna), warme/kalte Bäder, Diäten, Aderlässe, Einläufe, moralisches Regime; invasive, schmerzhafte Methoden (Krankheitskonzept **Überreiztheit/Unterreiztheit**): Isolierung, **Zwangsstuhl («Tranquillizer»)**, Maulkorb, Leinensack, **Drehbett**. (B8/F. 58)',
            '**1870–1890:** überdauernde neurowissenschaftliche Erfolge, Forschung an Universitäten – aber **fast ganz von der Anstaltspraxis abgekoppelt** · ab 1870 erste Leitfäden und Fachbücher für Pflegepersonal · **1895 Proteste** ehemaliger Anstaltsinsassen · **Zwangssterilisationen ab ca. 1880er Jahren** (Eugen Bleuler, Burghölzli 1909). (B8/F. 59)',
          ],
        },
        { t: 'figure', fig: 'tranquillizer' },
        {
          t: 'callout',
          tone: 'notiz',
          title: 'Lektüre: «Nothschrei eines Magnetisch-Vergifteten» (1852) – prüfungsrelevant',
          text: 'Von **Friedrich Krauss** (1791–1868): über 1000 Seiten Selbstzeugnis – fühlte sich durch «magnetische» Einflüsse verfolgt (Theorie des **animalischen Magnetismus nach Mesmer**), hörte Stimmen (Verfolgungs- und Beeinflussungserleben); **Ärzte bestätigten** die «magnetischen» Einflüsse; **1816** Anstaltsaufenthalt in **Antwerpen**; empfand sich **nie als «geisteskrank»**; einzigartiges Selbstzeugnis der Erfahrung des Wahnsinns. (B8 Lektüre, Brückner 2023)',
        },
      ],
    },
    {
      id: 'jh20',
      title: '20. Jahrhundert',
      blocks: [
        {
          t: 'list',
          items: [
            '**1. Weltkrieg (1914–1918):** Pflegekräfte und Ärzte im Krieg; «Kriegsneurotiker»/«Kriegszitterer» (Max Nonne, 1917: Hypnose); ca. **70’000 Tote** in deutschen Anstalten. (B8/F. 59)',
            '**Lobotomie (1935):** operative Zerstörung von Hirnmasse; Burghölzli 1946–1959: 162 Operierte. (B8/F. 61)',
            '**Elektrokrampftherapie (EKT, 1938):** kurze Stromimpulse; 1940 breite Anwendung ohne Indikation, Aufklärung, Anästhesie; **1960 Verdrängung durch Psychopharmaka**; **2000 «Renaissance»** – heute modifiziert bei schweren, therapieresistenten Depressionen (Indikationen: Depression, manische Episoden, Schizophrenie; Nebenwirkungen: Kopfschmerz, Übelkeit, Kurzzeitgedächtnis). (B8/F. 61–62)',
            '**Nachkriegszeit:** **Deinstitutionalisierung**, Spezialisierung (Alters-, Kinder- und Jugendpsychiatrie, Suchtklinik), **Sozialpsychiatrie** (dezentrale, partizipative Versorgung), **Psychopharmaka ab den 1950er Jahren**. (B8/F. 63)',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Weiter in Kapitel 11',
          text: 'Die Zwangssterilisationen seit den 1880er-Jahren und die Eugenik bereiteten den Boden für die **NS-«Euthanasie»** – die Psychiatrie nahm dabei eine **aktive Rolle** ein.',
        },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Humoralpathologie', text: '**Vier-Säfte-Lehre** (Hippokrates): Krankheit = **Ungleichgewicht** von Blut, Schleim, gelber und schwarzer Galle; Behandlung = **Ausleiten** des überschüssigen Saftes (Aderlass, Abführen). Prägte die Medizin von der Antike bis in die Neuzeit. (B8/F. 52, 64)' },
            { term: '«Über die heilige Krankheit»', text: 'Hippokratische Schrift: **Epilepsie** (Fallsucht) wird **natürlich** statt göttlich erklärt. (B8/F. 52)' },
            { term: 'Pneuma (Galen)', text: 'Feines **Fluidum**, über das Leib und Seele sich austauschen; Galen verortet Denken im **Gehirn**, Wille im **Herzen**, Begehren in der **Leber**; Halluzinationen durch verdampfende Galle. (B8/F. 52)' },
            { term: 'Bethlem («Bedlam»)', text: 'Hospital St. Mary of Bethlehem in **London**: **1403** neun Plätze für «unzurechnungsfähige» Personen. (B8/F. 55; LB S. 153)' },
            { term: 'Tollhaus', text: 'Einrichtung des 17./18. Jh. zur **Verwahrung** psychisch Kranker, oft gegen Bezahlung, mit Arbeit, aber **ohne ärztliche Versorgung** (z. B. Bayreuth). (B8/F. 57)' },
            { term: 'Moralisches Regime', text: 'Ab **1790** in Frankreich und England: **Verständnis, Freundlichkeit, geduldige Pflege**, Verzicht auf entbehrlichen Zwang; Verfechter **Philippe Pinel** (paternalistische Milieutherapie). (B8/F. 57; LB S. 154 f.)' },
            { term: 'Tranquillizer (Zwangsstuhl)', text: 'Zwangsmethode des 19. Jh.: Fixierstuhl zur «Beruhigung» Übererregter; daneben **Drehbett**, Isolierung, Maulkorb, Leinensack – Konzept der **Über-/Unterreiztheit**. (B8/F. 58)' },
            { term: 'Animalischer Magnetismus', text: '**Franz Anton Mesmer** (Ende 18. Jh.): universelles «magnetisches» **Fluidum** wirke auf den Körper – später Deutungsrahmen im **Fall Krauss**. (B8 Lektüre)' },
            { term: 'Kriegszitterer', text: 'Soldaten mit psychisch bedingtem Zittern im **1. Weltkrieg** («Kriegsneurotiker»), u. a. mit Hypnose behandelt (Nonne, 1917). (B8/F. 59)' },
            { term: 'Lobotomie', text: 'Ab **1935**: operative Zerstörung von Hirngewebe; Burghölzli 1946–1959: 162 Operierte. (B8/F. 61)' },
            { term: 'Elektrokrampftherapie (EKT)', text: 'Ab **1938**; 1940 breite Anwendung ohne Einwilligung/Anästhesie, **1960** durch Psychopharmaka verdrängt, **2000 «Renaissance»** – heute modifiziert bei schweren, therapieresistenten Depressionen. (B8/F. 61–62)' },
            { term: 'Deinstitutionalisierung', text: 'Nachkriegszeit: Abbau der grossen Anstalten zugunsten **dezentraler, gemeindenaher** Versorgung (**Sozialpsychiatrie**); dazu Spezialisierung und Psychopharmaka ab den 1950ern. (B8/F. 63)' },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 9 Tiefenpsychologie · Block 9 ═════════════════════════════ */

export const kap9: Chapter = {
  id: 'tiefen',
  nr: 9,
  short: 'Tiefenpsychologie',
  title: 'Tiefenpsychologie (Teil 1): Freud und Adler',
  period: 'ca. 1880–1939',
  epochs: '6',
  block: 'Block 9',
  color: '#9333ea',
  kern: [
    'Freud ist **nicht der Entdecker des Unbewussten** – Vorläufer: Fechner, von Hartmann, Nietzsche. Tiefenpsychologie = Sammelbegriff für Theorien des Unbewussten (heute: psychodynamische Theorie). (LB S. 305)',
    '**Freud:** Unbewusstes, **Strukturmodell** (Es/Ich/Über-Ich), Abwehr, Sexualität (Libido) als Triebenergie. (B9/F. 77–80)',
    '**Adler** spaltet sich 1911 ab – **Individualpsychologie**: Minderwertigkeit, Kompensation, Gemeinschaftsgefühl. (B9/F. 83–84)',
  ],
  sections: [
    {
      id: 'vorlaeufer',
      title: 'Vorläufer',
      blocks: [
        {
          t: 'p',
          text: '**Fechner** (Begriff des Unbewussten), **Eduard von Hartmann** (Philosoph des Unbewussten), **Friedrich Nietzsche** (Skepsis an einer Übermacht des Verstandes; «Was weiss der Mensch eigentlich von sich selbst!», 1873). → **Freud ist nicht der Entdecker des Unbewussten.** (B9/F. 70–71)',
        },
      ],
    },
    {
      id: 'freud',
      title: 'Sigmund Freud – Psychoanalyse',
      blocks: [
        {
          t: 'person',
          name: 'Sigmund Freud',
          dates: '1856–1939',
          tag: 'Psychoanalyse',
          items: [
            'Geboren **1856 in Freiberg (Mähren)**, aufgewachsen und tätig in **Wien**; **1938 Emigration nach London** [Ergänzung], dort 1939 gestorben. (LB S. 334 f.)',
            'Humanistisches Gymnasium, Medizinstudium, Promotion und Habilitation in **Neuropathologie**; geprägt durch die Laborforschung seines Lehrers **Ernst Wilhelm von Brücke**; humanistische Bildungseinflüsse (Belletristik, Philosophie, **Archäologie**: die Psyche «ausgraben»); Kontext: Sexualität und Erotik in Kunst und Gesellschaft des frühen 20. Jh. (Klimt, Kokoschka, Schiele). (B9/F. 72–73)',
          ],
        },
        {
          t: 'steps',
          items: [
            { title: 'Charcot', text: '**Jean Martin Charcot** (1825–1893, Salpêtrière Paris) erprobt **Hypnose** bei Hysterie/Lähmungen; Freud lernt **1885** einige Monate bei ihm.' },
            {
              title: 'Anna O.',
              text: 'Patientin von **Josef Breuer** (1842–1925): psychogene Absenzen, Lähmungen, Wahrnehmungsstörungen, Stimmungsschwankungen.',
            },
            { title: 'Redekur', text: '**«talking cure»**: Entspannung genügt → **Couch**, Therapeut ausser Sicht, **freies Assoziieren** statt Hypnose; Problemkern meist ein **verdrängtes Kindheitstrauma**.' },
          ],
        },
        { t: 'p', text: 'Entwicklung des psychoanalytischen Settings. Freuds wichtigste **Lehrer:** **Brücke** (Physiologie, präzise Labormethodik) und **Charcot** (Hypnose, Hysterie); Zusammenarbeit mit **Breuer**. (B9/F. 72–75; LB S. 296–298, 335)' },
        {
          t: 'callout',
          tone: 'zitat',
          title: '«Die Traumdeutung» (1900)',
          text: 'Der Traum ist der **«Königsweg» zum Unbewussten** – Beginn der Psychoanalyse als eigene Lehre. (B9/F. 70)',
        },
      ],
    },
    {
      id: 'struktur',
      title: 'Strukturmodell und Abwehr',
      blocks: [
        { t: 'p', text: '**Strukturmodell (1923)** – auch «topisches Modell» oder «seelischer Apparat»: Der grösste Teil der Psyche ist **unbewusst**. Es knüpft an **Platons dreigeteilte Seele** an (Begehren ↔ Es, Vernunft/Wagenlenker ↔ Ich). (B9/F. 77; LB S. 326–328)' },
        { t: 'widget', w: 'instanzen' },
        {
          t: 'defs',
          items: [
            { term: 'Es', text: 'Das **Unbewusste, Triebhafte**, Unkontrollierte; **Lustprinzip**. (B9/F. 77; LB S. 325–328)' },
            { term: 'Ich', text: 'Bewusste Instanz des Denkens und Handelns; **Realitätsprinzip**; **vermittelt** zwischen Es und Über-Ich (und Realität).' },
            { term: 'Über-Ich', text: 'Instanz des **Gewissens** und der Kontrolle, verinnerlichte Normen (entsteht in der **Ödipus-Situation**).' },
            {
              term: 'Verdrängung',
              text: '**Zentraler Abwehrmechanismus:** Angst auslösende Wünsche und Vorstellungen werden aus dem Bewusstsein **ins Unbewusste geschoben** – nicht gelöscht, sie **wirken weiter** (z. B. als Symptom, im Traum). (B9/F. 77; LB S. 328)',
            },
            {
              term: 'Abwehrmechanismen',
              text: 'Abwehr unerlaubter Triebwünsche: **Verdrängung**, **Reaktionsbildung** (Umkehr, z. B. Liebe → Hass), **Projektion** (eigene Wünsche Anderen zuschreiben), **Intellektualisierung**, **Sublimierung** u. a. (B9/F. 77; LB S. 328)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'zitat',
          title: 'Freud',
          text: '**«Wo Es war, soll Ich werden.»** Das Ich als «armes Ding … unter dreierlei Dienstbarkeiten»: **Aussenwelt**, **Libido des Es**, **Strenge des Über-Ichs**. (B9/F. 77–78)',
        },
      ],
    },
    {
      id: 'entwicklung',
      title: 'Fallbeispiel und weitere Entwicklung',
      blocks: [
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Fallbeispiel «der kleine Hans» (1909)',
          text: [
            '5-jähriger Junge mit **Pferdephobie**; Freuds Deutung: Mutter-Sohn-Bindung, Vater-Sohn-Konflikt, Kastrationsangst, Todeswunsch (**Pferd steht für den Vater**) → **Ödipuskomplex**. (B9/F. 79; LB S. 327)',
            '**Zeichnung:** Das **Zaumzeug** des Pferdes ähnle dem **Schnurrbart des Vaters** – im Pferd sieht Hans den Vater. Laut LB behandelte Freud Hans nicht selbst, sondern nach Aufzeichnungen des Vaters. Später deutet **Watson** Angst als **konditioniert** («kleiner Albert», Kapitel 12). (LB S. 327, 338)',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Ödipuskomplex / Elektrakomplex',
              text: 'Liebe zum **gegengeschlechtlichen** Elternteil führt zu Rivalität und Hass gegenüber dem **gleichgeschlechtlichen** (Sage von Ödipus bzw. Elektra); aus dem Scheitern lernt das Kind Gebote/Verbote → Entstehung des **Über-Ichs**. (LB S. 327 f.)',
            },
          ],
        },
        {
          t: 'steps',
          items: [
            { title: '1902', text: 'Psychologische **Mittwoch-Gesellschaft**' },
            { title: '1908', text: 'Wiener Psychoanalytische Vereinigung' },
            { title: '1910', text: '**Internationale** Psychoanalytische Vereinigung (IPV)' },
          ],
        },
        {
          t: 'list',
          items: [
            '**Verbreitung:** Freud belohnte Getreue mit einem **Ring**, Abweichler wurden verstossen. (LB S. 335)',
            'Bedingungsloses Bekenntnis zur **Sexualität (Libido/Eros) als Grundtrieb und einziger Triebenergie** → **Abspaltungen** u. a. **Adler** (1911) und **C. G. Jung** (1912, Kapitel 10). **1920** (*Jenseits des Lustprinzips*) stellt Freud dem Sexualtrieb den **Todestrieb** gegenüber: Die Libido drängt **vorwärts** (Leben, Vereinigung), der Todestrieb strebt **zurück** zur Zerstörung; beide wirken **zusammen und gegeneinander**. **1939** in London gestorben. (B9/F. 80; LB S. 329)',
            'Briefwechsel **Einstein–Freud «Warum Krieg?»** (**1932**): Einstein fragt u. a., ob es einen Weg gibt, die Menschen vom Verhängnis des Krieges zu befreien, und ob man die psychische Entwicklung gegen Psychosen des Hasses widerstandsfähiger machen kann. (B9/F. 81)',
          ],
        },
      ],
    },
    {
      id: 'hysterie',
      title: 'Exkurs Hysterie',
      blocks: [
        {
          t: 'p',
          text: 'Veralteter Begriff (griech. **hystera** = Gebärmutter). Galt lange als weibliches Störungsbild (Weinkrämpfe, Schreien, Ohnmacht, Sprech-, Lähmungsstörungen); Neurose der Männer: Hypochondrie, später Neurasthenie. (B9/F. 76)',
        },
        {
          t: 'table',
          head: ['Antike (Hippokrates)', 'Mittelalter (Sydenham)', 'Neuzeit (u. a. Charcot, Freud, Janet)'],
          rows: [
            [
              'somatisch; **umherschweifender Uterus**, sexuelles Unbefriedigtsein; weibliches Problem',
              'somatisch (weiblich); verhext (weiblich); **nervlich bedingt** (Sydenham); männliche Ausprägung = hypochondrisch, weiblich = hysterisch',
              'multiple somatische Symptome; quasi neurologisch (hyst. Anfall), somatische Ursache; **Konversion** (Freud); **Dissoziation** (Janet); psychogen, ödipal; **keine Geschlechtszuordnung**',
            ],
          ],
          caption: 'Moderne Einteilung: somatoforme Störungen (Dissoziation), histrionische Persönlichkeitsstörung. (B9/F. 76)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Thomas Sydenham lebte im **17. Jh.** (1624–1689) – die Folie ordnet ihn trotzdem der Spalte «Mittelalter» zu. Für die Prüfung die Zuordnung der Folie lernen [Ergänzung].',
        },
      ],
    },
    {
      id: 'adler',
      title: 'Alfred Adler – Individualpsychologie',
      blocks: [
        {
          t: 'person',
          name: 'Alfred Adler',
          dates: '1870–1937',
          tag: 'Individualpsychologie',
          items: [
            '1870 in einem Wiener Vorort geboren, wenig behütete Kindheit; Kindheitserfahrungen und eher untersetzte Gestalt (LB: Rachitis) werden mit seiner Lehre von der **Organminderwertigkeit** in Verbindung gebracht. 1888 Medizinstudium, Wehrdienst, eigene Praxis; **1902** Einladung in Freuds Mittwoch-Gesellschaft, **1910 Präsident** der Wiener Vereinigung für Psychoanalyse. (B9/F. 83; LB S. 333)',
            '**1911** Gründung des **Vereins für freie Psychoanalyse**, 2 Jahre später: Verein für Vergleichende Individualpsychologie. Grund: **bestritt die zentrale Rolle der Sexualität**. (B9/F. 84; LB S. 332)',
            '**Neurosenlehre:** Nicht die Sexualität, sondern Erfahrungen **eigener Unzulänglichkeit** (körperliche Schwächen wie Kleinwuchs, Sprachfehler) bilden den Kern. Der Mensch will sie ausgleichen (**Kompensation**) – **«von der Minus-Lage in eine Plus-Lage»**. Krankhaft übersteigert (**Überkompensation**) entstehen **neurotische Symptome** und sozialschädliches **Machtstreben** (z. B. krankhafter Ehrgeiz); das **Gemeinschaftsgefühl** setzt diesem Streben die gesunde Grenze – fehlt es, entsteht die Neurose. (LB S. 332 f.)',
            '**Theorie:** Gelingen des **Lebensplans** · **Lebensstil** (Grundmuster und -vorstellungen, sich der Welt zu stellen) · Hindernisse wie **Minderwertigkeitserfahrungen** · **Kompensation** (positiver vs. negativer Prozess) · **Gemeinschaftsgefühl** als Grenze des Machtstrebens. (B9/F. 84; LB S. 333)',
            'Orthodoxe Psychoanalyse konnte mit der neuen Richtung nichts anfangen; eigenes therapeutisches **Setting: Gespräch auf Augenhöhe** (z. B. im Kaffeehaus) statt Couch; 1932 Gastprofessur USA, 1936 Emigration, **1937 in Aberdeen** (Schottland) gestorben. Menschenbild: «Der Mensch ist von Natur aus **nicht böse** … er **kann sich ändern**.» (B9/F. 85–87)',
          ],
        },
        { t: 'widget', w: 'adler' },
        {
          t: 'compare',
          items: [
            {
              title: 'Freud',
              sub: 'Psychoanalyse',
              text: '**Sexualität (Libido)** als einzige Triebenergie, später + **Todestrieb**; Strukturmodell, Abwehr; Mensch triebgesteuert.',
            },
            {
              title: 'Adler',
              sub: 'Individualpsychologie',
              text: '**Minderwertigkeit**, **Kompensation**, **Gemeinschaftsgefühl**, Lebensplan/-stil; Mensch nicht böse, kann sich ändern.',
            },
          ],
        },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Tiefenpsychologie', text: 'Sammelbegriff für Theorien, die **unbewusste Vorgänge** ins Zentrum stellen (Psychoanalyse, Individualpsychologie, Analytische Psychologie); heute «**psychodynamische Theorie**». (LB S. 305)' },
            { term: 'Psychoanalyse', text: '**Freud:** Theorie und Therapie des **Unbewussten**; Setting mit Couch und **freiem Assoziieren**, Traumdeutung als «Königsweg». (B9/F. 70–80)' },
            { term: 'Redekur («talking cure»)', text: 'Von **Breuer** bei **Anna O.** entwickelt: Erzählen und Aussprechen lindert Symptome → Grundlage des psychoanalytischen Settings. (B9/F. 75)' },
            { term: 'Freies Assoziieren', text: 'Psychoanalytische Grundregel: alles aussprechen, was einfällt – entspannt auf der **Couch**, der Therapeut **ausser Sicht**. (B9/F. 75; LB S. 296–298)' },
            { term: 'Strukturmodell (Freud)', text: '**1923:** seelischer Apparat aus **Es** (Lustprinzip), **Ich** (Realitätsprinzip) und **Über-Ich** (Gewissen), quer dazu bewusst/vorbewusst/unbewusst. «Wo Es war, soll Ich werden.» (B9/F. 77)' },
            { term: 'Lustprinzip / Realitätsprinzip', text: '**Lustprinzip:** Das Es strebt nach sofortiger Triebbefriedigung. **Realitätsprinzip:** Das Ich berücksichtigt die Anforderungen der Aussenwelt und schiebt Befriedigung auf. (B9/F. 77)' },
            { term: 'Libido (Freud)', text: '**Sexuelle Triebenergie** (Eros) – für Freud der Grundtrieb und die einzige Triebenergie; Gegenspieler ab 1920: **Todestrieb**. (B9/F. 80)' },
            { term: 'Todestrieb', text: '**Freud 1920** (*Jenseits des Lustprinzips*): Trieb, der **zurück zur Zerstörung** strebt – Gegenspieler der Libido; beide wirken zusammen und gegeneinander. Kein Paradigmenwechsel, sondern Erweiterung. (B9/F. 80; LB S. 329)' },
            { term: 'Sublimierung', text: 'Abwehrmechanismus: unerlaubte Triebenergie wird in **sozial anerkannte** Leistungen (Kunst, Arbeit) umgelenkt. (B9/F. 77; LB S. 328)' },
            { term: 'Projektion', text: 'Abwehrmechanismus: **eigene** unerwünschte Wünsche/Gefühle werden **anderen zugeschrieben**. (B9/F. 77)' },
            { term: 'Reaktionsbildung', text: 'Abwehrmechanismus: ein unerlaubter Wunsch wird ins **Gegenteil verkehrt** (z. B. Hass → übertriebene Freundlichkeit). (B9/F. 77)' },
            { term: 'Konversion vs. Dissoziation', text: 'Neuzeitliche Erklärungen der Hysterie: **Konversion** (Freud) = seelischer Konflikt wird in **körperliche Symptome** umgewandelt; **Dissoziation** (Janet) = Abspaltung von Bewusstseinsinhalten. (B9/F. 76)' },
            { term: 'Individualpsychologie', text: '**Alfred Adler** (ab 1911/1913): Kern sind **Minderwertigkeitserfahrungen** und deren **Kompensation**, begrenzt durch das **Gemeinschaftsgefühl**; optimistisches Menschenbild. (B9/F. 84)' },
            { term: 'Organminderwertigkeit', text: '**Adler (1907):** körperliche Schwächen (bei ihm selbst Rachitis) werden als Minderwertigkeit erlebt und **kompensiert**. (B9/F. 83; LB S. 333)' },
            { term: 'Kompensation / Überkompensation', text: '**Adler:** Ausgleich erlebter Schwäche – **«von der Minus- in die Plus-Lage»**. Überkompensation = krankhaft übersteigerter Ausgleich → neurotische Symptome, Machtstreben. (B9/F. 84; LB S. 332 f.)' },
            { term: 'Gemeinschaftsgefühl', text: '**Adler:** Verbundenheit mit den Mitmenschen; setzt dem Streben nach Anerkennung/Macht die **gesunde Grenze** – fehlt es, entsteht die Neurose. (B9/F. 84; LB S. 333)' },
            { term: 'Lebensplan / Lebensstil', text: '**Adler:** Der **Lebensplan** (zielgerichtetes Grundprogramm) bestimmt über **Leitlinien** den **Lebensstil** (Taktiken, sich der Welt zu stellen) und damit das Verhalten. (B9/F. 84)' },
          ],
        },
      ],
    },
  ],
};
