import { useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useProgress, type Progress } from '../lib/progress';
import { decks } from '../learn/decks';
import { today } from '../learn/srs';
import { chapterReadKey, daysBetween, generatePlan, itemDone, itemKey, KNOWN_EXAMS, WEEKDAYS, type PlanModule, type StudyPlan } from './model';
import { deckById, dueItems, fmtDay, PlanRow } from './PlanParts';
import './plan.css';

/** Lernplan (#/lernplan): erstellen, abhaken, neu erstellen */
export default function PlanPage() {
  const { progress, setPlan } = useProgress();
  const plan = progress.plan;
  const [editing, setEditing] = useState(!plan);

  return (
    <div className="lp">
      <nav className="crumbs">
        <Link to="/">Übersicht</Link> / <span>Lernplan</span>
      </nav>
      <h1>Lernplan</h1>
      {editing || !plan ? (
        <Generator progress={progress} old={plan} onDone={() => setEditing(false)} onCancel={plan ? () => setEditing(false) : undefined} />
      ) : (
        <PlanView plan={plan} progress={progress} onNew={() => setEditing(true)} onDelete={() => setPlan(null)} />
      )}
    </div>
  );
}

function Generator({ progress, old, onDone, onCancel }: { progress: Progress; old?: StudyPlan; onDone: () => void; onCancel?: () => void }) {
  const { setPlan } = useProgress();
  const [start, setStart] = useState(today());
  const [weekdays, setWeekdays] = useState<number[]>(old?.weekdays ?? [1, 2, 3, 4, 5, 6]);
  const [includeRead, setIncludeRead] = useState(false);
  const [mods, setMods] = useState<Record<string, { on: boolean; exam: string }>>(() =>
    Object.fromEntries(
      decks.map((d) => {
        const prev = old?.modules.find((m) => m.deck === d.id);
        const exam = prev?.exam ?? KNOWN_EXAMS[d.id]?.date ?? '';
        return [d.id, { on: old ? !!prev : true, exam }];
      }),
    ),
  );
  const [warnings, setWarnings] = useState<string[] | null>(null);

  const chosen = decks.filter((d) => mods[d.id].on);
  const missing = chosen.filter((d) => !mods[d.id].exam);
  const past = chosen.filter((d) => mods[d.id].exam && mods[d.id].exam <= start);
  const canCreate = chosen.length > 0 && weekdays.length > 0 && !missing.length && !past.length;

  const create = () => {
    const modules: PlanModule[] = chosen.map((d) => ({ deck: d.id, exam: mods[d.id].exam }));
    const res = generatePlan({ start, weekdays, modules, decks, progress, includeRead });
    setPlan(res.plan);
    if (res.warnings.length) setWarnings(res.warnings);
    else onDone();
  };

  if (warnings)
    return (
      <div className="lp-card">
        <h2>Plan erstellt</h2>
        <p>Ein paar Hinweise dazu:</p>
        <ul>
          {warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <button className="btn" onClick={onDone}>
          Zum Plan
        </button>
      </div>
    );

  return (
    <div className="lp-card lp-gen">
      <p className="muted">
        Der Plan verteilt die Kapitel, die du noch nicht abgehakt hast, nach Umfang auf deine Lerntage bis zur jeweiligen Prüfung. Die letzten Tage
        vor einer Prüfung sind für Wiederholung und eine Prüfungssimulation reserviert. Abgehakt wird wie im Modul mit «Als gelernt markieren» –
        der Plan und die Module zeigen immer denselben Stand.
        {old && ' Ein neuer Plan ersetzt den bisherigen; deine abgehakten Kapitel bleiben abgehakt.'}
      </p>

      <h3>Ab wann?</h3>
      <input type="date" value={start} min={today()} onChange={(e) => setStart(e.target.value || today())} />

      <h3>An welchen Tagen lernst du?</h3>
      <div className="lp-weekdays">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <button
            key={d}
            className={weekdays.includes(d) ? 'on' : ''}
            aria-pressed={weekdays.includes(d)}
            onClick={() => setWeekdays(weekdays.includes(d) ? weekdays.filter((x) => x !== d) : [...weekdays, d])}
          >
            {WEEKDAYS[d]}
          </button>
        ))}
      </div>

      <h3>Module und Prüfungsdaten</h3>
      <ul className="lp-mods">
        {decks.map((d) => {
          const s = mods[d.id];
          const open = d.chapters.filter((c) => !progress.read[chapterReadKey(d, c.id)]).length;
          const set = (patch: Partial<typeof s>) => setMods({ ...mods, [d.id]: { ...s, ...patch } });
          return (
            <li key={d.id} className={s.on ? '' : 'off'} style={{ '--deck': d.accent } as CSSProperties}>
              <label className="lp-mod-name">
                <input type="checkbox" checked={s.on} onChange={(e) => set({ on: e.target.checked })} />
                <span>
                  <strong>{d.title}</strong>
                  <span className="muted small">
                    {' '}
                    · {open} von {d.chapters.length} Kapiteln offen
                  </span>
                </span>
              </label>
              {s.on && (
                <label className="lp-mod-date">
                  <span className="muted small">Prüfung</span>
                  <input type="date" value={s.exam} min={start} onChange={(e) => set({ exam: e.target.value })} />
                  {KNOWN_EXAMS[d.id] && s.exam === KNOWN_EXAMS[d.id].date && <span className="muted small">{KNOWN_EXAMS[d.id].note}</span>}
                  {!s.exam && <span className="lp-warn small">Datum eintragen</span>}
                </label>
              )}
            </li>
          );
        })}
      </ul>

      <label className="lp-inline">
        <input type="checkbox" checked={includeRead} onChange={(e) => setIncludeRead(e.target.checked)} /> Bereits abgehakte Kapitel trotzdem nochmals
        einplanen
      </label>

      {past.length > 0 && <p className="lp-warn">Das Prüfungsdatum muss nach dem Startdatum liegen ({past.map((d) => d.title).join(', ')}).</p>}

      <div className="lp-actions">
        <button className="btn" disabled={!canCreate} onClick={create}>
          {old ? 'Neuen Plan erstellen' : 'Plan erstellen'}
        </button>
        {onCancel && (
          <button className="btn ghost" onClick={onCancel}>
            Abbrechen
          </button>
        )}
      </div>
    </div>
  );
}

