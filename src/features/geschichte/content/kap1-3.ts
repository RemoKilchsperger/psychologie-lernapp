import type { Chapter } from '../model';

/* ═════════════════════════════ 1 Grundlagen · Block 1 ═════════════════════════════ */

export const kap1: Chapter = {
  id: 'grundlagen',
  nr: 1,
  short: 'Grundlagen',
  title: 'Grundlagen der Psychologiegeschichte',
  period: 'systematisch, ohne Zeitachse',
  epochs: '1–7',
  block: 'Block 1',
  color: '#64748b',
  kern: [
    'Psychologie und ihre Geschichte immer im **Kontext ihrer Zeit** sowie der jeweiligen **Menschenbilder** und **Paradigmen** betrachten. (B1/F. 21)',
    '**«Lange Vergangenheit, kurze Geschichte»** (Ebbinghaus 1908): psychologische Fragen seit der Antike – als eigenständige Wissenschaft erst ab **1879** (Wundt, Leipzig). (B1/F. 10)',
    'Modelle des Geschichtsverlaufs (Pongratz, 1984): **Kreis-**, **Halbkreis-** und **Spiralmodell**.',
    '**7 Epochen** nach Schmitthüsen & Krampen (2015) – von Religion & Mythologie bis zur Vermischung der Grenzen. (B1/F. 20)',
  ],
  sections: [
    {
      id: 'was',
      title: 'Was ist Psychologie – und warum ihre Geschichte?',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Psychologie',
              text: 'Griech. **psyche** = Seele, **logos** = Kunde, Wort, Gesetzmässigkeit. «Die wissenschaftliche Untersuchung des Verhaltens von Individuen und ihren mentalen Prozessen» (Zimbardo & Gerrig, 2008). Als **Buchtitel** erst im **16. Jh.** belegt (Marulus um 1520, Goclenius 1590, Casmann 1594); im Deutschen bis ins 18. Jh. «Seelenlehre». (B1/F. 8; LB S. 88)',
            },
            {
              term: 'Funktionen der Psychologiegeschichte',
              text: 'Nach **Lück (2013)**: **Ordnungs-** und **Korrekturfunktion**, erweitert die Perspektive und lehrt **Bescheidenheit**. Erst wer weiss, wie etwas geworden ist, kann Vorhandenes neu sehen (Reuter, 2014). Schönpflug (2024): Psychologie versteht man nur aus ihrer Entwicklung (**historistischer Ansatz**). (B1/F. 9; LB S. 28)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'zitat',
          title: 'Hermann Ebbinghaus (1908)',
          text: '«Die Psychologie hat eine lange Vergangenheit, doch nur eine kurze Geschichte.» → Psychologische Fragen gibt es seit Beginn der Menschheit (in Religion, Philosophie, Medizin), als moderne Wissenschaft erst seit **1879**. (B1/F. 10)',
        },
      ],
    },
    {
      id: 'kritik',
      title: 'Kritische Betrachtungen',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: '… zur Vorlesung',
              bullets: [
                'Akzente und Bewertungen sind unvermeidbar, die Auswahl ist **subjektiv**.',
                '**Popper: Scheinwerfertheorie** – Geschichtsschreibung beleuchtet nur, worauf das Interesse den «Scheinwerfer» richtet; es gibt keine vollständige, neutrale Geschichte. (B1/F. 11)',
              ],
            },
            {
              title: '… zur Geschichtsschreibung',
              bullets: [
                '**«Great man»-Geschichtsschreibung**: Fokus auf grosse Einzelpersonen (vgl. LB S. 116: «Wissenschaft – Werk grosser Männer?»).',
                '**Geschichte schreibt, wer/was überlebt.** · Widersprüchlichkeit einiger Denker.',
                '«Die Wahrheit ist eine Tochter der Zeit» (Francis Bacon). (B1/F. 11)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'modelle',
      title: 'Modelle des Geschichtsverlaufs (Pongratz, 1984)',
      blocks: [
        { t: 'widget', w: 'geschichtsmodelle' },
        { t: 'figure', fig: 'spirale' },
      ],
    },
    {
      id: 'menschenbilder',
      title: 'Menschenbilder',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Menschenbild',
              text: '«Gesamtheit der Annahmen und Überzeugungen, was der Mensch von Natur aus ist, wie er in seinem sozialen und materiellen Umfeld lebt und welche Werte und Ziele sein Leben haben sollte» (**Fahrenberg, 2007**). Jede Epoche hat Vorstellungen davon, was der Mensch ist. (B1/F. 15)',
            },
          ],
        },
        {
          t: 'p',
          text: '**Heute:** Die «Verwaltung» des Menschenbilds ist nicht mehr eindeutig geklärt (früher entschied die Macht – Kirche, Staat), keine Glaubensfrage mehr; Menschenbilder gelten als **Arbeitshypothesen**. (B1/F. 15 + Notiz)',
        },
        { t: 'p', text: 'Auch **innerhalb einer Epoche** bestehen verschiedene Menschenbilder – Beispiele (B1/F. 16):' },
        {
          t: 'compare',
          items: [
            {
              title: 'Freud',
              sub: 'Psychoanalyse',
              text: 'Psychischer Determinismus, Lust-Unlust-Prinzip, dynamisches Unbewusstes → Mensch **nicht selbstbestimmt, triebgesteuert**.',
            },
            {
              title: 'Skinner',
              sub: 'Behaviorismus',
              text: 'Experimentelle Analyse – Funktionen werden der «kontrollierenden Umwelt» zugeschrieben; dem «autonomen Menschen» bleibt immer weniger → **Anreize der Umwelt** entscheidend.',
            },
            {
              title: 'Charlotte Bühler',
              sub: 'Humanistische Psychologie',
              text: 'Intentionale, **selbstbestimmte Ganzheit**, Selbstverantwortung, Orientierung an Werten und Zielen, **Selbstverwirklichung**.',
            },
          ],
        },
      ],
    },
    {
      id: 'paradigmen',
      title: 'Paradigmen',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Paradigma',
              text: 'Griech. **pará** = neben, **deigma** = zeigen → **anerkanntes Orientierungsmodell** zur erfolgreichen Problemlösung; legt fest, was als wissenschaftlich befriedigende Lösung gilt und welche Fragestellungen zulässig sind (Dorsch, 2025). (B1/F. 17) LB: Begriff von **Thomas Kuhn (1962)**; Wissenschaftler bleiben ihrem Paradigma meist treu. (LB S. 304 f.)',
            },
            {
              term: 'Experimentelles Paradigma',
              text: '«Paradigma» heisst in der Psychologie auch **Standard-Versuchsanordnung**, z. B. visuelle Suche – nicht verwechseln! (B1/F. 19)',
            },
          ],
        },
        {
          t: 'list',
          title: 'Paradigmen unterscheiden sich bezüglich …',
          items: [
            'Bild vom Individuum / der Welt',
            'grundlegender Theorien',
            'Forschungsgegenstand / Fragestellungen',
            'Forschungsmethoden (Erhebung, Auswertung)',
            'In der Psychologie entsprechen Paradigmen oft den **Schulen** (z. B. kognitive Psychologie). (B1/F. 19 + Notiz)',
          ],
        },
        {
          t: 'p',
          text: '**Thomas Kuhn (1962):** Wissenschaftsgeschichte als Folge **wissenschaftlicher Revolutionen** (Paradigmenwechsel); dazwischen arbeitet die «Normalwissenschaft» innerhalb eines Paradigmas. Drei Paradigmen der modernen Psychologie: **Behaviorismus**, **Psychodynamik**, **Kognitivismus**. (LB S. 304 f.)',
        },
        {
          t: 'compare',
          items: [
            { title: 'Paradigmenwechsel', sub: 'Beispiele', text: '**Kopernikus** (Sonne statt Erde im Zentrum), **Darwin 1859** (Evolutionstheorie). (B1/F. 18)' },
            {
              title: 'Kein Paradigmenwechsel',
              sub: 'Beispiele',
              text: '**Freuds Todestrieb** = Erweiterung innerhalb der Psychoanalyse; **Autismus-Spektrum** in DSM-5/ICD-11 = Änderung der Klassifikation. (B1/F. 18 + Notiz)',
            },
          ],
        },
        { t: 'widget', w: 'paradigma-check' },
      ],
    },
    {
      id: 'epochen',
      title: 'Einteilung in 7 Epochen (Schmitthüsen & Krampen, 2015)',
      blocks: [
        { t: 'widget', w: 'epochen' },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Epoche 4 (1600–1900) und 5 (Ende 19. Jh.) **überlappen** zeitlich; **1879** gehört zur **Gründungsphase** (Epoche 5). Epoche 3 («Rückkehr zur Religion») reicht von 200 v.d.Z. bis 1600 – das Mittelalter (Block 3) nur von ca. 500 bis 1500. Laut LB sind Epochengrenzen didaktische Hilfsmittel; Übergänge verlaufen langsam. (B1/F. 20; LB S. 86)',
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
            { term: 'Kreismodell', text: 'Modell des Geschichtsverlaufs: Alles kehrt **identisch** wieder, kein Fortschritt – «Ewige Wiederkehr des Gleichen» (**Nietzsche**). (B1/F. 12)' },
            { term: 'Halbkreismodell', text: 'Modell des Geschichtsverlaufs: **Entstehen – Höhepunkt – Vergehen** (**Vorsokratiker**). (B1/F. 12)' },
            {
              term: 'Spiralmodell',
              text: 'Modell des Geschichtsverlaufs: Grundfragen kehren wieder, aber **auf neuer Ebene** – «In der Geschichte ist alles zugleich neu und alt» (**Schmidt-Biggemann**). Die Vorlesung arbeitet mit diesem Modell. (B1/F. 12–13)',
            },
            {
              term: 'Wiederkehrende Begriffspaare',
              text: 'Körper–Seele · Induktion–Deduktion (Empirismus–Rationalismus) · Glauben–Wissen · Objekt–Subjekt · Person–Situation / Anlage–Umwelt · Wahrheit–Nutzen – sie bilden die «Windungen» der Spirale. (B1/F. 13)',
            },
            {
              term: 'Scheinwerfertheorie',
              text: '**Karl Popper:** Beobachtung ist **nie voraussetzungslos** – Fragen und Theorien beleuchten wie ein Scheinwerfer nur einen Ausschnitt; jede Geschichtsdarstellung ist **selektiv**. (B1/F. 11)',
            },
            {
              term: '«Great man»-Geschichtsschreibung',
              text: 'Geschichte wird als Werk **grosser Einzelpersonen** erzählt; Schüler, Mitarbeitende und besonders Frauen geraten aus dem Blick. Verwandt: «Geschichte schreibt, wer überlebt». (B1/F. 11; LB S. 116)',
            },
            {
              term: 'Paradigmenwechsel',
              text: 'Nach **Kuhn (1962)** eine wissenschaftliche Revolution, die ein Paradigma ablöst – z. B. Kopernikus, **Darwin (1859)**. Kein Paradigmenwechsel: Freuds Todestrieb, Autismus-Spektrum in DSM-5. (B1/F. 18; LB S. 304)',
            },
            {
              term: 'Epochen (Schmitthüsen & Krampen, 2015)',
              text: '1 Religion & Mythologie (2000–500 v.d.Z.) · 2 Beginn des wissenschaftlichen Denkens (500–200 v.d.Z.) · 3 Rückkehr zur Religion (200 v.d.Z.–1600) · 4 Ausdifferenzierung der Wissenschaften (1600–1900) · 5 Gründungsphase (Ende 19. Jh.) · 6 Konsolidierung (1900–1960) · 7 Vermischung der Grenzen (seit 1960). (B1/F. 20)',
            },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 2 Antike · Block 2 ═════════════════════════════ */

export const kap2: Chapter = {
  id: 'antike',
  nr: 2,
  short: 'Antike',
  title: 'Antike: Seelen-, Erkenntnis- und Charakterlehren',
  period: 'ca. 800 v.d.Z.–500 n.d.Z.',
  epochs: '1–2',
  block: 'Block 2',
  color: '#2563eb',
  kern: [
    'Antike Grundpositionen wirken bis heute: **Platon** (dualistisch, Idealismus) vs. **Aristoteles** (monistisch, Erfahrung). (B2/F. 40)',
    'Gefühle: **Stoiker** = Krankheiten der Seele (Ziel Ataraxie) vs. **Epikur** = Kraftquellen des Lebens (mit Mässigung).',
    'Charakterlehren: **Säftelehre** (Hippokrates) → **4 Temperamente** (Galen); **30 Charakterbilder** (Theophrast).',
  ],
  sections: [
    {
      id: 'rahmen',
      title: 'Rahmen und zwei Erkenntnislehren',
      blocks: [
        {
          t: 'p',
          text: 'Griechisch-römische Antike; Philosophieschulen mit Naturkunde (Physik), Logik (Grammatik, Rhetorik, Dialektik) und Ethik. **Theoretische Philosophie** = Wissen in Ist-Form (Was-, Wie-, Warum-Frage); **praktische Philosophie** = Kunstlehre, Regeln in Wenn-Dann-Form. Leitfrage: *Aus welchen Quellen stammen Erkenntnisse?* (B2/F. 29)',
        },
        {
          t: 'defs',
          items: [
            { term: 'Empirismus', text: 'Griech. **empeiria** = Erfahrung: Erkenntnis aus der Erfahrung. Kritik in der Antike: unzureichend. (B2/F. 30)' },
            { term: 'Idealismus', text: 'Griech. **idea** = Gestalt, Urbild: Ideenlehre nach **Platon** – Höhlengleichnis. (B2/F. 30)' },
          ],
        },
      ],
    },
    {
      id: 'sokrates',
      title: 'Sokrates',
      blocks: [
        {
          t: 'person',
          name: 'Sokrates',
          dates: '470–399 v.d.Z.',
          tag: '«Der sprechende Philosoph»',
          items: [
            'Hinterliess **keine eigenen Schriften** – überliefert durch **Platon** (und Xenophon); die Philosophen vor ihm heissen **Vorsokratiker**. (B2/F. 39; LB S. 31, 39)',
            '**«Ich weiss, dass ich nichts weiss.»** → Einsicht in die Grenzen des eigenen Wissens als Ausgangspunkt des **Fragens statt Belehrens**.',
            '**Sokratischer Dialog – Mäeutik** («Hebammenkunst» [Ergänzung]): Durch Fragen wird **Nichtwissen in Wissen** verwandelt; Fragen decken **Widersprüche** auf und können **kognitive Dissonanz** auslösen (moderner Begriff: Festinger, 1957) → Umdenken. (B2/F. 39)',
            'Ablauf der Mäeutik in zwei Schritten: **Elenktik** («Kunst der Überführung»: das Gegenüber wird durch Nachfragen seines Nichtwissens überführt) → **Protreptik** («Kunst der Hinwendung»: weiteres Fragen führt zur eigenen Einsicht). Sokrates gab dabei vor, selbst nichts zu wissen (**sokratische Ironie**) – «Nur die Erkenntnis, die von innen kommt, ist wahre Einsicht.» (Zus. Levin)',
            'Philosophierte öffentlich auf dem **Marktplatz** mit Menschen aller Schichten; wurde wegen **Gottlosigkeit und Verführung der Jugend** angeklagt und starb durch den **Schierlingsbecher** (Gift). (Zus. Levin)',
          ],
        },
      ],
    },
    {
      id: 'platon',
      title: 'Platon – dualistisch, idealistisch',
      blocks: [
        {
          t: 'person',
          name: 'Platon',
          dates: '427–347 v.d.Z.',
          tag: 'dualistisch · Idealismus',
          items: [
            'Athener Philosoph, **Schüler des Sokrates** (zeichnete dessen Dialoge auf); gründete **385 v. Chr.** die erste Philosophieschule (**Akademie**). (LB S. 39)',
            '**Idealismus:** Gültigkeiten liegen *hinter* den Gegebenheiten. **Ideenwelt** (Urbild: unvergänglich, unveränderlich) vs. **Körperwelt** (Abbild: vergänglich, veränderlich). Sinnliche Erfahrung gibt keinen Aufschluss über das Wesentliche; Erkenntnis durch **Denken / Wiedererinnerung** an die Ideen. (B2/F. 32)',
            '**Höhlengleichnis:** Menschen sehen in der Höhle nur Schatten der Gegenstände draussen → die erfahrbare Welt ist nur Schatten der idealen Welt; Wahrheit erfordert, über die Wirklichkeit hinaus in die Welt der Ideen vorzudringen. (LB S. 42)',
          ],
        },
        { t: 'widget', w: 'platon-erkenntnis' },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Wagengleichnis',
          text: 'Seele = **geflügeltes Wagengespann**; beim Menschen ist ein Ross edel, das andere «von entgegengesetzter Zucht» → Lenkung schwierig. Die **Denkseele** soll Begierde und Entschlüsse beherrschen wie ein tüchtiger **Wagenlenker**. (B2/F. 33; LB S. 43, 50)',
        },
      ],
    },
    {
      id: 'aristoteles',
      title: 'Aristoteles – monistisch',
      blocks: [
        {
          t: 'person',
          name: 'Aristoteles',
          dates: '384–322 v.d.Z.',
          tag: 'monistisch · Erfahrung',
          items: [
            '**Schüler Platons** und Lehrer an dessen Akademie (Notiz), eigene Schule (**Lykeion**, «Peripatetiker» = Philosophieren im Gehen) **335 v. Chr.** (LB S. 39); zuvor Lehrer des jungen **Alexander des Grossen** (Zus. Levin). **Erster Systematiker:** Gedanken systematisch entwickelt; **Logik & Analytik** (Widerspruchsfreiheit: ein Satz ist entweder wahr oder falsch).',
            'Betonte den **Einfluss der Umwelt**: «Nichts sei im Bewusstsein, was nicht zuvor in den Sinnen gewesen ist.» (B2/F. 35)',
            '**Seele als Zweckursache / Zielgerichtetheit** (**Entelechie**, griech. telos = Ziel): Seele ist die Form/Gestalt des Körpers, die ihn auf seine Ziele ausrichtet → Parallele zur **Aktualisierungs-/Selbstverwirklichungstendenz** der Humanistischen Psychologie. (B2/F. 34; LB S. 43 f.)',
            '**Leib-Seele:** Seele kann ohne Körper nicht bestehen (monistisch). **Sehkraft-Analogie:** «Wäre das Auge ein Lebewesen, so wäre die Sehkraft seine Seele.» (B2/F. 34; LB S. 44)',
          ],
        },
        { t: 'widget', w: 'teilseelen' },
        {
          t: 'callout',
          tone: 'achtung',
          title: 'Folie ≠ Lehrbuch',
          text: 'Laut LB macht Aristoteles für den **Geist** eine Ausnahme (vom Körper getrennt, unsterblich) und nähert sich damit Platons Dualismus. **Prüfungsvariante bleibt: Aristoteles = Monist.** Auch das Zitat «Nichts sei im Bewusstsein …» schreibt die Folie Aristoteles zu; in der lateinischen Fassung stammt es aus der aristotelischen Schule (Thomas von Aquin) [Ergänzung]. (LB S. 45)',
        },
      ],
    },
    {
      id: 'gefuehle',
      title: 'Gefühle in der Antike',
      blocks: [
        {
          t: 'compare',
          items: [
            {
              title: 'Stoiker',
              sub: 'ca. 200 v.d.Z.–300 n.d.Z.',
              bullets: [
                'Gefühle und Begierden = **Krankheiten der Seele**.',
                'Ziel: **Ataraxie** (Seelenruhe, Unerschütterlichkeit) bzw. **Apathie** (Freiheit von Leidenschaften) – am besten in einem geordneten Leben; Selbstkontrolle, Abhärtung. (B2/F. 36; LB S. 52)',
                '**Weshalb?** Gefühle («unvernünftiges Flattern») sind Folge seelischer Zerrüttung und belasten die Seele zusätzlich; Glück liegt im **Einklang mit der Natur** und dem Kosmos. (LB S. 52)',
              ],
            },
            {
              title: 'Epikureismus',
              sub: 'Epikur 341–271 v.d.Z.',
              bullets: [
                '**Gartenschule**; Gefühle = **Kraftquellen des Lebens** und Grundlage des Glücks (Lust). (B2/F. 36)',
                'Drei Begierden: **natürliche & notwendige** · **natürliche & nicht notwendige** · **eingebildete** – nur die erste verdient Befriedigung → **Mässigung** (übersteigerter Genuss kippt in Unlust, z. B. Übelkeit nach Völlerei [Ergänzung]). (LB S. 53 f.)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'charakter',
      title: 'Charakterlehren',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Säftelehre (Humoralpathologie)',
              text: 'Früher Vertreter **Hippokrates von Kos** (460–370 v.d.Z.; LB: 460–380) – Körper enthält **Blut, Schleim, gelbe und schwarze Galle** → Gesundheit/Krankheit. (B2/F. 38; LB S. 32) Gesund = **Eukrasie** (ausgewogene Mischung), krank = **Dyskrasie** (schlechte Mischung); Krankheit wird **rational** aus Beobachtung erklärt statt als göttlich – Abkehr von der Tempelmedizin des Heilgottes Asklepios. (Zus. Levin)',
            },
            {
              term: 'Temperamentenlehre (Galen)',
              text: '**Galen** (Galenos von Pergamon, ca. 129–199 n.d.Z.) überträgt die Säftelehre auf den **Charakter**: Der vorherrschende Saft bestimmt das Verhalten → **4 Temperamente** (materialistische Theorie). (B2/F. 38; LB S. 67)',
            },
            {
              term: 'Charakterbilder (Theophrast)',
              text: '**Theophrast** (ca. 371–281 v.d.Z., Schüler des Aristoteles): **30 Charakterbilder** (griech. charakter = eingeritztes Kennzeichen) – Stereotype aus **beobachtbarem Verhalten**, z. B. der Schmeichler, der Geizige, der Verleumder. Aus Beobachtung mehrerer ähnlicher Personen → Typen; alle negativ, moralisch-erzieherischer Zweck. (B2/F. 37; LB S. 57 f.)',
            },
          ],
        },
        { t: 'widget', w: 'temperamente' },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Spirale: Aktivierung × Valenz',
          text: 'Die vier Temperamente lassen sich auf zwei Dimensionen anordnen – **Aktivierung** und **Valenz**. Genau diese Dimensionen kehren in **Wundts Gefühlsdimensionen** (Erregung/Beruhigung, Lust/Unlust) und im heutigen Self-Assessment-Manikin wieder (Kapitel 6). (B2/F. 38 + Notiz)',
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
            {
              term: 'Höhlengleichnis',
              text: '**Platon:** Gefesselte Menschen sehen in einer Höhle nur die **Schatten** der Dinge und halten sie für die Wirklichkeit → die Sinne zeigen nur Abbilder; wahre Erkenntnis erfordert **Denken** (Ideenwelt). (B2/F. 31; LB S. 42)',
            },
            {
              term: 'Ideenwelt (Reich der Ideen)',
              text: '**Platon:** unvergängliche, unveränderliche **Urbilder** (griech. idea); die Körperwelt ist ihr vergängliches **Abbild**. Erkenntnis durch **Wiedererinnerung** an die Ideen. (B2/F. 32; LB S. 41 f.)',
            },
            {
              term: 'Dualismus',
              text: 'Körper und Seele sind **zwei getrennte** Wesenheiten. **Platon:** Der Körper ist von Natur aus tot, die Seele belebt ihn; nur die Denkseele ist unsterblich. Später: Augustinus, Descartes. (B2/F. 33; B4/F. 81)',
            },
            {
              term: 'Monismus',
              text: 'Körper und Seele bilden eine **untrennbare Einheit** – keine Seele ohne Körper. **Aristoteles** (Seele = Form des Körpers), später **La Mettrie** (materialistisch). (B2/F. 34; B4/F. 81)',
            },
            {
              term: 'Teilseelen nach Platon',
              text: '**begehrende** Seele (Unterleib, Handwerker) · **zielstrebige/mutige** Seele (Brust, Krieger) · **denkende** Seele (Kopf, Herrscher; unsterblich). Bild: **Wagenlenker** mit zwei ungleichen Pferden. (B2/F. 33)',
            },
            {
              term: 'Seelenteile nach Aristoteles',
              text: '**vegetative** Seele (Ernährung, Wachstum, Fortpflanzung – Pflanze) · **animalische** Seele (Begierden, Empfindung, Bewegung – Tier) · **denkende** Seele (nur Mensch); zusammen eine Gesamtseele. (B2/F. 34)',
            },
            {
              term: 'Entelechie',
              text: '**Aristoteles:** Die Seele ist die **Form/Zweckursache** des Körpers und richtet ihn auf seine **Ziele** aus (griech. telos = Ziel); Organe sind durch Stoff und Form für Zwecke geeignet (Herz → Bluttransport, Auge → Sehen). (B2/F. 34; LB S. 44)',
            },
            {
              term: 'Syllogismus',
              text: 'Von **Aristoteles** formalisierte Schlussform: aus **zwei Prämissen** folgt ein **Schluss** («Alle Menschen sind sterblich – Sokrates ist ein Mensch – also ist Sokrates sterblich»); dazu der **Satz vom Widerspruch**. (B2/F. 35)',
            },
            {
              term: 'Mäeutik',
              text: '**Sokrates:** «Hebammenkunst» – durch gezieltes **Fragen** Wissen selbst «zur Welt bringen» lassen; deckt Widersprüche auf (kognitive Dissonanz). (B2/F. 39)',
            },
            {
              term: 'Elenktik und Protreptik',
              text: 'Die zwei Schritte der **sokratischen Mäeutik**: **Elenktik** = Überführung – durch Nachfragen erkennt das Gegenüber sein **Nichtwissen**; **Protreptik** = Hinwendung – weiteres Fragen führt es zur **eigenen Einsicht**. (Zus. Levin)',
            },
            {
              term: 'Eukrasie / Dyskrasie',
              text: '**Säftelehre (Hippokrates):** **Eukrasie** = ausgewogene Mischung der vier Säfte = Gesundheit; **Dyskrasie** = gestörte Mischung = Krankheit. Behandlung soll das Gleichgewicht wiederherstellen (Aderlass, Brech- und Abführmittel, Diät). (Zus. Levin)',
            },
            {
              term: 'Ataraxie / Apathie',
              text: '**Stoa:** Ataraxie = Seelenruhe, Unerschütterlichkeit; Apathie = Freiheit von Leidenschaften. Ideal, weil Gefühle als **Krankheiten der Seele** gelten. (B2/F. 36; LB S. 52)',
            },
            {
              term: 'Hedonismus (Epikur)',
              text: 'Lust und Gefühle sind **Kraftquelle** und Grundlage des Glücks – aber mit **Mässigung**, denn Übermass führt zu Unlust. Drei Begierden: natürlich & notwendig · natürlich & nicht notwendig · eingebildet. (B2/F. 36; LB S. 53 f.)',
            },
            {
              term: 'Theoretische vs. praktische Philosophie',
              text: '**Theoretisch** = Wissen in Ist-Form (Was-, Wie-, Warum-Fragen); **praktisch** = Kunstlehre, Regeln in **Wenn-dann-Form**. (B2/F. 29)',
            },
          ],
        },
      ],
    },
  ],
};

