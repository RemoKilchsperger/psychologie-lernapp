import type { Chapter } from '../model';

export const kap7: Chapter = {
  id: 'stoervariablen',
  nr: 7,
  short: 'Störvariablen',
  title: 'Störvariablen und Kontrollmöglichkeiten',
  pages: 'S. 14–15',
  lit: 'F. 226–248 · LB Huber S. 103–108, 176–188',
  color: '#ef4444',
  kern: [
    'Störvariablen der internen Validität **kovariieren mit der UV** → mögliche Alternativerklärungen (F. 231, 248).',
    '**Untersuchungsbedingte** Störvariablen (Rahmenbedingungen, Versuchsleitung, Reihenfolge) kontrolliert man durch Ausschalten, Konstanthalten, Registrieren oder als weitere UV – **nicht** durch Randomisierung (F. 232).',
    '**Personengebundene** Störvariablen kontrolliert am besten die **Randomisierung**; daneben Konstanthalten und Parallelisieren (F. 241–243).',
    '**Ausbalancieren** kontrolliert Positionseffekte, aber **nicht Carry-over-Effekte** (F. 238).',
    '**Konfundierung**: Störvariable variiert systematisch mit der UV → das Experiment ist unbrauchbar (F. 244).',
  ],
  sections: [
    {
      id: 'untersuchungsbedingt',
      title: 'Untersuchungsbedingte Störvariablen',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Störvariable', text: 'Variable, die mit der UV kovariiert, korreliert oder statistisch assoziiert ist → mögliche Alternativerklärung; schon bei der Planung berücksichtigen (F. 226, 231, 248).' },
            { term: 'Untersuchungsbedingte Störvariable', text: 'Die Gruppen unterscheiden sich in **äusseren Rahmenbedingungen** der Durchführung (Raum, Tageszeit, Versuchsleitung, Reihenfolge). Nicht durch Randomisierung kontrollierbar (F. 232).' },
          ],
        },
        {
          t: 'table',
          head: ['Kontrolltechnik', 'Vorgehen', 'Beispiel'],
          rows: [
            ['**Ausschalten**', 'Störvariable beseitigen – radikalste Technik (LB S. 107)', 'schallisolierter Raum, kein Lärm'],
            ['**Konstanthalten**', 'in allen Gruppen gleich', 'gleicher Raum, gleiche Tageszeit, gleiche Instruktion'],
            ['**Registrieren**', 'v. a. im Feld: protokollieren und bei der Auswertung berücksichtigen', 'Wetter, Störungen notieren'],
            ['**Als weitere UV**', 'Störvariable systematisch variieren (= Kontrollvariable)', 'Tageszeit morgens vs. abends als zweiter Faktor'],
          ],
          caption: 'Alle Techniken setzen Kenntnis der Störvariable voraus (F. 232). Huber zusätzlich: Zufallsvariation (LB S. 108).',
        },
      ],
    },
    {
      id: 'sozial',
      title: 'Soziale Situation: Versuchsleitung und Versuchspersonen',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Versuchsleiter-Effekt', text: 'Eigenschaften der Versuchsleitung (Vl) wirken als Störvariable → Ausschalten, Konstanthalten, Zufallsvariation (F. 233).' },
            { term: 'Versuchsleiter-Erwartungseffekt', text: '**Rosenthal-Effekt**: Die Vl beeinflusst die Vpn unbeabsichtigt im Sinne der eigenen Erwartung. Voraussetzungen: Vl bildet Erwartung pro Vp – drückt sie im Verhalten aus – Vp liest daraus ab, was erwartet wird – Vp lässt sich beeinflussen (F. 233).' },
            { term: 'Doppelblindversuch', text: 'Weder Vp noch Vl kennen die Bedingung → kontrolliert Erwartungseffekte auf beiden Seiten (F. 235; LB S. 188).' },
            { term: 'Reaktivität', text: 'Natürliches Verhalten verändert sich, weil Vpn Erwartungen (Aufforderungsvariablen, soziale Erwünschtheit) und Motive (Kooperation, Bewertungsangst, Bedürfnis nach Anerkennung) haben (F. 236).' },
          ],
        },
        { t: 'figure', fig: 'rosenthal' },
        {
          t: 'study',
          title: 'Rattenexperiment',
          source: 'Rosenthal (F. 234; LB S. 180–182)',
          method: 'Identische Ratten werden zufällig verteilt. Versuchsleitende erhalten die Instruktion, sie arbeiteten mit «intelligenten» bzw. «dummen» Ratten.',
          result: 'Die «intelligenten» Ratten lernten besser. Sie wurden öfter angefasst, gestreichelt und geduldiger behandelt (LB S. 180–182).',
          takeaway: 'Erwartungen der Versuchsleitung verändern das Ergebnis → **Versuchsleiter-Erwartungseffekt**. Kontrolle: Standardisierung, Ausschalten oder Training der Vl, Manipulation der Erwartung, **Blind-/Doppelblindversuch** (F. 235).',
        },
      ],
    },
    {
      id: 'reihenfolge',
      title: 'Mehrere Bedingungen pro Person (Within-Designs)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Positionseffekt', text: 'Stellungs- oder Sequenzeffekt: Das Ergebnis hängt von der **Position** in der Reihenfolge ab (Ermüdung, Übung, Hunger) → Kontrolle durch **Ausbalancieren** der Reihenfolgen (F. 237–238).' },
            { term: 'Carry-over-Effekt', text: 'Übertragungseffekt: Eine frühere Bedingung beeinflusst eine spätere **inhaltlich** (oft asymmetrisch, LB S. 176). Ausbalancieren hilft **nicht** → Bedingungen umgestalten oder zurück zum Between-Design; evtl. viel Zeit dazwischen + vollständig ausbalancieren (F. 238).' },
            { term: 'Ausbalancieren', text: 'Die Reihenfolge der Bedingungen wird über die Vpn variiert (AB / BA), damit Positionseffekte sich ausgleichen (F. 238).' },
          ],
        },
        { t: 'p', text: 'Auch die Reihenfolge von Fragebogenfragen kann solche Effekte haben (F. 237).' },
      ],
    },
    {
      id: 'personengebunden',
      title: 'Personengebundene Störvariablen',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Personengebundene Störvariable', text: 'Die Gruppen unterscheiden sich in **Personenmerkmalen**, die mit der AV zusammenhängen (Intelligenz, Motivation, Vorwissen) (F. 241). Bezieht sich auf die **Vpn**, nicht auf die Vl.' },
            { term: 'Konstanthalten (Person)', text: 'Alle Vpn haben dieselbe Ausprägung (nur mittleres Alter, nur 1. Berufsjahr) → Ein-/Ausschlusskriterien nötig; **senkt die externe Validität** (F. 243, 247).' },
            { term: 'Parallelisieren', text: '*Matched Samples*: Störvariable messen, Paare mit ähnlichen Werten bilden, Paarlinge zufällig auf die Gruppen verteilen (F. 243; LB S. 103–106).' },
          ],
        },
        {
          t: 'list',
          title: 'Randomisierung – die beste Kontrolle (F. 241–242)',
          items: [
            'neutralisiert auch **unbekannte** Störvariablen',
            'Voraussetzung: Das Treatment kann von der Untersuchungsleitung **gesetzt** werden; mind. **30 Personen pro Bedingung**',
            'per Los, Münze, Würfel, Zufallszahlen – **keine «subjektive» Randomisierung** (die Vl «verteilt nach Gefühl»)',
          ],
        },
        { t: 'callout', tone: 'achtung', text: '«Personengebunden» meint die **Versuchspersonen**. Sympathie für die Versuchsleitung entsteht erst in der Situation → **untersuchungsbedingt** (F. 240).' },
        { t: 'uebung', id: 'stoervariablen' },
      ],
    },
    {
      id: 'konfundierung',
      title: 'Konfundierung und alternative Erklärung',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Konfundierung', text: 'Eine Störvariable variiert trotz Kontrolle **systematisch mit der UV** → das Ergebnis ist nicht eindeutig der UV zuzuschreiben; Experiment unbrauchbar → evtl. auf andere Untersuchungsart ausweichen (F. 244).' },
            { term: 'Alternative Erklärung', text: '«Dritte» Variable, die den Zusammenhang UV–AV (vollständig) erklärt und alle Vpn massgeblich betrifft. **Jede Konfundierung ist eine Alternativerklärung**; andere Störvariablen schwächen/verstärken nur (F. 245).' },
          ],
        },
        { t: 'callout', tone: 'beispiel', text: 'Die Placebo-Gruppe wird immer bei offenem Fenster getestet, die Medikamenten-Gruppe bei geschlossenem → Fenster und UV sind **konfundiert** (F. 68).' },
      ],
    },
  ],
};

