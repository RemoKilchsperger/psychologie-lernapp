import type { Chapter } from '../model';

/** Quelle: Entwicklungspsychologie_Emotionen_Zusammenfassung.pdf (VL 8) und Glossar zu Emotionen. */
export const kap8: Chapter = {
  id: 'emotionen',
  nr: 8,
  short: 'Emotionen',
  title: 'Emotionen: Entwicklung und Regulation',
  date: '',
  folien: 'VL 8 · Foliensatz Emotionen, F. 1–32',
  lohaus: 'Kap. 11 (alle ausser 11.4)',
  color: '#e0457b',
  kern: [
    'Emotion = Reaktionsmuster aus **Erleben, Verhalten und Physiologie**, ausgelöst durch ein persönlich bedeutsames Ereignis.',
    'Drei Ansätze: **strukturalistisch** (Basisemotionen), **funktionalistisch** (Bewertung, Funktion, Regulation), **soziokulturell** (Sozialisation).',
    'Neugeborene haben nur **Vorläuferemotionen**; Lächeln: endogen → sozial (6.–10. Woche) → selektiv (7–8 Mon.); Ärger differenziert sich aus Distress; **selbstreferenzielle Emotionen** brauchen objektives Selbstbewusstsein.',
    '**Temperament** ist früh, stabil und zu 40–60 % genetisch; entscheidend ist die **Passung** zur Umwelt (goodness of fit).',
    'Emotionsregulation: 5 Strategien nach **Gross**; Trend von **interpsychischer zu intrapsychischer** Regulation; Belohnungsaufschub (Marshmallow-Test).',
  ],
  sections: [
    {
      id: 'definition',
      title: 'Was ist eine Emotion?',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Emotion',
              text: 'Komplexes Reaktionsmuster mit **Erleben** (subjektives Gefühl), **Verhalten** (Mimik, Handlung) und **physiologischen** Elementen, ausgelöst durch ein **persönlich bedeutsames** Ereignis (APA, 2022). Die Qualität hängt von der Bedeutung für die Person ab – derselbe Hund löst Freude oder Angst aus. (F. 3)',
            },
          ],
        },
      ],
    },
    {
      id: 'ansaetze',
      title: 'Drei theoretische Ansätze',
      blocks: [
        {
          t: 'table',
          caption: 'F. 4–8; LB S. 186–190',
          head: ['Ansatz', 'Kernidee', 'Beispiele / Kritik'],
          rows: [
            [
              '**Strukturalistisch**',
              'Universelle, angeborene **Basisemotionen** mit spezifischem Erleben, Physiologie und Ausdrucksmuster (Mimik); sekundäre Emotionen sind Mischungen',
              'Ekman: Freude, Überraschung, Ärger, Ekel, Furcht, Trauer (+ Verachtung); Izard: 10 (u. a. Interesse, Scham, Schuld). Kritik: keine notwendigen und hinreichenden Kriterien; Lächeln ist ein unsicherer Indikator für Freude',
            ],
            [
              '**Funktionalistisch**',
              'Fokus auf **Funktionen**: Umweltreiz → **Bewertung** (appraisal) als motiv-/zielrelevant → veränderte Handlungsbereitschaft → Handlung. Schwerpunkt **Emotionsregulation**',
              'Ärger = Barriere blockiert ein Ziel (Lazarus, 1991). Mit der Entwicklung koppeln sich Handlungsbereitschaft und Handlung ab (Ärger spüren, nicht zuschlagen)',
            ],
            [
              '**Soziokulturell**',
              'Emotionsentwicklung v. a. durch **Sozialisation**: Kultur liefert Interpretationsmuster für Bewertung, Auslösung und Ausdruck',
              'Kulturspezifische Emotionskonzepte («fago» auf Ifaluk: zwischen Liebe und Trauer); soziale Ängstlichkeit im Westen negativ, in China eher positiv bewertet',
            ],
          ],
        },
        { t: 'widget', w: 'emo-funktional' },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Modal-Modell der Emotionsentstehung (Gross, 1998)',
          text: '**Situation → Aufmerksamkeit → Bewertung → Reaktion**, mit Rückwirkung auf die Situation. Auf diese Phasen beziehen sich die fünf Regulationsstrategien (siehe unten). (F. 7)',
        },
      ],
    },
    {
      id: 'gehirn',
      title: 'Gehirngrundlagen: limbisches System',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Subkortikal (Amygdala, Hypothalamus)',
              bullets: [
                'ab Geburt, dominiert die **ersten 6 Monate**',
                'spontane, instinktive Reaktionen, Warnung/Abwehr',
                'unbewusstes Erleben, **Temperament**',
                '**wenig formbar**',
              ],
            },
            {
              title: 'Kortikal (Gyrus orbitofrontalis, G. cinguli anterior)',
              bullets: [
                'Reifung **ab dem 6. Monat bis in die Adoleszenz**',
                '**Regulation**, Impulskontrolle, Risiko-/Konfliktmanagement',
                'bewusstes, differenziertes Erleben',
                '**hohe Plastizität**',
              ],
            },
          ],
        },
        { t: 'p', text: 'Das Prinzip «erst subkortikal, später kortikal» bestätigt auch der Lohaus. (F. 9–10; LB S. 106)' },
      ],
    },
    {
      id: 'einzelne',
      title: 'Entwicklung einzelner Emotionen',
      blocks: [
        {
          t: 'p',
          text: '**Vorläuferemotionen** bei Neugeborenen: **Distress** (bei Mangel), Ekel, Erschrecken, Interesse, Wohlbehagen (Holodynski, 2006). Klar unterscheidbare Emotionen erst nach einigen Monaten. (F. 11; LB S. 190)',
        },
        {
          t: 'steps',
          items: [
            { title: 'Endogenes Lächeln (erste Wochen)', text: 'Reflexhaft, z. B. im Schlaf – nicht auf Personen bezogen.' },
            { title: 'Soziales Lächeln (6.–10. Woche)', text: 'Auf Gesichter und Personen, auch auf Unvertraute.' },
            { title: 'Selektives Lächeln (7–8 Monate)', text: 'Bevorzugt für vertraute Personen.' },
          ],
        },
        {
          t: 'list',
          title: 'Freude (F. 12; LB S. 190–191)',
          items: [
            'Freude an der **Kontrolle von Ereignissen** schon mit 2 Monaten (Schnur ziehen → Bilder) – Bewusstsein eigener Urheberschaft.',
            '2. Lebensjahr: Freude am **Austausch** positiver Affekte (andere zum Lachen bringen).',
          ],
        },
        {
          t: 'list',
          title: 'Angst (F. 13–14; LB S. 192–193)',
          items: [
            'Bis ca. 7 Monate kaum eindeutige Angst (eher Distress); dann **Fremdenangst**, mit 10–12 Monaten bei fast allen.',
            '8–12 Monate: **soziales Referenzieren**. Visuelle Klippe (Sorce et al., 1985): Mutter lächelt → viele krabbeln hinüber; Mutter zeigt Angst → kein Kind.',
          ],
        },
        {
          t: 'table',
          caption: 'Ängste im Altersverlauf (Schneider & Seehagen, 2013; F. 14)',
          head: ['Alter', 'Entwicklungstypische Ängste', 'Klinisch relevant'],
          rows: [
            ['0–2 J.', 'unbekannte Personen, Trennung', '–'],
            ['3–6 J.', 'Tiere, Dunkelheit, Geister, Verlorengehen', 'Tier-, Blutphobie, Trennungsangst'],
            ['7–12 J.', 'Einbrecher, Naturkatastrophen, schlechte Leistungen, Feuer, Unfall, Tod', 'Prüfungsangst, Schulphobie'],
            ['13–18 J.', 'sich blamieren, Ablehnung durch Peers, soziale Ängste', 'soziale Phobie'],
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Trends: von **Fantasiekreaturen zu realen Gefahren** (Fantasie und Realität werden ab dem konkret-operationalen Denken getrennt) und zu **Leistungs-, Bewertungs- und sozialen Ängsten** (Selbstwert ab Schulbeginn leistungsabhängig).',
        },
        {
          t: 'study',
          title: 'Ärger differenziert sich aus Distress',
          source: 'Holodynski, 2006',
          age: '0;1 · 0;4 · 0;7',
          method: 'Die Arme des Säuglings werden festgehalten (Blockade).',
          result: '0;1: undifferenzierter Distress, ungerichteter Blick. 0;4 und 0;7: klarer Ärgerausdruck, Blick auf die festhaltende Hand. 0;7 zusätzlich Hinwendung zur Mutter.',
          takeaway: 'Ärger entsteht erst, wenn die **Ziel-Mittel-Relation** erkannt wird (funktionalistisch). Die Hinwendung zur Mutter ist ein sozialer Hilfeappell = **erste Regulation**. (F. 15–16; LB S. 193–194)',
        },
        {
          t: 'list',
          title: 'Ärger im Verlauf (F. 15–17)',
          items: [
            'Auslöser: **Blockade der Zielerreichung**; Funktion: Aktivierung (Barriere beseitigen) und Warnung an andere.',
            '**2. Lebensjahr:** starke Zunahme («Trotzphase») – das Kind will seine Umgebung kontrollieren, Einschränkungen sind Blockaden.',
            '**Ab dem 3. Lebensjahr Abnahme:** Scham tritt auf, Regulationsstrategien entwickeln sich.',
          ],
        },
        {
          t: 'list',
          title: 'Selbstreferenzielle Emotionen (F. 18; LB S. 195–196)',
          items: [
            'Scham, Schuld, Stolz, Verlegenheit. Voraussetzungen (Lewis & Brooks-Gunn, 1979): **objektives Selbstbewusstsein** (sich als getrennt, beobachtet und bewertet erleben; ab **Mitte 2. Lj.**) und **Normbewusstsein**.',
            'Barrett et al. (1993): Puppenbein fällt ab → **Scham** (Vermeiden) bzw. **Schuld** (Wiedergutmachen).',
            '**Eifersucht:** erste Hinweise schon mit 6 Monaten (Mutter beschäftigt sich mit einer Babypuppe).',
          ],
        },
      ],
    },
    {
      id: 'temperament',
      title: 'Temperament',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Temperament',
              text: '**Disposition**, auf interne und externe Reize zu reagieren: stabile behaviorale und emotionale Reaktionen (Ausdauer, Intensität, Regelmässigkeit), **sehr früh** beobachtbar, stark genetisch (**40–60 %**; eineiige Zwillinge .70), subkortikal gesteuert. (F. 19; LB S. 196–197)',
            },
          ],
        },
        {
          t: 'p',
          text: 'Stabilste Komponente: **Verhaltenshemmung** (Unwohlsein in neuen Situationen). Hohe Hemmung mit 14 Monaten → später mehr Introversion, Ängstlichkeit, Depressivität (Tang et al., 2020). (F. 19)',
        },
        {
          t: 'p',
          text: '**Thomas & Chess (1977), New York Longitudinal Study** – 9 Dimensionen: Annäherung/Vermeidung, Anpassungsfähigkeit, sensorische Empfindlichkeit, Aktivität, Intensität, Stimmungslage, Ablenkbarkeit, Ausdauer, Regelmässigkeit (später 7; Rothbart & Bates: 6). (F. 20)',
        },
        {
          t: 'table',
          caption: 'Drei Temperamentstypen nach Thomas & Chess (F. 20–21; LB S. 198)',
          head: ['Typ', 'Merkmale'],
          rows: [
            ['**Einfach**', 'Annäherung, positive Anpassung und Stimmung, niedrige bis moderate Intensität, hohe Regelmässigkeit'],
            ['**Schwierig**', 'Vermeidung, negative Anpassung, hohe Aktivität, negative Stimmung, hohe Intensität, niedrige Regelmässigkeit'],
            ['**Langsam auftauend**', 'Vermeidung, negative Anpassung, niedrige Aktivität und Intensität'],
          ],
        },
        {
          t: 'list',
          items: [
            'Ca. **65 %** sind zuordenbar (davon die meisten «einfach»); **ein Drittel passt in keinen Typ**.',
            'Schwieriges Temperament (3/5 J.) hängt mit späterer Kriminalität und geringerer sozialer Kompetenz zusammen – **signifikant, aber klein**; mit dem Elternverhalten besser vorhersagbar.',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Passung (goodness of fit)',
              text: 'Probleme entstehen v. a. bei **fehlender Passung** zwischen Temperament des Kindes und Anforderungen/Verhalten der Umwelt. Ungünstig: Eltern unterstellen Absicht («könnte, will aber nicht») → strengere Erziehung (Dix, 1991). Information über Temperament verbessert die Beziehung. (F. 22; LB S. 199)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Schwieriges Temperament als Vorteil',
          text: 'Dürre in Kenia (De Vries, 1984): Alle Babys mit schwierigem Temperament überlebten, aber nur 2 der 10 einfachen – sie forderten Versorgung lauter ein. (F. 22)',
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Emotionsregulation',
      blocks: [
        {
          t: 'table',
          caption: 'Prozessmodell der Emotionsregulation (Gross, 2014): fünf Strategiefamilien (F. 24; LB S. 204–205)',
          head: ['Strategie', 'Ansatzpunkt', 'Beispiel'],
          rows: [
            ['**Situationsselektion**', 'Situation aufsuchen oder meiden', 'Hund aus dem Weg gehen'],
            ['**Situationsmodifikation**', 'Situation verändern', 'Licht anmachen bei Dunkelangst'],
            ['**Aufmerksamkeitslenkung**', 'fokussieren oder ablenken – wichtig bei **unbeeinflussbarer** Situation', 'beim Zahnarzt an die Decke schauen'],
            ['**Bewertungsänderung**', 'kognitive Neubewertung', '«Die Spritze hilft mir»'],
            ['**Reaktionsmodulation**', 'setzt **nach** Entstehen der Emotion an', 'sich Mut zusprechen, tief atmen'],
          ],
        },
        { t: 'widget', w: 'gross-modell' },
        {
          t: 'compare',
          items: [
            { title: 'Interpsychische Regulation', text: '**Andere** regulieren mit (z. B. Trösten durch die Bezugsperson). Dominiert im Säuglings- und Kleinkindalter.' },
            { title: 'Intrapsychische Regulation', text: 'Das Kind reguliert **selbstständig**. Nimmt mit dem Alter zu; beide bleiben lebenslang wichtig. (F. 25; LB S. 200)' },
          ],
        },
        {
          t: 'study',
          title: 'Marshmallow-Test (Belohnungsaufschub)',
          source: 'Mischel et al., 1989; Shoda et al., 1990; Watts et al., 2018',
          age: 'ca. 4 J.',
          method: 'Kinder wählen zwischen einer kleinen Belohnung sofort und einer grösseren nach Warten.',
          result: 'Grosse individuelle Unterschiede. Erfolgreich: **Ablenkung** (nicht hinschauen, verdecken) und **Selbstinstruktion**. Starker Aufschub mit 4 J. → später mehr Selbstkontrolle, Stressresistenz, Frustrationstoleranz.',
          takeaway: 'Die Replikation (Watts et al., 2018) fand **deutlich kleinere Effekte**, v. a. nach Kontrolle von SES, Anregung und Intelligenz. (F. 26–28; Folie 28 laut VL nicht prüfungsrelevant)',
        },
        {
          t: 'table',
          caption: 'Regulation über das Alter (F. 29–32; LB S. 201–206)',
          head: ['Alter', 'Kennzeichen'],
          rows: [
            [
              '**Säugling / Kleinkind**',
              'Interpsychisch dominiert; erste intrapsychische Formen: Blickabwenden (ab ca. 2 Mon.), Fingersaugen (nur bei geringer Belastung); 3–6 Mon. aktives Einfordern; ab 1 J. Annähern/Entfernen nach sozialem Referenzieren; ab ca. 18 Mon. Gefühle benennen',
            ],
            [
              '**Vorschulalter**',
              'Wechsel inter → intra; Regulation im Dienst eigener Ziele (Spielzeug anbieten statt entreissen); negative Folgen vorhersehen; Entkopplung von Erleben und Ausdruck bis zur bewussten Täuschung (Lügen ab ca. 4 J.)',
            ],
            [
              '**Schulalter**',
              'Situationsangepasst: kontrollierbar → **problemorientiert**, unkontrollierbar (Zahnarzt) → Ablenkung; mehr kognitive Strategien (Neubewertung); weniger vermeidend/aggressiv; Peers als Sozialisationsinstanz',
            ],
            [
              '**Jugendalter**',
              'Mehr Vielfalt und Flexibilität; Mädchen: soziale Unterstützung, eher internalisierend; Jungen: Vermeidung/Risikoverhalten, eher externalisierend',
            ],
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
          text: 'Alle Begriffe aus dem «Glossar zu Emotionsentwicklung», die oben noch nicht als Karteikarte vorkommen («Sozioökonomischer Status» steht im Kapitel Kognition II).',
        },
        {
          t: 'defs',
          items: [
            { term: 'Strukturalistischer Ansatz', text: 'Emotionstheorie: Es gibt universelle, angeborene **Basisemotionen** mit je eigenem Erleben, Physiologie und Gesichtsausdruck (Ekman, Izard). (F. 5; LB S. 186–187)' },
            { term: 'Funktionalistischer Ansatz', text: 'Emotionstheorie mit Fokus auf die **Funktion**: Ein Ereignis wird als ziel-/motivrelevant **bewertet** und verändert die Handlungsbereitschaft. Schwerpunkt Emotionsregulation. (F. 6–7; LB S. 188)' },
            { term: 'Soziokultureller Ansatz', text: 'Emotionstheorie: Emotionen entwickeln sich v. a. durch **Sozialisation**; die Kultur liefert Muster für Bewertung, Auslösung und Ausdruck. (F. 8; LB S. 189–190)' },
            { term: 'Universell', text: 'In **allen Kulturen** gleich vorkommend und erkannt – Annahme des strukturalistischen Ansatzes für Basisemotionen und ihren Gesichtsausdruck. (F. 5)' },
            { term: 'Basisemotionen', text: 'Angeborene, universelle Grundemotionen mit spezifischem Ausdrucksmuster. Ekman: **Freude, Überraschung, Ärger, Ekel, Furcht, Trauer** (+ Verachtung); Izard: 10. (F. 5; LB S. 187)' },
            { term: 'Sekundäre Emotionen', text: 'Emotionen, die als **Mischungen** aus Basisemotionen verstanden werden (z. B. Scham, Stolz, Eifersucht); entstehen später in der Entwicklung. (F. 5)' },
            { term: 'Limbisches System', text: 'Hirnstrukturen für Emotionen: **subkortikal** (Amygdala, Hypothalamus; ab Geburt, instinktiv, Temperament, wenig formbar) und **kortikal** (ab 6. Monat bis Adoleszenz; Regulation, plastisch). (F. 9–10)' },
            { term: 'Distress', text: 'Undifferenzierte **negative Erregung** bei Mangel/Unbehagen – Vorläuferemotion des Neugeborenen, aus der sich später Ärger, Trauer und Angst ausdifferenzieren. (F. 11, 15)' },
            { term: 'Endogenes Lächeln', text: 'Reflexhaftes, **nicht personenbezogenes** Lächeln in den ersten Lebenswochen (z. B. im Schlaf), von inneren Zuständen ausgelöst. (F. 12)' },
            { term: 'Soziales Lächeln', text: 'Lächeln als Reaktion auf **Gesichter/Personen** ab der **6.–10. Woche**, zunächst auch für Unvertraute; ab 7–8 Monaten selektiv für Vertraute. Fördert das Bonding. (F. 12)' },
            {
              term: 'Soziales Referenzieren',
              text: 'Das Kind nutzt den **Gefühlsausdruck der Bezugsperson**, um eine unklare Situation zu bewerten und sein Verhalten zu steuern (ab ca. 8–12 Mon.). Visuelle Klippe: Mutter lächelt → Kind krabbelt hinüber. (F. 13; LB S. 125, 192)',
            },
            {
              term: 'Selbstbewusste (selbstreferenzielle) Emotionen',
              text: 'Emotionen, die sich auf die **Bewertung des eigenen Selbst** beziehen: Scham, Schuld, Stolz, Verlegenheit. Voraussetzung: objektives Selbstbewusstsein (Mitte 2. Lj.) und Normbewusstsein. (F. 18; LB S. 195)',
            },
            {
              term: 'Genetische Determination',
              text: 'Ausmass, in dem ein Merkmal **durch die Gene festgelegt** ist. Beim Temperament ca. 40–60 % der Unterschiede genetisch – also stark, aber nicht vollständig determiniert. (F. 19)',
            },
            {
              term: 'Interpsychische Emotionsregulation',
              text: 'Emotionen werden **mit Hilfe anderer** reguliert (Trösten, Ablenken durch die Bezugsperson). Dominiert früh, bleibt aber lebenslang wichtig. (F. 25; LB S. 200)',
            },
            {
              term: 'Intrapsychische Emotionsregulation',
              text: 'Das Kind reguliert seine Emotionen **selbstständig** (Blick abwenden, Selbstinstruktion, Neubewertung). Entwicklungstrend: inter → intra. (F. 25; LB S. 200)',
            },
            {
              term: 'Belohnungsaufschub (delay of gratification)',
              text: 'Verzicht auf eine sofortige kleine zugunsten einer **späteren grösseren Belohnung** (Marshmallow-Test). Gelingt mit Ablenkung und Selbstinstruktion; sagt spätere Selbstkontrolle vorher, Effekte aber kleiner als angenommen. (F. 26–28; LB S. 202)',
            },
            {
              term: 'Problemorientierte Bewältigungsstrategien',
              text: 'Das Problem bzw. die **Situation selbst wird verändert** (z. B. Konflikt klären, Hilfe holen). Sinnvoll bei **kontrollierbaren** Situationen; nehmen im Schulalter zu. (F. 31; LB S. 205)',
            },
            {
              term: 'Indirekte Bewältigungsstrategien',
              text: 'Die Situation bleibt, verändert wird der **Umgang mit der Emotion** (Ablenkung, Neubewertung, Aufmerksamkeit umlenken). Sinnvoll bei **unkontrollierbaren** Situationen (Zahnarzt). (F. 31; LB S. 205)',
            },
          ],
        },
      ],
    },
  ],
};
