import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { srsEntry, useProgress } from '../lib/progress';
import { decks, dueOverview, type ReviewItem } from './decks';
import { FlashcardFace } from './Flashcards';
import { prepareQuestion, QuestionItem } from './QuestionItems';
import { isKprim } from './types';
import { shuffle } from './srs';
import '../features/entwicklung/entwicklung.css';
import './learn.css';

const MAX_SESSION = 60;
const NEW_OPTIONS = [0, 10, 20];

/**
 * «Heute lernen»: alle fälligen Karteikarten und Quizfragen aus allen Fächern in einer Sitzung,
 * auf Wunsch mit einigen neuen Karten. Nicht gewusste kommen am Ende der Sitzung nochmals.
 */
export default function TodayPage() {
  const { progress } = useProgress();
  const [selected, setSelected] = useState<string[]>(decks.map((d) => d.id));
  const [newCount, setNewCount] = useState(10);
  const [session, setSession] = useState<ReviewItem[] | null>(null);

  const overview = useMemo(
    () => decks.map((deck) => ({ deck, ...dueOverview(deck, progress) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [progress.srs, progress.flags],
  );

  if (session) return <Session items={session} onExit={() => setSession(null)} />;

  const active = overview.filter((o) => selected.includes(o.deck.id));
  const due = active.flatMap((o) => [...o.dueCards, ...o.dueQuestions]);
  // neue Karten reihum aus den gewählten Fächern
  const fresh: ReviewItem[] = [];
  const pools = active.map((o) => [...o.newCards]);
  while (fresh.length < newCount && pools.some((p) => p.length)) {
    for (const p of pools) if (p.length && fresh.length < newCount) fresh.push(p.shift()!);
  }
  const total = Math.min(due.length + fresh.length, MAX_SESSION);

  const start = () => setSession([...shuffle(due), ...fresh].slice(0, MAX_SESSION));
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="ew lr-today">
      <p>
        <Link to="/">← Übersicht</Link>
      </p>
      <section className="ew-panel">
        <h1>Heute lernen</h1>
        <p className="muted">
          Fällige Karteikarten und Quizfragen aus allen Fächern in einer Sitzung. Was du weisst, kommt erst nach einigen Tagen wieder (1, 3, 7, 16, 35 Tage), was du
          nicht weisst, noch in dieser Sitzung.
        </p>

        <div className="lr-today-grid">
          {overview.map((o) => {
            const on = selected.includes(o.deck.id);
            return (
              <button
                key={o.deck.id}
                className={'lr-today-deck' + (on ? ' on' : '')}
                style={{ '--accent-d': o.deck.accent } as CSSProperties}
                aria-pressed={on}
                onClick={() => toggle(o.deck.id)}
              >
                <strong>{o.deck.title}</strong>
                <span className="small">
                  <b>{o.dueCards.length}</b> Karten · <b>{o.dueQuestions.length}</b> Fragen fällig
                </span>
                <span className="muted small">{o.newCards.length} neue Karten</span>
              </button>
            );
          })}
        </div>

        <div className="ew-chiprow lr-mt">
          <span className="small">Neue Karten dazunehmen:</span>
          <div className="ew-seg" role="radiogroup" aria-label="Neue Karten">
            {NEW_OPTIONS.map((n) => (
              <button key={n} role="radio" aria-checked={newCount === n} className={newCount === n ? 'on' : ''} onClick={() => setNewCount(n)}>
                {n === 0 ? 'keine' : n}
              </button>
            ))}
          </div>
        </div>

        <div className="ew-quiz-start">
          <span>
            <strong>{due.length}</strong> fällig + <strong>{fresh.length}</strong> neu
            {due.length + fresh.length > MAX_SESSION && <span className="muted small"> · diese Sitzung: {MAX_SESSION}</span>}
          </span>
          <button className="btn" disabled={!total} onClick={start}>
            Sitzung starten ({total})
          </button>
        </div>
        {!due.length && !fresh.length && <p className="muted">Für heute ist alles erledigt. 🎉 Neue Karten kannst du oben dazunehmen.</p>}
      </section>
    </div>
  );
}

function Session({ items, onExit }: { items: ReviewItem[]; onExit: () => void }) {
  const { progress, review } = useProgress();
  const [queue, setQueue] = useState(() => items.map((it) => (it.kind === 'question' ? { ...it, q: prepareQuestion(it.q) } : it)));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answered, setAnswered] = useState<null | boolean>(null);
  const [stats, setStats] = useState({ ok: 0, again: 0 });
  const firstPass = items.length;

  const item = queue[pos];

  const advance = (ok: boolean) => {
    const cur = queue[pos];
    review(cur.key, ok, cur.kind === 'card' ? (ok ? 'known' : 'again') : ok ? 'ok' : 'wrong');
    setStats((s) => (ok ? { ...s, ok: s.ok + 1 } : { ...s, again: s.again + 1 }));
    // nicht gewusst: am Ende nochmals (Fragen neu gemischt)
    if (!ok) setQueue((qu) => [...qu, cur.kind === 'question' ? { ...cur, q: prepareQuestion(cur.q) } : cur]);
  };
  const next = () => {
    setPos((p) => p + 1);
    setFlipped(false);
    setAnswered(null);
  };

  useEffect(() => {
    if (!item || item.kind !== 'card') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && (e.key === '1' || e.key === '2')) {
        advance(e.key === '2');
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) {
    return (
      <div className="ew lr-today">
        <section className="ew-panel">
          <div className="lr-done">
            <div className="lr-done-icon" aria-hidden>
              ✓
            </div>
            <h2>Sitzung geschafft</h2>
            <p>
              {firstPass} Einträge gelernt · {stats.ok} Mal gewusst · {stats.again} Mal nochmals
            </p>
            <button className="btn" onClick={onExit}>
              Zurück zu «Heute lernen»
            </button>
          </div>
        </section>
      </div>
    );
  }

  const done = Math.min(pos, firstPass);
  const ch = item.deck.chapters.find((c) => c.id === (item.kind === 'card' ? item.card.ch : item.q.ch));

  return (
    <div className="ew lr-today">
      <section className="ew-panel" style={{ ['--ch' as string]: ch?.color }}>
        <div className="ew-quiz-top">
          <span>
            {pos < firstPass ? `${pos + 1} / ${firstPass}` : `Wiederholung (${queue.length - pos} übrig)`}
          </span>
          <span className="ew-chip" style={{ ['--ch' as string]: item.deck.accent }}>
            {item.deck.title}
          </span>
          {item.kind === 'question' && <span className="ew-chip">{isKprim(item.q) ? 'Kprim' : 'A-Typ'}</span>}
          <button className="ew-link" onClick={onExit}>
            Beenden
          </button>
        </div>
        <div className="bar">
          <div style={{ width: `${(done / firstPass) * 100}%` }} />
        </div>

        {item.kind === 'card' ? (
          <FlashcardFace
            key={pos}
            card={item.card}
            deck={item.deck}
            entry={srsEntry(progress, item.key)}
            flipped={flipped}
            onFlip={() => setFlipped(!flipped)}
            onRate={(ok) => {
              advance(ok);
              next();
            }}
          />
        ) : (
          <div key={pos}>
            {ch && <p className="muted small">{ch.short}</p>}
            <h3 className="ew-q">{item.q.q}</h3>
            <QuestionItem
              q={item.q}
              Rich={item.deck.Rich}
              answered={answered !== null}
              onSubmit={(pts) => {
                setAnswered(pts === 1);
                advance(pts === 1);
              }}
            />
            {answered !== null && (
              <button className="btn lr-mt" onClick={next} autoFocus>
                Weiter
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
