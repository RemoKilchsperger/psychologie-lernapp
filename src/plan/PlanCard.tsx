import { Link } from 'react-router-dom';
import { useProgress } from '../lib/progress';
import { dueItems, PlanRow } from './PlanParts';
import { isCurrentPlan } from './model';
import './plan.css';

/** Kachel auf der Startseite: heutige Einträge des Lernplans zum direkten Abhaken */
export default function PlanCard() {
  const { progress } = useProgress();
  const plan = isCurrentPlan(progress.plan) ? progress.plan : undefined;

  if (!plan)
    return (
      <Link to="/lernplan" className="lp-home">
        <div>
          <h2>Lernplan</h2>
          <p className="muted">Lass dir die offenen Kapitel bis zu den Prüfungen auf deine Lerntage verteilen.</p>
        </div>
        <span className="btn">Plan erstellen</span>
      </Link>
    );

  const { overdue, todayItems } = dueItems(plan, progress);
  return (
    <section className="lp-home">
      <div className="lp-home-head">
        <h2>Lernplan heute</h2>
        <Link to="/lernplan" className="btn small ghost">
          Ganzer Plan
        </Link>
      </div>
      {todayItems.length ? (
        <ul className="lp-list">
          {todayItems.map((i) => (
            <PlanRow key={i.key} item={i} plan={plan} progress={progress} />
          ))}
        </ul>
      ) : (
        <p className="muted">Heute steht nichts im Plan.</p>
      )}
      {overdue.length > 0 && (
        <p className="small">
          <Link to="/lernplan" className="lp-warn">
            {overdue.length} {overdue.length === 1 ? 'Eintrag' : 'Einträge'} zum Nachholen
          </Link>
        </p>
      )}
    </section>
  );
}
