import type { Chapter } from '../model';

export const kapPsychoanalyse: Chapter = {
  id: 'psychoanalyse',
  nr: 6,
  short: 'Psychoanalyse',
  title: 'Transferaufgabe: Psychoanalyse (Freud, Adler)',
  pages: 'Foliensatz 11 · 43 Folien',
  lit: 'Rammsayer & Weber (2016), Kap. 2–3 · Ergänzungen aus Lohaus und «Geschichte der Psychologie»',
  color: '#9333ea',
  kern: [
    '**Freud (1856–1939)** schuf die erste umfassende Persönlichkeitstheorie; Ziel war v. a., **Störungen zu verstehen und zu behandeln**. (F. 10, 18)',
    'Zwei Grundannahmen: **psychische Determiniertheit** und **Unbewusstheit der Motive**; Energiequellen sind die Triebe **Libido** und **Destrudo**. (F. 18)',
    '**Topografisches Modell** (bewusst – vorbewusst – unbewusst) und **Strukturmodell** (Es – Ich – Über-Ich, 1923). (F. 19–24)',
    '**Phasenlehre:** oral – anal – phallisch – Latenz – genital; Über- oder Unterstimulation führt zu **Fixierung** und bestimmten Charakteren. (F. 26)',
    '**Kritik:** kaum empirisch prüfbar, Erklärungen nur im Nachhinein, «normale» Entwicklung aus Patientenbeobachtungen abgeleitet, Überbetonung der Sexualität. (F. 35)',
    '**Adler:** Individualpsychologie, **Minderwertigkeitskomplex**, Gemeinschaftsgefühl; seine Geschwisterreihen-Thesen sind empirisch **widerlegt**. (F. 38–42)',
    '**Was bleibt:** Stellenwert früher Beziehungen, Unterschiede in der Abwehr von Angst, Zusammenhang Persönlichkeit–Emotion. (F. 43)',
  ],
  sections: [
    {
      id: 'kontext',
      title: 'Kontext: Wien um 1900',
      blocks: [
        {
          t: 'p',
          text: 'Die Psychoanalyse steht auf der «Landkarte» **vor** der sozialen Lerntheorie, weil diese auf Psychoanalyse und Behaviorismus aufbaut (historische Logik). Die Transferaufgabe verbindet das Thema mit der Geschichte der Psychologie. (F. 3–5)',
        },
        {
          t: 'list',
          title: 'Gesellschaftlicher Hintergrund (F. 11–14)',
          items: [
            'Wien um 1900: **strenge Disziplin** (z. B. Schulregeln), Unterdrückung von Impulsen, enge Geschlechterrollen.',
            '**Menschenbild vor Freud:** Der Mensch ist ein rationales Wesen mit freiem Willen; das Unbewusste gilt als schwach wirksam.',
          ],
        },
        {
          t: 'list',
          title: 'Freuds Weg zur Psychoanalyse (F. 15–17)',
          items: [
            'Freud war **Neuroanatom und Nervenarzt**; Einflüsse: **Darwin**, physikalische **Energiekonzepte**, **Hypnose** (Breuer, Charcot).',
            '**Charcot:** Hysterie hat **psychische** Ursachen.',
            'Nicht alle Personen sind hypnotisierbar → **Bernheim** hebt die posthypnotische Amnesie durch Befragen auf → Freud entwickelt die **freie Assoziation**.',
            '**Schweiz:** Burghölzli (Bleuler, C. G. Jung); **Sabina Spielrein** – von der Patientin zur Analytikerin.',
          ],
        },
      ],
    },
    {
      id: 'grundannahmen',
      title: 'Grundannahmen und topografisches Modell',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Psychische Determiniertheit',
              text: 'Grundannahme Freuds: Verhalten ist **nie zufällig**, sondern hat immer eine psychische Ursache – auch scheinbar Zufälliges wie das Vergessen eines Namens. (F. 18)',
            },
            {
              term: 'Unbewusstheit der Motive',
              text: 'Grundannahme Freuds: Die Ursachen unseres Verhaltens bleiben uns **meist verborgen**. (F. 18)',
            },
            {
              term: 'Libido und Destrudo',
              text: 'Die beiden Triebe als **Energiequellen** der Psyche: **Libido** = Sexualtrieb, **Destrudo** = Aggressionstrieb. (F. 18)',
            },
            {
              term: 'Topografisches Modell',
              text: 'Ebenen des Bewusstseins: **Bewusstes** und **Vorbewusstes** (durch Konzentration bewusstseinsfähig) vs. **Unbewusstes** (verdrängte, inakzeptable Inhalte; zeigen sich verändert in Träumen oder psychosomatischen Symptomen, zugänglich über psychoanalytische Methoden). Inhalte können die Ebenen wechseln. (F. 19)',
            },
          ],
        },
      ],
    },
    {
      id: 'struktur',
      title: 'Strukturmodell: Es, Ich, Über-Ich (1923)',
      blocks: [
        {
          t: 'table',
          head: ['Instanz', 'Prinzip', 'Merkmale'],
          rows: [
            ['**Es**', '**Lustprinzip** (sofortige Befriedigung)', 'Reservoir psychischer Energie, Triebe, Affekte; irrational; **vollständig unbewusst**, kein Kontakt zur Aussenwelt (F. 21)'],
            ['**Ich**', '**Realitätsprinzip**', 'Exekutive, Kontrollinstanz; vermittelt zwischen Es, Über-Ich und Aussenwelt; Ich-Funktionen: Wahrnehmung, Denken, Gedächtnis, Willkürmotorik (F. 22)'],
            ['**Über-Ich**', '**Gewissen**, Moral', 'Gegenspieler des Es; entsteht aus elterlichen und gesellschaftlichen Normen; ersetzt «realistische» durch «ethische» Ziele (Beispiel gefundenes Portemonnaie); sanktioniert mit **Schuld**, belohnt mit **Stolz** (F. 23)'],
          ],
          caption: 'Die drei Instanzen. Ihr Zusammenspiel erzeugt **intrapsychische Konflikte**. (F. 21–24)',
        },
        { t: 'figure', fig: 'eisberg' },
        {
          t: 'defs',
          items: [
            { term: 'Es', text: 'Instanz im Strukturmodell: Reservoir psychischer Energie, Triebe und Affekte; folgt dem **Lustprinzip**; irrational und **vollständig unbewusst**. (F. 21)' },
            { term: 'Ich', text: 'Exekutive und Kontrollinstanz; folgt dem **Realitätsprinzip** und vermittelt zwischen Es, Über-Ich und Aussenwelt (Ich-Funktionen: Wahrnehmung, Denken, Gedächtnis, Willkürmotorik). (F. 22)' },
            { term: 'Über-Ich', text: '**Gewissen**: Gegenspieler des Es aus elterlichen und gesellschaftlichen Normen; ersetzt realistische durch ethische Ziele; sanktioniert mit Schuld, belohnt mit Stolz. (F. 23)' },
          ],
        },
        { t: 'widget', w: 'instanzen' },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Nur das **Es** ist vollständig unbewusst; **Ich und Über-Ich** reichen über alle drei Ebenen (bewusst, vorbewusst, unbewusst). (F. 24)',
        },
      ],
    },
    {
      id: 'phasen',
      title: 'Phasenlehre der psychosexuellen Entwicklung',
      blocks: [
        {
          t: 'p',
          text: 'Die **Libido** wirkt in jeder Phase an einer anderen **erogenen Zone**. Über- oder Unterstimulation führt zur **Fixierung** auf eine Phase und damit zu bestimmten Charakterzügen (z. B. Rauchen als orale Fixierung). (F. 26)',
        },
        {
          t: 'table',
          head: ['Phase (Alter laut Folien)', 'Zone / Thema', 'Entwicklungsziel', 'Fixierung → Charakter'],
          rows: [
            ['**Oral** (0–1/1,5)', 'Mund: Saugen/Schlucken (oral-einnehmend, bis ca. 8 Monate), dann Beissen/Kauen (oral-aggressiv)', 'Vertrauen, Bindung', '**oral-rezeptiv:** abhängig, leichtgläubig, wissbegierig, übermässiger Genuss · **oral-aggressiv:** sarkastisch, streitlustig'],
            ['**Anal** (1–3)', 'Ausscheiden, dann Zurückhalten; Sauberkeitserziehung', 'positives Selbstwertgefühl', '**anal-expulsiv:** kreativ, produktiv, unordentlich, destruktiv, unzuverlässig · **anal-retentiv:** ordentlich, pedantisch, stur, geizig'],
            ['**Phallisch** (3–5)', 'Genitalien; Penisneid / Kastrationsangst, **Ödipuskomplex**', 'Identifikation mit dem gleichgeschlechtlichen Elternteil → Geschlechterrolle, **Über-Ich**', 'Frauen: naiv, kokett, verführerisch · Männer: übertriebenes Männlichkeits- und Erfolgsstreben'],
            ['**Latenz** (6–12)', 'Ruhephase; Sozialisation, Lernen mit Gleichaltrigen', 'Entwicklung von **Abwehrmechanismen**', '– (keine psychosexuelle Entwicklung; Sublimierung)'],
            ['**Genital** (12–18)', '«Stadium des Erwachsenseins»: Liebe, Ablösung, Beruf', 'reife Sexualität, soziale Orientierung', 'ungelöste frühere Phasen → Neurose, Aggression u. a.'],
          ],
          caption: 'Phasenlehre nach Freud (1905/1925). (F. 26)',
        },
        { t: 'widget', w: 'phasen' },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Prüfungsrelevant: Phasen und Altersangaben',
          text: 'Das Lehrbuch von Lohaus nennt abweichende Alter (phallisch 3–6, Latenz 6–11, genital ab 11). **Für die Prüfung die Folienangaben verwenden.** (F. 26)',
        },
        {
          t: 'defs',
          items: [
            { term: 'Fixierung', text: 'Steckenbleiben der Libido in einer psychosexuellen Phase infolge von Über- oder Unterstimulation; führt nach Freud zu bestimmten Charakterzügen (z. B. anal-retentiv = ordentlich, geizig). (F. 26)' },
            { term: 'Ödipuskomplex', text: 'Konflikt der **phallischen Phase** (3–5 J.); seine Lösung durch Identifikation mit dem gleichgeschlechtlichen Elternteil führt zu Geschlechterrolle und **Über-Ich**. (F. 26)' },
          ],
        },
      ],
    },
    {
      id: 'methoden',
      title: 'Methoden und Bewertung',
      blocks: [
        {
          t: 'list',
          title: 'Psychoanalytische Methoden (F. 32–33)',
          items: [
            '**Traumdeutung:** den latenten Trauminhalt aus dem manifesten erschliessen.',
            '**Freie Assoziation.**',
            '**Projektive Verfahren**, z. B. Rorschach-«Test» mit mehrdeutigen Reizen.',
            'Ziel: Konflikte und Fixierungen **aufdecken und lösen**.',
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Pro (F. 34)',
              bullets: [
                'Wirksamkeit bei bestimmten Störungen (Neurosen)',
                'umfassender, ökonomischer Rahmen; viele Phänomene erstmals benannt',
                'viel Forschung angeregt, breit diskutiert',
                'projektive Verfahren als «Eisbrecher» in der Kindertherapie',
              ],
            },
            {
              title: 'Contra (F. 35)',
              bullets: [
                '«normale» Entwicklung aus **Patientenbeobachtungen** abgeleitet',
                '**Überbetonung des Sexualtriebs**; Inkonsistenzen',
                'wenig empirisch geprüft; nicht zeitgemäss (Orientierung, Rollen); Gegenevidenz (z. B. Humorforschung)',
                'Erklärungen nur **im Nachhinein** → keine prüfbaren Hypothesen',
              ],
            },
          ],
        },
        {
          t: 'p',
          text: 'Freud ahnte die **Psychopharmakologie** voraus (chemische Stoffe). Ab den 1960er-Jahren wuchs die kritische Haltung; die Psychoanalyse entwickelte sich danach weitgehend **ohne Kontakt zum Mainstream** – gemeinsam bleibt die Betonung früher Beziehungen (Sicherheit, Wertschätzung). (F. 36–37)',
        },
      ],
    },
    {
      id: 'adler',
      title: 'Alfred Adler (1870–1937): Individualpsychologie',
      blocks: [
        {
          t: 'p',
          text: 'Adler brach mit Freud wegen dessen **Sexualfixierung**. Er prägte den Begriff **Minderwertigkeitskomplex**. (F. 10, 38)',
        },
        {
          t: 'steps',
          items: [
            { title: 'Minderwertigkeit', text: 'Das Kind erlebt sich als klein und minderwertig.' },
            { title: 'Sicherheitsbedürfnis', text: 'Daraus entsteht ein Bedürfnis nach Sicherheit; die Strategien zeigen sich in **Lebensstilen** (ab 3–5 Jahren).' },
            { title: 'Gemeinschaftsgefühl', text: 'Überwindung durch Einbindung ins soziale Gefüge; Störungen haben eine Funktion (**Krankheitsgewinn**); Kompensation bzw. Überkompensation. (F. 38)' },
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Minderwertigkeitskomplex', text: 'Begriff von **Alfred Adler** (nicht Freud oder Jung): Das Kind erlebt sich als minderwertig, entwickelt daraus ein Sicherheitsbedürfnis und Strategien (Lebensstile); Überwindung durch Gemeinschaftsgefühl. (F. 38)' },
            { term: 'Gemeinschaftsgefühl', text: 'Bei Adler der Weg, Minderwertigkeitsgefühle zu überwinden: Einbindung in das soziale Gefüge. Wurde empirisch bestätigt. (F. 38, 42)' },
          ],
        },
        {
          t: 'table',
          head: ['Geschwisterposition (Adler 1927)', 'angenommene Merkmale'],
          rows: [
            ['**Einzelkind**', 'Anerkennungsbedürfnis, Mühe mit Kritik, begabt'],
            ['**Ältestes Kind**', 'konservativ, machtbetont, hilfsbereit'],
            ['**Zweites Kind**', 'hohe Ansprüche, kompetitiv, rebellisch'],
            ['**Jüngstes Kind**', 'braucht Lob, abhängig, will im Mittelpunkt stehen'],
          ],
          caption: 'Adlers Annahmen zur Geschwisterposition (F. 39–40)',
        },
        {
          t: 'study',
          title: 'Geburtsreihenfolge und Persönlichkeit',
          source: 'Damian & Roberts 2015 (F. 41)',
          method: 'Grosse Untersuchung zum Zusammenhang von Geburtsreihenfolge mit Persönlichkeitsmerkmalen und Intelligenz.',
          result: 'Wenig bis kein substanzieller Zusammenhang mit Traits, nur ein winziger mit Intelligenz.',
          takeaway: 'Adlers Geschwisterreihe ist **überschätzt** – die passenden Beschreibungen wirken über den **Barnum-Effekt**.',
        },
        {
          t: 'compare',
          items: [
            { title: 'Bestätigt / zutreffend', bullets: ['Gemeinschaftsgefühl', 'dysfunktionale Erziehungsstile (verwöhnend, zu streng)', 'einflussreich in der Entwicklungspsychologie', 'positiveres Menschenbild → **Vorreiter humanistischer Theorien**'] },
            { title: 'Kritisch', bullets: ['wenig detailliert (aber ökonomisch)', 'Geschwisterreihe überschätzt'] },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Was bleibt von der Psychoanalyse? (F. 43)',
          text: [
            '1) Der **Stellenwert früher Beziehungen**.',
            '2) **Interindividuelle Unterschiede in der Abwehr** von Angst und Bedrohung.',
            '3) Der **Zusammenhang von Persönlichkeit und Emotion**.',
          ],
        },
      ],
    },
  ],
};
