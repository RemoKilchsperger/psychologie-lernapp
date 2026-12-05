import { useEffect, useRef, useState } from 'react';
import { Rich } from './Rich';
import { Seg, Shell, SortTrainer, keyAct, type SortItem } from './WidgetKit';
import { Bars, Legend, LineChart, shuffle, type Series } from './Widgets5';

/**
 * Interaktive Grafiken und Selbstversuche zu Gedächtnis Teil 1 (F. 1–27).
 * Werte aus den Abbildungen der Zusammenfassung abgelesen (≈).
 */

const CONSONANTS = 'BCDFGHJKLMNPRSTVWXZ'.split('');

/** Vergleich für frei eingetippte Antworten: klein, Umlaute vereinheitlicht */
function normWord(w: string) {
  return w
    .trim()
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z]/g, '');
}

function splitWords(text: string) {
  return Array.from(new Set(text.split(/[\s,;.]+/).map(normWord).filter(Boolean)));
}

/* ══════════════ Mehrspeichermodell (F. 4) ══════════════ */

type StoreId = 'sens' | 'kzg' | 'lzg' | 'att' | 'rep' | 'store' | 'abruf';
const STORE_INFO: Record<StoreId, { title: string; rows: [string, string][] }> = {
  sens: {
    title: 'Sensorisches Gedächtnis',
    rows: [
      ['Kapazität', 'gross – kurzzeitig fast alles (Teilbericht: ≈ 9 von 12 Buchstaben verfügbar)'],
      ['Dauer', 'ca. **1 s** (F. 8); bei dunklem Feld bis ca. 5 s (LB S. 118); echoisch bis ca. 10 s'],
      ['Verlust', '**Zerfall**; neues Muster **überschreibt** (Maskierung)'],
      ['Beleg', '**Sperling (1960):** Teilbericht 76 % vs. Ganzbericht 36 %'],
    ],
  },
  kzg: {
    title: 'Kurzzeitgedächtnis (KZG)',
    rows: [
      ['Kapazität', '**7 ± 2 Chunks** (Miller, 1956); Cowan ≈ 4 [Web]'],
      ['Dauer', 'max. ca. **15–20 s** ohne Wiederholen (F. 9)'],
      ['Verlust', '**Displacement** (Verdrängung durch neue Information)'],
      ['Belege', 'Zahlenspanne (7–8 Ziffern), Chunking, **Recency-Effekt**'],
    ],
  },
  lzg: {
    title: 'Langzeitgedächtnis (LZG)',
    rows: [
      ['Weg hinein', 'Speicherung aus dem KZG – je öfter memoriert, desto wahrscheinlicher (Rundus, 1971; LB S. 119–120)'],
      ['Verlust', '**Interferenz?** – mit Fragezeichen, umstritten (F. 4)'],
      ['Belege', '**Primacy-Effekt**, Ersparnis bei Ebbinghaus'],
      ['Kritik', 'Glenberg et al. (1977), Verarbeitungstiefe: Information kann auch **direkt** ins LZG (LB S. 121)'],
    ],
  },
  att: {
    title: 'Pfeil «Aufmerksamkeit»',
    rows: [['Bedeutung', 'Nur was **Aufmerksamkeit** erhält, gelangt vom sensorischen Gedächtnis ins KZG – Sperling: «vieles wahrgenommen, weniges ausgewählt». (F. 4, 7)']],
  },
  rep: {
    title: 'Schleife «Wiederholen»',
    rows: [
      ['Bedeutung', '**Wiederholen hält** Information im KZG. (F. 4)'],
      ['Annahme', 'Wiederholen überträgt ins LZG – durch **Glenberg et al. (1977)** in Frage gestellt (freies Erinnern 11/7/13 %).'],
    ],
  },
  store: {
    title: 'Pfeil «Speicherung»',
    rows: [['Bedeutung', 'KZG → LZG. Im Modell: Information muss im KZG memoriert werden, um ins LZG zu gelangen. (LB S. 119–120)']],
  },
  abruf: {
    title: 'Pfeil «Abruf»',
    rows: [['Bedeutung', 'LZG → KZG: Abgerufene Information wird wieder im KZG verfügbar (z. B. Primacy-Items beim freien Erinnern). (F. 4)']],
  },
};

