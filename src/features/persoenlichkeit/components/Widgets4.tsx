import { useMemo, useState } from 'react';
import { Rich } from './Rich';
import { Seg, Shell, SortTrainer, type SortItem } from './WidgetKit';

/* ═════════════════════════ Kapitel 3: Historische Einordnung ═════════════════════════ */

type Lane = 'typ' | 'lex' | 'bio' | 'heute';

const LANES: { id: Lane; label: string; short: string; color: string; desc: string }[] = [
  { id: 'typ', label: 'Typenlehren', short: 'Typen', color: '#d97706', desc: 'Menschen werden wenigen, qualitativ verschiedenen **Klassen** zugeordnet («entweder – oder»).' },
  { id: 'lex', label: 'Lexikalischer Weg → Big Five', short: 'Lexikalisch', color: '#2563eb', desc: '**Bottom-up:** Was in der Sprache steckt, wird gesammelt und per Faktorenanalyse verdichtet.' },
  { id: 'bio', label: 'Eysencks Weg → PEN', short: 'Eysenck', color: '#7c3aed', desc: '**Top-down:** Theorie, Extremgruppen und biologische Basis; lexikalischer Ansatz abgelehnt.' },
  { id: 'heute', label: 'Erweiterung und Kritik', short: 'Heute', color: '#059669', desc: 'Sechster Faktor, Kulturvergleich, Modelle als **Konstrukte**.' },
];
const laneOf = (id: Lane) => LANES.find((l) => l.id === id)!;

interface HistEvent {
  y: number;
  when: string;
  who: string;
  title: string;
  lane: Lane;
  text: string;
  why: string;
}

