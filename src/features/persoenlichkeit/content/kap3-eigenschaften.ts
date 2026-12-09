import type { Chapter } from '../model';

export const kap3: Chapter = {
  id: 'eigenschaften',
  nr: 3,
  short: 'Eigenschaftstheorien',
  title: 'Eigenschaftstheorien und Gesamtsysteme',
  date: '14.10.2026',
  pages: 'Foliensatz 03 · 62 Folien · OneNote S. 58–71',
  lit: 'Rammsayer & Weber (2016), Kap. 12 (Faktorenanalyse: Kap. 11, S. 202–203)',
  color: '#7c3aed',
  kern: [
    'Zwei Ebenen: oben latente **Eigenschaften/Traits/Faktoren/Superfaktoren**, unten beobachtbare **Items, Verhaltensweisen, Symptome**. Eigenschaften zeigen **Stabilität** (über Zeit) und **Konsistenz** (über Situationen). (S. 58)',
    'Von **Typen zu Dimensionen**; Dimensionen werden per **Faktorenanalyse** gewonnen – Ziel: wenige Dimensionen, die Persönlichkeit möglichst umfassend beschreiben. (S. 59)',
    '**Lexikalische Hypothese:** Relevante Persönlichkeitsunterschiede sind in der Sprache kodiert. (S. 63)',
    '**Fünf-Faktoren-Modell** (Costa & McCrae 1992): O, C, E, A, N mit je **6 Facetten**. (S. 64)',
    '**PEN-Modell** (Eysenck): Extraversion, Neurotizismus, Psychotizismus; hierarchisch, biologisch begründet, **lehnt den lexikalischen Ansatz ab**. (S. 66)',
    '**Historisch:** Typenlehren (Galen, Jung) → Dimensionen (Wundt 1903) → zwei Wege zu den **Gesamtsystemen**: lexikalisch (Galton → Allport & Odbert → Cattell → FFM 1992) und Eysencks Extremgruppen-Weg (E/N 1947, P 1952). (S. 21, 58–71)',
    'Die Modelle sind ähnlicher als gedacht: **P ≈ niedrige Verträglichkeit + Gewissenhaftigkeit**; **Offenheit fehlt** bei Eysenck. Unterschiede entstehen durch **Stichprobe, Variablenauswahl, Faktorenzahl und Rotation**. (S. 69–71)',
  ],
  sections: [
    {
      id: 'ebenen',
      title: 'Begriffe und Ebenen',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Obere Ebene (latent)',
              text: 'Eigenschaften / **Traits** (engl.) / Konstrukte / **Faktoren** (methodischer Begriff) / **Superfaktoren** / latente Variablen',
            },
            {
              title: 'Untere Ebene (beobachtbar)',
              text: 'Was man direkt beobachten kann: **Items**, Variablen, Fragen, Verhaltensweisen, Beobachtungen, Symptome',
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Eigenschaft (Eigenschaftstheorie)',
              text: 'Verhaltens- und Erlebensmuster mit **Stabilität** (über die Zeit) und **Konsistenz** (über Situationen). (S. 58)',
            },
          ],
        },
        {
          t: 'p',
          text: '**Entwicklung:** Typen sind selten «rein»; präzise Messung zeigt graduelle Unterschiede → Typen zugunsten von **Dimensionen** aufgegeben. Heute «state of the art»: **Gesamtsysteme** mit wenigen Dimensionen (3, 5 oder 6–8?). (S. 58–59)',
        },
      ],
    },
    {
      id: 'geschichte',
      title: 'Historische Einordnung: von den Typen zu den Gesamtsystemen',
      blocks: [
        {
          t: 'p',
          text: 'Die Eigenschaftstheorien sind das Ergebnis einer langen Entwicklung: Zuerst ordnete man Menschen **Typen** zu, dann beschrieb man sie auf **Dimensionen**, und seit der Mitte des 20. Jahrhunderts fasst man diese Dimensionen in **Gesamtsystemen** zusammen, die die ganze Persönlichkeit mit wenigen Faktoren beschreiben sollen (3, 5 oder 6–8?). (S. 58–59)',
        },
        {
          t: 'table',
          head: ['Epoche', 'Leitidee', 'Wichtige Namen', 'Methode', 'Was davon blieb'],
          rows: [
            [
              '**1 Typenlehren** (Antike – ca. 1930)',
              'Menschen gehören zu wenigen, **qualitativ** verschiedenen Klassen («entweder – oder»)',
              'Hippokrates, Galen, Kant; Kretschmer, Jung',
              'Beobachtung, Spekulation, Körperbau',
              'Begriffe wie Melancholiker oder Introvertierte; aber Typen sind selten «rein» (S. 58)',
            ],
            [
              '**2 Dimensionen und Sprache** (1884 / 1903 – 1960er)',
              'Unterschiede sind **graduell**; relevante Merkmale stecken in der Sprache',
              'Wundt (1903), Galton (1884), Allport & Odbert (1936), R. Cattell (1940/45)',
              'Wörterbuch, Ratings, erste **Faktorenanalysen**',
              'lexikalische Hypothese, Faktorenanalyse als Werkzeug',
            ],
            [
              '**3 Gesamtsysteme** (1947 – 1992)',
              'Wenige, replizierbare **Superfaktoren** beschreiben die ganze Persönlichkeit',
              'Eysenck (PEN), Costa & McCrae (FFM)',
              'Fragebogen (EPQ, NEO-PI-R), hierarchische Modelle',
              'heute «state of the art» (S. 59)',
            ],
            [
              '**4 Erweiterung und Kritik** (seit ca. 2000)',
              'Wie universell sind die Faktoren? Fehlt ein Moralfaktor?',
              'Ashton & Lee (HEXACO) [Ergänzung], Thalmayer & Saucier (2019)',
              'Kulturvergleich, lexikalische Studien in vielen Sprachen',
              'Modelle sind **Konstrukte** (F. 62)',
            ],
          ],
          caption: 'Vier Epochen der Eigenschaftstheorien (zusammengestellt aus S. 19–21, 58–71; F. 40–62)',
        },
        { t: 'widget', w: 'trait-geschichte' },
        {
          t: 'compare',
          items: [
            {
              title: 'Weg 1: lexikalisch (bottom-up)',
              sub: 'Galton → Allport & Odbert → Cattell → Norman → Goldberg → Costa & McCrae',
              bullets: [
                'Start bei der **Sprache**: Was Menschen wichtig ist, hat ein Wort (S. 63)',
                'Stichprobe: **Normalbevölkerung**, Selbst- und Fremdbeschreibung',
                'Ergebnis: zuerst **16** (Cattell), dann stabil **5** Faktoren (FFM 1992)',
                'Stärke: empirisch gut gestützt · Schwäche: **kaum Theorie** (S. 65)',
              ],
            },
            {
              title: 'Weg 2: Eysenck (top-down)',
              sub: 'Wundt / Jung / Kretschmer → Eysenck 1947, 1952, 1954',
              bullets: [
                'Start bei **Theorie und Extremgruppen**; lehnt den lexikalischen Ansatz ab (S. 66)',
                'Stichprobe: **700 «neurotische» Soldaten**, später Patient*innen',
                'Ergebnis: **3** Superfaktoren P, E, N',
                'Stärke: **biologische Basis**, erklärt Ursachen, sparsam · Schwäche: P-Skala (S. 68)',
              ],
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Typ vs. Dimension',
              text: '**Typ** = qualitative Klasse, man gehört dazu oder nicht («Mandarine vs. Apfel»); **Dimension** = quantitatives Kontinuum, alle Menschen haben einen Wert («kleiner vs. grosser Apfel»). Typen wurden aufgegeben, weil präzise Messung **graduelle Unterschiede** zeigt. (S. 58–59, 66–67)',
            },
            {
              term: 'Gesamtsystem der Persönlichkeit',
              text: 'Modell, das die **ganze** Persönlichkeit mit **wenigen** übergeordneten Dimensionen (Superfaktoren) beschreibt, meist hierarchisch und per Faktorenanalyse gewonnen; z. B. PEN-Modell (3), FFM (5). Heute «state of the art». (S. 59)',
            },
            {
              term: 'Konstitutionstypologie (Kretschmer)',
              text: 'Annahme, dass **Körperbau** und Charakter zusammenhängen und ein **kontinuierlicher Übergang** von Normalität zu Psychose besteht; Eysenck prüfte diese Annahme 1952 und leitete daraus **Psychotizismus** ab. (S. 66–67) [Ergänzung] Kretschmer (1921): pyknisch, leptosom, athletisch.',
            },
            {
              term: 'HEXACO-Modell',
              text: 'Big Five + **Moralfaktor** = sechs Faktoren (S. 69, Notiz). [Ergänzung] Ashton & Lee (2004): Honesty-Humility (Ehrlichkeit-Bescheidenheit), Emotionality, eXtraversion, Agreeableness, Conscientiousness, Openness.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Die Geschichte in drei Sätzen',
          text: [
            'Von **Galens Typen** über **Wundts Dimensionen** (1903) zu **Eysencks E × N** (1954): Die vier Temperamente sind heute Quadranten in einem Dimensionsraum. (S. 19–21)',
            'Jung beschrieb Extraversion/Introversion als **Typen**, Eysenck machte daraus eine **Dimension**. (S. 71)',
            'Galtons Idee (1884) wird über Allport & Odbert (1936) und Cattell (1940/45) zum **FFM** (1992); Eysenck geht parallel einen eigenen, biologischen Weg.',
          ],
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          title: 'Zwischenschritte, die nicht auf den Folien stehen',
          text: 'Fiske (1949) und Tupes & Christal (1961) fanden in Cattells Variablen nur **fünf** replizierbare Faktoren; Norman (1963) bestätigte sie, Goldberg (1981) nannte sie «Big Five». Genau genommen umfasste das NEO-PI von 1985 schon A und C als Globalskalen; die Facetten für alle fünf Faktoren kamen erst 1992. Für die Prüfung gilt die Folienversion: **NEO 1985 = drei Faktoren**, **NEO-PI-R 1992 = FFM**. (S. 64)',
        },
      ],
    },
    {
      id: 'fa',
      title: 'Methodenexkurs Faktorenanalyse',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Faktorenanalyse (FA)',
              text: 'Mathematisch-statistisches Verfahren zur **Datenreduktion**: analysiert Korrelationen von Variablen (Items, Skalen) und fasst häufig gemeinsam auftretende Variablen zu **Faktoren** zusammen; möglichst viel Varianz soll erklärt werden. (S. 60)',
            },
            {
              term: 'Faktorladung',
              text: 'Korrelation einer Variablen mit dem Faktor; Zuordnung ab Ladung **≥ .30**. (S. 59)',
            },
            {
              term: 'Rotation',
              text: 'Drehung des Faktorraums → **Einfachstruktur** (jede Variable lädt hoch auf nur einem Faktor). **Orthogonal** = unkorrelierte Faktoren; **oblique** (schiefwinklig) = korrelierte Faktoren, die zu **Superfaktoren höherer Ordnung** zusammengefasst werden können. (S. 59, 62)',
            },
          ],
        },
        { t: 'widget', w: 'faktorenanalyse' },
        {
          t: 'list',
          items: [
            '**Extraktion** sukzessive nach maximal erklärter Varianz; Techniken: Hauptachsen- vs. Hauptkomponentenanalyse. (S. 59)',
            '**Benennung** des Faktors anhand der hoch ladenden Variablen = **subjektiv**; bei Eigenschafts-FA ist der Faktorname der Name der Eigenschaft. Auch die **Anzahl Faktoren** ist subjektiv → **Replizierbarkeit** wichtig. (S. 59, 62)',
            '**Bedeutung für die Eigenschaftstheorie:** Reduktion vieler Verhaltensweisen auf wenige Dimensionen; Hinweis, welche Items eine Dimension gut erfassen (Ladungen). (S. 59)',
          ],
        },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Kontrollfrage aus der Vorlesung (S. 62)',
          text: 'Erklären Sie in 1–2–3 Sätzen: **Was** ist eine Faktorenanalyse, **wozu** dient sie, **wie** funktioniert sie?',
        },
      ],
    },
    {
      id: 'lexikalisch',
      title: 'Lexikalischer Ansatz',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Lexikalische Hypothese',
              text: '(Nach Galton 1884) Alle relevanten Persönlichkeitsbeschreibungen sind in der **Sprache enkodiert**; je häufiger ein Wort bzw. je mehr Synonyme, desto wichtiger; je mehr Wörter pro Trait, desto wichtiger der Trait; soll für alle Sprachen gelten. **Goldberg (1982):** Wichtige Unterschiede werden bemerkt, besprochen und erhalten ein Wort. (S. 63)',
            },
          ],
        },
        {
          t: 'table',
          head: ['Kategorie (Allport & Odbert 1936)', 'Anzahl', 'Beispiele'],
          rows: [
            ['**Persönlichkeitsmerkmale**', '4505', 'stabile Eigenschaften, z. B. schüchtern, gesellig'],
            ['**Aktuelle Befindlichkeit**', '4541', 'Zustände, Stimmungen'],
            ['**Bewertungen**', '5226', 'soziale/charakterliche Urteile'],
            ['**Restkategorie**', '3682', 'z. B. körperliche Attribute, Fähigkeiten, Metaphern'],
          ],
          caption: 'Ca. 18 000 persönlichkeitsrelevante Wörter im Englischen, 4 Kategorien (S. 63)',
        },
        {
          t: 'steps',
          items: [
            { title: 'Wörter sammeln', text: 'Adjektive (auch Verben, Substantive) aus dem Wörterbuch' },
            { title: 'Beschreiben', text: 'Selbst- oder Bekanntenbeschreibung mit diesen Begriffen' },
            { title: 'Korrelieren', text: 'Interkorrelationen der Begriffe berechnen' },
            { title: 'Faktorisieren', text: 'FA → wenige Grunddimensionen. Erster: **Raymond Cattell** (1940/45)' },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Die Ergebnisse hängen ab von der Auswahl der Begriffe, der Anzahl Variablen und Ein-/Ausschlüssen (z. B. Leistungsbegriffe, Emotion, Interessen). (S. 64)',
        },
      ],
    },
    {
      id: 'bigfive',
      title: 'Big Five / Fünf-Faktoren-Modell (FFM)',
      blocks: [
        {
          t: 'p',
          text: 'Es gibt mehrere Fünf-Faktoren-Modelle; v. a. in **germanischen Sprachen** repliziert, in anderen Sprachfamilien 3–6 Faktoren; Bezeichnungen und Zuordnung variieren. **Costa & McCrae:** zuerst **Drei-Faktoren-Modell NEO** (1985, auf Basis der Cattell-Studien), dann Revision **NEO-PI-R → FFM (1992)**; hierarchisch mit je **6 Facetten**. (S. 64)',
        },
        {
          t: 'defs',
          items: [
            { term: 'Neurotizismus (N)', text: 'Facetten: Ängstlichkeit, Reizbarkeit, Depression, soziale Befangenheit, Impulsivität, Verletzlichkeit. (S. 64)' },
            { term: 'Extraversion (E)', text: 'Facetten: Herzlichkeit, Geselligkeit, Durchsetzungsfähigkeit, Aktivität, Erlebnishunger, Frohsinn. (S. 64)' },
            { term: 'Offenheit für Erfahrungen (O)', text: 'Facetten: Offenheit für Fantasie, Ästhetik, Gefühle, Handlungen, Ideen, Werte- und Normensysteme. (S. 64)' },
            { term: 'Verträglichkeit (A)', text: 'Agreeableness. Facetten: Vertrauen, Freimütigkeit, Altruismus, Entgegenkommen, Bescheidenheit, Gutherzigkeit. (S. 64)' },
            { term: 'Gewissenhaftigkeit (C)', text: 'Conscientiousness. Facetten: Kompetenz, Ordnungsliebe, Pflichtbewusstsein, Leistungsstreben, Selbstdisziplin, Besonnenheit. (S. 64)' },
          ],
        },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Prüfungshinweis (S. 64, Notiz)',
          text: 'Begriffe den Big Five **zuordnen** und die Faktoren **erklären** können; Facetten dem richtigen Faktor zuordnen. Typische Fallen: **Impulsivität und Depression = N**; **Gefühle und Handlungen = O**; **Kompetenz und Besonnenheit = C**; **Durchsetzungsfähigkeit = E**; **Bescheidenheit und Freimütigkeit = A**. → Übe mit dem Facetten-Trainer.',
        },
        { t: 'widget', w: 'bigfive-facetten' },
        {
          t: 'compare',
          items: [
            { title: 'Stärken', bullets: ['empirisch gut gestützt', 'heute **einflussreichster** Ansatz'] },
            {
              title: 'Schwächen',
              bullets: [
                'kaum **theoretische Begründung** (v. a. empirisch)',
                'unterschiedliche Benennungen erschweren Konsens',
                'lexikalischer Ansatz nicht in allen Sprachen erfolgreich: **E, A, C** kulturell eher kohärent, **N und O nicht immer** (Thalmayer & Saucier 2019)',
              ],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'notiz',
          text: 'Heute z. T. Big Five + **Moralfaktor** (sechs Faktoren, vgl. **HEXACO**). (S. 51, 69, Notiz)',
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Beispiel Schweiz – nicht prüfungsrelevant',
          text: 'Psychologische Geografie: regionale Unterschiede der Big Five zwischen Kantonen; die Passung Person–Region (**person-environment fit**) hängt mit Wohlbefinden zusammen. Laut Folien **nicht prüfungsrelevant**. (S. 65; F. 35–37)',
        },
      ],
    },
    {
      id: 'pen',
      title: 'PEN-Modell von H.-J. Eysenck',
      blocks: [
        {
          t: 'list',
          title: 'Grundannahmen (über 40 Jahre entwickelt; S. 66)',
          items: [
            'wenige, allgemeine, **replizierbare** Grunddimensionen',
            '**Kontinuum** zwischen Normalverhalten und Psychopathologie (Neurosen, Psychosen)',
            'Dimensionen werden an **Extremgruppen** gewonnen und dann «zurückentwickelt»',
            '**lehnt den lexikalischen Ansatz ab**',
            'Dimensionen haben eine **biologische Basis** (erst Erblichkeit nachweisen, dann kausale Theorien)',
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Extraversion (Eysenck)', text: 'Introversion vs. Extraversion. Traits (Eysenck & Eysenck 1985): gesellig, lebhaft, aktiv, bestimmt, reizsuchend, sorglos, dominant, ungestüm, kühn. (S. 66, 70; F. 45)' },
            { term: 'Neurotizismus (Eysenck)', text: 'Emotionale Stabilität vs. Labilität. Traits: ängstlich, niedergeschlagen, Schuldgefühle, niedriges Selbstwertgefühl, angespannt, irrational, schüchtern, launisch, emotional. Hoch N → grösseres Risiko für Neurosen. (S. 66; F. 46)' },
            { term: 'Psychotizismus (P)', text: 'Später ergänzt: Impulskontrolle vs. Impulsivität. Traits: aggressiv, gefühlskalt, egozentrisch, unpersönlich, impulsiv, uneinfühlsam, **kreativ**, hartherzig, antisozial. Hoch P → grösseres Risiko für Psychosen. **Quantitatives Kontinuum** im Normalbereich, nicht gleich Psychose. (S. 66–67; F. 47)' },
          ],
        },
        { t: 'widget', w: 'pen-hierarchie' },
        {
          t: 'study',
          title: 'Herleitung von E und N (1947)',
          source: 'Eysenck (S. 66)',
          method: '700 «neurotische» Soldaten (Mill-Hill-Krankenhaus, 2. Weltkrieg); 39 Variablen aus Fremdbeobachtungen faktorenanalysiert.',
          result: '1. unrotierter Faktor = N. 2. bipolarer Faktor: Dysthymie (Ängstlichkeit, Depression, Zwang) vs. Hysterie → Introversion vs. Extraversion.',
          takeaway: 'E und N wurden an einer **Extremgruppe** gewonnen – und genau diese Stichprobe erklärt, warum **Offenheit** bei Eysenck fehlt.',
        },
        {
          t: 'p',
          text: '**P (1952):** Test von **Kretschmers** Annahmen: kontinuierlicher Übergang Normalität–Psychose, also **quantitative, nicht qualitative** Unterschiede (Gegenbeispiel kategorial: «Mandarine vs. Apfel», entweder–oder; quantitativ: «kleiner vs. grosser Apfel»). 1992 skizziert Eysenck die ganze P-Dimension. (S. 66–67; F. 40–43)',
        },
        { t: 'figure', fig: 'p-dimension' },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Die P-Dimension (F. 41–43)',
          text: [
            '**Low P:** altruistisch, sozialisiert, empathisch, konform.',
            '**High P:** kriminell, impulsiv, psychopathisch, schizoid … bis schizophren; je weiter rechts, desto grösser das **Psychoserisiko** (P_A).',
            'Achtung: «**kreativ**» gehört bei Eysenck zu **P**, nicht zu E.',
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Stärken (S. 68)',
              bullets: ['empirisch über viele Stichproben/Kulturen gestützt', 'Betonung von Messung und Experiment', 'viele Verhaltenskorrelate', 'erklärt auch **Ursachen** (biologisch)', 'sehr **sparsam**'],
            },
            { title: 'Schwäche (S. 68)', bullets: ['**P-Skala** psychometrisch problematisch (Reliabilität)'] },
          ],
        },
      ],
    },
    {
      id: 'vergleich',
      title: 'Modellvergleich: Gemeinsamkeiten und Unterschiede',
      blocks: [
        {
          t: 'p',
          text: 'Prüfungskern ist der Vergleich **PEN-Modell (Eysenck) vs. Fünf-Faktoren-Modell (Costa & McCrae)**: Wo stimmen sie überein, wo nicht, und **warum** kommen sie zu 3 bzw. 5 Faktoren? Cattell (16) und HEXACO (6) zeigen, dass die Anzahl Faktoren eine Folge methodischer Entscheidungen ist. (S. 69–71; F. 52)',
        },
        { t: 'widget', w: 'modell-matrix' },
        { t: 'widget', w: 'modellvergleich' },
        {
          t: 'steps',
          items: [
            { title: 'Zugang', text: '**Lexikalisch** (Cattell, FFM) vs. **Extremgruppen + Biologie** (Eysenck). (S. 63, 66)' },
            { title: 'Stichprobe', text: 'Normalbevölkerung vs. **traumatisierte Soldaten** → bei Eysenck fehlt Offenheit. (S. 66, 71)' },
            { title: 'Variablen', text: 'Welche Wörter/Items werden aufgenommen oder ausgeschlossen (Leistung, Emotion, Interessen, Einstellungen)? (S. 64, 69)' },
            { title: 'Faktorenzahl', text: 'Wie viele Faktoren extrahiert man? Die Entscheidung ist **subjektiv** → Replizierbarkeit wichtig. (S. 59, 62)' },
            { title: 'Rotation und Ebene', text: '**Oblique** + viele Primärfaktoren (Cattell: 16) vs. wenige **Superfaktoren** (Eysenck: 3). (S. 59, 62)' },
            { title: 'Benennung', text: 'Subjektiv: «E ist nicht gleich E», O heisst auch «Culture» oder «Intellect». (S. 59, 69–70)' },
          ],
        },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Antwortschema: «Vergleichen Sie PEN-Modell und FFM»',
          text: [
            '**1 Gemeinsam:** Beide sind hierarchische, faktorenanalytisch gewonnene Gesamtsysteme; **E und N** finden sich in beiden. (S. 69–71)',
            '**2 Unterschied Inhalt:** P ≈ niedrige **A + C** («willkürliche Vermischung» laut Costa & McCrae); **O fehlt** bei Eysenck. (S. 69, 71)',
            '**3 Unterschied Herkunft:** FFM lexikalisch und empirisch, Eysenck lehnt den lexikalischen Ansatz ab, arbeitet mit Extremgruppen und biologischer Basis. (S. 64–66)',
            '**4 Warum:** Stichprobe, Variablenauswahl, Faktorenzahl, Rotation und Benennung. (S. 69; F. 52)',
            '**5 Bewertung:** PEN sparsam und erklärend, aber P-Skala unreliabel; FFM einflussreich, aber theoriearm. Beide sind **Konstrukte**. (S. 65, 68; F. 62)',
          ],
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          title: 'Die Debatte «16, 5 oder 3?»',
          text: 'Eysenck (1991) stellte die Frage «Dimensions of personality: 16, 5 or 3?» und verteidigte drei Faktoren; 1992 stritten Eysenck und Costa & McCrae in derselben Zeitschrift darüber, ob die fünf Faktoren grundlegend sind. Der Modellvergleich auf den Folien fasst die Argumente dieser Debatte zusammen.',
        },
        {
          t: 'list',
          items: [
            '**«E ist nicht gleich E»:** unterschiedliche Marker, z. B. Cattell (Wärme, Lebhaftigkeit, soziale Kompetenz, Gruppenorientierung), Eysenck (s. o.), Costa & McCrae (Herzlichkeit, Durchsetzung, Geselligkeit, Erregungssuche, positive Gefühle, Aktivität), Norman (gesprächig, freimütig, unternehmungslustig, gesellig). (S. 69–70)',
            '**Gemeinsam:** E und N finden sich in fast allen Ansätzen. (S. 71)',
            '**P** findet sich aufgeteilt in (niedrige) **Verträglichkeit** und **Gewissenhaftigkeit**; Costa & McCrae: P sei eine «**willkürliche Vermischung**» von V und G. (S. 69, 71)',
            '**Offenheit:** am meisten diskutiert; historisch und bei Eysenck nicht enthalten; im FFM z. T. «Culture» oder «Intellect». Eysenck: O gehört zu den **Einstellungen**; vermutlich nicht gefunden, weil seine Stichprobe aus **traumatisierten Soldaten** bestand. (S. 69, 71)',
            '**Psychoanalyse:** Freud nutzte Extraversion/Introversion/Neurose; **Jung** beschrieb E/I als **Typen**; Neurose als Extremform des Neurotizismus. (S. 71)',
            '**Warum 3 vs. 5 Faktoren?** Weichenstellungen: **Stichprobe**, Auswahl und Ausschluss von Wörtern, **Faktorenzahl**, **Rotation**, Benennung – lexikalisch vs. Extremgruppen. Heute: Big Five + **Moralfaktor** (→ HEXACO mit Ehrlichkeit-Bescheidenheit). (S. 69; F. 52)',
            '**Praxis:** Weil die Marker sich unterscheiden, sind **E-Werte verschiedener Tests nicht direkt vergleichbar**. (F. 53–54)',
            '**Fazit:** Werden wir je die «Wahrheit» erfahren? – Modelle sind **Konstrukte**. (F. 62)',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Compound traits',
              text: 'Zusammengesetzte Merkmale (Items laden auf mehreren Faktoren); sie sagen **Berufsleistung besser vorher als Einzelfaktoren**: **Integrität** (C, A, ES; .41), **Kundenorientierung** (A, ES, C; .39), **Stresstoleranz** (ES, A, C; .41), **Führungs- bzw. Managementpotenzial** (ES, EX, C; .42), Drogen/Alkohol (.19); ES = emotionale Stabilität. (S. 70; F. 56)',
            },
          ],
        },
      ],
    },
  ],
};
