import type { QuizQuestion } from '../model';

/**
 * Fragen im Stil der alten Prüfungen von Dr. J. Hofmann (G5 HS18, G5 HS19, G9 FS18, G9 FS19).
 *
 * Typische Muster der Altprüfungen, die hier nachgebaut sind:
 *  - A-Typ mit fünf Antworten (a–e), oft «Welche Aussage ist **falsch**?»
 *  - «Welcher Begriff / welche Person passt nicht zu den anderen?»
 *  - kurze Fallvignetten (Greta probiert gern Neues aus …, Verstärkungsplan der Mutter …)
 *  - «Welche Aussage könnte von Eysenck stammen?», Items einer Skala zuordnen, Zitate einer Position zuordnen
 *  - Kprim: vier Aussagen, jede richtig oder falsch; Fallen mit «immer», «ausschliesslich», «keine»,
 *    vertauschten Personen (Adler/Jung, Rotter/Bandura) und umgedrehten Richtungen
 *
 * Die Fragen sind neu formuliert, nicht aus den Altprüfungen kopiert, und stützen sich auf die Kapitel
 * dieses Moduls (Quellenmarken wie dort). Inhalte der Altprüfungen, die im HS26 nicht mehr vorkommen
 * (Kreativität, Hochbegabung, Arbeitsplatz, Expressivität), sind weggelassen.
 */
