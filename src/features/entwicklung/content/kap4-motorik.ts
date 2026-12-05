import type { Chapter } from '../model';

export const kap4: Chapter = {
  id: 'motorik',
  nr: 4,
  short: 'Motorik & Sensorik',
  title: 'Motorik- und Sensorikentwicklung',
  date: '15.10.',
  folien: 'Fol. 25–35',
  lohaus: 'Kap. 7 (alle)',
  color: '#c98500',
  kern: [
    'Motorik = **Reifung + Lernerfahrung** (+ Reflexe als Ausgangspunkt) – mit grosser normaler Variabilität und Kulturunterschieden.',
    'Methoden: **Präferenzparadigma** und Habituations-Dishabituations-Paradigma.',
    'Frühe visuelle Präferenzen (Kontraste, Gesichter), **perceptual narrowing**, Tiefenwahrnehmung (visuelle Klippe).',
    'Auditiv: Hören schon pränatal, Präferenz für die **Mutterstimme** und Muttersprache; intermodale Wahrnehmung ab Geburt.',
  ],
  sections: [
    {
      id: 'hinweis',
      title: 'Prüfungshinweis',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Keine genauen Altersangaben (Notiz; Fol. 27)',
          text: 'Wann ein Kind X kann, wird nicht genau geprüft – die Lehrbücher nennen unterschiedliche Spannen.',
        },
        {
          t: 'table',
          head: ['Meilenstein', 'Lohaus', 'Siegler', 'Berk'],
          rows: [
            ['Sitzen ohne Hilfe', '5–7 Mon.', '4.5–7.5 Mon.', '5–9 Mon.'],
            ['Alleine stehen', '12–14 Mon.', '9.5–13.5 Mon.', '9–16 Mon.'],
          ],
        },
      ],
    },
    {
      id: 'reflexe',
      title: 'Reflexe',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Reflexe',
              text: 'Angeborene, relativ starre motorische Reaktionsmuster, meist zum Selbstschutz, instinktiv bei passendem Reiz. (Fol. 25)',
            },
          ],
        },
        {
          t: 'table',
          caption: 'Neugeborenenreflexe (Fol. 25–26; VL-Zusammenfassung F. 3–5; LB S. 112–113)',
          head: ['Reflex', 'Auslöser', 'Reaktion'],
          rows: [
            ['**Saugreflex**', 'Berührung des **Mundes**', 'Saugen'],
            ['**Rooting-Reflex** (Suchreflex)', 'Berührung der **Wange**', 'Kopf zur Berührung drehen, Mund öffnen'],
            ['**Greifreflex**', 'Berührung der Handinnenfläche (auch Fusssohle)', 'Festes Umklammern, trägt das eigene Gewicht'],
            ['**Schreitreflex**', 'Aufrecht gehalten, Füsse auf einer Unterlage', 'Schreitbewegungen'],
            ['**Moro-/Schreckreflex**', 'Erschrecken', 'Arme nach aussen und wieder zusammen (vermutlich Anklammern); verschwindet spätestens nach 6 Monaten'],
            ['**Schwimmreflex**', 'Bauchlage im Wasser', 'Paddelbewegungen, Atem anhalten'],
          ],
        },
        {
          t: 'list',
          title: 'Verlauf (Fol. 26)',
          items: [
            'Mit Muskelkontrolle und Hirnreifung **verschwinden** viele Reflexe (z. B. Moro).',
            'Verschwinden sie nicht (oder fehlen sie) → **Hinweis auf neurologische Störung**.',
            'Manche **bleiben** (Rückziehreflex, Blinzeln).',
            'Reflexe sind **Ausgangspunkt** komplexer Motorik.',
          ],
        },
      ],
    },
    {
      id: 'motorik',
      title: 'Motorikentwicklung',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Einzelne Bewegungsabfolgen', text: 'werden erlernt' },
            { title: 'Koordination', text: 'der Abfolgen' },
            { title: 'Integration', text: 'in längere Verhaltensketten' },
            { title: 'Automatisierung', text: 'nimmt zu' },
            { title: 'Verfeinerung', text: 'durch Anpassung an spezifische Umgebungen' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Reifung', text: 'z. B. Myelinisierung' },
            { title: 'Lernerfahrung', text: 'z. B. Kulturunterschiede; blind geborene Kinder sind motorisch verzögert' },
            { title: 'Reflexe', text: 'bahnen manche Entwicklung' },
          ],
        },
        { t: 'figure', fig: 'gehen' },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Variabilität ist normal (Largo, 1999; Fol. 27)',
          text: '«Normale» Entwicklung verläuft unterschiedlich: **87 %** krabbeln im Vierfüsslergang vor dem Gehen, andere rutschen, rollen oder überspringen das Krabbeln.',
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Kultur (Fol. 28)',
          text: 'Nso (Kamerun) und Mali trainieren Säuglinge früh motorisch (z. B. Hängeübungen); westliche Mittelschichtmütter lehnen frühes Training eher ab → Kulturen unterscheiden sich darin, **wie sie Motorik fördern**.',
        },
      ],
    },
    {
      id: 'methoden',
      title: 'Untersuchungsmethoden der Wahrnehmung',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Präferenzparadigma',
              text: 'Zwei oder mehr Reize werden gleichzeitig dargeboten; aus der Reaktion (z. B. Blickdauer) wird auf eine Präferenz geschlossen. (Fol. 29)',
            },
            {
              term: 'Habituations-Dishabituations-Paradigma',
              text: 'Reiz bis zur Habituation, dann neuer Reiz; Dishabituation zeigt Unterscheidung (siehe Kapitel Lernen).',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Visuelles Auflösungsvermögen messen (Fol. 29)',
          text: 'Streifenmuster vs. graue Fläche. Ist die Auflösung zu gering, sehen beide grau aus → **keine Präferenz**. Sonst wird das gestreifte Muster länger betrachtet, weil **Kontraste präferiert** werden.',
        },
      ],
    },
    {
      id: 'visuell',
      title: 'Visuelle Wahrnehmung',
      blocks: [
        {
          t: 'list',
          title: 'Präferenzen Neugeborener (Fol. 30)',
          items: [
            'einfache vor komplexen Mustern',
            'symmetrische vor asymmetrischen',
            'äussere vor inneren Konturen',
            'kurvilineare vor geradlinigen',
            'bewegte vor unbewegten',
          ],
        },
        {
          t: 'list',
          title: 'Gesichter (Fol. 30)',
          items: [
            '**Gesichterpräferenz mit 2–3 Monaten** (auch wenn alle anderen Merkmale gleich sind)',
            'bevorzugt Gesichter des Geschlechts der **Hauptbezugsperson**',
            '0;3: längeres Betrachten bei stärkerem Lächeln',
            '0;4/0;6: Präferenz **Freude > Ärger > neutral**',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Perceptual narrowing (Wahrnehmungsverengung)',
              text: 'Mit 0;6 werden Affengesichter unterschieden, mit 0;9 nicht mehr. Weisse Babys unterscheiden mit 0;3 Gesichter innerhalb aller ethnischen Gruppen, mit 0;9 nur noch innerhalb weisser Gesichter. Präferenz der eigenen Ethnie mit 0;3, nicht bei Neugeborenen. (Fol. 31)',
            },
          ],
        },
        {
          t: 'list',
          title: 'Abtasten und Musterergänzung (Fol. 31–32)',
          items: [
            '**Abtasten:** anfangs unsystematisch, von äusseren Konturen zur Gesamtsicht.',
            '**Musterergänzung:** Integration von Elementen zu Gesamtmustern (virtuelles Quadrat).',
            'Bei verdecktem Stab ist **gemeinsame Bewegung** die zentrale Information.',
          ],
        },
        {
          t: 'list',
          title: 'Tiefenwahrnehmung (Fol. 32–33)',
          items: [
            '**Grössenkonstanz** schon früh nach der Geburt.',
            'Monokulares Kriterium **relative Grösse** ab ca. 0;6 (Greifen nach der längeren Seite eines Trapezfensters).',
            '**Visuelle Klippe** (Gibson & Walk, 1960): ca. 6 Monate alte Kinder krabbeln kaum über die tiefe Seite. **2–3 Monate:** Herzrate **sinkt** (Interesse); **9 Monate:** Herzrate **steigt** (Angst) → Tiefenangst ist **nicht angeboren**, sondern wird mit Krabbelerfahrung gelernt.',
            'Stereoskopisches Sehen ab ca. 8 Wochen; mit 5–6 Monaten sind fast alle Tiefencues verfügbar.',
            'Wann Tiefencues genutzt werden, hängt von **individueller Lernerfahrung** ab.',
          ],
        },
      ],
    },
    {
      id: 'auditiv',
      title: 'Auditive und intermodale Wahrnehmung',
      blocks: [
        {
          t: 'list',
          title: 'Auditive Wahrnehmung (Fol. 33)',
          items: [
            'Hören schon **pränatal** (letztes Drittel); Erwachsenenniveau erst mit **5;0–8;0**.',
            'Das leiseste wahrgenommene Geräusch des Neugeborenen ist ca. **4-mal lauter** als beim Erwachsenen.',
          ],
        },
        {
          t: 'list',
          title: 'Auditive Präferenzen – gemessen über die Saugfrequenz (Fol. 33)',
          items: [
            'Stimme der **Mutter** (nicht des Vaters)',
            'eigene **Muttersprache** (vermutlich pränatale Erfahrung)',
            '**Ammensprache**',
            'hohe Töne, komplexe Laute, bestimmte Rhythmen',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Intermodale Wahrnehmung',
              text: 'Verknüpfung von Informationen verschiedener Sinne. Grundsätzlich ab Geburt vorhanden, entwickelt sich mit Erfahrung weiter: Neugeborene wenden sich einer Lautquelle zu bzw. greifen danach. (Fol. 34)',
            },
            { term: 'Haptisch', text: 'Aktives Erfühlen durch Integration aller Hautsinne. (Fol. 34)' },
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Visuell-auditiv (Fol. 34–35)',
              bullets: [
                '5 Monate: Säuglinge schauen bei lauter werdendem Geräusch auf den sich **nähernden Zug** (ähnliche Befunde mit 4 Monaten)',
                '5–7 Monate: Beunruhigung bei **asynchroner** Mutterstimme',
              ],
            },
            {
              title: 'Visuell-haptisch (Fol. 34)',
              bullets: ['4 Monate alte Kinder erkennen **ertastete** Objekte visuell wieder'],
            },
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
          text: 'Alle Begriffe aus den Glossaren «Motorikentwicklung» und «Sensorikentwicklung», die oben noch nicht als Karteikarte vorkommen.',
        },
        {
          t: 'defs',
          items: [
            { term: 'Saugreflex', text: 'Berührung des **Mundes** → Saugen. (Rooting dagegen: Berührung der Wange.) (F. 3–5; LB S. 112)' },
            { term: 'Rooting-Reflex (Suchreflex)', text: 'Berührung der **Wange** → Kopf zur Berührung drehen und Mund öffnen; hilft, die Brust zu finden. (F. 3–5; LB S. 112)' },
            { term: 'Greifreflex', text: 'Berührung der Handinnenfläche (auch Fusssohle) → festes Umklammern, das das eigene Gewicht tragen kann; Ausgangspunkt für gezieltes Greifen. (F. 3–5)' },
            { term: 'Schreitreflex', text: 'Aufrecht gehaltenes Neugeborenes mit den Füssen auf einer Unterlage macht **Schreitbewegungen**. (F. 3–5)' },
            {
              term: 'Moro-Reflex (Schreckreflex)',
              text: 'Bei Erschrecken werden die Arme nach aussen und wieder zusammengeführt (vermutlich Anklammern). Verschwindet spätestens nach 6 Monaten – tritt er mit 9 Monaten noch auf → Hinweis auf **neurologische Störung**. (F. 3–5)',
            },
            { term: 'Grobmotorik', text: 'Bewegungen des **ganzen Körpers** bzw. grosser Muskelgruppen zur Fortbewegung und Haltung (Drehen, Krabbeln, Sitzen, Gehen). Nso-Kinder hatten mit 3 Monaten hier einen Vorsprung. (F. 7–11)' },
            { term: 'Feinmotorik', text: 'Präzise Bewegungen **kleiner Muskelgruppen**, v. a. der Hände (Greifen: Ganzhandgriff → Pinzettengriff). Kaum Kulturunterschiede (Nso vs. Deutschland). (F. 6, 11)' },
            {
              term: 'Visuelle Wahrnehmung',
              text: 'Sehen. Bei Geburt noch geringe Sehschärfe (volle Leistung erst in den ersten Lebensmonaten); frühe Präferenzen für einfache, symmetrische, kurvilineare, bewegte Muster und Gesichter. (F. 14–25; LB S. 116–124)',
            },
            {
              term: 'Auditive Wahrnehmung',
              text: 'Hören. Schon im letzten Schwangerschaftsdrittel möglich; Erwachsenenniveau erst mit 5–8 J. Präferenz für Mutterstimme, Muttersprache, Ammensprache. (F. 26–27; LB S. 125–126)',
            },
            {
              term: 'Wahrnehmungsdifferenzierung',
              text: 'Zunehmende Fähigkeit, Reize **feiner zu unterscheiden** (z. B. Gesichter, Laute). Gleichzeitig spezialisiert sich die Wahrnehmung auf das, womit das Kind Erfahrung hat → **perceptual narrowing** (Affengesichter, andere Ethnien, fremde Sprachlaute werden schlechter unterschieden). (F. 19; LB S. 119; eigene Zusammenfassung)',
            },
            {
              term: 'Musterergänzung',
              text: 'Säuglinge ergänzen einzelne Elemente zu einem **Gesamtmuster**: 0;3 «sehen» ein virtuelles Quadrat aus Pac-Man-Figuren (Ghim, 1990); 0;4 erwarten einen durchgehenden Stab hinter einem Quader (Kellman & Spelke, 1983) – gemeinsame Bewegung ist die zentrale Information. (F. 20–22; LB S. 119–120)',
            },
            {
              term: 'Grössenkonstanz',
              text: 'Ein Objekt wird als gleich gross wahrgenommen, obwohl sein Netzhautbild je nach Entfernung grösser/kleiner ist. Schon **sehr früh nach der Geburt** nachweisbar (Habituation; Slater et al., 1990). (F. 23; LB S. 120–121)',
            },
            {
              term: 'Tiefencues',
              text: 'Hinweisreize für räumliche Tiefe: binokular (stereoskopisches Sehen ab ca. 8 Wochen) und monokular (z. B. **relative Grösse**: ab ca. 0;6 greifen Säuglinge nach der scheinbar näheren, längeren Seite eines Trapezfensters). Nutzung hängt von Lernerfahrung ab. (F. 23–24; LB S. 121–123)',
            },
            {
              term: 'Visuelle Klippe',
              text: 'Glasplatte über einer «flachen» und einer «tiefen» Seite (Gibson & Walk, 1960). Krabbelnde Kinder (ca. 6 Monate) meiden die tiefe Seite; 2–3 Monate alte zeigen Interesse (Herzrate ↓), 9 Monate alte Angst (Herzrate ↑) → Tiefenangst wird **gelernt**. Auch genutzt für soziales Referenzieren. (F. 24–25; LB S. 123–124)',
            },
            {
              term: 'Ammensprache',
              text: 'An Säuglinge/Kleinkinder **angepasste Sprechweise**: höhere Stimme, übertriebene Intonation, vereinfachte Formen, Wiederholungen. Wird schon von Neugeborenen bevorzugt und erleichtert das Erkennen sprachlicher Elemente. (F. 27; LB S. 126, 220)',
            },
          ],
        },
      ],
    },
  ],
};
