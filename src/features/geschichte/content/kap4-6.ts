import type { Chapter } from '../model';

/* ═════════════════════════════ 4 Frühe Neuzeit · Block 4 ═════════════════════════════ */

export const kap4: Chapter = {
  id: 'neuzeit',
  nr: 4,
  short: 'Frühe Neuzeit',
  title: 'Frühe Neuzeit: Rationalismus, Empirismus, Materialismus',
  period: '17./18. Jh.',
  epochs: '4',
  block: 'Block 4',
  color: '#0891b2',
  kern: [
    '**Rationalismus** (Descartes): Erkenntnis durch den Verstand – **deduktiv**; Dualismus res cogitans vs. res extensa.',
    '**Empirismus** (Bacon, Hume; Locke: tabula rasa): Erkenntnis durch Erfahrung – **induktiv**.',
    'Beide Verfahren haben Probleme: **Induktionsproblem** (Hume) → **Falsifikation** (Popper). Heute werden beide kombiniert (Kreislauf). (B4/F. 83)',
    '**Materialismus** (La Mettrie, 1748): «Der Mensch als Maschine» – auch die Seele hängt vom Körper ab.',
  ],
  sections: [
    {
      id: 'einbettung',
      title: 'Einbettung',
      blocks: [
        {
          t: 'p',
          text: 'Zeitalter der **Aufklärung** (1650–1800) · **1632** Galilei der Ketzerei angeklagt · **1789** Beginn der Französischen Revolution. Kant: «Habe Mut, dich deines eigenen Verstandes zu bedienen!» (B4/F. 66)',
        },
      ],
    },
    {
      id: 'descartes',
      title: 'Rationalismus – René Descartes',
      blocks: [
        {
          t: 'person',
          name: 'René Descartes',
          dates: '1596–1650',
          tag: 'Rationalismus · Dualismus',
          items: [
            '**Grundsätze:** Es existieren eine Körperwelt und eine Welt des Geistes; in der Welt des Geistes herrscht Vernunft mit logischer Ordnung, die sich in der Körperwelt spiegelt; Erkenntnis durch den **Verstand (deduktiv)**; sittliches Handeln gründet auf Vernunft (Werte). (B4/F. 67)',
            '**«Ich denke, also bin ich»** (cogito ergo sum): radikaler, **methodischer Zweifel** an allem (Sinne, Körper, Erinnerung, Welt) – wie bei einem **Korb mit Äpfeln**, aus dem man alle faulen aussortiert; selbst wenn ein Betrüger mich täuscht, bin ich, der zweifelt/denkt → das **Denken ist die einzige Gewissheit**; Beginn der modernen Subjektivität. (B4/F. 70 + Notiz; LB S. 105)',
            '**Dualistisch:** **res cogitans** (geistige, denkende Substanz, nicht ausgedehnt) vs. **res extensa** (räumlich ausgedehnte Substanz / Körperwelt). (B4/F. 70; LB S. 106)',
            '**Mechanistisch:** **Reflexbogen** (Fuss zieht sich vom Feuer zurück, 1632) – der Körper ist ein Mechanismus, der Gesetzen folgt → deshalb den mechanistischen/materialistischen Vertretern zugerechnet (**aber Seele bleibt eigenständig!**). Der Mechanismus versagt beim Denken; Verbindung von Seele und Körper in der **Zirbeldrüse**. (B4/F. 70; LB S. 104 f.)',
          ],
        },
        { t: 'figure', fig: 'reflex' },
        { t: 'callout', tone: 'achtung', title: 'Folie ≠ Lehrbuch', text: 'LB S. 102 gibt **1596–1649** an; für die Prüfung gilt die Folie: **1596–1650**.' },
      ],
    },
    {
      id: 'empirismus',
      title: 'Empirismus – Francis Bacon und David Hume',
      blocks: [
        {
          t: 'p',
          text: '**Grundsätze:** Welt = Ansammlung von Tatsachen; Erkenntnis durch **Erfahrung mit den Sinnen**; Erfahrungen lassen sich verallgemeinern, ordnen, bearbeiten; Erfahrung ist **stückhaft**; es gibt keine (vorgegebene) Ordnung in der Körperwelt. (B4/F. 76)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Tabula rasa',
              text: '«Leeres Blatt»: Der Geist ist bei Geburt leer, alle Inhalte stammen aus Erfahrung, **keine angeborenen Ideen** (**John Locke, 1690**). (LB S. 114)',
            },
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Francis Bacon',
              sub: '1561–1626',
              bullets: [
                'Formale Logik sei weltfremd, **praktisches Wissen kommt aus Erfahrung** – «**Wissen ist Macht**».',
                '**Verblendung der Wahrnehmung** (durch Kultur, Ideologie, Gewohnheit) → methodische Hilfe nötig.',
                'Empirische Methoden: **Gelegenheitsbeobachtung** vs. **planmässige Beobachtung** (systematische Beobachtung, Experiment). Beispiel: **Magdeburger Halbkugeln** (Guericke, 1657). (B4/F. 72–73; LB S. 101)',
              ],
            },
            {
              title: 'David Hume',
              sub: '1711–1776',
              bullets: [
                'Vorbild **Newton**; Erkenntnis nur aus beobachtbaren Tatsachen.',
                'Ideen «ziehen sich an» wie Körper bei Newton. Prinzipien der Ideenverbindung (**Assoziation**): **Ähnlichkeit** · **raum-zeitliche Nähe** · (**Verursachung**) → Grundlage späterer **Lerntheorien** (Kapitel 12).',
                '**Problem der Kausalität:** Kausalität ist eine rein im Geist vorkommende Idee (wir sehen nur Abfolgen). (B4/F. 78; LB S. 118)',
              ],
            },
          ],
        },
        {
          t: 'p',
          text: '**Locke: Von der Erfahrung zum Wissen in 4 Stufen** – (1) Sinneserfahrung erzeugt einzelne Ideen → (2) durch **Abstraktion** verallgemeinert → (3) mit **Wörtern** benannt → (4) zu **Sätzen** verbunden, was Diskurs und Erörterung ermöglicht. Quellen der Ideen: **sensation** (Wahrnehmung äusserer Dinge) und **reflection** (innere Selbstbeobachtung). (Zus. Levin)',
        },
        {
          t: 'table',
          head: ['Induktive Methode nach J. S. Mill', 'Regel', 'Beispiel → induktiver Schluss'],
          rows: [
            ['**Übereinstimmung**', 'Haben alle Fälle eines Phänomens **einen Umstand gemeinsam**, ist dieser die Ursache.', 'Panikattacken im Lift, im vollen Kino, in der Flugzeugtoilette → die **Enge** löst sie aus (Klaustrophobie).'],
            ['**Unterschied**', 'Unterscheiden sich Situationen mit und ohne Phänomen nur in **einem Umstand**, ist dieser (Teil der) Ursache – Logik von **Experimental- vs. Kontrollgruppe**.', 'Kinder, die Gewaltsendungen sehen, spielen aggressiver als Kinder ohne → Gewaltsendungen machen aggressiv.'],
            ['**Gleichzeitige Änderungen**', 'Verändern sich zwei Phänomene **gemeinsam** (Kovariation), besteht eine Kausalbeziehung – Logik von **UV und AV**.', 'CO₂-Gehalt und Temperatur steigen gemeinsam → CO₂ verursacht die Erwärmung.'],
          ],
          caption: 'Typische Beispiele für induktives Erkennen – mit dem Induktionsproblem: Korrelationen können fehlgedeutet werden, und nie sind alle Fälle beobachtet. (Zus. Levin)',
        },
      ],
    },
    {
      id: 'schliessen',
      title: 'Deduktion, Induktion, Falsifikation',
      blocks: [
        {
          t: 'table',
          head: ['', 'Deduktion (Rationalismus)', 'Induktion (Empirismus)'],
          rows: [
            ['Richtung', 'vom **Allgemeinen aufs Einzelne** (Theorie → Empirie)', 'vom **Einzelnen aufs Allgemeine** (Empirie → Theorie)'],
            ['Beispiele', 'Fische leben im Wasser. Goldfisch Hermann ist ein Fisch. → Hermann lebt im Wasser. · Alle Menschen sind sterblich. Sokrates ist ein Mensch. → Sokrates ist sterblich. · Alle Kinder sind fröhlich. Maria ist ein Kind. → Maria ist fröhlich.', 'Hermann lebt im Wasser, Hermann ist ein Fisch … → Alle Fische leben im Wasser. · Der Truthahn wird täglich gefüttert → «Ich werde immer gefüttert». · Viele weisse Schwäne → «Alle Schwäne sind weiss». · Tests mit Probanden → allgemeine Aussage.'],
            ['Problem', 'Schluss nur so gut wie die (unbewiesene) **Prämisse**; erzeugt kein neues Wissen', '**Induktionsproblem (Hume):** Zeit & Vollständigkeit – nie alle Fälle beobachtet, Schluss nie zwingend richtig'],
          ],
          caption: '(B4/F. 69, 74, 79–80)',
        },
        { t: 'widget', w: 'kreislauf' },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Truthahn-Beispiel (Induktionsproblem)',
          text: 'Der Truthahn wird jeden Tag gefüttert und schliesst, dass es immer so bleibt – bis zum Festtag. Viele Bestätigungen beweisen keine allgemeine Regel. (B4/F. 79)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Falsifikationismus',
              text: '**Karl Popper:** **schwarzer Schwan** – Verwerfung der Hypothese nach einem Gegenbeispiel. Keine Aussage als bewiesen betrachten, solange nicht alle Möglichkeiten geprüft sind; **jede wissenschaftliche Hypothese muss falsifizierbar sein**. Weitere Beispiele [Ergänzung]: «Alle Fische leben im Wasser» – widerlegt durch einen Lungenfisch an Land; «Wasser kocht immer bei 100 °C» – widerlegt im Gebirge. (B4/F. 79 + Notiz; nicht im LB)',
            },
          ],
        },
        {
          t: 'p',
          text: '**Heute:** In der Wissenschaft werden beide Verfahren **kombiniert** (Kreislauf); hypothesenprüfend meist deduktiv [Ergänzung]. (B4/F. 75, 80)',
        },
        { t: 'widget', w: 'schluss-trainer' },
      ],
    },
    {
      id: 'materialismus',
      title: 'Materialismus – La Mettrie',
      blocks: [
        {
          t: 'list',
          items: [
            'Alle Vorgänge und Phänomene der Welt gehen auf **Materielles** zurück; Geistiges ist nicht eigenständig vorhanden. **«Der Mensch als Maschine»** (Julien Offray de **La Mettrie, 1748**; Arzt, 1709–1751). (B4/F. 81 + Notiz; LB S. 112)',
            '**Descartes vs. La Mettrie:** Descartes – Körper mechanisch, aber **eigenständige Seele** (Dualismus); La Mettrie – auch die **Seele hängt vom Körper ab** (z. B. Nahrung stärkt/schwächt die Seele) → **Monismus**.',
            '**Grundmerkmale:** Die Welt unterliegt **Naturgesetzen**; körperliche Dinge sind das **Primäre**, Geistiges ist darauf zurückzuführen. (B4/F. 80–81; LB S. 96)',
            '**Metaphern:** Mensch als **Maschine**, **Uhrwerk** (Bild des Uhrmachers, B4/F. 80); Descartes: Gott als **Brunnenmeister** (LB S. 102); heute oft das **Gehirn als Computer** [Ergänzung].',
          ],
        },
        { t: 'widget', w: 'weltansichten' },
        { t: 'callout', tone: 'notiz', text: '«Denker lassen sich nicht einfach schubladisieren.» – Descartes ist mechanistisch **und** dualistisch, Aristoteles empiristisch **und** (laut LB) beim Geist fast dualistisch. (Notiz)' },
      ],
    },
    {
      id: 'begriffe',
      title: 'Wichtige Begriffe (Karteikarten)',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Aufklärung',
              text: 'Ca. **1650–1800**: «Licht der Vernunft» statt überirdischer Offenbarung. Kant: «Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit» – «**Habe Mut, dich deines eigenen Verstandes zu bedienen!**» (B4/F. 66; LB S. 99)',
            },
            {
              term: 'Rationalismus',
              text: 'Lat. ratio = Vernunft: Erkenntnis durch den **Verstand** (deduktiv); Körperwelt und Welt des Geistes (Dualismus), die Vernunftordnung spiegelt sich in der Körperwelt. Vertreter **Descartes**; knüpft an **Platons Idealismus** an. (B4/F. 67)',
            },
            { term: 'Deduktion', text: 'Schluss vom **Allgemeinen auf das Einzelne** (Theorie → Empirie), typisch für den Rationalismus. Problem: nur so gut wie die Prämissen. (B4/F. 69)' },
            { term: 'Induktion', text: 'Schluss vom **Einzelnen auf das Allgemeine** (Empirie → Theorie), typisch für den Empirismus. Problem: nie zwingend richtig (**Induktionsproblem**). (B4/F. 74)' },
            {
              term: 'Cogito ergo sum',
              text: '**Descartes:** «Ich denke, also bin ich» – nach dem **methodischen Zweifel** an allem bleibt nur gewiss, dass ich zweifle, also denke, also existiere. (B4/F. 70; LB S. 105)',
            },
            { term: 'Res cogitans / res extensa', text: '**Descartes’ Dualismus:** res cogitans = **denkendes**, nicht ausgedehntes Ding (Geist); res extensa = **räumlich ausgedehntes** Ding (Körperwelt). (B4/F. 70; LB S. 106)' },
            {
              term: 'Reflexbogen',
              text: '**Descartes (1632, De homine):** Der Fuss zieht sich vom Feuer zurück, **ohne dass gedacht wird** – der Körper als Maschine. (B4/F. 70; LB S. 104 f.)',
            },
            {
              term: 'Induktionsproblem',
              text: '**David Hume:** Aus noch so vielen Einzelbeobachtungen folgt nie sicher eine allgemeine Regel – Probleme der **Zeit** und **Vollständigkeit**. Beispiel **Truthahn** (gefüttert bis Thanksgiving). (B4/F. 79)',
            },
            {
              term: 'Assoziationsprinzipien (Hume)',
              text: 'Ideen verbinden sich durch **Ähnlichkeit**, **raum-zeitliche Nähe** und **Verursachung**; Kausalität ist nur eine Idee im Geist. Grundlage späterer Lerntheorien. (B4/F. 77–78)',
            },
            {
              term: 'Induktive Methoden nach Mill',
              text: '**John Stuart Mill:** (1) **Übereinstimmung** – gemeinsamer Umstand aller Fälle = Ursache; (2) **Unterschied** – einziger Unterschied zwischen Fällen mit/ohne Phänomen = Ursache (Experimental- vs. Kontrollgruppe); (3) **gleichzeitige Änderungen** – Kovariation deutet auf Kausalität (UV/AV). Alle unterliegen dem **Induktionsproblem**. (Zus. Levin)',
            },
            {
              term: 'Sensation und Reflection (Locke)',
              text: '**John Locke:** Alle Ideen stammen aus Erfahrung – aus **sensation** (Wahrnehmung äusserer Dinge) oder **reflection** (innere Selbstbeobachtung). Stufen: Sinneserfahrung → Abstraktion → Wörter → Sätze. (Zus. Levin)',
            },
            {
              term: 'Gelegenheits- vs. planmässige Beobachtung',
              text: '**Bacon:** Weil Wahrnehmung durch Kultur und Gewohnheit verblendet ist, braucht es Methoden: von der **Gelegenheitsbeobachtung** über die **systematische Beobachtung** bis zum **Experiment** (z. B. Magdeburger Halbkugeln, 1657). (B4/F. 72–73)',
            },
            {
              term: 'Materialismus',
              text: 'Alle Vorgänge gehen auf **Materielles** zurück; die Welt unterliegt Naturgesetzen, Geistiges ist nicht eigenständig. **La Mettrie**, «Der Mensch als Maschine» (1748). (B4/F. 80–81)',
            },
            {
              term: 'Forschungskreislauf',
              text: 'Heute werden **Deduktion** (Theorie → Hypothese → Empirie) und **Induktion** (Daten → Theorie) im **Kreislauf** kombiniert. (B4/F. 80)',
            },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 5 Psychognostik · Block 5 ═════════════════════════════ */