export const kap8: Chapter = {
  id: 'ethik',
  nr: 8,
  short: 'Ethik',
  title: 'Ethik in der Forschung',
  pages: 'S. 15–16',
  lit: 'F. 250–277',
  color: '#64748b',
  kern: [
    '**Moral** = Werte und Normen; **Ethik** = kritische Reflexion moralischer Überzeugungen (F. 253).',
    'Historischer Hintergrund: NS-Medizinverbrechen → **Nürnberger Kodex** (1947); Tuskegee, Milgram, Stanford Prison, Little Albert (F. 255–259).',
    'Gegenüber Teilnehmenden: **Freiwilligkeit**, **informed consent**, Schutz **Vulnerabler**, **Vertraulichkeit/Datenschutz**, **Täuschung nur begründet + Debriefing**, **kein Schaden** (F. 264–272).',
    'Gegenüber der scientific community: **wissenschaftliche Integrität** – keine Fälschung, keine Plagiate, keine Salami-Taktik, Interessenkonflikte offenlegen (F. 273).',
  ],
  sections: [
    {
      id: 'grundlagen',
      title: 'Moral, Ethik und Geschichte',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Moral', text: 'Sittliche Werte (Ehrlichkeit) und Normen (Lügenverbot) mit allgemeiner Verbindlichkeit (F. 253).' },
            { term: 'Ethik', text: 'Kritische Reflexion moralischer Überzeugungen; betrifft den gesamten Forschungskreislauf (F. 250–253).' },
          ],
        },
        { t: 'figure', fig: 'ethik-zeitstrahl' },
        {
          t: 'list',
          items: [
            '**Nürnberger Ärzteprozess** (1946/47) zu NS-Medizinverbrechen (Fleckfieber-, Sulfonamid-, Unterdruck-/Unterkühlungsversuche) → **Nürnberger Kodex** (1947) (F. 255).',
            '**Tuskegee Syphilis Study** (1932–1972): 399 erkrankte + 201 gesunde afroamerikanische Männer; nicht informiert, Behandlung vorenthalten; >100 Tote, Angehörige angesteckt (F. 256).',
            '**Milgram** (1963): Gehorsam gegenüber Autorität; «Lehrer» bestraft «Schüler» (Mitarbeiter, nur hörbar) mit Schocks von 15–450 V; Vl drängt zum Weitermachen (F. 259).',
            '**Stanford Prison** (1971): genügte wissenschaftlichen Standards nicht; **Little Albert** (1920) (F. 258).',
            'Regelwerke: APA Ethics Code, SGP-Richtlinien (F. 261); **Humanforschungsgesetz** (Forschung zu Krankheiten und zu Aufbau/Funktion des Körpers inkl. psychischer Beeinträchtigungen; nicht: anonymisierte Daten/Material) → **Kantonale Ethikkommission** (F. 262).',
            'Institutionen formulieren Richtlinien, Individuen stellen ethisches Handeln sicher (F. 260).',
          ],
        },
      ],
    },
    {
      id: 'teilnehmende',
      title: 'Verantwortung gegenüber Teilnehmenden',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Freiwillige Teilnahme', text: 'Ablehnung ohne Nachteil; Offenlegung von Zielen, Anforderungen, Risiken; faire Kompensation; kein Ausnutzen bestimmter Gruppen (F. 264).' },
            { term: 'Informed consent', text: 'Informierte Zustimmung: schriftlich (manchmal mündlich), verständlich, Fragen möglich, Unterschrift, Kopie für die Vp. Video/Audio braucht Zusatz-Einverständnis; bei Täuschung nachträglich einholen (F. 265–266).' },
            { term: 'Vulnerable Personen', text: 'Personen in einer Krise, mit fehlenden Ressourcen, verminderter Entscheidungsfähigkeit oder Ausbeutungsgefahr – Kinder, Ältere, Personen mit psychischen Störungen, Armutsbetroffene, stigmatisierte Gruppen (F. 267).' },
            { term: 'Vertraulichkeit und Datenschutz', text: '*Confidentiality* (Verschwiegenheit) und *privacy* (Selbstbestimmung über Informationen, Recht auf Nichtwissen) → Anonymität bzw. Anonymisierung (F. 268).' },
            { term: 'Täuschung', text: 'Information zurückhalten oder falsch mitteilen – nur wenn die Bedeutung der Studie es rechtfertigt und **keine Alternative** besteht; besondere Vorsicht bei Rekrutierung, Consent, Aufklärung (F. 269).' },
            { term: 'Debriefing', text: 'Nachbesprechung: über die Forschung informieren; nach Täuschung behutsam aufklären (dass, wie, wozu), Notwendigkeit erklären, negative Folgen beseitigen; Recht, die Datenverwendung nachträglich abzulehnen (F. 270).' },
          ],
        },
        {
          t: 'list',
          title: 'Checkliste informed consent (F. 266)',
          items: [
            'Zweck; Ein-/Ausschlusskriterien; Ort, Dauer, Aufgaben',
            'Recht auf Ablehnung und Ausstieg **ohne Nachteil**',
            'Risiken; Nutzen; Vertraulichkeit + Grenzen; Datenverwendung',
            'Entschädigung (auch bei Abbruch); Kontakt',
            'bei Interventionsforschung: Gruppenzuteilung, Interventionen, Alternativen',
          ],
        },
        {
          t: 'list',
          items: [
            '**Kein Schaden** bzw. Minimierung (Schmerz, Angst, Hunger, Würdeverletzung) (F. 271).',
            'Weitere Überlegungen: Rechtfertigt die Qualität des Designs den Aufwand (Kosten–Nutzen)? Pre-Tests? Ist eine Bewilligung durch die Ethikkommission nötig? (F. 272).',
          ],
        },
      ],
    },
    {
      id: 'community',
      title: 'Verantwortung gegenüber der scientific community',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Wissenschaftliche Integrität', text: 'Nach APA Publication Manual: keine Datenfälschung; Fehler korrigieren; Daten weitergeben; keine Duplikate und keine **Salami-Taktik** (*piecemeal publication*); keine Plagiate/Selbstplagiate; rechtmässige Autorschaft; Interessenkonflikte offenlegen (F. 273).' },
          ],
        },
        { t: 'p', text: 'Die Richtlinien gelten auch für Lehre und Praxis; die SGP-Richtlinien gelten auch für Studierende (F. 274).' },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Übung Schlafentzug (F. 277)',
          text: [
            'verletzt **kein Schaden** (Folter, Persönlichkeitsveränderungen)',
            '**unnötige Täuschung** (angebliche Traumforschung) ohne Debriefing',
            '**Freiwilligkeit** (Druck durch drohende Entlassungen, Bonus) und **informed consent**',
            '**Anonymität** (Bonus erfordert Namen); evtl. Humanforschungsgesetz',
          ],
        },
        { t: 'uebung', id: 'ethik-fall' },
      ],
    },
  ],
};