/* ═════════════════════════════ 3 Mittelalter · Block 3 ═════════════════════════════ */

export const kap3: Chapter = {
  id: 'mittelalter',
  nr: 3,
  short: 'Mittelalter',
  title: 'Mittelalter, Humanismus, Renaissance',
  period: 'ca. 500–1600',
  epochs: '3',
  block: 'Block 3',
  color: '#7c3aed',
  kern: [
    'Seelen- und Erkenntnislehre vom **Christentum** geprägt – ausgewählte antike Lehren werden **übernommen und umgedeutet**: **Augustinus ↔ Platon**, **Thomas ↔ Aristoteles**. (B3/F. 47, 59)',
    'Die **islamische Blütezeit** bewahrt und entwickelt antikes Wissen weiter und gibt es an Europa weiter.',
    'Ab dem 14. Jh. **Humanismus, Renaissance, Reformation** → Psychologie als freie Kunst; **Montaigne**: Skepsis und kognitiver Konstruktivismus.',
  ],
  sections: [
    {
      id: 'rahmen',
      title: 'Rahmen',
      blocks: [
        {
          t: 'list',
          items: [
            '**500 n.d.Z.** Fall Westroms bis **1500** (Entdeckung Amerikas, Reformation). Zusammenleben in Zentraleuropa durch religiöse Maximen und Bibelauslegung geregelt; viele philosophische Richtungen als **unchristlich abgelehnt**. (B3/F. 46)',
            '**380** Christentum Staatsreligion · **529** Schliessung von Platons Akademie · **1215** Verbot, Aristoteles’ Metaphysik und Physik in Paris zu lehren. **Haltung der Autoritäten:** weltliches Wissen ist dem Glauben **untergeordnet**; Widerspruch zum **Dogma** gilt als **Häresie**. (B3/F. 45–46; LB S. 70, 82)',
            'Wissen wurde in **Klöstern** gepflegt (Abschriften, naturkundliche und medizinische Forschung; Klosterschulen, später Dom- und Pfarrschulen) (LB S. 80); ab dem 11. Jh. an **Universitäten unter kirchlicher Aufsicht**: **1088 Bologna**, 1365 Wien, 1460 Basel – je vier Fakultäten (Theologie, Medizin, Recht, Philosophie/freie Künste). (B3/F. 46)',
          ],
        },
        {
          t: 'callout',
          tone: 'zitat',
          title: 'Pongratz (1984)',
          text: '«Das Christentum hat keine von Grund auf neue Seelenlehre entwickelt. Es hat das platonische und aristotelische Gedankengut übernommen und nach christlichem Geiste umgeformt.» (B3/F. 47)',
        },
        { t: 'widget', w: 'erbe' },
      ],
    },
    {
      id: 'augustinus',
      title: 'Aurelius Augustinus',
      blocks: [
        {
          t: 'person',
          name: 'Aurelius Augustinus',
          dates: '354–430',
          tag: 'Kirchenvater · ↔ Platon',
          items: [
            'Bischof und **Kirchenvater**; Hauptarchitekt der frühen christlichen Philosophie. Werk: *Über den Gottesstaat* – christliche Version von **Platons «Staat»**. **Anlehnung an Platon:** Dualismus, Abwertung des Körperlichen. (B3/F. 48)',
            '**Erkenntnis:** **Glauben als Erkenntnisprinzip** – Teilhabe am Gottesgeist durch Selbsterfahrung (göttliche Erleuchtung, Lichtmetapher; «Glaube führt zu Wissen und Wissen zu Glauben»). (B3/F. 48; LB S. 74)',
            '**Introspektion** (lat. introspectus = Hineinsehen): *Bekenntnisse* (397) – Selbstbeobachtung als Erkenntnisquelle, z. B. Beschreibung des Gedächtnisses als **«weite Paläste»** voller Bilder. Seelische Funktionen nach der Zeit: **memoria** → Vergangenheit, **intellectus** → Gegenwart, **voluntas** → Zukunft. (B3/F. 49; LB S. 74 f.)',
            '→ Die Introspektion wird später **Methode der frühen experimentellen Psychologie** (Wundt, Würzburger Schule).',
          ],
        },
      ],
    },
    {
      id: 'hildegard',
      title: 'Hildegard von Bingen',
      blocks: [
        {
          t: 'person',
          name: 'Hildegard von Bingen',
          dates: '1098–1179',
          tag: 'Benediktinernonne',
          items: [
            '«Schrieb» über Musik, Heilkunde, Theologie/Philosophie. **Erkenntnisquelle: Visionen.**',
            'Besonders bekannt für **Heilkunde** im Rahmen der Säftelehre (warm/kalt), z. B. Zitronenblätter in Wein gegen Fieber, Kräuter, Kopfwärmer (vgl. Kapitel 8). (B3/F. 50; LB S. 80)',
          ],
        },
      ],
    },
    {
      id: 'islam',
      title: 'Blütezeit des Islams («Islamic golden age»)',
      blocks: [
        {
          t: 'list',
          items: [
            'Weiterentwicklung griechischer und römischer Philosophie, **weg von den Einschränkungen christlicher Lehren**.',
            'Unter **Kalif al-Ma’mun** (Regierungszeit 813–833 [Ergänzung]): **Bagdad** als Zentrum, Rationalismus der Mu’tazila, **Toleranz** gegenüber Religionen/Kulturen; Verschmelzung mit griechischem Rationalismus → humanistische Bewegung, wie sie erst im 15. Jh. in Italien wiederkehrt (Al-Khalili, 2011).',
            'Bedeutung für Europa: Während die Kirche antike Philosophie einschränkte, wurden griechische Werke in der islamischen Welt **übersetzt, bewahrt und weiterentwickelt** – und gelangten später wieder nach Europa. (B3/F. 51–52)',
            'Al-Ma’mun liess im **«Haus der Weisheit»** (*bait al-hikma*, Bagdad; Bibliothek und Akademie zugleich) Schriften aus aller Welt ins **Arabische** übersetzen. Arabisch wurde zur Sprache der Wissenschaft; es forschten Muslime, Juden, Christen und Perser gemeinsam. Wissen wurde auch in **Madrasas** (Lehrstätten mit eigener Bibliothek: Recht, griechische Naturphilosophie, Mathematik, Astronomie) weitergegeben. (Zus. Levin)',
            'Die Übersetzer **kommentierten, systematisierten und interpretierten** das antike Erbe. Über **lateinische Übersetzungen** dieser arabischen Texte (v. a. aus Spanien) kam Aristoteles im Hochmittelalter zurück nach Europa – und wurde zur Grundlage der **Scholastik** (Thomas von Aquin). (Zus. Levin)',
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Alhazen (Ibn al-Haitham)',
              sub: '965–1039 · «Erneuerer der Optik»',
              bullets: [
                '**Experimentelles Vorgehen:** Mit Rohr, Formeln und geometrischen Skizzen zeigte er, dass sich **Licht geradlinig** ausbreitet und wir Gegenstände sehen, weil sie Licht **aussenden oder reflektieren** (statt «tastender» Sehstrahlen aus dem Auge).',
                'Beschrieb das **Auge** (Linse, Glaskörper) und die **Camera obscura** (Bild steht auf dem Kopf); sein Wissen führte zum **Lesestein** (Lupe). (Zus. Levin)',
              ],
            },
            {
              title: 'Averroes (Ibn Rushd)',
              sub: '1126–1198 · Córdoba (Spanien)',
              bullets: [
                'Versah die Werke des **Aristoteles mit Kommentaren** – prägte damit das Denken der späten **Scholastiker**.',
                'Trennte **Religion** («für das Volk») und **Philosophie** («für die Gelehrten»); der Koran fordere zum Nachdenken auf. Wurde des Frevels angeklagt, seine Philosophie abgelehnt. (Zus. Levin)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'thomas',
      title: 'Thomas von Aquin – Scholastik',
      blocks: [
        {
          t: 'person',
          name: 'Thomas von Aquin',
          dates: '1225–1274',
          tag: 'Scholastik · ↔ Aristoteles',
          items: [
            'Dominikaner, lehrte in **Paris**, Kirchenlehrer [Ergänzung]. **Scholastik** = Philosophie/Theologie an Schulen und Universitäten **unter kirchlicher Kontrolle**; Glaubenssätze mit antiker (v. a. aristotelischer) Logik begründen [Ergänzung]. Thomas: christliche Weisheit vollendet sich erst in der **Verbindung von Glauben und Wissen** (Philosophie der Theologie untergeordnet, aber aufgewertet). (B3/F. 54; LB S. 83)',
            'Antike Philosophie als **«Immunisierung»** der Auslegung: antike Autoritäten stützen/stärken die christliche Lehre gegen Kritik.',
            '**Übernahme der aristotelischen Seelenlehre:** Pflanzen-, Tier- und Geistseele; Erkenntnis beginnt mit der sinnlichen Wahrnehmung. (B3/F. 55)',
            '**Neu:** gleichwertige Einbeziehung der **Motivation** neben der **Kognition**; die **höheren Funktionen lenken die niederen**. Die Seele lebt nach dem Tod weiter. (LB S. 83–85)',
          ],
        },
        {
          t: 'callout',
          tone: 'zitat',
          title: 'Thomas von Aquin',
          text: '«Die Seele verhält sich zum Leib, wie der Schiffer zu seinem Boot, wie der Mensch zu seiner Kleidung.» → Beispiel für den Übertrag aristotelischer Logik; Seele lenkt/nutzt den Körper, bleibt aber von ihm unterscheidbar. (B3/F. 54)',
        },
        { t: 'widget', w: 'thomas-funktionen' },
      ],
    },
    {
      id: 'humanismus',
      title: 'Humanismus, Renaissance, Reformation',
      blocks: [
        {
          t: 'p',
          text: 'Anfänge im **14. Jh.** **Humanismus:** Freiheit und Lebensfreude als Gebote der Menschlichkeit · **Renaissance:** künstlerische Bewegung · Bürgergesellschaft mit zunehmendem Selbstbewusstsein; Dogmatik und Zentralgewalt der Kirche angefochten. **Reformation:** Martin Luther (1483–1546), **1521** Abwendung vom Papst. → **Psychologie als freie Kunst.** (B3/F. 56)',
        },
        {
          t: 'person',
          name: 'Michel de Montaigne',
          dates: '1533–1592',
          tag: 'Skepsis · kognitiver Konstruktivismus',
          items: [
            '**«Ich enthalte mich»** (Skepsis): genau beobachten, präzise beschreiben, Urteil zurückhalten – «Besser unentschieden bleiben, als einem Prinzip verfallen, auch nicht dem meinen.» (B3/F. 57)',
            '**Kognitiver Konstruktivismus:** «Wären aber die Dinge wirklich das, für was wir sie halten, so müssten alle Menschen sie gleich empfinden.» → Wirklichkeit wird subjektiv konstruiert; Grundgedanke kognitiver Ansätze der heutigen **Psychotherapie** (Bewertungen statt Dinge selbst) [Ergänzung]. LB: soziale Umstände und Meinungen prägen Charakter und Verhalten. (B3/F. 57; LB S. 147)',
            'Essays über Alltagsthemen, u. a. **Impotenz** (Essay «Über die Kraft der Einbildung»): Montaigne half einem Freund mit einem angeblich wirksamen **Amulett samt Ritual** – es wirkte über **Suggestion/Einbildungskraft** (heute: **Placeboeffekt**) [Ergänzung]. (B3/F. 57)',
          ],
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
            { term: 'Dogma', text: 'Von der Kirche verbindlich zur **göttlichen Wahrheit** erklärte Lehre; Widerspruch dazu gilt als **Häresie** (Ketzerei). (B3/F. 45)' },
            {
              term: 'Christliche Umdeutung antiker Lehren',
              text: 'Das Christentum entwickelte **keine neue Seelenlehre**, sondern formte Platon (→ **Augustinus**) und Aristoteles (→ **Thomas von Aquin**) christlich um (**Pongratz, 1984**). (B3/F. 47)',
            },
            {
              term: 'Introspektion',
              text: 'Lat. introspectus = Hineinsehen: **Selbstbeobachtung** als Erkenntnisquelle – bei **Augustinus** (*Bekenntnisse*, 397); später Methode der frühen experimentellen Psychologie (Wundt, Würzburg). (B3/F. 49)',
            },
            {
              term: 'Illumination (göttliche Erleuchtung)',
              text: '**Augustinus:** Erkenntnis durch Teilhabe am Gottesgeist – **Lichtmetapher**; Glaube ist neben der Vernunft Erkenntnisprinzip («Glaube führt zu Wissen und Wissen zu Glauben»). (B3/F. 48; LB S. 74)',
            },
            {
              term: 'Scholastik',
              text: 'Mittelalterliche **Schulphilosophie/Theologie** an Schulen und Universitäten unter **kirchlicher Kontrolle**: Glaubenssätze werden mit antiker (aristotelischer) Logik begründet; Hauptvertreter **Thomas von Aquin**. (B3/F. 54)',
            },
            {
              term: 'Immunisierung (der christlichen Lehre)',
              text: 'Die kirchliche Lehre wird mit der **Autorität des Aristoteles** gestützt und dadurch gegen Kritik **schwer angreifbar**; die Philosophie bleibt der Theologie untergeordnet. (B3/F. 54)',
            },
            {
              term: 'Islamic golden age',
              text: 'Blütezeit des Islams (u. a. 9. Jh., Bagdad, **Kalif al-Ma’mun**, rationalistische **Mu’tazila** – freier Wille): griechische Philosophie wird übersetzt, bewahrt, weiterentwickelt und später an Europa weitergegeben. (B3/F. 51–52; Al-Khalili, 2011)',
            },
            {
              term: 'Haus der Weisheit (bait al-hikma)',
              text: 'Bibliothek und Akademie in **Bagdad**, unter Kalif **al-Ma’mun** (813–833) ausgebaut: Schriften aus aller Welt (v. a. griechische) wurden ins **Arabische übersetzt**, kommentiert und weiterentwickelt → Beginn des goldenen Zeitalters der Wissenschaft im Islam. (Zus. Levin)',
            },
            {
              term: 'Averroes (Ibn Rushd)',
              text: '1126–1198, Córdoba: **Aristoteles-Kommentator**; trennte Religion («für das Volk») und Philosophie («für die Gelehrten»). Über lateinische Übersetzungen prägte er die späte **Scholastik**. (Zus. Levin)',
            },
            {
              term: 'Alhazen (Ibn al-Haitham)',
              text: '965–1039, «Erneuerer der **Optik**»: experimentell gezeigt, dass Licht sich geradlinig ausbreitet und Gegenstände Licht aussenden/reflektieren; beschrieb Auge und **Camera obscura** → Grundlage des **Lesesteins**. (Zus. Levin)',
            },
            {
              term: 'Patristik',
              text: 'Lehre der **Kirchenväter** (bis ca. 8. Jh., z. B. **Augustinus**): Auslegung des Glaubens auf Basis der Bibel; antike Philosophie als heidnisch abgewertet, aber passende Stellen (v. a. **Platon**) übernommen. Danach folgt die **Scholastik** (11.–14. Jh.). (Zus. Levin)',
            },
            {
              term: 'Humanismus',
              text: 'Ab dem **14. Jh.**: Freiheit und Lebensfreude als Gebote der Menschlichkeit, **Vorbild Antike**, Lösung von kirchlicher Bevormundung; mit Renaissance und Reformation wird die Psychologie zur **«freien Kunst»** der Philosophischen Fakultät. (B3/F. 56; LB S. 88 f.)',
            },
            {
              term: 'Skepsis (Montaigne)',
              text: '**«Ich enthalte mich»:** genau beobachten, präzise beschreiben, Urteil zurückhalten – «Besser unentschieden bleiben, als einem Prinzip verfallen.» (B3/F. 57)',
            },
            {
              term: 'Kognitiver Konstruktivismus',
              text: '**Montaigne:** «Wären die Dinge wirklich das, für was wir sie halten, so müssten alle Menschen sie gleich empfinden.» → Wahrnehmung ist **Konstruktion**; heute in **kognitiven Therapien** (Bewertungen bestimmen das Erleben). (B3/F. 57)',
            },
          ],
        },
      ],
    },
  ],
};
