import type { Chapter } from '../model';

export const kap6: Chapter = {
  id: 'kognition2',
  nr: 6,
  short: 'Kognition II',
  title: 'Kognition II: Neuere Ansätze, Denken & Intelligenz',
  date: '29.10.',
  folien: 'Fol. 44–68',
  lohaus: '2.7 · Kap. 3 S. 65/66 · Kap. 9 (ohne 9.6–9.8) · 10.1/10.2.1–10.2.3/10.4/10.5',
  color: '#6250d6',
  kern: [
    '**Wygotski:** Kognitive Entwicklung entsteht durch soziale Interaktion; Zone proximaler Entwicklung.',
    '**Intuitives Wissen** in privilegierten Bereichen (Physik, Biologie, Psychologie) – untersucht mit dem Erwartungs-Enttäuschungs-Paradigma.',
    '**Theory of Mind** klassisch zwischen 3 und 5 J. – mit vereinfachten Aufgaben schon mit 2½ J.',
    'Strukturierung des Denkens: Kategorisierung, kausales, schlussfolgerndes Denken, Analogien.',
    '**Intelligenz:** g-Faktor, Primärfaktoren, fluid/kristallin; ca. 50 % der Unterschiede genetisch.',
  ],
  sections: [
    {
      id: 'wygotski',
      title: 'Soziokulturelle Theorie (Wygotski)',
      blocks: [
        {
          t: 'p',
          text: '**Kognitive Entwicklung entsteht durch soziale Interaktion.** Erwachsene stützen Kinder aktiv und angepasst an den Entwicklungsstand – mittels geteilter Aufmerksamkeit, unter Berücksichtigung der Zone proximaler Entwicklung und indem sie mit Kulturwerkzeugen vertraut machen. Kinder sind Lernende und Lehrende und Produkt ihrer Kultur. (Fol. 45)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Zone proximaler Entwicklung',
              text: 'Distanz zwischen dem momentanen Entwicklungsstand (eigenständiges Problemlösen) und dem Stand der potenziellen Entwicklung. (Fol. 45)',
            },
            { term: 'Scaffolding', text: 'Auf die kindlichen Kompetenzen angepasste Unterstützung. (LB S. 222)' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Piaget', text: 'Kind entwickelt sich v. a. **aus sich heraus** (intrinsisch); soziale Stimulation hat geringe Bedeutung.' },
            { title: 'Wygotski', text: 'Entwicklung entsteht **durch soziale Interaktion** und Kultur.' },
          ],
        },
      ],
    },
    {
      id: 'intuitiv',
      title: 'Intuitives Wissen',
      blocks: [
        {
          t: 'list',
          items: [
            '(Angeborenes?) intuitives Wissen in **privilegierten Wissensgebieten** (Physik, Biologie, Psychologie) mit schnellen Zugewinnen ohne viel Lernerfahrung; in nicht privilegierten Bereichen braucht es **explizites Lernen**. (Fol. 47)',
            'Entwicklung: **kontinuierliche Anreicherung** oder **Abfolge von Umstrukturierungen** – eine einmal entwickelte Idee umzustrukturieren braucht viel Erfahrung und Lernen. (Fol. 47; Notiz)',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Erwartungs-Enttäuschungs-Paradigma',
              text: 'Enttäuschte Erwartungen zeigen sich durch Verunsicherung, längeres Betrachten des unerwarteten Ereignisses und physiologische Reaktionen (Orientierungsreaktion). (Fol. 48)',
            },
          ],
        },
        {
          t: 'table',
          caption: 'Physikalisches Wissen – Säuglinge kennen … (Fol. 47–49)',
          head: ['Prinzip', 'Inhalt'],
          rows: [
            ['**Kontinuität**', 'Objekte bewegen sich kontinuierlich, nicht sprunghaft'],
            ['**Kohäsion**', 'Objekte bewegen sich als Ganzes'],
            ['**Solidität**', 'Solide Objekte, die zusammenstossen, bewirken etwas (Spelke: 0;4 schauen länger, wenn ein Ball scheinbar durch ein Brett fällt)'],
            ['**Schwerkraft**', 'Nicht unterstützte Gegenstände fallen herunter; mit 12 Monaten werden Proportion und Form des aufliegenden Objekts beachtet'],
          ],
        },
        {
          t: 'list',
          title: 'Wichtige Befunde (F. 10–13; LB S. 148–151)',
          items: [
            '**Spelke (0;4), Solidität:** Nach Habituation fast doppelt so lange Blickzeit beim unmöglichen Ereignis (Ball scheinbar durch den Tisch). **Kontrollbedingung:** Ein Ball unter dem Tisch wird nicht generell länger angeschaut → der Effekt kommt von der **Erwartungsverletzung**.',
            '**Schwerkraft (Baillargeon):** 3 Monate: ohne Kontakt fällt ein Objekt; 5 Monate: Art des Kontakts (oben vs. seitlich); ca. 6 Monate: Ausmass des Kontakts; ca. 12 Monate: Proportion/Form.',
            '**Verdeckung:** Schon mit ca. 2 Monaten Erwartung, dass Verdecktes unsichtbar und Verdeckendes sichtbar ist (Aguiar & Baillargeon, 1999) – Rüebli-Experiment: Die grosse Karotte müsste in der Lücke sichtbar sein.',
            '**Wynn-Experiment:** 1 + 1 = 1 überrascht Säuglinge → **rudimentäres Mengenverständnis**, kein Rechnen.',
            '**Bereichsspezifität:** Schacherfahrene Kinder merken sich Schachpositionen besser als Erwachsene (Chi et al., 1982).',
          ],
        },
        { t: 'figure', fig: 'karotte' },
        {
          t: 'list',
          title: 'Biologisches Wissen (Fol. 50)',
          items: [
            'Früh Unterscheidung **belebt/unbelebt**: 2 Monate alte Säuglinge lächeln Menschen- mehr als Puppengesichter an; kommunizieren eher mit Menschen, greifen eher nach Objekten. Hinweise: geschwungene Konturen, Fell, Laute.',
            '**Nur Lebewesen bewegen sich selbst** (mit 7 Monaten; Grundannahme vermutlich schon bei Neugeborenen).',
            '**Ab ca. 4 J. (Kindergartenalter):** Nur Lebewesen wachsen, pflanzen sich fort, erkranken, heilen (Wunde vs. Autokratzer); 4- bis 5-Jährige ordnen Lebewesen Organe, Maschinen technische Innereien zu.',
            '**Pflanzen** werden erst im **Grundschulalter** als Lebewesen erkannt. (F. 14; LB S. 149–150)',
          ],
        },
      ],
    },
    {
      id: 'tom',
      title: 'Psychologisches Wissen & Theory of Mind',
      blocks: [
        {
          t: 'list',
          title: 'Frühe Hinweise (Fol. 51)',
          items: [
            'Verunsicherung bei asynchroner Stimme/Lippenbewegung',
            'Präferenz freundlicher vor ärgerlichen Gesichtern (0;4)',
            '**soziales Referenzieren** (ab ca. 0;8)',
            'Unterscheidung vertraut/unvertraut, Kinder/Erwachsene (ab ca. 0;8)',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Theory of Mind (ToM)',
              text: 'Subjektive Theorien über das Funktionieren des menschlichen Bewusstseins: Verständnis von Emotionen, Wünschen und Intentionen anderer (Intentionen durch Beobachtung mit 1;6; Hilfeverhalten schon mit 12–18 Monaten) und von (falschen) Überzeugungen. (Fol. 51)',
            },
          ],
        },
        {
          t: 'study',
          title: 'Smarties-Versuch',
          age: '3 vs. 5 J.',
          method: 'Das Kind sieht eine Smarties-Schachtel und vermutet Smarties, findet darin aber Bleistifte. Frage: Was denkt ein anderes Kind, das die Schachtel sieht?',
          result: '3-Jährige: «Bleistifte» (gehen vom eigenen Wissen aus). 5-Jährige: «Smarties».',
          takeaway: 'ToM entwickelt sich zwischen dem **3. und 5. Lebensjahr**. Sie hängt mit schulischer und sozialer Kompetenz und Beliebtheit zusammen. (Fol. 52)',
        },
        { t: 'widget', w: 'sally-anne' },
        {
          t: 'list',
          title: 'Warum klassische False-Belief-Aufgaben schwierig sind (Fol. 53)',
          items: [
            '(1) die **falsche Überzeugung** erkennen',
            '(2) die Frage verstehen, behalten und eine Antwort **formulieren**',
            '(3) das Wissen über den richtigen Ort **unterdrücken** (inhibitorische Kontrolle)',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Setoh, Scott & Baillargeon (2016)',
          text: 'Mit reduzierten Anforderungen (eingeübte Fragen, geringe Inhibition, keine sprachliche Antwort) lösen schon **2½-Jährige** die Aufgabe – ein weiterer Beleg, dass Piaget kindliche Kompetenzen unterschätzt hat.',
        },
      ],
    },
    {
      id: 'denken',
      title: 'Strukturierung des Denkens',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Kategorie',
              text: 'Begrenzte Menge von Objekten/Ereignissen/Sachverhalten/Handlungen mit bestimmten Gemeinsamkeiten. (Fol. 54)',
            },
            {
              term: 'Konzept',
              text: 'Mentale Repräsentation des Wissens um diese Gemeinsamkeiten und um Unterschiede zu anderen Kategorien. (Fol. 54)',
            },
            { term: 'Prototyp', text: 'Typischer Vertreter einer Kategorie, teilt viele Eigenschaften mit anderen Mitgliedern. (Fol. 54)' },
          ],
        },
        {
          t: 'list',
          title: 'Kategorisierung (Fol. 55)',
          items: [
            '10–11 Monate alte Kinder bilden die Kategorien **Tiere – Möbel**, unabhängig von naturalistischer oder artifizieller Darstellung.',
            'Kategorien sind **hierarchisch** geordnet.',
            'Entwicklung: von der **globalen** (ontologischen/übergeordneten) Ebene zur **Basisebene**; von äusseren zu funktionalen und schwer erkennbaren Eigenschaften; Ausdifferenzierung.',
          ],
        },
        {
          t: 'table',
          caption: 'Kausales Denken – sinnvolle Kategorisierung erfordert das Erkennen kausaler Zusammenhänge (Fol. 56–57)',
          head: ['Alter', 'Kompetenz'],
          rows: [
            ['**7 Monate**', 'Einfache kausale Zusammenhänge (Anstossereignisse)'],
            ['**15 Monate**', 'Mehrstufige Kausalketten'],
            ['**ca. 4 Jahre**', 'Grundlegendes kausales Denken im Alltag – die meisten 3- und alle 4-Jährigen ergänzen Bildsequenzen wie Tasse – Hammer – Scherben korrekt'],
            ['**ca. 12–13 Jahre**', 'Systematische Ursachensuche bei mehreren Einflussfaktoren und systematische Hypothesenprüfung (Pendellänge und -gewicht systematisch variieren)'],
          ],
        },
        {
          t: 'p',
          text: '**Schlussfolgerndes Denken:** Aus gegebenen Informationen wird neues Wissen abgeleitet. (Fol. 58)',
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Induktiv',
              text: 'Vom **Besonderen aufs Allgemeine**, generiert neues Wissen.',
              bullets: [
                '2-Jährige übertragen «lebt in einem Nest» auf andere Vögel – schwerer bei nicht prototypischen (Dodo).',
                'Ältere berücksichtigen zunehmend Häufigkeiten/Wahrscheinlichkeiten.',
              ],
            },
            {
              title: 'Deduktiv',
              text: 'Vom **Allgemeinen aufs Besondere**, logisch zwingend aus den Prämissen; wendet bekanntes Wissen auf Neues an.',
              bullets: [
                '«Alle Katzen bellen. Rex ist eine Katze. Bellt Rex?» – kleinen Kindern schwer (Weltwissen stört); mit «Stell dir vor …»/«auf einem fremden Planeten» lösen es 4-Jährige.',
                'Erst konkrete, später abstrakte Aufgaben (A<B, B<C → A<C).',
              ],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Wason-Kartenwahlaufgabe (Fol. 59)',
          text: 'Die klassische **abstrakte** Aufgabe (Vokal → gerade Zahl: Welche Karten umdrehen?) ist schwer. Eine **konkrete** Regelbruch-Aufgabe («Sally muss draussen einen Mantel tragen») lösen schon 3- bis 4-Jährige.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Analogiebildung',
              text: 'Vom Zusammenhang zweier Objekte auf den zweier anderer schliessen. 13 Monate: Lösungsstrategie (Barriere entfernen, an Band ziehen) wird auf analoge Aufgaben übertragen; Vorschulalter: einfache Alltagsanalogien (Vogel : Nest = Hund : Hundehütte); mit wachsendem Kausalverständnis Analogien höherer Ordnung. (Fol. 60)',
            },
          ],
        },
      ],
    },
    {
      id: 'intelligenz',
      title: 'Intelligenz',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Intelligenz',
              text: 'Keine allgemeingültige Definition; breit akzeptiert: Fähigkeit, sich an neue Situationen und Anforderungen der Umwelt anzupassen und die Umwelt zielgerichtet zu verändern. (Fol. 61)',
            },
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Spearman – Generalfaktor',
              text: 'Allgemeine Intelligenz (**g-Faktor**) + spezifische Begabungsfaktoren (**s-Faktoren**, z. B. verbal, mathematisch); g beeinflusst die s-Faktoren stark.',
            },
            {
              title: 'Thurstone – 7 Primärfaktoren',
              text: 'Räumliches Vorstellungsvermögen, schlussfolgerndes Denken, Merkfähigkeit, Wahrnehmungsgeschwindigkeit, Rechenfähigkeit, Sprachverständnis, Wortflüssigkeit. Aber: Die Primärfaktoren **korrelieren**.',
            },
            {
              title: 'Cattell – fluid / kristallin',
              bullets: [
                '**Fluide:** weitgehend angeboren, ~ g-Faktor (Denkfähigkeit, Verarbeitungsgeschwindigkeit, schlussfolgerndes Denken); Höhepunkt im frühen Erwachsenenalter, **sinkt dann**.',
                '**Kristalline:** bildungs- und kulturabhängig (Faktenwissen, Wortschatz, Rechnen); **bleibt weitgehend stabil**.',
              ],
            },
          ],
        },
        { t: 'p', text: '(Fol. 62–63)' },
        {
          t: 'list',
          title: 'Einflussfaktoren (Fol. 63–64)',
          items: [
            '**Genetik:** ca. **50 %** der IQ-Unterschiede zwischen Personen genetisch (Zwillings-/Adoptionsstudien); Intelligenz ist eine der **stabilsten** Persönlichkeitseigenschaften.',
            '**Förderlich in der Familie:** interessante, stimulierende Umwelt, Angebote zum Explorieren, emotionale Responsivität, häufige erklärende Gespräche, positive und entwicklungsangemessene Erwartungen.',
            '**Familiäre Risikofaktoren:** sozioökonomischer Status (geringe Schulbildung der Mutter, viele Kinder, geringes Einkommen, Minderheitenzugehörigkeit), alleinerziehend, übermässige Ängstlichkeit der Mutter, viele Stresserlebnisse, rigide Erziehungsvorstellungen, negative Mutter-Kind-Interaktion, psychische Probleme der Mutter.',
            '**Förderprogramme** (z. B. Head Start, USA): oft nur **kurzfristige** IQ-Effekte, aber positive Effekte auf Sozialverhalten, Gesundheit und Schulabschluss.',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'IQ und Schulerfolg (Fol. 65)',
          text: [
            'IQ – Schulleistung **r = .44**; Motivation – Schulleistung **r = .28** (Kriegbaum et al., 2018).',
            'Schule verbessert den IQ; Selbstkonzept und Fachinteresse wirken **wechselseitig** mit Leistungen.',
            'Persönlichkeit trägt neben g zur Leistung bei – **Pfadmodell** (von Stumm et al., 2011): g → Leistung **.35**, intellektuelle Neugier **.20**, Gewissenhaftigkeit **.20** («hungry mind»). IQ ist der stärkste Einzelprädiktor, aber nicht der einzige.',
          ],
        },
        {
          t: 'list',
          title: 'Umwelteinflüsse – weitere Belege (F. 40–42; LB S. 179–182)',
          items: [
            '«Ca. 50 % genetisch» gilt für **Unterschiede in einer Stichprobe**, nicht für «50 % meiner Intelligenz sind vererbt».',
            'Heimkinder profitieren von fördernden (Adoptiv-)Familien; **Flynn-Effekt** (IQ-Anstieg über Generationen); Capron & Duyme (1989): Status der leiblichen **und** der Adoptiveltern wirkt unabhängig.',
            'Risikofaktoren wirken **kumulativ** (Sameroff et al., 1993): Je mehr Risiken zusammenkommen, desto tiefer der IQ.',
            'Schule steigert den IQ (sinkt in langen Ferien).',
          ],
        },
      ],
    },
    {
      id: 'glossar',
      title: 'Prüfungsbegriffe aus dem Glossar',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          text: 'Alle Begriffe aus dem «Glossar zu Kognition 2» (Teil a und b), die oben noch nicht als Karteikarte vorkommen.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Domänenspezifisches Kernwissen (intuitives Wissen)',
              text: 'Möglicherweise **angeborenes**, nicht bewusstes Grundwissen in bestimmten Bereichen (Physik, Biologie, Psychologie), das schnelle Wissenszuwächse ohne viel Lernerfahrung erlaubt; evolutionär plausibel. (F. 7; LB S. 44–45)',
            },
            {
              term: 'Privilegierte Wissensgebiete',
              text: 'Bereiche mit intuitivem Kernwissen: **Physik, Biologie, Psychologie**. Nicht privilegierte Bereiche (Lesen, Schach) brauchen explizites Lernen und viel Erfahrung. (F. 7)',
            },
            {
              term: 'Geteilte Aufmerksamkeit (joint attention)',
              text: 'Kind und Bezugsperson richten ihre Aufmerksamkeit **gemeinsam auf dasselbe Objekt**. Bei Wygotski ein Mittel der Unterstützung; beim Wortlernen schafft sie einen gemeinsamen Bezugspunkt. (F. 4; LB S. 220)',
            },
            { term: 'Kontinuitätsprinzip', text: 'Objekte bewegen sich **kontinuierlich**, auf zusammenhängenden Bahnen, ohne Sprünge. Säuglinge sind überrascht, wenn das verletzt wird. (F. 8)' },
            { term: 'Soliditätsprinzip', text: 'Feste Objekte können sich **nicht durchdringen**. Spelke: 0;4 schauen länger, wenn ein Ball scheinbar durch einen Tisch fällt. (F. 8–10)' },
            { term: 'Schwerkraftprinzip', text: '**Nicht unterstützte** Objekte fallen herunter; das Verständnis verfeinert sich von 3 Monaten (Kontakt ja/nein) bis 12 Monate (Proportion/Form). (F. 8, 11)' },
            {
              term: 'Experiment zur falschen Überzeugung (False-Belief-Aufgabe)',
              text: 'Prüft, ob ein Kind versteht, dass eine andere Person etwas **Falsches glauben** kann (Smarties-Versuch, Sally-Anne). Klassisch gelöst zwischen 3 und 5 J., vereinfacht schon mit 2½ J. Erfordert: falsche Überzeugung erkennen, Frage verstehen/beantworten, eigenes Wissen hemmen. (F. 16–20; LB S. 152–153)',
            },
            {
              term: 'Impulskontrolle (inhibitorische Kontrolle)',
              text: 'Fähigkeit, einen spontanen Handlungsimpuls oder das eigene Wissen **zu unterdrücken** (z. B. bei Sally-Anne nicht auf den echten Ort zeigen). Hohe Inhibitionsanforderung erschwert False-Belief-Aufgaben. Gesteuert vom präfrontalen Kortex. (F. 19–20)',
            },
            { term: 'Explorieren', text: 'Aktives Erkunden der Umwelt (anfassen, ausprobieren). Angebote zum Explorieren fördern die Intelligenz; im Bindungskontext Gegenspieler des Bindungssystems. (F. 41)' },
            {
              term: 'Ontologische Ebene',
              text: 'Oberste, globalste Ebene der Kategorienhierarchie (z. B. **Lebewesen** vs. unbelebte Dinge). Kinder kategorisieren zuerst global, später auf der Basisebene (Mandler). (F. 22–23; LB S. 153–154)',
            },
            {
              term: 'Basisebene',
              text: 'Mittlere Ebene der Kategorienhierarchie (z. B. **Hunde**), zwischen übergeordneter (Tiere) und untergeordneter Ebene (Luchse). Früher galt sie als zuerst gelernt; heute: global → Basisebene. (F. 22–23)',
            },
            {
              term: 'Kausales Denken',
              text: 'Erkennen von **Ursache-Wirkungs-Zusammenhängen** zwischen Objekten, Handlungen oder beiden. 7 Monate einfach, 15 Monate mehrstufige Ketten, ca. 4 J. Alltag, systematische Hypothesenprüfung erst 12–13 J. (F. 25–28; LB S. 155–157)',
            },
            {
              term: 'Induktives Schlussfolgern',
              text: 'Vom **Besonderen auf das Allgemeine**; erzeugt neues Wissen, kann aber falsch sein (nur weisse Schwäne gesehen). Schon 2-Jährige übertragen Eigenschaften auf Kategoriemitglieder. (F. 29–31; LB S. 157)',
            },
            {
              term: 'Deduktives Schlussfolgern',
              text: 'Vom **Allgemeinen auf das Besondere**; der Schluss folgt **zwingend** aus den Prämissen. Mit Fantasierahmen lösen schon 4-Jährige «Alle Katzen bellen …»; abstrakte Aufgaben erst später. (F. 29–32; LB S. 158–159)',
            },
            { term: 'g-Faktor', text: '**Allgemeine Intelligenz** (Spearman, 1927), die allen Intelligenzleistungen zugrunde liegt; beeinflusst die s-Faktoren stark und sagt Schul- und Berufserfolg vorher. (F. 37; LB S. 167)' },
            { term: 's-Faktoren', text: '**Spezifische** Begabungsfaktoren für einzelne Aufgabenbereiche (z. B. verbal, mathematisch) im Modell von Spearman. (F. 37)' },
            {
              term: 'Fluide Intelligenz',
              text: 'Weitgehend angeborene, kulturunabhängige Denkfähigkeit (Cattell): Verarbeitungsgeschwindigkeit, schlussfolgerndes Denken. Höhepunkt im frühen Erwachsenenalter, **dann Abnahme**. (F. 38; LB S. 168)',
            },
            {
              term: 'Kristalline Intelligenz',
              text: '**Bildungs- und kulturabhängiges** Wissen (Cattell): Faktenwissen, Wortschatz, Rechnen; von der fluiden beeinflusst. Bleibt **stabil oder steigt**. (F. 38)',
            },
            {
              term: 'Primärfaktoren (Thurstone)',
              text: '**7** Faktoren statt eines g: räumliches Vorstellen, Schlussfolgern, Merkfähigkeit, Wahrnehmungsgeschwindigkeit, Rechnen, Sprachverständnis, Wortflüssigkeit. Sie korrelieren → spricht doch für einen gemeinsamen Faktor. (F. 39; LB S. 167)',
            },
            {
              term: 'Sozioökonomischer Status (SES)',
              text: 'Soziale Stellung einer Familie aus **Bildung, Einkommen und Beruf**. Niedriger SES ist Risikofaktor für Intelligenz (geringe Bildung der Mutter, geringes Einkommen …) und hängt mit Belohnungsaufschub, Gesundheit u. a. zusammen. (F. 41; LB S. 180)',
            },
            {
              term: 'Kumulation (von Risikofaktoren)',
              text: '**Anhäufung** mehrerer Risikofaktoren: Nicht ein einzelnes Risiko, sondern die **Anzahl** der Risiken sagt Entwicklungsprobleme (z. B. tieferen IQ) vorher (Sameroff et al., 1993). (F. 41)',
            },
            {
              term: 'Emotionale Responsivität',
              text: 'Einfühlsames, **warmes und zeitnahes Eingehen** der Eltern auf die Gefühle und Signale des Kindes; förderlich für Intelligenz. Verwandt mit Feinfühligkeit (Bindung) und der Dimension Responsivität der Erziehungsstile. (F. 41)',
            },
            {
              term: 'Akademisches Selbstkonzept',
              text: 'Schulisches Selbstkonzept: Bild der eigenen **schulischen Fähigkeiten** allgemein; hängt **wechselseitig** mit Leistung zusammen (r ≈ .42). Teil des hierarchischen Selbstkonzeptmodells (Shavelson). (F. 43; LB S. 233)',
            },
            {
              term: 'Fachselbstkonzept',
              text: 'Selbstkonzept für ein **einzelnes Fach** (z. B. Mathe-Selbstkonzept); hängt am engsten mit der Leistung zusammen (bis r ≈ .70). Mathe- und Sprachselbstkonzept sind kaum korreliert (I/E-Modell). (F. 43; LB S. 233–234)',
            },
            {
              term: 'Gewissenhaftigkeit',
              text: 'Big-Five-Persönlichkeitsmerkmal: sorgfältig, organisiert, ausdauernd, pflichtbewusst. Sagt Schulleistung neben dem IQ voraus (Pfadmodell: .20, gleich stark wie intellektuelle Neugier). (F. 43)',
            },
          ],
        },
      ],
    },
  ],
};
