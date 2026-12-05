import { useMemo, useState } from 'react';
import { Rich } from './Rich';
import { Seg, Shell, SortTrainer, corr, r2, type SortItem } from './WidgetKit';

/* ═════════════════════════ Kapitel 6: Psychoanalyse ═════════════════════════ */

const INST_CATS = [
  { id: 'es', label: 'Es', color: '#dc2626' },
  { id: 'ich', label: 'Ich', color: '#2563eb' },
  { id: 'ueber', label: 'Über-Ich', color: '#059669' },
];
const INST: SortItem[] = [
  { text: '«Ich will das Stück Kuchen – jetzt sofort!»', cat: 'es', why: 'Sofortige Triebbefriedigung = **Lustprinzip**. (F. 21)' },
  { text: '«Wenn ich jetzt esse, verpasse ich den Zug – ich nehme den Kuchen mit.»', cat: 'ich', why: 'Abwägen mit der Aussenwelt = **Realitätsprinzip**. (F. 22)' },
  { text: '«Das gefundene Portemonnaie gebe ich ab – alles andere wäre unrecht.»', cat: 'ueber', why: 'Ethische statt realistische Ziele: Beispiel der Folie. (F. 23)' },
  { text: 'Schuldgefühle nach einer Lüge', cat: 'ueber', why: 'Das Über-Ich sanktioniert mit **Schuld**. (F. 23)' },
  { text: 'Stolz, weil man einer Versuchung widerstanden hat', cat: 'ueber', why: 'Das Über-Ich belohnt mit **Stolz**. (F. 23)' },
  { text: 'Reservoir psychischer Energie, vollständig unbewusst', cat: 'es', why: 'Nur das Es ist vollständig unbewusst. (F. 21, 24)' },
  { text: 'Wahrnehmung, Denken, Gedächtnis, Willkürmotorik', cat: 'ich', why: 'Das sind die **Ich-Funktionen**. (F. 22)' },
  { text: 'vermittelt zwischen Trieben, Gewissen und Aussenwelt', cat: 'ich', why: 'Das Ich ist die Exekutive und Kontrollinstanz. (F. 22)' },
  { text: 'irrational, kein Kontakt zur Aussenwelt', cat: 'es', why: '(F. 21)' },
  { text: 'entsteht aus elterlichen und gesellschaftlichen Normen', cat: 'ueber', why: 'Verinnerlichte Normen, v. a. durch Lösung des Ödipuskomplexes. (F. 23, 26)' },
];

export function Instanzen() {
  return (
    <Shell title="Übung: Es, Ich oder Über-Ich?" note="[Ergänzung] Übungssätze zu den Definitionen der Folien 21–24.">
      <SortTrainer categories={INST_CATS} items={INST} prompt="Welche Instanz spricht bzw. ist gemeint:" />
    </Shell>
  );
}

