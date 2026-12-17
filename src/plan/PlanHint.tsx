import { Link } from 'react-router-dom';
import { useProgress } from '../lib/progress';
import { today } from '../learn/srs';
import { chapterLink, isCurrentPlan, itemDone } from './model';
import { deckById, fmtDay, itemTitle } from './PlanParts';
import './plan.css';

/** Hinweis oben in einem Modul: was der Lernplan hier als Nächstes vorsieht */
export default function PlanHint({ path }: { path: string }) {
  const { progress } = useProgress();
  const plan = isCurrentPlan(progress.plan) ? progress.plan : undefined;
  const deck = Object.values(deckById).find((d) => d.path === path);
  if (!plan || !deck) return null;
  const t = today();
  const open = plan.items.filter((i) => i.deck === deck.id && !itemDone(i, plan, deck, progress));
  const mine = plan.items.filter((i) => i.deck === deck.id);
  if (!mine.length) return null;
  const next = open.find((i) => i.kind !== 'repeat') ?? open[0];
  const behind = open.filter((i) => i.date < t).length;

  return (
    <div className="lp-hint">
      <span aria-hidden>🗓️</span>
      {next ? (
        <span>
          Lernplan {next.date < t ? 'überfällig' : fmtDay(next.date)}:{' '}
          {next.kind === 'chapter' ? <Link to={chapterLink(deck, next.ch)}>{itemTitle(next, deck)}</Link> : itemTitle(next, deck)}
          {behind > 1 && <span className="lp-warn"> · {behind} im Rückstand</span>}
        </span>
      ) : (
        <span className="lp-ok">Alles aus dem Lernplan erledigt.</span>
      )}
      <Link to="/lernplan" className="lp-hint-link">
        Plan
      </Link>
    </div>
  );
}
