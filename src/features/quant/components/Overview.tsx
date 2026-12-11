import type { ChapterId } from '../model';
import { EXAM_INFO, chapters, glossary } from '../content';
import { quiz } from '../content/quiz';
import { generators } from '../content/generators';
import { useProgress } from '../../../lib/progress';
import { fcFlag, qFlag } from '../deck';
import { Rich } from './Rich';
import { Formelsammlung } from './Formelsammlung';

export type Tab = 'start' | 'kapitel' | 'uebungen' | 'karten' | 'fallen' | 'fragen' | 'erklaeren' | 'quiz' | 'pruefung';

export function Overview({ readKey, onOpen, onTab }: { readKey: (id: ChapterId) => string; onOpen: (id: ChapterId) => void; onTab: (t: Tab) => void }) {
  const { progress } = useProgress();
  const readCount = chapters.filter((c) => progress.read[readKey(c.id)]).length;
  const answered = quiz.filter((q) => progress.flags[qFlag(q.id)]).length;
  const correct = quiz.filter((q) => progress.flags[qFlag(q.id)] === 'ok').length;
  const known = glossary.filter((g) => progress.flags[fcFlag(g.term)] === 'known').length;
  const nNum = quiz.filter((q) => q.kind === 'num').length;

  return (
    <div className="ew-overview">
      <section className="ew-exam">
        <div>
          <div className="ew-eyebrow">{EXAM_INFO.module}</div>
          <h2>{EXAM_INFO.course}</h2>
          <p className="muted small">{EXAM_INFO.period}</p>
          <p>
            <strong>
              Prüfung {EXAM_INFO.date}: {EXAM_INFO.format}.
            </strong>{' '}
            Weil die Unterlagen erlaubt sind, wird nicht Auswendiggelerntes geprüft, sondern ob du rechnen, den richtigen Kennwert wählen und Ergebnisse korrekt interpretieren
            kannst. Darauf ist dieses Modul ausgerichtet.
          </p>
          <p className="muted small">Quellenmarken: {EXAM_INFO.sources}</p>
        </div>
        <div className="ew-stats">
          <Stat value={`${readCount}/${chapters.length}`} label="Kapitel gelernt" onClick={() => onTab('kapitel')} />
          <Stat value={`${known}/${glossary.length}`} label="Karten gewusst" onClick={() => onTab('karten')} />
          <Stat value={`${correct}/${quiz.length}`} label={`Quizfragen richtig${answered ? ` (${answered} beantwortet)` : ''}`} onClick={() => onTab('quiz')} />
        </div>
      </section>

      <section>
        <h3 className="ew-h">So lernst du hier</h3>
        <ol className="ew-howto">
          <li>
            <button onClick={() => onTab('kapitel')}>
              <strong>Kapitel durcharbeiten</strong>
              <span>Theorie mit Rechnern, in die du eigene Daten eingibst, durchgerechneten Beispielen zum Selbstlösen und Selbstcheck am Ende.</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('uebungen')}>
              <strong>Rechnen üben</strong>
              <span>{generators.length} Aufgabentypen mit immer neuen Zahlen, Teilaufgaben und Lösungsweg – unbegrenzt.</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('karten')}>
              <strong>Formeln und Begriffe festigen</strong>
              <span>Karteikarten mit Lernkartei – fliessen in «Heute lernen».</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('fallen')}>
              <strong>Stolperfallen klären</strong>
              <span>n vs. n − 1, r vs. R², b vs. β, rechts- vs. linksschief …</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('pruefung')}>
              <strong>Probeprüfung schreiben</strong>
              <span>
                Aufbau wie die echte Probeprüfung: 4 Aufgaben, 33 Punkte, SPSS-Output, Lückentexte und offene Antworten – jedes Mal mit neuen Fällen. Dazu eine
                Kurzprüfung aus {quiz.length} Einzelfragen (davon {nNum} Rechenaufgaben).
              </span>
            </button>
          </li>
        </ol>
      </section>

      <section>
        <h3 className="ew-h">Die {chapters.length} Kapitel</h3>
        <div className="ew-chgrid">
          {chapters.map((c) => {
            const qs = quiz.filter((q) => q.ch === c.id);
            const ok = qs.filter((q) => progress.flags[qFlag(q.id)] === 'ok').length;
            const read = progress.read[readKey(c.id)];
            return (
              <button key={c.id} className="ew-chcard" style={{ ['--ch' as string]: c.color }} onClick={() => onOpen(c.id)}>
                <div className="ew-chcard-top">
                  <span className="ew-nr">{c.nr}</span>
                  <span className="muted small">{c.pages}</span>
                  {read && <span className="ew-done">✓ gelernt</span>}
                </div>
                <h4>{c.title}</h4>
                <ul>
                  {c.kern.slice(0, 3).map((k, i) => (
                    <li key={i}>
                      <Rich text={k} />
                    </li>
                  ))}
                </ul>
                <div className="ew-chcard-foot">
                  <span className="ew-mini-bar">
                    <span className="ok" style={{ width: `${(ok / (qs.length || 1)) * 100}%` }} />
                  </span>
                  <span className="muted small">
                    Quiz {ok}/{qs.length}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="ew-h">Formelsammlung</h3>
        <p className="muted small">Alle Formeln auf einen Blick (erweiterter Spickzettel F. 177). Dieselbe Sammlung kannst du in der Probeprüfung aufklappen.</p>
        <Formelsammlung />
      </section>
    </div>
  );
}

function Stat({ value, label, onClick }: { value: string; label: string; onClick: () => void }) {
  return (
    <button className="ew-stat" onClick={onClick}>
      <span className="ew-stat-value">{value}</span>
      <span className="ew-stat-label">{label}</span>
    </button>
  );
}
