import type { Chapter } from '../model';

export const kapBehaviorismus: Chapter = {
  id: 'behaviorismus',
  nr: 7,
  short: 'Behaviorismus',
  title: 'Transferaufgabe: Behaviorismus (Watson, Skinner)',
  pages: 'Foliensatz 12 · 20 Folien',
  lit: 'Rammsayer & Weber (2016), Kap. 4 · Konditionieren: siehe auch Entwicklungspsychologie',
  color: '#0d9488',
  kern: [
    'Der Behaviorismus braucht **keine feste Persönlichkeitsstruktur**: Verhalten ist Anpassung an situative Reize → **keine Verhaltenskonsistenz**.',
    'Nur **beobachtbares Verhalten** zählt; latente Konstrukte (Traits) sind kein Gegenstand. (F. 7)',
    '**Watson:** Persönlichkeit = **Endprodukt der Gewohnheitssysteme**; er leugnet die Vererbung psychischer Merkmale (extreme **Nurture**-Position). (F. 8–10)',
    'Angeboren sind nach Watson nur **Furcht, Wut und Liebe**; alle anderen emotionalen Reaktionen sind konditioniert («**Little Albert**»). (F. 11–13)',
    '**Skinner:** operantes Konditionieren – das Auftreten von Verhalten hängt von seinen **Konsequenzen** ab. (F. 16–19)',
    'Bewertung: **+** Betonung situativer Einflüsse; **−** ignoriert Kognition und Biologie → Weiterentwicklung durch die **soziale Lerntheorie**. (F. 20)',
  ],
  sections: [
    {
      id: 'watson',
      title: 'John B. Watson (1878–1958)',
      blocks: [
        {
          t: 'p',
          text: '«**Psychology as the behaviorist views it**» (1913): streng experimentell, gegen «subjektive» Ansätze (auch gegen Freud). Gegenstand sind **objektiv beobachtbares Verhalten** und die physikalischen Bedingungen (Reize). Kennt man alle Bedingungen, ist Verhalten **perfekt vorhersagbar**. (F. 7)',
        },
        {
          t: 'callout',
          tone: 'achtung',
          text: 'Watson **leugnet die Vererbung** von Fähigkeiten, Begabungen und Temperament (Watson 1968) – das ist heute durch die **Verhaltensgenetik widerlegt** (vgl. Kapitel Anlage und Umwelt). (F. 8)',
        },
        { t: 'figure', fig: 'watson' },
        {
          t: 'steps',
          items: [
            { title: 'Ungelernte Verhaltensweisen', text: 'Schreien, Lächeln, Saugen' },
            { title: 'Reaktionen auf die Umwelt', text: 'werden als Reaktionen auf die Umwelt genutzt und koordiniert' },
            { title: 'Gewohnheitssysteme', text: 'jede Reaktion entwickelt sich zu einem Gewohnheitssystem (bis ca. 100, z. B. «Ehe»)' },
            { title: 'Persönlichkeit', text: 'die Systeme werden immer komplexer und differenzierter → Persönlichkeit (F. 9)' },
          ],
        },
        {
          t: 'defs',
          items: [
            {
              term: 'Persönlichkeit nach Watson',
              text: '**Endprodukt unserer Gewohnheitssysteme**; die «Summe der Aktivitäten, die durch lange Verhaltensbeobachtung aufgedeckt werden können». (F. 10)',
            },
            {
              term: 'Gewohnheitssystem (Watson)',
              text: 'Koordinierte, gelernte Reaktionen, die aus ungelernten Verhaltensweisen hervorgehen und immer komplexer werden (bis ca. 100 Systeme, z. B. «Ehe»). (F. 9)',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          title: 'Vergleich mit Eysenck',
          text: 'Bei **Eysenck** sind Habits eine Ebene **unter** den Traits (spezifische Reaktion → Habit → Trait → Superfaktor). Bei **Watson** gibt es **nur Habits** – keine Traits darüber. (F. 9–10)',
        },
      ],
    },
    {
      id: 'albert',
      title: '«Little Albert» und Persönlichkeitsveränderung',
      blocks: [
        {
          t: 'study',
          title: '«Little Albert»',
          source: 'Watson & Rayner 1920 (F. 11–13)',
          method: 'Ein Kleinkind berührt eine weisse Ratte; gleichzeitig wird laut auf eine Stahlstange geschlagen (klassisches Konditionieren).',
          result: 'Nach 7 Kopplungen zeigt das Kind Angst vor der Ratte und **generalisiert** sie auf andere pelzige Objekte.',
          takeaway: 'Angeboren sind nach Watson nur **Furcht, Hass/Wut und Liebe**; alle anderen emotionalen Reaktionen sind **konditioniert**. Ethisch höchst problematisch (keine Einwilligung, nicht rückgängig gemacht).',
        },
        {
          t: 'list',
          title: 'Persönlichkeitsveränderung nach Watson (F. 14)',
          items: [
            '**aktives Erlernen** neuer Verhaltensweisen',
            '**aktives Entkonditionieren**',
            '**Nichtgebrauch** (Verhalten verkümmert)',
            'Voraussetzung: eine **veränderte Umwelt**',
          ],
        },
      ],
    },
    {
      id: 'skinner',
      title: 'B. F. Skinner (1904–1990): operantes Konditionieren',
      blocks: [
        {
          t: 'defs',
          items: [
            {
              term: 'Operantes Konditionieren',
              text: 'Lernen am Erfolg (Skinner): **Operante Reaktionen** sind Verhaltensweisen, mit denen man mit der Umwelt «operiert». Ihr Auftreten hängt weniger von auslösenden Reizen als von den **Konsequenzen** ab. (F. 16)',
            },
            { term: 'Positive Verstärkung', text: 'Auf ein Verhalten folgt ein **angenehmer Reiz** → das Verhalten wird **häufiger**. (F. 16–18)' },
            { term: 'Negative Verstärkung', text: 'Ein **unangenehmer Reiz wird beendet** → das Verhalten wird **häufiger**. Nicht mit Bestrafung verwechseln! (F. 16–18)' },
            { term: 'Bestrafung', text: 'Auf ein Verhalten folgt eine **unangenehme Folge** → das Verhalten wird **seltener**. (F. 16–18)' },
            { term: 'Löschung (Extinktion)', text: 'Ein Verhalten wird **nicht mehr verstärkt** → es wird **seltener**. (F. 16–18)' },
          ],
        },
        {
          t: 'table',
          head: ['Konsequenz', 'Was passiert', 'Verhalten'],
          rows: [
            ['**Positive Verstärkung**', 'angenehmer Reiz folgt', '↑'],
            ['**Negative Verstärkung**', 'unangenehmer Reiz wird beendet', '↑'],
            ['**Bestrafung**', 'unangenehme Folge', '↓'],
            ['**Löschung**', 'keine Verstärkung mehr', '↓'],
          ],
          caption: 'Konsequenzen im operanten Konditionieren (F. 16–18)',
        },
        { t: 'widget', w: 'verstaerkung' },
        {
          t: 'list',
          title: 'Arten positiver Verstärker (F. 18)',
          items: [
            '**materiell** («Schoggi»)',
            '**sozial** (Lob)',
            '**Handlungsverstärker** (gemeinsame Zeit, Aktivität)',
            '**generalisierte Verstärker** (Geld – eintauschbar)',
          ],
        },
        {
          t: 'compare',
          items: [
            { title: 'Kontinuierliche Verstärkung', sub: 'jedes Mal', bullets: ['**schnelles** Lernen', '**geringe** Löschungsresistenz', 'Beispiel: Getränkeautomat – gibt er nichts mehr, hört man sofort auf'] },
            { title: 'Intermittierende Verstärkung', sub: 'nur manchmal', bullets: ['**langsameres** Lernen', '**löschungsresistenter**', 'Beispiel: Bonusprogramme'] },
          ],
        },
        {
          t: 'list',
          title: 'Komplexes Verhalten aufbauen (F. 19)',
          items: [
            '**Sukzessive Approximation** (shaping): schrittweise Annäherung, z. B. Tauben spielen Pingpong.',
            '**Verkettung:** einzelne Schritte werden zu einer Kette verbunden, z. B. mit Besteck essen.',
          ],
        },
      ],
    },
    {
      id: 'bewertung',
      title: 'Bewertung',
      blocks: [
        {
          t: 'compare',
          items: [
            { title: 'Pro (F. 20)', bullets: ['Betonung **situativer und umweltbezogener** Einflüsse'] },
            { title: 'Contra (F. 20)', bullets: ['wird der Komplexität des Menschen nicht gerecht', 'vernachlässigt **kognitive Prozesse**', 'vernachlässigt **biologische Einflüsse**'] },
          ],
        },
        {
          t: 'callout',
          tone: 'merke',
          text: 'Der Behaviorismus **bestreitet Konsistenz** – die Eigenschaftstheorie setzt sie voraus. Die Kritik an Behaviorismus (fehlende Kognition) führte zur **kognitiven Wende** und zur **sozialen Lerntheorie** (Rotter, Bandura). (F. 20)',
        },
      ],
    },
  ],
};
