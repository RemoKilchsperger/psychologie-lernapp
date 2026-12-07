import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { srsEntry, useProgress } from '../lib/progress';
import { cardKey, chapterMap, type Deck, type DeckCard } from './types';
import { dueLabel, isDue, shuffle, status, today, type SrsEntry } from './srs';
import { BoxDots, ChapterFilter, SrsBar } from './parts';
import './learn.css';

type Mode = 'faellig' | 'alle' | 'unsicher';

/** Wie viele neue Karten im Modus «Fällig & neu» pro Durchgang dazukommen */
const NEW_PER_ROUND = 15;

/**
 * Karteikarten eines Lernmoduls mit Lernkartei (Leitner): «Fällig & neu» zeigt die heute fälligen
 * Karten plus einige neue. Tastatur: Leertaste = umdrehen, 1 = nochmals, 2 = gewusst, ←/→ = blättern.
 * Wischen: Karte nach rechts = gewusst, nach links = nochmals.
 */
export function Flashcards({ deck }: { deck: Deck }) {
  const { progress, review } = useProgress();
  const chById = useMemo(() => chapterMap(deck), [deck]);
  // Gewählte Themen; leer = alle. Mehrere Themen werden zu einem Stapel zusammengelegt.
  const [chs, setChs] = useState<string[]>([]);
  const [mix, setMix] = useState(true);
  const [mode, setMode] = useState<Mode>('faellig');
  const [view, setView] = useState<'karten' | 'liste'>('karten');
  const [search, setSearch] = useState('');
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [round, setRound] = useState(0);

  const entry = (c: DeckCard) => srsEntry(progress, cardKey(deck, c.term));
  const inChapter = deck.cards.filter((c) => chs.length === 0 || chs.includes(c.ch));
  const order = <T,>(arr: T[]) => (mix ? shuffle(arr) : arr);

  // Stapel einmal pro Auswahl berechnen: Bewerten soll ihn nicht sofort umsortieren
  const cards = useMemo(() => {
    const day = today();
    if (view === 'liste') {
      const s = search.trim().toLowerCase();
      return inChapter.filter((c) => !s || c.term.toLowerCase().includes(s) || deck.plain(c.text).toLowerCase().includes(s));
    }
    if (mode === 'alle') return order(inChapter);
    if (mode === 'unsicher') return order(inChapter.filter((c) => status(entry(c)) !== 'sicher'));
    const due = inChapter.filter((c) => isDue(entry(c), day));
    // Beim Mischen kommen die neuen Karten aus allen gewählten Themen, nicht nur aus dem ersten
    const fresh = order(inChapter.filter((c) => !entry(c))).slice(0, NEW_PER_ROUND);
    return mix ? shuffle([...due, ...fresh]) : [...shuffle(due), ...fresh];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, chs, mode, view, search, round, mix]);

  const counts = useMemo(() => {
    const day = today();
    const c = { neu: 0, lernen: 0, sicher: 0, due: 0 };
    for (const card of inChapter) {
      const e = entry(card);
      c[status(e)]++;
      if (isDue(e, day)) c.due++;
    }
    return c;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, chs, progress.srs, progress.flags]);

  const card = cards.length ? cards[Math.min(i, cards.length - 1)] : undefined;
  const finished = mode === 'faellig' && view === 'karten' && i >= cards.length && cards.length > 0;

  const go = (d: number) => {
    setFlipped(false);
    setI((x) => {
      if (!cards.length) return 0;
      if (mode === 'faellig') return Math.max(0, x + d);
      return (x + d + cards.length) % cards.length;
    });
  };
  const rate = (ok: boolean) => {
    if (!card) return;
    review(cardKey(deck, card.term), ok, ok ? 'known' : 'again');
    go(1);
  };
  const restart = (fn: () => void) => {
    fn();
    setI(0);
    setFlipped(false);
  };

  useEffect(() => {
    if (view !== 'karten') return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (t.closest('button') && e.key === 'Enter') return;
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (flipped && e.key === '1') rate(false);
      else if (flipped && e.key === '2') rate(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="ew-panel">
      <h2>Karteikarten</h2>
      <p className="muted">
        {deck.cards.length} Fachbegriffe · Lernkartei mit 5 Fächern: Gewusste Karten kommen nach 1, 3, 7, 16 und 35 Tagen wieder, nicht gewusste sofort.
      </p>
      <SrsBar counts={counts} />
      <ChapterFilter chapters={deck.chapters} value={chs} onChange={(v) => restart(() => setChs(v))} />
      <p className="muted small">
        {chs.length === 0
          ? 'Tipp: Mehrere Themen anklicken, um sie zusammen abzufragen.'
          : `${chs.length} ${chs.length === 1 ? 'Thema' : 'Themen'} gewählt · ${inChapter.length} Karten`}
      </p>
      <div className="ew-toolbar">
        <div className="ew-seg">
          <button className={view === 'karten' ? 'on' : ''} onClick={() => restart(() => setView('karten'))}>
            Abfragen
          </button>
          <button className={view === 'liste' ? 'on' : ''} onClick={() => setView('liste')}>
            Glossar
          </button>
        </div>
        {view === 'karten' ? (
          <div className="ew-seg" role="radiogroup" aria-label="Auswahl">
            {(
              [
                ['faellig', `Fällig & neu (${counts.due + Math.min(counts.neu, NEW_PER_ROUND)})`],
                ['unsicher', 'Noch nicht sicher'],
                ['alle', 'Alle'],
              ] as [Mode, string][]
            ).map(([m, l]) => (
              <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => restart(() => setMode(m))}>
                {l}
              </button>
            ))}
          </div>
        ) : null}
        {view === 'karten' ? (
          <div className="ew-seg" role="radiogroup" aria-label="Reihenfolge">
            <button role="radio" aria-checked={mix} className={mix ? 'on' : ''} onClick={() => restart(() => setMix(true))}>
              Gemischt
            </button>
            <button role="radio" aria-checked={!mix} className={!mix ? 'on' : ''} onClick={() => restart(() => setMix(false))}>
              Nach Thema
            </button>
          </div>
        ) : (
          <input type="search" className="ew-search" placeholder="Begriff suchen …" value={search} onChange={(e) => setSearch(e.target.value)} />
        )}
      </div>

      {view === 'karten' ? (
        finished ? (
          <div className="lr-done">
            <div className="lr-done-icon" aria-hidden>
              ✓
            </div>
            <p>
              <strong>Runde geschafft.</strong> {counts.due > 0 ? `${counts.due} Karten sind noch fällig (nicht gewusste kommen sofort wieder).` : 'Für heute ist in dieser Auswahl nichts mehr fällig.'}
            </p>
            <div className="ew-chiprow">
              {(counts.due > 0 || counts.neu > 0) && (
                <button className="btn" onClick={() => restart(() => setRound((r) => r + 1))}>
                  {counts.due > 0 ? 'Fällige nochmals' : `${Math.min(counts.neu, NEW_PER_ROUND)} neue Karten`}
                </button>
              )}
              <button className="btn ghost" onClick={() => restart(() => setMode('unsicher'))}>
                Unsichere frei üben
              </button>
            </div>
          </div>
        ) : card ? (
          <FlashcardFace
            card={card}
            deck={deck}
            entry={entry(card)}
            flipped={flipped}
            onFlip={() => setFlipped(!flipped)}
            onRate={rate}
            position={`Karte ${Math.min(i, cards.length - 1) + 1} / ${cards.length}`}
            onNav={go}
          />
        ) : (
          <p className="muted">
            {mode === 'faellig' ? 'Heute ist hier nichts fällig und alle Karten sind schon gelernt. 🎉' : 'Keine Karten in dieser Auswahl – alles sicher? 🎉'}
          </p>
        )
      ) : (
        <dl className="ew-glossary">
          {[...cards]
            .sort((a, b) => a.term.localeCompare(b.term, 'de'))
            .map((g) => {
              const e = entry(g);
              return (
                <div key={g.term} className="ew-def" style={{ ['--ch' as string]: chById[g.ch]?.color }}>
                  <dt>
                    {g.term} <BoxDots entry={e} />
                    <span className="ew-chip small">{chById[g.ch]?.short}</span>
                  </dt>
                  <dd>
                    <deck.Rich text={g.text} />
                  </dd>
                </div>
              );
            })}
        </dl>
      )}
    </div>
  );
}

/** Eine Karte mit Vorder-/Rückseite und Bewertung – auch für «Heute lernen» */
export function FlashcardFace({
  card,
  deck,
  entry,
  flipped,
  onFlip,
  onRate,
  position,
  onNav,
}: {
  card: DeckCard;
  deck: Deck;
  entry: SrsEntry | undefined;
  flipped: boolean;
  onFlip: () => void;
  onRate: (ok: boolean) => void;
  position?: string;
  onNav?: (d: number) => void;
}) {
  const ch = deck.chapters.find((c) => c.id === card.ch);
  const swipe = useSwipe(card.term, onRate);
  return (
    <div className="ew-fc-wrap">
      <div className="muted small lr-fc-meta">
        {position && <span>{position}</span>}
        {ch && <span>{ch.short}</span>}
        <span>
          <BoxDots entry={entry} /> {entry ? `Fach ${entry.box} · ${dueLabel(entry)}` : 'neue Karte'}
        </span>
      </div>
      <button
        className={'ew-fc lr-swipe' + (flipped ? ' flipped' : '') + (swipe.dragging ? ' dragging' : '')}
        style={{ ['--ch' as string]: ch?.color, transform: swipe.dx ? `translateX(${swipe.dx}px) rotate(${swipe.dx / 25}deg)` : undefined }}
        onClick={() => {
          if (!swipe.consumeClick()) onFlip();
        }}
        {...swipe.handlers}
      >
        <span className="lr-swipe-tag known" style={{ opacity: Math.max(0, Math.min(1, swipe.dx / SWIPE_AT)) }} aria-hidden>
          Gewusst ✓
        </span>
        <span className="lr-swipe-tag again" style={{ opacity: Math.max(0, Math.min(1, -swipe.dx / SWIPE_AT)) }} aria-hidden>
          ↺ Nochmals
        </span>
        {!flipped ? (
          <>
            <span className="ew-fc-term">{card.term}</span>
            <span className="ew-fc-hint">Erst selbst erklären – dann klicken (Leertaste)</span>
          </>
        ) : (
          <>
            <span className="ew-fc-small">{card.term}</span>
            <span className="ew-fc-def">
              <deck.Rich text={card.text} />
            </span>
          </>
        )}
      </button>
      <div className="ew-fc-actions">
        {onNav && (
          <button className="btn ghost" onClick={() => onNav(-1)} aria-label="Vorherige Karte">
            ←
          </button>
        )}
        <button className="btn ew-again" disabled={!flipped} onClick={() => onRate(false)} title="Taste 1">
          Nochmals
        </button>
        <button className="btn ew-known" disabled={!flipped} onClick={() => onRate(true)} title="Taste 2">
          Gewusst
        </button>
        {onNav && (
          <button className="btn ghost" onClick={() => onNav(1)} aria-label="Nächste Karte">
            →
          </button>
        )}
      </div>
      <p className="muted small">Karte wischen: nach rechts = gewusst, nach links = nochmals.</p>
    </div>
  );
}

/** Ab so vielen Pixeln seitlich zählt das Wischen als Bewertung */
const SWIPE_AT = 90;

/**
 * Wischen einer Karteikarte mit Finger oder Maus: rechts = gewusst, links = nochmals.
 * Kurzes Tippen dreht die Karte weiterhin um; senkrechtes Wischen scrollt die Seite.
 */
function useSwipe(cardId: string, onRate: (ok: boolean) => void) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);
  const leaving = useRef(false);

  // Neue Karte: wieder in die Mitte
  useEffect(() => {
    setDx(0);
    setDragging(false);
    leaving.current = false;
  }, [cardId]);

  const end = (e: RPointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    start.current = null;
    setDragging(false);
    if (Math.abs(dx) >= SWIPE_AT && !leaving.current) {
      const ok = dx > 0;
      leaving.current = true;
      setDx((ok ? 1 : -1) * window.innerWidth);
      window.setTimeout(() => onRate(ok), 180);
    } else {
      setDx(0);
    }
  };

  const handlers = {
    onPointerDown: (e: RPointerEvent<HTMLElement>) => {
      if (leaving.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
      moved.current = false;
    },
    onPointerMove: (e: RPointerEvent<HTMLElement>) => {
      const s = start.current;
      if (!s || s.id !== e.pointerId) return;
      const x = e.clientX - s.x;
      const y = e.clientY - s.y;
      if (!moved.current) {
        if (Math.abs(x) < 8 || Math.abs(x) < Math.abs(y)) {
          if (Math.abs(y) > 12) start.current = null; // senkrecht: Seite scrollt
          return;
        }
        moved.current = true;
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      setDx(x);
    },
    onPointerUp: end,
    onPointerCancel: (e: RPointerEvent<HTMLElement>) => {
      if (start.current?.id !== e.pointerId) return;
      start.current = null;
      setDragging(false);
      setDx(0);
    },
  };

  /** true, wenn der Klick zu einer Wischbewegung gehörte und nicht umdrehen soll */
  const consumeClick = () => {
    const m = moved.current;
    moved.current = false;
    return m;
  };

  return { dx, dragging, handlers, consumeClick };
}
