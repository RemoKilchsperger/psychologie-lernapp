import { useState } from 'react';
import type { ChapterId } from '../model';
import { chapterById } from '../content';
import { Rich } from './Rich';
import { Seg, Shell, keyAct } from './WidgetKit';

/* ── Gehirn-Übersicht: Wo liegt was? ── */

type Lobe = 'frontal' | 'parietal' | 'okzipital' | 'temporal';

interface Station {
  id: string;
  label: string;
  title: string;
  /** Lage in einfachen Worten */
  lage: string;
  /** Was passiert dort? (einfach) */
  fn: string;
  /** Wo es in der App vorkommt */
  vorkommen: { ch: ChapterId; text: string }[];
  x: number;
  y: number;
  /** liegt innen oder auf der Unterseite → gestrichelt */
  innen?: boolean;
  /** Beschriftung links/rechts/oben/unten vom Punkt */
  pos?: 'l' | 'r' | 'o' | 'u';
}

const STATIONEN: Station[] = [
  {
    id: 'auge',
    label: 'Netzhaut',
    title: 'Netzhaut (Retina) im Auge',
    lage: 'Im Auge, ausserhalb des Gehirns. **Start** der Sehbahn.',
    fn: 'Zapfen und Stäbchen wandeln Licht in Signale um. **Ganglienzellen** fassen mehrere Rezeptoren zusammen und melden **Kontrast**; ihre Axone bilden den **Sehnerv**.',
    vorkommen: [{ ch: 'wahrnehmung', text: 'Zapfen/Stäbchen, blinder Fleck, rezeptive Felder (**Kuffler, 1953**)' }],
    x: 34,
    y: 214,
    pos: 'u',
  },
  {
    id: 'chiasma',
    label: 'Chiasma',
    title: 'Chiasma opticum (Sehnervenkreuzung)',
    lage: '**Unter** dem Gehirn, hinter den Augen.',
    fn: 'Die **nasalen** Fasern kreuzen. Deshalb landet das **linke Gesichtsfeld in der rechten Hemisphäre** und umgekehrt.',
    vorkommen: [{ ch: 'wahrnehmung', text: 'Sehbahn (Übung «Die Sehbahn»)' }],
    x: 132,
    y: 250,
    innen: true,
    pos: 'u',
  },
  {
    id: 'cgl',
    label: 'CGL (Thalamus)',
    title: 'CGL im Thalamus (Corpus geniculatum laterale)',
    lage: '**Tief innen**, im Thalamus (Mitte des Gehirns).',
    fn: '**Umschaltstation** zwischen Auge und Grosshirnrinde. 6 Schichten (parvo- und magnozellulär). Die Zellen funktionieren wie Ganglienzellen: Sie melden **Kontrast**.',
    vorkommen: [{ ch: 'wahrnehmung', text: 'Sehbahn, Schichten ipsi-/kontralateral' }],
    x: 280,
    y: 160,
    innen: true,
    pos: 'o',
  },
  {
    id: 'sc',
    label: 'Colliculus sup.',
    title: 'Colliculus superior',
    lage: '**Innen**, im Mittelhirn (Hirnstamm), unterhalb des Thalamus.',
    fn: '**Zweiter Weg** vom Sehnerv, der **an CGL und V1 vorbeigeht**.',
    vorkommen: [{ ch: 'wahrnehmung', text: 'Sehbahn (alternativer Weg)' }],
    x: 318,
    y: 236,
    innen: true,
    pos: 'u',
  },
  {
    id: 'v1',
    label: 'V1',
    title: 'V1 – primärer visueller Kortex (Area striata, BA 17)',
    lage: 'Ganz **hinten**, im **Hinterhauptslappen** (Okzipitallappen).',
    fn: '**Erste Station in der Grosshirnrinde**: Hier kommt das Sehsignal nach dem CGL an. V1 zerlegt das Bild in **Linien und Kanten mit ihrer Orientierung** (Balken-/Kantendetektoren, **Hubel & Wiesel**) = **Merkmalsextraktion**. Aufbau **retinotop**: Benachbarte Punkte im Bild liegen auch in V1 nebeneinander; die Fovea bekommt mehr Fläche.',
    vorkommen: [
      { ch: 'wahrnehmung', text: 'Merkmalsextraktion, Hypersäulen, Retinotopie' },
      { ch: 'vorstellungen', text: 'Auch **beim Vorstellen** aktiv; **TMS über V1** stört die Vorstellung (**Kosslyn**)' },
      { ch: 'aufmerksamkeit', text: 'Grösserer Aufmerksamkeitsfokus = grössere, aber schwächere V1-Aktivierung (**Müller et al., 2003**)' },
    ],
    x: 476,
    y: 172,
    pos: 'r',
  },
  {
    id: 'v2',
    label: 'V2/V3',
    title: 'V2 (BA 18) und V3',
    lage: '**Hinterhauptslappen**, direkt um V1 herum.',
    fn: 'Nächste Stationen nach V1. Die Merkmale laufen hier in **getrennten Pfaden** weiter: Bewegung, Farbe, Orientierung (**Livingstone & Hubel, 1988**).',
    vorkommen: [{ ch: 'wahrnehmung', text: 'Merkmalskarten (dicke/dünne/helle Streifen)' }],
    x: 446,
    y: 126,
    pos: 'r',
  },
  {
    id: 'v4',
    label: 'V4',
    title: 'V4',
    lage: 'Übergang **Hinterhaupts- zu Schläfenlappen**, eher unten (im «Was»-Pfad). [Ergänzung]',
    fn: 'Weiterverarbeitung von Form und Farbe auf dem Weg zur Objekterkennung. Neurone hier werden durch **Aufmerksamkeit** beeinflusst.',
    vorkommen: [
      { ch: 'wahrnehmung', text: 'Weitere Areale nach V1' },
      { ch: 'aufmerksamkeit', text: 'Ein V4-Neuron feuert **weniger**, wenn auf das **andere** Objekt im rezeptiven Feld geachtet wird (**Luck et al., 1997**)' },
    ],
    x: 412,
    y: 244,
    pos: 'u',
  },
  {
    id: 'mt',
    label: 'MT/V5',
    title: 'MT/V5 (mit MST) – Bewegungsareal',
    lage: 'Seitlich, am Übergang **Hinterhaupts- zu Schläfenlappen**.',
    fn: 'Verarbeitet **Bewegung**.',
    vorkommen: [
      { ch: 'wahrnehmung', text: 'Weitere Areale nach V1 (V5/MT)' },
      { ch: 'aufmerksamkeit', text: 'Beachtete Bewegung aktiviert MT/MST stärker (**O’Craven, Downing & Kanwisher, 1999**)' },
    ],
    x: 386,
    y: 200,
    pos: 'l',
  },
  {
    id: 'was',
    label: '«Was»-Pfad',
    title: '«Was»-Pfad (ventral) → Schläfenlappen',
    lage: 'Von V1 nach **unten-vorne** in den **Schläfenlappen** (Temporallappen).',
    fn: '**Objekterkennung**: Was ist das? Belegt durch Läsionsbefunde bei Affen.',
    vorkommen: [
      { ch: 'wahrnehmung', text: 'Was- und Wo-Bahn; Objekterkennung (Stufe C)' },
    ],
    x: 300,
    y: 228,
    pos: 'l',
  },
  {
    id: 'wo',
    label: '«Wo»-Pfad',
    title: '«Wo»-Pfad (dorsal) → Scheitellappen',
    lage: 'Von V1 nach **oben-vorne** in den **Scheitellappen** (Parietallappen).',
    fn: '**Lokalisation**: Wo ist das? Nach **Milner & Goodale (1995)** eher ein Pfad für **Handlungen** («Wie greife ich danach?»).',
    vorkommen: [{ ch: 'wahrnehmung', text: 'Was- und Wo-Bahn' }],
    x: 392,
    y: 86,
    pos: 'l',
  },
  {
    id: 'parietal',
    label: 'Parietalkortex',
    title: 'Parietalkortex (Scheitellappen)',
    lage: '**Oben**, zwischen Stirn- und Hinterhauptslappen.',
    fn: 'Räumliche Verarbeitung: Wo ist etwas, wie liegt es im Raum? Wichtig für das **Binden von Merkmalen** mit Aufmerksamkeit und für **mentale Rotation**.',
    vorkommen: [
      { ch: 'vorstellungen', text: 'Mentale Rotation: Aktivität im Parietalkortex (**Shepard & Metzler**)' },
      { ch: 'aufmerksamkeit', text: 'Parietalschaden → **illusorische Verbindungen** sogar bei 10 s (**Friedman-Hill, Robertson & Treisman, 1995**)' },
    ],
    x: 300,
    y: 92,
    pos: 'o',
  },
  {
    id: 'ffa',
    label: 'FFA',
    title: 'FFA – fusiformes Gesichtsareal',
    lage: '**Unterseite** des Schläfenlappens (Gyrus fusiformis), im «Was»-Pfad.',
    fn: 'Reagiert besonders auf **Gesichter**.',
    vorkommen: [
      { ch: 'aufmerksamkeit', text: 'Beachtetes Gesicht → FFA stärker (**O’Craven et al., 1999**)' },
      { ch: 'vorstellungen', text: 'Auch beim **Vorstellen** von Gesichtern aktiv, schwächer (**O’Craven & Kanwisher, 2000**)' },
    ],
    x: 330,
    y: 276,
    innen: true,
    pos: 'u',
  },
  {
    id: 'ppa',
    label: 'PPA',
    title: 'PPA – parahippocampales Ortsareal',
    lage: '**Unterseite/Innenseite** des Schläfenlappens, neben dem Hippocampus.',
    fn: 'Reagiert besonders auf **Orte, Häuser und Szenen**.',
    vorkommen: [
      { ch: 'aufmerksamkeit', text: 'Beachtetes Haus → PPA stärker (**O’Craven et al., 1999**); ignorierte Szenen in der PPA (**Yi et al., 2004**)' },
      { ch: 'vorstellungen', text: 'Auch beim **Vorstellen** von Orten aktiv (**O’Craven & Kanwisher, 2000**)' },
    ],
    x: 262,
    y: 270,
    innen: true,
    pos: 'u',
  },
  {
    id: 'hippo',
    label: 'Hippocampus',
    title: 'Hippocampus (medialer Schläfenlappen)',
    lage: '**Innen** im Schläfenlappen.',
    fn: '**Dauerhaftes Speichern** von Gedächtnisinhalten.',
    vorkommen: [{ ch: 'gedaechtnis', text: 'Hippocampus/Temporallappen = dauerhaftes Speichern (LB S. 117–118)' }],
    x: 200,
    y: 238,
    innen: true,
    pos: 'u',
  },
  {
    id: 'pfc',
    label: 'Präfrontaler Kortex',
    title: 'Präfrontaler Kortex (vorderer Stirnlappen)',
    lage: 'Ganz **vorne**, hinter der Stirn.',
    fn: '**Bilden und Abrufen** von Gedächtnisinhalten; mehr Aktivität bei **tiefer** (bedeutungsbezogener) Verarbeitung.',
    vorkommen: [
      { ch: 'gedaechtnis', text: 'Präfrontale Regionen = Bildung und Abruf (LB S. 117–118)' },
      { ch: 'gedaechtnis', text: 'Tiefe Verarbeitung → mehr Aktivierung im **linken** präfrontalen Kortex (**Kapur et al., 1994**)' },
    ],
    x: 120,
    y: 130,
    pos: 'o',
  },
];

