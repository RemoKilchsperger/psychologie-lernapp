import type { Chapter } from '../model';

export const kap3: Chapter = {
  id: 'lernen',
  nr: 3,
  short: 'Lernen',
  title: 'Lernen',
  date: '08.10.',
  folien: 'Fol. 18–24',
  lohaus: '2.3 (Lerntheorien) · 3.4 (Habituations-Dishabituationsparadigma S. 63/64; verzögerte Nachahmung S. 66) · 9.1',
  color: '#1baf7a',
  kern: [
    'Lernen findet **ab Geburt** statt: Habituation, klassisches und operantes Konditionieren, Beobachtungslernen.',
    'Das **Habituations-Dishabituations-Paradigma** ist die zentrale Methode der Säuglingsforschung.',
    '**Positiv/negativ** = etwas kommt hinzu / wird weggenommen. **Verstärkung** erhöht, **Bestrafung** senkt die Verhaltenswahrscheinlichkeit.',
    'Imitation ist früh vorhanden; mit 1;6 werden sogar **Absichten** nachgeahmt. Bandura: Aneignung ≠ Ausführung.',
  ],
  sections: [
    {
      id: 'habituation',
      title: 'Habituation',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Habituation',
              text: 'Abnahme der Reaktion bei wiederholter gleichartiger Stimulation → zeigt, dass Lernen stattgefunden hat. Die Geschwindigkeit gilt als Indikator für die Effektivität der Informationsverarbeitung. (Fol. 18)',
            },
            {
              term: 'Dishabituation',
              text: 'Wiederanstieg der Reaktion (Orientierungsreaktion) bei einem neuen Reiz → der Säugling unterscheidet die Reize. (Fol. 19)',
            },
          ],
        },
        {
          t: 'steps',
          items: [
            { title: 'Habituationsphase', text: 'Ein Reiz wird so lange dargeboten, bis die Reaktion abnimmt (Habituation).' },
            { title: 'Testphase', text: 'Ein neuer Reiz wird gezeigt.' },
            { title: 'Auswertung', text: 'Nimmt die Reaktion wieder zu (Orientierungsreaktion) → Dishabituation → Reize werden unterschieden.' },
          ],
        },
        {
          t: 'p',
          text: '**Indikatoren:** Blickdauer, Herzfrequenz (sinkt bei Orientierung). (Fol. 19)',
        },
        { t: 'figure', fig: 'habituation' },
        {
          t: 'compare',
          items: [
            { title: 'Präferenz für Neues', text: 'Testphase **direkt** nach der Habituation → **Kurzzeitgedächtnis**' },
            { title: 'Präferenz für Vertrautes', text: '**Spätere** Testphase → **Langzeitgedächtnis**' },
          ],
        },
        {
          t: 'callout',
          tone: 'notiz',
          text: 'Kinder bevorzugen meist das Neue; mit zeitlicher Verzögerung wird das Vertraute präferiert. (Fol. 20; Notiz)',
        },
        {
          t: 'p',
          text: '**Schon pränatal:** Habituation ist bei Föten ab ca. **28 Wochen** nachweisbar. Wer **schneller habituiert**, zeigt später im Mittel **höhere intellektuelle Leistungen**. (Zus. Levin)',
        },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'FAQ zur Prüfung: Begriffe beim Lernen',
          text: [
            '**Dishabituation ≠ Orientierungsreaktion:** Die Orientierungsreaktion (längeres Hinschauen, sinkende Herzrate) **zeigt an**, dass Dishabituation stattgefunden hat.',
            '**Operantes Konditionieren = instrumentelles Lernen**; es beruht auf Kontingenzlernen.',
            '**Beobachtungslernen = Nachahmung = Modelllernen.**',
            '**Kontingenz ≠ Kausalität:** Für Kontingenzlernen reicht es, einen Zusammenhang (z. B. gleichzeitiges Auftreten) zu erkennen – kausales Denken ist nicht nötig.',
            'Massgebend sind die Definitionen im Lohaus Kap. 9.1. (Zus. Levin)',
          ],
        },
      ],
    },
    {
      id: 'klassisch',
      title: 'Klassisches Konditionieren (Pawlow)',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Vorher', text: 'Unkonditionierter Reiz (Brust/Flasche) → unkonditionierte Reaktion (Saugen)' },
            { title: 'Kopplung', text: 'Neutraler Reiz (Glockenton) wird wiederholt zusammen mit dem unkonditionierten Reiz dargeboten' },
            { title: 'Nachher', text: 'Glockenton = konditionierter Reiz → löst die konditionierte Reaktion (Saugen) aus' },
          ],
        },
        {
          t: 'p',
          text: '**Generalisierung** auf ähnliche Reize und **Diskrimination** sind möglich. (Fol. 20)',
        },
      ],
    },
    {
      id: 'operant',
      title: 'Operantes Konditionieren',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Operantes Konditionieren',
              text: '(Instrumentelles Lernen) Erlernen der Kontingenz zwischen eigenem (zunächst eher zufälligem) Verhalten und dessen Folgen. (Fol. 20–21)',
            },
            {
              term: 'Kontingenzlernen',
              text: 'Säuglinge lernen in Minuten den Zusammenhang zwischen Strampeln und einem Mobile; frühes Kontingenzlernen korreliert mit Intelligenz im Kindergartenalter. (Fol. 21)',
            },
            {
              term: 'Assoziationslernen',
              text: 'Säuglinge erkennen **Zusammenhänge zwischen Reizen** (umweltbasierte Kontingenz), z. B. auf welcher Bildschirmseite der nächste Reiz erscheint. Abgrenzung: Kontingenzlernen = Zusammenhang zwischen **eigenem Verhalten** und Konsequenz. (Zus. Levin; LB Kap. 9.1)',
            },
            {
              term: 'Erwartungs-Induktions-Paradigma',
              text: 'Methode für Assoziationslernen: Reize erscheinen in einer **regelhaften Folge** (links – rechts – links …). Blickt der Säugling **vor** dem nächsten Reiz an die richtige Stelle (antizipierender Blick), hat er die Regel erkannt. Nicht verwechseln mit dem Erwartungs-**Enttäuschungs**-Paradigma (unmögliches Ereignis wird länger angeschaut). (Zus. Levin; LB Kap. 3.4)',
            },
          ],
        },
        {
          t: 'list',
          items: [
            'Je **jünger** das Kind, desto näher müssen Verhalten und Konsequenz **räumlich und zeitlich** beieinander liegen. (Fol. 20)',
            'Verstärkung → Verhalten **häufiger**; Bestrafung → Verhalten **seltener**. Ob etwas verstärkt oder bestraft, sieht man erst an der **Veränderung der Verhaltenswahrscheinlichkeit**. (Fol. 21; Notiz)',
          ],
        },
        { t: 'widget', w: 'verstaerkung' },
        {
          t: 'p',
          text: '**Verstärkerformen** (Fol. 21): kontinuierlich – intermittierend; primär – sekundär (z. B. Geld: nicht selbst belohnend, aber man kann Belohnendes kaufen); intern – extern; direkt – indirekt; positiv – negativ.',
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Beispiele aus der Vorlesung (Notiz)',
          text: [
            'Vermeidung einer Angstsituation beendet die Angst → **negative Verstärkung** → die Angst bleibt bestehen (z. B. Höhenangst).',
            'Nur bestrafen lehrt **kein erwünschtes Verhalten**.',
            'Bestrafung kann bei Kindern mit wenig Aufmerksamkeit als **positive Verstärkung** wirken (Zuwendung).',
          ],
        },
      ],
    },
    {
      id: 'beobachtung',
      title: 'Beobachtungs- und Nachahmungslernen',
      blocks: [
        {
          t: 'table',
          caption: 'Imitation im Entwicklungsverlauf (Fol. 22–23). Notation 0;6 = 0 Jahre, 6 Monate (Notiz)',
          head: ['Alter', 'Befund'],
          rows: [
            ['**2 Wochen**', 'Neugeborene strecken häufiger die Zunge heraus, wenn ein Erwachsener es vormacht'],
            ['**0;6–0;9**', 'Neuartige Handlungen werden noch nach 24 h nachgeahmt (Paradigma der **verzögerten Nachahmung**)'],
            ['**1;3**', 'Imitation von im Fernsehen gesehenen Handlungen'],
            ['**12–18 Monate**', '1–2 neue Verhaltensweisen pro Tag'],
            ['**1;6**', 'Nachahmung von **Absichten**'],
          ],
        },
        {
          t: 'study',
          title: 'Nachahmung von Absichten (Hantel-Versuch)',
          age: '1;6',
          method: 'Ein Erwachsener versucht erfolglos, eine Hantel auseinanderzuziehen. Kontrollbedingung: eine mechanische Vorrichtung macht dieselbe Bewegung.',
          result: 'Die Kinder ziehen die Hantel erfolgreich auseinander. Bei der mechanischen Vorrichtung kaum.',
          takeaway: 'Kinder imitieren die **Absicht**, nicht die Handlung – und schreiben Absichten nur Menschen zu. (Fol. 23)',
        },
        {
          t: 'p',
          text: '**Banduras soziale Lerntheorie:** Lernen aus den Erfahrungen anderer. (Fol. 22)',
        },
        { t: 'figure', fig: 'bandura' },
        {
          t: 'study',
          title: 'Bobo-Doll-Experiment',
          source: 'Bandura',
          age: 'Vorschulkinder',
          method: 'Kinder beobachten ein Modell, das sich aggressiv gegenüber einer Puppe verhält. Das Modell wird belohnt, bestraft oder erfährt keine Konsequenz.',
          result: 'Modell belohnt → Kinder aggressiver; bestraft → weniger aggressiv; keine Konsequenz → ähnlich aggressiv wie «belohnt». Mädchen insgesamt weniger aggressiv. **Zweiter Teil:** Wurde fürs Nachahmen eine Belohnung versprochen, zeigten **fast alle** Kinder das Verhalten; der Geschlechtsunterschied wurde viel kleiner.',
          takeaway: '**Aneignung ≠ Ausführung:** Gelernt haben alle Kinder; ob sie das Verhalten zeigen, hängt von beobachteten Konsequenzen und Anreizen ab (Motivation). (Fol. 23; LB S. 24–25)',
        },
        {
          t: 'steps',
          items: [
            { title: 'Aufmerksamkeit', text: 'Aneignung: auf das Modell achten' },
            { title: 'Behalten', text: 'Aneignung: das Beobachtete speichern' },
            { title: 'Motorische Reproduktion', text: 'Ausführung: das Verhalten motorisch umsetzen können (Einjähriges sieht Geschwister Velo fahren, kann es noch nicht)' },
            { title: 'Motivation', text: 'Ausführung: v. a. durch stellvertretende und eigene Verstärkung' },
          ],
        },
      ],
    },
    {
      id: 'glossar',
      title: 'Prüfungsbegriffe aus dem Glossar',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          text: 'Alle Begriffe aus dem «Glossar zu Lernen», die oben noch nicht als Karteikarte vorkommen («Habituations-Dishabituations-Paradigma» steht im Kapitel Motorik & Sensorik).',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Orientierungsreaktion',
              text: 'Aufmerksamkeitsreaktion auf einen neuen Reiz: längere Blickdauer, **Herzfrequenz sinkt** (z. B. von ca. 140 auf 125 bpm). Zeigt im Habituationsparadigma die Dishabituation an. (F. 4–6; LB S. 63–64)',
            },
            {
              term: 'Klassisches Konditionieren',
              text: 'Lernen durch Kopplung (Pawlow): Ein neutraler Reiz wird wiederholt mit einem **unkonditionierten Reiz** gepaart, bis er allein die Reaktion auslöst. Setzt eine **bestehende Reiz-Reaktions-Verbindung** voraus. (F. 8; LB S. 20–21)',
            },
            { term: 'Unkonditionierter Reiz (UCS)', text: 'Reiz, der **ohne Lernen** eine Reaktion auslöst (Brust/Flasche → Saugen). (F. 8)' },
            { term: 'Unkonditionierte Reaktion (UCR)', text: 'Angeborene, ungelernte Reaktion auf den unkonditionierten Reiz (Saugen auf Brust/Flasche). (F. 8)' },
            { term: 'Konditionierter Reiz (CS)', text: 'Ursprünglich neutraler Reiz (Glockenton), der nach wiederholter Kopplung mit dem UCS allein die Reaktion auslöst. (F. 8)' },
            { term: 'Konditionierte Reaktion (CR)', text: 'Gelernte Reaktion auf den konditionierten Reiz (Saugen beim Glockenton). (F. 8)' },
            {
              term: 'Positive Verstärkung (positive Belohnung)',
              text: 'Etwas **Angenehmes wird hinzugefügt** → Verhalten wird **häufiger** (Schokolade nach Quengeln an der Kasse). (F. 13; LB S. 23)',
            },
            {
              term: 'Negative Verstärkung (negative Belohnung)',
              text: 'Etwas **Unangenehmes wird weggenommen/hört auf** → Verhalten wird **häufiger** (Kind räumt auf, damit das Schimpfen aufhört; Vermeidung beendet Angst). Keine Bestrafung! (F. 13; LB S. 23)',
            },
            { term: 'Positive Bestrafung', text: 'Etwas **Unangenehmes wird hinzugefügt** → Verhalten wird **seltener**. (F. 13)' },
            { term: 'Negative Bestrafung', text: 'Etwas **Angenehmes wird weggenommen** → Verhalten wird **seltener** (z. B. Fernsehverbot). (F. 13)' },
            {
              term: 'Kontinuierliche vs. intermittierende Verstärkung',
              text: 'Verstärkung **nach jedem** vs. nur **gelegentlichem** Auftreten des Verhaltens. Intermittierende Verstärkung erzeugt besonders **löschungsresistentes** Verhalten (Kind quengelt weiter, weil Eltern manchmal nachgeben). (F. 12; LB S. 21–22)',
            },
            { term: 'Primäre vs. sekundäre Verstärker', text: '**Primär** = unmittelbar wirksam (Süssigkeiten, Lob); **sekundär** = stellvertretend, erst über Eintausch wirksam (Geld, Token – Geld ist selbst nicht belohnend). (F. 12)' },
            { term: 'Interne vs. externe Verstärkung', text: '**Intern** = Selbstverstärkung (stolz auf sich sein); **extern** = Verstärkung von aussen (Lob der Eltern). (F. 12)' },
            {
              term: 'Direkte vs. indirekte Verstärkung',
              text: '**Direkt** = man wird selbst verstärkt; **indirekt (stellvertretend)** = man beobachtet, wie andere verstärkt werden → Brücke zum Beobachtungslernen. (F. 12)',
            },
            { term: 'Löschung (Extinktion)', text: 'Verhalten nimmt ab, weil die Verstärkung **lange ausbleibt**. Bestrafung ist keine Löschung – bestraftes Verhalten kann unbeobachtet weiter auftreten. (F. 9; LB S. 23)' },
            {
              term: 'Nachahmung (Imitation)',
              text: 'Übernahme eines beobachteten Verhaltens. Schon Neugeborene (2 Wochen) strecken die Zunge heraus, wenn ein Erwachsener es vormacht; mit 1;6 werden sogar **Absichten** nachgeahmt. (F. 15, 17)',
            },
            {
              term: 'Beobachtungslernen (Modelllernen)',
              text: 'Lernen aus den Erfahrungen anderer (Bandura, soziale Lerntheorie): **Aneignung** (Aufmerksamkeit, Behalten) und **Ausführung** (motorische Reproduktion, Motivation). Aneignung ≠ Ausführung (Bobo-Doll). (F. 14; LB S. 24–25)',
            },
            {
              term: 'Paradigma der verzögerten Nachahmung',
              text: 'Modellhandlung → **Pause** → Kind darf die Handlung ausführen. Gelingt es, wurde sie gespeichert; die Länge der Pause misst die Gedächtnisdauer. Braucht Motorik, daher ab ca. 6 Monaten (Barr et al., 1996). (F. 15; LB S. 66)',
            },
          ],
        },
      ],
    },
  ],
};
