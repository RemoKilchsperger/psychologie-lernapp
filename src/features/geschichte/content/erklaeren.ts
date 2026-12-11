import type { ExplainPrompt } from '../../../learn/types';

/**
 * «Aktiv erklären»: Personen, Theorien und Experimente miteinander verknüpfen (keine Jahreszahlen ausser 1879).
 */
export const explain: ExplainPrompt[] = [
  {
    id: 'x-wundt-1879',
    ch: 'wissenschaft',
    q: 'Erkläre, warum Wundts Leipziger Institut (1879) als Gründung der wissenschaftlichen Psychologie gilt und mit welcher Methode er arbeitete.',
    points: [
      'Erstes **experimentalpsychologisches Institut** → Psychologie als eigenständige, **experimentelle** Wissenschaft',
      'Methode: **instruierte (kontrollierte) Selbstbeobachtung** unter Laborbedingungen, dazu **Reaktionszeiten**',
      'Gegenstand: das **unmittelbare Bewusstsein**, zerlegt in Elemente und deren Verbindungen',
      'Höhere geistige Prozesse gehören für Wundt in die **Völkerpsychologie**, nicht ins Experiment',
    ],
    model:
      'Wundt gründete 1879 in Leipzig das erste Institut, an dem psychologische Fragen systematisch experimentell untersucht wurden. Damit löste sich die Psychologie von der Philosophie als eigene Wissenschaft. Er arbeitete mit geschulter Selbstbeobachtung unter kontrollierten Bedingungen und mit Reaktionszeitmessungen, um die Elemente des Bewusstseins und ihre Verbindungen zu erfassen. Höhere geistige Leistungen wie Sprache oder Kultur hielt er für nicht experimentell untersuchbar und behandelte sie in der Völkerpsychologie.',
  },
  {
    id: 'x-weber-fechner',
    ch: 'wissenschaft',
    q: 'Erkläre das Weber-Gesetz an einem Beispiel und warum die Psychophysik für die Entstehung der Psychologie wichtig war.',
    points: [
      'Weber: Die **eben merkliche Differenz** steht in einem **konstanten Verhältnis** zum Ausgangsreiz',
      'Beispiel: Merkt man bei 400 g einen Unterschied ab 10 g mehr, braucht es bei 800 g 20 g',
      'Fechner: Empfindungsstärke wächst **logarithmisch** mit der Reizstärke (Fechner-Gesetz)',
      'Bedeutung: Zum ersten Mal wurde Psychisches **gemessen** und mathematisch beschrieben',
    ],
    model:
      'Nach Weber hängt der kleinste bemerkbare Unterschied vom Ausgangsreiz ab, und zwar in einem festen Verhältnis: Bemerkt jemand bei 400 g einen Unterschied erst ab 410 g, braucht er bei 800 g 20 g mehr. Fechner baute daraus ein Gesetz, nach dem die Empfindung logarithmisch mit dem Reiz wächst. Die Psychophysik zeigte damit erstmals, dass sich Erleben messen und mathematisch beschreiben lässt, eine Voraussetzung für die experimentelle Psychologie.',
  },
  {
    id: 'x-wuerzburg',
    ch: 'schulen',
    q: 'Erkläre den Streit zwischen Wundt und der Würzburger Schule: Was untersuchten die Würzburger, und was kritisierte Wundt?',
    points: [
      'Würzburger Schule (Külpe, Ach, Bühler) untersuchte **Denken** experimentell mit der **Ausfragemethode**',
      'Befunde: z. B. **determinierende Tendenz** (Ach), **Aha-Erlebnis** (Bühler), Denken ohne Anschauung',
      'Wundt nannte das **Scheinexperimente**: keine Kontrolle, keine Wiederholbarkeit, Versuchsperson muss gleichzeitig denken und beobachten',
      'Hintergrund: Für Wundt sind höhere Prozesse nicht im Labor untersuchbar',
    ],
    model:
      'Die Würzburger Schule um Külpe wollte auch das Denken experimentell erforschen. Versuchspersonen lösten Denkaufgaben und berichteten danach ausführlich, was in ihnen vorging. So fanden sie etwa die determinierende Tendenz, also dass die Aufgabe den Denkablauf steuert. Wundt nannte diese Versuche Scheinexperimente, weil die Bedingungen nicht kontrolliert und nicht wiederholbar waren und die Person gleichzeitig denken und sich beobachten musste.',
  },
  {
    id: 'x-gestalt-lewin',
    ch: 'schulen',
    q: 'Erkläre den Grundsatz der Gestaltpsychologie und wie Lewins Feldtheorie mit dem Experiment von Ovsiankina zusammenhängt.',
    points: [
      'Gestaltpsychologie: **Das Ganze ist mehr als die Summe seiner Teile** (Gegenposition zur Elementenpsychologie)',
      'Lewin: **Verhalten = f(Person, Umwelt)**; Kräfte und Spannungen im Lebensraum',
      'Ovsiankina: **unterbrochene Handlungen** werden spontan **wieder aufgenommen**',
      'Erklärung: Eine **innere Spannung** löst sich erst, wenn die Handlung abgeschlossen ist',
    ],
    model:
      'Die Gestaltpsychologie wendet sich gegen das Zerlegen des Bewusstseins in Elemente: Wir nehmen Ganzheiten wahr, die mehr sind als die Summe ihrer Teile. Lewin übertrug diese Sicht auf das Verhalten, das er als Funktion von Person und Umwelt beschrieb, getrieben von Kräften und Spannungen. Ovsiankina zeigte dazu, dass Personen unterbrochene Aufgaben von sich aus wieder aufnehmen. Nach Lewin bleibt eine innere Spannung bestehen, bis die Handlung abgeschlossen ist.',
  },
  {
    id: 'x-freud-watson',
    ch: ['tiefen', 'lernen'],
    q: 'Erkläre, wie Freud und Watson die Angst eines Kindes vor einem Tier jeweils erklären würden, und nenne die passende Fallstudie.',
    points: [
      'Freud: Angst als **verschobener unbewusster Konflikt** (z. B. kleiner Hans: Angst vor Pferden statt vor dem Vater, Ödipuskonflikt)',
      'Watson: Angst ist **klassisch konditioniert** (kleiner Albert: Ratte + lautes Geräusch → Angst vor der Ratte)',
      'Watson lehnt Unbewusstes und Introspektion ab, nur **beobachtbares Verhalten** zählt',
      'Konsequenz: M. C. Jones baute bei «Peter» eine Angst durch Gegenkonditionierung **ab**',
    ],
    model:
      'Freud würde die Tierangst als Verschiebung eines unbewussten Konflikts deuten, so wie beim kleinen Hans, dessen Angst vor Pferden er als verschobene Angst vor dem Vater im Ödipuskonflikt verstand. Watson erklärt Angst dagegen als gelernte Reaktion: Beim kleinen Albert wurde eine zuvor neutrale Ratte mit einem lauten Schlag gekoppelt, bis die Ratte allein Angst auslöste. Für Watson zählt nur beobachtbares Verhalten. Mary Cover Jones zeigte bei «Peter», dass sich eine solche Angst auch wieder verlernen lässt.',
  },
  {
    id: 'x-freud-jung',
    ch: ['tiefen', 'jung'],
    q: 'Erkläre, worin sich Jung von Freud unterscheidet und was zum Bruch führte.',
    points: [
      'Freud: **Libido** als **sexuelle** Energie; persönliches Unbewusstes',
      'Jung: Libido als **allgemeine psychische Energie**',
      'Jung: zusätzlich **kollektives Unbewusstes** mit **Archetypen**',
      'Freud störte Jungs Hinwendung zu **Mystik und Religion**',
    ],
    model:
      'Freud verstand die Libido als sexuelle Energie und betonte das persönliche Unbewusste mit verdrängten Wünschen. Jung erweiterte die Libido zu einer allgemeinen psychischen Energie und nahm zusätzlich ein kollektives Unbewusstes an, das allen Menschen gemeinsame Urbilder, die Archetypen, enthält. Die unterschiedliche Auffassung der Libido und Jungs Nähe zu Mystik und Religion führten zum Bruch zwischen den beiden.',
  },
  {
    id: 'x-adler',
    ch: 'tiefen',
    q: 'Erkläre Adlers Individualpsychologie und wie sie sich von Freuds Psychoanalyse unterscheidet.',
    points: [
      'Zentral: **Minderwertigkeitsgefühl** und das Streben nach **Überwindung / Geltung**',
      '**Gemeinschaftsgefühl** als Grenze des Machtstrebens und Mass seelischer Gesundheit',
      'Mensch als **Einheit** (Individuum = unteilbar), zielgerichtet statt triebgesteuert',
      'Therapie als **Gespräch auf Augenhöhe** statt Couch',
    ],
    model:
      'Adler stellte nicht die Sexualität ins Zentrum, sondern das Minderwertigkeitsgefühl, das Menschen durch Streben nach Überlegenheit auszugleichen versuchen. Gesund ist dieses Streben, wenn es durch Gemeinschaftsgefühl begrenzt wird. Er sah den Menschen als zielgerichtete, unteilbare Einheit statt als Spielball von Trieben. Entsprechend führte er Therapie als Gespräch auf Augenhöhe und nicht auf der Couch.',
  },
  {
    id: 'x-platon-aristoteles',
    ch: 'antike',
    q: 'Erkläre den Unterschied zwischen Platons und Aristoteles’ Seelenlehre mit den Begriffen dualistisch und monistisch.',
    points: [
      'Platon: **dualistisch**, Seele ist vom Körper **getrennt** und unsterblich (Reich der Ideen)',
      'Platon: drei Teilseelen (Vernunft, Mut, Begierde), Bild des **Wagenlenkers**',
      'Aristoteles: eher **monistisch**, Seele ist die **Form** des Körpers, nicht von ihm trennbar',
      'Sehkraft-Analogie: Wäre das Auge ein Lebewesen, wäre die **Sehkraft** seine Seele',
    ],
    model:
      'Platon sah die Seele dualistisch als vom Körper getrennt und unsterblich an, sie stammt aus dem Reich der Ideen. Er teilte sie in Vernunft, Mut und Begierde, dargestellt als Wagenlenker mit zwei Pferden. Aristoteles verstand die Seele dagegen als Form und Funktion des lebendigen Körpers, also eher monistisch. Er vergleicht sie mit der Sehkraft: Wäre das Auge ein Lebewesen, wäre das Sehen seine Seele.',
  },
  {
    id: 'x-descartes',
    ch: 'neuzeit',
    q: 'Erkläre Descartes’ Leib-Seele-Dualismus und welches Problem er damit hinterlässt.',
    points: [
      'Zwei Substanzen: **res cogitans** (denkend, unausgedehnt) und **res extensa** (ausgedehnt, Körper)',
      'Körper funktioniert **mechanisch** wie eine Maschine (Reflexe)',
      'Wechselwirkung über die **Zirbeldrüse**',
      'Problem: Wie können zwei völlig verschiedene Substanzen **aufeinander wirken**?',
    ],
    model:
      'Descartes unterscheidet zwei Substanzen: die denkende, nicht ausgedehnte Seele und den ausgedehnten Körper, der wie eine Maschine nach mechanischen Gesetzen funktioniert. Die beiden sollen über die Zirbeldrüse miteinander in Wechselwirkung stehen. Damit hinterlässt er das Leib-Seele-Problem: Es bleibt unklar, wie etwas Unkörperliches auf den Körper wirken kann und umgekehrt.',
  },
  {
    id: 'x-psychognostik',
    ch: 'psychognostik',
    q: 'Erkläre, was Physiognomik (Lavater) und Phrenologie (Gall) behaupteten und welche Kritik daran geübt wurde.',
    points: [
      'Physiognomik: aus **Gesichtszügen** auf den Charakter schliessen',
      'Phrenologie: geistige Vermögen sind in **Hirnregionen** lokalisiert; Schädelform zeigt ihre Ausprägung',
      'Lichtenberg: «Gelehrte und Narren haben oft das gleiche Gesicht», Urteile beruhen auf **Kleidung, Auftreten, Spuren**',
      'Phrenologie empirisch **unhaltbar**, aber Idee der **Lokalisation** wirkte weiter',
    ],
    model:
      'Lavater wollte aus Gesichtszügen den Charakter eines Menschen ablesen. Gall nahm an, dass geistige Vermögen in bestimmten Hirnregionen sitzen und sich ihre Stärke an der Schädelform zeigt. Lichtenberg kritisierte die Physiognomik scharf: Gelehrte und Narren hätten oft das gleiche Gesicht, und Urteile stützten sich in Wahrheit auf Kleidung oder Auftreten. Die Phrenologie erwies sich als falsch, die Idee, dass Funktionen im Gehirn lokalisiert sind, blieb aber einflussreich.',
  },
  {
    id: 'x-popper-induktion',
    ch: 'grundlagen',
    q: 'Erkläre, warum viele bestätigende Beobachtungen eine allgemeine Aussage nicht beweisen, und Poppers Lösung.',
    points: [
      '**Induktionsproblem** (Hume): von Einzelfällen kann man nicht sicher auf ein allgemeines Gesetz schliessen',
      'Beispiel: viele weisse Schwäne beweisen nicht «alle Schwäne sind weiss»',
      'Popper: **Falsifikation** statt Verifikation; Theorien müssen **widerlegbar** sein',
      'Eine Theorie gilt nur **vorläufig**, solange sie Widerlegungsversuchen standhält',
    ],
    model:
      'Aus noch so vielen Einzelbeobachtungen folgt kein sicheres allgemeines Gesetz, das ist das Induktionsproblem nach Hume: Tausend weisse Schwäne beweisen nicht, dass alle Schwäne weiss sind. Popper schlägt vor, Theorien nicht zu bestätigen, sondern gezielt zu widerlegen zu versuchen. Wissenschaftliche Theorien müssen falsifizierbar sein und gelten nur vorläufig, solange sie solchen Prüfungen standhalten.',
  },
  {
    id: 'x-paradigma',
    ch: 'grundlagen',
    q: 'Erkläre, was ein Paradigma ist und was ein Paradigmenwechsel bedeutet, mit einem Beispiel aus der Vorlesung.',
    points: [
      'Paradigma: von einer Gemeinschaft geteilte **Grundannahmen, Methoden und Fragen**',
      'Paradigmen unterscheiden sich z. B. im **Gegenstand**, in **Methoden** und im **Menschenbild**',
      'Paradigmenwechsel: grundlegende Neuausrichtung, wenn das alte Paradigma Probleme nicht mehr erklärt',
      'Beispiel: **Kopernikus** oder **Darwins** Evolutionstheorie',
    ],
    model:
      'Ein Paradigma ist das gemeinsame Rahmenwerk einer Forschungsgemeinschaft: was untersucht wird, mit welchen Methoden und auf Basis welcher Annahmen über den Menschen. Ein Paradigmenwechsel ist eine grundlegende Neuorientierung, wenn das alte Rahmenwerk zu viele Probleme nicht mehr lösen kann. Ein Beispiel aus der Vorlesung ist Darwins Evolutionstheorie, die das Bild vom Menschen als Sonderstellung in der Schöpfung grundlegend verändert hat.',
  },
  {
    id: 'x-thorndike-skinner',
    ch: 'lernen',
    q: 'Erkläre den Weg vom Gesetz der Wirkung (Thorndike) zum operanten Konditionieren (Skinner) und wie er sich vom klassischen Konditionieren (Pawlow) unterscheidet.',
    points: [
      'Thorndike: Katzen im **Problemkäfig**, Lernen durch **Versuch und Irrtum**; erfolgreiche Handlungen werden gefestigt (**Gesetz der Wirkung**)',
      'Skinner: **operantes** Verhalten wird vom Organismus **selbst hervorgebracht** und durch **Konsequenzen** gesteuert (Skinner-Box)',
      'Pawlow: Ein neutraler Reiz wird mit einem Reiz gekoppelt, der eine **Reflexreaktion** auslöst → Reiz-Reaktions-Lernen',
      'Unterschied: klassisch = Reiz vor dem Verhalten; operant = **Konsequenz nach** dem Verhalten',
    ],
    model:
      'Thorndike beobachtete Katzen, die durch Versuch und Irrtum lernten, einen Problemkäfig zu öffnen, und formulierte das Gesetz der Wirkung: Handlungen mit befriedigenden Folgen werden gefestigt. Skinner baute daraus das operante Konditionieren aus, bei dem spontan gezeigtes Verhalten über seine Konsequenzen gesteuert wird. Beim klassischen Konditionieren nach Pawlow wird dagegen ein neutraler Reiz mit einem reflexauslösenden Reiz gekoppelt, gelernt wird also eine Reiz-Reaktions-Verbindung vor dem Verhalten, nicht über dessen Folgen.',
  },
  {
    id: 'x-charcot-freud',
    ch: ['psychiatrie', 'tiefen'],
    q: 'Erkläre, wie Freud von Charcots Hypnose über Breuers Fall «Anna O.» zur Psychoanalyse kam.',
    points: [
      'Charcot (Salpêtrière): **Hysterie** mit **Hypnose** untersucht → psychische Ursachen körperlicher Symptome',
      'Breuer behandelte **Anna O.** mit der **Redekur** («talking cure»): Symptome bessern sich durch Aussprechen',
      'Freud ersetzte die Hypnose durch **freie Assoziation** auf der Couch',
      'Daraus entstand das **psychoanalytische Setting** und die Idee des **Unbewussten**',
    ],
    model:
      'Bei Charcot in Paris lernte Freud, dass hysterische Symptome psychische Ursachen haben können und sich mit Hypnose beeinflussen lassen. Breuer berichtete von seiner Patientin Anna O., deren Symptome sich besserten, wenn sie über belastende Erlebnisse sprach, die sogenannte Redekur. Freud übernahm diese Idee, ersetzte die Hypnose aber durch freie Assoziation auf der Couch. Daraus entwickelte er die Psychoanalyse mit dem Unbewussten als zentralem Begriff.',
  },
];
