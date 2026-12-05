import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../lib/progress';
import { decks, dueOverview } from './decks';
import './learn.css';

/** Kachel auf der Startseite: was heute zur Wiederholung fällig ist */
export default function TodayCard() {
  const { progress } = useProgress();
  const rows = useMemo(
    () => decks.map((deck) => ({ deck, ...dueOverview(deck, progress) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [progress.srs, progress.flags],
  );
  const due = rows.reduce((a, r) => a + r.dueCards.length + r.dueQuestions.length, 0);
  const fresh = rows.reduce((a, r) => a + r.newCards.length, 0);

  return (
    <Link to="/heute" className="lr-today-card">
      <div>
        <h2>Heute lernen</h2>
        <p className="muted">
          {due > 0 ? (
            <>
              <strong>{due}</strong> Karteikarten und Quizfragen sind zur Wiederholung fällig.
            </>
          ) : (
            <>Heute ist nichts fällig. {fresh > 0 && `${fresh} neue Karten warten.`}</>
          )}
        </p>
        <div className="lr-today-chips">
          {rows
            .filter((r) => r.dueCards.length + r.dueQuestions.length > 0)
            .map((r) => (
              <span key={r.deck.id} className="lr-today-chip" style={{ borderColor: r.deck.accent }}>
                {r.deck.title}: {r.dueCards.length + r.dueQuestions.length}
              </span>
            ))}
        </div>
      </div>
      <span className="btn">{due > 0 ? 'Jetzt wiederholen' : 'Neue Karten lernen'}</span>
    </Link>
  );
}