/** Ereignisse in zeitlicher Reihenfolge. Quellenmarken: (S. n) OneNote-Export, (F. n) Folie, [Ergänzung] nicht auf den Folien. */
const EVENTS: HistEvent[] = [
  {
    y: -400, when: 'ca. 460–370 v. Chr.', who: 'Hippokrates', title: '4-Säfte-Lehre', lane: 'typ',
    text: '**Humoralpathologie:** Gesundheit = Gleichgewicht von Blut, Schleim, schwarzer und gelber Galle. Noch medizinisch, keine Persönlichkeitslehre. (S. 19)',
    why: 'Ausgangspunkt der Typenlehren – vier Säfte, später vier Temperamente.',
  },
  {
    y: 150, when: 'ca. 130–200', who: 'Galen', title: 'Vier Temperamente', lane: 'typ',
    text: 'Verbindet die Säfte mit **vier Temperamenten** (Sanguiniker, Choleriker, Melancholiker, Phlegmatiker) und löst sie vom Krankheitsbegriff. (S. 19)',
    why: 'Erste **Typologie** der Persönlichkeit – die Begriffe leben bis heute fort.',
  },
  {
    y: 1575, when: '1575', who: 'Huarte', title: '«Examen de ingenios»', lane: 'typ',
    text: 'Betont **Abweichungen von den Typen** und verschiedene Fähigkeiten → «Geburtstag der differentiellen Psychologie». (S. 21)',
    why: 'Erster Schritt weg vom reinen Typ, hin zum Individuum.',
  },
  {
    y: 1798, when: '1798', who: 'Kant', title: 'Temperamente des Gefühls und der Tätigkeit', lane: 'typ',
    text: 'Ordnet die vier Temperamente nach **Gefühl** (sanguinisch, melancholisch) und **Tätigkeit** (cholerisch, phlegmatisch). (S. 21)',
    why: 'Philosophische Ordnung der Typen – aber nicht nach E oder N gruppiert.',
  },
  {
    y: 1884, when: '1884', who: 'Galton', title: 'Lexikalische Hypothese', lane: 'lex',
    text: 'Alle relevanten Persönlichkeitsunterschiede sind in der **Sprache enkodiert**. (S. 63)',
    why: 'Grundidee des ganzen lexikalischen Weges bis zu den Big Five.',
  },
  {
    y: 1903, when: '1903', who: 'Wundt', title: 'Zwei Dimensionen statt vier Typen', lane: 'typ',
    text: 'Ordnet die Temperamente auf zwei **Dimensionen**: Stärke und Wechsel (Schnelligkeit) der Gemütsbewegungen. (S. 21)',
    why: 'Wendepunkt **von Typen zu Dimensionen**; Vorlage für Eysencks E × N (1954).',
  },
  {
    y: 1921, when: '1921', who: 'Kretschmer', title: 'Körperbau und Charakter', lane: 'typ',
    text: 'Konstitutionstypen: Körperbau hängt mit Temperament und psychischen Störungen zusammen; nimmt einen **kontinuierlichen Übergang** von Normalität zu Psychose an. (S. 66–67) [Ergänzung] Buchtitel und Jahr; Typen: pyknisch, leptosom, athletisch.',
    why: 'Eysenck prüft 1952 genau diese Kontinuumsannahme → Psychotizismus.',
  },
  {
    y: 1921.5, when: '1921', who: 'C. G. Jung', title: 'Extraversion und Introversion als Typen', lane: 'typ',
    text: 'Beschreibt Extraversion und Introversion als **Typen** (Psychoanalyse, Zürich). (S. 71) [Ergänzung] Werk «Psychologische Typen», 1921.',
    why: 'Eysenck übernimmt den Begriff, macht aber eine **Dimension** daraus.',
  },
  {
    y: 1936, when: '1936', who: 'Allport & Odbert', title: '≈ 18 000 Wörter', lane: 'lex',
    text: 'Durchsuchen das englische Wörterbuch: ca. **18 000** persönlichkeitsrelevante Wörter in 4 Kategorien (Persönlichkeitsmerkmale 4505, Befindlichkeit 4541, Bewertungen 5226, Rest 3682). (S. 63)',
    why: 'Erste systematische Umsetzung der lexikalischen Hypothese – die Rohdaten für Cattell.',
  },
  {
    y: 1937, when: '1937', who: 'Allport', title: 'Persönlichkeit und Traits', lane: 'lex',
    text: 'Sammelt über 100 Definitionen von Persönlichkeit. (S. 11) [Ergänzung] Allport gilt als Begründer der Eigenschafts- bzw. Trait-Psychologie (Kardinal-, Zentral-, Sekundärdispositionen).',
    why: 'Der **Trait** wird zum Grundbegriff der Persönlichkeitspsychologie.',
  },
  {
    y: 1945, when: '1940/45', who: 'R. Cattell', title: 'Erste Faktorenanalyse der Wortliste', lane: 'lex',
    text: 'Reduziert die Wortliste und faktorisiert als Erster → **16 Primärfaktoren**. (S. 63) [Ergänzung] Fragebogen **16PF** (1949); Daten aus L-, Q- und T-Quellen.',
    why: 'Erstes **faktorenanalytisches** Gesamtsystem – viele, korrelierte (oblique) Faktoren.',
  },
  {
    y: 1947, when: '1947', who: 'Eysenck', title: 'E und N an 700 Soldaten', lane: 'bio',
    text: '39 Fremdbeobachtungs-Variablen von **700 «neurotischen» Soldaten** (Mill Hill) faktorisiert: 1. Faktor = **Neurotizismus**, 2. Faktor Dysthymie vs. Hysterie = **Introversion vs. Extraversion**. (S. 66)',
    why: 'Start des zweiten Weges: **Extremgruppe** statt Wörterbuch. Erklärt, warum Offenheit fehlt.',
  },
  {
    y: 1949, when: '1949', who: 'Fiske', title: 'Fünf Faktoren in Cattells Daten', lane: 'lex',
    text: '[Ergänzung] Rechnet Cattells Variablen nach und findet nicht 16, sondern nur **fünf** replizierbare Faktoren.',
    why: 'Erster Hinweis, dass Cattells 16 Faktoren zu viele sind.',
  },
  {
    y: 1952, when: '1952', who: 'Eysenck', title: 'Psychotizismus (P)', lane: 'bio',
    text: 'Testet **Kretschmers** Annahme: Normalität und Psychose unterscheiden sich **quantitativ**, nicht qualitativ → dritte Dimension P. (S. 66–67; F. 40–43)',
    why: 'Aus zwei werden drei Superfaktoren: **P-E-N**.',
  },
  {
    y: 1954, when: '1954', who: 'Eysenck', title: 'Temperamente = E × N', lane: 'bio',
    text: 'Die vier Temperamente lassen sich als Kombinationen von **Extraversion** und **Neurotizismus** darstellen (in Anlehnung an Wundt). (S. 21, 71)',
    why: 'Schliesst den Kreis zur Antike: alte **Typen** = Quadranten im **Dimensionsraum**.',
  },
  {
    y: 1961, when: '1961', who: 'Tupes & Christal', title: 'Fünf wiederkehrende Faktoren', lane: 'lex',
    text: '[Ergänzung] Finden in acht Stichproben (US Air Force) immer wieder dieselben **fünf Faktoren**.',
    why: 'Die fünf Faktoren sind **replizierbar** – aber der Bericht bleibt lange unbeachtet.',
  },
  {
    y: 1963, when: '1963', who: 'Norman', title: 'Die «Norman-Five»', lane: 'lex',
    text: 'Repliziert die fünf Faktoren; seine Marker für E: gesprächig, freimütig, unternehmungslustig, gesellig. (S. 70) [Ergänzung] Fünfter Faktor hiess bei ihm «Culture».',
    why: 'Fünf Faktoren werden zum Standard der lexikalischen Forschung.',
  },
  {
    y: 1967, when: '1967', who: 'Eysenck', title: 'Biologische Basis', lane: 'bio',
    text: '[Ergänzung] «The Biological Basis of Personality»: Extraversion wird über das kortikale **Erregungsniveau** (Arousal) erklärt, Neurotizismus über das limbische System.',
    why: 'Das PEN-Modell **erklärt Ursachen** – das unterscheidet es vom FFM. (S. 68)',
  },
  {
    y: 1975, when: '1975', who: 'Eysenck & Eysenck', title: 'EPQ mit P-Skala', lane: 'bio',
    text: '[Ergänzung] Eysenck Personality Questionnaire misst erstmals alle drei Superfaktoren P, E, N (dazu eine Lügenskala).',
    why: 'Die P-Skala gilt als **psychometrisch problematisch** (Reliabilität). (S. 68)',
  },
  {
    y: 1982, when: '1981/82', who: 'Goldberg', title: 'Die «Big Five»', lane: 'lex',
    text: 'Grundannahme: Wichtige Unterschiede werden bemerkt, besprochen und erhalten ein Wort. (S. 63) [Ergänzung] Goldberg prägt 1981 den Namen «Big Five».',
    why: 'Begründet den lexikalischen Ansatz theoretisch und gibt den Faktoren ihren Namen.',
  },
  {
    y: 1985, when: '1985', who: 'Costa & McCrae', title: 'NEO – zuerst drei Faktoren', lane: 'lex',
    text: 'Starten auf Basis der Cattell-Studien mit einem **Drei-Faktoren-Modell NEO** (N, E, O). (S. 64) [Ergänzung] Das NEO-PI von 1985 ergänzt A und C bereits als Globalskalen.',
    why: 'Fragebogen-Tradition trifft lexikalische Tradition.',
  },
  {
    y: 1991, when: '1991/92', who: 'Eysenck vs. Costa & McCrae', title: 'Debatte «16, 5 oder 3?»', lane: 'heute',
    text: '[Ergänzung] Eysenck (1991) fragt «Dimensions of personality: 16, 5 or 3?»; 1992 streiten er und Costa & McCrae in derselben Zeitschrift, ob fünf Faktoren grundlegend sind. Inhaltlich: P sei eine **«willkürliche Vermischung»** von V und G. (S. 69, 71)',
    why: 'Der **Modellvergleich** als historische Kontroverse: Cattell 16 vs. FFM 5 vs. PEN 3.',
  },
  {
    y: 1992, when: '1992', who: 'Costa & McCrae', title: 'NEO-PI-R → Fünf-Faktoren-Modell', lane: 'lex',
    text: '**FFM:** O, C, E, A, N mit je **6 Facetten**, hierarchisch. (S. 64)',
    why: 'Heute **einflussreichstes** Gesamtsystem – empirisch stark, theoretisch schwach. (S. 65)',
  },
  {
    y: 2004, when: '2004', who: 'Ashton & Lee', title: 'HEXACO: sechster Faktor', lane: 'heute',
    text: 'Big Five + **Moralfaktor** (S. 51, 69, Notiz). [Ergänzung] HEXACO = **H**onesty-Humility (Ehrlichkeit-Bescheidenheit), **E**motionality, e**X**traversion, **A**greeableness, **C**onscientiousness, **O**penness; lexikalische Studien in vielen Sprachen.',
    why: 'Antwort auf «3, 5 oder 6–8?»: Mit mehr Sprachen taucht ein sechster Faktor auf.',
  },
  {
    y: 2019, when: '2019', who: 'Thalmayer & Saucier', title: 'Kulturvergleich', lane: 'heute',
    text: 'Lexikalischer Ansatz nicht überall erfolgreich: **E, A, C** kulturell eher kohärent, **N und O nicht immer**. (S. 65)',
    why: 'Die Big Five sind v. a. in **germanischen Sprachen** repliziert. Modelle sind **Konstrukte**. (S. 64; F. 62)',
  },
];