const PH_CATS = [
  { id: 'oral', label: 'oral (0–1/1,5)', color: '#db2777' },
  { id: 'anal', label: 'anal (1–3)', color: '#b45309' },
  { id: 'phall', label: 'phallisch (3–5)', color: '#7c3aed' },
  { id: 'lat', label: 'Latenz (6–12)', color: '#64748b' },
  { id: 'gen', label: 'genital (12–18)', color: '#059669' },
];
const PH: SortItem[] = [
  { text: 'abhängig, leichtgläubig, wissbegierig', cat: 'oral', why: '**Oral-rezeptiver** Charakter (Fixierung in der oralen Phase). (F. 26)' },
  { text: 'sarkastisch, streitlustig', cat: 'oral', why: '**Oral-aggressiver** Charakter (Beissen/Kauen). (F. 26)' },
  { text: 'Rauchen, übermässiger Genuss', cat: 'oral', why: 'Typisches Beispiel einer oralen Fixierung. (F. 26)' },
  { text: 'ordentlich, pedantisch, stur, geizig', cat: 'anal', why: '**Anal-retentiv** (Zurückhalten). (F. 26)' },
  { text: 'kreativ, produktiv, aber unordentlich', cat: 'anal', why: '**Anal-expulsiv** (Ausscheiden). (F. 26)' },
  { text: 'Sauberkeitserziehung', cat: 'anal', why: 'Zentrales Thema der analen Phase. (F. 26)' },
  { text: 'Ödipuskomplex, Kastrationsangst', cat: 'phall', why: 'Konflikt der phallischen Phase; seine Lösung führt zum **Über-Ich**. (F. 26)' },
  { text: 'übertriebenes Männlichkeits- und Erfolgsstreben', cat: 'phall', why: 'Fixierung in der phallischen Phase (Männer). (F. 26)' },
  { text: 'Ruhephase, Lernen mit Gleichaltrigen', cat: 'lat', why: 'Latenz: keine psychosexuelle Entwicklung, Sozialisation. (F. 26)' },
  { text: 'Entwicklung von Abwehrmechanismen', cat: 'lat', why: 'Entwicklungsziel der Latenzphase. (F. 26)' },
  { text: 'reife Sexualität, Ablösung, Beruf', cat: 'gen', why: '«Stadium des Erwachsenseins». (F. 26)' },
];

export function Phasen() {
  return (
    <Shell title="Übung: Welche Phase steckt dahinter?" note="Zuordnung nach der Phasenlehre (Freud; F. 26). Altersangaben laut Folien.">
      <SortTrainer categories={PH_CATS} items={PH} prompt="Zu welcher Phase gehört" />
    </Shell>
  );
}

/* ═════════════════════════ Kapitel 7: Behaviorismus ═════════════════════════ */

const VS_CATS = [
  { id: 'pos', label: 'positive Verstärkung', color: '#059669' },
  { id: 'neg', label: 'negative Verstärkung', color: '#0891b2' },
  { id: 'str', label: 'Bestrafung', color: '#dc2626' },
  { id: 'loe', label: 'Löschung', color: '#64748b' },
];
const VS: SortItem[] = [
  { text: 'Das Kind räumt auf und bekommt dafür ein Stück Schoggi.', cat: 'pos', why: 'Angenehmer Reiz folgt → Verhalten ↑ (materieller Verstärker).' },
  { text: 'Die Lehrerin lobt eine gute Wortmeldung.', cat: 'pos', why: 'Sozialer Verstärker → Verhalten ↑.' },
  { text: 'Wer sich anschnallt, bringt das nervige Piepsen im Auto zum Verstummen.', cat: 'neg', why: 'Ein **unangenehmer Reiz endet** → Verhalten ↑. Keine Bestrafung!' },
  { text: 'Eine Kopfschmerztablette beendet die Schmerzen – man nimmt sie künftig früher.', cat: 'neg', why: 'Unangenehmer Zustand wird beendet → Verhalten ↑.' },
  { text: 'Nach dem Zuspätkommen gibt es eine Strafaufgabe.', cat: 'str', why: 'Unangenehme Folge → Verhalten ↓.' },
  { text: 'Wer zu schnell fährt, bekommt eine Busse.', cat: 'str', why: 'Unangenehme Folge → Verhalten ↓.' },
  { text: 'Der Getränkeautomat gibt nichts mehr – man wirft kein Geld mehr ein.', cat: 'loe', why: 'Verhalten wird **nicht mehr verstärkt** → ↓ (nach kontinuierlicher Verstärkung schnell).' },
  { text: 'Die Eltern ignorieren das Quengeln konsequent, es hört allmählich auf.', cat: 'loe', why: 'Die bisherige Verstärkung (Aufmerksamkeit) fällt weg → ↓.' },
];

export function Verstaerkung() {
  return (
    <Shell title="Übung: Welche Konsequenz liegt vor?" note="[Ergänzung] Alltagsbeispiele zu den Folien 16–18. Merkhilfe: **positiv/negativ** = Reiz kommt dazu / fällt weg; **Verstärkung** = Verhalten ↑.">
      <SortTrainer categories={VS_CATS} items={VS} prompt="Was liegt vor:" />
    </Shell>
  );
}