function PlanView({ plan, progress, onNew, onDelete }: { plan: StudyPlan; progress: Progress; onNew: () => void; onDelete: () => void }) {
  const [showAll, setShowAll] = useState(false);
  const t = today();
  const { overdue, todayItems } = dueItems(plan, progress);
  const items = plan.items.filter((i) => deckById[i.deck]);
  const doneCount = items.filter((i) => itemDone(i, plan, deckById[i.deck], progress)).length;

  const upcoming = useMemo(() => {
    const later = items.filter((i) => i.date > t);
    const days = [...new Set(later.map((i) => i.date))];
    return days.map((d) => ({ date: d, items: later.filter((i) => i.date === d) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan, t]);
  const shown = showAll ? upcoming : upcoming.slice(0, 7);
  const past = items.filter((i) => i.date < t && !overdue.includes(i));

  return (
    <>
      <div className="lp-card lp-head">
        <div>
          <div className="lp-big">
            {doneCount} / {items.length} erledigt
          </div>
          <span className="lp-bar wide">
            <span style={{ width: `${items.length ? (100 * doneCount) / items.length : 0}%` }} />
          </span>
          <p className="muted small">
            Erstellt am {fmtDay(plan.created.slice(0, 10), false)} · Lerntage: {[1, 2, 3, 4, 5, 6, 0].filter((d) => plan.weekdays.includes(d)).map((d) => WEEKDAYS[d]).join(' ')}
          </p>
        </div>
        <div className="lp-actions">
          <button className="btn" onClick={onNew}>
            Neuen Plan erstellen
          </button>
          <button
            className="btn ghost small"
            onClick={() => {
              if (confirm('Lernplan löschen? Deine abgehakten Kapitel bleiben abgehakt.')) onDelete();
            }}
          >
            Plan löschen
          </button>
        </div>
      </div>

      {overdue.length > 0 && (
        <section>
          <h2 className="lp-h">Nachholen ({overdue.length})</h2>
          <p className="muted small">Noch offen aus den letzten Tagen. Passt der Plan nicht mehr, erstell einfach einen neuen – er verteilt das Offene neu.</p>
          <ul className="lp-list">
            {overdue.map((i) => (
              <PlanRow key={itemKey(i)} item={i} plan={plan} progress={progress} showDate />
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="lp-h">Heute · {fmtDay(t, false)}</h2>
        {todayItems.length ? (
          <ul className="lp-list">
            {todayItems.map((i) => (
              <PlanRow key={itemKey(i)} item={i} plan={plan} progress={progress} />
            ))}
          </ul>
        ) : (
          <p className="muted">Heute steht nichts im Plan. {overdue.length === 0 && 'Fällige Karteikarten findest du unter «Heute lernen».'}</p>
        )}
      </section>

      <h2 className="lp-h">Stand pro Modul</h2>
      <ModuleStatus plan={plan} progress={progress} />

      {shown.map((g) => (
        <section key={g.date}>
          <h2 className="lp-h">
            {fmtDay(g.date)}
            {fmtDay(g.date) !== fmtDay(g.date, false) && <span className="muted"> · {fmtDay(g.date, false)}</span>}
          </h2>
          <ul className="lp-list">
            {g.items.map((i) => (
              <PlanRow key={itemKey(i)} item={i} plan={plan} progress={progress} />
            ))}
          </ul>
        </section>
      ))}
      {upcoming.length > shown.length && (
        <button className="btn ghost" onClick={() => setShowAll(true)}>
          Alle {upcoming.length} Lerntage anzeigen
        </button>
      )}

      {past.length > 0 && (
        <details className="lp-past">
          <summary>Erledigt aus den letzten Tagen ({past.length})</summary>
          <ul className="lp-list">
            {past.map((i) => (
              <PlanRow key={itemKey(i)} item={i} plan={plan} progress={progress} showDate />
            ))}
          </ul>
        </details>
      )}
    </>
  );
}

/** Stand pro Modul: Kapitel abgehakt, Tage bis zur Prüfung, im Plan oder hinterher */
function ModuleStatus({ plan, progress }: { plan: StudyPlan; progress: Progress }) {
  const t = today();
  return (
    <div className="lp-modgrid">
      {plan.modules.map((m) => {
        const deck = deckById[m.deck];
        if (!deck) return null;
        const read = deck.chapters.filter((c) => progress.read[chapterReadKey(deck, c.id)]).length;
        const behind = plan.items.filter((i) => i.deck === m.deck && i.date < t && !itemDone(i, plan, deck, progress)).length;
        const days = daysBetween(t, m.exam);
        return (
          <Link key={m.deck} to={deck.path} className="lp-mod" style={{ '--deck': deck.accent } as CSSProperties}>
            <strong>{deck.title}</strong>
            <span className="lp-bar">
              <span style={{ width: `${(100 * read) / deck.chapters.length}%` }} />
            </span>
            <span className="small">
              {read}/{deck.chapters.length} Kapitel abgehakt
            </span>
            <span className="small muted">
              Prüfung {fmtDay(m.exam, false)} · {days > 0 ? `in ${days} Tagen` : days === 0 ? 'heute' : 'vorbei'}
            </span>
            {days >= 0 && <span className={'small ' + (behind ? 'lp-warn' : 'lp-ok')}>{behind ? `${behind} im Rückstand` : 'im Plan'}</span>}
          </Link>
        );
      })}
    </div>
  );
}