export const kap5: Chapter = {
  id: 'psychognostik',
  nr: 5,
  short: 'Psychognostik',
  title: 'Psychognostik – Menschenkenntnis',
  period: '16.–19. Jh. (Aufklärung)',
  epochs: '4',
  block: 'Block 5',
  color: '#ea580c',
  kern: [
    '**Psychognostik:** körperliche Merkmale als **Seelenzeichen** – Physiognomik (Gesicht/Körper), Phrenologie (Schädel), Graphologie (Handschrift).',
    'Aus Körpermerkmalen lässt sich **nicht zuverlässig** auf Persönlichkeit schliessen. (B5/F. 101)',
    'Kritik **Lichtenberg** (1778); Lombroso bereitet Boden für Rassismus und Eugenik.',
  ],
  sections: [
    {
      id: 'hintergrund',
      title: 'Hintergrund und Motive',
      blocks: [
        {
          t: 'p',
          text: '**Hintergrund:** Bürgertum im Zeichen der Aufklärung – Gestaltung von Beziehungen (Ehe, Freundschaft, Geschäft): *Wie soll man sich einschätzen, wie behandeln?* (B5/F. 87)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Psychognostik (Psychognosis)',
              text: 'Wissen über den Menschen als Gattung, über Typen von Menschen und über individuelle Personen. Kerngedanke: **körperliche Merkmale als Seelenzeichen**. (B5/F. 88; LB S. 135)',
            },
          ],
        },
        {
          t: 'steps',
          items: [
            { title: 'Selbsterkenntnis', text: 'Förderung der Selbsterkenntnis (Zufriedenheit)' },
            { title: 'Pragmatisches Urteil', text: 'Kann ich dieser fremden Person trauen?' },
            { title: 'Philanthropie', text: 'Teilhabe an den Empfindungen der Mitmenschen' },
          ],
        },
        { t: 'p', text: 'Die **drei Motive** der Psychognostik. (B5/F. 88)' },
      ],
    },
    {
      id: 'methoden',
      title: 'Die drei Deutungslehren im Überblick',
      blocks: [{ t: 'widget', w: 'psychognostik' }],
    },
    {
      id: 'physiognomik',
      title: 'Physiognomik – Deutung des Gesichts/Körpers',
      blocks: [
        { t: 'p', text: 'Seit der Antike verbreitet; Überzeugung: **Körperoberfläche weist auf den Charakter hin**. (B5/F. 90)' },
        {
          t: 'person',
          name: 'Giambattista della Porta',
          dates: '1535–1615 · Werk 1593',
          tag: 'Mensch-Tier-Vergleiche',
          items: [
            'Mensch-Tier-Vergleiche (Adler-, Schafs-, Eselmensch …).',
            'Begründung: Körpermerkmale haben **natürliche Ursachen (Klima)** – Körper und Seele entstehen durch Anpassung an **dieselbe Umwelt**; Lebewesen gleicher Umgebung werden sich daher körperlich **und** seelisch ähnlich; dazu **Temperamentenlehre nach Galen**. Schon Galen deutete die Gemütsart an den Augenbrauen. (B5/F. 89–90; LB S. 68, 137–139)',
          ],
        },
        { t: 'figure', fig: 'tiervergleich' },
        {
          t: 'person',
          name: 'Johann Caspar Lavater',
          dates: '1741–1801',
          tag: 'Zürcher Pfarrer',
          items: [
            'Feste Zuordnungen – **hohe Stirn** = Klugheit und Edelmut, **knapper Augenabstand** = List, **gerade Nase** = kalter Verstand.',
            '*Physiognomische Fragmente* (Folie: **1772**; LB: erste Schrift 1772, Fragmente ab 1775).',
            'Begründung: **religiös** (Mensch als Ebenbild Gottes) und **Ganzheitlichkeit** – das Innere (Seele) entspricht dem Äusseren, das Gefüge der Merkmale entscheidet; Physiognomik als **göttliche Offenbarung** und **«schnelles Menschengefühl»** (Intuition), nicht als Wissenschaft. (B5/F. 91; LB S. 139–141)',
            'Lavaters «Test» mit **6 Waisenknaben-Profilen**: die Antworten blieben vage und widersprüchlich → **fehlende Objektivität**. (B5/F. 92–94)',
          ],
        },
        {
          t: 'callout',
          tone: 'zitat',
          title: 'Kritik Lichtenberg (Göttinger Physikprofessor, 1778)',
          text: [
            '«Gelehrte und Narren besitzen oftmals das gleiche Gesicht.»',
            'Der Körper ist für die Anforderungen der Natur gebaut, nicht als Anzeige des Geistes; treffende Urteile beruhen auf **Kleidung, Auftreten, Spuren früherer Handlungen** – nicht auf Gesichtszügen. Sonst müsste, wer eine platt gedrückte Nase bekommt, schadenfroh werden. (B5 Notiz; LB S. 141)',
          ],
        },
        {
          t: 'person',
          name: 'Cesare Lombroso',
          dates: '1836–1909',
          tag: '«geborener Verbrecher»',
          items: [
            'Aus Verbrecherbildern Merkmale ableiten, um Täter im Vorfeld zu erkennen («**geborener Verbrecher**» an Körpermerkmalen erkennbar); **Boden für rassistisches Gedankengut und Eugenik** (gezielte Förderung des Genpools, vgl. Kapitel 11). (B5/F. 96 + Notizen)',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Heute',
          text: '**Kein wissenschaftliches Fundament.** Neuere Studie (**Qin et al., 2016**: 20 Persönlichkeitsmerkmale und IQ aus Gesichtsfotos per maschinellem Lernen): Intelligenz nicht vorhersagbar, nur **Regelbewusstsein** und **Wachsamkeit** schwach. **Angewendet** wird Physiognomik aber weiterhin – in Alltagsurteilen («**erster Eindruck**», B5/F. 95) und in Versuchen mit automatischer Gesichtserkennung. (B5/F. 95–96 + Notizen)',
        },
      ],
    },
    {
      id: 'phrenologie',
      title: 'Phrenologie und Graphologie',
      blocks: [
        {
          t: 'person',
          name: 'Franz Joseph Gall',
          dates: '1758–1828',
          tag: 'Phrenologie – Schädelform',
          items: [
            '**Vermögen** = grundlegende Ausstattungsmerkmale des Menschen: **Fähigkeiten** (z. B. Gedächtnis, Wahrnehmung) und **Neigungen/Motive** (z. B. Nachahmung, Wetteifer); Thomas Reid listete 19. (LB S. 274)',
            'Gall: **20 Vermögen** mit **festem Sitz im Gehirn**; individuell unterschiedliche Ausdehnung des zugehörigen Hirnteils spiegelt sich an der **Schädelform**. Erklärte damit auch Geisteskrankheit und Kriminalität.',
            '**Ausdehnung** = Vermögen stark ausgeprägt; **Delle/Einbuchtung** = schwach ausgeprägt. (B5/F. 97; LB S. 274)',
            'Vorträge in **Wien verboten** (Materialismus, gegen Religion) → ab **1805 Vortragsreise**. Bleibender positiver Beitrag: Idee der **Lokalisation von Hirnfunktionen**. (B5/F. 97 + Notiz; LB S. 275)',
          ],
        },
        { t: 'figure', fig: 'schaedel' },
        {
          t: 'person',
          name: 'Jean-Hippolyte Michon',
          dates: '1806–1881',
          tag: 'Graphologie – Handschrift',
          items: [
            'Gab der Graphologie den Namen (*Système de graphologie*, **1875**): Persönlichkeit drückt sich in der **Motorik** aus → unterschiedliches Schriftbild.',
            'Vorläufer: Lavaters **Pathognomik** (Deutung der Bewegung, z. B. Schriftstärke = Willensstärke). (B5/F. 98; LB S. 141)',
            'Studie **Dazzi & Pedrabissi (2009)**: keine Validität – graphologische Urteile korrelieren **nicht mit den Big Five**. (B5/F. 98)',
          ],
        },
      ],
    },
    {
      id: 'knigge',
      title: 'Menschenbehandlung',
      blocks: [
        {
          t: 'p',
          text: 'Allgemeine Verhaltensregeln und gute Sitten im Sinne der Aufklärung: **Adolph von Knigge** (1752–1796), *Über den Umgang mit Menschen* (**1788**) – praktische Psychologie des Umgangs (Jung/Alt, Arm/Reich, verschiedene Gemütsarten, Leben im Haushalt); Ziel: eigenes Glück und Rücksicht. «Jeder Mensch muss sich in der Welt selbst geltend machen.» Knigge ist **keine Diagnostik**. (B5/F. 100)',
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
            { term: 'Physiognomik', text: 'Deutung des **Gesichts/Körpers** als Zeichen des Charakters; seit der Antike, Vertreter **della Porta**, **Lavater**, **Lombroso**. Kein wissenschaftliches Fundament. (B5/F. 89–96)' },
            { term: 'Phrenologie', text: 'Deutung der **Schädelform**: **Gall** – jedes Vermögen hat ein Hirnfeld; Wölbung = stark, Delle = schwach ausgeprägt. (B5/F. 97)' },
            { term: 'Graphologie', text: 'Deutung der **Handschrift**: Persönlichkeit zeigt sich in der Motorik (**Michon**, 1875). Dazzi & Pedrabissi (2009): keine Validität. (B5/F. 98)' },
            { term: 'Vermögen (Phrenologie)', text: 'Grundlegende Ausstattungsmerkmale des Menschen – **Fähigkeiten** und **Neigungen/Motive**; bei **Gall 20**, je mit eigenem Hirnfeld (Reid: 19). (B5/F. 97; LB S. 274)' },
            { term: 'Pathognomik', text: '**Lavater:** Deutung der **Bewegung** und Mimik (z. B. Schriftstärke = Willensstärke) – Vorläufer der Graphologie. (B5/F. 98; LB S. 141)' },
            { term: 'Motive der Psychognostik', text: '(1) **Selbsterkenntnis** («Erkenne dich selbst») · (2) **pragmatisches Urteil** (Kann ich dieser Person trauen?) · (3) **Philanthropie** (Teilhabe an den Empfindungen anderer). (B5/F. 88)' },
            { term: '«Geborener Verbrecher»', text: '**Lombroso** (1836–1909): Verbrecher seien an Körpermerkmalen erkennbar – Boden für **Rassismus** und **Eugenik**. (B5/F. 96 + Notiz)' },
            { term: 'Lichtenbergs Kritik', text: '**Georg Christoph Lichtenberg (1778):** «Gelehrte und Narren besitzen oftmals das gleiche Gesicht» – der Körper ist für die Natur gebaut, nicht als Auskunft über den Geist. (B5 Notiz; LB S. 141)' },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 6 Psychologie wird Wissenschaft · Block 6 ═════════════════════════════ */

export const kap6: Chapter = {
  id: 'wissenschaft',
  nr: 6,
  short: 'Wissenschaft',
  title: 'Die Psychologie wird eine Wissenschaft',
  period: '2. Hälfte 19. Jh.',
  epochs: '5',
  block: 'Block 6',
  color: '#16a34a',
  kern: [
    '**Emanzipation von der Philosophie:** Naturwissenschaften (Medizin, Physiologie) als Vorbild für Laborforschung. (B6/F. 24, 26)',
    '**Psychophysik:** Weber (eben merkliche Differenz, ΔR/R = const.) und Fechner (E = K · ln R + C).',
    '**Wundt 1879** Leipzig: erstes experimentalpsychologisches Institut; instruierte Selbstbeobachtung, Reaktionszeiten, Elementenpsychologie.',
    'Daneben bleibt die **geisteswissenschaftliche Linie** (Dilthey: verstehen statt erklären; nomothetisch vs. idiographisch).',
  ],
  sections: [
    {
      id: 'hintergruende',
      title: 'Hintergründe',
      blocks: [
        {
          t: 'list',
          items: [
            '**Materialistisches Zeitalter** – Abkehr von der Romantik, Industrialisierung; Fortschritte der Biologie und Medizin; Anwendung empirisch-naturwissenschaftlicher Methoden («Materialisten-Credo»: im Organismus wirken nur physikalisch-chemische Kräfte). (B6/F. 14)',
            'Neuer Geist im Umgang mit Menschen (Fachsprache); **Emanzipation von der Philosophie** – im späten 19. Jh. eigenes Fach an der Universität.',
            '**1894: Margaret Washburn** (1871–1939) erste Frau mit Doktortitel in Psychologie (Cornell University, USA). (B6/F. 15)',
          ],
        },
      ],
    },
    {
      id: 'psychophysik',
      title: 'Psychophysik – Weber und Fechner',
      blocks: [
        { t: 'p', text: '**Beginn der Laboruntersuchungen.**' },
        {
          t: 'defs',
          items: [
            {
              term: 'Eben merkliche Differenz',
              text: '**Ernst Heinrich Weber** (1795–1878, Medizin Leipzig) untersuchte mit **Gewichten**, **Druck auf der Haut** und **Wasserschalen** unterschiedlicher Temperatur, ab wann ein Reizunterschied bemerkt wird → **kleinster wahrnehmbarer Unterschied** (Kriterium: in **50 %** der Fälle erkannt). Innerhalb eines Sinnesgebiets steht er in **konstantem Verhältnis zum Ausgangsreiz**; Konstanten je Sinn: Helligkeit 2–5 %, Hautdruck 3–10 %, Gewichte 2,5–3 %, Linienlänge 1 %. (B6/F. 16 + Notiz; LB S. 213)',
            },
            {
              term: 'Psychophysik',
              text: '**Gustav Theodor Fechner** (1801–1887; Medizin, Physik, Mathematik): «eine exacte Lehre von den functionellen oder Abhängigkeitsbeziehungen zwischen Körper und Seele». Untersuchte das Verhältnis ansteigender Reizstärken zu den Empfindungsintensitäten. **Erweiterte Webers Gesetz**, weil die Weber-Konstanten nur im **mittleren Reizbereich** gelten. (B6/F. 17–18; LB S. 211–214)',
            },
          ],
        },
        { t: 'figure', fig: 'weberfechner' },
        { t: 'widget', w: 'weber' },
        { t: 'widget', w: 'fechner' },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Folie ≠ Lehrbuch',
          text: 'LB-Notation: γ = k (log β − log b) mit b = Absolutschwelle (LB S. 214) – inhaltlich gleich, **Folien-Schreibweise E = K · ln R + C** verwenden.',
        },
      ],
    },
    {
      id: 'wundt',
      title: 'Leipziger Schule – Wilhelm Wundt',
      blocks: [
        {
          t: 'person',
          name: 'Wilhelm Wundt',
          dates: '1832–1920',
          tag: 'Begründer der experimentellen Psychologie',
          items: [
            'Studierte Medizin, Dissertation über das Verhalten der Nerven, Habilitation in Physiologie; Assistent bei **Helmholtz** (LB S. 216). **1874** Professor in **Zürich**, **1875** Ruf nach **Leipzig**, **1879** erstes experimentalpsychologisches Institut, **1883** Zeitschrift *Philosophische Studien*; Vorbild für Neugründungen weltweit. (B6/F. 19)',
            '**Ziel:** seelische Vorgänge auf Grundlage physiologischer Veränderungen erklären, Bewusstsein in **Kleinstbestandteile** zerlegen («Welches sind die Elemente des Bewusstseins? Welche Verbindungen gehen sie ein?») → **Elementenpsychologie**. (B6/F. 22)',
            '**Methode:** **instruierte Selbstbeobachtung** (Introspektion unter kontrollierten Laborbedingungen) und **Reaktionszeiten**. Forschungsschwerpunkte: Psychophysik/Sinnesempfindungen, Apperzeption und Reaktion, Emotionen. (B6/F. 20)',
          ],
        },
        { t: 'widget', w: 'wundt-weg' },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Warum 1879?',
          text: 'LB: 1879 zunächst nur «ein bescheidenes Zimmer für psychologische Versuche», offizielles Institut 1883 (LB S. 226 f.); «Philosophische Studien» laut LB-Tabelle ab 1881. **Für die Prüfung: 1879 = Gründungsjahr**, weil erstmals ein Labor eigens für psychologische Experimente eingerichtet wurde.',
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Apperzeption',
              sub: 'Bemerken eines Bewusstseinsinhaltes',
              text: 'Aktives Verbinden von Vorstellungen. Untersucht mit **Reaktionszeiten**: je mehr und je unähnlichere Reize gleichzeitig, desto langsamer (Tchisch, 1885). (B6/F. 20; LB S. 216 f.)',
            },
            {
              title: 'Verschmelzung',
              sub: 'gleiches Sinnesgebiet',
              text: 'Vorstellungen verbinden sich, sind nicht mehr einzeln erkennbar – z. B. **Summ- und Glockenton**; Töne → Akkord.',
            },
            {
              title: 'Komplikation',
              sub: 'verschiedene Sinnesgebiete',
              text: 'Verbindung aus verschiedenen Sinnesgebieten – z. B. **Glockenton und Stromstoss**.',
            },
          ],
        },
        {
          t: 'list',
          title: 'Emotionen – eine der ersten Emotionstheorien',
          items: [
            '**3 Dimensionen:** **Lust/Unlust**, **Erregung/Beruhigung**, **Spannung/Lösung**; gemessen über physiologische Begleiterscheinungen (Puls, Atmung, Blutdruck) mit Apparaten – z. B. Herzschlag bei Lust langsamer, bei Unlust schneller. (B6/F. 21; LB S. 218)',
            'Empirisch gehalten haben sich v. a. **Lust/Unlust (Valenz)** und **Erregung/Beruhigung (Aktivierung)** – sie bilden die Skalen des heutigen **Self-Assessment-Manikin (SAM)**; gleiche Dimensionen wie beim Temperamentenschema (B2/F. 38). (B6/F. 21 + Notiz)',
          ],
        },
        { t: 'figure', fig: 'wundt-gefuehl' },
        {
          t: 'p',
          text: '**Zweiter Zweig: Völkerpsychologie** (letzte 20 Jahre seines Wirkens): **10 Bände, 1900–1920**: höhere seelische Prozesse über kulturelle Erzeugnisse (Sprache, Mythen, Sitten) erschliessen, die im Labor nicht erforschbar sind; verbindet Natur- und Geisteswissenschaften (LB S. 231) – «Wo das absichtliche Experiment aufhört, da hat die Geschichte für den Psychologen experimentiert» (Wundt, 1863). Mit 88 Jahren in Grossbothen bei Leipzig gestorben. (B6/F. 22)',
        },
      ],
    },
    {
      id: 'usa',
      title: 'Entwicklungen in Europa und den USA',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Europa',
              sub: 'Anfang 19. Jh.',
              text: 'Deutsche Universitäten mit **akademischer Freiheit**; England und Frankreich: viel Wissenschaft, aber Begrenzung auf Physik und Chemie, Einfluss der Religion. (B6/F. 23)',
            },
            {
              title: 'USA',
              sub: '2. Hälfte 19. Jh.',
              bullets: [
                '**1876** Johns Hopkins University (Baltimore) nach deutschem Vorbild.',
                '**1883 G. Stanley Hall** gründet dort das erste experimentalpsychologische Labor der USA.',
                '**1875 William James:** Labor an der Harvard University (Demonstrationen für den Unterricht, weniger experimentell).',
                '**1890** *The Principles of Psychology* – James = «Vater der amerikanischen Psychologie». (B6/F. 23)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'natur-geist',
      title: 'Natur- und Geisteswissenschaften',
      blocks: [
        {
          t: 'p',
          text: 'Siegeszug der Naturwissenschaft. **Wilhelm Dilthey** (1833–1911) führte Ende 19. Jh. (**1883**, LB) **«Geisteswissenschaften»** als Oberbegriff ein: für geistige Werke (Dichtung), gedankliche Konstruktionen (Religion), soziale Systeme (Staat) – als eigenständige Gruppe mit eigener Methode (**verstehen statt erklären**; Hermeneutik). **Grund:** Gegen den «Siegeszug der Naturwissenschaften» wollte er zeigen, dass das **Singuläre, Geschichtliche** nicht durch allgemeine Gesetze, sondern nur in seinem Zusammenhang erfasst werden kann; er bezweifelte die naturwissenschaftliche Ausrichtung der Psychologie. (B6/F. 24; LB S. 209–211, 231)',
        },
        {
          t: 'compare',
          items: [
            { title: 'Nomothetisch', sub: 'Naturwissenschaft', text: '**Allgemeine Gesetze** aufstellen. (B6/F. 24)' },
            {
              title: 'Idiographisch',
              sub: 'Geisteswissenschaft',
              text: 'Das **Einmalige, Individuelle** beschreiben – «… er hat nur Wert, wenn er einmalig ist». Begriffe von **Wilhelm Windelband**. (B6/F. 25; LB S. 232)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Wendepunkt',
          text: 'Die Hinwendung zur **experimentellen, naturwissenschaftlichen Methode** (Labore, Institute) verhalf der Psychologie zum Aufschwung und zur **Emanzipation von der Philosophie**. Heute steht sie überwiegend auf **naturwissenschaftlich-empirischer (nomothetischer)** Seite, nutzt aber auch geisteswissenschaftliche, **idiographische** Zugänge (qualitative Methoden, Einzelfall in der Therapie) – sie bewegt sich zwischen beiden Polen [Ergänzung]. (B6/F. 26; LB S. 224)',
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
            { term: 'Weber-Gesetz', text: '**ΔR/R = k** – der eben merkliche Zuwachs ΔR steht in **konstantem Verhältnis** zum Ausgangsreiz R (Bsp. 400 g → 410 g, 800 g → 820 g; k = 2,5 %). (B6/F. 16)' },
            {
              term: 'Weber-Fechner-Gesetz',
              text: '**E = K · ln R + C** (E = Empfindungsstärke, R = Reizintensität, K = Proportionalitätskonstante, C = Konstante): Der Reiz wächst **geometrisch**, die Empfindung nur **arithmetisch** (logarithmisch). (B6/F. 18; LB S. 214)',
            },
            { term: 'Elementenpsychologie', text: '**Wundts** Ziel: das **Bewusstsein** in seine Elemente zerlegen – Welches sind die Elemente? Welche Verbindungen gehen sie ein, nach welchen Gesetzen? («Bewusstsein» statt «Seele»). (B6/F. 22)' },
            { term: 'Instruierte Selbstbeobachtung', text: '**Wundts Methode:** geschulte Versuchspersonen beobachten unter **kontrollierten Laborbedingungen** ihr Erleben; ergänzt durch **Reaktionszeitmessung** (ms). (B6/F. 20)' },
            { term: 'Apperzeption', text: '**Wundt:** das **Bemerken eines Bewusstseinsinhalts** (aktives Verbinden von Vorstellungen). Formen: **Verschmelzung** (gleiches Sinnesgebiet) und **Komplikation** (verschiedene Sinnesgebiete). (B6/F. 20; LB S. 216)' },
            { term: 'Verschmelzung vs. Komplikation', text: '**Verschmelzung:** Vorstellungen aus dem **gleichen** Sinnesgebiet verbinden sich (Töne → Akkord). **Komplikation:** aus **verschiedenen** Sinnesgebieten (Glockenton + Stromstoss – werden nacheinander erkannt). (B6/F. 20)' },
            { term: 'Gefühlsdimensionen (Wundt)', text: '**Lust/Unlust**, **Erregung/Beruhigung**, **Spannung/Lösung**; gemessen über Puls und Atmung. Gehalten haben sich Valenz und Erregung (SAM). (B6/F. 21)' },
            { term: 'Self-Assessment-Manikin (SAM)', text: 'Heutiges Bildskalen-Verfahren (Männchen-Figuren) zur Einschätzung von **Valenz** und **Erregung** – entspricht den beiden Gefühlsdimensionen Wundts, die sich empirisch gehalten haben. (B6/F. 21 + Notiz)' },
            { term: 'Völkerpsychologie', text: '**Wundts zweiter Zweig** (10 Bände, 1900–1920): höhere geistige Leistungen über **Kulturerzeugnisse** (Sprache, Mythos, Sitte) erforschen – «Wo das absichtliche Experiment aufhört, da hat die Geschichte für den Psychologen experimentiert.» (B6/F. 22; LB S. 231)' },
            { term: 'Geisteswissenschaften', text: 'Von **Wilhelm Dilthey** eingeführter Oberbegriff für Wissenschaften über geistige Werke, gedankliche Konstruktionen und soziale Systeme – Methode **Verstehen** (Hermeneutik) statt Erklären. (B6/F. 24; LB S. 209–211)' },
            { term: 'Nomothetisch', text: '**Gesetzesbildend** – allgemeine Gesetze aufstellen (Naturwissenschaften). Begriff von **Windelband**. (B6/F. 24)' },
            { term: 'Idiographisch', text: 'Das **Einmalige, Individuelle** beschreiben (Geisteswissenschaften) – Windelbands Doppelgänger-Zitat: Wert liegt in der Einzigartigkeit. (B6/F. 25; LB S. 232)' },
            { term: 'Materialisten-Credo', text: 'Überzeugung des 19. Jh.: Im Organismus wirken **nur physikalisch-chemische Kräfte** – Hintergrund für die naturwissenschaftliche Wende der Psychologie. (B6/F. 14)' },
          ],
        },
      ],
    },
  ],
};