/* ═════════════════════════ Kapitel 9: Methoden ═════════════════════════ */

const CD_CATS = [
  { id: 'q', label: 'Q-Daten', color: '#2563eb' },
  { id: 'l', label: 'L-Daten', color: '#d97706' },
  { id: 't', label: 'T-Daten', color: '#059669' },
];
const CD: SortItem[] = [
  { text: 'Interessenfragebogen', cat: 'q', why: 'Erfragte Angaben (Questionnaire). (F. 9)' },
  { text: 'Fremdrating durch die beste Freundin', cat: 'q', why: 'Auch Fremdratings sind erfragte Angaben. (F. 9)' },
  { text: 'Vereinsmitgliedschaften', cat: 'l', why: 'Manifeste Daten aus dem Lebenslauf (Life record). (F. 12)' },
  { text: 'gewählter Beruf und Freizeitaktivitäten', cat: 'l', why: '«Taten» im Lebenslauf. (F. 12)' },
  { text: 'Verhaltensspuren (z. B. Ordnung im Zimmer)', cat: 'l', why: 'Verhaltensbeobachtung und -spuren zählen zu den L-Daten. (F. 12)' },
  { text: 'Hautleitwert beim Betrachten von Bildern', cat: 't', why: 'Physiologische Reaktion unter kontrollierten Bedingungen, nicht direkt beeinflussbar. (F. 46)' },
  { text: 'Leistungstest', cat: 't', why: 'Kontrollierte Bedingungen, nicht direkt beeinflussbar. (F. 46)' },
  { text: 'FACS-Kodierung im Labor', cat: 't', why: 'FACS wird zu den T-Daten gezählt. (F. 46)' },
  { text: 'Beschäftigungsdauer mit einem Objekt', cat: 't', why: '(F. 46)' },
];

export function CattellDaten() {
  return (
    <Shell title="Übung: Cattells Datenquellen Q, L, T" note="Q = Questionnaire, L = Life record, T = Test data. (F. 9, 12, 46)">
      <SortTrainer categories={CD_CATS} items={CD} prompt="Welche Datenquelle ist" />
    </Shell>
  );
}

const AUS = [
  { n: 1, name: 'innerer Brauenheber' },
  { n: 2, name: 'äusserer Brauenheber' },
  { n: 4, name: 'Brauensenker' },
  { n: 5, name: 'Oberlidheber (Augen aufgerissen)' },
  { n: 6, name: 'Wangenheber (Augenringmuskel)' },
  { n: 9, name: 'Naserümpfer' },
  { n: 12, name: 'Mundwinkelzieher' },
  { n: 15, name: 'Mundwinkelsenker' },
  { n: 25, name: 'Lippen geteilt' },
  { n: 26, name: 'Kiefer fällt' },
];
const FACS_PATTERNS: { aus: number[]; text: string }[] = [
  { aus: [6, 12], text: '**Duchenne-Lächeln** (felt smile): AU 6 + AU 12. (F. 42, 44)' },
  { aus: [12], text: 'Nur **AU 12**: Lächeln ohne Augenbeteiligung – kann gestellt sein (z. B. «phony» oder «masking»). (F. 43–44)' },
  { aus: [1, 2, 5, 25, 26], text: 'Typisch für **Überraschung**: Brauen hoch, Augen auf, Lippen geteilt, Kiefer fällt. (F. 28–35)' },
  { aus: [1, 2, 25, 26], text: 'Fast das **Überraschungs**-Muster – es fehlt noch AU 5 (Augen aufgerissen). (F. 28–35)' },
  { aus: [1, 4, 15], text: '[Ergänzung] Typisches Muster bei **Traurigkeit** (EMFACS).' },
  { aus: [9, 15], text: '[Ergänzung] Typisches Muster bei **Ekel** (EMFACS).' },
];