export function Mehrspeicher() {
  const [sel, setSel] = useState<StoreId>('kzg');
  const box = (id: StoreId, y: number, label: string[]) => (
    <g className={'pk-hit kg-store' + (sel === id ? ' on' : '')} role="button" tabIndex={0} onClick={() => setSel(id)} onKeyDown={keyAct(() => setSel(id))}>
      <rect x={110} y={y} width={120} height={48} rx={8} />
      {label.map((l, k) => (
        <text key={k} className="pk-t b" x={170} y={y + 21 + k * 15 - (label.length - 1) * 4}>
          {l}
        </text>
      ))}
    </g>
  );
  const lab = (id: StoreId, x: number, y: number, text: string, anchor: 'start' | 'end' | 'middle' = 'start') => (
    <g className={'pk-hit kg-store-lab' + (sel === id ? ' on' : '')} role="button" tabIndex={0} onClick={() => setSel(id)} onKeyDown={keyAct(() => setSel(id))}>
      <text className="pk-t s b" x={x} y={y} style={{ textAnchor: anchor }}>
        {text}
      </text>
    </g>
  );
  const loss = (y: number, text: string) => (
    <>
      <line x1={108} y1={y} x2={70} y2={y} className="kg-arrow-line" markerEnd="url(#kg-ms-arr)" />
      <text className="pk-t s kg-loss" x={66} y={y + 4} style={{ textAnchor: 'end' }}>
        {text}
      </text>
    </>
  );
  const info = STORE_INFO[sel];
  return (
    <Shell title="Interaktiv: Mehrspeichermodell (Atkinson & Shiffrin, 1968)" note="Speicher, Pfeile und «Wiederholen» anklicken. Schema nach Abb. 41 (F. 4).">
      <div className="pk-split kg-split-wide">
        <svg viewBox="0 0 330 260" className="pk-svg" role="img" aria-label="Mehrspeichermodell">
          <defs>
            <marker id="kg-ms-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="kg-arrow-head" />
            </marker>
          </defs>
          {[150, 170, 190].map((x) => (
            <line key={x} x1={x} y1={2} x2={x} y2={22} className="kg-arrow-line" markerEnd="url(#kg-ms-arr)" />
          ))}
          <text className="pk-t s" x={230} y={14}>
            (externer) Input
          </text>
          {box('sens', 24, ['sensorisches', 'Gedächtnis'])}
          <line x1={170} y1={72} x2={170} y2={104} className="kg-arrow-line" markerEnd="url(#kg-ms-arr)" />
          {lab('att', 178, 92, 'Aufmerksamkeit')}
          {box('kzg', 106, ['Kurzzeit-', 'gedächtnis'])}
          <g className={'pk-hit kg-store-lab' + (sel === 'rep' ? ' on' : '')} role="button" tabIndex={0} onClick={() => setSel('rep')} onKeyDown={keyAct(() => setSel('rep'))}>
            <path d="M 232 118 C 270 100, 280 150, 236 146" className="kg-arrow-line" markerEnd="url(#kg-ms-arr)" />
            <text className="pk-t s b" x={292} y={136}>
              Wiederholen
            </text>
          </g>
          <line x1={185} y1={156} x2={185} y2={188} className="kg-arrow-line" markerEnd="url(#kg-ms-arr)" />
          <line x1={155} y1={188} x2={155} y2={156} className="kg-arrow-line" markerEnd="url(#kg-ms-arr)" />
          {lab('store', 192, 176, 'Speicherung')}
          {lab('abruf', 148, 176, 'Abruf', 'end')}
          {box('lzg', 190, ['Langzeit-', 'gedächtnis'])}
          {loss(48, 'Zerfall')}
          {loss(130, 'Displacement')}
          {loss(214, 'Interferenz?')}
        </svg>
        <div className="pk-detail">
          <h4>{info.title}</h4>
          <table className="kg-slope-table kg-info-table">
            <tbody>
              {info.rows.map(([k, v]) => (
                <tr key={k}>
                  <th>{k}</th>
                  <td>
                    <Rich text={v} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ Zuordnen: Welcher Speicher? ══════════════ */

const ST_CATS = [
  { id: 'sens', label: 'sensorisches Gedächtnis', color: '#2a78d6' },
  { id: 'kzg', label: 'KZG', color: '#eb6834' },
  { id: 'lzg', label: 'LZG', color: '#1baf7a' },
];
const ST_ITEMS: SortItem[] = [
  { text: 'Verlust durch Zerfall', cat: 'sens', why: '(F. 4)' },
  { text: 'Verlust durch Displacement (Verdrängung)', cat: 'kzg', why: 'Neue Information verdrängt alte bei begrenzter Kapazität. (F. 4)' },
  { text: 'Verlust durch Interferenz (mit «?»)', cat: 'lzg', why: 'Umstritten – daher das Fragezeichen. (F. 4)' },
  { text: '7 ± 2 Chunks', cat: 'kzg', why: 'Miller (1956). (F. 9)' },
  { text: 'Dauer max. ca. 15–20 s', cat: 'kzg', why: '(F. 9)' },
  { text: 'Teilbericht-Vorteil nach ca. 1 s verschwunden', cat: 'sens', why: 'Sperling (1960). (F. 8)' },
  { text: 'Recency-Effekt', cat: 'kzg', why: 'Letzte Items beim Abruf noch im KZG. (F. 17)' },
  { text: 'Primacy-Effekt', cat: 'lzg', why: 'Erste Items öfter wiederholt, im LZG. (F. 17)' },
  { text: 'Wiederholen hält die Information hier', cat: 'kzg', why: '(F. 4)' },
  { text: 'ikonisches und echoisches Gedächtnis', cat: 'sens', why: 'Visuell bzw. auditiv. (LB S. 118–119)' },
  { text: 'Maskierung: neues Muster überschreibt den Inhalt', cat: 'sens', why: '(LB S. 118)' },
  { text: 'Zahlenspanne (meist 7–8 Ziffern)', cat: 'kzg', why: '(F. 10; LB S. 120)' },
  { text: 'James: primäres Gedächtnis (gerade erlebte Gegenwart)', cat: 'kzg', why: '≈ heutiges KZG. (F. 3)' },
  { text: 'James: sekundäres Gedächtnis (echte Vergangenheit)', cat: 'lzg', why: '≈ heutiges LZG. (F. 3)' },
  { text: 'Ersparnis beim Wiedererlernen (Ebbinghaus)', cat: 'lzg', why: 'Spuren auch ohne freien Abruf. (F. 18)' },
  { text: 'bleibt bei verzögertem Abruf erhalten', cat: 'lzg', why: 'Verzögerung löscht nur den Recency-Effekt (KZG). (F. 17)' },
];

export function SpeicherSort() {
  return (
    <Shell title="Zuordnen üben: Welcher Speicher?">
      <SortTrainer categories={ST_CATS} items={ST_ITEMS} prompt="Wohin gehört" />
    </Shell>
  );
}

/* ══════════════ Sperling (1960): Selbstversuch Ganz- vs. Teilbericht ══════════════ */

const SP_REF: [number, number][] = [
  [0, 82],
  [100, 60],
  [300, 51],
  [1000, 40],
];
const SP_SHOW_MS = 100;
const ROW_NAMES = ['oben (hoher Ton)', 'Mitte (mittlerer Ton)', 'unten (tiefer Ton)'];
const ROW_FREQ = [880, 440, 220];

let audioCtx: AudioContext | null = null;
function beep(freq: number, ms = 250) {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = audioCtx ?? new Ctx();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.frequency.value = freq;
    g.gain.value = 0.15;
    o.connect(g).connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + ms / 1000);
  } catch {
    /* ohne Ton: der Pfeil zeigt die Reihe */
  }
}

type SpMode = 'ganz' | 'teil';
type SpStage = 'fix' | 'show' | 'blank' | 'resp' | 'fb';

function makeMatrix() {
  return shuffle(CONSONANTS).slice(0, 12);
}

export function Sperling() {
  const [mode, setMode] = useState<SpMode>('teil');
  const [delay, setDelay] = useState(0);
  const [tone, setTone] = useState(true);
  const [stage, setStage] = useState<SpStage | null>(null);
  const [m, setM] = useState<string[]>([]);
  const [row, setRow] = useState(0);
  const [input, setInput] = useState('');
  const [res, setRes] = useState<{ key: string; pct: number }[]>([]);
  const [last, setLast] = useState<{ ok: string[]; target: string[] } | null>(null);
  const inp = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!stage) return;
    let id: number | undefined;
    if (stage === 'fix') id = window.setTimeout(() => setStage('show'), 600);
    else if (stage === 'show') id = window.setTimeout(() => setStage(mode === 'teil' ? 'blank' : 'resp'), SP_SHOW_MS);
    else if (stage === 'blank')
      id = window.setTimeout(() => {
        if (tone) beep(ROW_FREQ[row]);
        setStage('resp');
      }, delay);
    else if (stage === 'resp') inp.current?.focus();
    return () => window.clearTimeout(id);
  }, [stage, mode, delay, row, tone]);

  const start = () => {
    if (tone && mode === 'teil') beep(0.0001, 1); // Audio im Klick-Kontext freischalten
    setM(makeMatrix());
    setRow(Math.floor(Math.random() * 3));
    setInput('');
    setLast(null);
    setStage('fix');
  };
  const submit = () => {
    const typed = Array.from(new Set(input.toUpperCase().replace(/[^A-Z]/g, '').split('')));
    const target = mode === 'teil' ? m.slice(row * 4, row * 4 + 4) : m;
    const ok = typed.filter((c) => target.includes(c));
    const pct = Math.round((ok.length / target.length) * 100);
    setRes((r) => [...r, { key: mode === 'teil' ? `t${delay}` : 'ganz', pct }]);
    setLast({ ok, target });
    setStage('fb');
  };

  const avg = (key: string) => {
    const rs = res.filter((r) => r.key === key);
    return rs.length ? rs.reduce((a, r) => a + r.pct, 0) / rs.length : null;
  };
  const own: [number, number][] = [0, 300, 1000].map((d) => [d, avg(`t${d}`)] as [number, number | null]).filter((p): p is [number, number] => p[1] !== null);
  const ownWhole = avg('ganz');
  const series: Series[] = [{ label: 'Teilbericht (Folie)', cls: 's2', pts: SP_REF, hollow: true, faint: own.length > 0 }];
  if (own.length) series.push({ label: 'Teilbericht (du)', cls: 's1', pts: own });

  const showMatrix = stage === 'show' || stage === 'fb';
  return (
    <Shell
      title="Selbstversuch: Sperling (1960) – Ganzbericht vs. Teilbericht"
      note={`Matrix aus 12 Konsonanten (3 × 4), ${SP_SHOW_MS} ms sichtbar (Original ca. 50 ms). Teilbericht: Erst **nach** dem Verschwinden zeigt ein Ton (hoch / mittel / tief) bzw. ein Pfeil, welche Reihe zu nennen ist. Gezählt werden richtige Buchstaben, unabhängig von der Position.`}
    >
      {!stage || stage === 'fb' ? (
        <div className="ew-chiprow">
          <Seg
            label="Verfahren"
            value={mode}
            onChange={setMode}
            options={[
              ['ganz', 'Ganzbericht'],
              ['teil', 'Teilbericht'],
            ]}
          />
          {mode === 'teil' && (
            <Seg
              label="Verzögerung des Tons"
              value={String(delay)}
              onChange={(v) => setDelay(+v)}
              options={[
                ['0', 'Ton sofort'],
                ['300', 'nach 0,3 s'],
                ['1000', 'nach 1 s'],
              ]}
            />
          )}
          {mode === 'teil' && (
            <label className="ew-check">
              <input type="checkbox" checked={tone} onChange={(e) => setTone(e.target.checked)} /> mit Ton
            </label>
          )}
        </div>
      ) : null}
      <div className="pk-split kg-split-wide">
        <div className="kg-stroop">
          <div className="kg-sp-stage" aria-live="off">
            {stage === 'fix' && <span className="kg-fix">+</span>}
            {showMatrix && (
              <div className="kg-sp-grid">
                {m.map((c, k) => {
                  const r = Math.floor(k / 4);
                  let cls = '';
                  if (stage === 'fb') {
                    const inTarget = last?.target.includes(c);
                    cls = inTarget ? (last?.ok.includes(c) ? 'hit' : 'miss') : 'dim';
                  }
                  return (
                    <span key={k} className={cls} data-row={r}>
                      {c}
                    </span>
                  );
                })}
              </div>
            )}
            {stage === 'resp' && mode === 'teil' && (
              <div className="kg-sp-cue">
                {[0, 1, 2].map((r) => (
                  <span key={r} className={r === row ? 'on' : ''}>
                    {r === row ? '◀ diese Reihe' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
          {stage === 'resp' && (
            <form
              className="kg-sp-form"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <input
                ref={inp}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={mode === 'teil' ? `Buchstaben der Reihe ${ROW_NAMES[row]}` : 'alle Buchstaben, die du gesehen hast'}
                autoComplete="off"
                aria-label="Antwort"
              />
              <button className="btn small">OK</button>
            </form>
          )}
          {stage === 'fb' && last && (
            <p className="small">
              <strong>
                {last.ok.length} von {last.target.length}
              </strong>{' '}
              richtig ({Math.round((last.ok.length / last.target.length) * 100)} %){mode === 'teil' && ` – Reihe ${ROW_NAMES[row]}`}. Grün = genannt, rot = verpasst.
            </p>
          )}
          {(!stage || stage === 'fb') && (
            <button className="btn small" onClick={start}>
              {stage ? 'Nächster Durchgang' : 'Durchgang starten'}
            </button>
          )}
        </div>
        <div>
          <LineChart
            label="Verfügbare Buchstaben nach Verzögerung"
            series={series}
            x={[0, 1300]}
            y={[0, 100]}
            xTicks={[0, 300, 1000]}
            yTicks={[0, 25, 50, 75, 100]}
            xLabel="Verzögerung des Tons (ms)"
            yLabel="verfügbar (%)"
            H={210}
          >
            {(sx, sy) => (
              <>
                <rect x={sx(1200) - 5} y={sy(36) - 5} width={10} height={10} className="kg-sq ref" />
                {ownWhole !== null && <rect x={sx(1200) - 5} y={sy(ownWhole) - 5} width={10} height={10} className="kg-sq own" />}
                <text className="pk-t s" x={sx(1200)} y={sy(36) + 18}>
                  Ganzbericht
                </text>
              </>
            )}
          </LineChart>
          <Legend
            items={[
              { label: 'Folie (F. 8)', cls: 's2' },
              { label: 'deine Mittelwerte', cls: 's1' },
            ]}
          />
          <p className="small muted">
            Durchgänge: {res.length} · Teilbericht: «% der Reihe» ≈ «% aller Buchstaben verfügbar» (3,04 · 3 ≈ 9 von 12).
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ Zahlenspanne und Chunking (Selbstversuch) ══════════════ */

type SpanMode = 'ziffern' | 'buchstaben' | 'chunks';
const ACRONYMS = ['FBI', 'CIA', 'IBM', 'MTV', 'USA', 'SBB', 'ETH', 'UNO', 'BMW', 'VIP', 'DNA', 'PDF', 'SMS', 'KFC', 'ABC', 'TGV'];
const SPAN_START: Record<SpanMode, number> = { ziffern: 4, buchstaben: 4, chunks: 6 };
const SPAN_STEP: Record<SpanMode, number> = { ziffern: 1, buchstaben: 1, chunks: 3 };
const SPAN_MAX: Record<SpanMode, number> = { ziffern: 11, buchstaben: 11, chunks: 18 };

function makeSpanSeq(mode: SpanMode, len: number): string[] {
  if (mode === 'chunks') return shuffle(ACRONYMS).slice(0, len / 3).join('').split('');
  const pool = mode === 'ziffern' ? '0123456789'.split('') : CONSONANTS;
  const out: string[] = [];
  while (out.length < len) {
    const c = pool[Math.floor(Math.random() * pool.length)];
    if (c !== out[out.length - 1] && (mode === 'ziffern' || !out.includes(c))) out.push(c);
  }
  return out;
}

type SpanStage = 'idle' | 'show' | 'resp' | 'fb' | 'done';

export function Zahlenspanne() {
  const [mode, setMode] = useState<SpanMode>('ziffern');
  const [len, setLen] = useState(4);
  const [seq, setSeq] = useState<string[]>([]);
  const [pos, setPos] = useState(-1);
  const [stage, setStage] = useState<SpanStage>('idle');
  const [fails, setFails] = useState(0);
  const [best, setBest] = useState(0);
  const [input, setInput] = useState('');
  const [lastOk, setLastOk] = useState(false);
  const [results, setResults] = useState<Partial<Record<SpanMode, number>>>({});
  const inp = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (stage === 'resp') inp.current?.focus();
    if (stage !== 'show') return;
    const id = window.setTimeout(() => {
      if (pos + 1 >= seq.length * 2) setStage('resp');
      else setPos((p) => p + 1);
    }, pos % 2 === 0 ? 800 : 200);
    return () => window.clearTimeout(id);
  }, [stage, pos, seq]);

  const run = (l: number) => {
    setSeq(makeSpanSeq(mode, l));
    setLen(l);
    setPos(-1);
    setInput('');
    setStage('show');
  };
  const start = () => {
    setFails(0);
    setBest(0);
    run(SPAN_START[mode]);
  };
  const submit = () => {
    const ok = input.toUpperCase().replace(/[^A-Z0-9]/g, '') === seq.join('');
    setLastOk(ok);
    if (ok) {
      setBest(len);
      setFails(0);
    } else setFails((f) => f + 1);
    setStage('fb');
  };
  const next = () => {
    if (lastOk) {
      if (len + SPAN_STEP[mode] > SPAN_MAX[mode]) return finish(len);
      run(len + SPAN_STEP[mode]);
    } else if (fails >= 2) finish(best);
    else run(len);
  };
  const finish = (b: number) => {
    setResults((r) => ({ ...r, [mode]: b }));
    setStage('done');
  };
  const item = pos >= 0 && pos % 2 === 0 ? seq[pos / 2] : '';
  const MODE_LABEL: Record<SpanMode, string> = { ziffern: 'Ziffern', buchstaben: 'Buchstaben (zufällig)', chunks: 'Buchstaben (bekannte Kürzel)' };

  return (
    <Shell
      title="Selbstversuch: Gedächtnisspanne und Chunking"
      note="Zeichen erscheinen einzeln (1 pro Sekunde); danach die Reihe in der richtigen Reihenfolge eintippen. Richtig → eine Stufe länger; zweimal falsch auf derselben Länge → Ende. Vergleiche die Modi: Bekannte Kürzel (FBI, CIA …) erlauben dank Chunking viel längere Buchstabenreihen. (F. 9–15)"
    >
      {(stage === 'idle' || stage === 'done') && (
        <div className="pk-detail">
          <Seg label="Material" value={mode} onChange={setMode} options={(Object.keys(MODE_LABEL) as SpanMode[]).map((k) => [k, MODE_LABEL[k]])} />
          {stage === 'done' && (
            <p>
              Deine Spanne ({MODE_LABEL[mode]}): <strong>{results[mode] || '< ' + SPAN_START[mode]}</strong> Zeichen
              {mode === 'chunks' && results.chunks ? ` = ${results.chunks / 3} Chunks` : ''}.
            </p>
          )}
          {Object.keys(results).length > 0 && (
            <p className="small">
              {(Object.keys(MODE_LABEL) as SpanMode[]).map((k) => (
                <span key={k} className="kg-chip-stat">
                  {MODE_LABEL[k]}: {results[k] ?? '–'}
                </span>
              ))}
            </p>
          )}
          <p className="small muted">
            <Rich text="Zum Vergleich: meist **7–8 Ziffern** (LB S. 120); **7 ± 2 Chunks** (Miller, 1956). Zufällige Zeichen verhindern Chunking. (F. 9–10)" />
          </p>
          <button className="btn small" onClick={start}>
            Test starten
          </button>
        </div>
      )}
      {(stage === 'show' || stage === 'resp' || stage === 'fb') && (
        <div className="kg-stroop">
          <div className="muted small">
            Länge {len} · {MODE_LABEL[mode]} · bisher bestes Ergebnis: {best || '–'}
          </div>
          <div className="kg-stroop-stage">{stage === 'show' ? <span>{item}</span> : <span className="kg-fix">{stage === 'resp' ? '?' : seq.join(' ')}</span>}</div>
          {stage === 'resp' && (
            <form
              className="kg-sp-form"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <input ref={inp} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Reihe eintippen" autoComplete="off" aria-label="Antwort" />
              <button className="btn small">OK</button>
            </form>
          )}
          {stage === 'fb' && (
            <div className={'ew-trainer-fb ' + (lastOk ? 'ok' : 'bad')}>
              <strong>{lastOk ? 'Richtig!' : 'Leider falsch.'}</strong>{' '}
              {lastOk ? 'Nächste Reihe ist länger.' : fails >= 2 ? 'Zweimal falsch – Test beendet.' : 'Noch ein Versuch auf dieser Länge.'}
              <div>
                <button className="btn small" autoFocus onClick={next}>
                  Weiter
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Shell>
  );
}

/* ══════════════ Chunking: Schach (Chase & Simon, 1973) und Folienbeispiele ══════════════ */

const CHUNK_DEMOS = {
  buchstaben: {
    label: 'F. 13: Buchstaben',
    raw: 'F B I C I A I B M M T V'.split(' '),
    chunks: ['FBI', 'CIA', 'IBM', 'MTV'],
    text: '12 Einzelbuchstaben – oder **4 Chunks**, wenn man die Kürzel kennt.',
  },
  alphabet: {
    label: 'F. 14: Alphabet',
    raw: 'G D C E I A H B F'.split(' '),
    chunks: ['A B C D E F G H I'],
    text: 'Dieselben 9 Buchstaben: ungeordnet 9 Einheiten, in Alphabet-Reihenfolge praktisch **1 Chunk**.',
  },
  satz: {
    label: 'F. 15: Satz',
    raw: 'Wald Hase Weg dunklen kreuzte lief meinen ich als durch den ein'.split(' '),
    chunks: ['Als ich durch den dunklen Wald lief, kreuzte ein Hase meinen Weg'],
    text: '12 unverbundene Wörter – oder **ein Satz**. Entscheidend ist die **Zahl der Einheiten**, nicht die Menge an Information.',
  },
};

export function ChaseSimon() {
  const [view, setView] = useState<'schach' | keyof typeof CHUNK_DEMOS>('schach');
  const [stell, setStell] = useState<'echt' | 'zufall'>('echt');
  const [grouped, setGrouped] = useState(false);
  const demo = view === 'schach' ? null : CHUNK_DEMOS[view];
  return (
    <Shell title="Interaktiv: Chunking – Schach und Folienbeispiele" note="Schachwerte (1. Durchgang) aus Abb. 43 (F. 12) abgelesen.">
      <Seg
        label="Beispiel"
        value={view}
        onChange={(v) => {
          setView(v);
          setGrouped(false);
        }}
        options={[
          ['schach', 'F. 12: Schach'],
          ['buchstaben', CHUNK_DEMOS.buchstaben.label],
          ['alphabet', CHUNK_DEMOS.alphabet.label],
          ['satz', CHUNK_DEMOS.satz.label],
        ]}
      />
      {view === 'schach' ? (
        <div className="pk-split kg-split-wide">
          <div>
            <Seg
              label="Stellung"
              value={stell}
              onChange={setStell}
              options={[
                ['echt', 'echte Spielstellung'],
                ['zufall', 'Zufallsstellung'],
              ]}
            />
            <Bars
              rows={[
                { label: 'Profis', value: stell === 'echt' ? 15 : 2, text: `≈ ${stell === 'echt' ? 15 : 2} Figuren`, color: 'var(--ew-s2)' },
                { label: 'Anfänger', value: stell === 'echt' ? 5 : 2, text: `≈ ${stell === 'echt' ? 5 : 2} Figuren`, color: 'var(--ew-s1)' },
              ]}
              max={20}
            />
          </div>
          <div className="pk-detail">
            <p className="small">
              <Rich
                text={
                  stell === 'echt'
                    ? '**Echte Stellungen:** Profis bauen viel mehr Figuren korrekt nach (≈ 15 vs. 5 im 1. Durchgang) – sie erkennen **typische Muster** und speichern sie als Chunks.'
                    : '**Zufallsstellungen:** **kein Vorteil** (beide ≈ 2). → Der Vorteil beruht auf **Chunks** (Vorwissen), **nicht** auf einem generell besseren Gedächtnis. (F. 12)'
                }
              />
            </p>
          </div>
        </div>
      ) : (
        demo && (
          <div className="pk-detail">
            <div className="kg-chunks">
              {(grouped ? demo.chunks : demo.raw).map((c, k) => (
                <span key={k} className={grouped ? 'chunk' : ''}>
                  {c}
                </span>
              ))}
            </div>
            <p>
              Einheiten im KZG: <strong>{grouped ? demo.chunks.length : demo.raw.length}</strong>
            </p>
            <button className="btn small ghost" onClick={() => setGrouped((g) => !g)}>
              {grouped ? 'Einzeln zeigen' : 'Mit Vorwissen bündeln'}
            </button>
            <p className="small pk-mt">
              <Rich text={demo.text} />
            </p>
          </div>
        )
      )}
    </Shell>
  );
}

/* ══════════════ Serielle Positionskurve (Selbstversuch) ══════════════ */

const SP_WORDS = [
  'Apfel', 'Brücke', 'Kerze', 'Löffel', 'Garten', 'Schiff', 'Wolke', 'Teppich', 'Fenster', 'Gabel', 'Spiegel', 'Koffer', 'Mantel', 'Tasche',
  'Hammer', 'Pinsel', 'Kissen', 'Flasche', 'Schlüssel', 'Bleistift', 'Zitrone', 'Leiter', 'Trommel', 'Besen', 'Kirche', 'Insel', 'Stiefel',
  'Muschel', 'Laterne', 'Rakete', 'Tomate', 'Geige', 'Zelt', 'Brunnen', 'Kamin', 'Sessel', 'Blume', 'Wagen', 'Feder', 'Turm',
];
const SERIAL_N = 10;
const REF_IMM = [78, 62, 50, 42, 38, 42, 50, 60, 72, 85];
const REF_DEL = [70, 52, 42, 36, 33, 32, 32, 32, 32, 32];
const DISTRACT_S = 30;

type SerStage = 'idle' | 'show' | 'distract' | 'recall' | 'fb';
type SerMode = 'sofort' | 'verzoegert';

export function SeriellePosition() {
  const [mode, setMode] = useState<SerMode>('sofort');
  const [stage, setStage] = useState<SerStage>('idle');
  const [list, setList] = useState<string[]>([]);
  const [pos, setPos] = useState(-1);
  const [left, setLeft] = useState(DISTRACT_S);
  const [start3, setStart3] = useState(400);
  const [input, setInput] = useState('');
  const [hits, setHits] = useState<boolean[]>([]);
  const [acc, setAcc] = useState<Record<SerMode, { runs: number; counts: number[] }>>({
    sofort: { runs: 0, counts: Array(SERIAL_N).fill(0) },
    verzoegert: { runs: 0, counts: Array(SERIAL_N).fill(0) },
  });

  useEffect(() => {
    if (stage === 'show') {
      const id = window.setTimeout(() => {
        if (pos + 1 >= SERIAL_N * 2) setStage(mode === 'sofort' ? 'recall' : 'distract');
        else setPos((p) => p + 1);
      }, pos % 2 === 0 ? 900 : 250);
      return () => window.clearTimeout(id);
    }
    if (stage === 'distract') {
      if (left <= 0) {
        setStage('recall');
        return;
      }
      const id = window.setTimeout(() => setLeft((l) => l - 1), 1000);
      return () => window.clearTimeout(id);
    }
  }, [stage, pos, mode, left]);

  const start = () => {
    setList(shuffle(SP_WORDS).slice(0, SERIAL_N));
    setPos(-1);
    setLeft(DISTRACT_S);
    setStart3(300 + Math.floor(Math.random() * 600));
    setInput('');
    setStage('show');
  };
  const submit = () => {
    const typed = splitWords(input);
    const h = list.map((w) => typed.includes(normWord(w)));
    setHits(h);
    setAcc((a) => ({ ...a, [mode]: { runs: a[mode].runs + 1, counts: a[mode].counts.map((c, k) => c + (h[k] ? 1 : 0)) } }));
    setStage('fb');
  };
  const ownPts = (m: SerMode): [number, number][] =>
    acc[m].runs ? acc[m].counts.map((c, k) => [k + 1, (c / acc[m].runs) * 100] as [number, number]) : [];
  const series: Series[] = [
    { label: 'sofort (Schema)', cls: 's2', pts: REF_IMM.map((v, k) => [k + 1, v] as [number, number]), faint: true },
    { label: 'verzögert (Schema)', cls: 's2', pts: REF_DEL.map((v, k) => [k + 1, v] as [number, number]), dashed: true, faint: true },
  ];
  if (acc.sofort.runs) series.push({ label: 'du: sofort', cls: 's1', pts: ownPts('sofort') });
  if (acc.verzoegert.runs) series.push({ label: 'du: verzögert', cls: 's3', pts: ownPts('verzoegert'), dashed: true });
  const word = pos >= 0 && pos % 2 === 0 ? list[pos / 2] : '';

  return (
    <Shell
      title="Selbstversuch: Serielle Positionskurve"
      note="10 Wörter erscheinen nacheinander; danach in beliebiger Reihenfolge eintippen (freie Abfrage, F. 16). «Verzögert»: vorher 30 s laut in 3er-Schritten rückwärts zählen – das verhindert Wiederholen und leert das KZG. Referenzkurven schematisch nach Abb. 44 (F. 17). Mehrere Durchgänge glätten deine Kurve."
    >
      <div className="pk-split kg-split-wide">
        <div className="kg-stroop">
          {stage === 'idle' || stage === 'fb' ? (
            <div className="pk-detail" style={{ width: '100%' }}>
              <Seg
                label="Wiedergabe"
                value={mode}
                onChange={setMode}
                options={[
                  ['sofort', 'unmittelbar (immediate)'],
                  ['verzoegert', 'verzögert (30 s)'],
                ]}
              />
              {stage === 'fb' && (
                <div className="kg-serial-res">
                  {list.map((w, k) => (
                    <span key={w} className={hits[k] ? 'hit' : 'miss'}>
                      {k + 1}. {w}
                    </span>
                  ))}
                </div>
              )}
              <button className="btn small" onClick={start}>
                {stage === 'fb' ? 'Neue Liste' : 'Liste starten'}
              </button>
              <p className="small muted">
                Durchgänge: sofort {acc.sofort.runs} · verzögert {acc.verzoegert.runs}
              </p>
            </div>
          ) : (
            <>
              <div className="kg-stroop-stage kg-word-stage">
                {stage === 'show' && <span>{word}</span>}
                {stage === 'distract' && (
                  <span className="kg-distract">
                    Zähle laut in 3er-Schritten rückwärts ab <strong>{start3}</strong> … <em>{left} s</em>
                  </span>
                )}
                {stage === 'recall' && <span className="kg-fix">?</span>}
              </div>
              {stage === 'recall' && (
                <form
                  className="kg-sp-form wide"
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit();
                  }}
                >
                  <textarea autoFocus value={input} onChange={(e) => setInput(e.target.value)} placeholder="Alle Wörter, an die du dich erinnerst (Reihenfolge egal)" rows={3} aria-label="Erinnerte Wörter" />
                  <button className="btn small">Auswerten</button>
                </form>
              )}
            </>
          )}
        </div>
        <div>
          <LineChart
            label="Serielle Positionskurve"
            series={series}
            x={[0.5, 10.5]}
            y={[0, 100]}
            xTicks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
            yTicks={[0, 25, 50, 75, 100]}
            xLabel="Position in der Liste"
            yLabel="erinnert (%)"
            H={210}
          />
          <Legend
            items={[
              { label: 'Schema sofort', cls: 's2' },
              { label: 'Schema verzögert', cls: 's2', dashed: true },
              { label: 'du sofort', cls: 's1' },
              { label: 'du verzögert', cls: 's3', dashed: true },
            ]}
          />
          <p className="small">
            <Rich text="**Primacy** (Anfang, LZG) bleibt auch verzögert; **Recency** (Ende, KZG) verschwindet → zwei getrennte Speicher. (F. 17)" />
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* ══════════════ «Reine» Wiederholung: Ebbinghaus vs. Glenberg ══════════════ */

const EBB: [number, number][] = [
  [8, 19.8],
  [16, 17.6],
  [24, 16.7],
  [32, 14.3],
  [42, 11.5],
  [53, 9.8],
  [64, 7.3],
];

export function Wiederholung() {
  const [view, setView] = useState<'ebb' | 'glen'>('ebb');
  const [k, setK] = useState(0);
  const [measure, setMeasure] = useState<'frei' | 'wieder'>('frei');
  const [n, t] = EBB[k];
  return (
    <Shell
      title="Interaktiv: Hilft «reines» Wiederholen?"
      note="Ebbinghaus nach Abb. 45 (F. 18, Werte abgelesen); Glenberg, Smith & Green (1977) nach F. 19 und LB S. 121 (für die Wiedererkennung nennen die Unterlagen keine Zahlen)."
    >
      <Seg
        label="Studie"
        value={view}
        onChange={setView}
        options={[
          ['ebb', 'Ebbinghaus: Ersparnis'],
          ['glen', 'Glenberg et al. (1977)'],
        ]}
      />
      {view === 'ebb' ? (
        <div className="pk-split kg-split-wide">
          <LineChart
            label="Wiederholungen am 1. Tag vs. Zeit zum Wiedererlernen"
            series={[{ label: 'Ebbinghaus', cls: 's2', pts: EBB }]}
            x={[0, 70]}
            y={[0, 22]}
            xTicks={[8, 16, 24, 32, 42, 53, 64]}
            yTicks={[0, 5, 10, 15, 20]}
            xLabel="Wiederholungen der Liste am 1. Tag"
            yLabel="Minuten am 2. Tag"
          >
            {(sx, sy) => <line className="pk-marker" x1={sx(n)} x2={sx(n)} y1={sy(22)} y2={sy(0)} />}
          </LineChart>
          <div className="pk-detail">
            <label className="pk-slider">
              <span>
                Wiederholungen am 1. Tag: <strong>{n}</strong>
              </span>
              <input type="range" min={0} max={EBB.length - 1} step={1} value={k} onChange={(e) => setK(+e.target.value)} />
            </label>
            <p>
              Wiedererlernen am 2. Tag: <strong>≈ {t.toFixed(0)} min</strong>
            </p>
            <p className="small">
              <Rich text="**Ersparnismethode:** Gemessen wird, wie viel **weniger** Zeit das erneute Lernen braucht – das zeigt Gedächtnisreste **auch ohne freien Abruf**. Material: **sinnlose Silben** (JIH, BAZ, FUB). (F. 18)" />
            </p>
          </div>
        </div>
      ) : (
        <div className="pk-split kg-split-wide">
          <div>
            <Seg
              label="Gedächtnismass"
              value={measure}
              onChange={setMeasure}
              options={[
                ['frei', 'freies Erinnern'],
                ['wieder', 'Wiedererkennung'],
              ]}
            />
            {measure === 'frei' ? (
              <Bars
                rows={[
                  { label: '2 s wiederholt', value: 11, text: '11 %', color: 'var(--ew-s1)' },
                  { label: '6 s wiederholt', value: 7, text: '7 %', color: 'var(--ew-s1)' },
                  { label: '18 s wiederholt', value: 13, text: '13 %', color: 'var(--ew-s1)' },
                ]}
                max={30}
              />
            ) : (
              <div className="kg-arrow-up">
                <span>2 s</span>
                <span>6 s</span>
                <span>18 s</span>
                <em>↗ verbessert sich mit der Wiederholungsdauer (LB S. 121)</em>
              </div>
            )}
          </div>
          <div className="pk-detail">
            <p className="small">
              <Rich
                text={
                  measure === 'frei'
                    ? 'Zahl einprägen, dabei ein Wort **2, 6 oder 18 s** wiederholen (scheinbar nur «Zeitfüller»). Im **überraschenden** Worttest: **11 %, 7 %, 13 %** → **kein Unterschied**. Widerspricht der Annahme, dass Wiederholen im KZG **automatisch ins LZG** überträgt. (F. 19)'
                    : 'Die **Wiedererkennung** verbesserte sich durch Wiederholen **sehr wohl** (LB S. 121) – wie bei Ebbinghaus hinterlässt Wiederholen Spuren, nur nicht beim **freien Erinnern**.'
                }
              />
            </p>
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ══════════════ Verarbeitungstiefe (Selbstversuch nach Craik & Tulving) ══════════════ */

interface DepthWord {
  w: string;
  rhyme: string;
  tier: boolean;
}
const DEPTH_WORDS: DepthWord[] = [
  { w: 'Hund', rhyme: 'Mund', tier: true },
  { w: 'Maus', rhyme: 'Haus', tier: true },
  { w: 'Katze', rhyme: 'Glatze', tier: true },
  { w: 'Löwe', rhyme: 'Möwe', tier: true },
  { w: 'Ziege', rhyme: 'Wiege', tier: true },
  { w: 'Biene', rhyme: 'Schiene', tier: true },
  { w: 'Schlange', rhyme: 'Zange', tier: true },
  { w: 'Taube', rhyme: 'Schraube', tier: true },
  { w: 'Pferd', rhyme: 'Herd', tier: true },
  { w: 'Wurm', rhyme: 'Turm', tier: true },
  { w: 'Ente', rhyme: 'Rente', tier: true },
  { w: 'Hase', rhyme: 'Vase', tier: true },
  { w: 'Tisch', rhyme: 'Fisch', tier: false },
  { w: 'Stein', rhyme: 'Bein', tier: false },
  { w: 'Hand', rhyme: 'Wand', tier: false },
  { w: 'Tasse', rhyme: 'Kasse', tier: false },
  { w: 'Kanne', rhyme: 'Panne', tier: false },
  { w: 'Feder', rhyme: 'Leder', tier: false },
  { w: 'Brille', rhyme: 'Grille', tier: false },
  { w: 'Sonne', rhyme: 'Tonne', tier: false },
  { w: 'Lampe', rhyme: 'Rampe', tier: false },
  { w: 'Gabel', rhyme: 'Kabel', tier: false },
  { w: 'Ring', rhyme: 'Ding', tier: false },
  { w: 'Kissen', rhyme: 'Bissen', tier: false },
];
type Level = 'aussehen' | 'klang' | 'bedeutung';
const LEVELS: Level[] = ['aussehen', 'klang', 'bedeutung'];
const LEVEL_LABEL: Record<Level, string> = { aussehen: 'Aussehen', klang: 'Klang', bedeutung: 'Bedeutung' };
const CT_REF: Record<Level, number> = { aussehen: 10, klang: 14, bedeutung: 29 };
const DEPTH_N = 18;

interface DepthTrial {
  word: DepthWord;
  level: Level;
  upper: boolean;
  cue: string;
  answer: boolean;
}

function makeDepthTrials(): DepthTrial[] {
  const words = shuffle(DEPTH_WORDS).slice(0, DEPTH_N);
  const levels = shuffle(LEVELS.flatMap((l) => Array(DEPTH_N / 3).fill(l) as Level[]));
  return words.map((word, k) => {
    const level = levels[k];
    const yes = Math.random() < 0.5;
    if (level === 'aussehen') return { word, level, upper: yes, cue: '', answer: yes };
    if (level === 'klang') {
      const others = DEPTH_WORDS.filter((d) => d.w !== word.w);
      const cue = yes ? word.rhyme : others[Math.floor(Math.random() * others.length)].rhyme;
      return { word, level, upper: false, cue, answer: yes };
    }
    return { word, level, upper: false, cue: '', answer: word.tier };
  });
}

type DepthStage = 'idle' | 'q' | 'word' | 'between' | 'recall' | 'fb';

export function Verarbeitungstiefe() {
  const [trials, setTrials] = useState<DepthTrial[]>([]);
  const [i, setI] = useState(0);
  const [stage, setStage] = useState<DepthStage>('idle');
  const [input, setInput] = useState('');
  const [hits, setHits] = useState<boolean[]>([]);
  const [answered, setAnswered] = useState(0);
  const t = trials[i];

  useEffect(() => {
    let id: number | undefined;
    if (stage === 'q') id = window.setTimeout(() => setStage('word'), 1300);
    else if (stage === 'between')
      id = window.setTimeout(() => {
        if (i + 1 >= trials.length) setStage('recall');
        else {
          setI(i + 1);
          setStage('q');
        }
      }, 400);
    return () => window.clearTimeout(id);
  }, [stage, i, trials.length]);

  const start = () => {
    setTrials(makeDepthTrials());
    setI(0);
    setInput('');
    setAnswered(0);
    setStage('q');
  };
  const answer = () => {
    setAnswered((a) => a + 1);
    setStage('between');
  };
  const submit = () => {
    const typed = splitWords(input);
    setHits(trials.map((tr) => typed.includes(normWord(tr.word.w))));
    setStage('fb');
  };
  const question = (tr: DepthTrial) =>
    tr.level === 'aussehen'
      ? 'Ist das Wort in GROSSBUCHSTABEN geschrieben?'
      : tr.level === 'klang'
        ? `Reimt sich das Wort auf «${tr.cue}»?`
        : 'Ist es ein Tier?';
  const pct = (l: Level) => {
    const ts = trials.map((tr, k) => ({ tr, h: hits[k] })).filter((x) => x.tr.level === l);
    return ts.length ? Math.round((ts.filter((x) => x.h).length / ts.length) * 100) : 0;
  };

  return (
    <Shell
      title="Selbstversuch: Verarbeitungstiefe (nach Craik & Tulving, 1975)"
      note="Beiläufiges Lernen wie in der Hörsaal-Demonstration (F. 20–25): Zu jedem Wort beantwortest du eine Frage zu Aussehen, Klang oder Bedeutung. Was danach kommt, verraten wir erst am Schluss. Vergleichswerte: Abb. 46 (F. 27), eine Darbietung."
    >
      {stage === 'idle' && (
        <div className="pk-detail">
          <p>
            Es folgen {DEPTH_N} Wörter. Vor jedem Wort erscheint eine Ja/Nein-Frage – beantworte sie so schnell und richtig wie möglich.
          </p>
          <button className="btn small" onClick={start}>
            Start
          </button>
        </div>
      )}
      {(stage === 'q' || stage === 'word' || stage === 'between') && t && (
        <div className="kg-stroop">
          <div className="muted small">
            Wort {i + 1} / {trials.length}
          </div>
          <div className="kg-depth-q">{question(t)}</div>
          <div className="kg-stroop-stage kg-word-stage">
            {stage === 'word' ? <span>{t.upper ? t.word.w.toUpperCase() : t.word.w.toLowerCase()}</span> : <span className="kg-fix">+</span>}
          </div>
          <div className="kg-search-btns">
            <button className="btn" disabled={stage !== 'word'} onClick={answer}>
              Ja
            </button>
            <button className="btn ghost" disabled={stage !== 'word'} onClick={answer}>
              Nein
            </button>
          </div>
        </div>
      )}
      {stage === 'recall' && (
        <div className="kg-stroop">
          <div className="kg-depth-q">
            <strong>Überraschung:</strong> Schreibe alle Wörter auf, an die du dich erinnerst – Reihenfolge und Schreibweise egal.
          </div>
          <form
            className="kg-sp-form wide"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <textarea autoFocus value={input} onChange={(e) => setInput(e.target.value)} rows={3} placeholder="Wörter …" aria-label="Erinnerte Wörter" />
            <button className="btn small">Auswerten</button>
          </form>
        </div>
      )}
      {stage === 'fb' && (
        <div className="pk-split kg-split-wide">
          <div>
            <div className="kg-mini-h">Erinnert je Verarbeitungsebene</div>
            <Bars
              rows={LEVELS.map((l) => ({ label: `du · ${LEVEL_LABEL[l]}`, value: pct(l), text: `${pct(l)} %`, color: 'var(--ew-s1)' }))}
              max={100}
            />
            <Bars
              rows={LEVELS.map((l) => ({ label: `Craik & Tulving · ${LEVEL_LABEL[l]}`, value: CT_REF[l], text: `≈ ${CT_REF[l]} %`, color: 'var(--ew-s2)' }))}
              max={100}
            />
            <div className="kg-serial-res pk-mt">
              {trials.map((tr, k) => (
                <span key={tr.word.w} className={hits[k] ? 'hit' : 'miss'} title={LEVEL_LABEL[tr.level]}>
                  {tr.word.w} <small>({LEVEL_LABEL[tr.level][0]})</small>
                </span>
              ))}
            </div>
          </div>
          <div className="pk-detail">
            <p className="small">
              <Rich text="Typisch: **Bedeutung** > **Klang** > **Aussehen**. Du hast alle Wörter gleich lange gesehen – entscheidend ist die **Art der Verarbeitung**, nicht die Dauer (vgl. **Kapur et al., 1994**: 75 % vs. 57 % bei gleicher Betrachtungszeit; LB S. 121)." />
            </p>
            <p className="small muted">Mit nur 6 Wörtern pro Ebene schwanken die eigenen Werte stark. {answered} Fragen beantwortet.</p>
            <button className="btn small" onClick={start}>
              Nochmals (neue Wörter)
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}
