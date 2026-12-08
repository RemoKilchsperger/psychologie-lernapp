import { useEffect, useState } from 'react';
import type { Chapter } from '../model';
import { chapters } from '../content';
import { BlockView } from './Blocks';
import { Rich } from './Rich';
import { QuizView } from './QuizView';
import { ChapterNarratorBar, ListenHere, useChapterNarration } from '../../../learn/narration/ChapterNarrator';

export function ChapterView({
  chapter,
  isRead,
  onToggleRead,
  onGo,
  onPractice,
}: {
  chapter: Chapter;
  isRead: boolean;
  onToggleRead: () => void;
  onGo: (id: Chapter['id']) => void;
  /** öffnet den Übungsgenerator für dieses Kapitel */
  onPractice?: () => void;
}) {
  const idx = chapters.findIndex((c) => c.id === chapter.id);
  const prev = chapters[idx - 1];
  const next = chapters[idx + 1];
  const [active, setActive] = useState('kern');
  const nar = useChapterNarration(chapter);

  // aktiven Abschnitt in der Seitenleiste markieren
  useEffect(() => {
    const ids = ['kern', ...chapter.sections.map((s) => s.id), 'check'];
    const els = ids.map((id) => document.getElementById(`sec-${id}`)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace('sec-', ''));
      },
      { rootMargin: '-80px 0px -60% 0px' },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [chapter]);

  const jump = (id: string) => document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="ew-chapter" style={{ ['--ch' as string]: chapter.color }}>
      <header className="ew-ch-head">
        <div className="ew-ch-badge">{chapter.nr}</div>
        <div>
          <div className="ew-eyebrow">
            Kapitel {chapter.nr} · {chapter.pages}
          </div>
          <h2>{chapter.title}</h2>

        </div>
      </header>

      <div className="ew-ch-layout">
        <nav className="ew-ch-toc" aria-label="Abschnitte">
          <div className="ew-eyebrow">In diesem Kapitel</div>
          <button className={'ew-toc-link' + (active === 'kern' ? ' on' : '')} onClick={() => jump('kern')}>
            Auf einen Blick
          </button>
          {chapter.sections.map((s) => (
            <button key={s.id} className={'ew-toc-link' + (active === s.id ? ' on' : '')} onClick={() => jump(s.id)}>
              {s.title}
            </button>
          ))}
          <button className={'ew-toc-link' + (active === 'check' ? ' on' : '')} onClick={() => jump('check')}>
            Selbstcheck
          </button>
        </nav>

        <div className="ew-ch-body">
          <ChapterNarratorBar nar={nar} title={`Kapitel ${chapter.nr} · ${chapter.short}`} />
          <section id="sec-kern" className="ew-kern">
            <h3>
              Auf einen Blick <ListenHere nar={nar} id="kern" />
            </h3>
            <ul>
              {chapter.kern.map((k, i) => (
                <li key={i}>
                  <Rich text={k} />
                </li>
              ))}
            </ul>
          </section>

          {chapter.sections.map((s, i) => (
            <section key={s.id} id={`sec-${s.id}`} className="ew-section">
              <h3>
                <span className="ew-sec-nr">
                  {chapter.nr}.{i + 1}
                </span>{' '}
                {s.title} <ListenHere nar={nar} id={s.id} />
              </h3>
              {s.blocks.map((b, j) => (
                <BlockView key={j} block={b} />
              ))}
            </section>
          ))}

          {onPractice && (
            <aside className="qm-practice">
              <div>
                <strong>Jetzt selbst rechnen</strong>
                <span className="muted small">Neue Aufgaben zu diesem Kapitel mit zufälligen Zahlen und Lösungsweg.</span>
              </div>
              <button className="btn" onClick={onPractice}>
                Zu den Übungen →
              </button>
            </aside>
          )}

          <section id="sec-check" className="ew-section">
            <QuizView key={chapter.id} fixedChapter={chapter.id} />
          </section>

          <div className="ew-ch-footer">
            <button className={'btn ' + (isRead ? 'done' : '')} onClick={onToggleRead}>
              {isRead ? '✓ Kapitel gelernt' : 'Kapitel als gelernt markieren'}
            </button>
            <div className="ew-chiprow">
              {prev && (
                <button className="btn ghost" onClick={() => onGo(prev.id)}>
                  ← {prev.short}
                </button>
              )}
              {next && (
                <button className="btn ghost" onClick={() => onGo(next.id)}>
                  {next.short} →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
