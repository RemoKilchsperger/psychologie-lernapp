import type { Chapter } from '../model';

/**
 * Gedächtnis Teil 1 (F. 1–27; Anderson 2013, Kap. 6–7).
 * Quelle: KogPsy_Gedaechtnis-Teil1_Zusammenfassung.pdf (5 S., Abb. 1–6 → hier Abb. 41–46).
 */
export const kap5: Chapter = {
  id: 'gedaechtnis',
  nr: 5,
  short: 'Gedächtnis',
  title: 'Gedächtnis (Teil 1 + Ergänzungen)',
  pages: 'Gedächtnis S. 1–5',
  lit: 'Foliensatz «Gedächtnis» F. 1–27; Lehrbuch Anderson (2013) Kap. 6–7',
  color: '#059669',
  kern: [
    '**Gedächtnis** = zeitlich überdauerndes Fortbestehen aufgenommener Information; Funktionen: **Speichern, Abrufen, Verarbeiten**. (F. 2)',
    'Historisch: **einheitliches** Gedächtnis (Ebbinghaus, 1885) → **primäres/sekundäres** Gedächtnis (James, 1890) → **Mehrspeichermodell** (Atkinson & Shiffrin, 1968). (F. 3)',
    '**Mehrspeichermodell:** sensorisches Gedächtnis (**Zerfall**) → Aufmerksamkeit → **KZG** (**Displacement**, Erhalt durch **Wiederholen**) ⇄ **LZG** (**Interferenz?**). (F. 4)',
    '**Sperling (1960):** Das sensorische Gedächtnis hält kurz **viel mehr** als berichtet werden kann (**Teilbericht 76 %** vs. **Ganzbericht 36 %**), aber nur ca. **1 s**. (F. 5–8)',
    '**KZG:** Kapazität **7 ± 2 Chunks** (Miller, 1956), Dauer max. **15–20 s**. **Chunking** fasst Elemente dank Vorwissen zu Einheiten zusammen (Schach, «FBI CIA IBM MTV»). (F. 9–15)',
    '**Serielle Positionskurve:** **Primacy** (LZG) und **Recency** (KZG); **verzögerter Abruf** löscht nur Recency → spricht für **getrennte Speicher**. (F. 16–17)',
    '**«Reines» Wiederholen** hinterlässt Spuren (**Ersparnis**, Ebbinghaus), verbessert das **freie Erinnern** aber kaum (**Glenberg et al., 1977**). (F. 18–19)',
    '**Verarbeitungstiefe:** **Bedeutungsbezogene** Verarbeitung → besseres Gedächtnis als Verarbeitung nach **Erscheinung** (Craik & Lockhart, 1972; **Craik & Tulving, 1975**). (F. 20–27)',
    'Ergänzt aus dem Vorjahr: **Arbeitsgedächtnis** (Baddeley & Hitch), **Passung** von Lernen und Abruf, **Vergessen** durch Interferenz, **Blitzlichterinnerungen** und **Falschinformation** (Loftus). (Zus. Levin)',
  ],
  sections: [
    {
      id: 'definition',
      title: 'Definition und Geschichte',
      blocks: [
        {
          t: 'callout',
          tone: 'merke',
          text: '**Cicero:** «**Aller Dinge Hort ist das Gedächtnis**» – alles Wissen und Können hängt vom Gedächtnis ab. (F. 2)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Gedächtnis',
              text: '**Zeitlich überdauerndes Fortbestehen** aufgenommener Information. Drei Grundfunktionen: **Speichern (Enkodierung)**, **Abrufen**, **Verarbeiten** (z. B. im Arbeitsgedächtnis). (F. 2)',
            },
            {
              term: 'Anterograde Amnesie',
              text: 'Unfähigkeit, **neue** Erinnerungen zu bilden; die «**Wahrnehmung der Vergangenheit**», die das Gedächtnis ermöglicht, fehlt. (LB S. 117–118)',
            },
          ],
        },
        {
          t: 'table',
          head: ['Forscher', 'Modell', 'Kerngedanke'],
          rows: [
            ['**Ebbinghaus (1885)**', '«**einheitliches**» Gedächtnis', 'erste Experimente, **an sich selbst**, mit **sinnlosen Silben**; keine getrennten Speicher'],
            [
              '**James (1890)**',
              '**Zwei-Speicher-Modell**',
              '**primäres** (gerade erlebte Gegenwart, mühelos verfügbar) vs. **sekundäres** Gedächtnis (echte Vergangenheit, Abruf anstrengend) ≈ heutiges **KZG/LZG**',
            ],
            [
              '**Atkinson & Shiffrin (1968)**',
              '**Drei-Speicher-** bzw. **Mehrspeichermodell**',
              'sensorisches Gedächtnis (Ultrakurzzeit), KZG, LZG; **systematischste Ausarbeitung** der KZG-Theorie (LB S. 119)',
            ],
          ],
          caption: 'Geschichte der Gedächtnismodelle (F. 3)',
        },
        {
          t: 'p',
          text: '**Gehirn (Lehrbuch):** **Präfrontale Regionen** sind an **Bildung und Abruf** beteiligt, **Hippocampus/Temporallappen** am **dauerhaften Speichern**. (LB S. 117–118)',
        },
        { t: 'widget', w: 'hirn-gedaechtnis' },
      ],
    },
    {
      id: 'mehrspeicher',
      title: 'Mehrspeichermodell (Atkinson & Shiffrin, 1968)',
      blocks: [
        { t: 'widget', w: 'mehrspeicher' },
        { t: 'figure', fig: 'mehrspeicher' },
        {
          t: 'steps',
          items: [
            { title: '(Externer) Input → sensorisches Gedächtnis', text: 'Ultrakurzzeit-Speicher; **Verlust durch Zerfall**. (F. 4)' },
            {
              title: 'Aufmerksamkeit → Kurzzeitgedächtnis (KZG)',
              text: 'Nur was **Aufmerksamkeit** erhält, gelangt ins KZG. **Verlust durch Displacement** (Verdrängung durch neue Information bei begrenzter Kapazität). **Wiederholen** hält Information im KZG. (F. 4)',
            },
            {
              title: 'Speicherung KZG → LZG, Abruf LZG → KZG',
              text: 'Information muss im KZG **memoriert** werden, um ins LZG zu gelangen; **je öfter memoriert, desto wahrscheinlicher die Übertragung** (**Rundus, 1971**). (F. 4; LB S. 119–120)',
            },
            { title: 'Langzeitgedächtnis (LZG)', text: '**Verlust durch Interferenz?** – mit Fragezeichen, d. h. **umstritten**. (F. 4)' },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Displacement (Verdrängung)',
              text: 'Verlust im **KZG**: Neue Information **verdrängt** alte, weil die **Kapazität begrenzt** ist. (F. 4)',
            },
            {
              term: 'Zerfall vs. Interferenz',
              text: '**Zerfall:** Spur verblasst mit der Zeit. **Interferenz:** andere Information stört. Ob scheinbarer Zerfall eigentlich Interferenz ist, war **lange umstritten**. (LB S. 142–145)',
            },
          ],
        },
        { t: 'widget', w: 'speicher-sort' },
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Kritik',
          text: 'Die ursprüngliche Fassung gilt heute als «**kaum noch akzeptiert**»; wichtigster Einwand ist die **Verarbeitungstiefe** (→ Abschnitt «Verarbeitungstiefe»). (LB S. 119, 121)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Verlustarten nicht vertauschen: **sensorisch = Zerfall**, **KZG = Displacement (Verdrängung)**, **LZG = Interferenz** (mit «?»).',
        },
      ],
    },
    {
      id: 'sensorisch',
      title: 'Sensorisches Gedächtnis (Sperling, 1960)',
      blocks: [
        {
          t: 'study',
          title: 'Ganzbericht vs. Teilbericht',
          source: 'Sperling (1960) (F. 5–8; LB S. 118)',
          method:
            'Kurz gezeigte **Matrix aus 12 Buchstaben** (3 Reihen à 4; im Original ca. **50 ms**). **Ganzbericht:** alle gesehenen Buchstaben nennen. **Teilbericht:** Nach dem Verschwinden zeigt ein **Ton (hoch / mittel / tief)**, welche **Reihe** zu nennen ist.',
          result: '**Ganzbericht 36 %** richtig (4,32 von 12). **Teilbericht 76 %** richtig (3,04 von 4 pro Reihe). Je später der Ton, desto weniger verfügbar (≈ **82 % bei 0 s → ≈ 40 % bei 1 s**).',
          takeaway: 'Es wird **vieles wahrgenommen**, aber nur **weniges durch Aufmerksamkeit** für das spätere Erinnern ausgewählt; der Inhalt **zerfällt in ca. 1 s**.',
        },
        { t: 'widget', w: 'sperling' },
        {
          t: 'defs',
          items: [
            {
              term: 'Ganzberichtsverfahren (whole report)',
              text: 'Alle gesehenen Buchstaben nennen → **36 %** (4,32 von 12). Personen berichten, **mehr gesehen** zu haben, es aber **beim Nennen vergessen** zu haben. (F. 5, 7)',
            },
            {
              term: 'Teilberichtsverfahren (partial report)',
              text: 'Ein **Ton nach dem Verschwinden** zeigt, welche Reihe zu nennen ist → **76 %** (3,04 von 4). Da die Reihe **vorher unbekannt** ist, müssen kurzzeitig **fast alle Buchstaben verfügbar** gewesen sein. (F. 6–7)',
            },
            {
              term: 'Ikonisches / echoisches Gedächtnis',
              text: 'Sensorisches Gedächtnis **visuell** (ikonisch) bzw. **auditiv** (echoisch, bis ca. **10 s**). (LB S. 118–119)',
            },
          ],
        },
        {
          t: 'formula',
          name: 'Hochrechnung der verfügbaren Buchstaben aus dem Teilbericht',
          formula: 'N_verfügbar ≈ n_Reihe · R = 3,04 · 3 ≈ 9 von 12',
          legend: [
            'n_Reihe: korrekt berichtete Buchstaben pro abgefragter Reihe',
            'R: Anzahl Reihen (3)',
            'Gilt, weil jede Reihe gleich gut berichtet werden kann; ≈ doppelt so viel wie im Ganzbericht (4,32).',
          ],
          source: 'F. 7',
        },
        { t: 'figure', fig: 'sperling' },
        {
          t: 'list',
          title: 'Dauer (F. 8; LB S. 118–119)',
          items: [
            'Je **später der Ton**, desto weniger verfügbar; nach ca. **1 s** ist der Teilbericht **kaum besser als der Ganzbericht** → **schneller Zerfall**.',
            'Lehrbuch: bei **dunklem Feld** nach der Darbietung bis ca. **5 s**; folgt direkt ein neues Muster, wird der Inhalt **überschrieben** (**Maskierung**).',
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: [
            'Die **76 %** gelten **pro Reihe**, nicht für alle 12 Buchstaben – hochgerechnet ≈ **9 von 12** verfügbar.',
            'Der Teilbericht-Vorteil verschwindet nach ca. **1 s** – **nicht** nach 15–20 s (das ist die **KZG**-Dauer).',
          ],
        },
      ],
    },
    {
      id: 'kzg',
      title: 'Kurzzeitgedächtnis und Chunking',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'KZG-Kapazität und -Dauer',
              text: 'Kapazität **7 ± 2 «Chunks»** (**Miller, 1956**); Dauer max. ca. **15–20 s** ohne Wiederholen. (F. 9)',
            },
            {
              term: 'Chunk',
              text: '**Bedeutungstragende Einheit.** Die Grenze betrifft die **Zahl der Einheiten**, nicht die Zahl einzelner Zeichen. (F. 9)',
            },
            {
              term: 'Chunking (Bündelung)',
              text: '**Vorwissen** fasst Elemente zu **bedeutungsvollen Einheiten** zusammen. **Kehrseite:** Vorwissen kann Information auch **falsch kodieren** (an bekannte Muster angleichen). (F. 11)',
            },
            {
              term: 'Zahlenspanne',
              text: 'Reihen mit **4–11 Ziffern** direkt wiedergeben; die **längste fehlerfreie Reihe** ist die eigene Spanne. Meist **7–8 Ziffern**. **Zufällige** Ziffern verhindern Chunking. (F. 10; LB S. 120)',
            },
          ],
        },
        { t: 'widget', w: 'zahlenspanne' },
        {
          t: 'list',
          title: 'Weitere Schätzungen',
          items: [
            'Andere (z. B. **Broadbent, 1975**) halten die KZG-Kapazität für **geringer als die Gedächtnisspanne**. (LB S. 120)',
            '[Web] **Cowan** schätzt die Kapazität auf ca. **4 Chunks**; **Peterson & Peterson (1959):** ohne Wiederholen nach **18 s** weniger als **10 %** erinnert.',
          ],
        },
        {
          t: 'study',
          title: 'Schachstellungen nachbauen',
          source: 'Chase & Simon (1973) (F. 12)',
          method: '**Profis** und **Anfänger** sehen kurz eine Schachstellung und bauen sie nach – **echte** Spielstellungen vs. **Zufallsstellungen**.',
          result: 'Echte Stellungen: Profis viel besser (1. Durchgang ≈ **15 vs. 5** Figuren). Zufallsstellungen: **kein Vorteil** (beide ≈ **2**).',
          takeaway: 'Der Vorteil beruht auf **Chunks** (Vorwissen über typische Muster), **nicht auf einem besseren Gedächtnis**.',
        },
        { t: 'widget', w: 'chase-simon' },
        { t: 'figure', fig: 'chase-simon' },
        {
          t: 'table',
          head: ['Viele Einheiten', 'Wenige Chunks', 'Folie'],
          rows: [
            ['12 Einzelbuchstaben', '«**FBI CIA IBM MTV**» = **4 Chunks**', 'F. 13'],
            ['«G D C E I A H B F»', '«**A B C D E F G H I**» = praktisch **1 Chunk**', 'F. 14'],
            ['12 unverbundene Wörter', 'ein **Satz** («Als ich durch den dunklen Wald lief, kreuzte ein Hase meinen Weg»)', 'F. 15'],
          ],
          caption: 'Chunking-Beispiele: Entscheidend für das KZG ist die Zahl der Einheiten, nicht die Menge an (detaillierter) Information (F. 15).',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: [
            '**7 ± 2** bezieht sich auf **Chunks**, nicht auf Zeichen.',
            'Schachexperten haben **kein generell besseres Gedächtnis**: bei Zufallsstellungen **kein Vorteil**.',
          ],
        },
      ],
    },
    {
      id: 'lzg',
      title: 'LZG: serielle Positionskurve',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Freie Abfrage (free recall)',
              text: 'Eine Liste (z. B. **10 Wörter**) lernen und danach **in beliebiger Reihenfolge** erinnern. (F. 16)',
            },
            {
              term: 'Primacy-Effekt (Primäreffekt)',
              text: '**Erste** Items werden besser erinnert → **öfter wiederholt**, im **LZG**. (F. 17)',
            },
            {
              term: 'Recency-Effekt (Rezenzeffekt)',
              text: '**Letzte** Items werden besser erinnert → beim Abruf **noch im KZG**. (F. 17)',
            },
          ],
        },
        { t: 'widget', w: 'serielle-position' },
        { t: 'figure', fig: 'serielle-position' },
        {
          t: 'compare',
          items: [
            { title: 'Unmittelbare Wiedergabe (immediate)', text: '**Beide** Effekte → **U-Form**. (F. 17)' },
            { title: 'Verzögerte Wiedergabe (delay)', text: '**Nur Primacy** – der Recency-Effekt verschwindet. (F. 17)' },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: '**Deutung:** Die Verzögerung betrifft **nur das Ende** der Kurve → **zwei getrennte Speicher** (Dichotomie KZG – LZG). (F. 17)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: '**Primacy = LZG**, **Recency = KZG**; eine Verzögerung zerstört **nur den Recency-Effekt**.',
        },
      ],
    },
    {
      id: 'wiederholung',
      title: 'LZG: «reine» Wiederholung',
      blocks: [
        {
          t: 'study',
          title: 'Sinnlose Silben und Ersparnis',
          source: 'Ebbinghaus (1850–1909) (F. 18)',
          method:
            'Material **sinnlose Silben** (z. B. JIH, BAZ, FUB), möglichst frei von Bedeutung und Vorwissen. **Ersparnismethode:** gemessen wird, wie viel **weniger Zeit/Wiederholungen** beim **erneuten Lernen** nötig sind.',
          result: 'Je öfter die Liste am **1. Tag** wiederholt wurde (**8 → 64**), desto weniger Zeit zum Wiedererlernen am **2. Tag** (≈ **20 → 7 min**).',
          takeaway: 'Wiederholen hinterlässt **messbare Spuren** – auch ohne freien Abruf.',
        },
        { t: 'figure', fig: 'ebbinghaus' },
        {
          t: 'study',
          title: 'Wort als «Zeitfüller»',
          source: 'Glenberg, Smith & Green (1977) (F. 19; LB S. 121)',
          method: 'Eine **Zahl einprägen**, dabei ein **Wort 2, 6 oder 18 s wiederholen** (das Wort ist scheinbar nur Zeitfüller). Danach **überraschender Worttest**.',
          result: 'Freies Erinnern **11 %, 7 %, 13 %** → **kein Unterschied** zwischen den Bedingungen. Die **Wiedererkennung** verbesserte sich durch Wiederholen **sehr wohl**. (LB S. 121)',
          takeaway: 'Widerspricht der Annahme des Mehrspeichermodells, dass **Wiederholen im KZG automatisch ins LZG überträgt**.',
        },
        { t: 'widget', w: 'wiederholung' },
        {
          t: 'callout',
          tone: 'achtung',
          text: '**Ebbinghaus vs. Glenberg:** Wiederholen zeigt Wirkung bei **Ersparnis** bzw. **Wiedererkennung**, aber **kaum beim freien Erinnern**.',
        },
      ],
    },
    {
      id: 'tiefe',
      title: 'LZG: Enkodierung und Verarbeitungstiefe',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Verarbeitungstiefe (levels of processing)',
              text: '**Craik & Lockhart (1972):** Entscheidend ist **nicht die Dauer** des Memorierens, sondern **wie tief und bedeutungshaltig** verarbeitet wird; Information kann auch **direkt ins LZG** gelangen. (LB S. 121)',
            },
            {
              term: 'Beiläufiges Lernen (incidental learning)',
              text: 'Die Personen wissen beim Lernen **nicht**, dass später abgefragt wird; der Abruf ist **überraschend** – so wirkt nur die **Art der Verarbeitung**. (F. 20–25)',
            },
          ],
        },
        { t: 'widget', w: 'verarbeitungstiefe' },
        {
          t: 'compare',
          items: [
            {
              title: 'Aufgabe 1: GROSS oder klein?',
              sub: 'flache Verarbeitung',
              bullets: ['nur **Erscheinung**', '**wenige** Wörter erinnert'],
            },
            {
              title: 'Aufgabe 2: lebend oder nicht-lebend?',
              sub: 'tiefe (semantische) Verarbeitung',
              bullets: ['**Bedeutung**', '**mehr** Wörter erinnert'],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: '**Fazit (F. 26):** Verarbeitung nach **Bedeutung** → **besseres Gedächtnis** als Verarbeitung nach **Erscheinung**.',
        },
        {
          t: 'study',
          title: 'Aussehen, Klang, Bedeutung',
          source: 'Craik & Tulving (1975) (F. 27)',
          method: 'Wörter werden auf drei Ebenen verarbeitet: **Aussehen** (visuell), **Klang** (phonologisch), **Bedeutung** (semantisch) – bei **einer** oder **zwei** Darbietungen.',
          result: 'Erinnerung steigt von **Aussehen (≈ 10 %)** über **Klang (≈ 14 %)** zu **Bedeutung (≈ 29 %)** bei einer Darbietung; eine **zweite Darbietung** hilft am meisten bei **Bedeutung (≈ 68 %)**.',
          takeaway: 'Je **tiefer** (semantischer) verarbeitet, desto besser das Gedächtnis.',
        },
        { t: 'figure', fig: 'craik-tulving' },
        {
          t: 'study',
          title: 'Gleiche Betrachtungszeit, andere Tiefe',
          source: 'Kapur et al. (1994) (LB S. 121)',
          method: 'Wörter **gleich lange** betrachtet, aber **tief** vs. **flach** verarbeitet; Hirnaktivität gemessen.',
          result: '**75 %** (tief) vs. **57 %** (flach) erinnert; mehr Aktivierung im **linken präfrontalen Kortex** bei tiefer Verarbeitung.',
          takeaway: 'Tiefe wirkt **nicht über längere Verarbeitungszeit**, sondern über **Bedeutung**.',
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          text: 'Bekannte Kritik: **Zirkularität** – es gibt kein von der Gedächtnisleistung **unabhängiges Mass für «Tiefe»** (**Baddeley, 1978**). [Web]',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Tiefe Verarbeitung wirkt **nicht** über längere Verarbeitungszeit, sondern über **Bedeutung** (Kapur et al.: gleiche Betrachtungszeit).',
        },
      ],
    },
    /* ═════════ Ergänzungen aus Levins Zusammenfassung (Gedächtnis Teil 2–3 des Vorjahres) ═════════ */
    {
      id: 'levin-hinweis',
      title: 'Gedächtnis Teil 2–3: Ergänzung aus Levins Zusammenfassung',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Warum dieser Teil hier steht',
          text: [
            'Eure Unterlagen reichen bisher bis **Gedächtnis Teil 1**. Prüfungsrelevant ist aber auch das Lehrbuch **Anderson Kap. 6–7** (Enkodierung, Behalten, Abruf). Die folgenden Abschnitte stammen aus **Levins Zusammenfassung des Vorjahres** und stützen sich auf dessen **Leitfragen zum Gedächtnis** (Zus. Levin).',
            'Sobald eure Folien zu Gedächtnis Teil 2/3 da sind: mit ihnen abgleichen – bei Abweichungen gilt die Folie.',
          ],
        },
      ],
    },
    {
      id: 'arbeitsgedaechtnis',
      title: 'KZG-Kapazität und Arbeitsgedächtnis',
      blocks: [
        {
          t: 'study',
          title: 'Change-Detection-Aufgabe',
          source: 'Luck & Vogel (1997) (Zus. Levin)',
          method:
            'Tafel 1 mit **farbigen Quadraten (100 ms)** → **Pause 900 ms** → Tafel 2 (2000 ms): Ist sie **identisch** mit Tafel 1? Die Pause von **900 ms** garantiert, dass die Information **nicht mehr im sensorischen Gedächtnis** (≈ 500 ms), sondern im **KZG** ist.',
          result: 'Leistung bis **ca. 4 Items** nahezu perfekt, darüber **bricht sie ein**.',
          takeaway: 'Die KZG-Kapazität liegt eher bei **ca. 4 Einheiten** – klar unter Millers 7 ± 2.',
        },
        {
          t: 'list',
          title: 'Kritik am einheitlichen KZG (Zus. Levin)',
          items: [
            '**Reines Wiederholen** reicht nicht, damit Information ins LZG gelangt (Glenberg et al., 1977; Verarbeitungstiefe).',
            'Information gelangt auch **ohne KZG** ins LZG (Patienten mit gestörtem KZG, aber intaktem LZG).',
            'Das KZG **hält** nur – das **Arbeitsgedächtnis** kann Information zusätzlich **manipulieren** (z. B. Telefonnummer rückwärts aufsagen).',
          ],
        },
        {
          t: 'study',
          title: 'Doppelaufgabe: Ziffern behalten und logisch denken',
          source: 'Baddeley & Hitch (1974) (Zus. Levin)',
          method:
            'Gleichzeitig **1–8 Ziffern behalten** und eine **einfache logische Denkaufgabe** lösen, z. B. «B geht nicht A voraus» – passt «AB»? (→ richtig).',
          result: 'Fehlerrate bleibt bei ca. **3 %**, die Lösungszeit steigt **kaum** – auch wenn der Ziffernspeicher voll ist.',
          takeaway: 'Ein einziger, voller KZG-Speicher müsste das Denken blockieren → es gibt **mehrere Komponenten**: das **Arbeitsgedächtnis**.',
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Phonologische Schleife',
              sub: 'verbal',
              bullets: [
                '**Phonologischer Speicher** («inneres Ohr»): hält Gehörtes.',
                '**Artikulatorischer Kontrollprozess** («innere Stimme»): **subvokales Wiederholen**.',
                'Hält, was in ca. **1,5–2 s** artikuliert werden kann.',
              ],
            },
            {
              title: 'Visuell-räumlicher Notizblock',
              sub: 'visuell und räumlich',
              bullets: ['Hält Bilder und räumliche Anordnungen.', 'Verbales kann man hierhin **umcodieren** (Wort → Bild).'],
            },
            {
              title: 'Zentrale Exekutive',
              sub: '≈ Aufmerksamkeit, steuert beide Hilfssysteme',
              bullets: [
                '**Inhibition** (Hemmung, z. B. Stroop)',
                '**Shifting** (Wechsel zwischen Aufgaben)',
                '**Updating** (z. B. Zwischenergebnisse bei 35 · 7 = 30 · 7 + 5 · 7)',
              ],
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Arbeitsgedächtnis (Baddeley & Hitch)',
              text: 'Weiterentwicklung des KZG: **3-Komponenten-System** aus **phonologischer Schleife**, **visuell-räumlichem Notizblock** und **zentraler Exekutive**. Hält Information **und verarbeitet** sie. (Zus. Levin)',
            },
            {
              term: 'Phonologische Schleife',
              text: 'Verbale Komponente des Arbeitsgedächtnisses: **phonologischer Speicher** («inneres Ohr») + **artikulatorischer Kontrollprozess** («innere Stimme», subvokales Wiederholen); Spanne ≈ was in **1,5–2 s** gesprochen werden kann. (Zus. Levin)',
            },
            {
              term: 'Wortlängeneffekt',
              text: '**Kurze** Wörter werden besser behalten als lange, weil in **ca. 2 s** mehr davon subvokal wiederholt werden können. Verschwindet bei **artikulatorischer Suppression**. (Zus. Levin)',
            },
            {
              term: 'Effekt der phonologischen Ähnlichkeit',
              text: '**Ähnlich klingende** Wörter werden **schlechter** behalten als unähnliche – sie sind in der phonologischen Schleife schwer auseinanderzuhalten. (Zus. Levin)',
            },
            {
              term: 'Artikulatorische Suppression',
              text: 'Das innere Wiederholen wird blockiert, indem man **laut etwas anderes wiederholt** (z. B. «the, the, the»). Folge: **Wortlängeneffekt fällt weg**. (Zus. Levin)',
            },
            {
              term: 'Zentrale Exekutive',
              text: 'Aufmerksamkeitskomponente des Arbeitsgedächtnisses mit den Funktionen **Inhibition, Shifting, Updating**. (Zus. Levin)',
            },
          ],
        },
        {
          t: 'study',
          title: 'Popcorn-Studie: Kauen gegen Werbung',
          source: 'Topolinski, Lindner & Freudenberg (2014) (Zus. Levin)',
          method:
            'Kinobesuch mit Werbung für unbekannte Marken. **Essgruppe:** Popcorn bzw. Kaugummi; **Kontrollgruppe:** nur ein Zuckerwürfel. Danach Geld für Produkte bzw. Spenden – je zur Hälfte aus der Werbung.',
          result: 'Bei der **Kontrollgruppe** wirkte die Werbung (beworbene Marken bevorzugt), bei der **Essgruppe nicht**. Levins Notizen nennen ein Verhältnis von **59 : 37 %**.',
          takeaway: 'Kauen nutzt dieselben Muskeln wie das **subvokale Wiederholen** → die **phonologische Schleife** wird gestört, Markennamen werden schlechter eingeprägt → Werbung wirkt weniger.',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: [
            'Levins Notizen ordnen die 59 % der **Essgruppe** zu – das widerspricht der eigenen Erklärung. In der Originalstudie wirkt die Werbung bei der **Kontrollgruppe** (kein Kauen), bei Kauenden **nicht**. Merke dir die Richtung, nicht die Zahl. [Ergänzung]',
            '**KZG vs. Arbeitsgedächtnis:** KZG = Information **kurz halten** (ein Speicher). Arbeitsgedächtnis = **halten und bearbeiten**, **drei Komponenten**, mehr Kapazität durch die Aufteilung.',
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Leitfrage: 7 Wörter merken und auf «Blume» reagieren?',
          text: 'Klappt **schlecht**, wenn beides über die **phonologische Schleife** läuft (Wörter wiederholen + Geschichte hören). Codiert man die Wörter **bildlich** um (visuell-räumlicher Notizblock), geht es besser. (Zus. Levin)',
        },
      ],
    },
    {
      id: 'passung',
      title: 'Passung von Enkodierung und Abruf',
      blocks: [
        {
          t: 'study',
          title: 'Lernen an Land oder unter Wasser',
          source: 'Godden & Baddeley (1975) (Zus. Levin)',
          method: 'Taucher lernen Wortlisten **an Land** oder **unter Wasser** und rufen sie in **demselben** oder im **anderen** Kontext ab.',
          result: 'Bessere Leistung, wenn **Lern- und Abrufkontext übereinstimmen**.',
          takeaway: '**Enkodierungsspezifität:** Der Kontext wird mit eingespeichert und dient beim Abruf als Hinweisreiz. Tipp: immer im selben Kontext lernen und abrufen – oder den Kontext oft wechseln, damit der Abruf kontextunabhängig wird.',
        },
        {
          t: 'study',
          title: 'Stimmung beim Lernen und beim Abruf',
          source: 'Eich & Metcalfe (1989) (Zus. Levin)',
          method: 'Lernen und Abruf in **guter** oder **schlechter** Stimmung.',
          result: 'Bessere Leistung, wenn die **Stimmung beim Lernen und beim Abruf gleich** ist.',
          takeaway: '**Zustandsabhängiges Lernen:** Auch der **innere (emotionale) Zustand** wirkt als Abrufhinweis.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Enkodierungsspezifität',
              text: 'Abruf ist besser, wenn der **äussere (physische) Kontext** beim Abruf dem beim Lernen entspricht (Godden & Baddeley: Land/unter Wasser). (Zus. Levin)',
            },
            {
              term: 'Zustandsabhängiges Lernen',
              text: 'Abruf ist besser, wenn der **innere Zustand** (Stimmung, Gefühl) beim Abruf dem beim Lernen entspricht (Eich & Metcalfe). (Zus. Levin)',
            },
            {
              term: 'Enkodierung',
              text: '**Einspeicherung** mentaler Inhalte ins LZG für den späteren Abruf. Tiefe (semantische) Enkodierung → gutes Gedächtnis; zwei Codes (Wort + Bild) sind besser als einer. (Zus. Levin)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: '**Enkodierungsspezifität = äusserer Kontext** (Ort, Umgebung), **zustandsabhängig = innerer Zustand** (Stimmung). Beide sagen: Passung von Lernen und Abruf hilft.',
        },
      ],
    },
    {
      id: 'vergessen',
      title: 'Vergessen: Zerfall und Interferenz',
      blocks: [
        {
          t: 'study',
          title: 'Vergessenskurve',
          source: 'Ebbinghaus (1885) (Zus. Levin)',
          method: 'Listen sinnloser Silben bis zur fehlerfreien Wiedergabe lernen; nach unterschiedlichen Pausen messen, wie viel **Ersparnis** beim Wiederlernen bleibt.',
          result: 'Einem **starken anfänglichen Verlust** (in den ersten Stunden) folgt eine **allmähliche, flache Abnahme**; ein Rest bleibt über Tage stabil.',
          takeaway: 'Vergessen verläuft **nicht gleichmässig**, sondern **negativ beschleunigt**: am Anfang steil, dann flach.',
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Proaktive Interferenz',
              sub: 'früher Gelerntes stört Neues',
              bullets: ['Altes Wissen hemmt den **Abruf neuer** Information.', 'Beispiel: Alte Telefonnummer «drängt sich vor» die neue.'],
            },
            {
              title: 'Retroaktive Interferenz',
              sub: 'später Gelerntes stört Altes',
              bullets: ['Neues Wissen hemmt den **Abruf alter** Information.', 'Beispiel: Erst Französisch-, dann Englischwörter lernen → Französischtest leidet.'],
            },
          ],
        },
        {
          t: 'study',
          title: 'Schlafen oder wach bleiben',
          source: 'Jenkins & Dallenbach (1924) (Zus. Levin)',
          method: 'Sinnlose Silben lernen, danach **schlafen** oder **wach bleiben**; Abruf nach gleicher Zeit.',
          result: 'Nach **Schlaf** werden **mehr** Silben erinnert.',
          takeaway: 'Im Wachzustand kommt neue Information hinzu → **retroaktive Interferenz**. Vergessen ist also **nicht nur Zerfall** (die Zeit war gleich lang). Tipp: vor dem Schlafen lernen.',
        },
        {
          t: 'study',
          title: 'Befreiung von proaktiver Interferenz',
          source: 'Wickens (1972) (Zus. Levin)',
          method: 'Je **drei Wörter** hören, dann rückwärts zählen (in 7er-Schritten), dann abrufen. Durchgang **1–4: Früchte**, Durchgang **5: Berufe**.',
          result: 'Leistung **sinkt** von Durchgang zu Durchgang (Früchte vermischen sich) und **steigt** beim Kategorienwechsel (Berufe) wieder an.',
          takeaway: 'Ähnliches Material stört sich gegenseitig (**proaktive Interferenz**); ein **Themenwechsel** hebt sie auf. Tipp: nicht zu viele ähnliche Themen hintereinander lernen.',
        },
        {
          t: 'study',
          title: 'Interferenz und Redundanz',
          source: 'Bradshaw & Anderson (1982) (Zus. Levin)',
          method:
            'Einen Satz über eine berühmte Person behalten. **A:** nur der Satz. **B:** zusätzliche Fakten **ohne Bezug** zum Satz. **C:** zusätzliche Fakten, die den Satz **begründen** (redundant).',
          result: '**C** erinnert am besten, **B** am schlechtesten, A dazwischen.',
          takeaway: 'Unverbundene Zusatzinfos **interferieren**, zusammenhängende (redundante) Infos **schützen** vor dem Vergessen. Beleg, dass Vergessen im LZG auch **Interferenz** ist, nicht nur Zerfall.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Vergessenskurve (Ebbinghaus)',
              text: '**Starker anfänglicher Verlust**, danach **allmähliche Abnahme**; ein Teil bleibt lange erhalten. (Zus. Levin)',
            },
            {
              term: 'Proaktive Interferenz',
              text: '**Früher** Gelerntes stört den Abruf von **neu** Gelerntem. Nachweis: Wickens (Früchte → Berufe). (Zus. Levin)',
            },
            {
              term: 'Retroaktive Interferenz',
              text: '**Später** Gelerntes stört den Abruf von **früher** Gelerntem. Nachweis: Jenkins & Dallenbach (Schlaf vs. wach). (Zus. Levin)',
            },
            {
              term: 'Redundanz (Bradshaw & Anderson)',
              text: 'Zusätzliche, **zusammenhängende** Information schützt vor Vergessen; **unverbundene** Zusatzinformation interferiert. (Zus. Levin)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Interferenz reduzieren (Leitfrage)',
          text: 'Vor dem **Schlafen** lernen · pro Tag **wenige, unähnliche** Themen · Neues mit **bekanntem, relevantem Wissen verknüpfen** (Redundanz). (Zus. Levin)',
        },
      ],
    },
    {
      id: 'alltag',
      title: 'Alltagsgedächtnis: Blitzlichterinnerungen',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Blitzlichterinnerung (flashbulb memory)',
              text: 'Detailreiche, **lebhafte** Erinnerung an die **Umstände**, unter denen man von einem **unerwarteten, emotional bewegenden** Ereignis erfuhr (Kennedy, Challenger, 9/11): **Ort, Tätigkeit, Quelle**, eigene Gefühle. Fühlt sich sehr sicher an, ist aber **nicht genauer**. (Zus. Levin)',
            },
          ],
        },
        {
          t: 'table',
          head: ['Studie', 'Methode', 'Befund'],
          rows: [
            ['**Brown & Kulik (1977)**', 'Befragung **Jahre später** nach den Umständen', 'Lebhafte Erinnerungen – aber **keine Baseline**, Richtigkeit nicht prüfbar'],
            ['**Neisser & Harsch (1992)**', '**Wiederholter Abruf:** Fragebogen **am Tag nach** dem Challenger-Unglück (= **Baseline**), später erneut', 'Etwa **¼** erinnert nichts mehr korrekt; viele mit fast falscher Erinnerung sind **sehr sicher**'],
            ['**Talarico & Rubin (2003)**', 'Blitzlicht- vs. Alltagserinnerung (9/11) über die Zeit', 'Beide verblassen **gleich**; nur das **Vertrauen** bleibt bei Blitzlichterinnerungen hoch'],
          ],
          caption: 'Blitzlichterinnerungen (Zus. Levin)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Neisser & Harsch änderten die Methode: **Baseline direkt nach dem Ereignis** + späterer erneuter Abruf. Brown & Kulik fehlte genau diese Baseline.',
        },
      ],
    },
    {
      id: 'falschinformation',
      title: 'Falschinformationseffekt',
      blocks: [
        {
          t: 'table',
          head: ['Studie', 'Vorgehen', 'Befund'],
          rows: [
            ['**Loftus, Miller & Burns (1978)**', 'Dias eines Unfalls mit **Stopp-** oder **Vorfahrt-gewähren-Schild**; danach Frage mit **konsistenter**, **irreführender** oder **keiner** Info; Wiedererkennung', 'Irreführende Frage → nur ca. **20 %** wählen das richtige Dia. Die nachträgliche Info **überschreibt** das Original (**retroaktive Interferenz**)'],
            ['**Loftus & Palmer (1974)**', 'Unfallvideo; Frage «Wie schnell, als die Autos ineinander **krachten (smashed)** / **stiessen (hit)**?»; eine Woche später: Glassplitter gesehen?', '«smashed» → **höhere** Geschwindigkeit und **öfter Glassplitter** «erinnert» (es gab keine)'],
            ['**Loftus & Pickrell (1995)**', '4 Kindheitsepisoden, davon **eine erfunden** (im Einkaufszentrum verloren gegangen); zwei Interviews', 'Ca. **¼** «erinnert» die erfundene Episode, teils lebhaft'],
            ['**Shaw & Porter (2015)**', 'Erfundene **Straftat** im Alter von 11–14 J. eingepflanzt', '**21 von 30** hielten die falsche Episode für wahr'],
            ['**Braun, Ellis & Loftus (2002)**', 'Gefälschte Disneyland-Werbung mit **Bugs Bunny** (gehört nicht zu Disney)', 'Ca. **16 %** «erinnern», Bugs Bunny dort getroffen zu haben'],
          ],
          caption: 'Falschinformationseffekt (Zus. Levin)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Falschinformationseffekt (misinformation effect)',
              text: 'Nachträglich gegebene **irreführende Information** verändert die Erinnerung an ein Ereignis; bis hin zu **komplett eingepflanzten** Erinnerungen. Erklärt als **retroaktive Interferenz**. (Zus. Levin)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Gedächtnis **rekonstruiert**: Lücken werden mit dem gefüllt, was ins **Skript** passt. Die **Formulierung** einer Frage beeinflusst die Erinnerung – relevant für Zeugenaussagen und Therapie. (Zus. Levin)',
        },
      ],
    },
  ],
};
