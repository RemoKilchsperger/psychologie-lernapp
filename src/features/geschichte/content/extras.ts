import type { ChapterId, Leitfrage, Pitfall } from '../model';

/* ───────────── Stolperfallen & Verwechslungsgefahren (Zusammenfassung S. 12) ───────────── */

export const pitfalls: Pitfall[] = [
  {
    ch: 'antike',
    topic: 'Platon vs. Aristoteles',
    a: { label: 'Platon', text: '**dualistisch**, Idealismus; Teilseelen Begehren – Mut – Denken (**Unterleib / Brust / Kopf**).' },
    b: { label: 'Aristoteles', text: '**monistisch**, Erfahrung; Teilseelen vegetativ – animalisch – denkend (**Pflanze / Tier / Geist**).' },
    tipp: 'Das Mittelalter übernimmt beide: **Augustinus ↔ Platon**, **Thomas ↔ Aristoteles**.',
  },
  {
    ch: 'antike',
    topic: 'Hippokrates vs. Galen',
    a: { label: 'Hippokrates', text: 'Säfte → **Gesundheit/Krankheit** (Humoralpathologie).' },
    b: { label: 'Galen', text: 'Säfte → **Temperamente/Charakter** – ca. 500 Jahre später.' },
    tipp: 'Gleiche vier Säfte, aber Hippokrates erklärt Krankheit, Galen den Charakter.',
  },
  {
    ch: 'antike',
    topic: 'Theophrast vs. Galen',
    a: { label: 'Theophrast', text: '**30 Charakterbilder** aus **Verhaltensbeobachtung**.' },
    b: { label: 'Galen', text: '**4 Temperamente** aus **Körpersäften**.' },
    tipp: 'Theophrast = beobachten (Stereotype), Galen = Körper (materialistisch).',
  },
  {
    ch: 'neuzeit',
    topic: 'Induktion vs. Deduktion',
    a: { label: 'Induktion', text: '**Einzelnes → Allgemeines** (Empirismus, Bacon, Hume-Problem).' },
    b: { label: 'Deduktion', text: '**Allgemeines → Einzelnes** (Rationalismus, Descartes).' },
    tipp: '**In**duktion: von den Daten **hin**auf zur Theorie. **De**duktion: von der Theorie **her**ab.',
  },
  {
    ch: 'neuzeit',
    topic: 'Descartes = Materialist?',
    a: { label: 'Descartes', text: 'Nur bezüglich des **Körpers** mechanistisch (Reflexbogen); die **Seele bleibt eigene Substanz** (Dualismus).' },
    b: { label: 'La Mettrie', text: 'Ganz **materialistisch-monistisch**: auch die Seele hängt vom Körper ab.' },
    tipp: 'Notiz aus der Vorlesung: «Kann nicht einfach schubladisieren.»',
  },
  {
    ch: 'psychognostik',
    topic: 'Physiognomik / Phrenologie / Graphologie',
    a: { label: 'Physiognomik · Phrenologie', text: '**Gesicht/Körper** (della Porta, Lavater, Lombroso) · **Schädelform** (Gall).' },
    b: { label: 'Graphologie · Kritik', text: '**Handschrift** (Michon). Kritiker der Physiognomik: **Lichtenberg**.' },
    tipp: 'Gesicht → Physiognomik, Schädel → Phrenologie, Schrift → Graphologie.',
  },
  {
    ch: 'wissenschaft',
    topic: 'Weber vs. Fechner',
    a: { label: 'Weber', text: 'Konstantes Verhältnis **ΔR/R** (eben merkliche Differenz).' },
    b: { label: 'Fechner', text: 'Logarithmische Beziehung **E = K · ln R + C**, Begriff **Psychophysik**.' },
    tipp: 'Fechner erweitert Weber, weil die Weber-Konstante nur im mittleren Reizbereich gilt.',
  },
  {
    ch: 'wissenschaft',
    topic: 'Wundt-Daten',
    a: { label: 'Wundt', text: '**1874** Zürich → **1875** Leipzig → **1879** Labor/Institut → **1883** «Philosophische Studien».' },
    b: { label: 'Nicht verwechseln', text: '**1883 Hall-Labor** (USA) und **1875 James** (Harvard).' },
    tipp: '1879 = Gründungsjahr der modernen Psychologie.',
  },
  {
    ch: 'wissenschaft',
    topic: 'Verschmelzung vs. Komplikation',
    a: { label: 'Verschmelzung', text: '**Gleiches** Sinnesgebiet (Summ- + Glockenton).' },
    b: { label: 'Komplikation', text: '**Verschiedene** Sinnesgebiete (Glockenton + Stromstoss).' },
    tipp: 'Beides sind Formen der **Apperzeption** bei Wundt.',
  },
  {
    ch: 'schulen',
    topic: 'Leipzig vs. Würzburg',
    a: { label: 'Leipzig (Wundt)', text: 'Elemente, kontrollierte Selbstbeobachtung, Reaktionszeiten.' },
    b: { label: 'Würzburg (Külpe, Ach, Bühler)', text: 'Denken, «Ausfrage»-Selbstbeobachtung; Wundt nennt sie «**Scheinexperimente**» (1907), Bühler verteidigt (1908).' },
    tipp: 'Methodisch steht die heutige Forschung näher bei Wundt.',
  },
  {
    ch: 'schulen',
    topic: 'Ach vs. Bühler',
    a: { label: 'Narziss Ach', text: '**Determinierende Tendenz**.' },
    b: { label: 'Karl Bühler', text: '**Aha-Erlebnis**.' },
    tipp: 'Charlotte Bühler = Menschenbild Selbstverwirklichung (Block 1) – nicht Karl Bühler!',
  },
  {
    ch: 'wissenschaft',
    topic: 'nomothetisch vs. idiographisch',
    a: { label: 'nomothetisch', text: '**Gesetze** (Naturwissenschaft).' },
    b: { label: 'idiographisch', text: '**Einzelfall** (Geisteswissenschaft).' },
    tipp: '**Dilthey** prägte «Geisteswissenschaften», **Windelband** die beiden Begriffe.',
  },
  {
    ch: 'tiefen',
    topic: 'Freud «Entdecker des Unbewussten»?',
    a: { label: 'Nein', text: 'Vorläufer **Fechner, von Hartmann, Nietzsche**.' },
    b: { label: 'Auch beachten', text: 'Hypnose bei Hysterie: **Charcot**; Anna O. war **Breuers** Patientin.' },
    tipp: 'Freud machte das Unbewusste zum Zentrum von Theorie und Therapie – erfunden hat er den Begriff nicht.',
  },
  {
    ch: 'tiefen',
    topic: 'Freud vs. Adler',
    a: { label: 'Freud', text: '**Sexualität (Libido)** als einzige Triebenergie, später + Todestrieb.' },
    b: { label: 'Adler', text: '**Minderwertigkeit, Kompensation, Gemeinschaftsgefühl**, Lebensplan/-stil.' },
    tipp: 'Adler spaltete sich 1911 ab, weil er die zentrale Rolle der Sexualität bestritt.',
  },
  {
    ch: 'grundlagen',
    topic: 'Epochen 4 und 5',
    a: { label: 'Epoche 4', text: 'Ausdifferenzierung der Wissenschaften, **1600–1900**.' },
    b: { label: 'Epoche 5', text: 'Gründungsphase, **Ende 19. Jh.** – überlappt mit 4.' },
    tipp: '**1879** gehört zur **Gründungsphase** (Epoche 5).',
  },
  {
    ch: 'mittelalter',
    topic: 'Augustinus vs. Thomas',
    a: { label: 'Augustinus', text: 'knüpft an **Platon** an: Dualismus, **Introspektion** und Glaube, «Gottesstaat».' },
    b: { label: 'Thomas von Aquin', text: 'knüpft an **Aristoteles** an: **Scholastik**, Vernunft und Glaube verbinden.' },
    tipp: 'Alphabet hilft: **A**ugustinus kommt vor **T**homas – und Platon (Lehrer) vor Aristoteles (Schüler).',
  },
  {
    ch: 'antike',
    topic: 'Teilseelen nicht vertauschen',
    a: { label: 'Platon', text: '**begehrend / zielstrebig (Mut) / denkend** – Unterleib, Brust, Kopf; nur die denkende ist unsterblich.' },
    b: { label: 'Aristoteles', text: '**vegetativ / animalisch / denkend** – bilden eine Gesamtseele.' },
    tipp: 'Platon verortet im **Körper**, Aristoteles stuft nach **Lebewesen** (Pflanze, Tier, Mensch).',
  },
  {
    ch: 'psychiatrie',
    topic: 'Moralisches Regime vs. Zwangsmethoden',
    a: { label: 'Moralisches Regime (ab 1790)', text: '**Pinel**: Verständnis, Freundlichkeit, **Abbau von Zwang**.' },
    b: { label: 'Zwangsmethoden (19. Jh.)', text: '**Tranquillizer** (Zwangsstuhl), **Drehbett**, Isolierung – trotz moralischem Regime.' },
    tipp: 'Beides existierte im 19. Jh. nebeneinander – nicht als «Fortschritt in einer Linie» lesen.',
  },
  {
    ch: 'psychiatrie',
    topic: 'Lobotomie vs. EKT',
    a: { label: 'Lobotomie', text: '**1935**; Burghölzli 1946–1959: 162 Operierte.' },
    b: { label: 'EKT', text: '**1938**; ab 1960 durch Psychopharmaka verdrängt, um 2000 «Renaissance».' },
    tipp: 'Reihenfolge: **erst Lobotomie (1935), dann EKT (1938)** – beide zunächst breit ohne Einwilligung angewendet.',
  },
  {
    ch: 'jung',
    topic: 'Bruchjahre Adler vs. Jung',
    a: { label: 'Adler', text: '**1911** – bestreitet die zentrale Rolle der Sexualität.' },
    b: { label: 'Jung', text: '**1912** – «Wandlungen und Symbole der Libido»; Mystik/Religion.' },
    tipp: 'Institutionen: Mittwoch-Gesellschaft **1902** → Wiener Vereinigung **1908** → IPV **1910** → Brüche **1911/1912**.',
  },
  {
    ch: 'jung',
    topic: 'Libido bei Freud vs. Jung',
    a: { label: 'Freud', text: '**sexuelle** Triebenergie (einzige Triebenergie, später + Todestrieb).' },
    b: { label: 'Jung', text: '**allgemeine Lebenskraft** – psychische Energie überhaupt.' },
    tipp: 'Genau dieser Unterschied war ein Hauptgrund für den Bruch 1912.',
  },
  {
    ch: 'lernen',
    topic: 'Negative Verstärkung vs. Bestrafung',
    a: { label: 'Negative Verstärkung', text: '**Unangenehmes fällt weg** → Verhalten **nimmt zu**.' },
    b: { label: 'Bestrafung', text: 'Unangenehmes kommt dazu (1. Art) oder Angenehmes fällt weg (2. Art) → Verhalten **nimmt ab**.' },
    tipp: '«Negativ» heisst **wegnehmen**, nicht «schlecht». Verstärkung lässt Verhalten **immer** zunehmen.',
  },
  {
    ch: 'lernen',
    topic: 'Kleiner Hans vs. kleiner Albert',
    a: { label: 'Kleiner Hans (Freud, 1909)', text: 'Pferdephobie = verschobene **Angst vor dem Vater** (Ödipus).' },
    b: { label: 'Kleiner Albert (Watson & Rayner, 1920)', text: 'Angst vor der Ratte **konditioniert** durch einen Schreckreiz.' },
    tipp: 'Gleiches Phänomen (Tierangst beim Kind), zwei Paradigmen: Psychoanalyse vs. Behaviorismus.',
  },
  {
    ch: 'lernen',
    topic: 'Karl vs. Charlotte Bühler',
    a: { label: 'Karl Bühler', text: '**Würzburger Schule**, Aha-Erlebnis, Kontroverse mit Wundt (1907/08).' },
    b: { label: 'Charlotte Bühler', text: '**Entwicklungspsychologie** über die Lebensspanne, Humanistische Psychologie (1962).' },
    tipp: 'Ehepaar – beide in Wien, beide emigriert; nicht verwechseln.',
  },
];

