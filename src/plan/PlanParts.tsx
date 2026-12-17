import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { useProgress, type Progress } from '../lib/progress';
import { decks } from '../learn/decks';
import type { Deck } from '../learn/types';
import { fmtMin } from '../learn/effort';
import { today } from '../learn/srs';
import { chapterItems, chapterLink, chapterMastery, chapterReadKey, itemDone, parseDay, tabLink, WEEKDAYS, type PlanItem, type StudyPlan } from './model';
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

export function chapterName(deck: Deck, ch: string) {
  const c = deck.chapters.find((x) => x.id === ch);
  return c ? `Kap. ${c.nr} · ${c.short}` : ch;
}

export function itemTitle(item: PlanItem, deck: Deck) {
  if (item.kind === 'chapter' || item.kind === 'practice') return chapterName(deck, item.ch);
  if (item.kind === 'repeat') return item.ch ? `Repetition ${chapterName(deck, item.ch)}` : 'Repetition: gelernter Stoff gemischt';
  if (item.kind === 'review') return 'Wiederholen: fällige Karten, Stolperfallen, schwache Kapitel';
  return 'Prüfungssimulation';
}

function itemSub(item: PlanItem, deck: Deck) {
  if (item.kind === 'chapter') return `Lesen & verstehen${item.parts > 1 ? ` ${item.part}/${item.parts}` : ''}${item.label ? `: ${item.label}` : ''}`;
  if (item.kind === 'practice') {
    const cards = deck.cards.filter((c) => c.ch === item.ch).length;
    const qs = deck.quiz.filter((q) => q.ch === item.ch).length;
    return `Üben${item.parts > 1 ? ` ${item.part}/${item.parts}` : ''}: ${cards} Karteikarten, ${qs} Quizfragen`;
  }
  if (item.kind === 'repeat')
    return item.ch
      ? 'Kurz auffrischen: Kernaussagen laut erklären, Karten des Kapitels durchgehen'
      : 'Fällige Karten, Quiz «Fällig zur Wiederholung», schwache Kapitel nochmals anschauen';
  return null;
}

/** Eine Zeile im Plan: Abhaken, Titel, Zeit, Stand, Link ins Modul */
export function PlanRow({ item, plan, progress, showDate }: { item: PlanItem; plan: StudyPlan; progress: Progress; showDate?: boolean }) {
  const { setRead, setPlan } = useProgress();
  const deck = deckById[item.deck];
  if (!deck) return null;
  const done = itemDone(item, plan, deck, progress);
  const auto = item.kind === 'exam';

  const toggle = () => {
    if (item.kind === 'review' || item.kind === 'repeat') {
      setPlan((p) => ({ ...p, done: { ...p.done, [item.key]: !done } }));
      return;
    }
    if (item.kind !== 'chapter' && item.kind !== 'practice') return;
    const siblings = chapterItems(plan, item.deck, item.ch);
    const readKey = chapterReadKey(deck, item.ch);
    if (done) {
      // rückgängig: nur dieser Teil wird offen, die anderen bleiben abgehakt
      const wasRead = !!progress.read[readKey];
      setPlan((p) => {
        const d = { ...p.done, [item.key]: false };
        if (wasRead) for (const s of siblings) if (s.key !== item.key) d[s.key] = true;
        return { ...p, done: d };
      });
      if (wasRead) setRead(readKey, false);
    } else {
      // letzter offener Teil → Kapitel im Modul als gelernt markieren; die Einzelhäkchen braucht es dann nicht mehr,
      // damit «nicht gelernt» im Modul den ganzen Kapitel-Eintrag im Plan wieder öffnet
      const complete = siblings.every((s) => s.key === item.key || plan.done[s.key]);
      setPlan((p) => {
        const d = { ...p.done, [item.key]: true };
        if (complete) for (const s of siblings) delete d[s.key];
        return { ...p, done: d };
      });
      if (complete) setRead(readKey, true);
    }
  };

  const showMastery = item.kind === 'practice' || (item.kind === 'chapter' && !chapterItems(plan, item.deck, item.ch).some((s) => s.kind === 'practice'));
  const m = showMastery && (item.kind === 'chapter' || item.kind === 'practice') ? chapterMastery(deck, item.ch, progress) : null;
  const link =
    item.kind === 'chapter'
      ? chapterLink(deck, item.ch)
      : item.kind === 'practice'
        ? tabLink(deck, 'karten')
        : item.kind === 'exam'
          ? tabLink(deck, 'pruefung')
          : item.kind === 'repeat' && item.ch
            ? chapterLink(deck, item.ch)
            : item.kind === 'repeat'
              ? tabLink(deck, 'quiz')
              : '/heute';
  const sub = itemSub(item, deck);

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
          <span className="lp-name">{itemTitle(item, deck)}</span>
          <span className="lp-min">≈ {fmtMin(item.min)}</span>
        </div>
        {sub && (
          <div className="lp-sub">
            {sub}
            {item.note && ` (${item.note})`}
          </div>
        )}
        {m && m.total > 0 && (
          <div className="lp-mastery" title="Karteikarten und Quizfragen dieses Kapitels, die du schon gewusst hast">
            <span className="lp-bar">
              <span style={{ width: `${(100 * m.known) / m.total}%` }} />
            </span>
            {m.known}/{m.total} gewusst
          </div>
        )}
        {auto && <div className="lp-sub">{done ? 'Gemacht' : 'Hakt sich ab, sobald du eine Simulation gemacht hast'}</div>}
      </div>
      <Link className="btn small ghost lp-open" to={link}>
        {item.kind === 'chapter' || (item.kind === 'repeat' && item.ch) ? 'Öffnen' : item.kind === 'practice' ? 'Üben' : item.kind === 'exam' ? 'Starten' : item.kind === 'repeat' ? 'Quiz' : 'Heute lernen'}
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
