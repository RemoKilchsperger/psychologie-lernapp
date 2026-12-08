import type { Chapter } from '../model';

export const kap3: Chapter = {
  id: 'untersuchungsarten',
  nr: 3,
  short: 'Untersuchungsarten',
  title: 'Untersuchungsarten und Validität',
  pages: 'S. 8–9',
  lit: 'F. 122–140 · LB Huber S. 69, 145–146',
  color: '#8b5cf6',
  kern: [
    '**Experiment** = systematische Variation der UV + Kontrolle von Störvariablen durch **Randomisierung** → prüft Ursache-Wirkung (F. 122).',
    '**Quasi-Experiment**: UV wird manipuliert, aber an natürlich bestehenden Gruppen – keine Randomisierung (F. 124).',
    '**Korrelative Studie**: Zusammenhang, wie er natürlich vorkommt – keine Kausalität. **Deskriptive Studie**: beschreibt, keine UV/AV (F. 127–128).',
    '**Interne Validität** = keine besseren Alternativerklärungen; **externe Validität** = Generalisierbarkeit. Zwischen beiden besteht ein **Trade-off** (F. 131–132).',
  ],
  sections: [
    {
      id: 'arten',
      title: 'Vier Untersuchungsarten',
      blocks: [
        {
          t: 'table',
          head: ['Art', 'Merkmale', 'Beispiel Gewalt-TV → Aggression'],
          rows: [
            ['**Experiment**', '(1) systematische Variation der UV + (2) Kontrolle von Störvariablen durch Randomisierung; prüft Ursache-Wirkung (F. 122)', 'Film gewalthaltig vs. gewaltfrei, Kinder zufällig zugeteilt (F. 123)'],
            ['**Quasi-Experiment**', 'UV manipuliert, aber natürlich bestehende Gruppen (keine Randomisierung) → kein eindeutiger Kausalnachweis (F. 124)', 'KiTa 1 sieht gewalthaltigen, KiTa 2 gewaltfreien Film (F. 125)'],
            ['**Korrelative Studie**', 'Zusammenhang zweier Variablen, wie sie natürlich vorkommen; keine Kausalität (Richtung unklar, Drittvariablen) (F. 127)', 'TV-Konsum erfragen und Aggression beobachten'],
            ['**Deskriptive Studie**', 'beschreibt Population/Stichprobe bzgl. Merkmalen; keine UV/AV (F. 128)', '59 % sagen Ja; *M* = 38.5 Jahre, *SD* = 15.8'],
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Experiment', text: 'Untersuchungsart mit (1) **systematischer Variation der UV** und (2) **Kontrolle von Störvariablen durch Randomisierung**; nur so sind Kausalschlüsse möglich (F. 122).' },
            { term: 'Quasi-Experiment', text: 'Die UV wird variiert, aber an **natürlich bestehenden Gruppen** (z. B. Schulklassen, KiTas) – keine Randomisierung → kein eindeutiger Kausalnachweis (F. 124).' },
            { term: 'Korrelative Studie', text: 'Untersucht den Zusammenhang zweier Variablen, wie sie natürlich vorkommen; keine Manipulation, keine Kausalaussage (F. 127).' },
            { term: 'Deskriptive Studie', text: 'Beschreibt eine Population oder Stichprobe bezüglich Merkmalen (Anteile, Mittelwerte); hat **keine UV und AV** (F. 128).' },
          ],
        },
        { t: 'callout', tone: 'pruefung', title: 'So bestimmst du die Untersuchungsart', text: ['Gibt es eine UV und AV? Nein → **deskriptiv**.', 'Wird die UV von der Forschung **gesetzt** (manipuliert)? Nein, nur gemessen/erfragt → **korrelativ**.', 'Werden die Personen **zufällig** den Bedingungen zugeteilt? Ja → **Experiment**; nein (ganze Klassen, KiTas, Abteilungen) → **Quasi-Experiment**.'] },
        { t: 'callout', tone: 'achtung', text: 'Merkmale wie Geschlecht, Alter oder Raucherstatus kann man **nicht zufällig zuteilen**. Vergleicht eine Studie nur solche Gruppen (UV durch Selektion), ist sie kein Experiment.' },
        { t: 'uebung', id: 'untersuchungsart' },
        { t: 'p', text: 'Huber: Nicht-experimentelle Forschung ist nötig, wenn Manipulation praktisch oder ethisch unmöglich ist; Experiment und Korrelationsforschung sind Partner (LB S. 69).' },
      ],
    },
    {
      id: 'validitaet',
      title: 'Interne und externe Validität',
      blocks: [
        { t: 'p', text: '**Validität** einer Studie = Gültigkeit bzw. Aussagekraft der Untersuchungsergebnisse; alles, was Zweifel weckt, ist ein *threat to validity* (F. 130). Abzugrenzen von der (Konstrukt-)Validität eines Messinstruments (F. 106). Huber nennt zusätzlich Konstruktvalidität und statistische Validität (LB S. 145–146).' },
        {
          t: 'defs',
          items: [
            { term: 'Interne Validität', text: 'Veränderungen der AV sind **eindeutig auf die UV** zurückzuführen; es gibt keine besseren Alternativerklärungen. Sinkt mit der Zahl plausibler Alternativerklärungen, steigt durch Kontrolle von Störvariablen (F. 131).' },
            { term: 'Externe Validität', text: 'Das Ergebnis ist auf **andere Personen, Situationen und Zeitpunkte generalisierbar**. Sinkt mit Unnatürlichkeit der Bedingungen und abnehmender Repräsentativität (F. 131).' },
            { term: 'Trade-off interne/externe Validität', text: 'Mehr interne Validität (Kontrolle, Labor) kann die externe senken und umgekehrt; der Zweck der Studie entscheidet (F. 132).' },
          ],
        },
        { t: 'callout', tone: 'beispiel', text: ['Prüfungsangst im Dezember vs. September gemessen → die Jahreszeit ist eine Alternativerklärung → **interne** Validität (F. 134).', 'Studie nur mit begabten 6-Jährigen → Generalisierung auf alle Kinder fraglich → **externe** Validität (F. 134).'] },
        { t: 'p', text: 'Drei Richtungen der Generalisierung: Stichprobe → Population; Studie → Alltag; Studie → andere Studie (Replikation) (F. 131).' },
        { t: 'uebung', id: 'validitaet' },
      ],
    },
    {
      id: 'typisch',
      title: 'Typische Validität der Untersuchungsarten',
      blocks: [
        {
          t: 'table',
          head: ['', 'interne Validität', 'externe Validität'],
          rows: [
            ['Experiment', 'hoch (Randomisierung)', 'relativ niedrig (künstliche Situation) (F. 136)'],
            ['Quasi-Experiment', 'geringer als Experiment, meist höher als nicht-experimentell', 'relativ hoch (natürliche Gruppen) (F. 137)'],
            ['Korrelativ', 'eher gering (Drittvariablen, keine Manipulation)', 'eher hoch (F. 139)'],
            ['Deskriptiv', 'nicht relevant (keine Kausalaussage)', 'eher hoch (F. 139)'],
            ['Labor / Feld', 'Labor relativ hoch', 'Feld relativ hoch (F. 138)'],
          ],
        },
        { t: 'figure', fig: 'design-setting' },
        { t: 'callout', tone: 'merke', text: 'Das sind **Tendenzen** – im Einzelfall muss jede Studie konkret geprüft werden (F. 140).' },
      ],
    },
  ],
};