export function Facs() {
  const [on, setOn] = useState<number[]>([12]);
  const toggle = (n: number) => setOn((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n].sort((a, b) => a - b)));
  const key = on.join('+');
  const match = FACS_PATTERNS.find((p) => p.aus.join('+') === key);
  return (
    <Shell
      title="FACS: erst beschreiben, dann deuten"
      note="Wähle Action Units aus. FACS kodiert nur die **Bewegungen**; die Deutung als Emotion ist ein zweiter Schritt. Intensität (A–E), Timing und Asymmetrie werden zusätzlich kodiert. (F. 28–35)"
    >
      <div className="ew-chiprow">
        {AUS.map((a) => (
          <button key={a.n} className={'pk-cat' + (on.includes(a.n) ? ' correct' : '')} aria-pressed={on.includes(a.n)} onClick={() => toggle(a.n)}>
            AU {a.n} · {a.name}
          </button>
        ))}
      </div>
      <div className="pk-detail">
        <p>
          <strong>Beschreibung:</strong> {on.length ? on.map((n) => `AU ${n}`).join(' + ') : 'neutrales Gesicht (keine AU)'}
        </p>
        <p>
          <strong>Mögliche Deutung:</strong> <Rich text={match ? match.text : on.length ? 'Kein Standardmuster – FACS beschreibt trotzdem genau, was sichtbar ist.' : '–'} />
        </p>
      </div>
    </Shell>
  );
}

/* ═════════════════════════ Kapitel 12: Humor ═════════════════════════ */

const EH_CATS = [
  { id: 'h', label: 'Heiterkeit', color: '#f59e0b' },
  { id: 'e', label: 'Ernst', color: '#2563eb' },
  { id: 's', label: 'schlechte Laune', color: '#6b7280' },
];
const EH: SortItem[] = [
  { text: 'Ich lache leicht und oft.', cat: 'h', why: 'Heiterkeit (affektiv) senkt die Schwelle für Lachen.' },
  { text: 'Ich bleibe auch in schwierigen Situationen gelassen und heiter.', cat: 'h', why: 'Facette **heitere Gelassenheit**. (F. 19)' },
  { text: 'Ich plane lieber sachlich, als herumzualbern.', cat: 'e', why: 'Ernst ist die **kognitive** Komponente (Sachlichkeit, Vernunft).' },
  { text: 'Ich ziehe vernünftige Gespräche dem Blödeln vor.', cat: 'e', why: 'Ernst (kognitiv) erhöht die Schwelle.' },
  { text: 'Ich bin oft missmutig und gereizt.', cat: 's', why: 'Schlechte Laune (affektiv: Missmut, Traurigkeit) erhöht die Schwelle.' },
  { text: 'Mir ist heute nach nichts zumute.', cat: 's', why: 'Schlechte Laune als **State** («heute»).' },
];

