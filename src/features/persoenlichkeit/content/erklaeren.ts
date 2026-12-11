import type { ExplainPrompt } from '../../../learn/types';

/**
 * «Aktiv erklären»: offene Aufträge im Stil der offenen G9-Fragen (Beschreiben/Erklären),
 * Fokus Theorie ↔ Studie, ohne Studienwerte.
 */
export const explain: ExplainPrompt[] = [
  {
    id: 'x-lexikalisch',
    ch: 'eigenschaften',
    q: 'Erkläre den lexikalischen Ansatz und wie er über Allport & Odbert zum Fünf-Faktoren-Modell führte.',
    points: [
      '**Lexikalische Hypothese**: Wichtige Persönlichkeitsunterschiede haben sich in der **Sprache** niedergeschlagen',
      'Allport & Odbert sammelten Eigenschaftswörter aus dem Wörterbuch und unterschieden u. a. **stabile Merkmale** (Trait) von **Befindlichkeiten** (State)',
      'Spätere Forschende reduzierten die Liste per **Faktorenanalyse**',
      'Ergebnis: fünf breite Faktoren (**Big Five / FFM**), z. B. Goldberg',
    ],
    model:
      'Der lexikalische Ansatz geht davon aus, dass wichtige Unterschiede zwischen Menschen in der Alltagssprache Wörter bekommen haben. Allport & Odbert sammelten darum alle Eigenschaftswörter aus einem Wörterbuch und trennten stabile Merkmale von momentanen Befindlichkeiten und Bewertungen. Spätere Forschende verdichteten diese Begriffe mit Faktorenanalysen, bis sich immer wieder fünf breite Faktoren zeigten, die Big Five.',
  },
  {
    id: 'x-pen-ffm',
    ch: 'eigenschaften',
    q: 'Vergleiche Eysencks PEN-Modell mit dem Fünf-Faktoren-Modell: Was ist gemeinsam, was unterscheidet sie?',
    points: [
      'Beide: **hierarchische** Eigenschaftsmodelle, Faktoren per **Faktorenanalyse**',
      'PEN: drei Superfaktoren **Psychotizismus, Extraversion, Neurotizismus**',
      'Eysenck: Modell mit **biologischer Begründung** (z. B. kortikale Erregung bei Extraversion) → theoriegeleitet',
      'FFM: fünf Faktoren aus dem **lexikalischen** Ansatz, eher **beschreibend**; E und N in beiden, P ≈ tiefe Verträglichkeit + Gewissenhaftigkeit',
    ],
    model:
      'Beide Modelle ordnen Eigenschaften hierarchisch und stützen sich auf Faktorenanalysen. Eysenck kommt mit drei Superfaktoren aus, Psychotizismus, Extraversion und Neurotizismus, und begründet sie biologisch, etwa Extraversion über die Erregbarkeit des Kortex. Das Fünf-Faktoren-Modell stammt aus dem lexikalischen Ansatz und ist eher beschreibend. Extraversion und Neurotizismus kommen in beiden vor, Psychotizismus entspricht ungefähr tiefer Verträglichkeit und Gewissenhaftigkeit.',
  },
  {
    id: 'x-zwillinge',
    ch: 'anlage',
    q: 'Erkläre die Logik von Zwillingsstudien und was eine Heritabilität aussagt und was nicht.',
    points: [
      'Vergleich **eineiiger** (genetisch identisch) und **zweieiiger** Zwillinge (rund die Hälfte der Gene)',
      'Sind eineiige ähnlicher als zweieiige, spricht das für **genetischen Einfluss**',
      'Heritabilität = Anteil der **Varianz in einer Population**, der auf genetische Unterschiede zurückgeht',
      'Sagt **nichts über einzelne Personen** und gilt nur für die untersuchte Umwelt (z. B. Herd et al.: mehr Chancengleichheit → höhere Heritabilität)',
    ],
    model:
      'Zwillingsstudien vergleichen eineiige Zwillinge, die genetisch identisch sind, mit zweieiigen, die etwa die Hälfte der Gene teilen. Sind eineiige Zwillinge in einem Merkmal deutlich ähnlicher, spricht das für einen genetischen Einfluss. Die Heritabilität gibt an, welcher Anteil der Unterschiede in einer bestimmten Population auf genetische Unterschiede zurückgeht. Sie gilt nicht für einzelne Personen und hängt von der Umwelt ab: Wird die Umwelt gleicher, wie Herd et al. für mehr Chancengleichheit zeigen, steigt die Heritabilität.',
    hint: 'Denke daran, was passiert, wenn alle die gleiche Umwelt hätten.',
  },
  {
    id: 'x-caspi-umwelt',
    ch: 'anlage',
    q: 'Erkläre, warum der Befund von Caspi et al. (2004) mit eineiigen Zwillingen für einen Effekt der nicht geteilten Umwelt spricht.',
    points: [
      '**Kontrollzwillingsdesign**: eineiige Zwillinge in **derselben Familie**',
      'Genetisch identisch und geteilte Umwelt gleich → Unterschiede bleiben nur durch **nicht geteilte Umwelt** erklärbar',
      'Der von der Mutter **negativer behandelte** Zwilling zeigte später mehr **antisoziales Verhalten**',
      'Also wirkt die **individuelle Behandlung** innerhalb der Familie',
    ],
    model:
      'Caspi und Kollegen verglichen eineiige Zwillinge, die in derselben Familie aufwuchsen. Weil sie genetisch identisch sind und die geteilte Familienumwelt gleich ist, können Unterschiede zwischen ihnen nur aus der nicht geteilten Umwelt stammen. Der Zwilling, den die Mutter negativer beschrieb und behandelte, zeigte später mehr antisoziales Verhalten. Die unterschiedliche Behandlung innerhalb der Familie wirkt also als nicht geteilte Umwelt.',
  },
  {
    id: 'x-arold',
    ch: 'anlage',
    q: 'Erkläre, was Arold et al. (2022) über das Zusammenspiel von Genen (polygener Index) und Lehrqualität zeigen.',
    points: [
      '**Polygener Index** fasst viele genetische Varianten zusammen, die mit Bildung zusammenhängen',
      'Hohe **Lehrqualität** nützt vor allem Kindern mit **tiefem** polygenem Index',
      'Bei hohem Index macht die Lehrqualität wenig Unterschied',
      'Beispiel für **Gen-Umwelt-Interaktion**: gute Umwelt kann genetische Nachteile ausgleichen',
    ],
    model:
      'Arold und Kollegen untersuchten, wie ein polygener Index für Bildung und die Qualität der Lehrpersonen zusammen die Anzahl Bildungsjahre beeinflussen. Kinder mit tiefem Index profitierten stark von guter Lehrqualität, bei Kindern mit hohem Index machte sie kaum einen Unterschied. Das ist eine Gen-Umwelt-Interaktion: Eine gute Umwelt kann ungünstige genetische Voraussetzungen teilweise ausgleichen.',
  },
  {
    id: 'x-stabilitaet',
    ch: 'stabilitaet',
    q: 'Erkläre den Unterschied zwischen Rangordnungs- und Mittelwertsstabilität und wie sich Persönlichkeit nach dem Reifungsprinzip verändert.',
    points: [
      '**Rangordnungsstabilität**: Personen behalten ihre **Position** relativ zu anderen',
      '**Mittelwertsstabilität**: der **Gruppenmittelwert** bleibt gleich',
      'Beides kann unabhängig voneinander variieren (gleicher Mittelwert, aber Ränge vertauscht)',
      '**Reifung**: im jungen Erwachsenenalter steigen Verträglichkeit, Gewissenhaftigkeit und emotionale Stabilität',
    ],
    model:
      'Rangordnungsstabilität heisst, dass Personen im Vergleich zu anderen ihre Position behalten. Mittelwertsstabilität heisst, dass der Durchschnitt der Gruppe gleich bleibt. Beides ist unabhängig: Der Mittelwert kann gleich bleiben, obwohl sich die Rangfolge völlig ändert. Das Reifungsprinzip beschreibt, dass im jungen Erwachsenenalter im Mittel Verträglichkeit, Gewissenhaftigkeit und emotionale Stabilität zunehmen.',
  },
  {
    id: 'x-veraenderung',
    ch: 'stabilitaet',
    q: 'Erkläre, was die Forschung zu gezielter Persönlichkeitsveränderung zeigt (Hudson & Fraley, Roberts et al. 2017).',
    points: [
      'Hudson & Fraley: **Change Goals** wirken, wenn man Veränderung will **und** aktiv trait-passendes **Verhalten** zeigt',
      'Studien bisher eher **kurz**',
      'Roberts et al.: **Psychotherapie** verändert Traits, v. a. **emotionale Stabilität** steigt',
      '… über **Therapierichtungen hinweg**, und die Effekte bleiben im Follow-up bestehen',
    ],
    model:
      'Hudson & Fraley zeigen, dass Menschen ihre Eigenschaften in die gewünschte Richtung verändern können, wenn sie sich das nicht nur wünschen, sondern konkret passendes Verhalten üben. Die Studien dazu sind bisher eher kurz. Die Metaanalyse von Roberts et al. zeigt zudem, dass Psychotherapie Persönlichkeitseigenschaften verändert, vor allem steigt die emotionale Stabilität. Das gilt über verschiedene Therapierichtungen hinweg, und die Veränderungen bleiben bestehen.',
  },
  {
    id: 'x-freud-instanzen',
    ch: 'psychoanalyse',
    q: 'Erkläre Freuds Strukturmodell (Es, Ich, Über-Ich) und nenne die Prinzipien, nach denen Es und Ich arbeiten.',
    points: [
      '**Es**: Triebe, unbewusst, **Lustprinzip**',
      '**Ich**: vermittelt zwischen Es, Über-Ich und Realität, **Realitätsprinzip**',
      '**Über-Ich**: verinnerlichte Normen und Werte, Gewissen',
      'Konflikte zwischen den Instanzen → Angst → **Abwehrmechanismen**',
    ],
    model:
      'Nach Freud besteht die Persönlichkeit aus drei Instanzen. Das Es enthält die Triebe und folgt dem Lustprinzip, will also sofortige Befriedigung. Das Über-Ich enthält die verinnerlichten Normen der Eltern und der Gesellschaft. Das Ich vermittelt nach dem Realitätsprinzip zwischen beiden und der Aussenwelt. Gelingt das nicht, entsteht Angst, die das Ich mit Abwehrmechanismen abwehrt.',
  },
  {
    id: 'x-rotter',
    ch: 'lerntheorie',
    q: 'Erkläre Rotters soziale Lerntheorie: Wovon hängt ab, ob jemand ein Verhalten zeigt, und was bedeutet Kontrollüberzeugung?',
    points: [
      'Verhaltenspotenzial hängt ab von **Erwartung** (Verstärkung tritt ein) und **Verstärkungswert** (wie sehr man die Folge will)',
      'Die **psychologische Situation** zählt: wie die Person die Situation **subjektiv** einschätzt (Abgrenzung zum Behaviorismus)',
      '**Kontrollüberzeugung**: generalisierte Erwartung, ob Ergebnisse vom **eigenen Verhalten** (internal) oder von **Glück, Zufall, anderen** (external) abhängen',
    ],
    model:
      'Bei Rotter hängt die Wahrscheinlichkeit eines Verhaltens davon ab, wie sehr eine Person erwartet, dass es zu einer Verstärkung führt, und wie wichtig ihr diese Verstärkung ist. Anders als im Behaviorismus zählt dabei die subjektiv eingeschätzte, psychologische Situation. Die Kontrollüberzeugung ist eine verallgemeinerte Erwartung: Internale Personen sehen Ergebnisse als Folge ihres eigenen Handelns, externale eher als Folge von Glück, Zufall oder anderen Menschen.',
  },
  {
    id: 'x-behaviorismus',
    ch: 'behaviorismus',
    q: 'Erkläre, wie der Behaviorismus Persönlichkeit versteht und den Unterschied zwischen negativer Verstärkung und Bestrafung an je einem Beispiel.',
    points: [
      'Persönlichkeit = Summe **gelernter Verhaltensweisen**; innere Zustände werden ausgeklammert',
      '**Negative Verstärkung**: unangenehmer Reiz wird **entfernt** → Verhalten nimmt **zu** (Gurt anschnallen, Piepen hört auf)',
      '**Bestrafung**: Verhalten nimmt **ab** (unangenehme Folge hinzufügen oder angenehme wegnehmen)',
      'Passende eigene Beispiele',
    ],
    model:
      'Für den Behaviorismus ist Persönlichkeit nichts anderes als das Muster gelernter Verhaltensweisen, innere Zustände werden nicht betrachtet. Negative Verstärkung heisst, dass ein unangenehmer Reiz wegfällt und das Verhalten darum häufiger wird, etwa wenn man sich anschnallt, damit das Piepen aufhört. Bei Bestrafung wird ein Verhalten seltener, weil eine unangenehme Folge eintritt oder etwas Angenehmes wegfällt, etwa ein Handyverbot nach dem Zuspätkommen.',
  },
  {
    id: 'x-intelligenz-modelle',
    ch: 'intelligenz',
    q: 'Erkläre den Unterschied zwischen Spearmans g-Faktor-Modell und Thurstones Primärfaktoren und was hierarchische Modelle daraus machen.',
    points: [
      'Spearman: ein **allgemeiner Faktor g** plus spezifische Faktoren; Grund: positive Korrelationen aller Tests',
      'Thurstone: mehrere **gleichrangige Primärfähigkeiten** (z. B. verbales Verständnis, räumliches Denken)',
      'Primärfaktoren korrelieren aber miteinander → Hinweis auf einen übergeordneten Faktor',
      '**Hierarchische Modelle** verbinden beides: g oben, breite Fähigkeiten darunter',
    ],
    model:
      'Spearman sah, dass alle Intelligenztests positiv korrelieren, und schloss auf einen allgemeinen Faktor g, ergänzt durch aufgabenspezifische Faktoren. Thurstone fand dagegen mehrere gleichrangige Primärfähigkeiten wie verbales Verständnis oder räumliches Vorstellen. Da auch diese Primärfähigkeiten untereinander korrelieren, verbinden hierarchische Modelle beide Ansichten: g steht an der Spitze, darunter liegen breitere und spezifischere Fähigkeiten.',
  },
  {
    id: 'x-iq-skala',
    ch: 'intelligenz',
    q: 'Erkläre, was ein IQ-Wert aussagt und warum die Aussage «IQ 130 ist doppelt so intelligent wie IQ 65» unzulässig ist.',
    points: [
      'Abweichungs-IQ (Wechsler): Position relativ zur **Altersgruppe**, Mittelwert 100, Standardabweichung 15',
      'IQ ist **intervallskaliert**: Differenzen sind sinnvoll',
      'Es gibt **keinen natürlichen Nullpunkt** → Verhältnisaussagen («doppelt so») sind unzulässig',
    ],
    model:
      'Ein IQ-Wert gibt an, wo eine Person im Vergleich zu ihrer Altersgruppe liegt, mit Mittelwert 100 und Standardabweichung 15. Die Skala ist eine Intervallskala: Man kann sagen, dass 130 zwei Standardabweichungen über dem Mittel liegt. Weil es keinen natürlichen Nullpunkt gibt, sind Verhältnisaussagen wie «doppelt so intelligent» aber nicht zulässig.',
  },
  {
    id: 'x-ei-modelle',
    ch: 'ei',
    q: 'Erkläre den Unterschied zwischen Fähigkeits-EI (Salovey & Mayer) und Trait-EI (Petrides) und wie man sie jeweils misst.',
    points: [
      '**Fähigkeitsmodell**: EI als kognitive **Fähigkeit** (Emotionen wahrnehmen, nutzen, verstehen, regulieren)',
      'Gemessen mit **Leistungstests** mit richtigen Antworten (z. B. MSCEIT)',
      '**Trait-EI**: emotionsbezogene **Selbstwahrnehmungen** / Dispositionen',
      'Gemessen mit **Selbstberichten**; überlappt stark mit Big Five',
    ],
    model:
      'Salovey & Mayer verstehen emotionale Intelligenz als Fähigkeit, Emotionen wahrzunehmen, zu nutzen, zu verstehen und zu regulieren. Sie wird darum wie Intelligenz mit Leistungstests gemessen, bei denen es richtige Antworten gibt, etwa dem MSCEIT. Petrides versteht Trait-EI dagegen als Selbstwahrnehmung der eigenen emotionalen Fähigkeiten, gemessen mit Fragebögen. Trait-EI überschneidet sich deshalb stark mit den Big Five.',
  },
  {
    id: 'x-lucas',
    ch: 'wohlbefinden',
    q: 'Erkläre die Set-Point-Theorie des Wohlbefindens und wie Lucas (2007) sie mit Lebensereignissen relativiert.',
    points: [
      'Set-Point: Nach Lebensereignissen kehrt das Wohlbefinden zu einem **individuellen Ausgangsniveau** zurück (Adaptation)',
      'Lucas: Nach **Heirat** Rückkehr zum Ausgangsniveau',
      'Nach **Arbeitslosigkeit** oder **schwerer Behinderung** bleiben **dauerhafte Einbussen**',
      'Also: Adaptation ist **nicht vollständig**, der Set-Point kann sich verschieben',
    ],
    model:
      'Die Set-Point-Theorie nimmt an, dass Menschen nach positiven oder negativen Ereignissen nach einer Weile zu ihrem persönlichen Ausgangsniveau an Wohlbefinden zurückkehren. Lucas fand mit Längsschnittdaten, dass das nach einer Heirat tatsächlich passiert. Nach Arbeitslosigkeit oder schwerer Behinderung blieb die Lebenszufriedenheit aber dauerhaft tiefer. Die Anpassung ist also nicht vollständig, und der Set-Point kann sich verschieben.',
  },
  {
    id: 'x-gosling',
    ch: 'methoden',
    q: 'Erkläre, was Gosling et al. (2002) mit Verhaltensspuren zeigen und wie sich diese Datenquelle von Selbstberichten unterscheidet.',
    points: [
      'Verhaltensspuren: **Zimmer, Büros, Social-Media-Profile**',
      'Beobachtende können Personen allein aus ihren Räumen **treffend einschätzen** («A room with a cue»)',
      'Spuren zeigen v. a., **wie Personen sich gerne sehen** und darstellen',
      'Vorteil: **nicht reaktiv**, keine Antworttendenzen wie im Selbstbericht',
    ],
    model:
      'Gosling und Kollegen liessen Beobachtende Personen nur anhand ihrer Zimmer oder Büros einschätzen und fanden, dass das erstaunlich gut gelingt. Verhaltensspuren zeigen vor allem, wie Menschen sich gerne sehen und darstellen. Im Unterschied zum Selbstbericht entstehen sie im Alltag und nicht durch die Befragung, sind also weniger anfällig für Antworttendenzen wie soziale Erwünschtheit.',
  },
  {
    id: 'x-psychopathie',
    ch: 'psychopathie',
    q: 'Erkläre, wie Psychopathie heute verstanden und gemessen wird (Cleckley, Hare).',
    points: [
      'Cleckley («The Mask of Sanity»): **moderner Begriff**, oberflächlicher Charme ohne Empathie und Reue',
      'Hare: **PCL / PCL-R**, Fremdbeurteilung anhand von Interview und Akten',
      'Zwei Facetten: **interpersonal-affektiv** (Gefühlskälte, Manipulation) und **Lebensstil / antisozial**',
      'Heute eher **dimensional** als kategorial verstanden',
    ],
    model:
      'Cleckley prägte mit «The Mask of Sanity» den modernen Begriff: Menschen mit Psychopathie wirken charmant und normal, zeigen aber keine Empathie, Schuld oder Reue. Hare entwickelte mit der PCL und der PCL-R das Standardinstrument, eine Fremdbeurteilung auf Basis von Interview und Aktenstudium. Sie unterscheidet eine interpersonal-affektive Seite, etwa Manipulation und Gefühlskälte, und eine antisoziale Lebensstil-Seite. Heute wird Psychopathie eher als Dimension verstanden, auf der Menschen mehr oder weniger hohe Werte haben.',
  },
  {
    id: 'x-humor',
    ch: 'humor',
    q: 'Erkläre, wie Humor in der Persönlichkeitspsychologie als Eigenschaft verstanden wird und wie Erheiterbarkeit als State und Trait zusammenhängen.',
    points: [
      'Humor als **habituelle Disposition**, nicht nur Lachen in der Situation',
      'Ruch: **Erheiterbarkeit** als Trait (Heiterkeit, Ernst, schlechte Laune)',
      'Trait = **Schwelle**: wer hohe Trait-Heiterkeit hat, wird leichter **in den State** Erheiterung versetzt',
      'State-Trait-Modell: Situation und Disposition wirken zusammen',
    ],
    model:
      'In der Persönlichkeitspsychologie wird Humor als überdauernde Disposition betrachtet. Ruch beschreibt die Erheiterbarkeit mit den Trait-Dimensionen Heiterkeit, Ernst und schlechte Laune. Der Trait bestimmt, wie leicht jemand in den momentanen Zustand der Erheiterung gerät: Personen mit hoher Trait-Heiterkeit haben eine tiefere Schwelle und lassen sich eher erheitern, auch in ungünstigen Situationen.',
  },
];
