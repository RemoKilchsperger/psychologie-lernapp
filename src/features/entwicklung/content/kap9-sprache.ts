import type { Chapter } from '../model';

/** Quelle: Entwicklungspsychologie_Sprachentwicklung_Lernskript.pdf (Online-Lerneinheit) und Glossar zur Sprachentwicklung. */
export const kap9: Chapter = {
  id: 'sprache',
  nr: 9,
  short: 'Sprache',
  title: 'Sprachentwicklung',
  date: '',
  folien: 'Online-Lerneinheit · Präsentation Sprachentwicklung, F. 2–4',
  lohaus: 'Kap. 12 (alle), S. 211–226',
  color: '#0e9fb3',
  kern: [
    'Vier Komponenten: **Syntax** (Satzbau), **Semantik** (Bedeutung), **Pragmatik** (Gebrauch) und **Phonologie** (Lautsystem); dazu Prosodie und metalinguistisches Wissen.',
    'Säuglinge nehmen Laute **kategorial** wahr (Eimas et al., 1971: Saugrate, Voice Onset Time) und spezialisieren sich ab ca. 6 Monaten auf die Umgebungssprache.',
    'Wortlernen wird durch **Ganzheits-, Taxonomie- und Disjunktionsannahme** sowie soziale Hinweise erleichtert.',
    'Vom Plappern über die **holophrasische Phase** und den **Vokabelspurt** zur **telegrafischen Sprache**; typische Fehler: Überdehnung und Übergeneralisierung.',
    'Erwachsene unterstützen durch **geteilte Aufmerksamkeit, Ammensprache und Spracherweiterungen** (Scaffolding).',
  ],
  sections: [
    {
      id: 'komponenten',
      title: 'Komponenten der Sprache',
      blocks: [
        {
          t: 'table',
          caption: 'LB S. 212–213; Glossar zur Sprachentwicklung',
          head: ['Komponente', 'Worum es geht', 'Entwicklungsziel'],
          rows: [
            ['**Syntax**', 'Regeln, nach denen Wörter und Satzteile grammatisch angeordnet werden', 'Satzbau verstehen und selbst nutzen'],
            ['**Semantik**', 'Bedeutung von Wörtern und Sätzen', 'Bezeichnungen mit Inhalten verbinden, Bedeutungen differenzieren'],
            ['**Pragmatik**', 'Sprache als Mittel der Kommunikation einsetzen', 'So sprechen, dass das Gegenüber die Mitteilung versteht'],
            ['**Phonologie**', 'Lautsystem einer Sprache', 'Sprachlaute unterscheiden und produzieren'],
          ],
        },
        {
          t: 'p',
          text: 'Die Komponenten hängen zusammen, stellen aber unterschiedliche Anforderungen: Ein Kind kann ein Wort verstehen, obwohl ihm die Aussprache schwerfällt, oder einen grammatisch korrekten Satz bilden, der für das Gegenüber trotzdem unverständlich bleibt. (LB S. 212)',
        },
        {
          t: 'defs',
          items: [
            { term: 'Phonem / Morphem', text: '**Phonem** = kleinste lautliche Einheit im Sprachsystem. **Morphem** = kleinste **bedeutungstragende** Einheit: «Schirme» verbindet den Inhalt «Schirm» mit der Mehrzahlmarkierung «e». (LB S. 212)' },
          ],
        },
      ],
    },
    {
      id: 'gehirn',
      title: 'Gehirn und sensible Lernbedingungen',
      blocks: [
        {
          t: 'list',
          items: [
            'Sprachfunktionen liegen überwiegend in der **linken Hirnhälfte**: **Wernicke-Areal** v. a. Sprachverständnis, **Broca-Areal** v. a. Sprachproduktion – die Zuordnung ist aber **nicht vollständig eindeutig**. (LB S. 213)',
            'Die Spezialisierung beginnt früh. Nach frühen Schädigungen können andere Regionen Funktionen übernehmen (**neuronale Plastizität**).',
            '**Sensible Erwerbsperiode:** Sprachlernen gelingt früh besonders leicht; der Verlauf hängt von den Lerngelegenheiten ab (vgl. erfahrungserwartende Plastizität, Kapitel 2).',
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Fallbeispiel Genie (LB S. 213–214)',
          text: 'Nach extremer sprachlicher und sozialer Vernachlässigung bis 13½ Jahre blieb der Spracherwerb trotz Förderung eingeschränkt, besonders bei **Produktion und Syntax**. Wegen schwerer Misshandlung lässt sich der Verlauf aber **nicht allein** auf den späten Sprachbeginn zurückführen.',
        },
      ],
    },
    {
      id: 'wahrnehmung',
      title: 'Sprachwahrnehmung als Voraussetzung',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Kategoriale Wahrnehmung',
              text: 'Kontinuierliche Unterschiede der Lautbildung werden **nicht gleichmässig**, sondern in Kategorien wahrgenommen: bis zu einer Grenze dieselbe Lautkategorie, jenseits davon eine andere. (LB S. 215)',
            },
            {
              term: 'Voice Onset Time (VOT)',
              text: 'Zeit bis zum **Einsetzen der Stimmbandvibration** bei der Lautbildung; Unterscheidungsmerkmal etwa zwischen «ba» und «pa». Wird sie schrittweise verändert, kippt die Wahrnehmung an einer Grenze (ca. 30 ms) von «b» zu «p». (LB S. 215; Notiz)',
            },
          ],
        },
        {
          t: 'study',
          title: 'Saugrate als Messwert',
          source: 'Eimas et al., 1971',
          age: '1 und 4 Monate',
          method: 'Säuglinge hören wiederholt einen Laut, während sie an einem Schnuller saugen (Habituations-Dishabituations-Paradigma).',
          result: 'Mit Gewöhnung sinkt die Saugrate. Beim Wechsel in die **andere Lautkategorie** steigt sie wieder; bei einer Variation **innerhalb** derselben Kategorie bleibt die Reaktion aus.',
          takeaway: 'Säuglinge trennen Lautkategorien ähnlich wie Erwachsene. Beobachtet wird die Saugrate, die Aussage über die Lautkategorie ist eine **Deutung** – geprüft wird die Wahrnehmung, nicht die Aussprache. (LB S. 215)',
        },
        { t: 'widget', w: 'vot' },
        {
          t: 'list',
          title: 'Vom Laut zur erkennbaren Spracheinheit (LB S. 215–217)',
          items: [
            'Anfangs unterscheiden Säuglinge **mehr Lautkontraste** als später; ab ca. **6 Monaten** spezialisiert sich die Wahrnehmung auf die **Umgebungssprache** (Werker & Desjardins, 1995: 6–8 vs. 10–12 Monate) – vgl. perceptual narrowing.',
            '**Segmentierung:** Sechsmonatige erkennen «ba» auch in Kunstwörtern; Aslin et al. (1998): Säuglinge unterscheiden bekannte mehrsilbige Kunstwörter von neuen Silbenkombinationen, obwohl die Folge keine Wortpausen enthielt.',
            'Pausen und **Prosodie** liefern Hinweise auf Wortgrenzen. Wiedererkennbare Lautfolgen sind aber noch kein Beleg, dass das Kind die Bedeutung kennt.',
          ],
        },
      ],
    },
    {
      id: 'woerter',
      title: 'Wörter mit Bedeutungen verbinden',
      blocks: [
        {
          t: 'p',
          text: '**Kategorien und Bezeichnungen beeinflussen sich wechselseitig:** Schon vor den ersten Wörtern bilden Säuglinge Kategorien (Quinn & Eimas, 1996: Nach Gewöhnung an Katzenbilder schauen 3- bis 4-Monatige länger auf ein Hundebild). Umgekehrt macht ein neues Wort («Mandarine» statt «Orange») auf Unterschiede aufmerksam. (LB S. 217–218)',
        },
        {
          t: 'table',
          caption: 'Drei Vorannahmen erleichtern die Zuordnung neuer Wörter (LB S. 217–219)',
          head: ['Vorannahme', 'Wie das Kind ein neues Wort zunächst deutet', 'Beispiel'],
          rows: [
            ['**Ganzheitsannahme**', 'Die Bezeichnung gilt für das **ganze Objekt**', '«Elefant» bezieht sich auf das ganze Tier, nicht auf den Rüssel'],
            ['**Taxonomieannahme**', 'Die Bezeichnung gilt für **Dinge derselben Kategorie**', 'Auch andere Elefanten heissen so; der Wärter nicht'],
            ['**Disjunktionsannahme**', 'Ein bereits benanntes Objekt erhält nicht einfach einen **zweiten Namen**', 'Kennt das Kind «Elefant», kann «Rüssel» einen Teil bezeichnen'],
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Die Vorannahmen sind **Lernhilfen, keine ausnahmslosen Regeln**. Zusätzlich helfen **soziale Hinweise** (Zeigen, Blickrichtung) und der **sprachliche Kontext**: «Das ist ein Fess» klingt nach Objekt, «ein fesses Tier» nach Eigenschaft. Der **passive Wortschatz** ist grösser als der aktive.',
        },
      ],
    },
    {
      id: 'produktion',
      title: 'Gesten, erste Wörter, Wortschatz',
      blocks: [
        {
          t: 'p',
          text: '**Gesten** (Arme ausstrecken, Zeigen) ermöglichen frühe Verständigung. Einzelne Studien berichten günstige Effekte von Gestentrainings; **längerfristige Wirkungen auf Sprache und Kognition sind umstritten**. (LB S. 219)',
        },
        {
          t: 'steps',
          items: [
            { title: 'Gurren (ab ca. 2 Monaten)', text: 'Erste vokalähnliche Laute, noch ohne Silbenstruktur. (Zus. Levin)' },
            { title: 'Plappern (ca. 6–10 Monate)', text: 'Silben und Silbenfolgen; Lautgebung und Rhythmus nähern sich der Umgebungssprache an (De Boysson-Bardies et al., 1984: Erwachsene erkannten französisches Plappern 8-Monatiger überzufällig).' },
            { title: 'Holophrasische Phase (Ende 1./Beginn 2. Lj.)', text: 'Ein einzelnes Wort steht für eine umfassende Mitteilung («Milch!» = Wunsch oder «Milch verschüttet»).' },
            { title: 'Vokabelspurt (2. Hälfte 2. Lj.)', text: 'Rascher Wortschatzzuwachs; mit 20 Monaten im Mittel ca. 170 aktive Wörter, grosse individuelle Unterschiede; später ca. 9 neue Wörter pro Tag.' },
            { title: 'Telegrafische Sprache', text: 'Erste Wortkombinationen ohne Artikel und Hilfsverben («Hose nass»); die Wortfolge folgt bereits Regeln.' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Sprachliche Überdehnung', text: 'Ein Wort wird für **mehr Gegenstände** benutzt als in der Erwachsenensprache («Hase» auch für ein Meerschweinchen) – betrifft die **Wortbedeutung**.' },
            { title: 'Übergeneralisierung (von Regeln)', text: 'Eine gelernte **Regel** wird auch auf Ausnahmen angewandt («er gehte» statt «ging») – betrifft die **Grammatik**.' },
          ],
        },
        {
          t: 'p',
          text: '**Late talking:** weniger als 50 aktiv verwendete Wörter mit 24 Monaten – Risikohinweis, keine sichere Vorhersage späterer Schwierigkeiten. Der **phonologische Arbeitsspeicher** hält sprachliches Material vorübergehend verfügbar; Einschränkungen werden mit Sprachentwicklungsproblemen in Verbindung gebracht. (LB S. 220–221)',
        },
      ],
    },
    {
      id: 'unterstuetzung',
      title: 'Satzbau und sprachliche Unterstützung',
      blocks: [
        {
          t: 'list',
          items: [
            '**Geteilte Aufmerksamkeit:** Erwachsene folgen dem Blick des Kindes und benennen, was es betrachtet; später folgt das Kind dem Blick der Bezugsperson.',
            '**Ammensprache** passt Sprechweise, Betonung und Wiederholungen dem Entwicklungsstand an.',
            '**Spracherweiterungen:** Erwachsene greifen eine Kurzäusserung auf und geben sie vollständiger zurück («Milch drin» → «In der Tasse ist Milch drin»). Lohaus nennt angepasste Unterstützung auch **Scaffolding**. (LB S. 220–222)',
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Tiefenstruktur', text: 'Die **inhaltliche Bedeutung** eines Satzes.' },
            { title: 'Oberflächenstruktur', text: 'Die **tatsächlich formulierte** Satzgestalt. «Der Hund jagt den Jungen» und «Der Junge wird vom Hund gejagt» haben dieselbe Tiefenstruktur – ein Kind mit der Regel «Handelnde Person zuerst» versteht den Passivsatz falsch.' },
          ],
        },
        {
          t: 'p',
          text: '**Pragmatik:** Beim **egozentrischen Sprachgebrauch** spricht das Kind aus seiner eigenen Wissenslage heraus (zwei Kinder reden aneinander vorbei). Mit wachsender **Perspektivübernahme** richtet sich das Sprechen am Wissen des Gegenübers aus – Verbindung zu Egozentrismus (Piaget) und Theory of Mind. (LB S. 223)',
        },
      ],
    },
    {
      id: 'mehrsprachig',
      title: 'Zweisprachigkeit und Gehörlosigkeit',
      blocks: [
        {
          t: 'list',
          items: [
            'Kinder können **zwei Sprachsysteme parallel** erwerben und meist auseinanderhalten. Gelegentliches Nutzen eines Wortes der anderen Sprache ist eine Strategie bei Wortlücken, keine Verwirrung.',
            'Wortschatztests in **nur einer Sprache** unterschätzen bilinguale Kinder (weniger Lerngelegenheiten in dieser Sprache).',
            'Befunde zu stärkeren kognitiven und **metalinguistischen** Leistungen bilingualer Kinder – aber keine Garantie für jedes Kind. Entscheidend: regelmässige, passende Sprachmodelle.',
            '**Gehörlosigkeit:** Entscheidend ist, dass sprachliche Information **zugänglich** ist. Gebärdensprache wird weitgehend parallel zur Lautsprache erworben (frühes **Plappern mit Gebärden**); der frühe Beginn ist wichtig. (LB S. 224–225)',
          ],
        },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Nicht prüfungsrelevant',
          text: 'Kompensatorisches, präferenzielles, gestalterisches und kontextuelles **Code-Switching** (Unterarten des Sprachwechsels) sowie das Video «Babies – First Words».',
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
          text: 'Alle Begriffe aus dem «Glossar zur Sprachentwicklung» («Ammensprache» steht im Kapitel Motorik & Sensorik, «Neuroplastizität» im Kapitel Physische Entwicklung, «Scaffolding» und «Geteilte Aufmerksamkeit» im Kapitel Kognition II).',
        },
        {
          t: 'defs',
          items: [
            { term: 'Syntax', text: 'Regelsystem für den **grammatischen Aufbau** von Äusserungen (wie Wörter und Satzteile angeordnet werden). (LB S. 212)' },
            { term: 'Semantik', text: '**Bedeutung** von Wörtern und Sätzen. (LB S. 212)' },
            { term: 'Pragmatik', text: 'Wissen und Können für den **kommunikativen Gebrauch** von Sprache – so sprechen, dass das Gegenüber versteht. (LB S. 212)' },
            { term: 'Phonologie', text: '**Lautsystem** einer Sprache sowie die Unterscheidung und Produktion ihrer Sprachlaute. (LB S. 212)' },
            { term: 'Prosodie', text: '**Betonung, Rhythmus und Sprechmelodie**; hilft u. a., den Sprachstrom in Wörter zu gliedern (Segmentierung). (LB S. 217)' },
            { term: 'Metalinguistisches Wissen', text: 'Wissen **über Sprache** und ihren Gebrauch – implizit im Können oder explizit als Wissen über sprachliche Regeln (Regeln anwenden ≠ Regeln erklären). (LB S. 213)' },
            { term: 'Wernicke-Areal', text: 'Hirnareal (linke Hemisphäre), v. a. mit **Sprachverständnis** verbunden; die Funktionszuordnung ist nicht vollständig eindeutig. (LB S. 213)' },
            { term: 'Broca-Areal', text: 'Hirnareal (linke Hemisphäre), v. a. mit **Sprachproduktion** verbunden; ebenfalls keine ausschliessliche Zuordnung. (LB S. 213)' },
            { term: 'Ganzheitsannahme', text: 'Wortlern-Vorannahme: Eine neue Bezeichnung bezieht sich zunächst auf das **ganze Objekt** («Elefant» = ganzes Tier). (LB S. 218)' },
            { term: 'Taxonomieannahme', text: 'Wortlern-Vorannahme: Eine Bezeichnung gilt für **weitere Objekte derselben Kategorie** (auch andere Elefanten), nicht für thematisch Zugehöriges (Wärter). (LB S. 218)' },
            { term: 'Disjunktionsannahme', text: 'Wortlern-Vorannahme: Ein schon benanntes Objekt erhält nicht einfach einen **zweiten Namen** – ein neues Wort bezeichnet eher einen Teil oder eine Eigenschaft («Rüssel»). (LB S. 218)' },
            { term: 'Holophrasische Phase', text: 'Phase, in der **ein Wort für eine umfassende Mitteilung** steht («Milch!» als Wunsch); Bedeutung ergibt sich aus Situation und Gesten. Ende 1./Beginn 2. Lebensjahr. (LB S. 220)' },
            { term: 'Telegrafische Sprache', text: 'Verkürzte **Mehrwortäusserungen** ohne Artikel, Hilfsverben und Funktionswörter («Hose nass»); die Wortfolge folgt bereits Regeln der Umgebungssprache. (LB S. 221)' },
            { term: 'Sprachliche Überdehnung', text: 'Ein Wort wird auf **mehr Gegenstände** angewandt als in der Erwachsenensprache («Hase» auch für ein Meerschweinchen); Strategie zum Überbrücken von Wortlücken. (LB S. 220)' },
            { term: 'Vokabelspurt', text: '**Rasche Zunahme des aktiven Wortschatzes**, meist in der zweiten Hälfte des 2. Lebensjahres (mit 20 Monaten im Mittel ca. 170 Wörter). (LB S. 220)' },
            { term: 'Late talking', text: '**Weniger als 50** aktiv verwendete Wörter mit **24 Monaten**; Risikohinweis für spätere Schwierigkeiten, aber keine sichere Vorhersage. (LB S. 220)' },
            { term: 'Spracherweiterungen', text: 'Erwachsene greifen eine kindliche Äusserung auf und geben sie in **vollständigerer Form** zurück («Milch drin» → «In der Tasse ist Milch drin»). (LB S. 222)' },
            { term: 'Tiefenstruktur', text: 'Die **inhaltliche Bedeutung** eines Satzes – kann bei verschiedenen Formulierungen (aktiv/passiv) gleich sein. (LB S. 222)' },
            { term: 'Oberflächenstruktur', text: 'Die **tatsächlich formulierte** Satzgestalt; derselbe Inhalt kann aktiv oder passiv formuliert werden. (LB S. 222)' },
            { term: 'Egozentrischer Sprachgebrauch', text: 'Sprechen aus der **eigenen Wissenslage** heraus mit geringer Berücksichtigung der Perspektive des Gegenübers; Grenze der frühen Pragmatik. (LB S. 223)' },
            { term: 'Übergeneralisierung von Regeln', text: 'Eine gelernte **Grammatikregel** wird auch auf Ausnahmen angewandt («gehte» statt «ging») – zeigt, dass das Kind die Regel erkannt hat. (LB S. 221)' },
          ],
        },
      ],
    },
  ],
};
