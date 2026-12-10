import type { Chapter } from '../model';

/** Quelle: Entwicklungspsychologie_Selbstkonzept_Zusammenfassung.pdf (Lohaus Kap. 13, Auswahl) und Glossar zum Selbst. */
export const kap10: Chapter = {
  id: 'selbst',
  nr: 10,
  short: 'Selbstkonzept',
  title: 'Selbstkonzept, Identität und Selbstwert',
  date: '',
  folien: 'Lohaus Kap. 13 (Auswahl)',
  lohaus: 'Kap. 13: nur Erikson & Marcia (13.1.1.2) · 13.1.2 ohne die 4 Phasen der Informationsverarbeitung (S. 236/237) · 13.2.2 · 13.3',
  color: '#8a5cf6',
  kern: [
    '**Selbstkonzept** = kognitive Komponente («Was weiss ich über mich?»), **Selbstwert** = affektive Bewertung («Wie finde ich das?»).',
    '**Erikson:** Identität als Ergebnis altersgebundener psychosozialer Konflikte. **Marcia:** 4 Identitätsstadien aus Krise (Exploration) × Verpflichtung – ohne festen Ablauf.',
    '**Shavelson:** Das Selbstkonzept ist mehrdimensional und hierarchisch; oben am stabilsten. **Marsh:** Mathe- und Sprachselbstkonzept sind kaum korreliert (I/E-Modell).',
    '**Filipp:** 5 Quellen selbstbezogenen Wissens (direkte, indirekte, komparative, reflexive, ideationale Prädikatenzuweisung).',
    'Der Selbstwert **sinkt** von der mittleren Kindheit bis zum Tiefpunkt in der **späten Jugend**, mit wachsendem Nachteil der Mädchen; frühe Jugend = guter Interventionszeitpunkt.',
  ],
  sections: [
    {
      id: 'grundbegriffe',
      title: 'Grundbegriffe',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Selbstkonzept',
              text: '**Kognitive** Komponente des Selbst: Selbstwahrnehmung und **Wissen** darüber, was die eigene Person ausmacht (Eigenschaften, Fähigkeiten, Interessen, typisches Verhalten). «Was weiss ich über mich?» (LB S. 228–229)',
            },
            {
              term: 'Selbstwert',
              text: '**Affektive** (gefühlsmässige) Komponente: **Bewertung** der eigenen Person bzw. einzelner Selbstaspekte. «Wie finde ich das?» (LB S. 228–229)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Selbstkonzept ≠ Selbstwert: Personen mit niedrigem Selbstwert haben **nicht unbedingt ein negatives** Selbstkonzept, sondern wissen **weniger** über sich → mehr Unsicherheit und Instabilität (Campbell, 1990). (LB S. 242)',
        },
      ],
    },
    {
      id: 'erikson-marcia',
      title: 'Erikson und Marcia (13.1.1.2)',
      blocks: [
        {
          t: 'list',
          title: 'Erikson: Identität als Ergebnis psychosozialer Konflikte (LB S. 230)',
          items: [
            'Psychoanalytische Tradition: Selbstentwicklung ist ein **konfliktbelastetes** Geschehen – eine Abfolge **normativer** (an das Lebensalter gebundener) **psychosozialer Konflikte**.',
            'Die Konflikte bauen aufeinander auf: Die **Qualität der Lösung** beeinflusst spätere Phasen. Wer frühe Aufgaben bewältigt (Urvertrauen, Autonomie, Initiative, Kompetenz), hat die Grundlage für ein **kohärentes** Selbstbild = **Identität**.',
            'Identitätsbildung ist die **zentrale Entwicklungsaufgabe des Jugendalters** (Jugendphase: **Identität vs. Rollendiffusion**), aber grundsätzlich lebenslang. **Rollendiffusion** = keine eigenständige Identität; man erlebt sich je nach Situation als anderer Mensch. (LB S. 16–17)',
          ],
        },
        {
          t: 'p',
          text: '**Marcia** baut auf Erikson auf und klassifiziert Identitätsstadien nach **zwei Dimensionen**: **Krise** = aktive Exploration alternativer Identitäten und Rollen; **innere Verpflichtung** = Ausmass, in dem man sich auf eine Identität (Werte, Ziele) festgelegt hat. (LB S. 230)',
        },
        {
          t: 'table',
          caption: 'Vier Identitätsstadien nach Marcia (1980) (LB S. 230)',
          head: ['', 'Krise (Exploration)', 'Keine Krise'],
          rows: [
            ['**Innere Verpflichtung**', '**Erarbeitete Identität**', '**Übernommene Identität** (Foreclosure)'],
            ['**Keine Verpflichtung**', '**Moratorium**', '**Diffuse Identität**'],
          ],
        },
        {
          t: 'table',
          head: ['Stadium', 'Was heisst das?'],
          rows: [
            ['**Diffuse Identität**', 'Keine klare Richtung, keine Werte/Ziele; **keine Aktivität**, daran etwas zu ändern'],
            ['**Übernommene Identität**', 'Werte und Ziele von **Autoritätspersonen** (z. B. Eltern) übernommen – **ohne Alternativen** zu bedenken («vorzeitige Schliessung»)'],
            ['**Moratorium** («Aufschub»)', 'Mitten in der Krise: verschiedene Werte/Ziele werden **gegeneinander abgewogen**; äusserlich oft wechselnde Kleidung, Frisuren, Ansichten'],
            ['**Erarbeitete Identität**', 'Krise **abgeschlossen**; Festlegung auf eine von vielen Alternativen nach kritischer Auseinandersetzung – **stabilstes** Stadium, aber nicht endgültig'],
          ],
        },
        {
          t: 'list',
          items: [
            'Entscheidender Schritt (wie bei Erikson): das **Eintreten der Krise**, wenn überkommene Werte hinterfragt werden. (LB S. 231)',
            '**Kultur:** Moratorium häufiger in wohlhabenden postindustriellen Gesellschaften; in traditionellen Gesellschaften eher übernommene Identitäten.',
            '**Unterschied zu Erikson:** **Kein prototypischer Verlauf** von niedrigen Stadien über das Moratorium zur erarbeiteten Identität. **Wechsel zwischen Stadien** sind möglich; die Annahme der Irreversibilität wurde widerlegt (Marcia et al., 1993).',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: [
            'Moratorium und erarbeitete Identität = **mit Krise**; übernommene und diffuse = **ohne Krise**.',
            'Erarbeitete und übernommene = **hohe Verpflichtung**; Moratorium und diffuse = **geringe**.',
          ],
        },
      ],
    },
    {
      id: 'shavelson',
      title: 'Hierarchisches Modell (Shavelson et al., 1976) und I/E-Modell',
      blocks: [
        {
          t: 'list',
          title: 'Eigenschaften des Selbstkonzepts (LB S. 232)',
          items: [
            '**Strukturiert:** Gefüge, in das sich alltägliche selbstbezogene Informationen einordnen.',
            '**Mehrdimensional:** aus verschiedenen Facetten zusammengesetzt.',
            '**Hierarchisch:** unten konkretes Verhalten in Situationen → Schlussfolgerungen → schulisches vs. nichtschulisches Selbstkonzept (sozial, emotional, körperlich) → oben **globales Selbstkonzept**.',
            '**Stabilität nimmt nach oben zu:** Das globale Selbstkonzept ändert sich nur durch viele spezifische Erfahrungen.',
            '**Ausdifferenzierung** mit dem Entwicklungsstand: Facetten bilden sich heraus.',
            '**Bezüge zu Drittvariablen**, v. a. bei spezifischen Facetten (körperliches Selbstkonzept ↔ Interesse an Sport).',
          ],
        },
        { t: 'widget', w: 'shavelson' },
        {
          t: 'table',
          caption: 'Zusammenhang Selbstkonzept – Schulleistung (Sparfeldt et al., 2003; LB S. 233)',
          head: ['Ebene', 'Korrelation mit Leistung'],
          rows: [
            ['Allgemeines Selbstkonzept', 'r = .21'],
            ['Schulisches Selbstkonzept', 'r = .42'],
            ['Fachspezifisch (Mathe-Selbstkonzept ↔ Mathenote)', 'bis r = .70'],
          ],
        },
        { t: 'p', text: 'Je **spezifischer** das Selbstkonzept, desto enger der Bezug zur Leistung – belegt Ausdifferenzierung und Hierarchie. **Modifikation (Marsh et al., 1988):** Das schulische Selbstkonzept besteht aus zwei voneinander unabhängigen Facetten – **sprachlich** und **mathematisch**.' },
        {
          t: 'callout',
          tone: 'ergaenzung',
          title: 'Für die Praxis: Schulleistungen in den Augen der Eltern (LB S. 233–234)',
          text: 'Misserfolge belasten auch die Eltern-Kind-Beziehung, besonders wenn elterliche Zuneigung vom Lernerfolg abhängt. Intensive, kontrollierende, negative Hausaufgabenaufsicht verunsichert Kinder; Ziel ist eine Balance zwischen Lenkung und Erziehung zur Selbstständigkeit.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'I/E-Modell (internaler/externaler Bezugsrahmen)',
              text: 'Marsh (1986): Mathe- und Sprachleistungen korrelieren deutlich, die Fachselbstkonzepte **kaum**. Erklärung: **externaler** Vergleich (interindividuell, mit den anderen) und **internaler** Vergleich (intraindividuell, eigene Fächer untereinander). Beispiel Simone: Mathe 2 und Englisch 2 über Klassenschnitt; intern enttäuscht die Englisch-2 → Englisch-Selbstkonzept sinkt, Mathe steigt. (LB S. 234)',
            },
          ],
        },
        { t: 'widget', w: 'ie-modell' },
        {
          t: 'list',
          title: 'Geschlechtsunterschiede im Selbstkonzept (LB S. 234–235)',
          items: [
            '**Globales** Selbstkonzept: keine Geschlechtsunterschiede.',
            '**Spezifisch:** Jungen positiver in Mathe/Physik, Mädchen in Englisch/Deutsch. Sprachunterschiede erklären sich durch bessere Noten – die Mathe-/Physikunterschiede **nicht** (Mädchen haben dort ein negativeres Selbstkonzept ohne schlechtere Noten).',
            'Erklärung: an **Geschlechtsrollenstereotypen** orientierte Erwartungen und **Attributionen** – Mädchen schreiben Mathe-Erfolg eher Anstrengung als Begabung zu.',
          ],
        },
      ],
    },
    {
      id: 'filipp',
      title: 'Informationstheoretischer Ansatz (Filipp, 1984)',
      blocks: [
        {
          t: 'p',
          text: 'Der Mensch ist **aktiver Konstrukteur** seines Wissens über sich selbst. Das Selbst ist das momentane Ergebnis der Verarbeitung selbstbezogener Informationen; das Modell erklärt **Prozess** (Entwicklung) und **Produkt** (Selbstkonzept). **Prädikat** = eine Eigenschaft, die einer Person zugeschrieben wird. (LB S. 235)',
        },
        {
          t: 'table',
          caption: 'Fünf Quellen selbstbezogenen Wissens (LB S. 235–236)',
          head: ['Quelle', 'Bedeutung', 'Beispiel / Alter'],
          rows: [
            ['**Direkte** Prädikatenzuweisung durch andere', 'Andere sagen einem verbal, wie man ist; oft durch Höflichkeitsnormen gefiltert', '«Du bist eine Bereicherung für die Mannschaft!»'],
            ['**Indirekte** Prädikatenzuweisung durch andere', 'Man erschliesst Eigenschaften aus dem **Verhalten** anderer einem gegenüber; häufigere Quelle', 'Wird oft um Hilfe gebeten → «Ich bin fachlich kompetent»'],
            ['**Komparative** Prädikatenselbstzuweisung', 'Informationen durch **sozialen Vergleich** (aufwärts/abwärts); hängt von der Bezugsgruppe ab', 'ab **Schuleintritt** verstärkt'],
            ['**Reflexive** Prädikatenselbstzuweisung', 'Schlüsse aus der **Beobachtung des eigenen Verhaltens**', '«Kontakte knüpfen fällt mir leicht → sozial kompetent»; ab später Kindheit/früher Jugend'],
            ['**Ideationale** Prädikatenselbstzuweisung', '**Nachdenken** über sich unter Einbezug vergangener und **antizipierter** Erfahrungen', 'ab später Kindheit/früher Jugend'],
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: [
            'Quellen 1 + 2 = Fremdzuschreibungen = Cooleys **«looking-glass self»** (Spiegel-Selbst).',
            'Reflexive und ideationale Zuweisungen zeigen die **zunehmende Unabhängigkeit** von externen Quellen.',
            'Kein Widerspruch zu Shavelson: **Filipp** beschreibt die Informationsgrundlagen, **Shavelson** das resultierende Selbstkonzept. (LB S. 237)',
          ],
        },
      ],
    },
    {
      id: 'jugend',
      title: 'Das Selbst in der Jugend (13.2.2)',
      blocks: [
        {
          t: 'list',
          items: [
            'Selbst- und Identitätsfindung = zentrale Entwicklungsaufgabe; erhöhte **Selbstaufmerksamkeit** und **Selbstreflexion**; Suche nach einem unverwechselbaren Selbst mit Konstanz über Situationen und Zeit. (LB S. 240)',
            'Neue Quelle: **ideationale** Prädikatenzuweisungen – Jugendliche beziehen ihre **Biografie** ein. Es entsteht ein **Persönlichkeitskonzept**: Selbstbeschreibung über Persönlichkeitseigenschaften. (LB S. 241)',
            '**Frühe Jugend:** abstrakte Selbstkonzepte stehen unverbunden nebeneinander («tolerant» und «intolerant»). **Lösung durch Kontextualisierung:** je nach sozialem Kontext lieb/tolerant (enge Freunde) oder rowdyhaft (Clique) – Selbstbeschreibung über **soziale Rollen**. Mehr Differenzierung verstärkt die Frage nach dem «wahren Ich».',
          ],
        },
        {
          t: 'list',
          title: 'Körperselbstkonzept (LB S. 241–242)',
          items: [
            'Durch die Pubertät **zentrale Grösse**; 4 Facetten: sportliche Kompetenz, physische Attraktivität, körperliche Fitness, physische Kraft. Jungen berichten in **allen** Facetten positivere Werte (Hagger et al., 2005).',
            'Mädchen internalisieren unrealistische Schönheitsideale → Risiko für negatives Körperbild, Depressionen und Essstörungen.',
          ],
        },
        {
          t: 'list',
          title: 'Ablösung vom Elternhaus (LB S. 242)',
          items: [
            'Jugendliche wählen ihre Erfahrungsräume selbst und bestimmen so, was sie über sich erfahren.',
            'Trotzdem: **Verbundenheit mit den Eltern** ist einer der wichtigsten Prädiktoren für spätere psychische Gesundheit (Steinberg & Silk, 2002). Ziel: Balance zwischen **Autonomie/Individuation** und **Verbundenheit**.',
          ],
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          title: 'Exkurs: Identität online (LB S. 242)',
          text: 'Online-Kommunikation hängt **positiv** mit sozialer Kompetenz im realen Leben zusammen (Valkenburg & Peter, 2008), v. a. bei sozial ängstlichen Jugendlichen. Negative Effekte von Social Media werden oft vermutet, sind empirisch aber **kaum bestätigt** (Odgers et al., 2020).',
        },
      ],
    },
    {
      id: 'selbstwert',
      title: 'Entwicklung des Selbstwerts (13.3)',
      blocks: [
        {
          t: 'table',
          caption: 'Typischer Verlauf – Querschnitt (Robins et al., 2002; LB S. 243)',
          head: ['Phase', 'Selbstwert', 'Warum?'],
          rows: [
            ['Mittlere Kindheit', '**relativ hoch**', 'Selbstkonzept ist **unrealistisch positiv**'],
            ['Späte Kindheit (ab Schule)', '**sinkt kontinuierlich**', 'Orientierung an Fremdurteilen und **sozialen Vergleichen** → negatives Feedback wird integriert'],
            ['Jugend', 'sinkt weiter, **Tiefpunkt in der späten Jugend**', 'Körperveränderungen; stabile Persönlichkeitseigenschaften als Ursachen; verpasste Chancen; evtl. pessimistische Zukunftsperspektiven'],
          ],
        },
        {
          t: 'list',
          items: [
            '**Geschlecht:** in der mittleren Kindheit kein Unterschied, danach wachsende Diskrepanz **zuungunsten der Mädchen**, stabil bis ins Erwachsenenalter, kulturübergreifend (Bleidorn et al., 2016); v. a. geschlechtstypische Sozialisation scheint wichtig.',
            'Über die Lebensspanne steigt der Selbstwert danach wieder an (Höhepunkt ca. 50–60 J.) und sinkt im höheren Alter. (Notiz)',
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Widerspruch im Lohaus: Wann ist der Tiefpunkt?',
          text: 'Kap. 17.2.2 (Jugendalter) beschreibt den Selbstwert **kurvilinear** mit Tiefpunkt bei ca. **12–13 Jahren**, Kap. 13.3 ein Absinken bis in die **späte Jugend**. Beide Kapitel sind prüfungsrelevant. Sicher ist: Absinken von der Kindheit in die Jugend, Mädchen stärker betroffen. Wird nach dem Zeitpunkt gefragt, auf den Kontext achten (Thema Selbst → eher 13.3). (Zus. Levin)',
        },
        {
          t: 'study',
          title: 'Vier Verlaufsgruppen des Selbstwerts',
          source: 'Zimmerman et al., 1997',
          age: '6.–10. Klasse',
          method: 'Längsschnitt des Selbstwerts von Jugendlichen.',
          result: '**Stabil hoch (48 %)**: weniger anfällig für negative Gruppeneinflüsse, weniger Alkohol, weniger Devianz. **Steigend:** mehr Jungen. **Fallend (20 %):** mehr Mädchen, ungünstigste Werte bei Alkohol, Devianz, Gruppeneinflüssen. Dazu **stabil niedrig**.',
          takeaway: 'Am gravierendsten ist ein **ursprünglich hoher, dann sinkender** Selbstwert. Die Stabilität (Retest-Korrelation) steigt über die Jugend → **späte Kindheit/frühe Jugend = günstiger Interventionszeitpunkt**. (LB S. 244)',
        },
        { t: 'widget', w: 'zimmerman' },
      ],
    },
    {
      id: 'glossar',
      title: 'Prüfungsbegriffe aus dem Glossar',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          text: 'Alle Begriffe aus dem «Glossar zum Selbst», die oben noch nicht als Karteikarte vorkommen.',
        },
        {
          t: 'defs',
          items: [
            { term: 'Erarbeitete Identität', text: 'Marcia: **Krise durchlaufen + innere Verpflichtung** – nach Exploration auf eigene Werte/Ziele festgelegt. Stabilstes Stadium, aber nicht endgültig. (LB S. 230)' },
            { term: 'Übernommene Identität (Foreclosure)', text: 'Marcia: **Verpflichtung ohne Krise** – Werte und Ziele von Autoritätspersonen (Eltern) übernommen, ohne Alternativen zu prüfen. Häufiger in traditionellen Gesellschaften. (LB S. 230)' },
            { term: 'Diffuse Identität', text: 'Marcia: **keine Krise, keine Verpflichtung** – keine klare Richtung, keine Werte/Ziele und keine Aktivität, das zu ändern. (LB S. 230)' },
            { term: 'Moratorium', text: 'Marcia: **Krise ohne (schon) Verpflichtung** – «Aufschub»: Alternativen werden aktiv erkundet und abgewogen. Häufiger in wohlhabenden postindustriellen Gesellschaften. (LB S. 230–231)' },
            {
              term: 'Prototypischer Verlauf',
              text: 'Annahme eines **typischen, festen Ablaufs** der Identitätsstadien (von diffus über Moratorium zur erarbeiteten Identität). Marcia: Einen solchen Verlauf gibt es **nicht**; Wechsel in beide Richtungen sind möglich. (LB S. 231)',
            },
            {
              term: 'Hierarchisches Modell des Selbstkonzepts',
              text: 'Shavelson et al. (1976): Selbstkonzept ist strukturiert, **mehrdimensional und hierarchisch** – vom konkreten Verhalten über schulisches/nichtschulisches bis zum **globalen** Selbstkonzept; oben am stabilsten; mit dem Alter ausdifferenziert. (LB S. 232)',
            },
            { term: 'Direkte Prädikatszuweisung', text: 'Filipp: Andere sagen einem **verbal**, wie man ist («Du bist eine Bereicherung für die Mannschaft»); oft durch Höflichkeit gefiltert. (LB S. 235)' },
            { term: 'Indirekte Prädikatszuweisung', text: 'Filipp: Man **erschliesst** eigene Eigenschaften aus dem **Verhalten anderer** einem gegenüber (wird oft um Hilfe gebeten → kompetent). Häufigere Quelle als die direkte. (LB S. 235)' },
            { term: 'Komparative Prädikatszuweisung', text: 'Filipp: Selbstwissen durch **sozialen Vergleich** mit anderen (aufwärts/abwärts); Ergebnis hängt von der Bezugsgruppe ab; ab Schuleintritt verstärkt. (LB S. 236)' },
            { term: 'Reflexive Prädikatszuweisung', text: 'Filipp: Schlüsse aus der **Beobachtung des eigenen Verhaltens** («Kontakte knüpfen fällt mir leicht → ich bin sozial kompetent»); ab später Kindheit/früher Jugend. (LB S. 236)' },
            { term: 'Ideationale Prädikatszuweisung', text: 'Filipp: **Nachdenken** über sich unter Einbezug vergangener und **antizipierter** Erfahrungen; ab später Kindheit/früher Jugend, in der Jugend besonders wichtig (Biografie). (LB S. 236, 241)' },
            {
              term: 'Entwicklungsverlauf des Selbstwerts',
              text: 'Mittlere Kindheit **hoch** (unrealistisch positiv) → ab Schule **sinkend** (soziale Vergleiche) → **Tiefpunkt in der späten Jugend**; ab der Jugend Nachteil der Mädchen. Danach Anstieg bis ins mittlere Erwachsenenalter. (LB S. 243)',
            },
            {
              term: 'Sozialisationsbedingungen',
              text: 'Einflüsse des sozialen Umfelds (Eltern, Schule, Peers, Kultur, Geschlechtsrollen), unter denen sich Selbstkonzept und Selbstwert entwickeln – z. B. geschlechtstypische Sozialisation für den Selbstwertnachteil der Mädchen, Attributionen der Eltern, Bezugsgruppe beim sozialen Vergleich. (LB S. 234–235, 243)',
            },
          ],
        },
      ],
    },
  ],
};
