import type { Chapter } from '../model';

/** Quelle: Entwicklungspsychologie_Soziale_Beziehungen_Zusammenfassung.pdf (Online-Lerneinheit) und Glossar zu Soziale Beziehungen. */
export const kap11: Chapter = {
  id: 'sozial',
  nr: 11,
  short: 'Soziale Beziehungen',
  title: 'Soziale Beziehungen: Sozialkognition, Familie, Gleichaltrige',
  date: '',
  folien: 'Online-Lerneinheit (vertonte Folien), F. 1–17',
  lohaus: 'Kap. 15: S. 270 1. Abschnitt · 15.2.1 ohne Spiegelstrich «wechselseitige Einflussnahme» (S. 273/274) · 15.4 bis S. 284 Mitte (Bindungsteil 15.2.1.1: siehe Kapitel Bindung)',
  color: '#3f9e4d',
  kern: [
    'Sozialverhalten hängt davon ab, wie Kinder soziale Situationen **verarbeiten** (Theory of Mind, soziales Problemlösen).',
    '**Feindseliger Attributionsfehler:** Aggressive Kinder unterstellen v. a. in **mehrdeutigen** Situationen feindselige Absicht → Teufelskreis.',
    'Erziehungsstile (Baumrind) aus **Lenkung × Responsivität**: autoritativ (am günstigsten), autoritär, permissiv, vernachlässigend.',
    'Jugendalter: mehr Autonomie und Konflikte; **Monitoring** hängt v. a. von der **Mitteilungsbereitschaft** der Jugendlichen ab. Scheidung: kein «Syndrom».',
    'Soziometrischer Status: beliebt, abgelehnt, kontrovers, ignoriert – **Abgelehnte** sind am stärksten gefährdet; negative Freundeseinflüsse eher durch **Sozialisation** als Selektion.',
  ],
  sections: [
    {
      id: 'sozialkognition',
      title: 'Kognitionspsychologischer Ansatz: soziales Problemlösen',
      blocks: [
        {
          t: 'p',
          text: 'Zentrale Konzepte: **Theory of Mind** (Kapitel Kognition II) und **soziales Problemlösen**. Das Prozessmodell sozialen Problemlösens erklärt aggressives/antisoziales Verhalten über **kognitive Verzerrungen** bei der Verarbeitung sozialer Information. (F. 4; LB S. 270)',
        },
        {
          t: 'study',
          title: 'Feindseliger Attributionsfehler',
          age: 'Kindesalter',
          method: 'Kinder sehen Bildfolgen mit negativen Folgen für die Hauptperson, die **zufällig**, **absichtlich** oder **mehrdeutig** verursacht sind.',
          result: 'Bei **eindeutigen** Szenen urteilen aggressive und nicht-aggressive Kinder gleich. Nur bei **mehrdeutigen** Szenen sehen aggressive Kinder eine feindselige Absicht.',
          takeaway: 'Teufelskreis: aggressive Reaktion → Zurückweisung/Vergeltung durch Peers → Bestätigung der Feindseligkeitserwartung. Erziehung kann hier eingreifen. (F. 5–7; VL)',
        },
      ],
    },
    {
      id: 'erziehung',
      title: 'Erziehungsstile (Baumrind, 1971)',
      blocks: [
        {
          t: 'p',
          text: '**Erziehungsstil** = Gesamtheit der bewussten und unbewussten elterlichen Verhaltensweisen in der Sozialisation. Zwei Dimensionen: **Lenkung** (Kontrolle, Anforderungen) und **Responsivität** (Wärme, Unterstützung, Akzeptanz). (F. 8; LB S. 272–273)',
        },
        {
          t: 'table',
          caption: 'Vier Erziehungsstile (F. 8)',
          head: ['', 'Niedrige Lenkung', 'Hohe Lenkung'],
          rows: [
            ['**Hohe Responsivität**', '**Permissiv**', '**Autoritativ**'],
            ['**Niedrige Responsivität**', '**Vernachlässigend**', '**Autoritär**'],
          ],
        },
        {
          t: 'list',
          items: [
            '**Autoritativ** ist in Studien am förderlichsten.',
            'Autoritär vs. autoritativ unterscheiden sich in der Lenkung v. a. **qualitativ**: autoritativ = **kindgerechte** Regeln; autoritär = Regeln im Interesse der Eltern (Ruhe, Ordnung). (VL)',
            'Problem autoritär: **keine Verinnerlichung** – Regeln gelten nur unter Aufsicht. (VL)',
            'Permissiv: viel Toleranz, wenig Grenzen; vernachlässigend: wenig Interesse und Engagement.',
          ],
        },
      ],
    },
    {
      id: 'jugend-familie',
      title: 'Eltern und Jugendliche',
      blocks: [
        {
          t: 'list',
          title: 'Eltern-Kind-Beziehung im Jugendalter (F. 9; LB S. 282–283)',
          items: [
            '**Autonomiestreben** → mehr Konflikte, v. a. in der frühen Adoleszenz. Konflikte dienen dem **Aushandeln von Autonomie** (Diskrepanz zwischen gewünschter und gewährter Autonomie).',
            'Wahrgenommene Unterstützung sinkt leicht (früh → mittlere Adoleszenz, dann stabil); wahrgenommene Kontrolle sinkt über die ganze Adoleszenz; Gleichberechtigung und Gegenseitigkeit nehmen zu.',
            'Konflikte beeinträchtigen die Verbundenheit meist **nicht gravierend**.',
            'Günstig: **modifizierter autoritativer Stil** – Wärme und Unterstützung bleiben, akzeptiertes Verhalten wird **verhandelt**; Übergang zu einem egalitären System.',
          ],
        },
        {
          t: 'list',
          title: 'Elterliches Monitoring (F. 10)',
          items: [
            'Inadäquates Monitoring hängt zusammen mit devianten Peers, antisozialem/kriminellem Verhalten, Substanzmissbrauch, schlechten Schulleistungen.',
            'Einflussgrössen: Kontrollverhalten, aktive Informationssuche der Eltern und **Mitteilungsbereitschaft des Kindes – der wichtigste Faktor**. Entscheidend: eine Atmosphäre schaffen, in der sich Jugendliche mitteilen wollen. (VL)',
          ],
        },
        {
          t: 'list',
          title: 'Trennung und Scheidung (F. 11; LB S. 275)',
          items: [
            'Mögliche Folgen: Schulleistung, psychische Anpassung, Selbstkonzept, erhöhtes eigenes Scheidungsrisiko.',
            '**Kein «Scheidungskindersyndrom»:** Probleme in allen Bereichen möglich, langfristig aber meist **gering**.',
            'Alterstypisch: Kleinkind – Bindungsqualität (Kontaktmenge zum getrennten Elternteil); Kindheit – Selbstbeschuldigung, Problemverhalten; Jugend – eigene Beziehungen. **Keine Altersgruppe ist verletzlicher.**',
            'Ausmass hängt ab von: **Fortdauer elterlicher Konflikte**, elterlichem **Stress**, **Qualität der Beziehung zum getrennt lebenden Elternteil**.',
          ],
        },
      ],
    },
    {
      id: 'peers',
      title: 'Gleichaltrige und Freunde',
      blocks: [
        {
          t: 'p',
          text: 'Peerbeziehungen sind **gleichberechtigt, kooperativ, symmetrisch** (vs. hierarchische Eltern-Kind-Beziehung). Ohne Kooperation endet die Freundschaft; Lösungen müssen für beide passen → mehr Kompromissbereitschaft. Funktionen: Selbstbild, soziale Unterstützung, Konfliktlösungsstrategien, Wohlbefinden. (F. 12)',
        },
        {
          t: 'p',
          text: '**Soziometrischer Status** wird in der Klasse erhoben («Welche Kinder magst du (nicht)?», «Mit wem würdest du gern spielen?») – zwei Dimensionen: **Beliebtheit** (Wahlen) und **Unbeliebtheit** (Ablehnungen). Einflussfaktoren: körperliche Attraktivität, Sportlichkeit, selbstbezogene Kognitionen, Sozialverhalten (mit dem Alter v. a. soziale Kompetenz); Dominanz ist **kein** wichtiger Faktor. (F. 13–14)',
        },
        {
          t: 'table',
          caption: 'Vier soziometrische Gruppen (Asendorpf, 2011; F. 13–15)',
          head: ['Gruppe', 'Beliebt / Unbeliebt', 'Verhalten'],
          rows: [
            ['**Beliebt**', 'hoch / niedrig', 'Initiieren und halten Interaktionen; kooperativ, freundlich; selten starke negative Emotionen, gute Regulation'],
            ['**Ignoriert**', 'niedrig / niedrig', 'Wenig gesellig, wenig Interaktion, wenig aggressiv'],
            ['**Kontrovers**', 'hoch / hoch', 'Störend, schnell wütend **und** kooperativ, sozial aktiv'],
            ['**Abgelehnt**', 'niedrig / hoch', '**Aggressiv-abgelehnt:** störend, aggressiv · **Verschlossen-abgelehnt:** zurückgezogen, schüchtern, ängstlich'],
          ],
        },
        { t: 'widget', w: 'soziometrie' },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Abgelehnte sind am stärksten gefährdet (F. 16; LB S. 284)',
          text: 'Relativ **stabiler** Status; im Jugendalter höheres Risiko für **externalisierende** (Aggression, Delinquenz, Substanzkonsum) und **internalisierende** Probleme (Depression, Angst) sowie **Mobbing** (v. a. verschlossen-abgelehnte). Eine gute Freundschaft senkt das Risiko.',
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Freundschaften im Jugendalter – positiv',
              bullets: ['Selbst entdecken (Identität)', 'Basis für romantische Beziehungen', 'Austausch und **Intimität**', 'Wohlbefinden'],
            },
            {
              title: 'Negativ: aggressives/antisoziales Verhalten im Freundeskontext',
              bullets: [
                '**Selektion:** Jugendliche mit ungünstigen Eigenschaften wählen ähnliche Freunde',
                '**Sozialisation** (kausal): Freunde beeinflussen sich negativ',
                'Längsschnitte (Vitaro et al., 1999) sprechen **eher für Sozialisation**',
                'Fehlende elterliche Unterstützung wird oft durch Peers kompensiert – mit ungünstigen Folgen (Wills & Vaughan, 1989)',
              ],
            },
          ],
        },
        { t: 'p', text: '(F. 17; LB S. 283–284)' },
      ],
    },
    {
      id: 'glossar',
      title: 'Prüfungsbegriffe aus dem Glossar',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          text: 'Alle Begriffe aus dem «Glossar zu Soziale Beziehungen».',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Feindselige Attribuierung (feindseliger Attributionsfehler)',
              text: 'Hostile attribution bias: Aggressive Kinder unterstellen anderen **feindselige Absichten**, unabhängig davon, ob sie bestehen – v. a. in **mehrdeutigen** Situationen. Führt zu einem Teufelskreis aus Aggression und Zurückweisung. (F. 5–7; LB S. 270)',
            },
            { term: 'Kognitive Verzerrung', text: 'Systematischer Fehler bei der **Verarbeitung sozialer Information** (z. B. Absichten falsch zuschreiben); erklärt im Prozessmodell sozialen Problemlösens aggressives Verhalten. (F. 4)' },
            { term: 'Erziehungsstil', text: 'Gesamtheit der bewussten und unbewussten elterlichen **Verhaltensweisen in der Sozialisation**; nach Baumrind beschrieben über Lenkung und Responsivität. (F. 8; LB S. 272)' },
            { term: 'Autoritärer Erziehungsstil', text: '**Hohe Lenkung, niedrige Responsivität**: Regeln im Interesse der Eltern, wenig Wärme. Problem: Regeln werden nicht verinnerlicht, gelten nur unter Aufsicht. (F. 8; VL)' },
            { term: 'Autoritativer Erziehungsstil', text: '**Hohe Lenkung, hohe Responsivität**: kindgerechte, erklärte Regeln mit Wärme und Unterstützung – in Studien am **förderlichsten**. Im Jugendalter als «modifizierter autoritativer Stil» mit verhandelten Regeln. (F. 8–9)' },
            { term: 'Permissiver Erziehungsstil', text: '**Niedrige Lenkung, hohe Responsivität**: viel Wärme und Toleranz, wenig Grenzen und Anforderungen. (F. 8)' },
            { term: 'Vernachlässigender Erziehungsstil', text: '**Niedrige Lenkung, niedrige Responsivität**: wenig Interesse und Engagement der Eltern. (F. 8)' },
            { term: 'Responsivität', text: 'Erziehungsdimension: **Wärme, Unterstützung, Akzeptanz** und Eingehen auf die Bedürfnisse des Kindes. (F. 8; LB S. 272)' },
            {
              term: 'Monitoring',
              text: '**Informiertheit der Eltern** über Aufenthalt, Aktivitäten und Befinden ihrer Kinder. Hängt am stärksten von der **Mitteilungsbereitschaft** der Jugendlichen ab, nicht von elterlicher Kontrolle. (F. 10)',
            },
            { term: 'Devianz (deviant)', text: '**Abweichendes**, regelverletzendes Verhalten gegenüber sozialen Normen (z. B. deviante Peers, Delinquenz, Substanzkonsum). (F. 10; LB S. 244)' },
            {
              term: 'Soziometrischer Status',
              text: 'Stellung eines Kindes in der Gruppe, erhoben über Wahlen und Ablehnungen der Mitschüler:innen; aus Beliebtheit × Unbeliebtheit ergeben sich **beliebt, abgelehnt, kontrovers, ignoriert**. (F. 13)',
            },
            { term: 'Popularität', text: 'Beliebtheit in der Gleichaltrigengruppe (viele positive Wahlen); hängt mit Attraktivität, Sportlichkeit und v. a. **sozialer Kompetenz** zusammen, kaum mit Dominanz. (F. 13–14)' },
            {
              term: 'Externalisierende Probleme',
              text: 'Nach **aussen** gerichtete Probleme mit anderen: Aggression, dissoziales Verhalten, Delinquenz, Substanzmissbrauch – häufiger bei **Jungen**. (F. 16; LB S. 367)',
            },
            {
              term: 'Internalisierende Probleme',
              text: 'Nach **innen** gerichtete Probleme mit sich selbst: Rückzug, Ängstlichkeit, Depression, körperliche Beschwerden, Essstörungen – ab dem Jugendalter häufiger bei **Mädchen**. (F. 16; LB S. 367)',
            },
            { term: 'Mobbing', text: 'Wiederholtes, absichtliches Schikanieren einer schwächeren Person durch andere. Abgelehnte, v. a. **verschlossen-abgelehnte** Kinder sind besonders gefährdet; der Zusammenhang Rückzug–Mobbing steigt im Jugendalter. (F. 16; LB S. 284)' },
            { term: 'Intimität', text: '**Vertrauter Austausch** von Gedanken und Gefühlen; wird in Freundschaften des Jugendalters zentral und ist Basis für romantische Beziehungen. (F. 17; LB S. 283)' },
          ],
        },
      ],
    },
  ],
};
