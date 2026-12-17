import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { useProgress, type Progress } from '../lib/progress';
import { decks } from '../learn/decks';
import type { Deck } from '../learn/types';
import { today } from '../learn/srs';
import { chapterLink, chapterMastery, chapterReadKey, itemDone, itemKey, parseDay, tabLink, WEEKDAYS, type PlanItem, type StudyPlan } from './model';
import './plan.css';

export const deckById: Record<string, Deck> = Object.fromEntries(decks.map((d) => [d.id, d]));

/** «Fr 19.12.» bzw. «heute», «morgen» */
export function fmtDay(s: string, relative = true) {
  const t = today();
  if (relative && s === t) return 'heute';
  const d = parseDay(s);
  const tomorrow = parseDay(t);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (relative && d.getTime() === tomorrow.getTime()) return 'morgen';
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.`;
}

export function itemTitle(item: PlanItem, deck: Deck) {
  if (item.kind === 'chapter') {
    const ch = deck.chapters.find((c) => c.id === item.ch);
    return ch ? `Kap. ${ch.nr} · ${ch.short}` : item.ch;
  }
  if (item.kind === 'review') return 'Wiederholen: fällige Karten, Stolperfallen, schwache Kapitel';
  return 'Prüfungssimulation';
}

/** Eine Zeile im Plan: Abhaken, Titel, Stand, Link ins Modul */
export function PlanRow({ item, plan, progress, showDate }: { item: PlanItem; plan: StudyPlan; progress: Progress; showDate?: boolean }) {
  const { setRead, setPlan } = useProgress();
  const deck = deckById[item.deck];
  if (!deck) return null;
  const done = itemDone(item, plan, deck, progress);
  const auto = item.kind === 'exam';
  const toggle = () => {
    if (item.kind === 'chapter') setRead(chapterReadKey(deck, item.ch), !done);
    else if (item.kind === 'review') setPlan((p) => ({ ...p, done: { ...p.done, [item.id]: !done } }));
  };
  const m = item.kind === 'chapter' ? chapterMastery(deck, item.ch, progress) : null;
  const link = item.kind === 'chapter' ? chapterLink(deck, item.ch) : item.kind === 'exam' ? tabLink(deck, 'pruefung') : '/heute';

  return (
    <li className={'lp-row' + (done ? ' done' : '')} style={{ '--deck': deck.accent } as CSSProperties}>
      <button
        className="lp-check"
        role="checkbox"
        aria-checked={done}
        disabled={auto}
        title={auto ? 'Wird automatisch abgehakt, sobald du eine Prüfungssimulation gemacht hast' : done ? 'Abhaken rückgängig' : 'Abhaken'}
        onClick={toggle}
      >
        {done ? '✓' : ''}
      </button>
      <div className="lp-row-main">
        <div className="lp-row-title">
          {showDate && <span className="lp-date">{fmtDay(item.date)}</span>}
          <span className="lp-deck">{deck.title}</span>
          <span>{itemTitle(item, deck)}</span>
        </div>
        {m && m.total > 0 && (
          <div className="lp-mastery" title="Karteikarten und Quizfragen dieses Kapitels, die du schon gewusst hast">
            <span className="lp-bar">
              <span style={{ width: `${(100 * m.known) / m.total}%` }} />
            </span>
            {m.known}/{m.total} Karten & Fragen gewusst
          </div>
        )}
        {auto && <div className="lp-mastery">{done ? 'Gemacht' : 'Hakt sich ab, sobald du eine Simulation gemacht hast'}</div>}
      </div>
      <Link className="btn small ghost lp-open" to={link}>
        {item.kind === 'chapter' ? 'Öffnen' : item.kind === 'exam' ? 'Starten' : 'Heute lernen'}
      </Link>
    </li>
  );
}

/** Offene Einträge bis heute: überfällige und heutige */
export function dueItems(plan: StudyPlan, p: Progress) {
  const t = today();
  const open = (i: PlanItem) => deckById[i.deck] && !itemDone(i, plan, deckById[i.deck], p);
  return {
    overdue: plan.items.filter((i) => i.date < t && open(i)),
    todayItems: plan.items.filter((i) => i.date === t),
  };
}

export { itemKey };
