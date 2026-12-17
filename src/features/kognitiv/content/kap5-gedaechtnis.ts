import type { Chapter } from '../model';

/**
 * Gedächtnis Teil 1 (F. 1–27) und Teil 2 (F. 28–48); Anderson 2013, Kap. 6–7.
 * Quellen: KogPsy_Gedaechtnis-Teil1_Zusammenfassung.pdf (5 S., Abb. 1–6 → hier Abb. 41–46),
 * KogPsy_Gedächtnis_Teil2_Zusammenfassung.pdf (8 S., 10 Abb. → hier Abb. 47–56).
 * Teil 3 (Blitzlicht, Falschinformation) noch aus Levins Zusammenfassung.
 */
export const kap5: Chapter = {
  id: 'gedaechtnis',
  nr: 5,
  short: 'Gedächtnis',
  title: 'Gedächtnis (Teil 1–2 + Ergänzungen)',
  pages: 'Gedächtnis Teil 1 S. 1–5 · Teil 2 S. 1–8',
  lit: 'Foliensatz «Gedächtnis» F. 1–48; Lehrbuch Anderson (2013) Kap. 6–7',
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
    '**Enkodierspezifität:** Abruf gelingt besser, wenn der Kontext beim Test dem beim Lernen entspricht – **äusserer Ort** (Godden & Baddeley) wie **innere Stimmung** (Eich & Metcalfe). **Doppelte Kodierung** (Wort + Bild) hilft. (F. 28–30)',
    '**Arbeitsgedächtnis** (Baddeley & Hitch, 1974): Volle Zahlenspanne verlangsamt das Denken nur leicht → kein einheitliches KZG, sondern **zentrale Exekutive** (Inhibition, Shifting, Updating) + **phonologische Schleife** (≈ 1,5–2 s) + **visuell-räumlicher Notizblock** (≈ 4 Objekte). (F. 31–39)',
    '**Vergessen** verläuft erst schnell, dann langsam (Ebbinghaus); Erklärungen: **Zerfall vs. Interferenz**. **Proaktiv** = Altes stört Neues (Wickens et al.), **retroaktiv** = Neues stört Altes (Jenkins & Dallenbach). **Verbundene** Zusatzfakten helfen (Redundanz, Bradshaw & Anderson). (F. 40–48)',
    'Ergänzt aus dem Vorjahr (Teil 3): **Blitzlichterinnerungen** und **Falschinformation** (Loftus). (Zus. Levin)',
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
    /* ═════════ Gedächtnis Teil 2 (F. 28–48): KogPsy_Gedächtnis_Teil2_Zusammenfassung.pdf ═════════ */
    {
      id: 'passung',
      title: 'Teil 2 · Enkodierung und Abruf',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Gedächtnis Teil 2 (F. 28–48)',
          text: [
            'Ab hier: **Enkodierung & Abruf** (F. 28–30) · **Arbeitsgedächtnis** (F. 31–39) · **Vergessen & Interferenz** (F. 40–48), nach eurer Zusammenfassung zu Teil 2. Lehrbuch: Anderson Kap. 6–7.',
            'Was nur aus Levins Zusammenfassung stammt, ist weiterhin mit (Zus. Levin) markiert. **Blitzlichterinnerungen** und **Falschinformation** (Teil 3) stammen noch ganz aus Levins Unterlagen.',
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Enkodierung',
              text: '**Überführen von Information in eine Gedächtnisspur** (Einspeicherung für den späteren Abruf). Tiefe (semantische) Enkodierung → gutes Gedächtnis. (F. 28)',
            },
            {
              term: 'Doppelte Kodierung (Wort + Bild)',
              text: '«**2 Codes sind besser als einer**»: Wort **und** Bild ergeben **zwei Zugangswege** für den Abruf. Folienbeispiel: eineiige Zwillinge mit unterschiedlicher Hautalterung machen «Sonnenbaden und Rauchen lassen die Haut altern» sofort einprägsam – ein Anschauungsbeispiel, **keine Studie**. (F. 28)',
            },
          ],
        },
        {
          t: 'study',
          title: 'Lernen an Land oder unter Wasser',
          source: 'Godden & Baddeley (1975) (F. 29; LB S. 152)',
          method:
            'Taucher lernen **40 unzusammenhängende Wörter an Land** oder ca. **6 m unter Wasser**; freie Reproduktion in **gleicher oder anderer** Umgebung. **2 × 2-Design:** UV1 Lernumgebung × UV2 Reproduktionsumgebung; AV = Ø reproduzierte Wörter.',
          result:
            'Land→Land **13,5** vs. Land→Wasser **8,6**; Wasser→Wasser **11,4** vs. Wasser→Land **8,4**. **Gekreuztes Muster (Interaktion):** Am besten jeweils dort, wo auch gelernt wurde.',
          takeaway:
            '**Enkodierspezifität:** Der Lernkontext wird **mitgespeichert** und dient beim Test als **Abrufhinweis**. Entscheidend ist die **Passung**, nicht der Ort. Einschränkung: Kontexteffekte schwanken stark und **fehlen teils** (z. B. im Klassenzimmer). (LB S. 152)',
        },
        { t: 'figure', fig: 'godden-baddeley' },
        {
          t: 'study',
          title: 'Stimmung beim Lernen und beim Abruf',
          source: 'Eich & Metcalfe (1989) (F. 30; LB S. 153)',
          method:
            'Wörter in **induzierter glücklicher oder trauriger Stimmung** gelernt, Reproduktion in **gleicher oder anderer** Stimmung. **2 × 2-Design:** UV1 Stimmung bei Enkodierung × UV2 Stimmung bei Reproduktion; AV = Anteil reproduzierter Wörter.',
          result:
            'glücklich→glücklich **0,32** vs. →traurig **0,17**; traurig→traurig **0,27** vs. →glücklich **0,17**. **Gleiches gekreuztes Muster** wie bei Godden & Baddeley.',
          takeaway:
            '**Zustandsabhängiges Lernen:** Auch der **innere Zustand** wirkt als Abrufhinweis. Effekte am ehesten, wenn die Lerninhalte **mit der Stimmung verknüpft** sind; nicht in allen Studien (LB S. 153). [Web] Innerlich **erzeugte** Inhalte waren stärker stimmungsabhängig als vorgegebene.',
        },
        { t: 'figure', fig: 'eich-metcalfe' },
        {
          t: 'defs',
          items: [
            {
              term: 'Enkodierungsspezifität',
              text: 'Prinzip der Kodierungsspezifität (*encoding specificity*): Der **Lernkontext wird mitgespeichert** und dient beim Test als **Abrufhinweis** → Abruf besser, wenn der **äussere Kontext** beim Test dem beim Lernen entspricht (Godden & Baddeley: Land/unter Wasser). (F. 29; LB S. 152)',
            },
            {
              term: 'Zustandsabhängiges Lernen',
              text: '*State-dependent learning:* Erinnern gelingt besser im **gleichen emotionalen/körperlichen Zustand** wie beim Lernen (Eich & Metcalfe). Zählt die **Passung Lern-/Abrufstimmung**. (F. 30; LB S. 153)',
            },
            {
              term: 'Stimmungskongruenz (mood congruence)',
              text: 'Hier zählt der **Inhalt**: **Fröhliche Inhalte** werden in **fröhlicher Stimmung** besser erinnert – **unabhängig von der Lernstimmung**. Passung **Inhalt ↔ Stimmung**, nicht Lern- ↔ Abrufstimmung. (LB S. 153)',
            },
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Zustandsabhängiges Lernen',
              sub: 'Passung Lernstimmung ↔ Abrufstimmung',
              bullets: ['Traurig gelernt → traurig besser abgerufen', 'Eich & Metcalfe (1989)'],
            },
            {
              title: 'Stimmungskongruenz',
              sub: 'Passung Inhalt ↔ aktuelle Stimmung',
              bullets: ['Fröhliche Inhalte in fröhlicher Stimmung besser erinnert', 'egal, in welcher Stimmung gelernt wurde'],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: [
            'Godden & Baddeley zeigen **nicht**, dass man unter Wasser schlechter lernt, sondern eine **Interaktion**: Die **Passung** von Lern- und Abrufkontext zählt.',
            '**Enkodierungsspezifität = äusserer Kontext** (Ort), **zustandsabhängig = innerer Zustand** (Stimmung), **Stimmungskongruenz = Inhalt passt zur Stimmung**.',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Lerntipp (Zus. Levin)',
          text: 'Im selben Kontext lernen und abrufen – oder den Kontext **oft wechseln**, damit der Abruf kontextunabhängig wird.',
        },
      ],
    },
    {
      id: 'arbeitsgedaechtnis',
      title: 'Teil 2 · Arbeitsgedächtnis',
      blocks: [
        {
          t: 'p',
          text: '**Problem des Mehrspeichermodells (F. 31):** Dort ist das KZG **ein einziger, begrenzter Speicher** (sensorisches Register → KZG → LZG). Daraus folgt: Ein **voll belegtes KZG** müsste **jede andere Denkleistung stark stören**. Getestet wird das mit einer **Mehrfachtätigkeitsaufgabe**.',
        },
        {
          t: 'study',
          title: 'Mehrfachtätigkeitsaufgabe: Zahlen behalten und logisch denken',
          source: 'Baddeley & Hitch (1974) (F. 32–33; LB S. 121–122)',
          method:
            'Frage: Hängt logisches Denken von der Auslastung des Kurzzeitspeichers ab? Aufgabe 1: **1–8 Zahlen behalten**. Gleichzeitig Aufgabe 2: **Satzverifikation**, z. B. «A is not preceded by B» + «AB» → wahr. UV = Anzahl zu memorierender Zahlen; AV = **Lösungszeit** und **Fehler**. Logik: Hätte das KZG ca. 7 Plätze, müsste das Denken bei 7–8 Zahlen **zusammenbrechen**.',
          result: 'Die **Lösungszeit steigt nur leicht** (ca. 2,1 → 2,9 s); die **Fehler bleiben** bei ca. 2–4 % **ohne Trend**.',
          takeaway:
            '**Kein einheitlicher Speicher** → mehrere Komponenten mit **getrennten Ressourcen** → **Arbeitsgedächtnismodell**. [Web] Im Original (Exp. III) verlangsamte nur das **laute Wiederholen** einer 6-stelligen Ziffernfolge deutlich; «1–8 Zahlen» ist vermutlich eine vereinfachte Lehrbuchdarstellung.',
        },
        { t: 'figure', fig: 'baddeley-hitch' },
        {
          t: 'list',
          title: 'Weitere Kritik am einheitlichen KZG (Zus. Levin)',
          items: [
            '**Reines Wiederholen** reicht nicht, damit Information ins LZG gelangt (Glenberg et al., 1977; Verarbeitungstiefe).',
            'Information gelangt auch **ohne KZG** ins LZG (Patienten mit gestörtem KZG, aber intaktem LZG).',
            'Das KZG **hält** nur – das **Arbeitsgedächtnis** kann Information zusätzlich **manipulieren** (z. B. Telefonnummer rückwärts aufsagen).',
          ],
        },
        { t: 'figure', fig: 'arbeitsgedaechtnis' },
        {
          t: 'compare',
          items: [
            {
              title: 'Zentrale Exekutive',
              sub: 'steuert die Hilfssysteme',
              bullets: [
                'bringt Information **hinein und heraus**',
                '**übersetzt** zwischen den Hilfssystemen (LB S. 121)',
                '**Inhibition, Shifting, Updating** (F. 35)',
              ],
            },
            {
              title: 'Phonologische Schleife',
              sub: 'sprachliche Information',
              bullets: [
                '**phonologischer Speicher** («inneres Ohr»)',
                '**artikulatorischer Kontrollprozess** («innere Stimme»)',
                'fasst ca. **1,5–2 s** Sprechmaterial',
              ],
            },
            {
              title: 'Visuell-räumlicher Notizblock',
              sub: 'visuelle und räumliche Information',
              bullets: ['Bilder, Positionen, Anordnungen', 'Kapazität ca. **4 Objekte** (Luck & Vogel)', 'Verbales lässt sich hierhin **umcodieren** (Zus. Levin)'],
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Arbeitsgedächtnis (Baddeley & Hitch)',
              text: '*Working memory:* **kurzfristiges Behalten und Manipulieren** von Information für höhere kognitive Prozesse. **3-Komponenten-System** (1974): **zentrale Exekutive** + **phonologische Schleife** + **visuell-räumlicher Notizblock**. (F. 34; LB S. 121)',
            },
            {
              term: 'Zentrale Exekutive',
              text: '**Steuert die Hilfssysteme**, bringt Information hinein und heraus und **übersetzt** zwischen ihnen (LB S. 121). Aufgaben: **Inhibition, Shifting, Updating**. (F. 34–35)',
            },
            {
              term: 'Visuell-räumlicher Notizblock',
              text: '*Visuospatial sketchpad:* Hilfssystem für **visuelle und räumliche** Information. Kapazität ca. **4 Objekte** (Luck & Vogel, 1997). (F. 34, 37; LB S. 121)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Beispiele zum Modell (F. 34; LB S. 121)',
          text: [
            '**«LFXPVBG» behalten** = Speichern; die Buchstaben **zusätzlich alphabetisch ordnen** = Manipulation durch die **zentrale Exekutive**.',
            '**Kopfrechnen 35 · 23:** Das **Bild der schriftlichen Rechnung** liegt im **Notizblock**, das Zwischenergebnis «**105**» wird in der **phonologischen Schleife** gehalten.',
          ],
        },
        {
          t: 'table',
          head: ['Funktion', 'Bedeutung', 'Beispiel'],
          rows: [
            ['**Inhibition** (Hemmung)', 'dominante, **automatische Reaktion unterdrücken**', '**Stroop:** «ROT» in grüner Schrift → Schriftfarbe nennen, Lesen hemmen'],
            ['**Shifting** (Wechseln)', 'flexibel zwischen **Aufgaben/Regeln umschalten**', 'z. B. abwechselnd addieren und subtrahieren [Ergänzung]'],
            ['**Updating** (Aktualisieren)', 'AG-Inhalte **überwachen**, Neues aufnehmen, **Veraltetes löschen**', 'Zwischenergebnisse beim Kopfrechnen ersetzen (Zus. Levin)'],
          ],
          caption: 'Aufgaben der zentralen Exekutive (F. 35). [Web] Die Dreiteilung stammt von Miyake et al. (2000): getrennte, aber zusammenhängende exekutive Funktionen; die Folie nennt keine Quelle.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Inhibition (Hemmung)',
              text: 'Funktion der zentralen Exekutive: eine **dominante, automatische Reaktion unterdrücken** – z. B. beim Stroop-Test das Lesen hemmen und die Schriftfarbe nennen. (F. 35)',
            },
            {
              term: 'Shifting (Wechseln)',
              text: 'Funktion der zentralen Exekutive: **flexibel zwischen Aufgaben oder Regeln umschalten**. (F. 35)',
            },
            {
              term: 'Updating (Aktualisieren)',
              text: 'Funktion der zentralen Exekutive: Inhalte des Arbeitsgedächtnisses **überwachen**, **Neues aufnehmen** und **Veraltetes löschen**. (F. 35)',
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Phonologische Schleife',
              text: '*Phonological loop:* **phonologischer Speicher** («**inneres Ohr**», hält Information lautlich) + **artikulatorischer Kontrollprozess** («**innere Stimme**», subvokales Wiederholen, frischt Inhalte auf – z. B. Telefonnummer bis zum Wählen). Kapazität ≈ **1,5–2 s gesprochenes Material**: Es bleibt nur, was man wiederholen kann, **bevor die erste Spur zerfällt** (Bild: **rotierende Teller**). (F. 36; LB S. 122)',
            },
            {
              term: 'Effekt der phonologischen Ähnlichkeit',
              text: '**Ähnlich klingende** Items werden **schlechter** behalten (BCTEDP vs. HBKLMW; **Conrad, 1964**) – sie sind in der phonologischen Schleife schwer auseinanderzuhalten. (F. 36; LB S. 122)',
            },
            {
              term: 'Wortlängeneffekt',
              text: '**Kurze Wörter** werden besser behalten als lange (5 einsilbige: 4,5 von 5; 5 fünfsilbige: 2,6 von 5; **Baddeley, Thomson & Buchanan, 1975**). Entscheidend ist die **Sprechdauer**, nicht die Zahl der Wörter. (F. 36; LB S. 122)',
            },
            {
              term: 'Artikulatorische Suppression',
              text: 'Laut etwas Irrelevantes wiederholen («**the, the, the …**») **blockiert die innere Stimme**. Folge: Der **Wortlängeneffekt** – und bei **visueller** Darbietung auch der **Ähnlichkeitseffekt** – schwächt sich ab (Verständnishilfe der Zusammenfassung, ohne Quelle). Alltagsbeleg: Popcorn-Studie. (F. 36, 38–39)',
            },
          ],
        },
        {
          t: 'study',
          title: 'Change Detection: Wie viel fasst das visuelle Arbeitsgedächtnis?',
          source: 'Luck & Vogel (1997) (F. 37)',
          method:
            '**Farbige Quadrate 100 ms** → **900 ms Pause** → Testdisplay **2000 ms**: gleich oder verschieden? UV = Anzahl Quadrate (Set Size 1–12); AV = % korrekt. (Zus. Levin) Die 900 ms garantieren, dass die Information nicht mehr im sensorischen Gedächtnis liegt.',
          result: 'Bis **3 Quadrate fast 100 %**, bei 4 ca. 88 %, bei 8 ca. 70 %, bei 12 ca. 62 % → **oberes Limit ≈ 4 Items**. Mit **Balken, die sich in 4 Merkmalen unterschieden**, ergab sich **dasselbe Limit**.',
          takeaway: 'Die Kapazität zählt **Objekte, nicht Merkmale**. Ein eigenes Limit für visuelles Material **stützt die Trennung** von Notizblock und phonologischer Schleife.',
        },
        { t: 'figure', fig: 'luck-vogel' },
        {
          t: 'study',
          title: 'Popcorn-Studie: Kauen gegen Werbung',
          source: 'Topolinski, Lindner & Freudenberg (2013) (F. 38–39)',
          method:
            'Idee: Werbung wirkt u. a., weil wir **Markennamen subvokal mitsprechen** – Kauen hemmt das. Studentinnen sahen Spots für **unbekannte Body-Lotions** und **Wohltätigkeitsorganisationen**; Experimentalgruppen **assen Popcorn** bzw. **kauten Kaugummi**, die **Kontrolle** erhielt einen **Zuckerwürfel** (Mund während der Spots frei). **Eine Woche später:** Wahl einer Lotion und Spende von 1 Euro. UV1 orale Interferenz × UV2 beworben vs. neu; AV = Wahrscheinlichkeit, die beworbene Option zu wählen.',
          result:
            '**Kontrolle** meist deutlich **> 0,5** (Werbung wirkt), **Interferenz < 0,5**. Ausnahme: Lotion in der Popcorn-Stichprobe (0,45 vs. 0,41). Gesamt ca. **59 % vs. 37 %**.',
          takeaway:
            'Kauen ≈ **artikulatorische Suppression** → **keine subvokale Wiederholung** → der Markenname gewinnt **keine Vertrautheit** → Werbung wirkt nicht.',
        },
        { t: 'figure', fig: 'popcorn' },
        {
          t: 'callout',
          tone: 'achtung',
          text: [
            'Die **59 %** gehören zur **Kontrollgruppe** (Zuckerwürfel), die **37 %** zur **Kau-Gruppe**. Levins Notizen ordnen die Werte vertauscht zu und nennen 2014 statt **2013**. Für die Prüfung gilt die Folie.',
            '**Baddeley & Hitch:** Das Denken wird bei vollem KZG **etwas langsamer, aber nicht fehlerhafter** – nicht «gar kein Effekt».',
            '**Kapazitäten nicht vermischen:** phonologische Schleife ≈ **1,5–2 s Sprechdauer**; visuelles AG ≈ **4 Objekte** (nicht Merkmale); klassische KZG-Spanne ≈ **7**.',
            '**KZG vs. Arbeitsgedächtnis:** KZG = Information **kurz halten** (ein Speicher). Arbeitsgedächtnis = **halten und bearbeiten**, **drei Komponenten**.',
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
      id: 'vergessen',
      title: 'Teil 2 · Vergessen: Kurve und Theorien',
      blocks: [
        {
          t: 'study',
          title: 'Vergessenskurve',
          source: 'Ebbinghaus (1885) (F. 40; GSP S. 219–221)',
          method:
            '**Selbstversuch** mit Reihen **sinnloser Silben** bis zur völligen Beherrschung; nach einer Pause **Wiederlernen**. Intervalle: 20 Min., 1 Std., 9 Std., 1, 2, 6, 31 Tage. UV = Behaltensintervall; AV = **Ersparnis in %**.',
          result: '**Absturz in den ersten Stunden** auf ca. **35–40 %**, danach **sehr flach** bis ca. **25 % nach 31 Tagen**.',
          takeaway:
            'Vergessen verläuft **erst schnell, dann langsam**. Ebbinghaus beschrieb die Kurve als **logarithmische** Funktion (GSP S. 219–220), Anderson spricht vom **Potenzgesetz des Vergessens** (LB Kap. 7.2). Die Kurve beschreibt, **wie** vergessen wird – **nicht warum**.',
        },
        { t: 'figure', fig: 'vergessenskurve' },
        {
          t: 'formula',
          name: 'Ersparnis beim Wiederlernen',
          formula: 'Ersparnis (%) = (WE − WW) / WE · 100',
          legend: [
            'WE: Wiederholungen beim Erstlernen',
            'WW: Wiederholungen beim Wiederlernen',
            'Formalisierung der Definition: Behalten = eingesparte Wiederholungen gegenüber dem Erstlernen.',
          ],
          source: 'F. 40; GSP S. 220–221',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Vergessenskurve (Ebbinghaus)',
              text: '**Erst schnell, dann langsam:** starker Verlust in den ersten Stunden (auf ca. 35–40 % Ersparnis), danach sehr flache Abnahme (ca. 25 % nach 31 Tagen). Beschreibt, **wie** vergessen wird, nicht **warum**. (F. 40)',
            },
            {
              term: 'Ersparnismethode',
              text: 'Behalten wird gemessen als **eingesparte Wiederholungen (oder Zeit) beim Wiederlernen** gegenüber dem Erstlernen – zeigt Gedächtnisspuren auch dann, wenn **nichts mehr frei erinnert** wird. (F. 18, 40; GSP S. 220–221)',
            },
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Zerfall',
              sub: 'passives Vergessen',
              bullets: [
                'Spuren verlieren **mit der Zeit von selbst** an Stärke.',
                'Möglicher Mechanismus: Abnahme der **Langzeitpotenzierung**.',
                'Kritik: **Zeit allein** ist keine psychologische Ursache. (LB S. 141, 145)',
              ],
            },
            {
              title: 'Interferenz',
              sub: 'andere Inhalte stören den Abruf',
              bullets: [
                '**Mehrere Assoziationen** zum selben Reiz erschweren Lernen und Behalten.',
                'Proaktiv (Altes stört Neues) oder retroaktiv (Neues stört Altes).',
                '(LB S. 142)',
              ],
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Zerfallstheorie (passives Vergessen)',
              text: 'Gedächtnisspuren verlieren **mit der Zeit von selbst** an Stärke (evtl. Abnahme der Langzeitpotenzierung). Kritik: Zeit allein ist **keine psychologische Ursache**. (F. 41; LB S. 141, 145)',
            },
            {
              term: 'Interferenztheorie',
              text: '**Andere Gedächtnisinhalte stören den Abruf**; mehrere Assoziationen zum selben Reiz erschweren Lernen und Behalten. (F. 41; LB S. 142)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: '**Fazit Lehrbuch:** **Beide Mechanismen** – Zerfall und Interferenz – tragen zum Vergessen bei. (F. 41; LB S. 145)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Ebbinghaus: **logarithmisch** (GSP) vs. **Potenzgesetz** (Anderson) – für die Prüfung die **Folienangaben** nehmen. Nicht verwechseln mit F. 18 (Ersparnis nach 8–64 Wiederholungen am Vortag).',
        },
      ],
    },
    {
      id: 'interferenz',
      title: 'Teil 2 · Interferenz',
      blocks: [
        { t: 'figure', fig: 'interferenz-richtung' },
        {
          t: 'compare',
          items: [
            {
              title: 'Proaktive Interferenz',
              sub: 'pro = vorwärts: Altes stört Neues',
              bullets: ['Altes Material A hemmt den **Abruf von neuem B**.', 'Alltag: Die **alte PIN** fällt einem statt der neuen ein.'],
            },
            {
              title: 'Retroaktive Interferenz',
              sub: 'retro = rückwärts: Neues stört Altes',
              bullets: ['Neues Material B hemmt den **Abruf von altem A**.', 'Alltag: Nach der **neuen Telefonnummer** fällt die alte nicht mehr ein.'],
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Proaktive Interferenz',
              text: '**Früher** Gelerntes (A) stört den Abruf von **neu** Gelerntem (B) – Richtung **vorwärts**. Alltag: alte PIN statt neuer. Beleg: **Wickens et al. (1976)**. Im Design wird die **zweite Liste (A-C)** getestet. (F. 42–43, 45–46)',
            },
            {
              term: 'Retroaktive Interferenz',
              text: '**Später** Gelerntes (B) stört den Abruf von **früher** Gelerntem (A) – Richtung **rückwärts**. Alltag: neue Telefonnummer verdrängt die alte. Beleg: **Jenkins & Dallenbach (1924)**. Im Design wird die **erste Liste (A-B)** getestet. (F. 42–44)',
            },
            {
              term: 'Paarassoziationslernen (A-B / A-C)',
              text: '**A-B** = Reizwort–Antwort (Katze–Baum); **A-C** = **gleiches Reizwort, neue Antwort** (Katze–Dreck). Experimental- und Kontrollgruppe unterscheiden sich **nur in der jeweils anderen Lernphase**. (F. 43; LB S. 142)',
            },
          ],
        },
        {
          t: 'table',
          head: ['Interferenz', 'Gruppe', 'Lernphase 1', 'Lernphase 2', 'Test'],
          rows: [
            ['**Proaktiv**', 'Experimental', 'A-B', 'A-C', '**A-C**'],
            ['', 'Kontrolle', '–', 'A-C', '**A-C**'],
            ['**Retroaktiv**', 'Experimental', 'A-B', 'A-C', '**A-B**'],
            ['', 'Kontrolle', 'A-B', '–', '**A-B**'],
          ],
          caption:
            'Versuchsdesign mit Paarassoziationen (F. 43). UV = zusätzliche Liste ja/nein; AV = Leistung in der Testliste. Typisches Ergebnis: Experimentalgruppen schlechter – beim Lernen der zweiten wie beim Behalten der ersten Liste (LB S. 142).',
        },
        {
          t: 'study',
          title: 'Schlafen oder wach bleiben',
          source: 'Jenkins & Dallenbach (1924) (F. 44; LB S. 144–145)',
          method:
            'Frage: Zählt nur die **verstrichene Zeit** (Zerfall) oder **was dazwischen passiert** (Interferenz)? Listen sinnloser Silben, danach **Schlaf oder Wachsein** bei **gleich langem Intervall**. UV1 Schlaf vs. wach × UV2 Intervall (1, 2, 4, 8 Std.); AV = richtig erinnerte Silben.',
          result: '**Schlaf:** nach 2 Std. ca. 5,5 Silben, danach **stabil**. **Wach:** nach 2 Std. ca. 2,5, nach 8 Std. ca. 0,5–1,5.',
          takeaway:
            'Gleiche Zeit, unterschiedlich viel Vergessen → Eindrücke im Wachzustand stören (**retroaktive Interferenz**) → spricht **gegen reinen Zerfall**. Einschränkung: Auch die **Tageszeit** des Lernens zählt (Hockey, Davies & Gray, 1972); **Zerfall und Interferenz tragen beide bei**. Tipp: vor dem Schlafen lernen (Zus. Levin).',
        },
        { t: 'figure', fig: 'jenkins-dallenbach' },
        {
          t: 'study',
          title: 'Proaktive Interferenz und «Release from PI»',
          source: 'Wickens et al. (1976) (F. 45–46)',
          method:
            'Pro Durchgang **3 Wörter**, dann **rückwärts zählen in 7er-Schritten** (verhindert inneres Wiederholen), dann Wiedergabe. Durchgänge 1–4: **Obst**; im Wechseldurchgang eine **andere Kategorie** (Folie: Berufe). [Web] Verschiedene Gruppen wechselten zu **Gemüse, Blumen, Fleisch oder Berufen**; die Kontrolle blieb bei Obst. UV1 Durchgang × UV2 Kategorie im Wechseldurchgang; AV = % korrekt.',
          result:
            'D1 ca. 85–90 % → D2 ca. 35–40 % → D3 ca. 30 % (**PI baut sich auf**). Wechsel: **Berufe** ca. 68 %, Fleisch/Blumen ca. 45 %, Gemüse ca. 33 %, Obst (Kontrolle) ca. 28 %.',
          takeaway:
            'Je **unähnlicher** die neue Kategorie, desto **stärker die Befreiung** → Interferenz ist **bedeutungsabhängig**; Wörter werden schon beim kurzfristigen Behalten **semantisch kodiert**. Tipp: nicht zu viele ähnliche Themen hintereinander lernen (Zus. Levin).',
        },
        { t: 'figure', fig: 'wickens' },
        {
          t: 'defs',
          items: [
            {
              term: 'Befreiung von proaktiver Interferenz (release from PI)',
              text: 'Nach mehreren Durchgängen derselben Kategorie sinkt die Leistung (PI baut sich auf); beim **Wechsel der Kategorie** steigt sie wieder – umso mehr, je **unähnlicher** die neue Kategorie ist → Interferenz ist **bedeutungsabhängig** (Wickens et al., 1976). (F. 45–46)',
            },
          ],
        },
        {
          t: 'study',
          title: 'Interferenz vs. Redundanz',
          source: 'Bradshaw & Anderson (1982) (F. 47–48; LB S. 145–146)',
          method:
            'Wenig bekannte Fakten über Berühmtheiten lernen; Test **sofort** und **nach 1 Woche** (Name als Hinweis). **A:** Einzelfakt (Newton war als Kind emotional instabil). **B:** Zielfakt + 2 **unverbundene** Fakten (Locke). **C:** Zielfakt + 2 **begründende** Fakten (Mozarts Reise nach Paris). UV1 Art der Zusatzinformation × UV2 Testzeitpunkt; AV = Wiedergabe des Zielfakts.',
          result: 'Sofort: A 92 %, **B 80 %**, **C 94 %**. Nach 1 Woche: A 62 %, **B 45 %**, **C 73 %**.',
          takeaway:
            '**A vs. B:** klassischer **Interferenzeffekt**. **A vs. C:** **verbundene** Fakten helfen, v. a. langfristig – der Zielfakt lässt sich aus den anderen **erschliessen** (Inferenz beim Abruf). Das **schränkt die Interferenztheorie ein**.',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Redundanz (Bradshaw & Anderson)',
              text: 'Zusätzliche, **zusammenhängende (begründende)** Fakten schützen vor Vergessen, weil sich der Zielfakt beim Abruf **erschliessen** lässt (Inferenz). **Unverbundene** Zusatzfakten **interferieren**. (F. 47–48; LB S. 146)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: [
            '**Proaktiv vs. retroaktiv** ist nach der **Richtung der Störung** benannt: proaktiv = Früheres stört Späteres. Im Design wird bei **proaktiv die zweite Liste (A-C)**, bei **retroaktiv die erste (A-B)** getestet.',
            '**Jenkins & Dallenbach** belegen **retroaktive**, **Wickens** **proaktive** Interferenz.',
            '**Mehr Fakten ≠ immer Interferenz:** verbundene Fakten wirken **redundant** und helfen.',
            'Quellen-Hinweis: Die Folie nennt «Wickens & Dalezman», die Originalarbeit hat drei Autoren (+ Eggemeier). Levins Unterlagen nennen «Wickens (1972)».',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Interferenz reduzieren (Leitfrage, Zus. Levin)',
          text: 'Vor dem **Schlafen** lernen · pro Tag **wenige, unähnliche** Themen · Neues mit **bekanntem, relevantem Wissen verknüpfen** und begründen statt isolierte Fakten sammeln (Redundanz, F. 48).',
        },
      ],
    },
    /* ═════════ Gedächtnis Teil 3: noch aus Levins Zusammenfassung ═════════ */
    {
      id: 'alltag',
      title: 'Teil 3 · Blitzlichterinnerungen (Zus. Levin)',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          title: 'Noch aus Levins Zusammenfassung',
          text: 'Zu **Gedächtnis Teil 3** (Alltagsgedächtnis, Falschinformation) gibt es noch keine eigene Zusammenfassung. Die folgenden Abschnitte stammen aus **Levins Unterlagen des Vorjahres** – sobald die Folien da sind: abgleichen, bei Abweichungen gilt die Folie. (Zus. Levin)',
        },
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
      title: 'Teil 3 · Falschinformationseffekt (Zus. Levin)',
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
