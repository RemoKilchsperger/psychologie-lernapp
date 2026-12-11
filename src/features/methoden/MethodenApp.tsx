import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ChapterId } from './model';
import { chapterById, chapters } from './content';
import { useProgress } from '../../lib/progress';
import { Overview, type Tab } from './components/Overview';
import { ChapterView } from './components/ChapterView';
import { QuizView } from './components/QuizView';
import { ExamSim } from '../../learn/ExamSim';
import { ExplainView } from '../../learn/ExplainView';
import { deck } from './deck';
import { ControlQuestions, Flashcards, Pitfalls } from './components/Study';
import { UebungenPage } from './components/Uebungen';
import '../entwicklung/entwicklung.css';
import '../persoenlichkeit/persoenlichkeit.css';
import './methoden.css';

const TABS: { id: Tab; label: string }[] = [
  { id: 'start', label: 'Übersicht' },
  { id: 'kapitel', label: 'Kapitel' },
  { id: 'uebungen', label: 'Übungen' },
  { id: 'karten', label: 'Karteikarten' },
  { id: 'fallen', label: 'Stolperfallen' },
  { id: 'fragen', label: 'Fallanalysen' },
  { id: 'erklaeren', label: 'Aktiv erklären' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'pruefung', label: 'Prüfungssimulation' },
];

/**
 * Eigene Lernumgebung für Grundlagen Methoden 1 (Aufbau wie Kognitive Psychologie, plus Tab «Übungen»).
 * Nutzt die Grundstile des Entwicklungs-Moduls (ew-*) plus die Widget-Stile von persoenlichkeit.css (pk-*) und eigene (gm-*).
 * `progressKey` = "semester/fach".
 */
export default function MethodenApp({ progressKey }: { progressKey: string }) {
  const [params, setParams] = useSearchParams();
  const tab = (TABS.find((t) => t.id === params.get('tab'))?.id ?? 'start') as Tab;
  const k = params.get('k') as ChapterId | null;
  const chId = k && k in chapterById ? k : chapters[0].id;
  const { progress, toggleRead, recordQuiz } = useProgress();
  const readKey = (id: ChapterId) => `${progressKey}/${id}`;

  const go = (t: Tab, id?: ChapterId) => {
    const p: Record<string, string> = { tab: t };
    if (t === 'kapitel') p.k = id ?? chId;
    setParams(p);
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab, chId]);

  return (
    <div className="ew pk gm">
      <nav className="ew-tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => go(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>

      {tab === 'kapitel' && (
        <div className="ew-chapter-nav pk-chapter-nav" role="tablist" aria-label="Kapitel">
          {chapters.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === chId}
              className={c.id === chId ? 'on' : ''}
              style={{ ['--ch' as string]: c.color }}
              onClick={() => go('kapitel', c.id)}
            >
              <span className="ew-nr">{progress.read[readKey(c.id)] ? '✓' : c.nr}</span>
              <span>{c.short}</span>
            </button>
          ))}
        </div>
      )}

      {tab === 'start' && <Overview readKey={readKey} onOpen={(id) => go('kapitel', id)} onTab={(t) => go(t)} />}
      {tab === 'kapitel' && (
        <ChapterView
          key={chId}
          chapter={chapterById[chId]}
          isRead={!!progress.read[readKey(chId)]}
          onToggleRead={() => toggleRead(readKey(chId))}
          onGo={(id) => go('kapitel', id)}
        />
      )}
      {tab === 'karten' && <Flashcards />}
      {tab === 'uebungen' && <UebungenPage />}
      {tab === 'fallen' && <Pitfalls />}
      {tab === 'fragen' && <ControlQuestions />}
      {tab === 'erklaeren' && <ExplainView deck={deck} />}
      {tab === 'quiz' && <QuizView onFullRun={(s) => recordQuiz(progressKey, s)} onExam={() => go('pruefung')} />}
      {tab === 'pruefung' && <ExamSim deck={deck} onFinish={(s) => recordQuiz(progressKey, s)} />}
    </div>
  );
}