/* ───────────── Widersprüche Folien ↔ Lehrbuch (Folienvariante gilt) ───────────── */

export const contradictions: { ch: ChapterId; topic: string; folie: string; lb: string }[] = [
  { ch: 'neuzeit', topic: 'Descartes', folie: '1596–1650', lb: '1596–1649 (S. 102)' },
  { ch: 'antike', topic: 'Hippokrates', folie: '460–370 v.d.Z.', lb: 'etwa 460–380 v. Chr. (S. 32)' },
  { ch: 'psychognostik', topic: 'Lavater, Physiognomische Fragmente', folie: '1772', lb: '1772 erste Schrift «Über Physiognomik», Fragmente ab 1775 (S. 141)' },
  { ch: 'wissenschaft', topic: '«Philosophische Studien»', folie: '1883', lb: 'LB-Tabelle 1881 (S. 226)' },
  {
    ch: 'wissenschaft',
    topic: '1879',
    folie: '«Gründung des ersten experimentalpsychologischen Instituts»',
    lb: '1879 Versuchszimmer, Institut im formellen Sinn 1883 (S. 226 f.)',
  },
  { ch: 'antike', topic: 'Aristoteles: Geist', folie: 'Seele und Körper untrennbar (monistisch)', lb: 'Ausnahme: der Geist sei vom Körper getrennt und unsterblich (S. 45)' },
  { ch: 'tiefen', topic: 'Kleiner Hans', folie: 'Fall Freuds', lb: 'Freud behandelte Hans nicht selbst, sondern über Aufzeichnungen des Vaters (S. 338)' },
  { ch: 'wissenschaft', topic: 'Fechner-Gesetz', folie: 'E = K · ln R + C', lb: 'γ = k (log β − log b) – gleiche Aussage, andere Notation (S. 214)' },
];

/* ───────────── Kontrollfragen der Zusammenfassung (S. 13) ───────────── */

export const controlQuestions: { ch: ChapterId[]; q: string; answer: string[] }[] = [
  {
    ch: ['grundlagen', 'antike', 'mittelalter', 'neuzeit', 'psychognostik', 'wissenschaft', 'tiefen'],
    q: 'Zeitliche Einordnung: Ordne chronologisch und nenne die Epoche nach Schmitthüsen & Krampen: Thomas von Aquin · Wundts Labor · Galen · Descartes · Lavaters Physiognomische Fragmente · Gründung der Mittwoch-Gesellschaft.',
    answer: [
      '**Galen** (ca. 129–199, Epoche 3)',
      '→ **Thomas von Aquin** (1225–1274, Epoche 3)',
      '→ **Descartes** (1596–1650, Epoche 4)',
      '→ **Lavater** (1772, Epoche 4)',
      '→ **Wundt** (1879, Epoche 5)',
      '→ **Mittwoch-Gesellschaft** (1902, Epoche 6)',
    ],
  },
  {
    ch: ['neuzeit', 'psychognostik', 'wissenschaft', 'tiefen', 'lernen'],
    q: 'Zeitliche Einordnung II: Ordne chronologisch und nenne die Epoche: Gründung der Mittwoch-Gesellschaft · Galls Phrenologie-Vortragsreise · Wundts Institut in Leipzig · Lavaters «Physiognomische Fragmente» · Watsons «kleiner Albert».',
    answer: [
      '**Lavater** (1772, Epoche 4)',
      '→ **Gall** (1805, Epoche 4)',
      '→ **Wundt** (1879, Epoche 5)',
      '→ **Mittwoch-Gesellschaft** (1902, Epoche 6)',
      '→ **kleiner Albert** (1920, Epoche 6)',
    ],
  },
  {
    ch: ['tiefen', 'lernen'],
    q: 'Wie würden Freud und Watson die Angst eines Kindes vor einem Tier jeweils erklären?',
    answer: [
      '**Freud** («kleiner Hans»): verschobene Angst vor dem Vater (Ödipuskonflikt).',
      '**Watson** («kleiner Albert»): durch Kopplung mit einem Schreckreiz **konditionierte** Reaktion.',
    ],
  },
  {
    ch: ['antike'],
    q: 'Erkläre den Unterschied zwischen Platons und Aristoteles’ Seelenlehre anhand der Begriffe dualistisch/monistisch und der Sehkraft-Analogie.',
    answer: [
      '**Platon (dualistisch):** Seele vom Körper getrennt, Denkseele unsterblich.',
      '**Aristoteles (monistisch):** Seele = Form/Zweck des Körpers, ohne Körper nicht existent – «Wäre das Auge ein Lebewesen, so wäre die Sehkraft seine Seele.»',
    ],
  },
  {
    ch: ['neuzeit'],
    q: 'Warum genügen viele bestätigende Beobachtungen nicht, um eine allgemeine Aussage zu beweisen? Nenne das Problem, seinen Urheber und Poppers Lösung.',
    answer: [
      '**Induktionsproblem** (Hume; Truthahn): Zeit & Vollständigkeit – man beobachtet nie alle Fälle.',
      '**Popper: Falsifikation** – ein Gegenbeispiel (schwarzer Schwan) widerlegt; Hypothesen müssen falsifizierbar sein.',
    ],
  },
  {
    ch: ['wissenschaft'],
    q: 'Eine Person nimmt bei 400 g erst ab 410 g einen Unterschied wahr. Ab welchem Gewicht bemerkt sie bei 800 g einen Unterschied, und welches Gesetz steckt dahinter?',
    answer: ['**820 g**', '**Weber-Gesetz:** ΔR/R = const. (hier 10/400 = 20/800 = **2,5 %**).'],
  },
  {
    ch: ['schulen'],
    q: 'Welche Kritik übte Wundt an der Würzburger Schule, und was sind nach Wundt die Anforderungen an ein Experiment?',
    answer: [
      'Wundt (1907): **«Scheinexperimente»**.',
      'Anforderungen: **genaue Bestimmung der Versuchsbedingungen**, **Erfassung der Reaktionen**, **beliebige Wiederholbarkeit**.',
    ],
  },
];