export function Erheiterbarkeit() {
  const [mode, setMode] = useState<'modell' | 'trainer'>('modell');
  const [h, setH] = useState(70);
  const [e, setE] = useState(40);
  const [s, setS] = useState(30);
  // schematische Schwelle: Heiterkeit senkt, Ernst und schlechte Laune erhöhen sie
  const thr = Math.max(0, Math.min(100, 50 - 0.5 * (h - 50) + 0.3 * (e - 50) + 0.3 * (s - 50)));
  const label = thr < 35 ? 'niedrig: schon Kleinigkeiten erheitern' : thr < 65 ? 'mittel' : 'hoch: kaum etwas bringt zum Lachen';
  return (
    <Shell
      title="State-Trait-Modell der Erheiterbarkeit"
      note="Schematisch (keine Messwerte): **Heiterkeit** (affektiv) senkt die Schwelle für Humor und Lachen, **Ernst** (kognitiv) und **schlechte Laune** (affektiv) erhöhen sie. (Ruch et al. 1996/97; F. 16)"
    >
      <Seg
        label="Ansicht"
        value={mode}
        onChange={setMode}
        options={[
          ['modell', 'Schwelle verschieben'],
          ['trainer', 'Aussagen zuordnen'],
        ]}
      />
      {mode === 'modell' ? (
        <div>
          {(
            [
              ['Heiterkeit', h, setH],
              ['Ernst', e, setE],
              ['schlechte Laune', s, setS],
            ] as const
          ).map(([n, v, set]) => (
            <label key={n} className="pk-slider">
              <span>
                {n}: <strong>{v}</strong>
              </span>
              <input type="range" min={0} max={100} value={v} onChange={(ev) => set(+ev.target.value)} />
            </label>
          ))}
          <div className="ew-bar-row pk-bar-row pk-bar-wide">
            <span>Schwelle</span>
            <span className="ew-bar-track">
              <span className="ew-bar-fill" style={{ width: `${thr}%` }} />
            </span>
            <span className="ew-bar-value">{label}</span>
          </div>
        </div>
      ) : (
        <SortTrainer categories={EH_CATS} items={EH} prompt="Welche Komponente beschreibt" />
      )}
    </Shell>
  );
}

/* ═════════════════════════ Kapitel 13: Psychopathie ═════════════════════════ */

