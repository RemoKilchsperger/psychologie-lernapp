import type { Chapter } from '../model';

/**
 * Quellen: Entwicklungspsychologie_Entwicklungsabweichungen_Jugendalter_Zusammenfassung.pdf
 * (Lohaus Kap. 19: 19.1, 19.2.2, 19.2.4 + Interviews Baier/Moffitt), Jugendalter-Folien F. 16–20, Glossar zu Jugendalter.
 */
export const kap13: Chapter = {
  id: 'abweichungen',
  nr: 13,
  short: 'Entwicklungsabweichungen',
  title: 'Entwicklungsabweichungen im Jugendalter',
  date: '',
  folien: 'VL 9 · Foliensatz Jugendalter, F. 16–20 · Lohaus Kap. 19 · Interviews Baier & Moffitt',
  lohaus: 'Kap. 19: 19.1 · 19.2.2 · 19.2.4 (aus Kap. 18 nur 18.3.3.1 und 18.6.1 – siehe Kapitel Physische Entwicklung)',
  color: '#7a4b2a',
  kern: [
    'Die **Gesamtprävalenz** psychischer Auffälligkeiten ist über die Lebensabschnitte **nicht dramatisch** verschieden (ca. 15–23 %); es ändern sich v. a. die **Störungsarten**.',
    '**Mädchen:** Raten steigen im Jugendalter (v. a. **internalisierend**); **Jungen:** leichtes Absinken, eher **externalisierend**.',
    '**Depression** nimmt im Jugendalter deutlich zu, v. a. bei Mädchen; die Symptome werden erwachsenenähnlich. Multifaktoriell; Behandlung: kognitive Verhaltenstherapie, in schweren Fällen Antidepressiva.',
    '**Suizid:** Jungen mehr vollendete Suizide, Mädchen mehr Suizidversuche; bei ca. der Hälfte liegt eine Depression vor.',
    '**Delinquenz** steigt in der Jugend (Höhepunkt um 20 J.), meist Gelegenheitsdelinquenz. **Moffitt:** jugendbegrenzt vs. **persistent** (ab Kindheit, schlechte Prognose).',
  ],
  sections: [
    {
      id: 'praevalenz',
      title: 'Prävalenz und Geschlechtsunterschiede (19.1)',
      blocks: [
        {
          t: 'p',
          text: 'Datenbasis: **BELLA-Studie** (Klasen et al., 2017), Modul zur psychischen Gesundheit im deutschen Kinder- und Jugendsurvey (KiGGS). Jugend ist eine **sensible, labile Phase**: Viele Veränderungen bieten Chancen, können aber überfordern → Störungen können sich **manifestieren**. (LB S. 365–367)',
        },
        {
          t: 'table',
          caption: 'Anteil mit möglicher oder wahrscheinlicher psychischer Auffälligkeit (BELLA; LB S. 367)',
          head: ['Alter', 'Mädchen', 'Jungen'],
          rows: [
            ['7–10 J.', '18.2 %', '21.4 %'],
            ['11–13 J.', '21.0 %', '22.9 %'],
            ['14–17 J.', '19.6 %', '15.1 %'],
          ],
        },
        {
          t: 'list',
          items: [
            'Mädchen: Raten **steigen** und bleiben hoch. Jungen: eher **leichtes Absinken** (deutlich ab 14 J.).',
            'Gesamtraten sind **nicht dramatisch** verschieden (Ihle & Esser, 2002), weil manche Störungen erst **nach der Pubertät** zunehmen (Essstörungen, Depression, Substanzmissbrauch), andere typisch fürs **Kindesalter** sind (Enuresis = Einnässen, Trennungsangst).',
            'Besonderheiten des Jugendalters: Neu auftretende Störungen haben andere Kennzeichen; Kindheitsstörungen können sich **fortsetzen und festigen** (Ängste, hyperkinetische Symptome); bei anderen (Depression) **verändert sich die Symptomatik**. (LB S. 367)',
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Internalisierend', text: 'Nach **innen** gerichtet (Probleme mit sich selbst): Depression, Ängste, Essstörungen, Rückzug, körperliche Beschwerden. Im Jugendalter eher bei **Mädchen**.' },
            { title: 'Externalisierend', text: 'Nach **aussen** gerichtet (Probleme mit anderen): Aggressivität, dissoziales Verhalten, Delinquenz, Substanzmissbrauch. Eher bei **Jungen**.' },
          ],
        },
      ],
    },
    {
      id: 'depression',
      title: 'Depression (19.2.2)',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Kindesalter', text: 'Vor allem **somatische** Symptome und **Verhaltensauffälligkeiten**: Bauchschmerzen, vermehrtes Weinen, Schlafstörungen, Gereiztheit, verminderte Mimik/Gestik.' },
            { title: 'Jugendalter', text: '«Klassische» emotionale, kognitive und motivationale Symptome → Symptombild **wie bei Erwachsenen**. Prävalenz nimmt deutlich zu (Costello et al., 2006), v. a. bei Mädchen.' },
          ],
        },
        {
          t: 'table',
          caption: 'Symptome im Jugendalter (LB S. 370; Pössel, 2009; Jugendalter-Folien F. 17)',
          head: ['Bereich', 'Symptome'],
          rows: [
            ['**Emotional**', 'depressive Verstimmung, Niedergeschlagenheit, **Verlust von Interesse und Freude**'],
            ['**Motivational**', '**Antriebslosigkeit**, gesteigerte Ermüdbarkeit'],
            ['**Kognitiv**', 'geringes Selbstwertgefühl, Selbstvorwürfe, Konzentrationsschwierigkeiten, Suizidgedanken'],
            ['**Somatisch**', 'psychomotorische Unruhe oder Hemmung, Schlafstörungen, Appetitverlust oder gesteigerter Appetit'],
            ['**Sozial**', 'verminderte soziale und interaktive Fähigkeiten → zusätzliche soziale Schwierigkeiten'],
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: [
            '**Kernsymptome** (Folie): depressive Verstimmung/Niedergeschlagenheit, Interessen- und Freudverlust, Antriebslosigkeit.',
            'Formen depressiver Störungen unterscheiden sich nach **Schweregrad** und **Dauer** (episodisch vs. wiederkehrend). **Bipolare Störungen:** zusätzlich **manische Episoden** (abnorm gehobene Stimmung).',
          ],
        },
        {
          t: 'table',
          caption: 'Ursachen und begünstigende Faktoren – multifaktorielles Modell (LB S. 370; F. 18)',
          head: ['Ebene', 'Faktoren'],
          rows: [
            ['**Biologisch**', 'genetische **Disposition**, Auffälligkeiten im **Neurotransmitterhaushalt** (Serotoninmangel)'],
            ['**Kognitiv-emotional**', 'negative Bewertungsmuster, **dysfunktionale** Wahrnehmung (negative Gedanken über Selbst, Welt, Zukunft), **Ruminieren**'],
            ['**Sozial**', 'Defizite in sozialer Kompetenz, wenige positive Kontakte zu Gleichaltrigen'],
            ['**Familiär**', 'mangelnde Bindungs- und Fürsorgequalität, Belastungen (Armut, Konflikte); **depressive Eltern**'],
            ['**Kritische Lebensereignisse**', 'z. B. Tod eines Elternteils, Schulwechsel nach Misserfolgen'],
          ],
        },
        {
          t: 'p',
          text: '**Geschlechtsunterschied:** CDI-Werte bis ca. 12 J. gleich, ab 13–14 J. bei Mädchen deutlich höher (Twenge & Nolen-Hoeksema, 2002). Erklärung durch Zusammenwirken biologischer, psychologischer und sozialer Faktoren: Pubertätstiming, Hormone, **internalisierender (grübelnder) Bewältigungsstil**, Körperbild. (F. 19; LB S. 206)',
        },
        {
          t: 'list',
          title: 'Interventionsmöglichkeiten (LB S. 371)',
          items: [
            '**Psychopharmaka (Antidepressiva)** v. a. in schweren Fällen – antriebssteigernd, stimmungsaufhellend, immer **eingebettet in Psychotherapie**.',
            '**Kognitive Verhaltenstherapie:** soziale Kompetenzen fördern, positive Aktivitäten aufbauen, **kognitive Umstrukturierung** (dysfunktionale Denkmuster erkennen und verändern), Problemlösekompetenzen, Selbststeuerung.',
          ],
        },
      ],
    },
    {
      id: 'suizid',
      title: 'Suizidalität',
      blocks: [
        {
          t: 'list',
          items: [
            'Bei jüngeren Kindern **sehr selten**; ab dem Jugendalter genereller Anstieg. Suizid gehört zu den häufigsten Todesursachen dieser Altersgruppe (Folie: zweithäufigste nach Unfällen).',
            'Suizidrate D 2022 (pro 100 000): 10–14 J.: 0.5 · 15–19 J.: 4.4 · 20–24 J.: 6.4; **Jungen : Mädchen ≈ 71 : 29 %**. Folie (15–24 J.): 10.5 männlich vs. 2.7 weiblich pro 100 000.',
            '**Jungen:** mehr **vollendete** Suizide (höheres Aggressionsniveau, letalere Methoden) · **Mädchen:** mehr **Suizidversuche**.',
            'Bei der Mehrzahl liegt eine psychische Störung vor, bei **ca. der Hälfte eine Depression** (Folie: > 50 % der Suizide Jugendlicher mit Depression verbunden).',
            'Internet: Chancen (niederschwellige Hilfe) und Risiken (Nachahmung = **«Werther-Effekt»**). (F. 20; LB S. 370–371)',
          ],
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          title: 'Für die Praxis: Umgang mit Suizidgefahr (LB S. 371)',
          text: [
            'Suizidäusserungen sind fast immer ein **Hilferuf** → **ernst nehmen**, nie abweisen.',
            '**Präsuizidales Syndrom:** Suizidgedanke wird vertrauter, konkrete Vorstellungen, dysphorische Verstimmung, Gefühl, nicht geliebt/einsam zu sein, Ausweglosigkeit, Grübeln.',
            '**Warnzeichen:** deutliche Verhaltensänderung (Rückzug), Vernachlässigung des Aussehens, Beschäftigung mit Tod, Suizidankündigungen, frühere Versuche, Substanzkonsum, Schulversagen.',
            'Vorgehen: einfühlsam, aber **konkret ansprechen**; zur Kontaktaufnahme mit Fachleuten motivieren und dabei unterstützen.',
          ],
        },
      ],
    },
    {
      id: 'delinquenz',
      title: 'Aggressives und delinquentes Verhalten (19.2.4)',
      blocks: [
        {
          t: 'list',
          items: [
            'MAS (Multiaxiales Klassifikationsschema, ICD-10): neben der **Störung des Sozialverhaltens** auch die Störung des Sozialverhaltens mit **oppositionellem, aufsässigem Verhalten** – gilt oft als **Vorläufer**, der sich ins Jugendalter fortsetzen und in Delinquenz münden kann. (LB S. 374)',
            '**Störung des Sozialverhaltens** = altersunangemessenes, andauerndes aggressives, dissoziales und aufsässiges Verhalten, das soziale Normen verletzt und Grundrechte anderer missachtet. **Oppositionell-aufsässige Variante:** Beginn vor dem 9. Lebensjahr; trotzig, provokativ, aber keine schweren Verletzungen der Rechte anderer. (LB S. 360–361)',
          ],
        },
        {
          t: 'table',
          caption: 'Begriffe abgrenzen',
          head: ['Begriff', 'Bedeutung', 'Beispiel'],
          rows: [
            ['**Aggressiv**', 'Ziel: einen anderen **schädigen**; direkt oder indirekt', 'Körperlicher Angriff (direkt); Verleumdung (indirekt)'],
            ['**Dissozial**', 'gegen **soziale Normen** gerichtet – aggressives Verhalten ist immer dissozial', '–'],
            ['**Delinquent**', 'verstösst gegen das **Strafrecht**', 'Diebstahl, Körperverletzung'],
            ['Delinquent, aber **nicht aggressiv**', 'strafbar, ohne jemanden zu schädigen', 'illegaler Drogenbesitz/-konsum'],
          ],
        },
        {
          t: 'list',
          title: 'Häufigkeit (LB S. 374)',
          items: [
            'Delinquenz **steigt** im Jugendalter; **Höhepunkt um das 20. Lebensjahr** (Dölling, 2008).',
            'Polizeiliche Kriminalstatistik 2021 (D): 8.2 % der Tatverdächtigen 14–18 J., 8.0 % 18–21 J.; **75.7 % männlich**.',
            'Die meisten sind **Gelegenheitsdelinquente** mit leichteren Delikten (Diebstahl, Sachbeschädigung, Körperverletzung).',
            '**Intensiv- bzw. Mehrfachtäter:** nur ca. **10 %** der jugendlichen Täter, aber verantwortlich für **⅓ bis ⅔ der Straftaten**. Merkmale: frühe Verhaltensauffälligkeiten, schwieriges Umfeld, schlechte Schulleistungen, delinquente Peers.',
          ],
        },
        {
          t: 'table',
          caption: 'Zwei Entwicklungspfade nach Moffitt (1993) (LB S. 375)',
          head: ['', 'Auf das Jugendalter begrenzt (adolescence-limited)', 'Persistent (life-course persistent)'],
          rows: [
            ['**Beginn**', 'im Jugendalter', 'bereits im **Kindesalter** (z. B. Störung des Sozialverhaltens)'],
            ['**Verlauf**', '**passager** (vorübergehend), wächst sich aus (ca. 18 J.)', 'Delinquenz in der Adoleszenz, oft **bis ins Erwachsenenalter**'],
            ['**Ursachen**', 'Biologie spielt keine Rolle; Statusmotiv der Jugend («keine Kinder mehr»)', 'biologische Faktoren + schlechte Kindheit; hohe Risikobelastung'],
            ['**Häufigkeit**', '**viele** Jugendliche', 'kleine Gruppe (< 10 %, vgl. Intensivtäter)'],
            ['**Prognose**', 'günstig (wenn kein Strafregister entsteht)', '**schlecht**'],
          ],
        },
        {
          t: 'list',
          title: 'Sanktionen und Interventionen (LB S. 375)',
          items: [
            '**Jugendstrafrecht:** neben Freiheitsentzug z. B. Heimunterbringung, Sozialstunden, Kurzzeitarrest, Auflagen zur Wiedergutmachung. **Oberstes Ziel: Erziehung, nicht Strafe.**',
            'Therapeutisch/präventiv: Änderungsmotivation aufbauen, **soziale Kompetenzen und Empathie** fördern, Umgang mit Aggression lernen, strukturiertere Lebensgestaltung (Schulabschluss, Ausbildung).',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Delinquenz im Jugendalter ist **häufig und meist vorübergehend** – problematisch ist v. a. der kleine **persistente** Pfad mit frühem Beginn. Frühe Verhaltensauffälligkeiten in der Kindheit sind ein wichtiger **Risikomarker**.',
        },
      ],
    },
    {
      id: 'interviews',
      title: 'Ergänzende Lektüre: Baier und Moffitt',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Dirk Baier (SRF «10 vor 10», 2020)',
              bullets: [
                'Jugendgewalt in der Schweiz **steigt seit 2015 wieder** (vorher Rückgang seit 2009), v. a. bei **männlichen** und **einheimischen** Jugendlichen.',
                'Ursachen: (1) **Kultur der Wertschätzung von Gewalt** mit antiquierten Männlichkeitsbildern; (2) Präventionsfokus auf islamistische Radikalisierung statt alltägliche Gewalt.',
                'Lösung: **keine härteren Strafen**, sondern konzertierte Aktion von Schule, Elternhaus und Jugendsozialarbeit.',
              ],
            },
            {
              title: 'Terrie Moffitt (New Scientist, 2020)',
              bullets: [
                'Kriminalitäts-Alters-Kurve: Gipfel **16–20 J.**; weniger als 10 % der Männer begehen über 50 % der Taten.',
                'Dunedin-Studie: Nur die **persistente** Gruppe zeigt weniger graue Substanz und niedrigere polygene Scores für Bildungserfolg – hatte aber auch schlechte Kindheiten.',
                '**Keine Vorbestimmung:** Mit warmer, konsequenter Erziehung entwickeln sich auch verletzliche Kinder gut (Anlage × Umwelt).',
                'Politik: Jugendliche **vor dem Strafregister bewahren** (Diversion); mehr in Prävention und Rehabilitation investieren.',
              ],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Alle drei Quellen: Jugenddelinquenz ist **meist vorübergehend**; harte Strafen sind kein wirksames Mittel. Baier erklärt den **zeitlichen Anstieg** (soziokulturell), Moffitt den **Altersverlauf und Unterschiede zwischen Personen**.',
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
          text: 'Begriffe aus dem «Glossar zu Jugendalter» zu Entwicklungsproblemen. «Prävalenz» steht im Kapitel 2, «Internalisierende/Externalisierende Probleme» im Kapitel 11.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Delinquenz (delinquentes Verhalten)',
              text: 'Verhalten, das gegen das **Strafrecht** verstösst (Diebstahl, Körperverletzung, Drogenbesitz). Steigt im Jugendalter, Höhepunkt um 20 J.; meist Gelegenheitsdelinquenz und vorübergehend. (F. 11; LB S. 374)',
            },
            {
              term: 'Depression',
              text: 'Affektive Störung mit den Kernsymptomen **Niedergeschlagenheit, Interessen-/Freudverlust und Antriebslosigkeit** (dazu kognitive, somatische, soziale Symptome). Im Kindesalter eher körperlich/im Verhalten, ab der Jugend erwachsenenähnlich; ab ca. 13 J. häufiger bei Mädchen. (F. 17–19; LB S. 369–370)',
            },
            {
              term: 'Ruminieren',
              text: '**Grübeln:** wiederholtes, passives Kreisen der Gedanken um negative Gefühle und ihre Ursachen. Internalisierender Bewältigungsstil, zu dem Mädchen eher neigen – trägt zum Geschlechtsunterschied bei Depression bei (Nolen-Hoeksema). (F. 19; LB S. 206)',
            },
            {
              term: 'Suizid',
              text: 'Selbsttötung. Ab dem Jugendalter deutlicher Anstieg, eine der häufigsten Todesursachen Jugendlicher; **vollendete Suizide häufiger bei Jungen**, **Versuche häufiger bei Mädchen**; bei ca. der Hälfte liegt eine Depression vor. (F. 20; LB S. 370)',
            },
            { term: 'Bipolare Störung', text: 'Affektive Störung mit **depressiven und manischen** Episoden (abnorm und anhaltend gehobene Stimmung) – nicht einfach eine «schwere Depression». (LB S. 369)' },
            { term: 'Intensivtäter (Mehrfachtäter)', text: 'Ca. **10 %** der jugendlichen Täter, die **⅓ bis ⅔ der Straftaten** begehen; frühe Auffälligkeiten, schwieriges Umfeld, delinquente Peers. (LB S. 374)' },
            { term: 'Persistenter Entwicklungspfad (Moffitt)', text: 'Dissoziales Verhalten **ab früher Kindheit**, das bis ins Erwachsenenalter anhält; kleine Gruppe mit biologischen Risiken und schlechter Kindheit; ungünstige Prognose. (LB S. 375)' },
            { term: 'Jugendbegrenzter Entwicklungspfad (Moffitt)', text: 'Delinquenz, die **erst im Jugendalter** beginnt und sich **auswächst**; sehr häufig, erklärt durch das Statusmotiv der Jugend; günstige Prognose. (LB S. 375)' },
          ],
        },
      ],
    },
  ],
};