const LAPPEN: { id: Lobe; name: string; x: number; y: number }[] = [
  { id: 'frontal', name: 'Stirnlappen (frontal)', x: 150, y: 70 },
  { id: 'parietal', name: 'Scheitellappen (parietal)', x: 300, y: 52 },
  { id: 'okzipital', name: 'Hinterhaupt (okzipital)', x: 452, y: 58 },
  { id: 'temporal', name: 'Schläfenlappen (temporal)', x: 230, y: 300 },
];

type Filter = 'alle' | ChapterId;

const OUTLINE =
  'M 70 190 C 58 120 120 46 236 38 C 350 30 455 70 488 150 C 505 205 470 252 425 258 C 395 262 372 262 352 264 C 322 292 262 302 214 288 C 172 300 128 282 114 252 C 86 246 72 222 70 190 Z';

const label = (s: Station) => {
  const p = s.pos ?? 'r';
  if (p === 'l') return { x: s.x - 10, y: s.y + 4, anchor: 'end' as const };
  if (p === 'r') return { x: s.x + 10, y: s.y + 4, anchor: 'start' as const };
  if (p === 'o') return { x: s.x, y: s.y - 11, anchor: 'middle' as const };
  return { x: s.x, y: s.y + 18, anchor: 'middle' as const };
};