const ERAS = [
  { label: 'Typen', span: 'Antike – ca. 1930', lane: 'typ' as Lane },
  { label: 'Sprache und Faktorenanalyse', span: '1884 / 1936 – 1960er', lane: 'lex' as Lane },
  { label: 'Gesamtsysteme', span: '1947 – 1992', lane: 'bio' as Lane },
  { label: 'Erweiterung und Kritik', span: 'seit ca. 2000', lane: 'heute' as Lane },
];

function shuffled<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function pickPair(): [HistEvent, HistEvent] {
  for (;;) {
    const [a, b] = shuffled(EVENTS);
    if (Math.abs(a.y - b.y) >= 3) return [a, b];
  }
}

function WasZuerst() {
  const [pair, setPair] = useState(pickPair);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const first = pair[0].y < pair[1].y ? 0 : 1;
  const answer = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    setScore((s) => ({ ok: s.ok + (i === first ? 1 : 0), n: s.n + 1 }));
  };
  return (
    <div className="pk-trainer">
      <div className="pk-trainer-top">
        <span className="ew-trainer-count">
          {score.ok} von {score.n} richtig
        </span>
      </div>
      <p className="pk-trainer-q">Was kam zuerst?</p>
      <div className="pk-tl-pair">
        {pair.map((e, i) => {
          let cls = 'pk-cat';
          if (pick !== null) {
            if (i === first) cls += ' correct';
            else if (i === pick) cls += ' wrong';
          }
          return (
            <button key={e.title} className={cls} style={{ ['--ch' as string]: laneOf(e.lane).color }} disabled={pick !== null} onClick={() => answer(i)}>
              <strong>{e.who}</strong>
              <span>{e.title}</span>
              {pick !== null && <span className="pk-tl-year">{e.when}</span>}
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <div className={'ew-trainer-fb ' + (pick === first ? 'ok' : 'bad')}>
          <strong>{pick === first ? 'Richtig!' : 'Falsch.'}</strong> <Rich text={pair[first].why} />
          <div>
            <button
              className="btn small"
              autoFocus
              onClick={() => {
                setPair(pickPair());
                setPick(null);
              }}
            >
              Nächstes Paar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const STRANG_ITEMS: SortItem[] = EVENTS.map((e) => ({
  text: `${e.who} (${e.when}): ${e.title}`,
  cat: e.lane,
  why: e.why,
}));

export function TraitGeschichte() {
  const [mode, setMode] = useState<'zeit' | 'zuerst' | 'strang'>('zeit');
  const [lane, setLane] = useState<Lane | 'alle'>('alle');
  const [open, setOpen] = useState<string | null>('Eysenck · Temperamente = E × N');
  const list = useMemo(() => EVENTS.filter((e) => lane === 'alle' || e.lane === lane), [lane]);
  return (
    <Shell
      title="Interaktiv: Zeitstrahl der Eigenschaftstheorien – von den Typen zu den Gesamtsystemen"
      note="Zwei Wege führen zu den heutigen Gesamtsystemen: der **lexikalische** (Galton → Allport & Odbert → Cattell → Big Five) und **Eysencks** (Extremgruppen, Biologie → PEN). Gelb markierte Angaben stehen nicht auf den Folien."
    >
      <Seg
        label="Ansicht"
        value={mode}
        onChange={setMode}
        options={[
          ['zeit', 'Zeitstrahl'],
          ['zuerst', 'Was kam zuerst?'],
          ['strang', 'Strang zuordnen'],
        ]}
      />
      {mode === 'zeit' && (
        <>
          <div className="pk-tl-eras">
            {ERAS.map((e, i) => (
              <div key={e.label} className="pk-tl-era" style={{ ['--ch' as string]: laneOf(e.lane).color }}>
                <span className="pk-tl-era-nr">{i + 1}</span>
                <strong>{e.label}</strong>
                <span>{e.span}</span>
              </div>
            ))}
          </div>
          <div className="ew-chiprow pk-mb pk-mt">
            <button className={'ew-chipbtn' + (lane === 'alle' ? ' on' : '')} onClick={() => setLane('alle')}>
              Alle
            </button>
            {LANES.map((l) => (
              <button key={l.id} className={'ew-chipbtn' + (lane === l.id ? ' on' : '')} style={{ ['--ch' as string]: l.color }} onClick={() => setLane(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
          {lane !== 'alle' && (
            <p className="pk-detail pk-mb">
              <Rich text={laneOf(lane).desc} />
            </p>
          )}
          <ol className="pk-tl">
            {list.map((e) => {
              const key = `${e.who} · ${e.title}`;
              const on = open === key;
              const l = laneOf(e.lane);
              return (
                <li key={key} className={'pk-tl-item' + (on ? ' on' : '')} style={{ ['--ch' as string]: l.color }}>
                  <button className="pk-tl-head" aria-expanded={on} onClick={() => setOpen(on ? null : key)}>
                    <span className="pk-tl-when">{e.when}</span>
                    <span className="pk-tl-dot" aria-hidden />
                    <span className="pk-tl-title">
                      <strong>{e.who}</strong> {e.title}
                    </span>
                    <span className="pk-tl-lane">{l.short}</span>
                  </button>
                  {on && (
                    <div className="pk-tl-body">
                      <p>
                        <Rich text={e.text} />
                      </p>
                      <p className="pk-tl-why">
                        <strong>Bedeutung:</strong> <Rich text={e.why} />
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}
      {mode === 'zuerst' && <WasZuerst />}
      {mode === 'strang' && (
        <SortTrainer categories={LANES.map((l) => ({ id: l.id, label: l.short, color: l.color }))} items={STRANG_ITEMS} prompt="Zu welchem Strang gehört" limit={10} />
      )}
    </Shell>
  );
}

/* ═════════════════════════ Kapitel 3: Modellvergleich ═════════════════════════ */

type ModelId = 'cattell' | 'pen' | 'ffm' | 'hexaco';

const MODELS: { id: ModelId; name: string; who: string; color: string }[] = [
  { id: 'cattell', name: '16 PF', who: 'R. Cattell', color: '#d97706' },
  { id: 'pen', name: 'PEN', who: 'H.-J. Eysenck', color: '#7c3aed' },
  { id: 'ffm', name: 'FFM / Big Five', who: 'Costa & McCrae', color: '#2563eb' },
  { id: 'hexaco', name: 'HEXACO', who: 'Ashton & Lee', color: '#059669' },
];

/** Kriterien für den Vergleich. kern = steht so auf den Folien / ist prüfungsrelevant. */
const CRITERIA: { id: string; label: string; kern?: boolean; cells: Record<ModelId, string> }[] = [
  {
    id: 'zeit', label: 'Entstehung', kern: true,
    cells: {
      cattell: '1940/45 erste FA der Wortliste (S. 63); [Ergänzung] Fragebogen 16PF 1949',
      pen: '1947 E und N, 1952 P; über **40 Jahre** entwickelt (S. 66)',
      ffm: '1985 NEO (3 Faktoren) → **1992** NEO-PI-R / FFM (S. 64)',
      hexaco: '[Ergänzung] 2004; «Big Five + Moralfaktor» (S. 69, Notiz)',
    },
  },
  {
    id: 'anzahl', label: 'Anzahl Faktoren', kern: true,
    cells: {
      cattell: '**16** Primärfaktoren [Ergänzung] (darüber 5 Globalfaktoren 2. Ordnung)',
      pen: '**3** Superfaktoren: P, E, N',
      ffm: '**5** Faktoren × je **6 Facetten**',
      hexaco: '**6** Faktoren (H, E, X, A, C, O)',
    },
  },
  {
    id: 'zugang', label: 'Zugang', kern: true,
    cells: {
      cattell: '**lexikalisch** (Wörterbuch → Ratings → FA); erster, der faktorisiert (S. 63)',
      pen: '**lehnt lexikalischen Ansatz ab**; Extremgruppen, hypothesengeleitet, **biologisch** (S. 66)',
      ffm: 'lexikalische Tradition (auf Basis der Cattell-Studien) + Fragebogen; v. a. **empirisch** (S. 64–65)',
      hexaco: '[Ergänzung] lexikalisch, Studien in vielen Sprachen',
    },
  },
  {
    id: 'stichprobe', label: 'Stichprobe / Daten', kern: true,
    cells: {
      cattell: 'Normalbevölkerung; Daten aus **L-, Q- und T-Quellen** (Kap. 9)',
      pen: '**700 «neurotische» Soldaten** (Mill Hill), Fremdbeobachtung; später Patient*innen und Normalbevölkerung (S. 66)',
      ffm: 'Normalbevölkerung, Selbst- und Fremdbericht im Fragebogen',
      hexaco: '[Ergänzung] Selbst- und Fremdbeschreibungen in vielen Sprachen',
    },
  },
  {
    id: 'rotation', label: 'Rotation / Struktur',
    cells: {
      cattell: '**oblique** → korrelierte Faktoren, daraus Faktoren höherer Ordnung (S. 59, 62)',
      pen: 'hierarchisch: Verhalten → Habit → Trait → **Superfaktor** (S. 67); [Ergänzung] Superfaktoren unabhängig (orthogonal)',
      ffm: 'hierarchisch: Faktor → 6 Facetten (S. 64); [Ergänzung] orthogonal (Varimax)',
      hexaco: '[Ergänzung] Faktor → je 4 Facetten',
    },
  },
  {
    id: 'theorie', label: 'Theorie / Erklärung', kern: true,
    cells: {
      cattell: '[Ergänzung] v. a. beschreibend',
      pen: '**erklärt Ursachen:** biologische Basis, erst Erblichkeit, dann kausale Theorien (S. 66, 68)',
      ffm: '**kaum theoretische Begründung**, v. a. empirisch (S. 65)',
      hexaco: '[Ergänzung] H wird mit Kooperation und Fairness begründet',
    },
  },
  {
    id: 'offenheit', label: 'Offenheit', kern: true,
    cells: {
      cattell: '[Ergänzung] teilweise (z. B. «Offenheit für Veränderung»)',
      pen: '**fehlt** – zählt für Eysenck zu den **Einstellungen**; Stichprobe traumatisierter Soldaten (S. 69, 71)',
      ffm: 'eigener Faktor O; z. T. «Culture» oder «Intellect»; kulturell nicht immer kohärent (S. 65, 69)',
      hexaco: 'eigener Faktor O',
    },
  },
  {
    id: 'moral', label: 'Moral / «dunkle» Seite', kern: true,
    cells: {
      cattell: '–',
      pen: 'in **hohem P** (gefühlskalt, egozentrisch, antisozial); P ≈ −A, −C (S. 66, 69)',
      ffm: 'verteilt auf **niedrige A und C** (S. 69, 71)',
      hexaco: 'eigener Faktor **Ehrlichkeit-Bescheidenheit (H)** (S. 69, Notiz)',
    },
  },
  {
    id: 'instrument', label: 'Fragebogen',
    cells: {
      cattell: '[Ergänzung] 16PF',
      pen: '[Ergänzung] MPI, EPI, **EPQ** (mit P-Skala, 1975)',
      ffm: '**NEO-PI-R** (S. 64); [Ergänzung] Kurzform NEO-FFI',
      hexaco: '[Ergänzung] HEXACO-PI-R',
    },
  },
  {
    id: 'staerke', label: 'Stärken', kern: true,
    cells: {
      cattell: 'erste umfassende faktorenanalytische Taxonomie; viele Datenquellen',
      pen: 'viele Stichproben/Kulturen, Messung und Experiment, viele Verhaltenskorrelate, erklärt Ursachen, **sehr sparsam** (S. 68)',
      ffm: 'empirisch gut gestützt, heute **einflussreichster** Ansatz (S. 65)',
      hexaco: '[Ergänzung] in mehr Sprachen repliziert; erfasst Moral getrennt',
    },
  },
  {
    id: 'schwaeche', label: 'Schwächen', kern: true,
    cells: {
      cattell: '[Ergänzung] 16 Faktoren schlecht replizierbar – Nachanalysen fanden nur 5 (Fiske 1949)',
      pen: '**P-Skala** psychometrisch problematisch (Reliabilität); Offenheit fehlt (S. 68–69)',
      ffm: 'kaum Theorie; uneinheitliche Benennung; lexikalisch nicht in allen Sprachen erfolgreich (S. 65)',
      hexaco: '[Ergänzung] jünger, weniger verbreitet; nicht auf den Folien',
    },
  },
];

const FACTORS: { id: string; label: string; cells: Record<ModelId, string>; text: string }[] = [
  {
    id: 'E', label: 'Extraversion',
    cells: { cattell: 'Wärme, Lebhaftigkeit, soziale Kompetenz, Gruppenorientierung (S. 70)', pen: 'E', ffm: 'E', hexaco: 'X' },
    text: '**In fast allen Modellen** – aber «E ist nicht gleich E»: Cattell, Eysenck, Costa & McCrae und Norman verwenden **unterschiedliche Marker**, deshalb sind E-Werte verschiedener Tests nicht direkt vergleichbar. (S. 69–71; F. 53–54)',
  },
  {
    id: 'N', label: 'Neurotizismus',
    cells: { cattell: '[Ergänzung] Globalfaktor Ängstlichkeit', pen: 'N', ffm: 'N', hexaco: 'E (Emotionality) [Ergänzung]' },
    text: '**In fast allen Modellen.** Neurose gilt als Extremform des Neurotizismus (Psychoanalyse). (S. 71) [Ergänzung] Bei HEXACO heisst der Faktor Emotionality und ist etwas anders zugeschnitten.',
  },
  {
    id: 'P', label: 'Psychotizismus',
    cells: { cattell: '–', pen: 'P', ffm: 'niedrige A + niedrige C', hexaco: '[Ergänzung] v. a. niedrige H, A, C' },
    text: 'P gibt es nur bei Eysenck. Im FFM verteilt er sich auf **niedrige Verträglichkeit und niedrige Gewissenhaftigkeit**; Costa & McCrae: P sei eine **«willkürliche Vermischung»** von V und G. (S. 69, 71)',
  },
  {
    id: 'A', label: 'Verträglichkeit',
    cells: { cattell: '–', pen: 'Teil von P (niedrig)', ffm: 'A', hexaco: 'A' },
    text: 'Bei Eysenck kein eigener Faktor: **niedrige Verträglichkeit** steckt in P. (S. 69, 71)',
  },
  {
    id: 'C', label: 'Gewissenhaftigkeit',
    cells: { cattell: '[Ergänzung] Globalfaktor Selbstkontrolle', pen: 'Teil von P (niedrig)', ffm: 'C', hexaco: 'C' },
    text: 'Bei Eysenck kein eigener Faktor: **niedrige Gewissenhaftigkeit** steckt in P. (S. 69, 71)',
  },
  {
    id: 'O', label: 'Offenheit',
    cells: { cattell: '[Ergänzung] teilweise', pen: 'fehlt', ffm: 'O', hexaco: 'O' },
    text: 'Der **umstrittenste** Faktor: historisch und bei Eysenck nicht enthalten (Einstellung statt Persönlichkeit; Soldatenstichprobe); im FFM z. T. «Culture» oder «Intellect»; kulturell nicht immer kohärent. Achtung: «kreativ» gehört bei Eysenck zu **P**. (S. 65, 69, 71; F. 47)',
  },
  {
    id: 'H', label: 'Ehrlichkeit-Bescheidenheit',
    cells: { cattell: '–', pen: '–', ffm: '– (Teile in A)', hexaco: 'H' },
    text: 'Der **Moralfaktor**: heute z. T. Big Five + Moralfaktor = sechs Faktoren (HEXACO). (S. 51, 69, Notiz) [Ergänzung] Im FFM stecken Teile davon in den A-Facetten Freimütigkeit und Bescheidenheit.',
  },
];

const MM_SORT: SortItem[] = [
  { text: '16 Primärfaktoren', cat: 'cattell', why: 'Cattell; spätere Nachanalysen fanden nur fünf replizierbare Faktoren. [Ergänzung]' },
  { text: 'erste Faktorenanalyse der Wortliste von Allport & Odbert', cat: 'cattell', why: 'Raymond Cattell (1940/45). (S. 63)' },
  { text: 'oblique Rotation, Faktoren korrelieren', cat: 'cattell', why: 'Cattell rotierte schiefwinklig → Faktoren höherer Ordnung möglich. [Ergänzung]' },
  { text: 'Q-, L- und T-Daten', cat: 'cattell', why: 'Cattells drei Datenquellen. (Kap. 9)' },
  { text: 'lehnt den lexikalischen Ansatz ab', cat: 'pen', why: 'Eysenck: Extremgruppen, biologische Basis. (S. 66)' },
  { text: '700 «neurotische» Soldaten', cat: 'pen', why: 'Eysencks Herleitung von E und N (1947). (S. 66)' },
  { text: 'sehr sparsam, erklärt Ursachen', cat: 'pen', why: 'Stärken des PEN-Modells. (S. 68)' },
  { text: 'Offenheit fehlt, «kreativ» gehört zu P', cat: 'pen', why: 'Eysenck zählt O zu den Einstellungen. (S. 69, 71; F. 47)' },
  { text: 'Reliabilität der P-Skala problematisch', cat: 'pen', why: 'Hauptschwäche des PEN-Modells. (S. 68)' },
  { text: 'je 6 Facetten pro Faktor', cat: 'ffm', why: 'NEO-PI-R (1992). (S. 64)' },
  { text: 'kaum theoretische Begründung', cat: 'ffm', why: 'Schwäche des FFM: v. a. empirisch. (S. 65)' },
  { text: 'begann 1985 mit nur drei Faktoren (NEO)', cat: 'ffm', why: 'Costa & McCrae. (S. 64)' },
  { text: 'heute einflussreichster Ansatz', cat: 'ffm', why: '(S. 65)' },
  { text: 'P sei eine «willkürliche Vermischung» von V und G', cat: 'ffm', why: 'Kritik von Costa & McCrae am PEN-Modell. (S. 69, 71)' },
  { text: 'Ehrlichkeit-Bescheidenheit als eigener Faktor', cat: 'hexaco', why: 'Big Five + Moralfaktor. (S. 69, Notiz)' },
  { text: 'sechs Faktoren', cat: 'hexaco', why: 'H, E, X, A, C, O. [Ergänzung]' },
];

export function ModellMatrix() {
  const [mode, setMode] = useState<'kriterien' | 'faktoren' | 'ueben'>('kriterien');
  const [onlyKern, setOnlyKern] = useState(false);
  const [focus, setFocus] = useState<ModelId | null>(null);
  const [fac, setFac] = useState('P');
  const rows = CRITERIA.filter((c) => !onlyKern || c.kern);
  const colCls = (m: ModelId) => (focus === null ? '' : focus === m ? ' pk-mm-focus' : ' pk-mm-dim');
  const f = FACTORS.find((x) => x.id === fac)!;
  return (
    <Shell
      title="Interaktiv: Die Gesamtsysteme im Vergleich – 16 PF, PEN, FFM und HEXACO"
      note="Prüfungskern sind **PEN vs. FFM** (S. 66–71). Cattell und HEXACO helfen, die Frage «warum 3, 5 oder 6 Faktoren?» zu verstehen. Gelb markierte Angaben stehen nicht auf den Folien."
    >
      <Seg
        label="Ansicht"
        value={mode}
        onChange={setMode}
        options={[
          ['kriterien', 'Kriterien-Tabelle'],
          ['faktoren', 'Faktoren-Entsprechung'],
          ['ueben', 'Zuordnen üben'],
        ]}
      />
      {mode === 'kriterien' && (
        <>
          <div className="ew-chiprow pk-mb">
            <span className="muted small">Hervorheben:</span>
            {MODELS.map((m) => (
              <button key={m.id} className={'ew-chipbtn' + (focus === m.id ? ' on' : '')} style={{ ['--ch' as string]: m.color }} onClick={() => setFocus(focus === m.id ? null : m.id)}>
                {m.name}
              </button>
            ))}
            <label className="pk-mm-toggle small">
              <input type="checkbox" checked={onlyKern} onChange={(e) => setOnlyKern(e.target.checked)} /> nur Prüfungskern
            </label>
          </div>
          <div className="pk-matrix-scroll">
            <table className="pk-mm">
              <colgroup>
                <col className="pk-mm-c0" />
              </colgroup>
              <thead>
                <tr>
                  <th />
                  {MODELS.map((m) => (
                    <th key={m.id} className={colCls(m.id)} style={{ ['--ch' as string]: m.color }}>
                      <span className="pk-mm-name">{m.name}</span>
                      <span className="pk-mm-who">{m.who}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c.id}>
                    <th scope="row">{c.label}</th>
                    {MODELS.map((m) => (
                      <td key={m.id} className={colCls(m.id)} style={{ ['--ch' as string]: m.color }}>
                        <Rich text={c.cells[m.id]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {mode === 'faktoren' && (
        <>
          <div className="pk-matrix-scroll">
            <table className="pk-mm pk-mm-fac">
              <thead>
                <tr>
                  <th>Konstrukt</th>
                  {MODELS.map((m) => (
                    <th key={m.id} style={{ ['--ch' as string]: m.color }}>
                      <span className="pk-mm-name">{m.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FACTORS.map((x) => (
                  <tr key={x.id} className={'pk-mm-row' + (fac === x.id ? ' on' : '')} onClick={() => setFac(x.id)}>
                    <th scope="row">
                      <button className="ew-link" onClick={() => setFac(x.id)}>
                        {x.label}
                      </button>
                    </th>
                    {MODELS.map((m) => (
                      <td key={m.id} className={x.cells[m.id].startsWith('–') || x.cells[m.id] === 'fehlt' ? 'pk-mm-none' : ''} style={{ ['--ch' as string]: m.color }}>
                        <Rich text={x.cells[m.id]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pk-detail">
            <strong>{f.label}:</strong> <Rich text={f.text} />
          </div>
        </>
      )}
      {mode === 'ueben' && <SortTrainer categories={MODELS.map((m) => ({ id: m.id, label: m.name, color: m.color }))} items={MM_SORT} prompt="Welches Modell:" />}
    </Shell>
  );
}
