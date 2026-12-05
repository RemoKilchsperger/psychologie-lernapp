import type { Chapter } from '../model';

export const kapPsychopathie: Chapter = {
  id: 'psychopathie',
  nr: 13,
  short: 'Psychopathie',
  title: 'Psychopathie',
  pages: 'Foliensatz 10 · 40 Folien',
  lit: 'persönlichkeitspsychologische (nicht klinische) Perspektive; optionale Literatur wird nicht geprüft',
  color: '#be123c',
  kern: [
    'Psychopathie ist **keine eigenständige Diagnose** (nicht in ICD-10/DSM-5), sondern eine **Extremform der dissozialen/antisozialen Persönlichkeitsstörung (APD)**. (F. 17, 40)',
    '**Dunkle Triade:** Narzissmus, Machiavellismus, Psychopathie (Dirty Dozen); gemeinsamer Kern = **niedrige Verträglichkeit**. (F. 6, 14)',
    '**Kritisches Lesen:** kleine Korrelationen (*r* ≈ .1) sind bei grossem *N* signifikant, aber praktisch bedeutungslos; Korrelation ≠ Kausalität. (F. 8–13)',
    '**Prävalenz:** 1–3 % der Bevölkerung, 20–30 % im Gefängnis, ca. 4 % im Management. (F. 23)',
    'Erfassung: Selbstbericht problematisch (**Lügen ist ein Kernmerkmal**); die **PCL-R** (Hare) gilt als State of the Art. (F. 24–29)',
    'Big Five: **sehr geringe Verträglichkeit** (−.52) und **geringe Gewissenhaftigkeit** (−.36); dimensional = oberes Ende von Eysencks **P**. (F. 18, 31–32)',
    'Bester Prädiktor für **Gewalt** – aber kein Determinismus; «erfolgreiche» Psychopathie (IQ als Moderator). Ursprung in der Kindheit, ca. **50 % genetisch**. (F. 34–39)',
  ],
  sections: [
    {
      id: 'triade',
      title: 'Dunkle Triade und kritisches Lesen',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Dunkle Triade',
              text: '**Narzissmus** (grandioses Selbst), **Machiavellismus** (manipulatives Ausnutzen) und **Psychopathie** (Empathielosigkeit, Impulsivität); gemeinsamer Kern: **niedrige Verträglichkeit** (−V). (F. 6, 14)',
            },
            {
              term: 'Dirty Dozen',
              text: 'Kurzfragebogen zur Dunklen Triade: **12 Items**, je 4 für Narzissmus, Machiavellismus und Psychopathie. Normen (Küfner et al.): die Psychopathie-Skala hat die **geringste Reliabilität** (α ≈ .60–.72); Männer erzielen höhere Werte. (F. 6–7)',
            },
          ],
        },
        { t: 'figure', fig: 'dunkle-triade' },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Fazit Dunkle Triade (F. 14)',
          text: [
            'Populär und ökonomisch; geeignet für **grosse Stichproben** und Gruppeneffekte.',
            '**Geringe Verträglichkeit** erklärt viel Varianz; **Honesty-Humility** (6. Faktor im HEXACO-Modell) ist ein guter Erklärungsfaktor.',
          ],
        },
        {
          t: 'study',
          title: '«Wer Bier und Kaffee mag, dürfte ein Psychopath sein»',
          source: 'Sagioglou & Greitemeyer 2016 (F. 8–13)',
          method: 'Fragebogenstudie mit N = 953: Vorliebe für bittere Geschmäcker und dunkle Persönlichkeitsmerkmale.',
          result: 'Bitterpräferenz hängt mit Alltagssadismus und Psychopathie zusammen – aber nur mit r ≈ .05–.10.',
          takeaway: 'Signifikanz bei grossem N ≠ **praktische Bedeutsamkeit**; keine Aussage über Einzelpersonen, **keine Kausalität**; Selbstbericht bei Psychopathie fragwürdig. Analog: Schokoladenkonsum ↔ Nobelpreise r = .79 – Drittvariable **Wohlstand**.',
        },
        { t: 'figure', fig: 'korrelationen' },
        { t: 'widget', w: 'korrelation-r' },
      ],
    },
    {
      id: 'begriff',
      title: 'Terminologie und Einordnung',
      blocks: [
        {
          t: 'p',
          text: 'Psychopathie hat eine lange Vorgeschichte; der moderne Begriff geht auf **Hervey Cleckley** («**The Mask of Sanity**») zurück. **Robert Hare** entwickelte 1980 das erste Instrument (PCL). (F. 15)',
        },
        {
          t: 'table',
          head: ['Merkmale (Hare 1996)', 'Zugrunde liegende Dysfunktion'],
          rows: [
            ['Egozentrik, Impulsivität, Verantwortungslosigkeit, oberflächliche Emotionen, Mangel an Empathie, Schuld und Reue', '**affektive Dysfunktion**'],
            ['pathologisches Lügen, Manipulation, Missachtung von Normen', '**manipulatives Geschick, Furchtlosigkeit**'],
            ['Charme, Einschüchterung, Gewalt zur Kontrolle', '**Belohnungsorientierung**'],
          ],
          caption: 'Merkmale der Psychopathie (F. 16)',
        },
        {
          t: 'p',
          text: '**«Nicht nur ein Trait»:** Psychopathie lässt sich als Extremform der Persönlichkeit, als Persönlichkeitsstörung, als Lebensstrategie oder als neurobiologische Abweichung auffassen. (F. 17)',
        },
        {
          t: 'table',
          head: ['', 'Psychopathie', 'Soziopathie'],
          rows: [
            ['**Ursache**', 'genetisch/biologisch, ab Geburt', 'eher Umwelt (Belastung, permissive Erziehung)'],
            ['**Anteil an APD**', '3–15 %', 'ca. 30 %'],
            ['**Bindung/Reue**', 'bindet sich nicht, kaum Reue', 'Bindung an Bezugsgruppe, etwas Reue'],
            ['**Verhalten**', 'weniger impulsiv, plant, oft stabile Anstellung; Therapie macht eher «geschickter»', 'impulsiv, leicht erregbar, Mühe, eine Stelle zu halten'],
          ],
          caption: 'Psychopathie vs. Soziopathie (Johnson 2019) – **nicht im Detail geprüft**. Beide sind keine Diagnosen, erfüllen aber immer die APD-Kriterien; Frauen werden seltener diagnostiziert. (F. 19–21)',
        },
        { t: 'figure', fig: 'kat-dim' },
        {
          t: 'compare',
          items: [
            { title: 'Kategoriales Modell', sub: 'Hare 1981', text: 'Psychopathie und Psychotizismus teilen v. a. **Kriminalitätsmerkmale**; fehlende Empathie korreliert nicht mit P. (F. 22)' },
            { title: 'Dimensionales Modell', sub: 'Eysenck & Eysenck 1976', text: 'Psychopathie = **extremes oberes Ende von P** (Kontinuitätstheorie). (F. 18, 22)' },
          ],
        },
        {
          t: 'table',
          head: ['Gruppe', 'Prävalenz'],
          rows: [
            ['Allgemeinbevölkerung', '**1–3 %**'],
            ['Gefängnis', '**20–30 %** (Männer 25 %, Frauen 16 %)'],
            ['Management', '**ca. 4 %**'],
          ],
          caption: 'Prävalenz der Psychopathie (F. 23)',
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Psychopathie',
              text: 'Extremform der dissozialen/antisozialen Persönlichkeitsstörung (APD), **keine eigenständige ICD-10/DSM-5-Diagnose**; Kernmerkmale: Egozentrik, Empathie-, Schuld- und Reuelosigkeit, oberflächliche Emotionen, Lügen, Manipulation, Impulsivität. Prävalenz 1–3 %. (F. 16–17, 23)',
            },
            {
              term: 'Soziopathie',
              text: 'Abgrenzung zur Psychopathie (Johnson 2019): eher **umweltbedingt**, impulsiver, mit Bindung an eine Bezugsgruppe und etwas Reue; ebenfalls keine Diagnose. Nicht im Detail geprüft. (F. 19–21)',
            },
          ],
        },
      ],
    },
    {
      id: 'pclr',
      title: 'Erfassung: Selbstbericht und PCL-R',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Selbstbericht', bullets: ['PPI-R, LSRP, SRP-III, CAPP-IRS', 'Problem: **Lügen und Manipulieren sind Kernmerkmale**'] },
            { title: 'Fremdeinschätzung', bullets: ['**PCL-R**, PCL:SV (12 Items), PCL:YV (Jugendliche), P-Scan'] },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'PCL-R (Psychopathy Checklist – Revised)',
              text: 'Fremdeinschätzungsinstrument von **Hare (1991)** für erwachsene Straftäter ab 18: **20 Items**, je 0/1/2 Punkte, **max. 40**; Quellen: halbstrukturiertes Interview (fakultativ), Beobachtung und **Aktenlage (obligatorisch)**. Schwellenwert **25**, ab 30 deutlich psychopathisch. State of the Art. (F. 25–29)',
            },
          ],
        },
        {
          t: 'list',
          title: 'Auswertung der PCL-R (F. 26, 29)',
          items: [
            'Jedes Item: **0** (trifft nicht zu), **1** (teilweise), **2** (trifft zu); **X** = keine Information – bis zu 5 fehlende Items sind erlaubt.',
            'Summe max. 40: **0–8** sehr niedrig · **25** Schwellenwert · **30** deutlich psychopathisch · **33–40** sehr hoch. Der Cut-off ist umstritten.',
            'Spezielle Ausbildung nötig, teuer; gute **Kriteriumsvalidität** (Rückfall bei Gewalt- und Sexualdelikten).',
          ],
        },
        { t: 'widget', w: 'pcl-r' },
        { t: 'figure', fig: 'pcl-r' },
        {
          t: 'table',
          head: ['Faktor höherer Ordnung', 'Facette', 'Beispiel-Items'],
          rows: [
            ['**Kern-Dimensionen**', 'interpersonal', 'Selbstdarstellung, übersteigertes Selbstwertgefühl, pathologisches Lügen, Manipulation'],
            ['', 'affektiv', 'keine Gewissensbisse, oberflächliche Gefühle, Gefühlskälte/Mangel an Empathie, keine Verantwortung'],
            ['**Verhaltens-Dimensionen**', 'Lifestyle', 'Stimulationsbedürfnis, parasitäre Orientierung, Fehlen von Zielen, Impulsivität, Verantwortungslosigkeit'],
            ['', 'antisozial', 'unzureichende Ärgerkontrolle, frühe Verhaltensprobleme, Kriminalität, Bewährungsverstösse, polytrope Kriminalität'],
          ],
          caption: 'PCL-R: 2 Faktoren höherer Ordnung, 4 Facetten (F. 27)',
        },
      ],
    },
    {
      id: 'bigfive',
      title: 'Big Five, Kriminalität, «Erfolg», Anlage und Umwelt',
      blocks: [
        { t: 'figure', fig: 'psychopathie-b5' },
        {
          t: 'table',
          head: ['Big-Five-Faktor', 'Korrelation', 'Bedeutung'],
          rows: [
            ['Neurotizismus', '+.16', 'hohe Impulsivität, aber **niedrige Ängstlichkeit**'],
            ['Extraversion', '−.05', 'wenig Wärme, viel Stimulationssuche'],
            ['Offenheit', '−.10', ''],
            ['**Verträglichkeit**', '**−.52**', 'wenig Sanftmut, Altruismus, Bescheidenheit'],
            ['**Gewissenhaftigkeit**', '**−.36**', 'wenig Pflichtbewusstsein, Selbstdisziplin'],
          ],
          caption: 'Psychopathie im Big-Five-Profil (Miller & Lynam 2003; Lynam & Miller 2014). Passt zu Costa & McCrae: P = niedriges A + niedriges C. (F. 31–32)',
        },
        {
          t: 'list',
          items: [
            '**Eysenck (1977):** Kriminalität ist **kontinuierlich** verteilt wie der IQ; Kriminelle bilden das extreme Ende. (F. 33)',
            'Psychopathie sagt Kriminalität mit **mittlerer Effektstärke** vorher und ist der **beste Prädiktor für gewalttätiges Verhalten** – aber nicht jede*r wird kriminell. (F. 34)',
            '**«Erfolgreiche Psychopathen»:** positiver Zusammenhang mit IQ; **IQ als Moderator** (Wall 2013: höhere Intelligenz → weniger Kriminalität trotz Psychopathie). (F. 34)',
          ],
        },
        {
          t: 'list',
          title: '«Successful psychopathy» – ein Oxymoron (F. 35–36)',
          items: [
            '«Erfolg» wird sehr unterschiedlich operationalisiert.',
            'Erklärung 1: **adaptive Traits** (z. B. Charme) sind besonders ausgeprägt.',
            'Erklärung 2: Psychopathie ist nur **schwach ausgeprägt**.',
            'Erklärung 3: **moderated expression model** – Schutzfaktoren wie Intelligenz oder Erziehung mildern den Ausdruck.',
          ],
        },
        {
          t: 'list',
          title: 'Anlage und Umwelt (F. 37–39)',
          items: [
            'Ursprung in der **Kindheit** (antisozial, impulsiv, fehlende Empathie); **hohe Stabilität** zwischen 8 und 16 Jahren.',
            'Ca. **50 % genetisch** bei Jungen (Viding 2007).',
            'Umwelt: Vernachlässigung, depressive Mutter, inhaftierter Elternteil, niedriger SES.',
            '**Cloninger (1975):** gleiche Disposition → bei Männern eher Psychopathie, bei Frauen eher **Borderline**.',
            '**Teufelskreis:** Misshandlung → der Elternteil kann nicht «bonden» (ist selbst psychopathisch oder das Kind zeigt Züge) → Verstärkung der genetischen Prädisposition.',
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Fazit (F. 40)',
          text: [
            'Extremform der APD, auf der Landkarte verankerbar (**P**).',
            'Erfassung mit Vorsicht (Verfälschung); die **PCL-R** eignet sich für Diagnose und Prognose, der Cut-off ist umstritten.',
            'Multifaktoriell; wenige erfolgreiche Therapien.',
            'Erhöhtes Gewaltrisiko, aber **kein Determinismus** – Medien verallgemeinern (Stigmatisierung).',
          ],
        },
      ],
    },
  ],
};
