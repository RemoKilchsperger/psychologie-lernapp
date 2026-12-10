import type { Chapter } from '../model';

/** Quelle: Entwicklungspsychologie_Jugendalter_Zusammenfassung.pdf (VL 9) und Glossar zu Jugendalter. */
export const kap12: Chapter = {
  id: 'jugend',
  nr: 12,
  short: 'Jugendalter',
  title: 'Entwicklungsveränderungen im Jugendalter',
  date: '',
  folien: 'VL 9 · Foliensatz Jugendalter, F. 1–20',
  lohaus: 'Kap. 17 (alle ausser 17.2.4.1 bis Ende) · 2.1.2 (Entwicklungsaufgaben, Havighurst)',
  color: '#d9534f',
  kern: [
    '**Entwicklungsaufgaben** (Havighurst) entstehen aus körperlicher Entwicklung, kulturellem Druck und eigenen Wünschen; frühe Bewältigung erleichtert spätere.',
    '**Pubertät:** Sexual- und Wachstumshormone; Melatonin wird später ausgeschüttet → Verschiebung zum **Abendtyp**.',
    '**Pubertäres Timing** variiert stark (säkularer Trend nach vorne): **früh** ist v. a. für **Mädchen**, **spät** v. a. für **Jungen** ungünstig.',
    'Gehirnumbau: graue Substanz ↓ (Pruning), weisse ↑ (Myelinisierung); **präfrontaler Kortex reift zuletzt** → Reifungsungleichgewicht zum limbischen System (Casey et al., 2008) = Risikophase.',
    'Ab dem Jugendalter mehr Störungen bei Mädchen (internalisierend), Jungen eher externalisierend – siehe Kapitel 13.',
  ],
  sections: [
    {
      id: 'aufgaben',
      title: 'Entwicklungsaufgaben (Havighurst)',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Entwicklungsaufgabe',
              text: 'Herausforderung, die sich **typischerweise jedem Menschen** im Entwicklungsverlauf stellt. Quellen: **körperliche Entwicklung**, **kultureller Druck**, **eigene Wünsche/Erwartungen**. Havighurst (1972): Gute Bewältigung früherer Aufgaben erleichtert spätere. (F. 4–5; LB S. 25)',
            },
          ],
        },
        {
          t: 'list',
          title: 'Aufgaben des Jugendalters nach Havighurst (LB S. 320)',
          items: [
            'Reife Beziehungen zu Gleichaltrigen beider Geschlechter',
            'Geschlechtsrolle übernehmen; den eigenen Körper akzeptieren',
            'Emotionale und ökonomische Unabhängigkeit von den Eltern',
            'Berufswahl/-ausbildung; Vorbereitung auf Partnerschaft und Familie',
            'Intellektuelle Fähigkeiten für Rechte und Pflichten; sozialverantwortliches Verhalten',
            'Werte und ein ethisches System entwickeln',
          ],
        },
        {
          t: 'callout',
          tone: 'ergaenzung',
          text: 'Die Liste ist teils zeitgebunden (1970er). Lohaus betont heute u. a. Sexualität, Berufswahl und Mediennutzung. Identitätsfindung: siehe Kapitel Selbstkonzept. (LB S. 312)',
        },
      ],
    },
    {
      id: 'pubertaet',
      title: 'Pubertät: körperliche Veränderungen',
      blocks: [
        {
          t: 'list',
          title: 'Hormone und Geschlechtsreife (F. 6–7; LB S. 313–315)',
          items: [
            'Auslöser: **Hypothalamus** (Neurokinin B → GnRH) → Hypophyse → **Sexualhormone** (Testosteron, Östrogen) und Wachstumshormon.',
            '**Melatonin** wird weniger und **später am Abend** ausgeschüttet → der Chronotyp verschiebt sich Richtung **Abendtyp** – Konflikt mit frühem Schulbeginn.',
            '**Primäre** (Geschlechtsorgane) und **sekundäre** Geschlechtsmerkmale (Behaarung, Brust, Stimmbruch, Fettverteilung) → Geschlechtsreife (erste Ejakulation bzw. Menarche).',
          ],
        },
        {
          t: 'list',
          title: 'Wachstumsspurt (F. 8; LB S. 108, 313–314)',
          items: [
            'Ausser pränatal und im 1. Lebensjahr nie so schnelles Wachstum; Pubertätsschub bei **Mädchen früher** (ca. 11–12 J.), bei **Jungen später und stärker** (ca. 13–14 J.); abgeschlossen mit ca. 14–18 J.',
            'Körperproportionen ändern sich: Schulter-/Hüftbreite steigt bei Jungen, sinkt bei Mädchen.',
          ],
        },
        { t: 'widget', w: 'wachstum' },
        {
          t: 'list',
          title: 'Pubertäres Timing (F. 9–12; LB S. 313–314)',
          items: [
            'Eintritt: **Mädchen 7–13 J.** (Ø 11), **Jungen 9–14 J.** (Ø 13).',
            'Einflüsse: Genetik/Hormone, Ernährung bzw. Körperfett (zu wenig → Verzögerung), Erkrankungen, extremer Sport.',
            '**Säkularer Trend:** Pubertät tritt über Generationen **früher** ein, v. a. durch bessere Ernährung.',
          ],
        },
        {
          t: 'compare',
          items: [
            {
              title: 'Früher Eintritt',
              bullets: [
                'Kontakt zu älteren Peers → früherer Alkohol-/Drogenkonsum, Delinquenz',
                'bei **Mädchen** internalisierende Symptome (Stimmung, Selbstwert, Körperunzufriedenheit)',
                'Ge, Conger & Elder (2001): früh reife Mädchen zeigen in Klasse 7–12 die **meisten depressiven Symptome**',
              ],
            },
            {
              title: 'Später Eintritt',
              bullets: ['negatives Körperkonzept v. a. bei **Jungen**', 'Hänseleien'],
            },
          ],
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Fazit: Für **Mädchen** ist **frühes**, für **Jungen spätes** Timing ungünstig.',
        },
        { t: 'widget', w: 'timing-depression' },
      ],
    },
    {
      id: 'gehirn',
      title: 'Neurobiologische Veränderungen',
      blocks: [
        {
          t: 'list',
          title: 'Umbau des Gehirns (F. 13; LB S. 314–316)',
          items: [
            'Verstärkter Abbau wenig genutzter Neuronen/Verbindungen → **graue Substanz ↓**.',
            'Zunehmende **Myelinisierung** → **weisse Substanz ↑**. Beides ist Reifung.',
            'Folge: effizientere Informationsverarbeitung, schnellere Reaktion, besseres Gedächtnis.',
            'Umbau **sequenziell, von hinten nach vorne**; der **präfrontale Kortex** (Planung, Handlungskontrolle) reift bis ins frühe Erwachsenenalter (NIMH-Längsschnitt, 5–20 J.).',
          ],
        },
        {
          t: 'p',
          text: '**Neurotransmitter:** Ein Teil der **Dopaminrezeptoren** verschwindet, die **Serotonin**ausschüttung sinkt → geringere Stimulation des Belohnungssystems. Folgen: mehr negatives Erleben (**juvenile Anhedonie**), höhere Stressempfindlichkeit, **stärkere Reize** nötig für positive Gefühle (Alkohol, Risiko). (F. 14; LB S. 315)',
        },
        {
          t: 'study',
          title: 'Reifungsungleichgewicht (Dual-Systems-Modell)',
          source: 'Casey et al., 2008',
          age: 'Adoleszenz',
          method: 'Modell der Reifung zweier Hirnsysteme über Kindheit, Jugend und Erwachsenenalter.',
          result: 'Limbische Belohnungsareale reifen **früh und schnell**, der präfrontale Kortex (Impulskontrolle, Planen) **langsamer**. Die Lücke ist in der Adoleszenz am grössten.',
          takeaway: 'In emotionalen Situationen «gewinnt» das limbische System → **Risikoverhalten**, emotionaler Reaktionsstil. (F. 15; LB S. 315)',
        },
        { t: 'widget', w: 'casey' },
        {
          t: 'defs',
          items: [
            {
              term: 'Jugendegozentrismus (Elkind)',
              text: 'Kognitive Besonderheit der Jugend trotz formal-operationalem Denken: **imaginäres Publikum** (das Gefühl, alle schauen auf einen und bewerten einen) und der Glaube an die eigene **Einzigartigkeit** → Überdramatisierung. Nicht verwechseln mit dem Egozentrismus präoperationaler Kinder (Piaget). (Zus. Levin; LB Kap. 17.2)',
            },
          ],
        },
      ],
    },
    {
      id: 'ueberblick-stoerungen',
      title: 'Ausblick: Entwicklungsprobleme',
      blocks: [
        {
          t: 'list',
          items: [
            'Kindheit: oft höhere Prävalenz bei **Jungen**; Jugend: deutlicher Anstieg bei **Mädchen**. (F. 16; LB S. 367)',
            '**Depression** (Kernsymptome Niedergeschlagenheit, Interessenverlust, Antriebslosigkeit), Geschlechtsunterschied ab ca. 13 J.; Depression erhöht das Suizidrisiko. (F. 17–20)',
            'Ausführlich mit den Lohaus-Inhalten aus Kap. 19 im **Kapitel 13 «Entwicklungsabweichungen im Jugendalter»**.',
          ],
        },
        { t: 'widget', w: 'cdi-geschlecht' },
      ],
    },
    {
      id: 'glossar',
      title: 'Prüfungsbegriffe aus dem Glossar',
      blocks: [
        {
          t: 'callout',
          tone: 'pruefung',
          text: 'Begriffe aus dem «Glossar zu Jugendalter». Depression, Delinquenz, Ruminieren und Suizid stehen im Kapitel 13, Prävalenz im Kapitel 2.',
        },
        {
          t: 'defs',
          items: [
            { term: 'Pubertät', text: 'Phase der **körperlichen Geschlechtsreifung** im Übergang von der Kindheit zum Jugendalter: hormonell ausgelöst (Hypothalamus → Hypophyse → Sexualhormone), mit Wachstumsspurt und Ausbildung der Geschlechtsmerkmale. (F. 6–8; LB S. 313)' },
            { term: 'Sexualhormone', text: 'Hormone wie **Testosteron** und **Östrogen**, die in der Pubertät vermehrt ausgeschüttet werden und die Geschlechtsmerkmale sowie Geschlechtsreife bewirken. (F. 6)' },
            { term: 'Melatonin', text: 'Schlafhormon. In der Pubertät **weniger und später** am Abend ausgeschüttet → Jugendliche werden später müde und sind morgens müde (Abendtyp). (F. 6; LB S. 315)' },
            { term: 'Chronotypen', text: 'Individuelle Ausprägung des Schlaf-Wach-Rhythmus: **Morgentyp** («Lerche») vs. **Abendtyp** («Eule»). Im Jugendalter Verschiebung zum Abendtyp – Konflikt mit frühem Schulbeginn. (F. 6)' },
            { term: 'Primäre Geschlechtsmerkmale', text: 'Die **Geschlechtsorgane** selbst (Fortpflanzungsorgane), die in der Pubertät ausreifen. (F. 7)' },
            { term: 'Sekundäre Geschlechtsmerkmale', text: 'Äussere Merkmale ohne direkte Fortpflanzungsfunktion: **Behaarung, Brust, Stimmbruch, Fettverteilung**. (F. 7)' },
            {
              term: 'Pubertäres Timing',
              text: '**Zeitpunkt des Pubertätseintritts** im Vergleich zu Gleichaltrigen (Mädchen 7–13 J., Jungen 9–14 J.). Früh ungünstig v. a. für Mädchen (internalisierend, Substanzkonsum), spät ungünstig v. a. für Jungen (Körperkonzept). (F. 9–12)',
            },
            { term: 'Säkularer Trend', text: 'Über **Generationen früherer** Pubertätseintritt (und grössere Körpergrösse), v. a. durch bessere Ernährung. (F. 10)' },
            {
              term: 'Peers',
              text: '**Gleichaltrige** bzw. Personen mit ähnlichem Entwicklungsstand; im Jugendalter zunehmend wichtige Sozialisationsinstanz (Identität, Unterstützung) – aber auch Risiko (ältere Peers bei früher Reife, deviante Peers). (F. 11; LB Kap. 15.4)',
            },
            { term: 'Juvenile Anhedonie', text: 'Im Jugendalter erhöhte **Schwierigkeit, Freude zu empfinden**, weil das Belohnungssystem weniger stimuliert wird (weniger Dopaminrezeptoren, weniger Serotonin) → Suche nach stärkeren Reizen. (F. 14; LB S. 315)' },
          ],
        },
      ],
    },
  ],
};