/**
 * Ohne `kapitel`: Gesamtübersicht mit allen Arealen und Kapitelfilter (Startseite).
 * Mit `kapitel`: nur die Areale, die in diesem Kapitel vorkommen (Einbau im Kapitel).
 */
export function HirnKarte({ kapitel }: { kapitel?: ChapterId }) {
  const stationen = kapitel ? STATIONEN.filter((s) => s.vorkommen.some((v) => v.ch === kapitel)) : STATIONEN;
  const [sel, setSel] = useState<string>(stationen.some((s) => s.id === 'v1') ? 'v1' : stationen[0].id);
  const [filter, setFilter] = useState<Filter>('alle');
  const st = stationen.find((s) => s.id === sel) ?? stationen[0];
  const aktiv = (s: Station) => filter === 'alle' || s.vorkommen.some((v) => v.ch === filter);
  const pick = (id: string) => () => setSel(id);
  const sehbahn = !kapitel || kapitel === 'wahrnehmung';
  const vorkommen = kapitel ? [...st.vorkommen].sort((a, b) => Number(b.ch === kapitel) - Number(a.ch === kapitel)) : st.vorkommen;

  return (
    <Shell
      title={kapitel ? 'Gehirn: Wo liegt das?' : 'Gehirn-Übersicht: Wo liegt was?'}
      note={
        kapitel
          ? `Schematische Seitenansicht (vorne = links). Gezeigt sind nur die Areale aus **Kapitel ${chapterById[kapitel].nr}**; alle Areale stehen in der Gehirn-Übersicht auf der Startseite. Gestrichelt = liegt **innen** oder auf der **Unterseite**.`
          : 'Schematische Seitenansicht der linken Hemisphäre (vorne = links). Gestrichelte Punkte liegen **innen** oder auf der **Unterseite**. Klicke auf einen Punkt; mit dem Filter siehst du, welche Areale in welchem Kapitel vorkommen.'
      }
    >
      {!kapitel && <Seg
        label="Kapitel"
        value={filter}
        onChange={setFilter}
        options={[
          ['alle', 'Alle'],
          ['wahrnehmung', 'Wahrnehmung'],
          ['vorstellungen', 'Vorstellungen'],
          ['aufmerksamkeit', 'Aufmerksamkeit'],
          ['gedaechtnis', 'Gedächtnis'],
        ]}
      />}
      <div className="kg-hirn-wrap">
        <svg viewBox="0 0 540 340" className="pk-svg kg-hirn" role="img" aria-label="Schema des Gehirns mit Arealen">
          <defs>
            <clipPath id="kg-hirn-clip">
              <path d={OUTLINE} />
            </clipPath>
            <marker id="kg-hirn-pfeil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="kg-hirn-pfeilspitze" />
            </marker>
          </defs>
          {/* Kleinhirn und Hirnstamm */}
          <ellipse cx={424} cy={284} rx={52} ry={27} className="kg-hirn-cb" />
          <path d="M 318 262 L 344 262 L 352 336 L 326 336 Z" className="kg-hirn-cb" />
          <text className="pk-t s" x={436} y={290}>
            Kleinhirn
          </text>
          {/* Lappen */}
          <g clipPath="url(#kg-hirn-clip)">
            <polygon points="0,0 255,0 222,198 140,212 110,262 0,262" className="kg-lobe frontal" />
            <polygon points="255,0 405,0 395,190 330,188 222,198" className="kg-lobe parietal" />
            <polygon points="405,0 600,0 600,400 410,400 395,190" className="kg-lobe okzipital" />
            <polygon points="140,212 222,198 330,188 395,190 410,400 110,400 110,262" className="kg-lobe temporal" />
          </g>
          <path d={OUTLINE} className="kg-hirn-outline" />
          {LAPPEN.map((l) => (
            <text key={l.id} className="pk-t s kg-lobe-label" x={l.x} y={l.y}>
              {l.name}
            </text>
          ))}
          {sehbahn && (
            <>
              {/* Sehbahn: Auge → Chiasma → CGL → V1 */}
              <path d="M 44 218 Q 90 246 132 250 Q 220 236 280 160 Q 380 150 470 172" className="kg-hirn-sehbahn" markerEnd="url(#kg-hirn-pfeil)" />
              {/* Was- und Wo-Pfad */}
              <path d="M 468 186 Q 400 236 300 228 Q 250 226 220 220" className="kg-hirn-pfad was" markerEnd="url(#kg-hirn-pfeil)" />
              <path d="M 466 160 Q 430 86 330 74" className="kg-hirn-pfad wo" markerEnd="url(#kg-hirn-pfeil)" />
            </>
          )}
          {stationen.map((s) => {
            const l = label(s);
            const on = s.id === sel;
            return (
              <g
                key={s.id}
                className={'pk-hit kg-hirn-st' + (on ? ' on' : '') + (aktiv(s) ? '' : ' off') + (s.innen ? ' innen' : '')}
                tabIndex={0}
                role="button"
                aria-label={s.title}
                onClick={pick(s.id)}
                onKeyDown={keyAct(pick(s.id))}
              >
                <circle cx={s.x} cy={s.y} r={on ? 8 : 6.5} />
                <text className="pk-t s b" x={l.x} y={l.y} style={{ textAnchor: l.anchor }}>
                  {s.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="pk-detail">
          <h4>{st.title}</h4>
          <p>
            <strong>Wo?</strong> <Rich text={st.lage} />
          </p>
          <p>
            <strong>Was passiert dort?</strong> <Rich text={st.fn} />
          </p>
          <p>
            <strong>Kommt vor in:</strong>
          </p>
          <ul className="kg-hirn-vork">
            {vorkommen.map((v, i) => (
              <li key={i} style={{ ['--ch' as string]: chapterById[v.ch].color }}>
                <span className="ew-dot" /> <strong>Kap. {chapterById[v.ch].nr}</strong>: <Rich text={v.text} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {sehbahn && <p className="muted small" style={{ marginTop: 10 }}>
        <strong>Der Weg des Sehens in einem Satz:</strong> Netzhaut → Sehnerv → Chiasma (Kreuzung) → CGL im Thalamus → <strong>V1</strong> ganz hinten → V2/V3 … → «Was» nach unten in den
        Schläfenlappen, «Wo» nach oben in den Scheitellappen.
      </p>}
    </Shell>
  );
}
