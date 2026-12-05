import type { Chapter } from '../model';

/*
 * Blöcke 10–12. Folienangaben hier innerhalb des jeweiligen Foliensatzes, z. B. (B10/F. 3) = Block 10, Folie 3.
 */

/* ═════════════════════════════ 10 Analytische Psychologie · Block 10 ═════════════════════════════ */

export const kap10: Chapter = {
  id: 'jung',
  nr: 10,
  short: 'Jung',
  title: 'Tiefenpsychologie (Teil 2): C. G. Jung und die Analytische Psychologie',
  period: '1907–1961',
  epochs: '6',
  block: 'Block 10',
  color: '#a21caf',
  kern: [
    'Auch die Abspaltungen von Freud – **Individualpsychologie** (Adler) und **Analytische Psychologie** (Jung) – hörten dem **individuellen Leiden** zu; das **Unbewusste** gilt als zentral für psychische Störungen. (B10/F. 10)',
    '**Bruch 1912** (*Wandlungen und Symbole der Libido*): Jung versteht die **Libido als allgemeine Lebenskraft**, nicht als sexuelle Energie. (B10/F. 3)',
    'Das Unbewusste hat zwei Schichten: **persönliches Unbewusstes** (Komplexe) und **kollektives Unbewusstes** (Archetypen). Zentrum der Psyche ist das **Selbst**, nicht das Ich. (B10/F. 4–7)',
  ],
  sections: [
    {
      id: 'jung',
      title: 'Carl Gustav Jung',
      blocks: [
        {
          t: 'person',
          name: 'Carl Gustav Jung',
          dates: '1875–1961',
          tag: 'Analytische Psychologie',
          items: [
            'Geboren in **Kesswil (TG)**, aufgewachsen in einem **Pfarrhaus**; Medizinstudium; Psychiater unter **Eugen Bleuler** am **Burghölzli** (Zürich). Bekannt durch seine **Wortassoziationsexperimente**, mit denen er gefühlsbetonte **Komplexe** aufspürte. (B10/F. 3)',
            '**1907** erste Begegnung mit Freud, der in ihm seinen «Kronprinzen» sah [Ergänzung]; **1909** gemeinsame Reise an die Clark University (USA); **1910** erster Präsident der **Internationalen Psychoanalytischen Vereinigung**. (B10/F. 3; LB S. 339)',
            '**1912** *Wandlungen und Symbole der Libido* → **Bruch** mit Freud; Jung nennt seine Richtung **Analytische Psychologie**. (B10/F. 3)',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Warum kam es zum Bruch? (Leitfrage)',
          text: [
            'Jung **lehnte Freuds Sexualtheorie ab**: Libido ist für ihn eine **allgemeine Lebenskraft**, nicht nur sexuelle Energie.',
            'Freud wiederum **störte Jungs Neigung zu Mystik und Religion**. Die Spannungen zeigten sich schon auf der gemeinsamen **USA-Reise 1909**. (B10/F. 3; LB S. 339)',
          ],
        },
      ],
    },
    {
      id: 'psyche',
      title: 'Jungs Modell der Psyche',
      blocks: [
        {
          t: 'p',
          text: 'Jung trennt das **Bewusste** als **Reich der Sprache** vom **Unbewussten** als **Reich der Bilder**. Daraus entsteht ein **«Kommunikationsproblem»**: Das Unbewusste spricht in Bildern und Symbolen (Träume, Mythen), die das sprachliche Bewusstsein erst übersetzen muss. (B10/F. 4; LB S. 330)',
        },
        { t: 'widget', w: 'jung-psyche' },
        {
          t: 'compare',
          items: [
            {
              title: 'Persönliches Unbewusstes',
              sub: 'individuell',
              bullets: [
                'Enthält **Verdrängtes** und Vergessenes aus dem eigenen Leben.',
                'Organisiert in **Komplexen** – gefühlsbetonten Vorstellungsgruppen (z. B. Autoritäts-, Mutterkomplex); **nicht alles ist sexuell**. (B10/F. 4)',
              ],
            },
            {
              title: 'Kollektives Unbewusstes',
              sub: 'allen Menschen gemeinsam',
              bullets: [
                '**Erbe der Menschheit**; enthält die **Archetypen** – Urbilder wie Vater, Mutter, Held, Selbst.',
                '**Mythen** gelten als dessen Projektion; **Mandalas** als Symbole der Ganzheit. (B10/F. 4, 7)',
              ],
            },
          ],
        },
        {
          t: 'list',
          items: [
            'Jeder **Komplex** hat einen **archetypischen Kern** – z. B. der persönliche Mutterkomplex um den Archetyp der **«Grossen Mutter»**. (Notiz)',
            'Zentrum der Psyche ist das **Selbst**, nicht das Ich. Über die **Ich-Selbst-Achse** wird das Selbst im Laufe des Lebens verwirklicht → **Individuation**. (Notiz)',
          ],
        },
        { t: 'figure', fig: 'jung-schichten' },
      ],
    },
    {
      id: 'libido-neurose',
      title: 'Libido, Neurose und Therapie',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Libido bei Freud', sub: 'Psychoanalyse', text: '**Sexuelle** Triebenergie – Grundtrieb und einzige Triebenergie (später + Todestrieb).' },
            { title: 'Libido bei Jung', sub: 'Analytische Psychologie', text: '**Allgemeine Lebenskraft / psychische Energie**, die sich in alle Richtungen (Arbeit, Kunst, Religion …) richten kann.' },
          ],
        },
        {
          t: 'p',
          text: '**Neurose nach Jung:** Ein **Komplex** zieht **zu viel Libido** an sich und wird **überwertig** – er beherrscht dann das Erleben und Verhalten. **Therapie:** Komplexe auflösen durch **Gespräch**, **aktive Imagination**, **Traumdeutung**, **Sandspiel** und **Malen**. (B10/F. 8)',
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Leitfrage: Trost am Meer',
          text: 'Eine Person zieht ans Meer und findet dort Trost. Das **Meer** gehört bei Jung zu den **Urbildern des Weiblich-Mütterlichen** (Reihe Nacht – Meer – Erde – … – eigene Mutter, B10/F. 6). Wer am Meer Trost findet, sucht nach Jung unbewusst die **Geborgenheit des Mutter-Archetyps** («Grosse Mutter»). [Ergänzung]',
        },
      ],
    },
    {
      id: 'weitere',
      title: 'Weitere tiefenpsychologische Richtungen',
      blocks: [
        {
          t: 'table',
          head: ['Richtung', 'Vertreter', 'Heutige Einordnung'],
          rows: [
            ['Daseinsanalyse', 'Ludwig **Binswanger**', 'eher humanistisch'],
            ['Transaktionsanalyse', 'Eric **Berne**', 'eher humanistisch'],
            ['Neopsychoanalyse', 'Karen **Horney**', 'psychodynamisch'],
          ],
          caption: '(B10/F. 9)',
        },
        {
          t: 'table',
          head: ['', 'Freud', 'Adler', 'Jung'],
          rows: [
            ['Richtung', 'Psychoanalyse', 'Individualpsychologie (1911/13)', 'Analytische Psychologie (1912)'],
            ['Grundenergie', 'Libido = **Sexualität** (+ Todestrieb)', 'Streben nach **Ausgleich** von Minderwertigkeit', 'Libido = **allgemeine Lebenskraft**'],
            ['Unbewusstes', 'Verdrängtes, Es', '(weniger zentral) Lebensplan oft unbewusst', '**persönlich** (Komplexe) + **kollektiv** (Archetypen)'],
            ['Neurose', 'unbewältigter Triebkonflikt', '**Überkompensation** ohne Gemeinschaftsgefühl', '**überwertiger Komplex**'],
            ['Setting', 'Couch, freies Assoziieren', 'Gespräch auf **Augenhöhe**', 'Gespräch, Imagination, Malen, Sandspiel'],
          ],
          caption: 'Die drei Hauptrichtungen der Tiefenpsychologie im Vergleich (Synthese aus B9/B10).',
        },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Analytische Psychologie', text: '**C. G. Jungs** tiefenpsychologische Richtung nach dem Bruch mit Freud (1912): persönliches und **kollektives Unbewusstes**, Komplexe, Archetypen, Individuation. (B10/F. 3–8)' },
            { term: 'Wortassoziationsexperiment', text: '**Jung** am Burghölzli: Versuchsperson antwortet auf Reizwörter; verzögerte oder auffällige Reaktionen verraten gefühlsbetonte **Komplexe**. (B10/F. 3)' },
            { term: 'Persönliches Unbewusstes', text: '**Jung:** individuelle Schicht des Unbewussten mit **Verdrängtem** und Vergessenem, organisiert in **Komplexen**. (B10/F. 4)' },
            { term: 'Kollektives Unbewusstes', text: '**Jung:** allen Menschen gemeinsame, vererbte Schicht des Unbewussten – **Erbe der Menschheit** mit den **Archetypen**; Mythen sind seine Projektion. (B10/F. 4, 6)' },
            { term: 'Komplex', text: '**Jung:** gefühlsbetonte Gruppe von Vorstellungen im persönlichen Unbewussten (z. B. Autoritäts-, Mutterkomplex) mit **archetypischem Kern**. Zieht ein Komplex zu viel Libido an sich, wird er **überwertig** → Neurose. (B10/F. 4, 8)' },
            { term: 'Archetyp', text: '**Jung:** **Urbild** im kollektiven Unbewussten (Vater, Mutter/«Grosse Mutter», Held, Selbst), das sich in Mythen, Träumen und Symbolen zeigt. (B10/F. 4, 7)' },
            { term: 'Selbst (Jung)', text: 'Zentrum und Ganzheit der Psyche – **nicht das Ich**. Symbol: **Mandala**. (B10/F. 5, 7)' },
            { term: 'Individuation', text: '**Jung:** lebenslanger Prozess der **Selbstwerdung** entlang der **Ich-Selbst-Achse** – Bewusstes und Unbewusstes werden integriert. (Notiz)' },
            { term: 'Libido (Jung)', text: '**Allgemeine Lebenskraft** (psychische Energie) – im Gegensatz zu Freuds sexueller Libido; Hauptgrund für den Bruch 1912. (B10/F. 3; LB S. 339)' },
            { term: 'Neurose (Jung)', text: 'Entsteht, wenn ein **Komplex zu viel Libido** bindet und **überwertig** wird. Therapie: Komplexe auflösen (Gespräch, aktive Imagination, Traumdeutung, Sandspiel, Malen). (B10/F. 8)' },
            { term: 'Aktive Imagination', text: 'Therapeutische Methode **Jungs**: innere Bilder im Wachzustand bewusst aufsteigen lassen und mit ihnen in Dialog treten – Zugang zum «Reich der Bilder». (B10/F. 8)' },
            { term: 'Reich der Sprache / Reich der Bilder', text: '**Jung:** Das **Bewusste** denkt in Sprache, das **Unbewusste** in Bildern → «Kommunikationsproblem» zwischen beiden. (B10/F. 4; LB S. 330)' },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 11 Psychologie im Nationalsozialismus · Block 11 ═════════════════════════════ */

export const kap11: Chapter = {
  id: 'ns',
  nr: 11,
  short: 'Nationalsozialismus',
  title: 'Psychologie im Nationalsozialismus',
  period: '1933–1945',
  epochs: '6',
  block: 'Block 11',
  color: '#57534e',
  kern: [
    'Psychologinnen und Psychologen waren teils **aktiv beteiligt**; es gab Verbindungen zwischen NS-Ideologie, Rassentheorie und Psychologie. Die **Psychiatrie** nahm eine **aktive Rolle** bei den Tötungsverbrechen ein. (B11/F. 8)',
    '**Rezession:** Vertreibung jüdischer Forschender (Berufsbeamtengesetz 1933), Verbot der **Psychoanalyse**. **Aufschwung:** **Wehrmachtspsychologie** (Eignungsdiagnostik) – die Wehrmacht war der grösste Arbeitgeber; 1941 Diplom. (B11/F. 3, 5)',
    '**Eugenik** wurde zu Zwangssterilisation (rund 350 000) und **«Euthanasie»** (mind. 296 000 Ermordete) ausgeweitet. Konsequenz heute: verbindliche **Berufsethik**. (B11/F. 7, 9)',
  ],
  sections: [
    {
      id: 'chronik',
      title: 'Chronik 1933–1945',
      blocks: [
        { t: 'widget', w: 'ns-chronik' },
        {
          t: 'p',
          text: 'Das Thema wird in vielen Büchern zur Psychologiegeschichte nur am Rande behandelt. Ergänzende Literatur: Wieser (2020), *Zur Geschichte der angewandten Psychologie in der «Ostmark»*. (Leitfragen B11)',
        },
      ],
    },
    {
      id: 'rezession',
      title: 'Rezession: Vertreibung und Verbot',
      blocks: [
        {
          t: 'list',
          items: [
            '**Gesetz zur Wiederherstellung des Berufsbeamtentums (1933):** Jüdische Wissenschaftlerinnen und Wissenschaftler verlieren ihre Stellen an den Universitäten → **Emigration** u. a. von **Freud** (1938, London), **Lewin**, **William Stern**, **Karl und Charlotte Bühler**. Die Deutsche Gesellschaft für Psychologie (**DGfP**) **protestierte nicht**. → Der Schwerpunkt der Psychologie verlagert sich in die **USA**. (B11/F. 3; LB S. 357 f.)',
            '**Psychoanalyse** als **«jüdische Wissenschaft»** verboten, Bücher bei der **Bücherverbrennung** verbrannt, Analytiker emigriert; das Berliner Psychoanalytische Institut wurde unter Ärzten als **«Göring-Institut»** (Deutsches Institut für psychologische Forschung und Psychotherapie, 1936) weitergeführt. (B11/F. 3; LB S. 422)',
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Der «berüchtigte» 13. Kongress (Leipzig 1933)',
          text: 'Statt Protest gab es am 13. Kongress der DGfP **Beifall für die neuen Machthaber**; jüdische Mitglieder wurden rasch **ausgeschlossen**. Felix Kruegers **Ganzheitspsychologie** (2. Leipziger Schule) stützte rassistisches Denken. (B11/F. 4; LB S. 357)',
        },
      ],
    },
    {
      id: 'aufschwung',
      title: 'Aufschwung: Wehrmachtspsychologie',
      blocks: [
        {
          t: 'list',
          items: [
            'Aufschwung erlebte die **Wehrmachtspsychologie**: **Eignungsdiagnostik** und **Personalauslese** (Offiziersbewerber, Spezialisten) – mehrere hundert Stellen in den 1930er-Jahren. Die **Wehrmacht** war der **grösste Arbeitgeber** für Psychologen; 1942 beschäftigte allein die Luftwaffe 150 Psychologen. (B11/F. 3, 5; LB S. 388 f.)',
            '**1941** tritt die **Diplom-Prüfungsordnung** in Kraft → Psychologie wird ein **eigener Studiengang**. 1942 wurde die Heerespsychologie aufgelöst. (B11/F. 3; LB S. 358)',
            'Geuter (1984): Die Professionalisierung lässt sich als «Geschichte von Vorankommen und Erfolgen» erzählen – gerade in dieser Zeit. **«Das Studium der Psychologie schützt nicht vor Unmenschlichkeit.»** (LB S. 357 f.)',
          ],
        },
      ],
    },
    {
      id: 'ostmark',
      title: 'Angewandte Psychologie in der «Ostmark» (Wieser, 2020)',
      blocks: [
        {
          t: 'list',
          items: [
            '**Eignungsdiagnostik** für Wehrmacht und **Zwangsarbeit** (ca. 13,5 Mio. Zwangsarbeitende im Reich).',
            '**Jugendstrafvollzug:** «Abhärtung durch Arbeit», **erbbiologische Bestandsaufnahme**.',
            '**«Am Spiegelgrund»** (Wien): Bei Kindern wurden **«anlagebedingte Asozialität»** und **«erbliche charakterliche Abartigkeit»** diagnostiziert – auffälliges Verhalten wurde als **vererbt** gedeutet. **Nicht berücksichtigt** wurden Umwelt und Lebensumstände (Armut, Familie, Heimaufenthalte, Krieg). (B11/F. 6)',
          ],
        },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Am wenigsten aufgearbeitet',
          text: 'Laut Vorlesung ist die Rolle der **angewandten Psychologie und Diagnostik** (Eignungsdiagnostik, Gutachten in Erziehungs- und Strafanstalten) bisher **am wenigsten aufgearbeitet** – deshalb die Studie von Wieser (2020). (B11/F. 6; Einordnung aus der Zusammenfassung, nicht ganz sicher)',
        },
      ],
    },
    {
      id: 'eugenik',
      title: 'Eugenik, Zwangssterilisation und «Euthanasie»',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Eugenik',
              text: 'Griech. **eugenes** = wohlgeboren; Begriff von **Francis Galton**: «Verbesserung» der Bevölkerung, indem **gesundes Erbgut gefördert** und «ungesundes» gemindert wird – ursprünglich mit Erziehung und Sozialpolitik. Die Nationalsozialisten weiteten sie zur **Zwangssterilisation** und zur **Ermordung** kranker Menschen aus. (B11/F. 7; LB S. 282–284)',
            },
          ],
        },
        {
          t: 'list',
          items: [
            '**Opfer der «Euthanasie»:** psychisch kranke sowie geistig und körperlich **behinderte Menschen** in Anstalten, **auch Kinder**, die als «erbkrank», unheilbar oder «lebensunwert» galten [Ergänzung] – **mindestens 296 000 Todesopfer**. (B11/F. 7)',
            '**Rund 350 000 Zwangssterilisationen.** Propaganda: «Erbkranker kostet 50 000 RM». (B11/F. 7)',
            'Zwangssterilisationen gab es schon **ab den 1880er-Jahren** – auch in der Schweiz (Bleuler, Burghölzli 1909; Kapitel 8).',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Konsequenz: Berufsethik (SGP)',
          text: 'Die Ethik-Richtlinien der Schweizerischen Gesellschaft für Psychologie betonen **Menschenrechte**, **Freiheit der Forschung**, **Grenzen von Wissen und Methoden**, **Berufsgeheimnis** sowie **Offenlegung und Kritikfähigkeit** des eigenen Vorgehens. (B11/F. 9)',
        },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Gesetz zur Wiederherstellung des Berufsbeamtentums', text: '**1933:** Jüdische (und politisch missliebige) Beamte, auch Professorinnen und Professoren, verlieren ihre Stellen → Emigration u. a. von Lewin, Stern, Karl und Charlotte Bühler. (B11/F. 3)' },
            { term: 'Göring-Institut', text: '**1936:** «Deutsches Institut für psychologische Forschung und Psychotherapie» in den Räumen des Berliner Psychoanalytischen Instituts – Psychotherapie unter NS-Kontrolle. (B11/F. 3; LB S. 422)' },
            { term: 'Wehrmachtspsychologie', text: '**Eignungsdiagnostik und Personalauslese** für die Wehrmacht – der grösste Bereich, in dem die Psychologie im NS einen **Aufschwung** erlebte. (B11/F. 5; LB S. 388 f.)' },
            { term: 'Diplom-Prüfungsordnung 1941', text: 'Erste Diplom-Prüfungsordnung für Psychologie → Psychologie wird **eigener Studiengang** (Professionalisierung im NS). (B11/F. 3; LB S. 358)' },
            { term: '13. Kongress der DGfP (1933)', text: '«Berüchtigt», weil er den neuen Machthabern **Beifall** spendete statt zu protestieren; jüdische Mitglieder wurden ausgeschlossen. (B11/F. 4; LB S. 357)' },
            { term: 'Ganzheitspsychologie (2. Leipziger Schule)', text: '**Felix Krueger:** ganzheitliche Psychologie in Leipzig, die sich in den Dienst der NS-Ideologie stellte und **rassistisches Denken** stützte. (B11/F. 4)' },
            { term: '«Am Spiegelgrund»', text: 'Wiener Jugendfürsorgeanstalt: Kinder wurden als «anlagebedingt asozial» oder «erblich charakterlich abartig» diagnostiziert – **Umwelt und Lebensumstände ignoriert**; Ort der Kinder-«Euthanasie». (B11/F. 6)' },
            { term: '«Euthanasie» (NS)', text: 'Beschönigender Begriff für die systematische **Ermordung** psychisch kranker und behinderter Menschen (mind. 296 000) – mit aktiver Beteiligung der **Psychiatrie**. (B11/F. 7–8)' },
            { term: 'Zwangssterilisation', text: 'Unfruchtbarmachung gegen den Willen der Betroffenen – im NS rund **350 000** Fälle; in Kliniken schon seit den **1880er-Jahren** (z. B. Burghölzli). (B11/F. 7; B8/F. 59)' },
            { term: 'Berufsethik (SGP)', text: 'Konsequenz aus der Geschichte: Menschenrechte, Freiheit der Forschung, Grenzen von Wissen und Methoden, Berufsgeheimnis, Offenlegung und Kritikfähigkeit. (B11/F. 9)' },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 12 Lernen und Entwicklung · Block 12 ═════════════════════════════ */

export const kap12: Chapter = {
  id: 'lernen',
  nr: 12,
  short: 'Lernen & Entwicklung',
  title: 'Psychologie des Lernens und der Entwicklung',
  period: 'um 1900–1974',
  epochs: '6 → 7',
  block: 'Block 12',
  color: '#ca8a04',
  kern: [
    'Der **Behaviorismus** (Pawlow, Thorndike, Watson, Skinner) untersucht nur **beobachtbares Verhalten** und legte die Grundlagen der heutigen **Verhaltenstherapie**. (B12/F. 18)',
    '**Klassisches Konditionieren:** Reiz → Reflex (Pawlow, «kleiner Albert»). **Operantes Konditionieren:** Verhalten → Konsequenz (Skinner). (B12/F. 4, 7, 9)',
    '**Charlotte Bühler** vertrat eine geisteswissenschaftliche Psychologie, dehnte die Entwicklungspsychologie auf die **ganze Lebensspanne** aus und gründete **1962** die **Humanistische Psychologie** mit. (B12/F. 15–18)',
  ],
  sections: [
    {
      id: 'reflexologie',
      title: 'Reflexologie (russische Schule) und Thorndike',
      blocks: [
        {
          t: 'p',
          text: 'Die Lerntheorien knüpfen an das **Assoziationsdenken** an (Hume, Kapitel 4): Verbindungen zwischen Reizen und Reaktionen werden durch **Erfahrung** geknüpft.',
        },
        {
          t: 'person',
          name: 'Iwan P. Pawlow',
          dates: '1849–1936',
          tag: 'klassisches Konditionieren',
          items: [
            'Physiologe; entdeckte bei Verdauungsversuchen mit Hunden, dass der **Speichel schon bei Geräuschen vor der Fütterung** floss → **«bedingter Reflex»**. (B12/F. 4; LB S. 313 f.)',
            '**Unbedingte Reflexe** sind angeboren (Futter → Speichel), **bedingte Reflexe** werden durch Kopplung **erworben** (Glocke → Speichel).',
          ],
        },
        { t: 'figure', fig: 'pawlow' },
        { t: 'widget', w: 'klassisch' },
        {
          t: 'compare',
          items: [
            { title: 'Wladimir M. Bechterew', sub: '1857–1927', text: 'Erforschte Nervensystem und Reflexe; führte erste **verhaltenstherapeutische Behandlungen** durch. (B12/F. 4)' },
            {
              title: 'Edward L. Thorndike',
              sub: '1874–1949',
              text: '**Lernen durch Versuch und Irrtum:** Katzen im **Problemkäfig** finden den Öffnungsmechanismus immer schneller → **Gesetz der Wirkung** (law of effect): Verhalten mit befriedigender Folge wird häufiger. (B12/F. 4; LB S. 317)',
            },
          ],
        },
      ],
    },
    {
      id: 'watson',
      title: 'Behaviorismus – John B. Watson',
      blocks: [
        {
          t: 'person',
          name: 'John B. Watson',
          dates: '1878–1958',
          tag: 'Begründer des Behaviorismus',
          items: [
            '**1908–1920** an der Johns Hopkins University; Programmschrift 1913 [Ergänzung], **1919** *Psychology from the Standpoint of a Behaviorist*. (B12/F. 5)',
            'Psychologie als **objektive Naturwissenschaft**: Ziel ist die **Vorhersage und Kontrolle von Verhalten**; **keine Introspektion**; **keine Trennlinie zwischen Mensch und Tier** → **Abkehr von Wundt und Freud**. (B12/F. 5)',
            'Modell: **Input (Reiz) → Black Box → Output (Reaktion)** – was im Inneren geschieht, wird nicht untersucht. (B12/F. 8)',
          ],
        },
        {
          t: 'callout',
          tone: 'zitat',
          title: 'Watson (1930)',
          text: '«Gebt mir ein Dutzend gesunder Kinder … und ich garantiere, dass ich jedes von ihnen zu einem Spezialisten nach meiner Wahl ausbilden kann …» → **extreme Umweltposition** in der Anlage-Umwelt-Frage; passte zum **Glauben an Chancengleichheit** und war in den USA beliebt. (B12/F. 6)',
        },
        {
          t: 'steps',
          items: [
            { title: 'Vorher (9 Monate)', text: 'Albert zeigt **keine Angst** vor einer weissen Ratte.' },
            { title: 'Konditionierung (11 Monate)', text: 'Jedes Mal, wenn Albert die Ratte berührt, wird hinter ihm mit einem **Hammer auf ein Stahlblech** geschlagen (Schreckreiz).' },
            { title: 'Nachher', text: 'Die **Ratte allein** löst Schreck und Weinen aus – Angst lässt sich **konditionieren**.' },
          ],
        },
        {
          t: 'p',
          text: '**«Kleiner Albert»** (Watson & Rayner, **1920**). **Kritik:** ethisch bedenklich (keine Rekonditionierung), die Reaktion selbst ist fraglich (Powell & Schmaltz, 2021). Gegenstück: **Mary Cover Jones (1923), «Peter»** – **Rekonditionierung**: Abbau einer bestehenden Angst vor Kaninchen. (B12/F. 7; LB S. 313)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Kleiner Hans vs. kleiner Albert',
          text: 'Beide haben Angst vor einem Tier. **Freud** (kleiner Hans, 1909): verschobene **Angst vor dem Vater** (Ödipuskonflikt). **Watson** (kleiner Albert, 1920): durch Kopplung mit einem Schreckreiz **konditionierte Reaktion**.',
        },
      ],
    },
    {
      id: 'skinner',
      title: 'Operantes Konditionieren – Burrhus F. Skinner',
      blocks: [
        {
          t: 'person',
          name: 'Burrhus F. Skinner',
          dates: '1904–1990',
          tag: 'operantes Konditionieren',
          items: [
            '**Harvard**; **Skinner-Box** mit Tauben und Ratten. **Operantes Verhalten** wird vom Organismus **selbst hervorgebracht** und durch seine **Konsequenzen** verstärkt oder geschwächt. (B12/F. 9; LB S. 317)',
            '**Klassisch:** Reiz → Reflex. **Operant:** Verhalten → Folge. (B12/F. 9)',
            '**Bekräftigungspläne:** unregelmässige Verstärkung macht Verhalten besonders **löschungsresistent**; **Shaping** = schrittweise Formung komplexen Verhaltens. (LB S. 318)',
            '**«Technologie des Verhaltens»** – mentale Erklärungen aufgeben (*Jenseits von Freiheit und Würde*, 1971); **Lernmaschinen** mit sofortiger Rückmeldung und eigenem Tempo (negative Schlagzeilen). (B12/F. 11–12)',
          ],
        },
        { t: 'widget', w: 'operant' },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Negative Verstärkung ≠ Bestrafung',
          text: '**«Negativ»** heisst **Wegnahme**, nicht «schlecht». Bei der **negativen Verstärkung** wird ein **unangenehmer** Reiz entfernt → das Verhalten **nimmt zu** (z. B. Gurt anlegen, damit das Piepen aufhört).',
        },
      ],
    },
    {
      id: 'vergleich',
      title: 'Psychoanalyse und Behaviorismus im Vergleich',
      blocks: [
        {
          t: 'table',
          head: ['', 'Psychoanalyse', 'Behaviorismus'],
          rows: [
            ['Anfänge', 'um 1900 (*Traumdeutung*)', 'um 1900 (Thorndike, Pawlow)'],
            ['Höhepunkt', '1920er/30er (eher Europa); USA: **«goldenes Zeitalter» 1945–1965**', '**1950er**'],
            ['Verbreitung', 'international (1909 Freud an der Clark University)', 'v. a. **USA**'],
            ['Kritik', 'ab Mitte 1960er: Wissenschaftlichkeit, Dauer, Kosten', 'Black Box, Menschenbild (Skinner)'],
            ['Menschenbild', 'triebgesteuert, nicht selbstbestimmt', 'durch die Umwelt kontrolliert'],
          ],
          caption: '(B12/F. 13–14; Zeile «Menschenbild» aus B1/F. 16)',
        },
      ],
    },
    {
      id: 'buehler',
      title: 'Entwicklungspsychologie – Charlotte Bühler',
      blocks: [
        {
          t: 'person',
          name: 'Charlotte Bühler',
          dates: '1893–1974',
          tag: 'Lebenslaufforschung · Humanistische Psychologie',
          items: [
            'Aus **Berlin**; Studium generale; Dissertation *Über Gedankenentstehung* (→ **Würzburger Schule**, Ehefrau von **Karl Bühler**). Am **Wiener Psychologischen Institut**: **24-Stunden-Dauerbeobachtungen** an Säuglingen, **Kleinkindertests** (Bühler & Hetzer, 1932); 1938 Emigration. (B12/F. 15)',
            '**Geisteswissenschaftliche** Ausrichtung (→ **Dilthey**): Material sind **Tagebücher Jugendlicher**, Briefe, Romane, Gedichte. (B12/F. 16–17)',
            '**Lebensspanne (1933):** Biografien nach **4 Dimensionen** ausgewertet – **Vitalität**, **Zielsetzung & Werte**, **Produktivität**, **soziale Stellung**; sie verlaufen unterschiedlich (Vitalität hat ihren Gipfel im **3. Jahrzehnt**). (LB S. 375 f.)',
            '**1962** Gründung der **Humanistischen Psychologie** (Bühler & Allen): Mensch als **intentionale, selbstbestimmte Ganzheit**. (B12/F. 17; B1/F. 16)',
          ],
        },
        { t: 'figure', fig: 'lebenslauf' },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Karl ≠ Charlotte Bühler',
          text: '**Karl Bühler:** Würzburger Schule, **Aha-Erlebnis**, Kontroverse mit Wundt (1908). **Charlotte Bühler:** Entwicklungspsychologie über die **Lebensspanne**, **Humanistische Psychologie** (1962), Menschenbild der Selbstverwirklichung.',
        },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            { term: 'Behaviorismus', text: 'Psychologie als **objektive Naturwissenschaft vom Verhalten** (Watson): nur Beobachtbares, keine Introspektion, Ziel Vorhersage und Kontrolle; Grundlage der **Verhaltenstherapie**. (B12/F. 5, 18)' },
            { term: 'Reflexologie', text: '**Russische Schule** (Pawlow, Bechterew): Verhalten wird über angeborene und erworbene **Reflexe** erklärt. (B12/F. 4)' },
            { term: 'Klassisches Konditionieren', text: '**Pawlow:** Ein neutraler Reiz (Glocke) wird mit einem **unbedingten Reiz** (Futter) gekoppelt, bis er allein die Reaktion (Speichel) auslöst → **bedingter Reflex**. Schema: Reiz → Reflex. (B12/F. 4; LB S. 313 f.)' },
            { term: 'Unbedingter vs. bedingter Reflex', text: '**Unbedingt** = angeboren (Futter → Speichel). **Bedingt** = durch Konditionierung erworben (Glocke → Speichel). (B12/F. 4)' },
            { term: 'Gesetz der Wirkung (law of effect)', text: '**Thorndike:** Verhalten, auf das eine **befriedigende Folge** folgt, wird wahrscheinlicher – gefunden mit Katzen im Problemkäfig (**Versuch und Irrtum**). (B12/F. 4; LB S. 317)' },
            { term: 'Black Box', text: '**Behaviorismus:** Das Innere des Organismus wird als nicht beobachtbare «Black Box» zwischen **Input** (Reiz) und **Output** (Reaktion) ausgeklammert. (B12/F. 8)' },
            { term: '«Kleiner Albert»', text: '**Watson & Rayner (1920):** Ein 11 Monate altes Kind lernt durch Kopplung einer weissen Ratte mit einem lauten Hammerschlag, **Angst** vor der Ratte zu haben. Ethisch bedenklich. (B12/F. 7)' },
            { term: 'Rekonditionierung', text: '**Mary Cover Jones (1923), «Peter»:** Eine bestehende Angst wird durch schrittweise Kopplung mit Angenehmem wieder **abgebaut** – frühe Verhaltenstherapie. (B12/F. 7)' },
            { term: 'Operantes Konditionieren', text: '**Skinner:** Verhalten wird durch seine **Konsequenzen** gesteuert – Verstärkung erhöht, Bestrafung senkt die Auftretenswahrscheinlichkeit. Schema: Verhalten → Folge. (B12/F. 9–10)' },
            { term: 'Positive Verstärkung', text: '**Angenehmer** Reiz wird **dargeboten** → Verhalten nimmt zu (z. B. Lob). (B12/F. 10)' },
            { term: 'Negative Verstärkung', text: '**Unangenehmer** Reiz wird **weggenommen** → Verhalten nimmt **zu** (z. B. Kopfschmerz verschwindet nach Tablette). Nicht mit Bestrafung verwechseln! (B12/F. 10)' },
            { term: 'Bestrafung 1. und 2. Art', text: '**1. Art:** unangenehmer Reiz wird **dargeboten**; **2. Art:** angenehmer Reiz wird **weggenommen** – beide senken das Verhalten. (B12/F. 10)' },
            { term: 'Skinner-Box', text: 'Versuchskäfig (Tauben, Ratten), in dem ein Tier durch ein Verhalten (Hebel drücken, Picken) Futter erhält – Standardapparatur des **operanten Konditionierens**. (B12/F. 9)' },
            { term: 'Shaping', text: '**Skinner:** schrittweise Formung eines komplexen Verhaltens durch Verstärkung immer besserer Annäherungen. (LB S. 318)' },
            { term: 'Bekräftigungspläne', text: '**Skinner:** Regeln, wann verstärkt wird (kontinuierlich, intermittierend); **unregelmässige** Verstärkung macht Verhalten besonders **löschungsresistent**. (LB S. 318)' },
            { term: 'Lebenslaufforschung (Bühler)', text: '**Charlotte Bühler (1933):** Biografien über die **ganze Lebensspanne** nach Vitalität, Zielsetzung & Werten, Produktivität und sozialer Stellung ausgewertet. (B12/F. 17; LB S. 375 f.)' },
            { term: 'Humanistische Psychologie', text: '**1962** gegründet (Charlotte Bühler & Allen): Mensch als **intentionale, selbstbestimmte Ganzheit**, Selbstverantwortung, Werte, **Selbstverwirklichung** – «dritte Kraft» neben Psychoanalyse und Behaviorismus [Ergänzung]. (B12/F. 17; B1/F. 16)' },
          ],
        },
      ],
    },
  ],
};
