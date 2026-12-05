import type { Chapter } from '../model';

export const kapMethoden: Chapter = {
  id: 'methoden',
  nr: 9,
  short: 'Methoden',
  title: 'Transferaufgabe: Methoden der Persönlichkeitsforschung',
  pages: 'Foliensatz 13 · 47 Folien (Podcast, flipped classroom)',
  lit: 'Weber & Rammsayer (2011), Kap. 2 (Kap. 1 ergänzend)',
  color: '#475569',
  kern: [
    'Methodenwahl: Ist das Phänomen **introspektiv zugänglich**? Gibt es Probleme mit **sozialer Erwünschtheit**?',
    'Der **Selbstbericht** (Fragebogen) ist die dominierende Methode: ökonomisch, aber kognitiv anspruchsvoll und verfälschbar. (F. 7, 10)',
    'Gütekriterien sind **hierarchisch**: ohne Objektivität keine Reliabilität, ohne Reliabilität keine Validität. (F. 8)',
    '**Cattells Datenquellen:** Q-Daten (Fragebogen), L-Daten (Life record), T-Daten (Test). (F. 9, 12, 46)',
    '**Verhaltensspuren** (Räume, Likes, Sprache) erlauben Persönlichkeitsurteile. (F. 13–19)',
    '**Verhaltensbeobachtung** ist geplant und standardisiert; weniger verfälschbar, aber sehr aufwendig. (F. 23, 45)',
    '**FACS:** 44 Action Units; trennt **Beschreibung von Interpretation**. Duchenne-Lächeln = **AU 6 + AU 12**. (F. 28–44)',
  ],
  sections: [
    {
      id: 'selbstbericht',
      title: 'Selbstbericht und Gütekriterien',
      blocks: [
        {
          t: 'p',
          text: 'Der Selbstbericht erfasst **introspektiv zugängliche** Eigenschaften, Zustände und Gefühle – ein «subjektiver» Indikator, als Selbst- oder Fremdeinschätzung. Konstruktion nach **KTT** oder **IRT**; die Gütekriterien stehen im Testhandbuch; für die Einzelfalldiagnostik braucht es eine gute **Normierung**. (F. 7)',
        },
        {
          t: 'table',
          head: ['Gütekriterium', 'Arten'],
          rows: [
            ['**Objektivität**', 'Durchführungs-, Auswertungs-, Interpretationsobjektivität'],
            ['**Reliabilität**', 'innere Konsistenz, Retest-, Paralleltest-Korrelation'],
            ['**Validität**', 'Inhalts-, Konstrukt- (konvergent, diskriminant, faktoriell), Kriteriumsvalidität'],
          ],
          caption: 'Hauptgütekriterien (F. 8). Bühner (2011) nennt zusätzlich die Skalierbarkeit (umstritten).',
        },
        {
          t: 'callout',
          tone: 'merke',
          text: '**Hierarchie:** Ohne **Objektivität** keine **Reliabilität**, ohne Reliabilität keine **Validität**. (F. 8)',
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Vorteile (F. 10)',
              bullets: ['leicht einsetzbar, Gruppentestung, kostengünstig', 'objektive Auswertung (geschlossenes Antwortformat)', 'mit Normierung ist Einzelfalldiagnostik möglich'],
            },
            {
              title: 'Nachteile (F. 10)',
              bullets: [
                '**kognitive Anforderungen** (Sprache, Gedächtnis, Selbstreflexion)',
                'nicht alles ist abfragbar',
                '**Antwortstile** (z. B. Extremkategorien meiden)',
                'Motivation: **Faking good/bad**, Reaktanz, Selbstdarstellung und Selbsttäuschung',
              ],
            },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Selbstbericht',
              text: 'Fragebogen- oder Interviewangaben einer Person über sich (oder als Fremdeinschätzung über andere); erfasst introspektiv Zugängliches; dominierende, ökonomische, aber verfälschbare Methode der Persönlichkeitsforschung. (F. 7, 10)',
            },
            {
              term: 'Faking good / faking bad',
              text: 'Motivierte Verfälschung im Selbstbericht: sich besser oder schlechter darstellen, als man ist (F. 10). [Ergänzung] Typisch: faking good in der Bewerbung.',
            },
          ],
        },
      ],
    },
    {
      id: 'cattell',
      title: 'Datenquellen nach Cattell (1965)',
      blocks: [
        {
          t: 'table',
          head: ['Datenquelle', 'Was', 'Beispiele'],
          rows: [
            ['**Q-Daten** (Questionnaire)', 'geäusserte bzw. erfragte Angaben; freie Angaben oder Fragebogen (Selbst- und Fremdrating)', 'Interessenfragebogen (F. 9)'],
            ['**L-Daten** (Life record)', '«manifeste» Daten aus dem Lebenslauf, die sich in Taten zeigen', 'freiwillige Aktivitäten, Berufsausübung, Freizeit, Vereinsmitgliedschaft; Verhaltensbeobachtung und Verhaltensspuren (F. 12)'],
            ['**T-Daten** (Test data)', 'unter kontrollierten Bedingungen erhoben, von der Testperson **nicht direkt beeinflussbar**', 'Leistungstests, physiologische Reaktionen (z. B. Hautleitwert), Beschäftigungsdauer mit Objekten, **FACS** (F. 46)'],
          ],
          caption: 'Drei Datenquellen der Persönlichkeitsforschung nach Cattell (1965)',
        },
        { t: 'widget', w: 'cattell-daten' },
        {
          t: 'defs',
          items: [
            { term: 'Q-Daten', text: 'Questionnaire data nach Cattell: geäusserte bzw. erfragte Angaben (freie Angaben, Fragebogen, Selbst- und Fremdrating), z. B. Interessenfragebogen. (F. 9)' },
            { term: 'L-Daten', text: 'Life-record data nach Cattell: «manifeste» Daten aus dem Lebenslauf, die sich in Taten zeigen (freiwillige Aktivitäten, Beruf, Freizeit); auch Verhaltensbeobachtung und Verhaltensspuren. (F. 12)' },
            { term: 'T-Daten', text: 'Test data nach Cattell: unter kontrollierten Bedingungen erhoben und von der Testperson nicht direkt beeinflussbar (Leistungstests, physiologische Reaktionen, FACS). (F. 46)' },
          ],
        },
      ],
    },
    {
      id: 'spuren',
      title: 'Verhaltensspuren und Sprache',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Verhaltensspuren (Verhaltensresiduen)',
              text: 'Spuren, die Personen in ihrer Umgebung hinterlassen und die zeigen, wie sie sich gerne sehen (Gosling et al. 2002): Social-Media-Profile, Zimmer, Wohnung. «**A room with a cue**»: Beobachtende beurteilen Bewohner*innen nur anhand von Büros oder Schlafzimmern. (F. 13–14)',
            },
          ],
        },
        {
          t: 'p',
          text: '**Facebook-Likes:** Computer-Urteile (Kosinski; Youyou et al. 2015) erreichen *r* = .56 und sind treffsicherer als menschliche Urteile (*r* = .49) – vgl. Kapitel 1. (F. 15–16)',
        },
        {
          t: 'study',
          title: 'Persönlichkeit aus Sprache (language-based assessment, LBA)',
          source: 'Park et al. 2015 (F. 17–19)',
          method: '4824 Facebook-Nutzende; NEO-PI-R und Fremdratings; offene (datengetriebene) Analyse ihrer Sprache.',
          result: 'Hohe N → mehr «ich», «mein»; hohe E → mehr positive Emotionswörter. Konvergenz mit dem Selbstbericht im Mittel r = .38 (O .43, C .37, E .42, A .35, N .35); mit Freundesurteilen .24; Retest (6 Monate) .70; diskriminante Validität schlechter als bei Fragebogen.',
          takeaway: 'Sprachbasierte Messung ist **valide, stabil, ökonomisch und rückwirkend** möglich – aber Gefühl der Machtlosigkeit und Gefahr von **Datenmissbrauch** → nur durch geschulte Personen.',
        },
        {
          t: 'list',
          title: 'Nonverbales Verhalten und Persönlichkeit (F. 21)',
          items: [
            '**Extravertierte** lächeln öfter, länger und intensiver, zeigen mehr soziale Lächeln und unterdrücken Verachtung.',
            'Personen mit **hohem N und hohem E** zeigen weniger positive Emotionen als solche mit tiefem N und hohem E → **Trait-Kombinationen** beachten.',
            '**Hoher N:** mehr negativer Ausdruck; teils aber **weniger** Ausdruck, um Aufmerksamkeit zu vermeiden.',
          ],
        },
      ],
    },
    {
      id: 'facs',
      title: 'Verhaltensbeobachtung und FACS',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Verhaltensbeobachtung',
              text: '**Geplante und standardisierte** Beobachtung; die zu beobachtenden Merkmale werden vorher festgelegt (≠ Alltagsbeobachtung). Die Person wird nicht selbst befragt. Weniger verfälschbar, aber sehr aufwendig. (F. 23, 45)',
            },
          ],
        },
        {
          t: 'p',
          text: 'Mimik ist wichtig für Therapie, Medizin, Gericht, Personalauswahl, Lehrpersonen, Poker … (Ekman & Friesen 2003). **Paul Ekman** wollte Darwin widerlegen und wurde zum Fürsprecher: Grundemotionen werden **kulturübergreifend ähnlich** ausgedrückt (Studien bei schriftlosen Kulturen). (F. 24–26)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'FACS (Facial Action Coding System)',
              text: 'Ekman, Friesen & Hager (2002): kodiert **alle** mimischen Veränderungen anatomisch in **44 Action Units**. Keine 1:1-Entsprechung Muskel ↔ AU. Erst **Beschreibung**, dann **Interpretation**. (F. 28–35)',
            },
            {
              term: 'Action Unit (AU)',
              text: 'Kleinste sichtbare mimische Einzelbewegung im FACS, z. B. AU 6 Wangenheber, AU 12 Mundwinkelzieher; Intensität von A (schwach) bis E (maximal). (F. 28–35)',
            },
            {
              term: 'Duchenne-Lächeln',
              text: 'Echtes («felt») Lächeln = **AU 6 + AU 12** (Augenringmuskel hebt die Wangen + Mundwinkelzieher). AU 12 allein kann gestellt sein. (F. 42, 44)',
            },
          ],
        },
        { t: 'widget', w: 'facs' },
        {
          t: 'table',
          head: ['Action Unit', 'Bewegung'],
          rows: [
            ['**AU 1 / AU 2**', 'innerer / äusserer Brauenheber'],
            ['**AU 4**', 'Brauensenker'],
            ['**AU 6**', 'Wangenheber (Orbicularis oculi, Augenringmuskel)'],
            ['**AU 9**', 'Naserümpfer'],
            ['**AU 12**', 'Mundwinkelzieher'],
            ['**AU 15**', 'Mundwinkelsenker'],
            ['**AU 25 / AU 26**', 'Lippen geteilt / Kiefer fällt'],
          ],
          caption: 'Beispiele für Action Units. Kodiert werden Häufigkeit, **Intensität** (A–E), Asymmetrie, Timing (onset – apex – offset) und Dauer; die Gesichtshälften getrennt. Analyse live, per Foto (vs. neutral) oder Video (Zeitlupe, Bild für Bild). (F. 28–35)',
        },
        {
          t: 'callout',
          tone: 'beispiel',
          title: 'Beschreibung statt Interpretation',
          text: 'FACS kodiert nicht «überrascht», sondern: **Brauen gehoben** (AU 1 + 2), **Augen aufgerissen**, **Lippen geteilt** (AU 25), **Kiefer fällt** (AU 26). Die Deutung als Emotion folgt erst danach. (F. 28–35)',
        },
        {
          t: 'list',
          title: 'Arten des Lächelns (Ekman & Friesen 1982; F. 43)',
          items: [
            '**felt** – echtes Lächeln (Duchenne)',
            '**false** – unterteilt in **masking** (überdeckt eine andere Emotion) und **phony** (gespielt, ohne Gefühl)',
            '**miserable** – Lächeln trotz Leid',
          ],
        },
        {
          t: 'p',
          text: '**Nutzen** (F. 31, 39): echte, maskierte, unterdrückte und vorgetäuschte Emotionen unterscheiden; **Mikroexpressionen**; «**Kanaldiskrepanzen**» (Worte ≠ Mimik); rund **20 Arten des Lächelns**. Erweiterung: **Motion-Capture** für Ganzkörperbewegungen. (F. 47)',
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Fazit (F. 45)',
          text: [
            '**FACS** ist zuverlässig, objektiv und trennt Beschreibung und Interpretation; genutzt in der Forschung zu Emotion, Schmerz und Therapie.',
            '**Verhaltensbeobachtung** allgemein: weniger verfälschbar, weniger Motivationsprobleme – aber **sehr aufwendig**.',
          ],
        },
      ],
    },
  ],
};