const raw: QuizQuestion[] = [
  /* ───────── Einführung ───────── */
  {
    id: 'ap-e1', ch: 'einfuehrung',
    q: 'Welche Person passt nicht zu den anderen?',
    options: ['Skinner', 'Hippokrates', 'Galen', 'Kant', 'Wundt'],
    correct: 0,
    why: 'Hippokrates, Galen, Kant und Wundt sind Stationen der 4-Temperamentenlehre. Skinner gehört zum Behaviorismus. (S. 19–21)',
  },
  {
    id: 'ap-e2', ch: 'einfuehrung',
    q: 'Beurteilen Sie, welche Aussage zu den historischen Wegbereitenden falsch ist.',
    options: [
      'Huarte betonte, dass jeder Mensch genau einem Typ entspricht, und begründete so die Allgemeine Psychologie',
      'Galen verband die vier Körpersäfte mit vier Temperamenten und löste sie damit vom Krankheitsbegriff',
      'Kant (1798) unterschied Temperamente des Gefühls (sanguinisch, melancholisch) von solchen der Tätigkeit',
      'Wundt (1903) beschrieb die Temperamente über die Stärke und die Schnelligkeit des Wechsels der Gemütsbewegungen',
      'Eysenck beschrieb die vier Temperamente als Kombinationen seiner Superfaktoren Extraversion und Neurotizismus',
    ],
    correct: 0,
    why: 'Huarte betonte gerade die **Abweichungen** von den Typen und die verschiedenen Fähigkeiten → «Geburtstag der **Differentiellen** Psychologie». (S. 21; F. 30)',
  },
  {
    id: 'ap-e3', ch: 'einfuehrung',
    q: 'Die Temperamentenlehre umfasst vier Temperamente. Dabei wird der Phlegmatiker beschrieben als …',
    options: [
      'passiv, ruhig, träge und zuverlässig',
      'heiter, lebhaft, gesprächig und leichtsinnig',
      'reizbar und durchsetzungsfähig',
      'traurig und nachdenklich',
      'stark und schnell in den Gemütsbewegungen',
    ],
    correct: 0,
    why: 'Phlegmatiker (Schleim, «kaltblütig») = passiv, ruhig, träge, zuverlässig. Heiter/lebhaft = Sanguiniker, reizbar = Choleriker, traurig = Melancholiker; «stark, schnell» ist bei Wundt der Choleriker. (S. 19–21)',
  },
  {
    id: 'ap-e4', ch: 'einfuehrung',
    q: 'Eine Person hat hohe Werte in Extraversion und in Neurotizismus. Welchem Temperament entspricht diese Kombination nach Eysenck?',
    options: ['Choleriker', 'Sanguiniker', 'Melancholiker', 'Phlegmatiker', 'Keinem, da Eysenck die Temperamente ablehnte'],
    correct: 0,
    why: 'Choleriker = E+/N+, Sanguiniker = E+/N−, Melancholiker = E−/N+, Phlegmatiker = E−/N−. Eysenck übernahm die Temperamente als Quadranten im E×N-Raum. (S. 21, 71)',
  },
  {
    id: 'ap-e5', ch: 'einfuehrung',
    q: 'Welcher Begriff passt nicht zu den anderen?',
    options: ['Faktorenanalyse', 'Physiognomik', 'Phrenologie', 'Graphologie', 'Psychognostik'],
    correct: 0,
    why: 'Physiognomik (Gesicht), Phrenologie (Schädel) und Graphologie (Schrift) sind vorwissenschaftliche Methoden der Psychognostik. Die Faktorenanalyse ist ein statistisches Verfahren. (S. 23)',
  },
  {
    id: 'ap-e6', ch: 'einfuehrung', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Definitionen der Persönlichkeit (richtig oder falsch).',
    statements: [
      { text: 'Nach Eysenck (1970) beschreibt der «Charakter» das System des konativen Verhaltens (Wille).', ok: true, why: 'Charakter = konativ, Temperament = affektiv, Intellekt = kognitiv, Körperbau = physisch. (S. 13)' },
      { text: 'Nach Eysenck (1970) beschreibt das «Temperament» das System des kognitiven Verhaltens.', ok: false, why: 'Temperament = **affektiv** (Emotion, Gefühl); kognitiv ist der Intellekt. (S. 13)' },
      { text: 'Nach Kluckhohn & Murray ist jeder Mensch wie jeder andere, wie manche andere und wie kein anderer.', ok: true, why: 'Klassische Definition (1953). (S. 17)' },
      { text: 'Persönlichkeitsdefinitionen sind wertend: Sie beschreiben, ob jemand eine «gute» Persönlichkeit hat.', ok: false, why: 'Definitionen sind **beschreibend, nicht wertend**. (S. 11, 13)' },
    ],
  },
  {
    id: 'ap-e7', ch: 'einfuehrung', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu verschiedenen Forschungsansätzen (richtig oder falsch).',
    statements: [
      { text: 'Beim individuumzentrierten (idiographischen) Ansatz nimmt man an, dass Persönlichkeit einzigartig ist und kein Vergleich zwischen Personen möglich ist.', ok: true, why: 'Tab. «Forschungsansätze». (S. 13; F. 10)' },
      { text: 'In der Allgemeinen Psychologie werden Unterschiede zwischen Personen eher als «Fehlervarianz» betrachtet.', ok: true, why: 'Sie sucht die «durchschnittliche» Persönlichkeit. (S. 13)' },
      { text: 'Bei Typologien wird innerhalb eines Typs stark zwischen Personen differenziert, und die Übergänge sind fliessend.', ok: false, why: 'Typologien: Einteilung in Typen, **keine** Differenzierung innerhalb eines Typs. (S. 13)' },
      { text: 'Das Geschlecht ist differentialpsychologisch relevant und deshalb eine Persönlichkeitseigenschaft.', ok: false, why: 'Relevant ja, aber **keine** Persönlichkeitseigenschaft. (S. 15, Notiz)' },
    ],
  },
  {
    id: 'ap-e8', ch: 'einfuehrung',
    q: 'Welche Aussage zur Vorhersagekraft von Persönlichkeit ist richtig?',
    options: [
      'Intelligenz sagt Berufserfolg besser vorher als Gewissenhaftigkeit',
      'Gewissenhaftigkeit ist der beste Prädiktor für Berufserfolg, deutlich besser als Intelligenz',
      'Persönlichkeitstheorien zielen vor allem darauf, die Einzigartigkeit jedes Menschen zu beschreiben',
      'Vorhersagen sind nur bei absoluter Stabilität der Traits sinnvoll',
      'Computer-Urteile aus Facebook-Likes sind weniger treffsicher als die Urteile von Facebook-Freunden',
    ],
    correct: 0,
    why: 'Schmidt & Hunter: Intelligenz sagt Berufserfolg besser vorher als Gewissenhaftigkeit. Theorien wollen **Wichtiges vorhersagen**, nicht Einzigartigkeit beschreiben; dafür reicht **relative** Stabilität. Likes: Computer treffsicherer als Freund*innen. (S. 25; F. 7, 12)',
  },

  /* ───────── Intelligenz ───────── */
  {
    id: 'ap-i1', ch: 'intelligenz',
    q: 'Welche Auffassung von Intelligenz geht auf Binet zurück?',
    options: [
      'Intelligenz als Bündel separater Fähigkeiten',
      'Intelligenz als eine allgemeine Fähigkeit',
      'Intelligenz ist, was der Intelligenztest misst',
      'Intelligenz als die innerhalb einer Kultur erfolgreichen gemeinsamen Fähigkeiten',
      'Intelligenz als globale Fähigkeit, zweckvoll zu handeln und vernünftig zu denken',
    ],
    correct: 0,
    why: 'Zwei Traditionen: **Binet** = Bündel separater Fähigkeiten, **Galton** = eine allgemeine Fähigkeit. Die anderen Definitionen stammen von Boring, Hofstätter und Wechsler. (S. 39)',
  },
  {
    id: 'ap-i2', ch: 'intelligenz',
    q: 'Lea erzielt in einem Intelligenztest einen Rohwert, der genau zwei Standardabweichungen über dem Mittelwert ihrer Altersgruppe liegt. Welchen IQ hat sie?',
    options: ['130', '115', '120', '145', '200'],
    correct: 0,
    why: 'IQ = 100 + 15 · z = 100 + 15 · 2 = **130**. (S. 39; F. 24)',
  },
  {
    id: 'ap-i3', ch: 'intelligenz',
    q: 'Beurteilen Sie, welche Aussage zu den Strukturmodellen von Spearman und Thurstone falsch ist.',
    options: [
      'Thurstone fand mehr Faktoren, weil seine Stichprobe heterogener war und die Korrelationen höher ausfielen',
      'Nach Spearman setzt sich jede Testleistung aus dem Generalfaktor g und einem testspezifischen Faktor s zusammen',
      'Thurstone beschrieb sieben Primary Mental Abilities, aus deren Korrelationen sich g nur als Nebenprodukt ergibt',
      'In hierarchischen Modellen wie dem von Horn & Cattell erscheint g als Faktor zweiter Ordnung',
      'Spearmans Tests waren breiter als Thurstones; seine Tests entsprechen ungefähr Thurstones Faktoren',
    ],
    correct: 0,
    why: 'Umgekehrt: Thurstones Stichprobe (Collegestudierende) war **homogener** → eingeschränkte Varianz → **geringere** Interkorrelationen → mehr Faktoren. (S. 43; F. 33)',
  },
  {
    id: 'ap-i4', ch: 'intelligenz',
    q: 'Welche Aussage trifft auf die kristallisierte Intelligenz zu?',
    options: [
      'Sie bleibt bis ins hohe Alter erhalten',
      'Sie lässt sich als einzige «kulturfrei» messen',
      'Sie wird typischerweise mit figuralen Relationen und Gedächtnisspanne erfasst',
      'Baltes bezeichnet sie als «Mechanics»',
      'Sie beschreibt die Anpassung an neue Probleme ohne wesentliche Lernerfahrung',
    ],
    correct: 0,
    why: 'gc = verfestigte Lerneffekte («Pragmatics»), bleibt im Alter erhalten. Kulturfrei messbar, figurale Tests, «Mechanics» und Anpassung an Neues beschreiben die **fluide** Intelligenz. (S. 43–45)',
  },
  {
    id: 'ap-i5', ch: 'intelligenz', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zum Berliner Intelligenzstrukturmodell (BIS) von Jäger (richtig oder falsch).',
    statements: [
      { text: 'Das BIS unterscheidet vier Operationen und drei Inhalte; an der Spitze steht g.', ok: true, why: '4 × 3 + g. (S. 45)' },
      { text: 'Jede Intelligenzleistung betrifft nach Jäger entweder eine Operation oder einen Inhalt.', ok: false, why: 'Jede Leistung betrifft eine Operation **und** einen Inhalt (bimodale Klassifikation). (S. 45)' },
      { text: 'Das Modell wurde an Berliner Abiturient*innen entwickelt.', ok: true, why: '545 Berliner Abiturient*innen, ca. 2000 Aufgabentypen. (S. 45)' },
      { text: 'Das BIS vereint Ideen von Spearman und Thurstone.', ok: true, why: 'g an der Spitze und mehrere Fähigkeiten darunter. (S. 45)' },
    ],
  },
  {
    id: 'ap-i6', ch: 'intelligenz', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Stabilität und Veränderung der Intelligenz (richtig oder falsch).',
    statements: [
      { text: 'Bei Deary et al. waren die IQ-Werte zwischen 11 und 77 Jahren hoch rangstabil.', ok: true, why: 'Intelligenz gehört zu den stabilsten Merkmalen. (S. 49)' },
      { text: 'Die Stichprobe von Deary et al. war repräsentativ für die Bevölkerung.', ok: false, why: '**Nicht** repräsentativ (höhere Werte, geringere Varianz). (F. 48–49)' },
      { text: 'Zusätzliche Bildung steigert den IQ.', ok: true, why: 'Metaanalyse Ritchie & Tucker-Drob (2018). (S. 51)' },
      { text: 'Der Anti-Flynn-Effekt lässt sich am besten durch Zuwanderung erklären.', ok: false, why: 'Der Rückgang zeigt sich **innerhalb von Familien** → Umwelteinflüsse; Migration und Genpool sind nicht gestützt. (S. 29–30)' },
    ],
  },
  {
    id: 'ap-i7', ch: 'intelligenz',
    q: 'Welcher Begriff passt nicht zu den anderen?',
    options: ['Kontrollüberzeugung', 'Generalfaktor g', 'Primärfaktoren', 'Fluide Intelligenz', 'Berliner Intelligenzstrukturmodell'],
    correct: 0,
    why: 'Alle anderen gehören zu den Strukturmodellen der Intelligenz. Die Kontrollüberzeugung stammt aus Rotters sozialer Lerntheorie. (S. 41–45, 133)',
  },
  {
    id: 'ap-i8', ch: 'intelligenz', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Definitionen und Messung der Intelligenz (richtig oder falsch).',
    statements: [
      { text: 'Hofstätter versteht Intelligenz als die innerhalb einer Kultur erfolgreichen gemeinsamen Fähigkeiten.', ok: true, why: 'Hofstätter (1957). (S. 39)' },
      { text: 'Aus Borings Definition folgt, dass verschiedene Intelligenztests immer hoch miteinander korrelieren.', ok: false, why: 'Tests bauen auf verschiedenen Konzepten auf → nur **moderate** Korrelationen. (S. 39)' },
      { text: 'Leistungstests erfassen typisches Verhalten und sind deshalb leicht verfälschbar.', ok: false, why: 'Sie messen **maximales** Verhalten und sind darum **weniger** verfälschbar. (S. 47)' },
      { text: 'Der Abweichungs-IQ bezieht die Testleistung auf die Altersgruppe.', ok: true, why: 'M = 100, SD = 15 in der Altersgruppe (Wechsler). (S. 39)' },
    ],
  },

  /* ───────── Eigenschaftstheorien ───────── */
  {
    id: 'ap-t1', ch: 'eigenschaften',
    q: 'Welcher Begriff passt nicht zu den anderen?',
    options: ['Item', 'Faktor', 'Superfaktor', 'Latente Variable', 'Konstrukt'],
    correct: 0,
    why: 'Faktor, Superfaktor, latente Variable und Konstrukt gehören zur oberen, **latenten** Ebene. Items sind beobachtbar (untere Ebene). (S. 58)',
  },
  {
    id: 'ap-t2', ch: 'eigenschaften',
    q: 'Marco ist gerne unter Leuten, setzt sich in Gruppen durch, sucht ständig neue Reize und ist meistens fröhlich. Welche der folgenden Aussagen stimmt?',
    options: [
      'Marco hat hohe Ausprägungen in Extraversion',
      'Marco hat hohe Ausprägungen in Offenheit',
      'Marco hat hohe Ausprägungen in Verträglichkeit',
      'Marco hat hohe Ausprägungen in Gewissenhaftigkeit',
      'Marco hat hohe Ausprägungen in Neurotizismus',
    ],
    correct: 0,
    why: 'Geselligkeit, Durchsetzungsfähigkeit, Erlebnishunger und Frohsinn sind Facetten der **Extraversion**. (S. 64)',
  },
  {
    id: 'ap-t3', ch: 'eigenschaften',
    q: 'Nina vertraut anderen schnell, ist bescheiden, hilft gerne und kommt anderen entgegen. Welche der folgenden Aussagen stimmt?',
    options: [
      'Nina hat hohe Ausprägungen in Verträglichkeit',
      'Nina hat tiefe Ausprägungen in Extraversion',
      'Nina hat hohe Ausprägungen in Gewissenhaftigkeit',
      'Nina hat hohe Ausprägungen in Offenheit',
      'Nina hat hohe Ausprägungen in Neurotizismus',
    ],
    correct: 0,
    why: 'Vertrauen, Bescheidenheit, Altruismus und Entgegenkommen sind Facetten der **Verträglichkeit**. (S. 64)',
  },
  {
    id: 'ap-t4', ch: 'eigenschaften',
    q: 'Welche Facette gehört im Fünf-Faktoren-Modell von Costa & McCrae zur Gewissenhaftigkeit?',
    options: ['Besonnenheit', 'Impulsivität', 'Durchsetzungsfähigkeit', 'Freimütigkeit', 'Offenheit für Handlungen'],
    correct: 0,
    why: 'C: Kompetenz, Ordnungsliebe, Pflichtbewusstsein, Leistungsstreben, Selbstdisziplin, **Besonnenheit**. Impulsivität = N, Durchsetzungsfähigkeit = E, Freimütigkeit = A, Handlungen = O. (S. 64)',
  },
  {
    id: 'ap-t5', ch: 'eigenschaften',
    q: 'H.-J. Eysenck entwickelte sein Persönlichkeitsmodell über mehr als 40 Jahre. Welche der folgenden Aussagen könnte von ihm stammen?',
    options: [
      '«Offenheit gehört eher zu den Einstellungen als zu den Eigenschaften.»',
      '«Die wichtigsten Persönlichkeitsdimensionen findet man am besten über die Analyse der Alltagssprache.»',
      '«Persönlichkeit sollte mit möglichst vielen Primärfaktoren beschrieben werden, z. B. mit sechzehn.»',
      '«Normalverhalten und Psychose sind qualitativ verschiedene Kategorien.»',
      '«Persönlichkeitsdimensionen haben keine biologische Basis.»',
    ],
    correct: 0,
    why: 'Eysenck zählte O zu den Einstellungen. Er **lehnte** den lexikalischen Ansatz ab, wollte **wenige** Superfaktoren, nahm ein **Kontinuum** Normalität–Psychose und eine **biologische** Basis an. (S. 66, 69, 71)',
  },
  {
    id: 'ap-t6', ch: 'eigenschaften',
    q: 'Welches Item passt nicht zum Neurotizismus nach Eysenck?',
    options: [
      'Es macht mir Spass, andere einzuschüchtern',
      'Ich fühle mich oft grundlos niedergeschlagen',
      'Ich plage mich oft mit Schuldgefühlen',
      'Ich bin häufig angespannt und nervös',
      'Meine Stimmung schwankt oft ohne Grund',
    ],
    correct: 0,
    why: 'Niedergeschlagen, Schuldgefühle, angespannt, launisch = N. Aggressiv und hartherzig gehören zum **Psychotizismus**. (S. 66; F. 46–47)',
  },
  {
    id: 'ap-t7', ch: 'eigenschaften', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Faktorenanalyse (richtig oder falsch).',
    statements: [
      { text: 'Eine Faktorladung entspricht der Korrelation einer Variablen mit dem Faktor.', ok: true, why: 'Zuordnung meist ab ≥ .30. (S. 59)' },
      { text: 'Bei orthogonaler Rotation sind die Faktoren miteinander korreliert und lassen sich zu Superfaktoren bündeln.', ok: false, why: 'Orthogonal = **unkorreliert**; oblique (schiefwinklig) = korreliert. (S. 59, 62)' },
      { text: 'Die Anzahl der Faktoren ist eine subjektive Entscheidung; deshalb ist Replizierbarkeit wichtig.', ok: true, why: 'Auch die Benennung ist subjektiv. (S. 59, 62)' },
      { text: 'Mit schiefwinkliger Rotation lassen sich Faktoren zu Superfaktoren höherer Ordnung zusammenfassen.', ok: true, why: 'Korrelierte Faktoren → FA zweiter Ordnung. (S. 59, 62)' },
    ],
  },
  {
    id: 'ap-t8', ch: 'eigenschaften', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu den Gesamtsystemen der Persönlichkeit (richtig oder falsch).',
    statements: [
      { text: 'Extraversion und Neurotizismus finden sich sowohl im PEN-Modell als auch im Fünf-Faktoren-Modell.', ok: true, why: 'E und N finden sich in fast allen Ansätzen. (S. 71)' },
      { text: 'Psychotizismus entspricht laut Costa & McCrae einer Mischung aus niedriger Verträglichkeit und niedriger Gewissenhaftigkeit.', ok: true, why: '«Willkürliche Vermischung» von A und C. (S. 69, 71)' },
      { text: 'Eysenck gewann E und N an einer Stichprobe aus der Normalbevölkerung mit dem lexikalischen Ansatz.', ok: false, why: '700 «neurotische» Soldaten (Extremgruppe); den lexikalischen Ansatz lehnte er ab. (S. 66)' },
      { text: 'Weil sich die Marker unterscheiden, sind E-Werte aus verschiedenen Tests nicht direkt vergleichbar.', ok: true, why: '«E ist nicht gleich E». (S. 69–70; F. 53–54)' },
    ],
  },
  {
    id: 'ap-t9', ch: 'eigenschaften', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zum (psycho-)lexikalischen Ansatz (richtig oder falsch).',
    statements: [
      { text: 'Allport & Odbert (1936) fanden im Englischen rund 18 000 persönlichkeitsrelevante Wörter.', ok: true, why: 'In vier Kategorien. (S. 63)' },
      { text: 'Raymond Cattell faktorisierte als Erster lexikalisch gewonnene Begriffe.', ok: true, why: 'Cattell 1940/45. (S. 63)' },
      { text: 'Das Fünf-Faktoren-Modell wurde in allen Sprachfamilien gleich gut repliziert.', ok: false, why: 'V. a. in germanischen Sprachen; sonst 3–6 Faktoren. (S. 64; Thalmayer & Saucier 2019)' },
      { text: 'Die lexikalische Hypothese geht auf Eysenck zurück.', ok: false, why: 'Sie geht auf **Galton** (1884) zurück; Eysenck lehnte den Ansatz ab. (S. 63, 66)' },
    ],
  },

  /* ───────── Anlage und Umwelt ───────── */
  {
    id: 'ap-a1', ch: 'anlage',
    q: 'Welche Aussage zur Erblichkeit (Heritabilität) ist richtig?',
    options: [
      'Erblichkeit ist eine Populationsstatistik ohne Aussage über den Einzelfall',
      'Eine hohe Erblichkeit zeigt, dass ein Merkmal durch Training kaum veränderbar ist',
      'Die Erblichkeit ist eine Naturkonstante und in allen Kulturen gleich gross',
      'Wird die Umwelt für alle ähnlicher, sinkt die Heritabilität eines Merkmals',
      'Das Merkmal «zwei Ohren haben» hat eine Heritabilität von 1, da es angeboren ist',
    ],
    correct: 0,
    why: 'Riemann (2005): Populationsstatistik, keine Naturkonstante, nichts über Veränderbarkeit. Gleichere Umwelt → Heritabilität **steigt**. «Zwei Ohren» variiert nicht → h² = 0. (S. 94–95, 98)',
  },
  {
    id: 'ap-a2', ch: 'anlage',
    q: 'In einer Zwillingsstudie korrelieren die Extraversionswerte eineiiger Zwillinge zu r = .50 und die zweieiiger Zwillinge zu r = .30. Wie gross ist die Heritabilität nach der Falconer-Formel?',
    options: ['.40', '.20', '.80', '.50', '.60'],
    correct: 0,
    why: 'h² = 2 (r_MZ − r_DZ) = 2 (.50 − .30) = **.40**. (S. 98–99)',
  },
  {
    id: 'ap-a3', ch: 'anlage',
    q: 'Welcher Einfluss gehört zur nicht geteilten Umwelt von Geschwistern?',
    options: ['Freundeskreis', 'Sozioökonomischer Status der Familie', 'Wohnumgebung', 'Familienklima', 'Erziehungsziele der Eltern'],
    correct: 0,
    why: 'Nicht geteilt = individuell (Freundeskreis, Schulklasse, Unfälle, Geschwisterposition, Bevorzugung). SES, Wohnumgebung, Familienklima und Erziehungsziele sind **geteilt**. (S. 81, 86)',
  },
  {
    id: 'ap-a4', ch: 'anlage',
    q: 'Welche Aussage passt zur extremen «Nurture»-Position?',
    options: [
      '«Gebt mir ein Dutzend gesunde Kinder … ich mache aus jedem einen beliebigen Spezialisten.»',
      'Ein Collie, der unter Neufundländern aufwächst, behält trotzdem den typischen Collie-Augenkontakt.',
      '«Der Apfel fällt nicht weit vom Stamm – Kinder werden wie ihre leiblichen Eltern.»',
      'Die Erblichkeit des IQ steigt mit dem Alter, weil Menschen passende Umwelten aufsuchen.',
      'Mit der Epigenetik wird die Frage «Nature vs. Nurture» irrelevant, da beides zusammenwirkt.',
    ],
    correct: 0,
    why: 'Watson (1930) = extreme Nurture-Position. Collie (Mann 1994) und «Apfel» = Nature. Jirtle (2006): Epigenetik macht die Debatte irrelevant. (S. 75–76, 96)',
  },
  {
    id: 'ap-a5', ch: 'anlage', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Befunden der Verhaltensgenetik (richtig oder falsch).',
    statements: [
      { text: 'Der Erbanteil des IQ steigt von der Kindheit zum Erwachsenenalter.', ok: true, why: 'Asendorpf (2024); aktive/evozierende Anlagewirkung. (S. 84, 86)' },
      { text: 'Der Einfluss der geteilten Umwelt auf den IQ nimmt im Erwachsenenalter zu.', ok: false, why: 'Er **sinkt** und verschwindet (Erwachsene: .00). (S. 84, 86)' },
      { text: 'Für die Big Five ist die nicht geteilte Umwelt bedeutsamer als die geteilte Umwelt.', ok: true, why: 'Ausnahme ist nur der IQ bis zum Verlassen des Elternhauses. (S. 88)' },
      { text: 'Die Big Five sind fast vollständig erblich.', ok: false, why: 'Nur in **mittlerem** Mass erblich; die nicht geteilte Umwelt ist wichtig. (S. 86)' },
    ],
  },
  {
    id: 'ap-a6', ch: 'anlage', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu den Untersuchungsdesigns (richtig oder falsch).',
    statements: [
      { text: 'Die Korrelation getrennt aufgewachsener eineiiger Zwillinge gilt als obere Schranke der Erblichkeit.', ok: true, why: 'Gefahr der Überschätzung, wenn die Umwelten doch ähnlich sind. (S. 83)' },
      { text: 'Selektive Partnerwahl führt in Zwillingsdesigns zu einer Überschätzung der Erblichkeit.', ok: false, why: 'In Zwillingsdesigns **Unterschätzung** (DZ werden ähnlicher), in Familien-/Adoptionsdesigns Überschätzung. (S. 84)' },
      { text: 'Die Korrelation adoptierter Geschwister ist eine direkte Schätzung der geteilten Umwelt.', ok: true, why: 'r_a = c². (S. 99)' },
      { text: 'Werden eineiige Zwillinge ähnlicher behandelt als zweieiige, überschätzt die Zwillingsmethode die Erblichkeit tendenziell.', ok: true, why: 'Lohaus. (S. 82; F. 20)' },
    ],
  },
  {
    id: 'ap-a7', ch: 'anlage',
    q: 'Beurteilen Sie, welche Aussage zum Zusammenspiel von Anlage und Umwelt falsch ist.',
    options: [
      'Epigenetische Veränderungen verändern die DNA-Sequenz dauerhaft',
      'Methylierung ist ein Mechanismus, mit dem Gene an- und abgeschaltet werden',
      'Nach der Scarr-Rowe-Interaktion wirken genetische Varianten für Kognition bei höherem SES stärker',
      'Im Kontrollzwillingsdesign (Caspi et al. 2004) wurde der von der Mutter negativer beschriebene Zwilling später als antisozialer beurteilt',
      'Bei der NASA-Zwillingsstudie blieb ein Teil der veränderten Genexpression nach der Rückkehr bestehen',
    ],
    correct: 0,
    why: 'Epigenetik schaltet Gene an und ab, **ohne** die DNA-Sequenz zu ändern. Caspi: da EZ genetisch identisch sind, ist der Effekt umweltvermittelt; NASA: 7 % blieben. (S. 88, 91, 95–96)',
  },

  /* ───────── Stabilität ───────── */
  {
    id: 'ap-s1', ch: 'stabilitaet',
    q: 'Eine Gruppe hat in Gewissenhaftigkeit zu zwei Zeitpunkten denselben Mittelwert, die Rangfolge der Personen hat sich aber stark verändert. Welche Art von Stabilität liegt vor?',
    options: ['Mean-level-Stabilität', 'Rank-order-Stabilität', 'Personality coherence', 'Absolute Stabilität', 'Konsistenz über Situationen'],
    correct: 0,
    why: 'Gleiche Gruppenmittelwerte = mean-level stability; dabei können sich Einzelne stark verschieben. Rank-order würde eine hohe Korrelation verlangen. (S. 104)',
  },
  {
    id: 'ap-s2', ch: 'stabilitaet',
    q: 'Welche Veränderung beschreibt das Reifungsprinzip (maturity principle) im jungen Erwachsenenalter?',
    options: [
      'Gewissenhaftigkeit und Verträglichkeit steigen, Neurotizismus sinkt',
      'Extraversion und Offenheit steigen, Neurotizismus sinkt',
      'Gewissenhaftigkeit, Extraversion und Verträglichkeit sinken vorübergehend',
      'Neurotizismus steigt, Verträglichkeit, Extraversion und Gewissenhaftigkeit sinken',
      'Es zeigen sich keine Mittelwertsveränderungen',
    ],
    correct: 0,
    why: 'Reifung: +C, +A, −N (nicht +E). −C/−E/−A = disruption hypothesis (Pubertät); +N, −A, −E, −C = sehr hohes Alter. (S. 109; F. 19–21)',
  },
  {
    id: 'ap-s3', ch: 'stabilitaet', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Stabilität der Persönlichkeit (richtig oder falsch).',
    statements: [
      { text: 'Die Rangstabilität ist über 10 Jahre höher als über 30 Jahre.', ok: true, why: 'Je länger das Intervall, desto kleiner die Stabilität. (S. 107)' },
      { text: 'In der Pubertät nehmen Gewissenhaftigkeit, Extraversion und Verträglichkeit vorübergehend ab.', ok: true, why: 'Disruption hypothesis. (S. 109)' },
      { text: 'Costa et al. (2000) konnten eine typische «Midlife-Crisis» nachweisen.', ok: false, why: 'Im mittleren Alter hohe Stabilität, **keine** Midlife-Crisis nachweisbar. (F. 21)' },
      { text: 'Im kognitiven Leistungsbereich sind die Stabilitäten tiefer als im habituellen Bereich.', ok: false, why: 'Sie sind **höher**. (S. 112)' },
    ],
  },
  {
    id: 'ap-s4', ch: 'stabilitaet',
    q: 'Welche Aussage zur Metaanalyse von Roberts et al. (2017) über Psychotherapie und Traits ist richtig?',
    options: [
      'Psychotherapie erhöht vor allem die emotionale Stabilität, über Therapierichtungen hinweg',
      'Die Veränderungen sind deutlich, verschwinden aber in Follow-up-Messungen wieder',
      'Die stärksten Veränderungen zeigen sich bei Substanzabhängigkeit, die schwächsten bei Angst',
      'Nur kognitive Verhaltenstherapie verändert Traits, andere Therapieformen nicht',
      'Psychotherapie verändert vor allem die Offenheit, kaum die emotionale Stabilität',
    ],
    correct: 0,
    why: 'd = .37, v. a. N↓ und E↑, unabhängig von der Richtung, am stärksten bei Angststörungen, am geringsten bei Substanzabhängigkeit; Effekte bleiben. (S. 112–113)',
  },
  {
    id: 'ap-s5', ch: 'stabilitaet', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Lebensereignissen und Veränderbarkeit (richtig oder falsch).',
    statements: [
      { text: 'Der Eintritt in Schule bzw. Hochschule und der erste Job gelten als einflussreiche Lebensereignisse.', ok: true, why: 'Bleidorn et al. (2016). (S. 108)' },
      { text: 'Die Wirkung eines Lebensereignisses hängt vom Kontext ab, z. B. erstes Kind mit oder ohne soziale Unterstützung.', ok: true, why: 'Psychologische Situation ist individuell. (S. 108)' },
      { text: 'Ein Beziehungsende führt zuverlässig zu einem Anstieg im Neurotizismus.', ok: false, why: 'Beziehungsende: **kein Effekt**. (S. 108)' },
      { text: 'Die Aussage von James (1890), der Charakter sei mit 30 «wie Gips» gesetzt, wird von der heutigen Forschung bestätigt.', ok: false, why: 'Lebenslange Plastizität; gilt so nicht. (S. 102, 107)' },
    ],
  },

  /* ───────── Psychoanalyse ───────── */
  {
    id: 'ap-p1', ch: 'psychoanalyse',
    q: 'Welche Aussage zu Freuds Strukturmodell der Psyche ist richtig?',
    options: [
      'Nur das Es ist vollständig unbewusst',
      'Das Ich funktioniert nach dem Lustprinzip',
      'Das Über-Ich ist die Exekutive, die zwischen Es und Aussenwelt vermittelt',
      'Das Es sanktioniert mit Schuld und belohnt mit Stolz',
      'Das Über-Ich ist vollständig bewusst',
    ],
    correct: 0,
    why: 'Es: Lustprinzip, vollständig unbewusst. Ich: Realitätsprinzip, Exekutive. Über-Ich: Gewissen, Schuld/Stolz; Ich und Über-Ich reichen über alle drei Ebenen. (F. 21–24)',
  },
  {
    id: 'ap-p2', ch: 'psychoanalyse',
    q: 'Ein Erwachsener wird als übertrieben ordentlich, pedantisch, stur und geizig beschrieben. Auf welche Phase wäre er nach Freud fixiert?',
    options: ['Anale Phase', 'Orale Phase', 'Phallische Phase', 'Latenzphase', 'Genitale Phase'],
    correct: 0,
    why: 'Anal-retentiver Charakter: ordentlich, pedantisch, stur, geizig. (F. 26)',
  },
  {
    id: 'ap-p3', ch: 'psychoanalyse',
    q: 'Welcher Begriff passt nicht zu den anderen?',
    options: [
      'Verstärkungswert',
      'Libido',
      'Abwehrmechanismus',
      'Fixierung',
      'Realitätsprinzip',
    ],
    correct: 0,
    why: 'Libido, Abwehrmechanismus, Fixierung und Realitätsprinzip stammen aus Freuds Psychoanalyse. Der Verstärkungswert gehört zu Rotters sozialer Lerntheorie. (F. 18–26; S. 127)',
  },
  {
    id: 'ap-p4', ch: 'psychoanalyse',
    q: 'Welche Aussage zu Alfred Adler ist richtig?',
    options: [
      'Adlers Annahmen zur Geschwisterreihe werden empirisch kaum gestützt',
      'Adler brach mit Freud, weil dieser dem Unbewussten zu wenig Gewicht gab',
      'Das Gemeinschaftsgefühl wurde empirisch widerlegt',
      'Adler vertrat ein negativeres Menschenbild als Freud',
      'Den Begriff «Minderwertigkeitskomplex» prägte C. G. Jung',
    ],
    correct: 0,
    why: 'Damian & Roberts (2015): kaum Zusammenhang mit Traits (Barnum-Effekt). Adler brach wegen Freuds **Sexualfixierung**, prägte selbst den Minderwertigkeitskomplex, das Gemeinschaftsgefühl wurde **bestätigt**, sein Menschenbild war **positiver**. (F. 38–42)',
  },
  {
    id: 'ap-p5', ch: 'psychoanalyse', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Freuds Phasenlehre (richtig oder falsch).',
    statements: [
      { text: 'In der Latenzphase (6–12 Jahre) entwickeln sich die Abwehrmechanismen.', ok: true, why: 'Ruhephase, Sozialisation. (F. 26)' },
      { text: 'Der Ödipuskomplex gehört zur analen Phase, in der das Kind die Kontrolle über die Ausscheidung lernt.', ok: false, why: 'Er gehört zur **phallischen** Phase (3–5 J.). (F. 26)' },
      { text: 'Die orale Phase dauert laut Folien von der Geburt bis ca. 1 bis 1,5 Jahre.', ok: true, why: 'Folienangaben verwenden. (F. 26)' },
      { text: 'Die Identifikation mit dem gleichgeschlechtlichen Elternteil führt zur Bildung des Über-Ichs.', ok: true, why: 'Lösung des Ödipuskomplexes → Geschlechterrolle und Über-Ich. (F. 26)' },
    ],
  },
  {
    id: 'ap-p6', ch: 'psychoanalyse', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Methoden und Bewertung der Psychoanalyse (richtig oder falsch).',
    statements: [
      { text: 'Freud entwickelte die freie Assoziation unter anderem, weil nicht alle Personen hypnotisierbar waren.', ok: true, why: 'Über Bernheim. (F. 15–17)' },
      { text: 'Ein Kritikpunkt ist, dass Freud Erklärungen nur im Nachhinein liefert, sodass keine prüfbaren Hypothesen entstehen.', ok: true, why: 'Contra. (F. 35)' },
      { text: 'Projektive Verfahren wie der Rorschach-«Test» arbeiten mit eindeutigen Reizen, damit alle Personen dasselbe sehen.', ok: false, why: 'Sie arbeiten mit **mehrdeutigen** Reizen. (F. 32–33)' },
      { text: 'Nach Freud ist manches Verhalten zufällig und bedeutungslos, z. B. das Vergessen eines Namens oder ein Versprecher.', ok: false, why: 'Psychische Determiniertheit: Verhalten ist **nie** zufällig. (F. 18)' },
    ],
  },

  /* ───────── Behaviorismus ───────── */
  {
    id: 'ap-b1', ch: 'behaviorismus',
    q: 'Leo bekommt jedes Mal einen Sticker, wenn er die Zähne putzt. Er lernt das schnell, hört aber sofort damit auf, als die Sticker ausbleiben. Welcher Verstärkungsplan erklärt dieses Muster am besten?',
    options: ['Kontinuierliche Verstärkung', 'Intermittierende Verstärkung', 'Negative Verstärkung', 'Bestrafung', 'Sukzessive Approximation'],
    correct: 0,
    why: 'Kontinuierliche Verstärkung: schnelles Lernen, aber **geringe Löschungsresistenz** (wie beim Getränkeautomaten). Intermittierend wäre löschungsresistenter. (F. 18)',
  },
  {
    id: 'ap-b2', ch: 'behaviorismus',
    q: 'Lara räumt ihr Zimmer auf, damit ihre Mutter mit dem Nörgeln aufhört. Seither räumt sie häufiger auf. Um welchen Mechanismus handelt es sich?',
    options: ['Negative Verstärkung', 'Positive Verstärkung', 'Bestrafung', 'Löschung', 'Klassisches Konditionieren'],
    correct: 0,
    why: 'Ein **unangenehmer Reiz wird beendet** → Verhalten wird häufiger = negative Verstärkung (nicht Bestrafung). (F. 16–18)',
  },
  {
    id: 'ap-b3', ch: 'behaviorismus', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu John B. Watson (richtig oder falsch).',
    statements: [
      { text: 'Nach Watson ist Persönlichkeit das Endprodukt unserer Gewohnheitssysteme.', ok: true, why: '(F. 10)' },
      { text: 'Angeboren sind nach Watson nur Furcht, Wut und Liebe.', ok: true, why: 'Alle anderen emotionalen Reaktionen sind konditioniert. (F. 11–13)' },
      { text: 'Bei Watson stehen wie bei Eysenck die Traits hierarchisch über den Habits.', ok: false, why: 'Bei Watson gibt es **nur Habits**, keine Traits darüber. (F. 9–10)' },
      { text: 'Watsons Annahme, dass Fähigkeiten und Temperament nicht vererbt werden, wird von der Verhaltensgenetik gestützt.', ok: false, why: 'Sie ist durch die Verhaltensgenetik **widerlegt**. (F. 8)' },
    ],
  },
  {
    id: 'ap-b4', ch: 'behaviorismus',
    q: 'Welche Aussage zur Bewertung des Behaviorismus ist richtig?',
    options: [
      'Positiv ist die Betonung situativer und umweltbezogener Einflüsse',
      'Positiv ist, dass er kognitive Prozesse differenziert beschreibt',
      'Er setzt, wie die Eigenschaftstheorie, Verhaltenskonsistenz voraus',
      'Er berücksichtigt biologische Einflüsse besonders stark',
      'Er entstand als Weiterentwicklung der sozialen Lerntheorie',
    ],
    correct: 0,
    why: 'Pro: situative Einflüsse. Contra: vernachlässigt Kognition und Biologie, **bestreitet** Konsistenz. Die soziale Lerntheorie entstand **nach** ihm, aus der Kritik an ihm. (F. 20)',
  },
  {
    id: 'ap-b5', ch: 'behaviorismus',
    q: 'Welcher der folgenden Verstärker ist ein generalisierter Verstärker?',
    options: ['Geld', 'Schokolade', 'Lob', 'Gemeinsame Zeit mit einer Bezugsperson', 'Das Ende eines lauten Geräuschs'],
    correct: 0,
    why: 'Generalisiert = eintauschbar (Geld). Schokolade = materiell, Lob = sozial, gemeinsame Zeit = Handlungsverstärker; das Ende eines Geräuschs ist negative Verstärkung. (F. 18)',
  },
  {
    id: 'ap-b6', ch: 'behaviorismus', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Konditionierung und Persönlichkeitsveränderung (richtig oder falsch).',
    statements: [
      { text: 'Bei «Little Albert» generalisierte die konditionierte Angst auf andere pelzige Objekte.', ok: true, why: 'Watson & Rayner (1920). (F. 11–13)' },
      { text: '«Little Albert» ist ein Beispiel für operantes Konditionieren, weil Alberts Angstreaktion belohnt wurde.', ok: false, why: 'Es ist **klassisches** Konditionieren (Ratte + lauter Schlag). (F. 11–13)' },
      { text: 'Bei der sukzessiven Approximation wird Verhalten schrittweise angenähert, z. B. Tauben spielen Pingpong.', ok: true, why: 'Shaping. (F. 19)' },
      { text: 'Nach Watson setzt eine Persönlichkeitsveränderung eine veränderte Umwelt voraus.', ok: true, why: 'Erlernen, Entkonditionieren, Nichtgebrauch – in veränderter Umwelt. (F. 14)' },
    ],
  },

  /* ───────── Soziale Lerntheorie ───────── */
  {
    id: 'ap-l1', ch: 'lerntheorie',
    q: 'Beurteilen Sie, welche Aussage zur sozialen Lerntheorie nach Julian B. Rotter falsch ist.',
    options: [
      'Das «&» in der Formel VP = f(E & VW) steht für eine Multiplikation',
      'Persönlichkeit ist nach Rotter zugleich stabil und veränderbar',
      'Entscheidend ist die psychologische Situation, also die subjektive Einschätzung des Individuums',
      'Verhalten im Sinne Rotters muss nicht beobachtbar sein, auch Gedanken und Gefühle zählen',
      'Rotter wollte die Ansichten von Psychoanalyse und Behaviorismus überwinden',
    ],
    correct: 0,
    why: 'Das «&» ist **keine** mathematische Verknüpfung. Alle anderen Aussagen stehen so in den Folien. (S. 123–131)',
  },
  {
    id: 'ap-l2', ch: 'lerntheorie',
    q: 'Sami wird vor anderen kritisiert und überlegt, wie er reagieren soll. Für welche Reaktion ist das Verhaltenspotenzial nach Rotter am höchsten?',
    options: [
      'Für eine Reaktion mit hoher Erwartung, dass sie zum Ziel führt, und hohem Verstärkungswert',
      'Für eine Reaktion mit hoher Erwartung und tiefem Verstärkungswert',
      'Für eine Reaktion mit tiefer Erwartung und hohem Verstärkungswert',
      'Für die Reaktion, die objektiv am häufigsten verstärkt wird, unabhängig von Samis Einschätzung',
      'Für die Reaktion, die Sami als Kind am häufigsten gezeigt hat, unabhängig von der Situation',
    ],
    correct: 0,
    why: 'Wie im Beispiel Toni & Anna: Nur wo Erwartung **und** Verstärkungswert hoch sind, ist VP hoch. Entscheidend ist die **subjektive** psychologische Situation. (S. 127–132; F. 17)',
  },
  {
    id: 'ap-l3', ch: 'lerntheorie',
    q: 'Bei welcher Aussage handelt es sich um eine generalisierte Erwartung mit externaler Kontrollüberzeugung?',
    options: [
      '«Was in meinem Leben passiert, hängt vor allem von Glück und mächtigen anderen ab.»',
      '«Ich bin meines Glückes Schmied.»',
      '«Weil ich die letzten zwei Statistikprüfungen bestanden habe, bestehe ich auch diese.»',
      '«Wenn ich gut übe, kann ich diesen Vortrag souverän halten.»',
      '«Nach jeder erledigten Aufgabe lobe ich mich selbst.»',
    ],
    correct: 0,
    why: 'External generalisiert: Kontrolle bei Glück, Macht, anderen. «Schmied» = internal, Statistikprüfungen = spezifische Erwartung, Vortrag = Selbstwirksamkeit (Bandura), Selbstlob = Selbstregulation. (S. 133–135)',
  },
  {
    id: 'ap-l4', ch: 'lerntheorie', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zum «Locus of Control» (richtig oder falsch).',
    statements: [
      { text: 'External kontrollüberzeugte Personen sind eher misserfolgsvermeidend.', ok: true, why: 'Auch ängstlicher, misstrauischer, unsicherer. (S. 133–134)' },
      { text: 'Eine internale Kontrollüberzeugung korreliert positiv mit der Schwere einer Depression.', ok: false, why: 'Das gilt für die **externale** Kontrollüberzeugung. (S. 133–134)' },
      { text: 'Positive emotionale Zuwendung und Unterstützung in der Erziehung fördern internale Kontrollüberzeugungen.', ok: true, why: 'Auch die soziale Schicht spielt eine Rolle. (S. 133–134)' },
      { text: 'Die Kontrollüberzeugung ist bei Rotter ein angeborenes Temperamentsmerkmal.', ok: false, why: 'Sie ist ein **erworbenes** Persönlichkeitsmerkmal (generalisierte Erwartung). (S. 133)' },
    ],
  },
  {
    id: 'ap-l5', ch: 'lerntheorie', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Banduras sozial-kognitiver Theorie (richtig oder falsch).',
    statements: [
      { text: 'Selbstwirksamkeit kann über stellvertretende Erfahrung (Modelllernen) gelernt werden.', ok: true, why: 'Daneben eigenes Ausführen und teilnehmende Modellierung. (S. 136)' },
      { text: 'Niedrige Selbstwirksamkeit sagt Rückfälle bei der Rauchentwöhnung voraus.', ok: true, why: '(S. 136)' },
      { text: 'Selbstwirksamkeit sagt Studienerfolg nicht über Big Five und Intelligenz hinaus vorher.', ok: false, why: 'Sie hat **inkrementelle** Validität über Big Five, Intelligenz und Vorerfahrung. (S. 136)' },
      { text: 'Kontrollüberzeugung und Selbstwirksamkeitserwartung sind zwei Namen für dasselbe Konstrukt.', ok: false, why: 'Rotter: **wo** liegt die Kontrolle? Bandura: Vertrauen in die **eigene** Handlungsfähigkeit. (S. 133–135)' },
    ],
  },
  {
    id: 'ap-l6', ch: 'lerntheorie',
    q: 'Welcher Begriff passt nicht zu Rotters sozialer Lerntheorie?',
    options: ['Fixierung', 'Verhaltenspotenzial', 'Erwartung', 'Verstärkungswert', 'Psychologische Situation'],
    correct: 0,
    why: 'Fixierung stammt aus Freuds Phasenlehre. Die anderen vier sind Rotters Kernbegriffe. (S. 127–132; F. 26)',
  },
  {
    id: 'ap-l7', ch: 'lerntheorie',
    q: 'Welche Aussage zur sozialen Lerntheorie und zur Persönlichkeit als Moderator ist richtig?',
    options: [
      'Situationsfaktoren allein erklären nur wenig; Persönlichkeitsmoderatoren verbessern die Vorhersage',
      'Ein Moderator ist eine Variable, die den Zusammenhang zwischen Umwelt und Reaktion vollständig erklärt',
      'Nach negativen Lebensereignissen reagieren Personen mit internaler Kontrollüberzeugung eher mit Depression',
      'Negativ anzuführen ist, dass es kaum empirische Belege für die soziale Lerntheorie gibt',
      'Positiv anzuführen ist, dass Bandura biologische und genetische Einflüsse ausführlich diskutiert',
    ],
    correct: 0,
    why: 'Ozer (2003): bis ca. 10 %. Ein Moderator beeinflusst, **wie stark** ein Zusammenhang ist. External → eher Depression. Pro: empirische Belege; Contra: **keine** Diskussion genetischer Einflüsse. (S. 137–139)',
  },

  /* ───────── Methoden ───────── */
  {
    id: 'ap-m1', ch: 'methoden',
    q: 'Beurteilen Sie, welche Aussage zu standardisierten Selbstberichtsverfahren falsch ist.',
    options: [
      'Selbstberichte stellen nur geringe kognitive Anforderungen an die Befragten',
      'Selbstberichte sind ökonomisch, weil sie auch in Gruppen durchgeführt werden können',
      'Mit einer guten Normierung ist die Einzelfalldiagnostik möglich',
      'Ein geschlossenes Antwortformat erlaubt eine objektive Auswertung',
      'Antwortstile wie das Meiden der Extremkategorien sind ein Nachteil',
    ],
    correct: 0,
    why: 'Nachteil: **kognitive Anforderungen** (Sprache, Gedächtnis, Selbstreflexion). Die anderen Punkte stehen bei den Vor- und Nachteilen. (F. 10)',
  },
  {
    id: 'ap-m2', ch: 'methoden',
    q: 'In einer Studie wird während einer Stressaufgabe der Hautleitwert gemessen. Zu welcher Datenquelle nach Cattell gehören diese Daten?',
    options: ['T-Daten', 'Q-Daten', 'L-Daten', 'Selbstberichtsdaten', 'Verhaltensspuren'],
    correct: 0,
    why: 'T-Daten: unter kontrollierten Bedingungen erhoben, von der Person nicht direkt beeinflussbar (Leistungstests, physiologische Reaktionen, FACS). (F. 46)',
  },
  {
    id: 'ap-m3', ch: 'methoden',
    q: 'Welche Kombination von Action Units kennzeichnet nach FACS ein echtes (Duchenne-)Lächeln?',
    options: ['AU 6 + AU 12', 'AU 12 allein', 'AU 1 + AU 2', 'AU 4 + AU 15', 'AU 25 + AU 26'],
    correct: 0,
    why: 'Wangenheber (AU 6, Augenringmuskel) + Mundwinkelzieher (AU 12). AU 12 allein kann gestellt sein. (F. 42, 44)',
  },
  {
    id: 'ap-m4', ch: 'methoden', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Verhaltensbeobachtung und zum Facial Action Coding System (richtig oder falsch).',
    statements: [
      { text: 'Verhaltensbeobachtung ist geplant und standardisiert; die Merkmale werden vorher festgelegt.', ok: true, why: 'Unterschied zur Alltagsbeobachtung. (F. 23)' },
      { text: 'FACS kodiert zuerst die Emotion (z. B. «überrascht») und leitet daraus die Muskelbewegungen ab.', ok: false, why: 'Erst **Beschreibung**, dann Interpretation. (F. 28–35)' },
      { text: 'FACS umfasst 44 Action Units.', ok: true, why: 'Ekman, Friesen & Hager (2002). (F. 28–35)' },
      { text: 'Verhaltensbeobachtung ist weniger verfälschbar als der Selbstbericht, aber sehr aufwendig.', ok: true, why: 'Fazit. (F. 45)' },
    ],
  },
  {
    id: 'ap-m5', ch: 'methoden', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Verhaltensspuren und sprachbasierter Persönlichkeitsmessung (richtig oder falsch).',
    statements: [
      { text: 'Gosling et al. (2002) zeigten, dass Beobachtende Personen allein anhand ihrer Büros oder Zimmer einschätzen können.', ok: true, why: '«A room with a cue». (F. 13–14)' },
      { text: 'Bei Park et al. (2015) verwendeten Personen mit hohem Neurotizismus mehr Wörter wie «ich» und «mein».', ok: true, why: 'Hohe E → mehr positive Emotionswörter. (F. 17–19)' },
      { text: 'Sprachbasierte Messungen der Big Five zeigen eine bessere diskriminante Validität als klassische Fragebogen.', ok: false, why: 'Sie ist **schlechter**. (F. 17–19)' },
      { text: 'Verhaltensspuren wie die Einrichtung eines Zimmers gehören nach Cattell zu den Q-Daten.', ok: false, why: 'Sie gehören zu den **L-Daten**. (F. 12)' },
    ],
  },
  {
    id: 'ap-m6', ch: 'methoden',
    q: 'Welche Aussage zu den Gütekriterien ist richtig?',
    options: [
      'Ohne Reliabilität ist keine Validität möglich',
      'Ohne Validität ist keine Objektivität möglich',
      'Die Retest-Korrelation ist eine Form der Validität',
      'Konvergente und diskriminante Validität sind Arten der Reliabilität',
      'Die Durchführungsobjektivität ist eine Form der Kriteriumsvalidität',
    ],
    correct: 0,
    why: 'Hierarchie: Objektivität → Reliabilität → Validität. Retest = Reliabilität; konvergent/diskriminant = Konstruktvalidität. (F. 8)',
  },

  /* ───────── Emotionale Intelligenz ───────── */
  {
    id: 'ap-ei1', ch: 'ei',
    q: 'Welcher Bereich gehört nicht zum Mixed Model der emotionalen Intelligenz nach Bar-On?',
    options: [
      'Strategische EI: Emotionsverständnis und Emotionsmanagement',
      'Intrapersonale Intelligenz: emotionales Bewusstsein, Selbstachtung',
      'Interpersonale Intelligenz: Empathie, Beziehungen',
      'Stressmanagement: Stresstoleranz, Impulskontrolle',
      'Generelle Stimmung: Lebensfreude, Optimismus',
    ],
    correct: 0,
    why: '«Strategische EI» ist ein Bereich des **MSCEIT** (Ability-Modell). Bar-On: intrapersonal, interpersonal, Adaptation, Stressmanagement, generelle Stimmung. (S. 159, 166–175)',
  },
  {
    id: 'ap-ei2', ch: 'ei',
    q: 'Beurteilen Sie, welche Aussage zur emotionalen Intelligenz falsch ist.',
    options: [
      'Fragebogen-EI und Leistung im MSCEIT korrelieren hoch miteinander',
      'Fragebogen-EI überlappt deutlich mit den Big Five',
      'Goleman gehört zu den Vertretern der Mixed Models',
      'Der MSCEIT erfasst maximales Verhalten',
      'Das Expert*innenkriterium wird beim MSCEIT nur in der Forschung verwendet',
    ],
    correct: 0,
    why: 'Selbstbericht und MSCEIT korrelieren **nicht** → verwandte, aber verschiedene Konstrukte. (S. 177; F. 22–25)',
  },
  {
    id: 'ap-ei3', ch: 'ei',
    q: 'Bei einem MSCEIT-Item wählen 34 % der Normstichprobe die Antwort «stark». Eine Person wählt ebenfalls «stark». Wie viele Punkte erhält sie nach dem Konsensuskriterium?',
    options: ['.34', '1', '0', '.66', 'Das hängt vom Urteil der 21 Expert*innen ab'],
    correct: 0,
    why: 'Konsensuskriterium: Punktwert = relative Häufigkeit der gewählten Antwort in der Normstichprobe. (S. 162–165)',
  },
  {
    id: 'ap-ei4', ch: 'ei', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zum Vier-Zweige-Modell von Mayer & Salovey (richtig oder falsch).',
    statements: [
      { text: 'Die Zweige sind hierarchisch angeordnet: Wahrnehmung, Nutzung, Verständnis, Management.', ok: true, why: '(S. 166–175)' },
      { text: 'Emotionswahrnehmung und Emotionsnutzung bilden zusammen die strategische EI.', ok: false, why: 'Sie bilden die **erfahrungsbasierte** EI; Verständnis und Management die strategische. (S. 166–175)' },
      { text: 'Nach Mayer & Salovey sollte das Fähigkeitsniveau der EI mit dem Alter steigen.', ok: true, why: 'Kriterium für EI als Intelligenz. (S. 161)' },
      { text: 'Damit EI als Intelligenz gilt, sollte sie mit anderen mentalen Fähigkeiten sehr hoch korrelieren.', ok: false, why: 'Gefordert ist eine **mässige** Korrelation. (S. 161)' },
    ],
  },
  {
    id: 'ap-ei5', ch: 'ei', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Befunden aus Metaanalysen zur EI (richtig oder falsch).',
    statements: [
      { text: 'Mixed-Model-Fragebogen hängen stärker mit Wohlbefinden zusammen als Fähigkeitstests; das ist teils ein Methodenartefakt.', ok: true, why: '.38 vs. .22 (Sánchez-Álvarez et al. 2016). (S. 188–190)' },
      { text: 'EI-Trainings zeigen mittlere Effekte; am besten trainierbar ist das Emotionsverständnis.', ok: true, why: 'Hodzic et al. (2018). (S. 188–190)' },
      { text: 'EI hängt am stärksten mit körperlicher Gesundheit zusammen und deutlich schwächer mit psychischer Gesundheit.', ok: false, why: 'Am stärksten mit **psychosomatischer** (.31), am schwächsten mit körperlicher (.22). (S. 188–190)' },
      { text: 'Golemans populäre Aussage, EI sei für den Berufserfolg wichtiger als der IQ, ist empirisch gut belegt.', ok: false, why: '**Nicht** belegt; die inkrementelle Validität ist offen. (S. 191)' },
    ],
  },
  {
    id: 'ap-ei6', ch: 'ei',
    q: 'Wer gilt als Ausgangspunkt der EI-Forschung, weil er feststellte, dass sich Personen mit gleichem IQ darin unterscheiden, wie sie ihre Umwelt bewältigen?',
    options: ['Wechsler (1944)', 'Thorndike (1920)', 'Goleman (1995)', 'Gardner (1983)', 'Bar-On (1997)'],
    correct: 0,
    why: 'Wechsler (1944). Thorndike = soziale Intelligenz, Goleman = Popularisierung, Gardner = multiple Intelligenzen, Bar-On = Mixed Model. (S. 148–150)',
  },

  /* ───────── Wohlbefinden ───────── */
  {
    id: 'ap-w1', ch: 'wohlbefinden',
    q: 'Welche Variable hängt laut Reviews und Metaanalysen am stärksten mit Glück und Lebenszufriedenheit zusammen?',
    options: ['Dankbarkeit', 'Intelligenz', 'Einkommen', 'Körperliche Attraktivität', 'Bildung'],
    correct: 0,
    why: 'Dankbarkeit, Optimismus, Arbeit haben, Selbstachtung = hoch. Intelligenz, Einkommen, Attraktivität, Bildung = kein bis gering. (S. 198)',
  },
  {
    id: 'ap-w2', ch: 'wohlbefinden',
    q: 'Welche Aussage zu Lebensereignissen und Lebenszufriedenheit (Lucas 2007) ist richtig?',
    options: [
      'Nach Arbeitslosigkeit erholt sich die Lebenszufriedenheit im Mittel nicht vollständig',
      'Nach der Heirat bleibt die Lebenszufriedenheit dauerhaft erhöht',
      'Nach einer Verwitwung kehrt die Zufriedenheit rasch auf das Ausgangsniveau zurück',
      'Bei einer Scheidung liegt der Tiefpunkt der Zufriedenheit erst Jahre nach der Scheidung',
      'Später Geschiedene sind schon vor der Heirat zufriedener als andere',
    ],
    correct: 0,
    why: 'Arbeitslosigkeit und Behinderung: unvollständige Adaptation. Heirat: kurzer Anstieg, dann Rückkehr. Verwitwung: langsame, unvollständige Erholung. Scheidung: Tief **vor** der Scheidung. Später Geschiedene sind vorher **weniger** zufrieden (Selektion). (S. 207; F. 15–16)',
  },
  {
    id: 'ap-w3', ch: 'wohlbefinden',
    q: 'Welche Charakterstärke gehört in der VIA-Klassifikation zur Tugend Transzendenz?',
    options: ['Humor', 'Enthusiasmus', 'Vorsicht', 'Fairness', 'Neugier'],
    correct: 0,
    why: 'Transzendenz: Sinn für das Schöne, Dankbarkeit, Hoffnung, **Humor**, Spiritualität. Enthusiasmus = Mut, Vorsicht = Mässigung, Fairness = Gerechtigkeit, Neugier = Weisheit. (S. 209)',
  },
  {
    id: 'ap-w4', ch: 'wohlbefinden', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Charakter- und Signaturstärken (richtig oder falsch).',
    statements: [
      { text: 'Das Ausüben einer Signaturstärke wirkt eher belebend als erschöpfend.', ok: true, why: 'Kriterium für Signaturstärken. (S. 217)' },
      { text: 'Wer mindestens vier Signaturstärken am Arbeitsplatz anwenden kann, erlebt die Arbeit eher als Berufung.', ok: true, why: 'Harzer & Ruch (2012). (S. 220)' },
      { text: 'Die VIA-Klassifikation umfasst 24 Tugenden, die sechs Charakterstärken zugeordnet sind.', ok: false, why: 'Umgekehrt: **24 Charakterstärken** in **6 Tugenden**. (S. 209)' },
      { text: 'Bescheidenheit gehört zu den Stärken, die am stärksten mit Lebenszufriedenheit zusammenhängen.', ok: false, why: 'Bescheidenheit ≈ 0; am stärksten Hoffnung, Enthusiasmus, Bindungsfähigkeit, Neugier, Dankbarkeit. (F. 20–24)' },
    ],
  },
  {
    id: 'ap-w5', ch: 'wohlbefinden', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Theorien des Wohlbefindens (richtig oder falsch).',
    statements: [
      { text: 'Top-down-Theorien erklären, warum Wohlbefinden relativ zeitstabil und situationsunabhängig ist.', ok: true, why: 'Eigenschaften bestimmen Wohlbefinden. (S. 202)' },
      { text: 'Kompetenzorientierte Theorien betonen, dass objektive Lebensumstände wichtiger sind als subjektive.', ok: false, why: '**Subjektive** Lebensumstände sind wichtiger. (S. 202)' },
      { text: 'PERMA steht für Positive Emotions, Engagement, Relationships, Meaning und Accomplishment.', ok: true, why: 'Seligman (2011). (S. 204)' },
      { text: 'Nach Seligman sind die PERMA-Komponenten Facetten eines einzigen, eng verbundenen Faktors.', ok: false, why: 'Es sind fünf **unabhängige** Indikatoren. (S. 204)' },
    ],
  },
  {
    id: 'ap-w6', ch: 'wohlbefinden',
    q: 'Welche Aussage zum Kontinuum von Psychopathologie bis Flourishing ist richtig?',
    options: [
      'Languishing heisst: keine psychische Störung, aber geringes Wohlbefinden',
      'Flourishing ist therapierbar, Psychopathologie dagegen trainierbar',
      'Die Positive Psychologie ersetzt die klinische Psychologie zunehmend',
      'Languishing ist eine eigene Diagnose aus dem Bereich der depressiven Störungen',
      'Charakterstärken gelten als Risikofaktoren für Psychopathologie',
    ],
    correct: 0,
    why: 'Psychopathologie = therapierbar, Flourishing = trainierbar; die Positive Psychologie **ergänzt** die klinische; Charakterstärken sind Ressourcen. (S. 208; F. 17)',
  },

  /* ───────── Humor ───────── */
  {
    id: 'ap-h1', ch: 'humor',
    q: 'Welche Aussage zum State-Trait-Modell der Erheiterbarkeit ist richtig?',
    options: [
      'Ernst ist eine kognitive Komponente und erhöht die Schwelle für Humor und Lachen',
      'Heiterkeit und Ernst sind beide affektive Komponenten',
      'Schlechte Laune senkt die Schwelle für Humor und Lachen',
      'Die Komponenten werden nur als Traits, nicht als States erfasst',
      'Je kürzer der erfragte Zeitraum («im Moment»), desto eher wird der Trait erfasst',
    ],
    correct: 0,
    why: 'Heiterkeit (affektiv) senkt, Ernst (kognitiv) und schlechte Laune (affektiv) erhöhen die Schwelle; jeweils als Trait und State; kurzer Zeitraum = State. (F. 16)',
  },
  {
    id: 'ap-h2', ch: 'humor',
    q: 'Was bezeichnet der Begriff Gelotophobie?',
    options: ['Angst, ausgelacht zu werden', 'Angst vor dem eigenen Lachen', 'Abneigung gegen Witze', 'Zwanghaftes Lachen in unpassenden Situationen', 'Fehlender Sinn für Humor'],
    correct: 0,
    why: 'Gelotophobie = Angst, ausgelacht zu werden (Humor als «Laster»). (F. 10)',
  },
  {
    id: 'ap-h3', ch: 'humor', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Humorforschung (richtig oder falsch).',
    statements: [
      { text: 'Lachen und Humor sind gleichbedeutend; Lachen zeigt immer Erheiterung an.', ok: false, why: 'Lachen kann auch sozial, nervös oder höflich sein. (F. 4)' },
      { text: 'Ein ideales Humormodell ist weder eindimensional noch einpolig; auch Humorlosigkeit gehört dazu.', ok: true, why: 'Ruch & Köhler (1998). (F. 6)' },
      { text: 'Im Lachgas-Experiment steigerten nur Personen mit hoher Trait-Heiterkeit ihre State-Heiterkeit deutlich.', ok: true, why: 'Der Trait moderiert die Wirkung der Situation. (F. 17–18)' },
      { text: 'Spöttische Humorstile wie Sarkasmus und Zynismus hängen positiv mit der Lebenszufriedenheit zusammen.', ok: false, why: '**Negativ** (Zynismus ca. −.25); wohlwollender Humor positiv. (F. 20)' },
    ],
  },
  {
    id: 'ap-h4', ch: 'humor',
    q: 'Mira hatte in den letzten Monaten viele Belastungen, bleibt aber heiter und gelassen. Welcher Weg von Humor zu Wohlbefinden wird hier beschrieben?',
    options: [
      'Humor als Puffer: Negative Emotionen bleiben aus',
      'Humor über Erheiterung: Komik wird wahrgenommen und genossen',
      'Humor als Laster: Spott und Sarkasmus',
      'Humor als Fähigkeit: maximales Verhalten in einem Humortest',
      'Gelotophobie: Angst, ausgelacht zu werden',
    ],
    correct: 0,
    why: 'Weg 2: Humor puffert Stress → keine negativen Emotionen (heitere Gelassenheit; r = .03 zwischen Belastungen und Stimmung bei hoher Ausprägung). (F. 14, 19)',
  },
  {
    id: 'ap-h5', ch: 'humor', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zu Humor als Charakterstärke (richtig oder falsch).',
    statements: [
      { text: 'Klassenclowns stören vor allem dann, wenn Humor eine Signaturstärke und zugleich Vorsicht gering ausgeprägt ist.', ok: true, why: 'Ruch, Platt & Hofmann (2014). (F. 21)' },
      { text: 'Humor gehört in der VIA-Klassifikation zur Tugend Transzendenz.', ok: true, why: '(S. 209)' },
      { text: 'Dass Humor das Immunsystem stärkt, ist empirisch gut belegt.', ok: false, why: 'Belegt sind v. a. bessere Stimmung, weniger negative Emotionen, Arbeitszufriedenheit. (F. 11–12)' },
      { text: 'Nach Ruch (2008) ist «Sinn für Humor» bereits ein präzise definiertes wissenschaftliches Konstrukt.', ok: false, why: 'Eher noch ein **Alltagskonzept**. (F. 5)' },
    ],
  },

  /* ───────── Psychopathie ───────── */
  {
    id: 'ap-y1', ch: 'psychopathie',
    q: 'Beurteilen Sie, welche Aussage zur Psychopathie falsch ist.',
    options: [
      'Psychopathie ist eine eigenständige Diagnose im DSM-5',
      'Psychopathie ist in Gefängnissen deutlich häufiger als in der Allgemeinbevölkerung',
      'Psychopathie ist der beste Prädiktor für gewalttätiges Verhalten',
      'Höhere Intelligenz geht trotz Psychopathie mit weniger Kriminalität einher',
      'Bei Jungen ist Psychopathie zu einem erheblichen Teil genetisch bedingt',
    ],
    correct: 0,
    why: 'Psychopathie ist **keine** eigenständige ICD-10/DSM-5-Diagnose, sondern eine Extremform der APD. (F. 17, 23, 34, 37–39)',
  },
  {
    id: 'ap-y2', ch: 'psychopathie',
    q: 'Mit welchem Big-Five-Faktor korreliert Psychopathie am stärksten negativ?',
    options: ['Verträglichkeit', 'Gewissenhaftigkeit', 'Extraversion', 'Offenheit', 'Neurotizismus'],
    correct: 0,
    why: 'A −.52, C −.36, O −.10, E −.05, N +.16 (Miller & Lynam). (F. 31–32)',
  },
  {
    id: 'ap-y3', ch: 'psychopathie', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Psychopathy Checklist – Revised (PCL-R) von Hare (richtig oder falsch).',
    statements: [
      { text: 'Die PCL-R umfasst 20 Items mit je 0 bis 2 Punkten (maximal 40).', ok: true, why: '(F. 26, 29)' },
      { text: 'Die Aktenlage ist eine obligatorische Informationsquelle; das Interview ist fakultativ.', ok: true, why: '(F. 26)' },
      { text: 'Die PCL-R ist ein Selbstberichtsfragebogen.', ok: false, why: 'Sie ist ein **Fremdeinschätzungs**-Instrument. (F. 24–29)' },
      { text: 'Ab einem Summenwert von 10 gilt eine Person als deutlich psychopathisch.', ok: false, why: 'Schwellenwert 25, deutlich psychopathisch ab **30**. (F. 26, 29)' },
    ],
  },
  {
    id: 'ap-y4', ch: 'psychopathie',
    q: 'Welcher Begriff passt nicht zu den anderen?',
    options: ['Selbstwirksamkeit', 'Narzissmus', 'Machiavellismus', 'Psychopathie', 'Dirty Dozen'],
    correct: 0,
    why: 'Narzissmus, Machiavellismus und Psychopathie bilden die Dunkle Triade, die mit dem Dirty Dozen erfasst wird. Selbstwirksamkeit stammt von Bandura. (F. 6–7)',
  },
  {
    id: 'ap-y5', ch: 'psychopathie', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Dunklen Triade und zum kritischen Lesen von Befunden (richtig oder falsch).',
    statements: [
      { text: 'Eine Korrelation von r = .08 kann bei grossem N signifikant, aber praktisch kaum bedeutsam sein.', ok: true, why: 'Signifikanz ≠ praktische Bedeutsamkeit. (F. 8–13)' },
      { text: 'Aus dem Zusammenhang zwischen Bitterpräferenz und Psychopathie folgt, dass Kaffeetrinken psychopathische Züge verstärkt.', ok: false, why: 'Korrelation ≠ Kausalität. (F. 8–13)' },
      { text: 'Der gemeinsame Kern der Dunklen Triade ist niedrige Verträglichkeit.', ok: true, why: '(F. 6, 14)' },
      { text: 'Im Dirty Dozen hat die Psychopathie-Skala die höchste Reliabilität.', ok: false, why: 'Sie hat die **geringste** (α ≈ .60–.72). (F. 6–7)' },
    ],
  },
  {
    id: 'ap-y6', ch: 'psychopathie',
    q: 'Welche Erklärung der «erfolgreichen Psychopathie» entspricht dem moderated expression model?',
    options: [
      'Schutzfaktoren wie Intelligenz oder Erziehung mildern den Ausdruck der Psychopathie',
      'Adaptive Traits wie oberflächlicher Charme sind bei ihnen besonders stark ausgeprägt',
      'Die Psychopathie ist bei diesen Personen nur schwach ausgeprägt',
      'Erfolgreiche Psychopathie ist rein umweltbedingt und entspricht der Soziopathie',
      '«Erfolg» wird in allen Studien einheitlich als Einkommen gemessen',
    ],
    correct: 0,
    why: 'Erklärung 3 = moderated expression model. Erklärung 1 = adaptive Traits, Erklärung 2 = schwache Ausprägung; «Erfolg» wird sehr unterschiedlich operationalisiert. (F. 35–36)',
  },
  {
    id: 'ap-y7', ch: 'psychopathie', kind: 'kprim',
    q: 'Beurteilen Sie die folgenden Aussagen zur Einordnung und Entstehung der Psychopathie (richtig oder falsch).',
    statements: [
      { text: 'Im dimensionalen Modell (Eysenck & Eysenck 1976) ist Psychopathie das extreme obere Ende von Psychotizismus.', ok: true, why: 'Kontinuitätstheorie. (F. 18, 22)' },
      { text: 'Nach Hare (1981) teilen Psychopathie und Psychotizismus v. a. Kriminalitätsmerkmale; fehlende Empathie korreliert nicht mit P.', ok: true, why: 'Kategoriales Modell. (F. 22)' },
      { text: 'Psychopathische Züge sind zwischen 8 und 16 Jahren wenig stabil und verschwinden meist mit dem Erwachsenwerden.', ok: false, why: '**Hohe** Stabilität zwischen 8 und 16. (F. 37–39)' },
      { text: 'Nach Cloninger (1975) führt dieselbe Disposition bei Männern eher zu Psychopathie, bei Frauen eher zu Borderline.', ok: true, why: '(F. 37–39)' },
    ],
  },
];

/** Alle Fragen dieser Datei tragen die Marke «im Stil der Altprüfungen». */
export const altQuiz: QuizQuestion[] = raw.map((q) => ({ ...q, oldExam: true }));
