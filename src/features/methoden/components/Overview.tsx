import type { ChapterId } from '../model';
import { EXAM_INFO, chapters, glossary } from '../content';
import { quiz } from '../content/quiz';
import { useProgress } from '../../../lib/progress';
import { qFlag } from '../deck';
import { ALL_UEBUNGEN, ubFlag, uebungMeta } from './Uebungen';
import { Rich } from './Rich';

export type Tab = 'start' | 'kapitel' | 'uebungen' | 'karten' | 'fallen' | 'fragen' | 'erklaeren' | 'quiz' | 'pruefung';

export function Overview({ readKey, onOpen, onTab }: { readKey: (id: ChapterId) => string; onOpen: (id: ChapterId) => void; onTab: (t: Tab) => void }) {
  const { progress } = useProgress();
  const readCount = chapters.filter((c) => progress.read[readKey(c.id)]).length;
  const answered = quiz.filter((q) => progress.flags[qFlag(q.id)]).length;
  const correct = quiz.filter((q) => progress.flags[qFlag(q.id)] === 'ok').length;
  const known = glossary.filter((g) => progress.flags[`gm:fc:${g.term}`] === 'known').length;
  const ubDone = ALL_UEBUNGEN.filter((id) => progress.flags[ubFlag(id)]).length;
  const kprim = quiz.filter((q) => q.kind === 'kprim').length;

  return (
    <div className="ew-overview">
      <section className="ew-exam">
        <div>
          <div className="ew-eyebrow">{EXAM_INFO.module}</div>
          <h2>{EXAM_INFO.course}</h2>
          <p className="muted small">{EXAM_INFO.period}</p>
          <p>
            <strong>Prüfung: {EXAM_INFO.format}.</strong> {EXAM_INFO.relevant}
          </p>
          <p className="muted small">Quellenmarken: {EXAM_INFO.sources}</p>
        </div>
        <div className="ew-stats">
          <Stat value={`${readCount}/${chapters.length}`} label="Kapitel gelernt" onClick={() => onTab('kapitel')} />
          <Stat value={`${ubDone}/${ALL_UEBUNGEN.length}`} label="Übungen bearbeitet" onClick={() => onTab('uebungen')} />
          <Stat value={`${known}/${glossary.length}`} label="Begriffe gewusst" onClick={() => onTab('karten')} />
          <Stat value={`${correct}/${quiz.length}`} label={`Prüfungsfragen richtig${answered ? ` (${answered} beantwortet)` : ''}`} onClick={() => onTab('quiz')} />
        </div>
      </section>

      <section>
        <h3 className="ew-h">So lernst du hier</h3>
        <ol className="ew-howto">
          <li>
            <button onClick={() => onTab('kapitel')}>
              <strong>Kapitel durcharbeiten</strong>
              <span>Theorie mit Abbildungen der Folien; beim passenden Stoff direkt eine Übung zum Anwenden.</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('karten')}>
              <strong>Begriffe festigen</strong>
              <span>{glossary.length} Karteikarten mit Lernkartei – die Begriffe sind die Werkzeuge für die Fallaufgaben.</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('uebungen')}>
              <strong>Anwenden üben</strong>
              <span>{ALL_UEBUNGEN.length} Übungen: Hypothesen prüfen, Variablen und Skalen bestimmen, Designs durchrechnen, Störvariablen und Ethik-Verstösse finden.</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('fragen')}>
              <strong>Fälle analysieren</strong>
              <span>Offene Fallanalysen mit Musterantwort – Studien beurteilen und selbst planen.</span>
            </button>
          </li>
          <li>
            <button onClick={() => onTab('pruefung')}>
              <strong>Prüfung simulieren</strong>
              <span>
                {quiz.length} Prüfungsfragen ({quiz.length - kprim} A-Typ, {kprim} Kprim), fast alle mit Fallbeschreibung, mit Zeitlimit und Auswertung pro Kapitel.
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
            const ubs = ALL_UEBUNGEN.filter((id) => uebungMeta(id).ch === c.id);
            return (
              <button key={c.id} className="ew-chcard" style={{ ['--ch' as string]: c.color }} onClick={() => onOpen(c.id)}>
                <div className="ew-chcard-top">
                  <span className="ew-nr">{c.nr}</span>
                  <span className="muted small">{`Zusammenfassung ${c.pages}`}</span>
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
                    <span className="ok" style={{ width: `${qs.length ? (ok / qs.length) * 100 : 0}%` }} />
                  </span>
                  <span className="muted small">
                    Fragen {ok}/{qs.length} · {ubs.length} Übung{ubs.length === 1 ? '' : 'en'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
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