export const kap4: Chapter = {
  id: 'design',
  nr: 4,
  short: 'Design Basics',
  title: 'Design Basics: Experiment, Randomisierung, Untersuchungsplan',
  pages: 'S. 9–10',
  lit: 'F. 146–163',
  color: '#f59e0b',
  kern: [
    'Kausalität braucht (1) **Kovarianz**, (2) **zeitliche Rangfolge**, (3) **keine plausiblen Alternativerklärungen** (F. 146).',
    '**Randomisierung** neutralisiert personenbezogene Störvariablen – auch unbekannte; Faustregel mind. **30 Personen pro Bedingung** (F. 151).',
    'Ein-Gruppen-Designs (X O, O X O) haben eine **geringe interne Validität**: externe zeitliche Einflüsse, Reifung, experimentelle Mortalität (F. 158–159).',
    'Eine **Kontrollgruppe** kontrolliert Zeit- und Reifungseinflüsse; übrig bleibt der **Selektionseffekt**, den die Randomisierung beseitigt (F. 160–161).',
  ],
  sections: [
    {
      id: 'kausalitaet',
      title: 'Experiment und Kausalität',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Kovarianz', text: 'Wenn X, dann Y; wenn nicht X, dann nicht Y (F. 146).' },
            { title: 'Zeitliche Rangfolge', text: 'Die Ursache geht der Wirkung voraus (F. 146).' },
            { title: 'Keine plausiblen Alternativerklärungen', text: 'Andere Ursachen sind ausgeschlossen (F. 146).' },
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Drittvariablenproblematik', text: 'Eine dritte Variable verursacht den Zusammenhang zweier Variablen (Sonne → Glacekonsum und Aggression) (F. 147).' },
            { term: 'Manipulation check', text: 'Prüft, ob die **Manipulation der UV** gewirkt hat (z. B. ob die «Stress»-Bedingung wirklich Stress auslöste) – nicht die Messgenauigkeit der AV (F. 154).' },
            { term: 'Störvariable (Design)', text: 'Alle Einflussgrössen auf die AV, die nicht erfasst werden; besonders problematisch, wenn sie mit der UV **kovariieren** (F. 149).' },
          ],
        },
        { t: 'figure', fig: 'drittvariable' },
        { t: 'figure', fig: 'alternativerklaerungen' },
        { t: 'p', text: 'Zentrale Begriffe des Experiments (F. 148–152): Kausalität (nicht jeder Zusammenhang ist kausal), Manipulation der UV (→ Bedingungen), Messung der AV, Kontrolle, Randomisierung, Vergleich der Gruppen.' },
      ],
    },
    {
      id: 'randomisierung',
      title: 'Randomisierung',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Randomisierung', text: '**Zufällige Zuordnung** von Personen zu Bedingungen; neutralisiert bei genügender Stichprobengrösse personenbezogene Störvariablen (statistischer Fehlerausgleich → äquivalente Gruppen) (F. 151).' },
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Vorteil', text: 'Die Störvariable muss **weder bekannt noch operationalisierbar** sein (F. 151).' },
            { title: 'Nachteil', text: 'Trotzdem sind ungleiche Gruppen möglich – besonders bei kleinen Gruppen → mind. **30 Personen pro Bedingung** (F. 151).' },
          ],
        },
        { t: 'uebung', id: 'randomisierung' },
      ],
    },
    {
      id: 'plan',
      title: 'Untersuchungsplan (Design)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Design (Untersuchungsplan)', text: 'Logischer Aufbau der Untersuchung im Hinblick auf die Hypothesenprüfung (wann, wo, wie, wie oft welche Indikatoren an welchen Objekten); bestimmt die Anfälligkeit für Alternativerklärungen → Ziel: möglichst viele ausschliessen (F. 155).' },
          ],
        },
        { t: 'p', text: 'Notation (nicht prüfungsrelevant) (F. 156): **O** = Messung, **X** = Treatment, **R** = randomisiert, **N** = nicht-äquivalente Gruppen; pro Zeile eine Gruppe, Zeit von links nach rechts.' },
        {
          t: 'compare',
          items: [
            { title: 'One-Shot Case Study', sub: 'X O', text: 'Kein Vergleich → kausal nicht interpretierbar (F. 158).' },
            { title: 'Ein-Gruppen-Pretest-Posttest', sub: 'O X O', text: 'Veränderung messbar, aber Ursache der Veränderung unklar (F. 158–159).' },
            { title: 'Zwei-/Mehr-Gruppen-Plan', sub: 'R O X O / R O O', text: 'Kontrollgruppe: Zeit- und Reifungseinflüsse wirken in beiden Gruppen; einziger Unterschied ist X (F. 160).' },
          ],
        },
        {
          t: 'defs',
          items: [
            { term: 'Externe zeitliche Einflüsse', text: 'Gefährdung im Ein-Gruppen-Pretest-Posttest-Design: andere Ereignisse zwischen Pre- und Posttest (z. B. erscheint während eines Führungskräftetrainings die Biografie einer Führungsperson) (F. 159).' },
            { term: 'Reifungsprozesse', text: 'Teilnehmende verändern sich unabhängig vom Treatment (Entwicklung, Erfahrung, Ermüdung) (F. 159).' },
            { term: 'Experimentelle Mortalität', text: 'Systematische Drop-outs: z. B. brechen Unzufriedene ab → der Posttest ist verzerrt (F. 159).' },
            { term: 'Selektionseffekt', text: '*Selection bias*: vorbestehende Unterschiede zwischen den Gruppen (auch in Zeiteinflüssen, Reifung, Drop-out-Raten). Bleibt im Zwei-Gruppen-Design als Gefährdung; durch Randomisierung fallen die meisten weg (F. 161).' },
          ],
        },
        {
          t: 'list',
          items: [
            '**Zwei-Gruppen-Plan**: UV mit 2 Stufen, eine AV; **Mehr-Gruppen-Plan**: UV mit >2 Stufen, eine AV. Echte Experimente haben immer ≥ 2 Gruppen (F. 160).',
          ],
        },
        {
          t: 'study',
          title: 'God Helmet',
          source: 'Persinger (1987) (F. 162–163)',
          method: 'Personen tragen einen Helm, der schwache Magnetfelder abgibt, und berichten danach über ihr Erleben (z. B. eine «Präsenz») [Ergänzung]. Alle tragen den Helm mit Strom – es gibt nur diese eine Gruppe.',
          result: 'Kein Experiment: Ein-Gruppen-Design, keine Kontrollgruppe, keine Randomisierung → interne Validität stark eingeschränkt (Erwartungen, Suggestion als Alternativerklärung).',
          takeaway: 'Verbesserung: **Kontrollgruppe mit Helm ohne Strom** und **randomisierte Zuteilung** (idealerweise blind).',
        },
        { t: 'uebung', id: 'design-gefahren' },
      ],
    },
  ],
};