/* ───────────── Leitfragen (Blöcke 1–11 offiziell, Block 12 eigene Repetitionsfragen) ───────────── */

export const leitfragen: Leitfrage[] = [
  /* Block 1 */
  {
    ch: 'grundlagen',
    official: true,
    q: 'Was meinte Hermann Ebbinghaus mit der Aussage: «Die Psychologie hat eine lange Vergangenheit, doch nur eine kurze Geschichte»?',
    a: [
      'Psychologische Fragen (Was ist die Seele? Wie denken, fühlen, erkennen wir?) beschäftigen die Menschen **seit Beginn der Menschheit** – behandelt in Religion, Mythologie, Philosophie und Medizin (= lange Vergangenheit).',
      'Als eigenständige, empirisch-experimentelle Wissenschaft gibt es die Psychologie erst seit Ende des 19. Jh. (**Wundt, 1879**, Leipzig) (= kurze Geschichte).',
    ],
  },
  {
    ch: 'grundlagen',
    official: true,
    q: 'Was meinte Karl Popper mit der Scheinwerfertheorie bezüglich Geschichtsschreibung?',
    a: [
      'Geschichtsschreibung kann die Vergangenheit nie vollständig und neutral abbilden. Wie ein Scheinwerfer beleuchtet sie nur den Ausschnitt, auf den das **Interesse** gerichtet ist.',
      'Akzente und Bewertungen sind unvermeidbar, die Auswahl ist **subjektiv** – auch in dieser Vorlesung.',
    ],
  },
  {
    ch: 'grundlagen',
    official: true,
    q: 'Zu welchem Modell der Geschichtsphilosophie gehört die Aussage: «In der Geschichte ist alles neu und alt. Aber warum?»',
    a: [
      'Zum **Spiralmodell** (Wilhelm Schmidt-Biggemann; Einteilung nach Pongratz, 1984).',
      'Dieselben Grundfragen (Körper/Seele, Induktion/Deduktion, Glauben/Wissen, Objekt/Subjekt, Anlage/Umwelt, Wahrheit/Nutzen) kehren **auf neuer Stufe** wieder.',
      'Abgrenzung: **Kreismodell** = «Ewige Wiederkehr des Gleichen» (Nietzsche); **Halbkreismodell** = «Entstehen und Vergehen» (Vorsokratiker).',
    ],
  },
  {
    ch: 'grundlagen',
    official: true,
    q: 'Was gibt ein Paradigma vor, respektive in welchen Bereichen können sich Paradigmen unterscheiden?',
    a: [
      'Ein Paradigma ist ein **anerkanntes Orientierungsmodell** zur Problemlösung: Es legt fest, was als wissenschaftlich befriedigende Lösung gilt und welche Fragestellungen zulässig sind (Dorsch, 2025).',
      'Unterschiede bezüglich: **Bild vom Individuum/der Welt** · **grundlegender Theorien** · **Forschungsgegenstand/Fragestellungen** · **Forschungsmethoden** (Erhebung, Auswertung).',
      'In der Psychologie entsprechen Paradigmen oft den **Schulen**. Achtung: «experimentelles Paradigma» = Standard-Versuchsanordnung.',
    ],
  },
  {
    ch: 'grundlagen',
    official: true,
    q: 'Was wird unter Menschenbild verstanden?',
    a: [
      'Nach **Fahrenberg (2007)**: «Gesamtheit der Annahmen und Überzeugungen, was der Mensch von Natur aus ist, wie er in seinem sozialen und materiellen Umfeld lebt und welche Werte und Ziele sein Leben haben sollte».',
      'Früher entschieden Machtinstanzen (Kirche, Staat); heute keine Glaubensfrage mehr – Menschenbilder gelten als **Arbeitshypothesen**.',
    ],
  },
  {
    ch: 'grundlagen',
    official: true,
    q: 'Unterscheidet sich ein Menschenbild nur von Epoche zu Epoche, oder können in einer Epoche unterschiedliche Menschenbilder bestehen? Bringen Sie Beispiele.',
    a: [
      'Auch **innerhalb einer Epoche** bestehen verschiedene Menschenbilder, z. B. im 20. Jh.:',
      '**Freud:** triebgesteuert, nicht selbstbestimmt (psychischer Determinismus).',
      '**Skinner:** die kontrollierende Umwelt entscheidet, der «autonome Mensch» tritt zurück.',
      '**Charlotte Bühler:** selbstbestimmte Ganzheit, Selbstverwirklichung.',
    ],
  },

  /* Block 2 */
  {
    ch: 'antike',
    official: true,
    q: 'Wer war Platon?',
    a: [
      'Griechischer Philosoph (**427–347 v.d.Z.**), Schüler des Sokrates, gründete 385 v. Chr. die **Akademie**.',
      'Wichtigster Vertreter des **Idealismus** (Ideenlehre); **dualistische** Seelenlehre.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Was ist das Höhlengleichnis und was möchte es aussagen?',
    a: [
      'Menschen sitzen gefesselt in einer Höhle und sehen nur die **Schatten** der Gegenstände draussen, die sie für die Wirklichkeit halten.',
      'Aussage: Die erfahrbare Welt ist nur Schatten der idealen Welt; Wahrheit erfordert, über die Wirklichkeit hinaus in die **Welt der Ideen** vorzudringen – durch Denken, nicht durch die Sinne.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Was ist das Reich der Ideen?',
    a: [
      '**Ideenwelt** = Urbilder, unvergänglich und unveränderlich; **Körperwelt** = Abbilder, vergänglich und veränderlich.',
      'Gültigkeiten liegen *hinter* den Gegebenheiten; Erkenntnis entsteht durch **Denken/Wiedererinnerung** an die Ideen.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Welche drei Teilseelen unterscheidet Platon?',
    a: [
      '**Begehrende & versorgende Seele** (epithymetikon) – Unterleib.',
      '**Zielstrebige & entschlossene Seele** (thymoeides) – Brust.',
      '**Denkende Seele** (logistikon) – Kopf; unsterblich, hat Vorrang.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Mittels welcher Analogie werden die Seelen oft dargestellt (Stichwort: Wagen)?',
    a: [
      '**Wagengleichnis:** Die Seele ist ein geflügeltes Wagengespann. Ein Ross ist edel (zielstrebige Seele), das andere widerspenstig (begehrende Seele) – «von entgegengesetzter Zucht», deshalb ist die Lenkung schwierig.',
      'Der **Wagenlenker** ist die denkende Seele: Sie soll Begierde und Entschlüsse beherrschen.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Wer war Aristoteles?',
    a: [
      'Griechischer Philosoph (**384–322 v.d.Z.**), Lehrer an Platons Akademie, eigene Schule 335 v. Chr.',
      '**Erster Systematiker** (Logik & Analytik: Widerspruchsfreiheit). Betonte den **Einfluss der Umwelt**: «Nichts sei im Bewusstsein, was nicht zuvor in den Sinnen gewesen ist.» **Monistische** Seelenlehre.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Was versteht er unter «Zweckmässigkeit / Zielgerichtetheit der Seele»?',
    a: [
      'Die Seele ist **Zweckursache** (Entelechie, telos = Ziel): die Form/Gestalt des Körpers, die ihn auf seine Ziele ausrichtet.',
      'Parallele heute: **Aktualisierungs-/Selbstverwirklichungstendenz** der Humanistischen Psychologie.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Wie versteht er das Verhältnis von Leib und Seele, und welche Analogie verwendet er dafür (Stichwort: Sehkraft)?',
    a: [
      '**Monistisch:** Die Seele kann ohne Körper nicht bestehen.',
      '«Wäre das Auge ein Lebewesen, so wäre die **Sehkraft** seine Seele.» – Seele = Funktion des Körpers.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Welche Seelenteile unterscheidet Aristoteles?',
    a: [
      '**Vegetative Seele** (Pflanzenseele): Ernährung, Wachstum, Fortpflanzung.',
      '**Animalische Seele** (Tierseele): Begierden, Empfindungen, Fortbewegung.',
      '**Denkende Seele** (Geistseele): Logik – nur der Mensch. Die Teile sind verbunden und interagieren.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Was war das Ziel der Stoiker im Umgang mit Gefühlen und weshalb?',
    a: [
      'Gefühle und Begierden gelten als **Krankheiten der Seele**.',
      'Ziel: **Ataraxie** (Seelenruhe, Unerschütterlichkeit) bzw. **Apathie** (Freiheit von Leidenschaften) – am besten in einem geordneten Leben.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Was sah der Epikureismus in den Trieben und Gefühlen, und welche drei Formen der Begierde nannte Epikur?',
    a: [
      'Gefühle = **Kraftquellen des Lebens** und Grundlage des Glücks (Lust).',
      'Drei Begierden: **natürliche & notwendige** · **natürliche & nicht notwendige** · **eingebildete** – nur die erste verdient Befriedigung.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Weshalb riet Epikur zur Mässigung? Nennen Sie ein Beispiel, warum übersteigerter Genuss zu Unlust führen könnte.',
    a: ['Übersteigerter Genuss **kippt in Unlust** – Ziel ist dauerhafte Lust, nicht maximale.', 'Beispiel: Übelkeit nach Völlerei, Kater nach zu viel Alkohol.'],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Wie kam Theophrast zu seinen Charaktertypen?',
    a: [
      'Durch **Beobachtung des Verhaltens** mehrerer ähnlicher Personen → Typen.',
      '**30 Charakterbilder** (griech. charakter = eingeritztes Kennzeichen), z. B. der Schmeichler, der Geizige, der Verleumder – alle negativ, moralisch-erzieherischer Zweck.',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Wie hingen Säfte und Charakter zusammen? Welche wurden unterschieden (laut Galen, der auf Hippokrates aufbaute)?',
    a: [
      'Der **vorherrschende Saft** bestimmt das Verhalten → 4 Temperamente (materialistische Theorie); moderne Lesart: Aktivierung & Valenz.',
      '**Blut → Sanguiniker** (Aktivierung +, Valenz +) · **gelbe Galle → Choleriker** (Aktivierung +, Valenz −) · **schwarze Galle → Melancholiker** (Aktivierung −, Valenz −) · **Schleim → Phlegmatiker** (Aktivierung −, Valenz +).',
    ],
  },
  {
    ch: 'antike',
    official: true,
    q: 'Wer war Sokrates, was meint «Ich weiss, dass ich nichts weiss», und was ist die Mäeutik?',
    a: [
      'Athener Philosoph (**470–399 v.d.Z.**), «der sprechende Philosoph» (keine Schriften).',
      'Einsicht ins eigene **Nichtwissen** ist der Ausgangspunkt der Erkenntnis.',
      '**Mäeutik** («Hebammenkunst»): Durch Fragen wird Nichtwissen in Wissen verwandelt – kann **kognitive Dissonanz** auslösen.',
      'Zwei Schritte: **Elenktik** (Überführung des Nichtwissens) → **Protreptik** (Hinführung zur eigenen Einsicht); dazu die **sokratische Ironie**. (Zus. Levin)',
    ],
  },

  /* Block 3 */
  {
    ch: 'mittelalter',
    official: true,
    q: 'Durch was war die Auseinandersetzung mit der Seele im mittelalterlichen Europa hauptsächlich geprägt, und auf welchen Standpunkt stellten sich die Autoritäten bezüglich der Wissenschaft?',
    a: [
      'Durch das **Christentum** (religiöse Maximen, Bibelauslegung).',
      'Viele philosophische Richtungen wurden als **unchristlich abgelehnt**; übernommen wurden nur ausgewählte antike Lehren (Platon, Aristoteles), christlich umgedeutet.',
    ],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Wie und wo wurde Wissen im Mittelalter (in Europa) weitergegeben?',
    a: ['In **Klöstern** (Klosterschulen, später Dom- und Pfarrschulen).', 'Universitätsgründungen: **1088 Bologna**, 1365 Wien, 1460 Basel.'],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Warum war die islamische Welt wichtig für die Wissenschaft (allgemein, aber insbesondere auch in Europa)?',
    a: [
      'Weiterentwicklung griechischer und römischer Philosophie, **frei von christlichen Einschränkungen**; Bagdad unter al-Ma’mun: Rationalismus, Toleranz.',
      'Für Europa: **Bewahrung und Weitergabe antiken Wissens**.',
      '**Haus der Weisheit** in Bagdad: Übersetzung ins Arabische, Kommentare und Weiterentwicklung; **Averroes** kommentierte Aristoteles (→ Scholastik), **Alhazen** erneuerte die Optik experimentell. Über lateinische Übersetzungen kam das Wissen nach Europa zurück. (Zus. Levin)',
    ],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Wer war Augustinus, an welchen antiken Philosophen lehnte er sich an, und wie gelangt man laut ihm zu Erkenntnis?',
    a: [
      'Kirchenvater (**354–430**), Hauptarchitekt der frühen christlichen Philosophie («Über den Gottesstaat»).',
      'Anlehnung an **Platon**: Ablehnung des Körperlichen.',
      'Erkenntnis durch **Glauben** und **Selbsterfahrung/Introspektion** (göttliche Erleuchtung; Gedächtnis als «weite Paläste»).',
    ],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Was war Hildegard von Bingens Quelle der Erkenntnis, und wofür ist sie besonders bekannt?',
    a: ['Quelle: **Visionen**.', 'Bekannt für **Heilkunde** (z. B. Zitronenblätter in Wein gegen Fieber).'],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Wer war Thomas von Aquin, und was wird unter Scholastik verstanden?',
    a: [
      'Theologe (**1225–1274**), bedeutendster Vertreter der Scholastik; übernimmt die **aristotelische** Seelenlehre.',
      '**Scholastik:** mittelalterliche Schulphilosophie – Glaubenssätze mit antiker (aristotelischer) Logik begründen; christliche Weisheit vollendet sich in der Verbindung von **Glauben und Wissen**.',
    ],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Was könnte unter «Immunisierung/Stärkung der christlichen Lehre durch antike Philosophen» gemeint sein?',
    a: ['Antike Autoritäten (v. a. Aristoteles) **stützen** die christliche Lehre: logisch begründete Glaubenssätze sind schwerer angreifbar – sie werden gegen Kritik «immun».'],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Für was könnte das Zitat von Aquin stehen: «Die Seele verhält sich zum Leib, wie der Schiffer zu seinem Boot, wie der Mensch zu seiner Kleidung»?',
    a: [
      'Beispiel für den **Übertrag aristotelischer Logik**: Die Seele lenkt/nutzt den Körper, bleibt aber **von ihm unterscheidbar**.',
      'So bleibt die christliche Unsterblichkeit der Seele gewahrt, obwohl die aristotelische Seelenlehre übernommen wird.',
    ],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Was für eine Haltung vertrat Montaigne bezüglich des Erlangens von Wissen?',
    a: ['**Skepsis** – «Ich enthalte mich»: genau beobachten, präzise beschreiben, Urteil zurückhalten. «Besser unentschieden bleiben, als einem Prinzip verfallen, auch nicht dem meinen.»'],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Welche Weltanschauung wird Montaigne zugeschrieben, und inwiefern hat diese in der heutigen Psychotherapie Einzug gefunden?',
    a: [
      '**Kognitiver Konstruktivismus:** «Wären aber die Dinge wirklich das, für was wir sie halten, so müssten alle Menschen sie gleich empfinden.»',
      'Psychotherapie: In kognitiven Ansätzen lösen **Bewertungen** statt der Dinge selbst Gefühle aus – diese Bewertungen werden bearbeitet.',
    ],
  },
  {
    ch: 'mittelalter',
    official: true,
    q: 'Was für ein Phänomen nutzte Montaigne, um einem Freund bezüglich der Impotenz zu helfen?',
    a: ['Die **Einbildung/Suggestion** – ein Placebo-artiger «Talisman».'],
  },

  /* Block 4 */
  {
    ch: 'neuzeit',
    official: true,
    q: 'Was meint «Ich denke, also bin ich»? Wie kam Descartes zu diesem Ausspruch?',
    a: [
      'Durch **radikalen Zweifel** an allem (Sinne, Körper, Welt).',
      'Selbst wenn ein Betrüger mich täuscht, bin ich, der zweifelt/denkt → **das Denken ist die einzige Gewissheit**.',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Wie gelangt man laut Descartes zu Erkenntnis? Wie nennt man diesen Vorgang? Geben Sie 2–3 Beispiele eines solchen Schlusses.',
    a: [
      'Durch den **Verstand**, vom Allgemeinen aufs Einzelne → **Deduktion**.',
      'Fische leben im Wasser. Goldfisch Hermann ist ein Fisch. → Hermann lebt im Wasser.',
      'Alle Menschen sind sterblich. Sokrates ist ein Mensch. → Sokrates ist sterblich.',
      'Problem: Der Schluss ist nur so gut wie die (unbewiesene) Prämisse.',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Welche zwei Substanzen beschreibt Descartes und wie unterscheiden sie sich?',
    a: ['**Res cogitans:** geistige, denkende Substanz, nicht ausgedehnt.', '**Res extensa:** räumlich ausgedehnte Substanz/Körperwelt. → **Dualismus**.'],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Warum wird Descartes den materialistischen/mechanistischen Vertretern zugeschrieben?',
    a: [
      'Wegen des **Reflexbogens** (Fuss zieht sich vom Feuer zurück, 1632): Der Körper ist ein Mechanismus, der Gesetzen folgt.',
      'Aber: Die **Seele bleibt eigenständig** – er ist kein Materialist im Sinne von La Mettrie.',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Was ist Empirismus (beschreiben Sie kurz die grundlegenden Merkmale)?',
    a: [
      'Welt = Ansammlung von Tatsachen; Erkenntnis durch **Erfahrung mit den Sinnen**.',
      'Erfahrungen lassen sich verallgemeinern, ordnen, bearbeiten; Erfahrung ist stückhaft; keine vorgegebene Ordnung in der Körperwelt. Vertreter: Bacon, Hume (Locke: tabula rasa).',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Wie gelangt man im Empirismus zu Erkenntnis? Nennen Sie 2–3 Beispiele für einen solchen Vorgang.',
    a: [
      '**Induktion:** vom Einzelnen aufs Allgemeine.',
      'Hermann lebt im Wasser, Hermann ist ein Fisch … → Alle Fische leben im Wasser.',
      'Jeder Schwan, den ich gesehen habe, war weiss → Alle Schwäne sind weiss.',
      'Systematisch nach **Mill**: Übereinstimmung (Panik in Lift, Kino, Flugzeug → Enge als Ursache), Unterschied (Experimental- vs. Kontrollgruppe), gleichzeitige Änderungen (Kovariation). (Zus. Levin)',
      'Problem: Zeit & Vollständigkeit (Induktionsproblem).',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Was ist mit «tabula rasa» gemeint?',
    a: ['Der Geist ist bei Geburt ein **leeres Blatt**; alle Inhalte stammen aus Erfahrung, **keine angeborenen Ideen** (John Locke, 1690).'],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Wenn Sie Empirismus und Rationalismus zentralen Denkern aus der Antike zuordnen müssten, welche wären das?',
    a: ['**Empirismus ↔ Aristoteles** («Nichts im Bewusstsein, was nicht zuvor in den Sinnen war»).', '**Rationalismus/Idealismus ↔ Platon** (Erkenntnis durch Denken). Notiz: «Kann nicht einfach schubladisieren.»'],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Was beschreibt David Hume mit dem Induktionsproblem?',
    a: [
      'Aus noch so vielen Einzelbeobachtungen folgt nie sicher eine allgemeine Regel – **Zeit & Vollständigkeit**: Man hat nie alle Fälle beobachtet.',
      '**Truthahn-Beispiel:** täglich gefüttert, schliesst er, es bleibe immer so – bis zum Festtag.',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Was ist Falsifikationismus und von wem wurde diese Theorie beschrieben? Nennen Sie 2–3 Beispiele.',
    a: [
      '**Karl Popper:** Eine Hypothese wird nach **einem Gegenbeispiel verworfen**; jede wissenschaftliche Hypothese muss **falsifizierbar** sein.',
      'Beispiele: «Alle Schwäne sind weiss» (schwarzer Schwan) · «Alle Metalle leiten Strom».',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Was ist Materialismus, und wie unterscheiden sich Descartes und La Mettrie (Stichwort: Seele)?',
    a: [
      '**Materialismus:** Alle Vorgänge gehen auf Materielles zurück; Geistiges ist nicht eigenständig. «Der Mensch als Maschine» (La Mettrie, 1748).',
      '**Descartes:** Körper mechanisch, aber eigenständige Seele (Dualismus). **La Mettrie:** auch die Seele hängt vom Körper ab, z. B. Nahrung stärkt/schwächt sie (Monismus).',
    ],
  },
  {
    ch: 'neuzeit',
    official: true,
    q: 'Welche Metaphern wurden und werden häufig zur Beschreibung des Materialismus verwendet?',
    a: ['**Maschine**, **Uhrwerk/Mechanismus**; bei Descartes: Gott als **Brunnenmeister**.'],
  },

  /* Block 5 */
  {
    ch: 'psychognostik',
    official: true,
    q: 'Welches waren die drei Hauptmotive, welche die Ansätze der Psychognostik förderten?',
    a: ['(1) Förderung der **Selbsterkenntnis** (Zufriedenheit)', '(2) **pragmatisches Urteil** (Kann ich dieser fremden Person trauen?)', '(3) **Philanthropie** (Teilhabe an den Empfindungen der Mitmenschen)'],
  },
  {
    ch: 'psychognostik',
    official: true,
    q: 'Weshalb verglich Giambattista della Porta Menschen mit Tieren, respektive was sah er als Ursache dafür?',
    a: [
      'Körpermerkmale haben **natürliche Ursachen**: Körper und Seele passen sich an **dieselbe Umwelt** an, die Mensch und Tier teilen.',
      'Dazu die **Temperamentenlehre nach Galen**. → Wer einem Tier ähnelt, hat auch dessen Charakter (Adler-, Schafs-, Eselmensch …).',
    ],
  },
  {
    ch: 'psychognostik',
    official: true,
    q: 'Weshalb waren Vertreter wie Lavater oder Lombroso der Meinung, dass man anhand von Körpermerkmalen auf den Charakter schliessen könne?',
    a: [
      '**Lavater:** Ganzheitlichkeit – das Innere (Seele) entspricht dem Äusseren; Physiognomik als göttliche Offenbarung und «schnelles Menschengefühl».',
      '**Lombroso:** «geborener Verbrecher» – aus Verbrecherbildern Merkmale ableiten, um Täter im Vorfeld zu erkennen.',
    ],
  },
  {
    ch: 'psychognostik',
    official: true,
    q: 'Welche Kritik brachte Lichtenberg diesbezüglich an?',
    a: [
      '«Gelehrte und Narren besitzen oftmals das gleiche Gesicht.»',
      'Der Körper ist für die Anforderungen der Natur gebaut; treffende Urteile beruhen auf **Kleidung, Auftreten, Spuren früherer Handlungen**, nicht auf Gesichtszügen.',
    ],
  },
  {
    ch: 'psychognostik',
    official: true,
    q: 'Gibt es ein wissenschaftliches Fundament für die Physiognomik, und wird diese heute noch angewendet?',
    a: [
      '**Nein.** Qin et al. (2016): 20 Persönlichkeitsmerkmale und IQ liessen sich aus Gesichtern nicht vorhersagen; nur schwache Korrelation bei Regelbefolgung.',
      'Historisch Boden für Rassismus und Eugenik (Lombroso).',
    ],
  },
  {
    ch: 'psychognostik',
    official: true,
    q: 'Was ist mit «Vermögen» gemeint, und was bedeutet eine Ausdehnung bzw. eine Delle am Schädel?',
    a: [
      '**Vermögen** (Gall: 20) = psychische Fähigkeiten/Anlagen mit **festem Sitz im Gehirn**.',
      '**Ausdehnung** = Vermögen stark ausgeprägt; **Delle/Einbuchtung** = schwach ausgeprägt.',
    ],
  },
  {
    ch: 'psychognostik',
    official: true,
    q: 'Weshalb gingen die Graphologen davon aus, dass man anhand der Schrift auf die Persönlichkeit eines Menschen schliessen könne?',
    a: ['Persönlichkeit drückt sich in der **Motorik** aus → unterschiedliches Schriftbild (Michon, 1875).', 'Empirisch nicht haltbar: Dazzi & Pedrabissi (2009).'],
  },

  /* Block 6 */
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Wie und was untersuchten Ernst Heinrich Weber und Gustav Theodor Fechner?',
    a: [
      '**Weber:** wie stark ein Reiz verändert werden muss, damit ein Unterschied bemerkt wird (Gewichte, Druck, Helligkeit, Linienlänge) → eben merkliche Differenz.',
      '**Fechner:** Verhältnis ansteigender Reizstärken zu den Empfindungsintensitäten – «exacte Lehre von den Abhängigkeitsbeziehungen zwischen Körper und Seele» = **Psychophysik**. Beginn der Laboruntersuchungen.',
    ],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Was ist mit dem Ausdruck «eben merkliche Differenz» gemeint?',
    a: ['Der **kleinste wahrnehmbare Unterschied** zwischen zwei Reizen.'],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Was ist mit dem «Weber-Gesetz» (Konstante) gemeint? Und warum hat Fechner dieses Gesetz erweitert?',
    a: [
      '**ΔR/R = const.:** Die eben merkliche Differenz steht in konstantem Verhältnis zum Ausgangsreiz (400 g → +10 g, 800 g → +20 g; Gewichte 2,5–3 %).',
      'Fechner erweiterte es, weil die Weber-Konstanten **nur im mittleren Reizbereich** gelten: **E = K · ln R + C** – Reiz wächst geometrisch, Empfindung arithmetisch.',
    ],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Wer war Wilhelm Wundt? Wieso gilt er als Begründer der modernen Psychologie, und welches ist das Begründungsjahr?',
    a: [
      'Mediziner/Physiologe (1832–1920), Assistent bei Helmholtz; 1874 Zürich, 1875 Leipzig.',
      '**1879** gründete er das **erste experimentalpsychologische Institut** – erstmals ein Labor eigens für psychologische Experimente; 1883 «Philosophische Studien»; Vorbild für Neugründungen international.',
    ],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Welche Methode zur Erfassung der psychischen Vorgänge praktizierte Wundt?',
    a: ['**Instruierte Selbstbeobachtung** (Introspektion unter kontrollierten Laborbedingungen) und **Reaktionszeiten**.'],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Was ist Apperzeption? Welche Formen werden unterschieden und wie wurden sie untersucht?',
    a: [
      '**Apperzeption** = das Bemerken eines Bewusstseinsinhaltes (aktives Verbinden von Vorstellungen).',
      '**Verschmelzung** (gleiches Sinnesgebiet, Summ- + Glockenton) · **Komplikation** (verschiedene Sinnesgebiete, Glockenton + Stromstoss).',
      'Untersucht mit **Reaktionszeiten**: je mehr und je unähnlichere Reize, desto langsamer (Tchisch, 1885).',
    ],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Welche Dimensionen der Emotionen unterschied Wundt, wie hat er sie gemessen, und welche konnten sich halten?',
    a: [
      '**Lust/Unlust**, **Erregung/Beruhigung**, **Spannung/Lösung** – gemessen über physiologische Begleiterscheinungen (Puls, Atmung, Blutdruck).',
      'Gehalten haben sich **Lust/Unlust (Valenz)** und **Erregung/Beruhigung (Aktivierung)**.',
    ],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Welches war für Wundt der zweite Zweig der wissenschaftlichen Psychologie neben der experimentellen Psychologie? Und wie gelangte er hier zu Erkenntnis?',
    a: [
      'Die **Völkerpsychologie**: höhere seelische Prozesse über **kulturelle Erzeugnisse** (Sprache, Mythen, Sitten).',
      '«Wo das absichtliche Experiment aufhört, da hat die Geschichte für den Psychologen experimentiert.»',
    ],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Warum stellte Wilhelm Dilthey «Geisteswissenschaften» als Oberbegriff den Naturwissenschaften gegenüber?',
    a: ['Geistige Werke (Dichtung), gedankliche Konstruktionen (Religion), soziale Systeme (Staat) brauchen eine **eigene Methode**: **verstehen statt erklären** (Hermeneutik).'],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Was ist mit nomothetisch, was mit idiographisch gemeint?',
    a: ['**Nomothetisch:** allgemeine Gesetze (Naturwissenschaft).', '**Idiographisch:** das Einmalige, Individuelle beschreiben (Geisteswissenschaft). Begriffe von **Windelband**.'],
  },
  {
    ch: 'wissenschaft',
    official: true,
    q: 'Welche Wendung verhalf der Psychologie zu Aufschwung und Emanzipation von der Philosophie, und wo bewegt sie sich heute?',
    a: [
      'Die Hinwendung zur **experimentellen, naturwissenschaftlichen Methode** (Labore, Institute).',
      'Heute zwischen beiden Polen, **überwiegend empirisch-naturwissenschaftlich**.',
    ],
  },

  /* Block 7 */
  {
    ch: 'schulen',
    official: true,
    q: 'Was für Experimente führten Oswald Külpe und seine Mitarbeitenden durch? Und was für Methoden wurden dafür angewendet?',
    a: [
      'Projektion von Figuren mit variierender Grösse/Helligkeit, Darbietungszeiten und Intervallen; Denkaufgaben (z. B. Aphorismen verstehen).',
      'Methode: **systematische, experimentelle Selbstbeobachtung bei Denkprozessen** – Versuchsleiter stellt Aufgaben und protokolliert die Schilderungen.',
    ],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Was ist mit «Denken ohne Anschauung» gemeint?',
    a: [
      'Viele Gedanken sind **unanschaulich** (nicht über die Sinne vermittelt); nicht alle Urteile sind regelhaft hergeleitet.',
      'Einschätzungen des eigenen Denkens = **«Bewusstseinslagen»** (heute: Metakognition).',
    ],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Anhand welcher Untersuchungen kam Külpe zum Schluss: Es gibt keine Anschauung ohne Denken?',
    a: ['Anhand der **Projektionsversuche** mit Figuren (Grösse, Helligkeit, Darbietungszeiten): Denkprozesse prägen die Wahrnehmung.'],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Narziss Ach beschrieb gewisse Kräfte beim Denkprozess als «determinierende Tendenzen». Was ist damit gemeint?',
    a: ['**Zielgerichtetes Denken**: Die **Aufgabe steuert den Denkablauf**.'],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Karl Bühler prägte den Begriff «Aha-Erlebnis». Was ist damit gemeint und wann wird es oftmals erfahren?',
    a: ['Plötzliche, mühelose **Einsicht in die Lösung** – oft nach einer Phase der **Ratlosigkeit** beim Problemlösen.'],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Welche Kritik brachte Wundt an den Untersuchungen der Würzburger Schule an, und was verlangte er für ein psychologisches Experiment?',
    a: [
      'Wundt (1907): **«Scheinexperimente»**.',
      'Anforderungen: **genaue Bestimmung der Versuchsbedingungen**, **Erfassung der Probandenreaktionen**, **beliebige Wiederholbarkeit**.',
    ],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Mit welchen Argumenten verteidigte Bühler die Untersuchungsmethoden?',
    a: ['Bühler (1908): Die **Aufgabenstellung lenkt** Denken und Aufmerksamkeit · Erlebnisse sind **nicht beliebig** · Aussagen sind **vergleichbar**.'],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Welchem Ansatz (Leipziger/Würzburger Schule) stehen wir heute in der Forschung näher?',
    a: [
      'Methodisch **Wundt/Leipzig** (Standardisierung, Replizierbarkeit).',
      'Aber die Würzburger Schule öffnete die Psychologie für **phänomenologische Richtungen** und das Denken als Thema.',
    ],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Warum könnte es aus Sicht der Gestaltpsychologie problematisch sein, eine «Gestalt» in ihre einzelnen Elemente herunterzubrechen? Erklären Sie dies anhand einer Melodie.',
    a: [
      '**Das Ganze ist mehr als die Summe seiner Teile.** Transponiert man eine Melodie, sind alle Töne anders – die Melodie bleibt erkennbar.',
      'Zerlegt man sie in Einzeltöne, geht die Gestalt verloren → Zerlegung in Elemente (wie bei Wundt) verfehlt das Wesentliche.',
    ],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Welche bekannte Formel stellte Lewin auf, und was stellte er mit Vektoren dar?',
    a: [
      '**V = f(P, U)** – Verhalten ist eine Funktion von Person und Umwelt.',
      '**Vektoren** = Kräfte im Lebensraum mit **Stärke und Richtung**, ausgelöst durch den **Aufforderungscharakter** (valence) der Regionen und die Bedürfnisse der Person.',
    ],
  },
  {
    ch: 'schulen',
    official: true,
    q: 'Warum könnte es dem kleinen Mädchen (Hannah) so schwerfallen, sich auf einen Gegenstand wie den Stein zu setzen? Erklären Sie dies mithilfe von Lewins Feldtheorie.',
    a: [
      'Der Stein ist eine **Zielregion mit positivem Aufforderungscharakter** – die Kraft zieht Hannah zu ihm hin.',
      'Um sich zu setzen, müsste sie sich **von ihm abwenden** (Bewegung weg von der Zielregion) – dagegen wirkt die Kraft.',
    ],
  },

  /* Block 8 – Psychiatriegeschichte */
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Wie wurden in der Antike «Krankheiten im Kopf» und «Fieber im Herzen» behandelt?',
    a: [
      'Mit **natürlichen Mitteln** (Heilpflanzen, Früchte, Öl, Honig) und **übernatürlichen Mitteln** (Amulette, Gebete, Rituale). (B8/F. 5)',
      'Hippokrates erklärte z. B. die Epilepsie **natürlich** (Humoralpathologie): Behandlung = **Ausleiten des überschüssigen Saftes**. (B8/F. 6)',
    ],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Welche Erklärungen für die Ursache psychischer Krankheiten wurden im Mittelalter verwendet?',
    a: ['**Humoralpathologisch** (Ungleichgewicht der Säfte) oder als **Strafe Gottes**; auch Visionen wurden religiös gedeutet. (B8/F. 7)'],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Wer kümmerte sich im Mittelalter um die Betreuung psychisch kranker Menschen?',
    a: [
      'Meist die **Familie**. Im **Spätmittelalter** (ca. 1250–1500) entstanden **Hospitäler** mit ersten Abteilungen für «Wahnsinnige». (B8/F. 7)',
      'Betroffene erlebten oft **Spott und Ausgrenzung** (Margery Kempe → Stigmatisierung). (B8/F. 8)',
    ],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Wie wurden psychisch kranke Menschen im Mittelalter behandelt bzw. wie versuchte man sie zu heilen?',
    a: ['**Hildegard von Bingen:** Kräuter, Kopfwärmer. **Bader/Barbiere:** Aderlass, Amulette – Grundlage meist die Säftelehre. (B8/F. 9)'],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Was geschah im Mittelalter mit extremen Fällen psychisch kranker Menschen?',
    a: ['Unterbringung in **Armenspitälern**, Einsperren in **Holzkäfige** oder **Verbannung**. 1403 hatte das Bethlem (London) gerade **9 Plätze**. (B8/F. 9)'],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Was wissen Sie in Bezug auf Hexenverfolgungen und psychisch kranke Menschen?',
    a: [
      'In der **Übergangszeit (1450–1500)** setzten **Hexenverfolgungen** ein. (B8/F. 10)',
      'Auffälliges, «verrücktes» Verhalten konnte als **Hexerei oder Besessenheit** gedeutet werden – psychisch Kranke gerieten so in die Verfolgung. [Ergänzung]',
    ],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Was bedeutete die Einführung des «moralischen Regimes» für die Patienten?',
    a: [
      'Ab **1790** (Frankreich, England): **Verständnis, Freundlichkeit**, geduldige Pflege und **Verzicht auf entbehrliche Zwangsmassnahmen** – statt Verwahrung «wie wilde Tiere». (B8/F. 11)',
      'Verfechter: **Philippe Pinel** (paternalistische Milieutherapie). Das Bild «Pinel befreit die Irren von ihren Ketten» ist laut LB romantisch verklärt. (LB S. 155)',
    ],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Wie wurden Zwangseinweisungen im 19. Jahrhundert gehandhabt?',
    a: ['Meist **per Gericht**; die Zahl der **Anstalten nahm drastisch zu**. (B8/F. 12) Beispiel Friedrich Krauss: 1816 in die Anstalt Antwerpen eingewiesen. (B8/Handout)'],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Was für Zwangsmethoden wurden im 19. Jahrhundert in der Psychiatrie angewendet?',
    a: [
      '**Isolierung**, **Zwangsstuhl** («Tranquillizer»), **Drehbett/Drehapparat** – begründet mit dem Konzept der **Über- bzw. Untererregtheit**. (B8/F. 12)',
      'Daneben «psychische Medizin» (Opium, Digitalis), Bäder und moralisches Regime.',
    ],
  },
  {
    ch: 'psychiatrie',
    official: true,
    q: 'Ab wann kamen im 20. Jahrhundert ca. Psychopharmaka zum Einsatz?',
    a: [
      'Ab den **1950er-Jahren**; um **1960** verdrängten sie Lobotomie (1935) und EKT (1938) weitgehend. (B8/F. 16–17)',
    ],
  },

  /* Block 9 – Freud und Adler */
  {
    ch: 'tiefen',
    official: true,
    q: 'Wer war Sigmund Freud? Wo lebte er?',
    a: [
      'Arzt (Neuropathologe), **Begründer der Psychoanalyse** (1856–1939).',
      'Geboren in **Freiberg (Mähren)**, aufgewachsen und tätig in **Wien**; 1938 Emigration nach **London**, dort 1939 gestorben. (LB S. 334 f.)',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Wer waren Freuds bekannteste Lehrer und was lernte er bei ihnen?',
    a: [
      '**Ernst Wilhelm von Brücke:** Physiologie, präzise **Labormethodik**, naturwissenschaftliches Denken.',
      '**Jean-Martin Charcot** (Salpêtrière, 1885): **Hypnose** bei **Hysterie**, Neurosentheorien. Dazu die Zusammenarbeit mit **Josef Breuer** (Redekur, Anna O.). (B9/F. 7, 9; LB S. 335)',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Was wird unter dem «Strukturmodell» verstanden? Was wird darin unterschieden, und an wessen Vorstellung der Seele knüpft Freud an?',
    a: [
      '**Es:** unbewusst, triebhaft, Lustprinzip · **Ich:** Realitätsprinzip, vermittelt zwischen Es, Über-Ich und Realität · **Über-Ich:** Gewissen, verinnerlichte Normen. Der grösste Teil ist unbewusst. (B9/F. 11–12)',
      'Anknüpfung an **Platons dreigeteilte Seele** (Vernunft, Mut, Begierde).',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Was versteht Freud unter «Verdrängung»?',
    a: ['Zentraler **Abwehrmechanismus**: Angst auslösende Wünsche und Vorstellungen werden aus dem Bewusstsein **ins Unbewusste geschoben** – nicht gelöscht, sie **wirken weiter** (z. B. als Symptom). (LB S. 328)'],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Wie organisierte Freud die Verbreitung seiner Psychoanalyse?',
    a: [
      '**1902 Mittwoch-Gesellschaft → 1908 Wiener Psychoanalytische Vereinigung → 1910 Internationale PV.**',
      'Getreue belohnte er mit einem **Ring**, Abweichler wurden **verstossen** (Adler, Jung). (LB S. 335)',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Was ist in Freuds Theorie der Grundtrieb des Menschen, welchen Trieb stellte er ihm gegenüber, und wie versteht er ihr Zusammenspiel?',
    a: [
      'Grundtrieb: **Sexualität (Libido/Eros)** als einzige Triebenergie.',
      'Ab **1920** der **Todestrieb** («Jenseits des Lustprinzips»): Die Libido drängt vorwärts (Leben, Vereinigung), der Todestrieb zurück zur Zerstörung – beide wirken **zusammen und gegeneinander**. (B9/F. 14; LB S. 329)',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Wie interpretierte Freud die Zeichnung des «kleinen Hans»?',
    a: [
      'Das **Zaumzeug** des Pferdes ähnle dem **Schnurrbart des Vaters** – im Pferd sehe Hans den **Vater**. Die Pferdephobie sei Angst vor dem Vater (Ödipus, Kastrationsangst). (LB S. 327)',
      'Freud behandelte Hans **nicht selbst**, sondern nach Aufzeichnungen des Vaters. (LB S. 338)',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Was wird unter dem Ödipus- bzw. Elektrakomplex verstanden?',
    a: ['Liebe zum **gegengeschlechtlichen** Elternteil führt zu Rivalität und Hass gegenüber dem **gleichgeschlechtlichen** (nach den Sagen von Ödipus bzw. Elektra). Aus dem Scheitern lernt das Kind Gebote und Verbote → **Entstehung des Über-Ichs**. (LB S. 327 f.)'],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Was ist zentral bei Adlers Neurosenlehre?',
    a: ['Nicht die Sexualität, sondern **Erfahrungen eigener Unzulänglichkeit** (Minderwertigkeit, z. B. Kleinwuchs, Sprachfehler) bilden den Kern – der Mensch will sie **kompensieren**. (LB S. 332 f.)'],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Was könnte Adler damit meinen, «von einer Minus-Lage in eine Plus-Lage zu gelangen»?',
    a: ['Das Streben, erlebte **Minderwertigkeit** (Minus) durch **Kompensation** auszugleichen und Anerkennung, Überlegenheit oder Sicherheit (Plus) zu erreichen.'],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Wie kann es nach Adler zu einer Neurose kommen, und was hat das Gemeinschaftsgefühl damit zu tun?',
    a: [
      'Wird das Ausgleichsstreben krankhaft übersteigert (**Überkompensation**), entstehen **neurotische Symptome** und sozialschädliches **Machtstreben** (z. B. krankhafter Ehrgeiz).',
      'Das **Gemeinschaftsgefühl** setzt diesem Streben die gesunde Grenze – **fehlt es**, entsteht die Neurose. (LB S. 332 f.)',
    ],
  },
  {
    ch: 'tiefen',
    official: true,
    q: 'Wie sah das therapeutische Setting bei Adler aus?',
    a: ['**Gespräch auf Augenhöhe**, Sitzen gegenüber statt Couch – oft im **Kaffeehaus**; optimistisches Menschenbild («Der Mensch … kann sich ändern»). (B9/F. 18–19)'],
  },
  {
    ch: 'tiefen',
    official: false,
    q: 'Ist Freud der Entdecker des Unbewussten?',
    a: ['**Nein.** Vorläufer: **Fechner** (Begriff des Unbewussten), **Eduard von Hartmann** (Philosoph des Unbewussten), **Nietzsche**. (B9/F. 6)'],
  },

  /* Block 10 – C. G. Jung */
  {
    ch: 'jung',
    official: true,
    q: 'Warum kam es zwischen Freud und Jung zu einem Bruch in ihrer Beziehung?',
    a: [
      'Jung **lehnte Freuds Sexualtheorie ab** (Libido = allgemeine Lebenskraft); Freud störte Jungs Neigung zu **Mystik und Religion** – schon auf der USA-Reise 1909 sichtbar. (LB S. 339)',
      '**1912** «Wandlungen und Symbole der Libido» → Bruch. (B10/F. 3)',
    ],
  },
  {
    ch: 'jung',
    official: true,
    q: 'Jung trennte das Bewusste (Reich der Sprache) und das Unbewusste (Reich der Bilder). Welche Schwierigkeiten gab es nach ihm zwischen diesen beiden Teilen?',
    a: ['Ein **«Kommunikationsproblem»**: Das Unbewusste spricht in **Bildern und Symbolen** (Träume, Mythen), das Bewusstsein in **Sprache** – die Botschaften müssen erst übersetzt bzw. gedeutet werden. (B10/F. 4; LB S. 330)'],
  },
  {
    ch: 'jung',
    official: true,
    q: 'Wie unterteilte Jung das Unbewusste und was schrieb er diesen Teilen zu?',
    a: [
      '**Persönliches Unbewusstes:** Verdrängtes und Vergessenes, organisiert in **Komplexen** (z. B. Autoritätskomplex) – nicht alles sexuell.',
      '**Kollektives Unbewusstes:** **Erbe der Menschheit**, enthält die **Archetypen** (Vater, Mutter, Held, Selbst); Mythen als seine Projektion. (B10/F. 4, 7)',
    ],
  },
  {
    ch: 'jung',
    official: true,
    q: 'Was verstand Jung unter Libido?',
    a: ['Eine **allgemeine psychische Lebenskraft/Energie** – nicht nur sexuell wie bei Freud. (B10/F. 8)'],
  },
  {
    ch: 'jung',
    official: true,
    q: 'Wie kann es nach Jung zu einer Neurose kommen?',
    a: [
      'Ein **Komplex** zieht **zu viel Libido** an sich und wird **überwertig** – er beherrscht das Erleben. (B10/F. 8)',
      'Therapie: Komplexe auflösen – Gespräch, **aktive Imagination**, Traumdeutung, Sandspiel, Malen.',
    ],
  },
  {
    ch: 'jung',
    official: true,
    q: 'Eine Person zieht ans Meer und findet dort Trost. Wie wird dies von Jung gedeutet?',
    a: ['Das **Meer** gehört zu den **Urbildern des Weiblich-Mütterlichen** (B10/F. 6). Wer dort Trost findet, sucht unbewusst die Geborgenheit des **Mutter-Archetyps** («Grosse Mutter») – Deutung im Sinne Jungs.'],
  },

  /* Block 11 – Psychologie im Nationalsozialismus */
  {
    ch: 'ns',
    official: true,
    q: 'Was hatte das 1933 eingeführte Gesetz zur Wiederherstellung des Berufsbeamtentums für Psychologen/Psychologinnen mit jüdischen Wurzeln für Konsequenzen?',
    a: ['Sie **verloren ihre Stellen** an Universitäten und Instituten und mussten oft **emigrieren** (u. a. Lewin, Stern, die Bühlers). Die Deutsche Gesellschaft für Psychologie **protestierte nicht**; der Schwerpunkt der Psychologie verlagerte sich in die **USA**. (B11/F. 3; LB S. 357)'],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Wie war die Psychoanalyse Freuds von der Machtergreifung der Nationalsozialisten betroffen?',
    a: [
      'Als «jüdische Wissenschaft» **verboten**, ihre **Bücher verbrannt**, Analytiker **emigrierten** (Freud 1938 nach London).',
      'Das Berliner Psychoanalytische Institut wurde ab **1936** unter Ärzten als **«Göring-Institut»** weitergeführt. (B11/F. 3; LB S. 422)',
    ],
  },
  {
    ch: 'ns',
    official: true,
    q: 'In welchem psychologischen Bereich fand ein Aufschwung statt?',
    a: ['In der **Wehrmachtspsychologie**: **Eignungsdiagnostik** und **Personalauslese** (mehrere hundert Stellen). Zudem 1941 die **Diplom-Prüfungsordnung** → eigener Studiengang. (B11/F. 3, 5; LB S. 358, 388 f.)'],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Wer war der grösste Arbeitgeber für die Psychologen?',
    a: ['Die **Wehrmacht** – 1942 beschäftigte allein die **Luftwaffe 150 Psychologen**. (B11/F. 3)'],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Warum wird der 13. Kongress der Deutschen Gesellschaft für Psychologie in Leipzig 1933 als berüchtigt bezeichnet?',
    a: ['Statt Protest gab es **Beifall für die neuen Machthaber**; die DGfP schloss jüdische Mitglieder rasch aus, und Kruegers **Ganzheitspsychologie** stützte rassistisches Denken. (B11/F. 4; LB S. 357)'],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Welcher Bereich wurde bezüglich der Beteiligung von Psychologen/Psychologinnen bisher am wenigsten aufgearbeitet?',
    a: ['Die **angewandte Psychologie bzw. Diagnostik** – etwa in der «Ostmark» (Eignungsdiagnostik für Wehrmacht und Zwangsarbeit, Jugendstrafvollzug, «Am Spiegelgrund»); daher die Studie von Wieser (2020). (B11/F. 6) Einordnung nach Vorlesung, nicht ganz gesichert.'],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Wie wurden die Kinder «Am Spiegelgrund» bezüglich «anlagebedingter Asozialität» und «erblicher charakterlicher Abartigkeit» diagnostiziert? Was wurde nicht berücksichtigt?',
    a: [
      'Auffälliges Verhalten wurde als **vererbt** gedeutet (erbbiologische Sicht). (B11/F. 6)',
      '**Nicht berücksichtigt:** Umwelt und Lebensumstände – Armut, Familie, Heimaufenthalt, Krieg.',
    ],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Was ist mit Eugenik gemeint, und wie wurde diese Idee von den Nationalsozialisten ausgeweitet?',
    a: [
      '**Eugenik** (griech. eugenes = wohlgeboren; Francis Galton): Verbesserung der Bevölkerung, indem «gesundes» Erbgut gefördert und «ungesundes» gemindert wird – ursprünglich mit Erziehung und Sozialpolitik. (LB S. 282–284)',
      'Die Nationalsozialisten weiteten sie zur **Zwangssterilisation** (rund 350 000) und zur **Ermordung** kranker Menschen aus. (B11/F. 7)',
    ],
  },
  {
    ch: 'ns',
    official: true,
    q: 'Was für Patientinnen und Patienten fielen in der Psychiatrie der «Euthanasie» zum Opfer?',
    a: ['**Psychisch kranke** sowie **geistig und körperlich behinderte** Menschen in Anstalten, **auch Kinder**, die als «erbkrank», unheilbar oder «lebensunwert» galten – **mindestens 296 000** Todesopfer. (B11/F. 7)'],
  },

  /* Block 12 – eigene Repetitionsfragen (für diesen Block gibt es keine offiziellen Leitfragen) */
  {
    ch: 'lernen',
    official: false,
    q: 'Beschreiben Sie Pawlows Experiment mit den Begriffen des klassischen Konditionierens.',
    a: [
      'Vorher: Futter (**unbedingter Reiz**) → Speichelfluss (**unbedingte Reaktion**); Glockenton = **neutraler Reiz**.',
      'Während: Ton + Futter wiederholt gekoppelt. Nachher: Der Ton allein (**bedingter Reiz**) löst Speichelfluss aus (**bedingte Reaktion**). (B12/F. 4)',
    ],
  },
  {
    ch: 'lernen',
    official: false,
    q: 'Was zeigte Watsons Experiment mit dem «kleinen Albert», und wie unterscheidet sich seine Deutung von Freuds «kleinem Hans»?',
    a: [
      'Angst ist **erlernt (konditioniert)**: Ratte + lauter Schlag → mit 11 Monaten löst die Ratte allein Schreck aus. Ethisch bedenklich. (B12/F. 7)',
      'Freud deutete die Pferdephobie des kleinen Hans **psychodynamisch** (Angst vor dem Vater), Watson hätte sie als **konditionierte Angst** erklärt.',
    ],
  },
  {
    ch: 'lernen',
    official: false,
    q: 'Was ist der Unterschied zwischen negativer Verstärkung und Bestrafung?',
    a: [
      '**Negative Verstärkung:** Ein **unangenehmer Reiz fällt weg** → das Verhalten **nimmt zu**.',
      '**Bestrafung:** Unangenehmes wird dargeboten (1. Art) oder Angenehmes weggenommen (2. Art) → das Verhalten **nimmt ab**. (B12/F. 10)',
    ],
  },
  {
    ch: 'lernen',
    official: false,
    q: 'Was trug Charlotte Bühler zur Psychologie bei?',
    a: ['Sie dehnte die **Entwicklungspsychologie auf die ganze Lebensspanne** aus (Biografien nach vier Dimensionen, 1933), arbeitete **geisteswissenschaftlich** mit Tagebüchern Jugendlicher und gründete 1962 die **Humanistische Psychologie** mit. (B12/F. 15–17; LB S. 375 f.)'],
  },
];
