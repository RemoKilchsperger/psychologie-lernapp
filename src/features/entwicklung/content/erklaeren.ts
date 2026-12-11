import type { ExplainPrompt } from '../../../learn/types';

/**
 * «Aktiv erklären»: offene Aufträge, die Theorien mit Studien verknüpfen (keine Studienwerte, keine Altersangaben abfragen).
 */
export const explain: ExplainPrompt[] = [
  {
    id: 'x-baillargeon-piaget',
    ch: ['piaget', 'kognition2'],
    q: 'Erkläre in 3 Sätzen, was Baillargeon gegen Piaget zeigt.',
    points: [
      'Piaget prüfte Objektpermanenz mit **Suchaufgaben** (Kind muss verstecktes Objekt aktiv suchen)',
      'Baillargeon nutzte das **Erwartungs-Enttäuschungs-Paradigma** mit **Blickzeiten** (z. B. Karottenversuch, Zugbrücke)',
      'Säuglinge schauen **unmögliche Ereignisse länger** an → sie erwarten, dass verdeckte Objekte weiter existieren',
      'Piaget hat Kompetenzen **unterschätzt**, weil Suchaufgaben Motorik und Planung voraussetzen (Kompetenz vs. Performanz)',
    ],
    model:
      'Piaget schloss aus Suchaufgaben, dass junge Säuglinge noch keine Objektpermanenz haben. Baillargeon mass stattdessen Blickzeiten und zeigte, dass schon wenige Monate alte Säuglinge ein «unmögliches» Ereignis länger anschauen, etwa wenn ein verdecktes Objekt scheinbar verschwindet. Piaget hat das Wissen der Säuglinge also unterschätzt, weil seine Aufgaben Handlungsfähigkeiten voraussetzen, die noch fehlen.',
    hint: 'Was muss ein Kind können, um ein verstecktes Spielzeug zu suchen?',
  },
  {
    id: 'x-habituation',
    ch: ['lernen', 'motorik'],
    q: 'Erkläre, wie das Habituations-Dishabituations-Paradigma funktioniert und warum es für die Säuglingsforschung so wichtig ist.',
    points: [
      'Wiederholter Reiz → **Blickdauer / Herzfrequenzreaktion sinkt** (Habituation)',
      'Neuer Reiz → Aufmerksamkeit **steigt wieder** (Dishabituation)',
      'Daraus folgt: Der Säugling kann die beiden Reize **unterscheiden** und hat den ersten **gelernt**',
      'Wichtig, weil Säuglinge **nicht sprechen** und kaum handeln können; Habituationsgeschwindigkeit zeigt Informationsverarbeitung an',
    ],
    model:
      'Man zeigt einem Säugling einen Reiz so lange, bis seine Blickdauer abnimmt, er habituiert also. Dann folgt ein neuer Reiz: Steigt die Aufmerksamkeit wieder, muss der Säugling den neuen vom alten Reiz unterscheiden können. So lassen sich Wahrnehmung, Gedächtnis und Kategorien bei Säuglingen prüfen, die noch nicht sprechen können. Zudem gilt die Geschwindigkeit der Habituation als Hinweis auf effiziente Informationsverarbeitung.',
  },
  {
    id: 'x-eimas',
    ch: 'sprache',
    q: 'Erkläre, was Eimas et al. (1971) über die Sprachwahrnehmung von Säuglingen zeigen und mit welcher Methode.',
    points: [
      'Methode: **Saugrate** (hochfrequentes Saugen) als Mass für Interesse; Habituation an einen Laut',
      'Lautwechsel **über die Kategoriengrenze** (ba → pa) → Saugrate steigt wieder',
      'Gleich grosser Wechsel **innerhalb** einer Kategorie → keine Zunahme',
      'Säuglinge nehmen Sprachlaute **kategorial** wahr wie Erwachsene, ohne sie selbst zu produzieren',
    ],
    model:
      'Eimas und Kollegen nutzten die Saugrate: Säuglinge saugen kräftiger, solange ein Laut neu ist, und gewöhnen sich dann daran. Wechselte der Laut über die Kategoriengrenze, etwa von «ba» zu «pa», stieg die Saugrate wieder, bei einem gleich grossen Wechsel innerhalb derselben Kategorie nicht. Säuglinge nehmen Sprachlaute also schon kategorial wahr, lange bevor sie sie selbst aussprechen.',
  },
  {
    id: 'x-piaget-wygotski',
    ch: ['piaget', 'kognition2'],
    q: 'Erkläre den zentralen Unterschied zwischen Piaget und Wygotski und was die Zone der proximalen Entwicklung bedeutet.',
    points: [
      'Piaget: Kind als **aktiver «kleiner Wissenschaftler»**, konstruiert Wissen durch eigenes Handeln; Stufen; soziale Stimulation wenig wichtig',
      'Wygotski: Entwicklung ist **sozial und kulturell** vermittelt (Interaktion, Sprache)',
      'Zone der proximalen Entwicklung: zwischen dem, was das Kind **allein**, und dem, was es **mit Hilfe** schafft',
      '**Scaffolding**: angepasste Hilfe, die schrittweise zurückgenommen wird',
    ],
    model:
      'Piaget sieht das Kind als aktiven Forscher, der sein Wissen durch eigenes Handeln in Stufen aufbaut, wobei soziale Einflüsse wenig Gewicht haben. Wygotski betont dagegen, dass Denken in sozialer Interaktion und über Sprache und Kultur entsteht. Die Zone der proximalen Entwicklung ist der Bereich zwischen dem, was ein Kind allein, und dem, was es mit Unterstützung schafft. Dort setzt gutes Lernen an, mit Hilfe, die nach und nach zurückgenommen wird (Scaffolding).',
  },
  {
    id: 'x-false-belief',
    ch: 'kognition2',
    q: 'Erkläre, warum klassische False-Belief-Aufgaben die Theory of Mind vermutlich unterschätzen und was Setoh, Scott & Baillargeon (2016) zeigen.',
    points: [
      'Theory of Mind: verstehen, dass andere **falsche Überzeugungen** haben können (z. B. Sally-Anne)',
      'Klassische Aufgaben verlangen zusätzlich **Inhibition** des eigenen Wissens und eine **sprachliche Antwort**',
      'Setoh et al.: Mit **reduzierten Anforderungen** (eingeübte Fragen, wenig Inhibition) lösen schon deutlich jüngere Kinder die Aufgabe',
      'Also: Kompetenz ist früher da, als die klassische Aufgabe zeigt',
    ],
    model:
      'Bei der Sally-Anne-Aufgabe muss das Kind verstehen, dass Sally fälschlich glaubt, der Ball sei noch am alten Ort. Die Aufgabe verlangt aber zusätzlich, das eigene Wissen über den richtigen Ort zu unterdrücken und sprachlich zu antworten. Setoh, Scott & Baillargeon reduzierten diese Zusatzanforderungen, und schon Zweieinhalbjährige lösten die Aufgabe. Die Theory of Mind ist also früher angelegt, als klassische Aufgaben vermuten lassen.',
  },
  {
    id: 'x-sorce',
    ch: ['emotionen', 'motorik'],
    q: 'Erkläre, was Sorce et al. (1985) mit der visuellen Klippe über soziale Bezugnahme zeigen.',
    points: [
      'Kleinkind steht an einer **mehrdeutigen** Situation (scheinbarer Abgrund der visuellen Klippe)',
      'Die Mutter zeigt **Freude** oder **Angst** im Gesicht',
      'Bei Freude überqueren viele Kinder die Klippe, bei Angst kaum eines',
      'Kinder **nutzen den Gefühlsausdruck** der Bezugsperson, um unklare Situationen zu bewerten (soziale Bezugnahme)',
    ],
    model:
      'Sorce und Kollegen setzten Kleinkinder an die visuelle Klippe, wo der Abgrund nur scheinbar besteht und die Situation unklar ist. Auf der anderen Seite zeigte die Mutter entweder ein freudiges oder ein ängstliches Gesicht. Bei Freude krabbelten viele hinüber, bei Angst fast keines. Das zeigt soziale Bezugnahme: Kinder lesen den Gefühlsausdruck vertrauter Personen, um mehrdeutige Situationen einzuschätzen.',
  },
  {
    id: 'x-fremde-situation',
    ch: 'bindung',
    q: 'Erkläre, wie Ainsworth mit der Fremden Situation Bindungsqualität erfasst und woran man die Bindungstypen unterscheidet.',
    points: [
      'Standardisierte **Trennungs- und Wiedervereinigungsepisoden** mit Bezugsperson und fremder Person',
      'Entscheidend ist das Verhalten bei der **Wiedervereinigung**',
      'Sicher: sucht Trost, beruhigt sich, spielt weiter; unsicher-vermeidend: **ignoriert**; unsicher-ambivalent: sucht Nähe **und** wehrt ab',
      'Desorganisiert (Main): widersprüchliches, bizarres Verhalten',
    ],
    model:
      'In der Fremden Situation erlebt ein Kleinkind kurze Trennungen von der Bezugsperson und Begegnungen mit einer fremden Person. Am aussagekräftigsten ist die Wiedervereinigung. Sicher gebundene Kinder suchen Trost, lassen sich beruhigen und spielen weiter, unsicher-vermeidende ignorieren die Bezugsperson, unsicher-ambivalente suchen Nähe und wehren sie gleichzeitig ab. Später kam das desorganisierte Muster mit widersprüchlichem Verhalten dazu.',
  },
  {
    id: 'x-vandenboom',
    ch: 'bindung',
    q: 'Erkläre, was die Interventionsstudie von van den Boom (1994) über Feinfühligkeit und Bindung zeigt und warum sie einen kausalen Schluss erlaubt.',
    points: [
      'Feinfühligkeit (Ainsworth): Signale **wahrnehmen, richtig interpretieren, prompt und angemessen** reagieren',
      'Mütter **irritabler** Babys wurden **zufällig** einem Feinfühligkeitstraining oder einer Kontrollgruppe zugeteilt',
      'Trainingsgruppe: **mehr sicher gebundene** Kinder',
      'Randomisiertes **Experiment** → kausal; schwieriges Temperament führt nicht zwangsläufig zu unsicherer Bindung',
    ],
    model:
      'Van den Boom teilte Mütter von besonders irritablen Babys zufällig einem Feinfühligkeitstraining oder einer Kontrollgruppe zu. In der Trainingsgruppe waren später deutlich mehr Kinder sicher gebunden. Weil die Zuteilung zufällig war, lässt sich die Wirkung auf die Feinfühligkeit zurückführen. Zudem zeigt die Studie, dass ein schwieriges Temperament nicht zwangsläufig zu unsicherer Bindung führt.',
  },
  {
    id: 'x-keller',
    ch: 'bindung',
    q: 'Erkläre die kulturvergleichende Kritik an der Bindungstheorie (z. B. Keller) und was sie für die Bewertung von «sicherer Bindung» bedeutet.',
    points: [
      'Bindungstypen sind weltweit zu finden, das **sichere** Muster ist fast überall am häufigsten',
      'Die **Verteilungen** unterscheiden sich aber zwischen Kulturen',
      'Westliche Kulturen fördern eher **Unabhängigkeit**, andere eher **Nähe / Verbundenheit**',
      'Keller: Was «angemessene» Bindung ist, muss evtl. **kulturabhängig** definiert werden',
    ],
    model:
      'Studien finden die Bindungstypen weltweit, und das sichere Muster ist fast überall am häufigsten, doch die Verteilungen unterscheiden sich. Keller kritisiert, dass die Fremde Situation und das Ideal der sicheren Bindung westliche Werte wie Unabhängigkeit widerspiegeln, während andere Kulturen Nähe und Verbundenheit betonen. Was als angemessene Bindung gilt, sollte darum vielleicht im kulturellen Kontext beurteilt werden.',
  },
  {
    id: 'x-bandura',
    ch: 'lernen',
    q: 'Erkläre, was Bandura mit dem Bobo-Doll-Experiment gegen eine rein behavioristische Sicht des Lernens zeigt.',
    points: [
      'Kinder beobachten ein Modell, das eine Puppe **aggressiv** behandelt',
      'Sie ahmen das Verhalten nach, **ohne selbst verstärkt** worden zu sein (Lernen am Modell)',
      'Konsequenzen für das Modell beeinflussen die **Ausführung**, nicht unbedingt die **Aneignung**',
      'Aneignung (Aufmerksamkeit, Behalten) vs. Ausführung (motorische Reproduktion, Motivation)',
    ],
    model:
      'Im Bobo-Doll-Experiment sahen Kinder ein Erwachsenenmodell, das eine Puppe schlug und beschimpfte, und ahmten dieses Verhalten später nach. Sie lernten also, ohne selbst belohnt zu werden, was eine rein behavioristische Sicht nicht erklärt. Ob das Modell belohnt oder bestraft wurde, beeinflusste vor allem, ob die Kinder das Verhalten zeigten, nicht, ob sie es gelernt hatten. Bandura trennt darum Aneignung und Ausführung.',
  },
  {
    id: 'x-sameroff',
    ch: ['einfuehrung', 'kognition2'],
    q: 'Erkläre, was der Befund von Sameroff et al. (1993) über familiäre Risikofaktoren und Intelligenz aussagt.',
    points: [
      'Untersucht wurden mehrere **familiäre Risikofaktoren** (z. B. geringe Bildung oder psychische Probleme der Mutter, geringes Einkommen)',
      'Nicht ein einzelner Faktor ist entscheidend, sondern die **Anzahl**',
      'Risiken wirken **kumulativ**: je mehr, desto tiefer der IQ',
      'Folge für Prävention: auf **Risikohäufung** achten',
    ],
    model:
      'Sameroff und Kollegen untersuchten, wie verschiedene familiäre Risikofaktoren mit der Intelligenz von Kindern zusammenhängen. Kein einzelner Faktor war entscheidend, wohl aber die Anzahl der Risiken: Je mehr zusammenkamen, desto tiefer lag der IQ. Risiken wirken also kumulativ, weshalb Kinder mit vielen gleichzeitigen Belastungen besonders gefährdet sind.',
  },
  {
    id: 'x-bronfenbrenner',
    ch: 'einfuehrung',
    q: 'Erkläre das ökologische Modell von Bronfenbrenner an einem eigenen Beispiel mit mindestens drei Systemen.',
    points: [
      '**Mikrosystem**: direkte Umgebung (Familie, Klasse)',
      '**Mesosystem**: Beziehungen zwischen Mikrosystemen (Elternsprechtag)',
      '**Exosystem**: Bereiche ohne direkten Kontakt, die indirekt wirken (Arbeitsplatz der Eltern)',
      '**Makrosystem**: Kultur, Werte, Gesetze; dazu das **Chronosystem** (Zeit)',
    ],
    model:
      'Bronfenbrenner beschreibt Entwicklung in ineinander verschachtelten Systemen. Für ein Schulkind ist die Familie ein Mikrosystem, der Austausch zwischen Eltern und Lehrperson am Elternsprechtag gehört zum Mesosystem. Der Arbeitsplatz der Eltern ist ein Exosystem: Das Kind ist nicht dort, aber lange Arbeitszeiten prägen seinen Alltag. Kulturelle Werte und Gesetze bilden das Makrosystem, und das Chronosystem bezieht die Zeit und Lebensereignisse ein.',
  },
  {
    id: 'x-casey',
    ch: 'jugend',
    q: 'Erkläre, wie das Modell von Casey et al. (2008) erhöhtes Risikoverhalten im Jugendalter erklärt.',
    points: [
      '**Limbisches Belohnungssystem** reift früh (Pubertät)',
      '**Präfrontaler Kortex** (Kontrolle, Planung) reift erst spät',
      '**Reifungsungleichgewicht** (Dual-Systems): in emotionalen Situationen gewinnt das Belohnungssystem',
      'Besonders in Anwesenheit von **Gleichaltrigen** und bei starker Erregung',
    ],
    model:
      'Casey und Kollegen erklären Risikoverhalten mit einem Reifungsungleichgewicht. Das limbische Belohnungssystem reift schon früh in der Pubertät, der präfrontale Kortex, der Impulse kontrolliert und plant, dagegen erst bis ins junge Erwachsenenalter. In emotional aufgeladenen Situationen, etwa mit Gleichaltrigen, setzt sich deshalb oft das Belohnungssystem durch, obwohl Jugendliche Risiken eigentlich einschätzen können.',
  },
  {
    id: 'x-moffitt',
    ch: ['abweichungen', 'jugend'],
    q: 'Erkläre Moffitts Unterscheidung zweier Gruppen von Delinquenten und warum sie unterschiedliche Prognosen haben.',
    points: [
      '**Jugendzeit-begrenzt**: viele, Delinquenz nur in der Jugend, normative Reaktion auf die **Reifungslücke**',
      '**Lebenslang-persistent**: wenige, Probleme ab früher **Kindheit**, neuropsychologische und familiäre Risiken',
      'Persistente Gruppe hat die **schlechteste Prognose**',
      'Delinquenz im Jugendalter ist darum oft **vorübergehend**',
    ],
    model:
      'Moffitt unterscheidet zwei Gruppen. Die grosse Gruppe der jugendzeit-begrenzten Delinquenten zeigt nur in der Jugend auffälliges Verhalten, etwa als Reaktion auf die Lücke zwischen biologischer Reife und fehlendem Erwachsenenstatus, und hört danach meist auf. Die kleine Gruppe der lebenslang-persistenten zeigt schon in der Kindheit Probleme und hat neuropsychologische sowie familiäre Risiken. Diese Gruppe hat die deutlich schlechtere Prognose.',
  },
  {
    id: 'x-marcia',
    ch: 'selbst',
    q: 'Erkläre Marcias Modell der Identitätsentwicklung und ordne ein eigenes Beispiel einem Stadium zu.',
    points: [
      'Zwei Dimensionen: **Exploration** (Krise) und **Verpflichtung**',
      '**Erarbeitet**: exploriert + verpflichtet; **übernommen**: verpflichtet ohne Exploration',
      '**Moratorium**: exploriert gerade, noch keine Verpflichtung; **diffus**: weder noch',
      'Passendes eigenes Beispiel mit Begründung',
    ],
    model:
      'Marcia ordnet Identität nach zwei Dimensionen: ob jemand Alternativen erkundet hat und ob er sich auf etwas festgelegt hat. Daraus entstehen vier Stadien: erarbeitet (erkundet und festgelegt), übernommen (festgelegt, ohne zu erkunden), Moratorium (erkundet noch, nicht festgelegt) und diffus (weder erkundet noch festgelegt). Wer etwa die Berufspläne der Eltern übernimmt, ohne Alternativen zu prüfen, hat eine übernommene Identität.',
  },
  {
    id: 'x-shavelson',
    ch: 'selbst',
    q: 'Erkläre das hierarchische Selbstkonzeptmodell von Shavelson et al. (1976) und warum das fachspezifische Selbstkonzept für die Schule wichtig ist.',
    points: [
      'Selbstkonzept ist **mehrdimensional** und **hierarchisch** (global → akademisch/nichtakademisch → Fächer → Situationen)',
      'Nach **oben stabiler**, unten veränderlicher',
      'Mit dem Alter **ausdifferenziert**',
      'Das **fachspezifische** Selbstkonzept hängt am engsten mit der Leistung im Fach zusammen',
    ],
    model:
      'Shavelson und Kollegen beschreiben das Selbstkonzept als mehrdimensional und hierarchisch: Oben steht das globale Selbstkonzept, darunter akademische und nicht-akademische Bereiche, dann einzelne Fächer und schliesslich konkrete Situationen. Oben ist es am stabilsten, unten am veränderlichsten, und mit dem Alter differenziert es sich aus. Für die Schule ist das fachspezifische Selbstkonzept wichtig, weil es am engsten mit der Leistung im jeweiligen Fach zusammenhängt.',
  },
  {
    id: 'x-temperament-passung',
    ch: 'emotionen',
    q: 'Erkläre das Temperamentsmodell von Thomas & Chess und das Passungsmodell (goodness of fit).',
    points: [
      'Temperament: früh sichtbare, teils **genetisch** beeinflusste Verhaltensstile',
      'Typen: **einfach**, **schwierig**, **langsam auftauend**; ein Teil der Kinder passt in keinen Typ',
      'Passungsmodell: Probleme entstehen v. a., wenn Temperament und **Umweltanforderungen nicht passen**',
      'Also: nicht das Temperament allein, sondern die **Passung** zählt',
    ],
    model:
      'Thomas & Chess beschrieben Temperament als frühe, teils erbliche Verhaltensstile und unterschieden einfache, schwierige und langsam auftauende Kinder, wobei ein Teil keinem Typ zuzuordnen ist. Das Passungsmodell besagt, dass ein bestimmtes Temperament nicht an sich problematisch ist. Schwierigkeiten entstehen vor allem dann, wenn das Temperament des Kindes und die Erwartungen seiner Umwelt nicht zusammenpassen.',
  },
  {
    id: 'x-gross',
    ch: 'emotionen',
    q: 'Erkläre das Prozessmodell der Emotionsregulation nach Gross mit je einem Beispiel für eine frühe und eine späte Strategie.',
    points: [
      'Regulation kann an verschiedenen Stellen des **Emotionsprozesses** ansetzen',
      'Früh (antezedenzfokussiert): **Situationsauswahl, Situationsmodifikation, Aufmerksamkeitslenkung, kognitive Umbewertung**',
      'Spät: **Reaktionsmodulation** (z. B. Ausdruck unterdrücken), setzt erst nach Entstehen der Emotion an',
      'Passende Beispiele',
    ],
    model:
      'Gross beschreibt, dass man Emotionen an verschiedenen Punkten des Entstehungsprozesses regulieren kann. Früh setzen Situationsauswahl, Situationsmodifikation, Aufmerksamkeitslenkung und Umbewertung an, etwa wenn ein Kind beim Zahnarzt bewusst an die Decke schaut. Spät setzt die Reaktionsmodulation an, wenn die Emotion schon da ist, etwa wenn man die Tränen unterdrückt. Frühe Strategien gelten oft als wirksamer.',
  },
  {
    id: 'x-marshmallow',
    ch: 'emotionen',
    q: 'Erkläre, was Mischel mit dem Marshmallow-Test zeigen wollte und warum die Replikation die Interpretation relativiert.',
    points: [
      'Mischel: **Belohnungsaufschub** im Vorschulalter sagt spätere Erfolge vorher',
      'Aufschub = Teil der **Selbst-/Emotionsregulation**',
      'Grosse Replikation fand **kleinere** Effekte',
      'Nach Kontrolle von **SES, Intelligenz, Umwelt** schrumpft der Zusammenhang deutlich',
    ],
    model:
      'Mischel wollte zeigen, dass die Fähigkeit, eine Belohnung aufzuschieben, als Teil der Selbstregulation spätere Erfolge vorhersagt. Eine grosse Replikation fand jedoch deutlich kleinere Zusammenhänge. Vor allem nach Kontrolle des sozioökonomischen Hintergrunds, der Intelligenz und der häuslichen Anregung blieb wenig übrig, der Test misst also teilweise auch die Lebensumstände des Kindes.',
  },
  {
    id: 'x-anlage-umwelt-entw',
    ch: 'einfuehrung',
    q: 'Erkläre an einem Befund, warum Anlage und Umwelt nicht getrennt wirken, sondern interagieren.',
    points: [
      'Beispiel: Jungen mit **genetischer Disposition** für Aggression waren nur bei **Misshandlung** aggressiver',
      'Die Umwelt beeinflusst, ob sich Gene **auswirken** (Genexpression, Gen-Umwelt-Interaktion)',
      'Gene beeinflussen umgekehrt, welche **Umwelten** man erlebt oder sucht (Anlage-Umwelt-Korrelation)',
    ],
    model:
      'Ein bekannter Befund zeigt, dass Jungen mit einer genetischen Disposition für Aggression nur dann aggressiver wurden, wenn sie misshandelt worden waren. Die Anlage wirkt also nur unter bestimmten Umweltbedingungen, die Umwelt beeinflusst die Genexpression. Umgekehrt prägen Gene, welche Umwelten ein Kind auslöst oder aufsucht. Deshalb lässt sich die Frage «Anlage oder Umwelt?» nicht mit einem Entweder-oder beantworten.',
  },
  {
    id: 'x-zimmerman',
    ch: 'selbst',
    q: 'Erkläre, was Zimmerman et al. (1997) über Verläufe des Selbstwerts im Jugendalter zeigen und was daraus für Interventionen folgt.',
    points: [
      'Es gibt verschiedene **Verlaufsgruppen** des Selbstwerts, nicht einen einheitlichen Verlauf',
      'Die Gruppe mit **anfangs hohem, dann stark fallendem** Selbstwert hatte die ungünstigsten Werte (Alkohol, Devianz)',
      'Selbstwert wird über die Jugend **stabiler**',
      'Darum sind **späte Kindheit / frühe Jugend** gute Interventionszeitpunkte',
    ],
    model:
      'Zimmerman und Kollegen fanden, dass der Selbstwert im Jugendalter nicht bei allen gleich verläuft, sondern in mehreren Verlaufsgruppen. Am ungünstigsten entwickelte sich die Gruppe, deren anfangs hoher Selbstwert stark absank: Sie zeigte am meisten Alkoholkonsum und Devianz. Weil der Selbstwert im Laufe der Jugend stabiler wird, lohnt es sich, früh, also in der späten Kindheit oder frühen Jugend, einzugreifen.',
  },
];
