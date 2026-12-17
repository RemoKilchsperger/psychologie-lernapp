import { useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useProgress, type Progress } from '../lib/progress';
import { decks } from '../learn/decks';
import { today } from '../learn/srs';
import { REP_MIN, addDay, chapterEstimate, chapterReadKey, dayCapacity, daysBetween, DEFAULT_TEMPLATE, generatePlan, isCurrentPlan, itemDone, KNOWN_EXAMS, plannedMinutes, WEEKDAYS, type PlanModule, type StudyPlan } from './model';
import { fmtMin, STUDY_WPM } from '../learn/effort';
import { fmtHours, HOUR_OPTIONS, PlanCalendar } from './PlanCalendar';
import { deckById, dueItems, fmtDay, PlanRow } from './PlanParts';
import './plan.css';

/** Lernplan (#/lernplan): erstellen, abhaken, neu erstellen */
export default function PlanPage() {
  const { progress, setPlan } = useProgress();
  const plan = isCurrentPlan(progress.plan) ? progress.plan : undefined;
  const legacy = !!progress.plan && !plan;
  const [editing, setEditing] = useState(!plan);

  return (
    <div className="lp">
      <nav className="crumbs">
        <Link to="/">Übersicht</Link> / <span>Lernplan</span>
      </nav>
      <h1>Lernplan</h1>
      {legacy && <p className="lp-warn">Der Lernplan hat jetzt einen Kalender mit Lernzeit pro Tag. Bitte erstelle deinen Plan neu.</p>}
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
  const [template, setTemplate] = useState<number[]>(old?.template ?? DEFAULT_TEMPLATE);
  const [overrides, setOverrides] = useState<Record<string, number>>(() =>
    Object.fromEntries(Object.entries(old?.capacity ?? {}).filter(([d]) => d >= today())),
  );
  const [selected, setSelected] = useState<Set<string>>(new Set());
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
  const exams = chosen.filter((d) => mods[d.id].exam > start).map((d) => ({ date: mods[d.id].exam, color: d.accent, title: d.title }));
  const end = exams.reduce((a, x) => (x.date > a ? x.date : a), addDay(start, 27));
  const minutes = (d: string) => dayCapacity(d, overrides, template);

  // verfügbare Zeit bis zur letzten Prüfung vs. geschätzter Aufwand
  let available = 0;
  const lastExam = exams.reduce((a, x) => (x.date > a ? x.date : a), start);
  for (let d = start; d < lastExam; d = addDay(d, 1)) available += minutes(d);
  const needed = chosen.reduce(
    (a, d) =>
      a +
      d.chapters
        .filter((c) => includeRead || !progress.read[chapterReadKey(d, c.id)])
        .reduce((x, c) => x + chapterEstimate(d, c.id).total, 0) +
      Math.min(150, d.exam.minutes) + 75 +
      2 * REP_MIN * d.chapters.filter((c) => includeRead || !progress.read[chapterReadKey(d, c.id)]).length,
    0,
  );
  const canCreate = chosen.length > 0 && !missing.length && !past.length && available > 0;

  const toggleDay = (d: string) => {
    const next = new Set(selected);
    if (next.has(d)) next.delete(d);
    else next.add(d);
    setSelected(next);
  };
  const setSelectedMinutes = (min: number) => {
    const o = { ...overrides };
    for (const d of selected) o[d] = min;
    setOverrides(o);
    setSelected(new Set());
  };

  const create = () => {
    const capacity: Record<string, number> = {};
    for (let d = start; d < lastExam; d = addDay(d, 1)) if (minutes(d) > 0) capacity[d] = minutes(d);
    const modules: PlanModule[] = chosen.map((d) => ({ deck: d.id, exam: mods[d.id].exam }));
    const res = generatePlan({ start, capacity, template, modules, decks, progress, includeRead });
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
        Trag im Kalender ein, an welchen Tagen du wie viel Zeit hast. Der Plan schätzt den Aufwand jedes Kapitels aus dem Stoff (Textmenge,
        Grafiken, Karteikarten, Quizfragen) und füllt deine Lerntage voll aus – höchstens zwei Module pro Tag, gut durchmischt, mit kurzen
        Repetitionen. So bist du möglichst früh durch, und die restliche Zeit bis zur Prüfung dient der Repetition. Vor jeder Prüfung sind
        eine Wiederholung und eine Prüfungssimulation eingeplant. Abgehakt wird wie im Modul mit «Als gelernt markieren» – Plan und Module zeigen immer denselben Stand.
        {old && ' Ein neuer Plan ersetzt den bisherigen; deine abgehakten Kapitel bleiben abgehakt.'}
      </p>

      <h3>1 · Module und Prüfungsdaten</h3>
      <ul className="lp-mods">
        {decks.map((d) => {
          const st = mods[d.id];
          const openChs = d.chapters.filter((c) => !progress.read[chapterReadKey(d, c.id)]);
          const est = openChs.reduce((x, c) => x + chapterEstimate(d, c.id).total, 0);
          const set = (patch: Partial<typeof st>) => setMods({ ...mods, [d.id]: { ...st, ...patch } });
          return (
            <li key={d.id} className={st.on ? '' : 'off'} style={{ '--deck': d.accent } as CSSProperties}>
              <label className="lp-mod-name">
                <input type="checkbox" checked={st.on} onChange={(e) => set({ on: e.target.checked })} />
                <span>
                  <strong>{d.title}</strong>
                  <span className="muted small">
                    {' '}
                    · {openChs.length} von {d.chapters.length} Kapiteln offen · ≈ {fmtMin(est)}
                  </span>
                </span>
              </label>
              {st.on && (
                <label className="lp-mod-date">
                  <span className="muted small">Prüfung</span>
                  <input type="date" value={st.exam} min={start} onChange={(e) => set({ exam: e.target.value })} />
                  {KNOWN_EXAMS[d.id] && st.exam === KNOWN_EXAMS[d.id].date && <span className="muted small">{KNOWN_EXAMS[d.id].note}</span>}
                  {!st.exam && <span className="lp-warn small">Datum eintragen</span>}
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
      <details className="lp-howto">
        <summary>Wie wird der Aufwand geschätzt?</summary>
        <p className="small muted">
          Lesen & Verstehen: Textmenge des Kapitels mit ca. {STUDY_WPM} Wörtern pro Minute (dichter Fachtext, mit Mitdenken), plus 5 min pro
          interaktive Grafik, 2 min pro Abbildung, 3 min pro Studie, 4 min pro Formel, 5–8 min pro Rechenbeispiel bzw. Fallübung. Üben: 0.6 min
          pro Karteikarte und 1 min pro Quizfrage im ersten Durchgang. Prüfungssimulation: Dauer der Prüfung + 15 min Auswertung, Wiederholung 1 h.
          Grosse Kapitel werden nach Abschnitten auf mehrere Tage verteilt. Nach jedem Kapitel kommen zwei Kurz-Repetitionen (je {REP_MIN} min, nach 2
          und 6 Tagen); höchstens zwei Module pro Tag. Freie Zeit wird mit Repetition gefüllt.
        </p>
      </details>

      <h3>2 · Ab wann?</h3>
      <input type="date" value={start} min={today()} onChange={(e) => setStart(e.target.value || today())} />

      <h3>3 · Wie viel Zeit hast du?</h3>
      <p className="small muted">Wochenvorlage – gilt für alle Tage, die du im Kalender nicht selbst einträgst:</p>
      <div className="lp-template">
        {[1, 2, 3, 4, 5, 6, 0].map((wd) => (
          <label key={wd}>
            <span>{WEEKDAYS[wd]}</span>
            <select value={template[wd]} onChange={(e) => setTemplate(template.map((v, i) => (i === wd ? Number(e.target.value) : v)))}>
              {HOUR_OPTIONS.map((h) => (
                <option key={h} value={h}>
                  {fmtHours(h)}
                </option>
              ))}
            </select>
          </label>
        ))}
        {Object.keys(overrides).length > 0 && (
          <button className="btn ghost small" onClick={() => setOverrides({})}>
            Einzelne Tage zurücksetzen
          </button>
        )}
      </div>

      <p className="small muted">Im Kalender Tage antippen (auch mehrere) und darunter die Zeit wählen – z. B. «frei» für Tage ohne Lernen.</p>
      <PlanCalendar start={start} end={end} minutes={minutes} selected={selected} markers={exams} onToggle={toggleDay} />
      {selected.size > 0 && (
        <div className="lp-daypick">
          <span>
            <strong>
              {selected.size === 1 ? fmtDay([...selected][0], false) : `${selected.size} Tage`}
            </strong>{' '}
            – Lernzeit:
          </span>
          <div className="lp-chips">
            {HOUR_OPTIONS.map((h) => (
              <button key={h} onClick={() => setSelectedMinutes(h)}>
                {fmtHours(h)}
              </button>
            ))}
          </div>
          <button className="btn ghost small" onClick={() => setSelected(new Set())}>
            Auswahl aufheben
          </button>
        </div>
      )}

      {chosen.length > 0 && !missing.length && (
        <p className={'lp-budget ' + (available >= needed ? 'lp-ok' : 'lp-warn')}>
          Eingetragen bis zur letzten Prüfung: <strong>{fmtMin(available)}</strong> · geschätzt nötig: <strong>{fmtMin(needed)}</strong>
          {available < needed && ' – das reicht nicht für alles. Trag mehr Zeit ein oder wähle weniger Module.'}
        </p>
      )}
      {past.length > 0 && <p className="lp-warn">Das Prüfungsdatum muss nach dem Startdatum liegen ({past.map((d) => d.title).join(', ')}).</p>}
      {missing.length > 0 && <p className="lp-warn small">Prüfungsdatum fehlt: {missing.map((d) => d.title).join(', ')}.</p>}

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
            Erstellt am {fmtDay(plan.created.slice(0, 10), false)} · eingetragene Lernzeit {fmtMin(Object.values(plan.capacity).reduce((a, b) => a + b, 0))} · geplant{' '}
            {fmtMin(items.reduce((a, i) => a + i.min, 0))}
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
              <PlanRow key={i.key} item={i} plan={plan} progress={progress} showDate />
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="lp-h">
          Heute · {fmtDay(t, false)}
          <DayLoad plan={plan} date={t} />
        </h2>
        {todayItems.length ? (
          <ul className="lp-list">
            {todayItems.map((i) => (
              <PlanRow key={i.key} item={i} plan={plan} progress={progress} />
            ))}
          </ul>
        ) : (
          <p className="muted">Heute steht nichts im Plan. {overdue.length === 0 && 'Fällige Karteikarten findest du unter «Heute lernen».'}</p>
        )}
      </section>

      <h2 className="lp-h">Stand pro Modul</h2>
      <ModuleStatus plan={plan} progress={progress} />

      {shown.map((g) => (
        <section key={g.date} id={`lp-day-${g.date}`}>
          <h2 className="lp-h">
            {fmtDay(g.date)}
            {fmtDay(g.date) !== fmtDay(g.date, false) && <span className="muted"> · {fmtDay(g.date, false)}</span>}
            <DayLoad plan={plan} date={g.date} />
          </h2>
          <ul className="lp-list">
            {g.items.map((i) => (
              <PlanRow key={i.key} item={i} plan={plan} progress={progress} />
            ))}
          </ul>
        </section>
      ))}
      {upcoming.length > shown.length && (
        <button className="btn ghost" onClick={() => setShowAll(true)}>
          Alle {upcoming.length} Lerntage anzeigen
        </button>
      )}

      {plan.unplanned && plan.unplanned.length > 0 && (
        <section>
          <h2 className="lp-h lp-warn">Passt nicht mehr vor die Prüfung ({fmtMin(plan.unplanned.reduce((a, u) => a + u.min, 0))})</h2>
          <p className="muted small">Mehr Lernzeit eintragen und einen neuen Plan erstellen – oder diese Teile bewusst weglassen.</p>
          <ul className="lp-plain">
            {plan.unplanned.map((u, i) => (
              <li key={i} style={{ '--deck': deckById[u.deck]?.accent } as CSSProperties}>
                <span className="lp-deck">{deckById[u.deck]?.title}</span> {u.label} · ≈ {fmtMin(u.min)}
              </li>
            ))}
          </ul>
        </section>
      )}

      <details className="lp-past">
        <summary>Kalenderansicht</summary>
        <PlanCalendar
          start={plan.start}
          end={plan.modules.reduce((a, m) => (m.exam > a ? m.exam : a), plan.start)}
          minutes={(d) => plan.capacity[d] ?? 0}
          planned={(d) => plannedMinutes(plan, d)}
          selected={new Set([t])}
          markers={plan.modules.filter((m) => deckById[m.deck]).map((m) => ({ date: m.exam, color: deckById[m.deck].accent, title: deckById[m.deck].title }))}
          onToggle={(d) => document.getElementById(`lp-day-${d}`)?.scrollIntoView({ behavior: 'smooth' })}
        />
      </details>

      {past.length > 0 && (
        <details className="lp-past">
          <summary>Erledigt aus den letzten Tagen ({past.length})</summary>
          <ul className="lp-list">
            {past.map((i) => (
              <PlanRow key={i.key} item={i} plan={plan} progress={progress} showDate />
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

/** «1 h 30 von 2 h» neben dem Tag */
function DayLoad({ plan, date }: { plan: StudyPlan; date: string }) {
  const cap = plan.capacity[date] ?? 0;
  const pl = plannedMinutes(plan, date);
  if (!cap && !pl) return null;
  return (
    <span className="lp-load">
      {fmtMin(pl)} von {fmtHours(cap)}
    </span>
  );
}