/** deterministischer Zufall, damit die Punktwolke stabil bleibt */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function gauss(r: () => number) {
  const u = Math.max(r(), 1e-9);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

const R_PRESETS: [string, number, string][] = [
  ['.07', 0.07, 'Bitterpräferenz ↔ Psychopathie (r ≈ .05–.10): signifikant bei N = 953, aber praktisch kaum bedeutsam. (F. 8–13)'],
  ['.30', 0.3, 'Typische Grössenordnung in der Persönlichkeitsforschung: r² = 9 % erklärte Varianz.'],
  ['−.52', -0.52, 'Starker negativer Zusammenhang, vgl. Psychopathie und Verträglichkeit (Kapitel Big Five).'],
  ['.79', 0.79, 'Schokoladenkonsum ↔ Nobelpreise pro Land: hoch, aber durch die Drittvariable **Wohlstand** erklärt – keine Kausalität.'],
];

export function KorrelationR() {
  const [r, setR] = useState(0.07);
  const base = useMemo(() => {
    const g = rng(7);
    return Array.from({ length: 120 }, () => [gauss(g), gauss(g)] as const);
  }, []);
  const pts = base.map(([a, b]) => [a, r * a + Math.sqrt(1 - r * r) * b] as const);
  const emp = corr(
    pts.map((p) => p[0]),
    pts.map((p) => p[1]),
  );
  const S = 260;
  const sc = (v: number) => S / 2 + Math.max(-3, Math.min(3, v)) * (S / 6.4);
  const preset = R_PRESETS.find((p) => Math.abs(p[1] - r) < 0.005);
  return (
    <Shell title="Wie sieht eine Korrelation von r aus?" note="Simulierte Daten (120 Personen). r² = Anteil gemeinsamer Varianz. Eine Korrelation sagt nichts über Kausalität und wenig über Einzelpersonen.">
      <div className="ew-chiprow pk-mb">
        {R_PRESETS.map(([l, v]) => (
          <button key={l} className={'btn small' + (Math.abs(v - r) < 0.005 ? '' : ' ghost')} onClick={() => setR(v)}>
            r = {l}
          </button>
        ))}
      </div>
      <div className="pk-split">
        <svg viewBox={`0 0 ${S} ${S}`} className="pk-svg" role="img" aria-label={`Streudiagramm mit r = ${r2(r)}`}>
          <rect x="0" y="0" width={S} height={S} className="pk-grid" fill="none" />
          {pts.map(([a, b], i) => (
            <circle key={i} cx={sc(a)} cy={S - sc(b)} r="3" className="pk-dot-old" />
          ))}
        </svg>
        <div className="pk-detail">
          <label className="pk-slider">
            <span>
              r = <strong>{r2(r)}</strong> · r² = <strong>{Math.round(r * r * 100)} %</strong>
            </span>
            <input type="range" min={-0.95} max={0.95} step={0.01} value={r} onChange={(ev) => setR(+ev.target.value)} />
          </label>
          <p className="muted small">In der Stichprobe gemessen: r = {r2(emp)}</p>
          {preset && (
            <p>
              <Rich text={preset[2]} />
            </p>
          )}
        </div>
      </div>
    </Shell>
  );
}

const PCL_FACETS: { name: string; items: string[] }[] = [
  { name: 'Interpersonal', items: ['trickreich-sprachgewandter Blender', 'übersteigertes Selbstwertgefühl', 'pathologisches Lügen', 'betrügerisch-manipulatives Verhalten'] },
  { name: 'Affektiv', items: ['Mangel an Gewissensbissen', 'oberflächliche Gefühle', 'Gefühlskälte / Mangel an Empathie', 'keine Verantwortung für eigenes Handeln'] },
  { name: 'Lifestyle', items: ['Stimulationsbedürfnis', 'parasitärer Lebensstil', 'Fehlen realistischer Ziele', 'Impulsivität', 'Verantwortungslosigkeit'] },
  { name: 'Antisozial', items: ['unzureichende Ärgerkontrolle', 'frühe Verhaltensprobleme', 'Jugendkriminalität', 'Bewährungsverstösse', 'polytrope Kriminalität'] },
  { name: 'ohne Facette', items: ['promiskuitives Sexualverhalten', 'viele kurze Beziehungen'] },
];
const PCL_ALL = PCL_FACETS.flatMap((f) => f.items);

export function PclR() {
  const [v, setV] = useState<Record<string, number>>({});
  const sum = PCL_ALL.reduce((a, k) => a + (v[k] ?? 0), 0);
  const band = sum <= 8 ? 'sehr niedrig (0–8)' : sum < 25 ? 'unter dem Schwellenwert' : sum < 30 ? 'ab Schwellenwert 25' : sum < 33 ? 'deutlich psychopathisch (ab 30)' : 'sehr hoch (33–40)';
  const set = (k: string, n: number) => setV((o) => ({ ...o, [k]: n }));
  return (
    <Shell
      title="PCL-R: wie die Summe entsteht"
      note="Rechenübung, **kein Diagnoseinstrument**: Die echte PCL-R verlangt Ausbildung, Interview und obligatorisch die Aktenlage. Itemnamen sinngemäss nach Hare; die Facetten folgen F. 27, die zwei Items ohne Facette sind eine [Ergänzung]. Bewertung 0/1/2, max. 40, Schwelle 25. (F. 25–29)"
    >
      <div className="pk-pcl">
        {PCL_FACETS.map((f) => (
          <div key={f.name}>
            <h4 className="pk-mb">{f.name}</h4>
            {f.items.map((k) => (
              <div key={k} className="ew-bar-row">
                <span>{k}</span>
                <span className="ew-seg" role="radiogroup" aria-label={k}>
                  {[0, 1, 2].map((n) => (
                    <button key={n} role="radio" aria-checked={(v[k] ?? 0) === n} className={(v[k] ?? 0) === n ? 'on' : ''} onClick={() => set(k, n)}>
                      {n}
                    </button>
                  ))}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="ew-bar-row pk-bar-row pk-bar-wide">
        <span>
          Summe <strong>{sum}</strong> / 40
        </span>
        <span className="ew-bar-track">
          <span className="ew-bar-fill" style={{ width: `${(sum / 40) * 100}%` }} />
        </span>
        <span className="ew-bar-value">{band}</span>
      </div>
      <div className="ew-chiprow">
        <button className="btn ghost small" onClick={() => setV({})}>
          zurücksetzen
        </button>
      </div>
    </Shell>
  );
}
