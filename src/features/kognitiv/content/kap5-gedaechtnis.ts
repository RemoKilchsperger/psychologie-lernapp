import type { Chapter } from '../model';

/**
 * Gedächtnis Teil 1 (F. 1–27; Anderson 2013, Kap. 6–7).
 * Quelle: KogPsy_Gedaechtnis-Teil1_Zusammenfassung.pdf (5 S., Abb. 1–6 → hier Abb. 41–46).
 */
export const kap5: Chapter = {
  id: 'gedaechtnis',
  nr: 5,
  short: 'Gedächtnis',
  title: 'Gedächtnis (Teil 1)',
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
  ],
};
