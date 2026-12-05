import { useEffect, useMemo, useState } from 'react';
import { useNarrator, type Narrator } from '../../lib/useNarrator';
import { chapterSegments, type NarrChapter, type NarrQuestions } from './chapterText';
import './narration.css';

/**
 * Vorlesen eines Kapitels in den Lernumgebungen mit den Stimmen des Geräts (Web Speech API).
 * useChapterNarration() einmal pro Kapitelansicht, dann <ChapterNarratorBar> oben im Kapitel
 * und <ListenHere> in den Abschnitts-Überschriften.
 */

const RATES = [0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.5, 1.75];
const THINK = [0, 3, 5, 8, 12];
const natural = (v: SpeechSynthesisVoice) => /natural|online|neural|premium|enhanced/i.test(v.name);

export function useChapterNarration(chapter: NarrChapter, questions?: NarrQuestions) {
  const n = useNarrator();
  const withQuestions = n.settings.leitfragen;
  const segments = useMemo(() => chapterSegments(chapter, questions, withQuestions), [chapter, questions, withQuestions]);

  /* anderes Kapitel geöffnet: verstummen */
  useEffect(() => n.stop, [chapter.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Option geändert, während vorgelesen wird: Warteschlange ersetzen */
  useEffect(() => {
    if (n.queue.length) n.replace(segments);
  }, [segments]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Gelesenes Element hervorheben und mitscrollen */
  const cur = n.current;
  useEffect(() => {
    if (!cur) return;
    const sec = cur.target.el ? document.getElementById(cur.target.el) : null;
    if (!sec) return;
    let el: Element = sec;
    try {
      el = (cur.target.sel && sec.querySelector(cur.target.sel)) || sec;
    } catch {
      /* ungültiger Selektor: ganzen Abschnitt nehmen */
    }
    el.classList.add('vl-reading');
    if (n.settings.follow) {
      const r = el.getBoundingClientRect();
      const visible = r.top >= 150 && r.bottom <= window.innerHeight - 40;
      if (!visible) el.scrollIntoView({ behavior: 'smooth', block: r.height > window.innerHeight * 0.6 ? 'start' : 'center' });
    }
    return () => el.classList.remove('vl-reading');
  }, [cur, n.settings.follow]);

  const playFrom = (sectionId: string) => {
    const i = segments.findIndex((s) => s.key === sectionId || s.key.startsWith(`${sectionId}/`));
    if (i >= 0) n.play(segments, i);
  };
  const playingSection = cur?.target.el?.replace(/^sec-/, '') ?? null;

  return { n, segments, playFrom, playingSection, hasQuestions: !!questions?.items.length };
}

export type ChapterNarration = ReturnType<typeof useChapterNarration>;

/** Kleiner Knopf in einer Abschnitts-Überschrift: ab hier vorlesen */
export function ListenHere({ nar, id }: { nar: ChapterNarration; id: string }) {
  if (!nar.n.supported) return null;
  const on = nar.playingSection === id && nar.n.status === 'playing';
  return (
    <button
      type="button"
      className={'vl-here' + (on ? ' on' : '')}
      onClick={() => (on ? nar.n.pause() : nar.playFrom(id))}
      title={on ? 'Pause' : 'Ab hier vorlesen'}
      aria-label={on ? 'Vorlesen pausieren' : 'Ab hier vorlesen'}
    >
      {on ? '⏸' : '🔊'}
    </button>
  );
}

export function ChapterNarratorBar({ nar, title }: { nar: ChapterNarration; title: string }) {
  const { n } = nar;
  const [showSettings, setShowSettings] = useState(false);
  if (!n.supported) {
    return <p className="muted small">Dein Browser unterstützt keine Sprachausgabe. Versuche es mit Edge, Chrome oder Safari.</p>;
  }
  const active = n.queue.length > 0;
  const pct = active ? ((n.index + 1) / n.queue.length) * 100 : 0;

  return (
    <div className={'vl-bar' + (active ? ' active' : '')} role="region" aria-label="Vorlesen">
      <div className="vl-row">
        {!active ? (
          <button type="button" className="vl-main" onClick={() => n.play(nar.segments)}>
            <span aria-hidden>▶</span> Kapitel vorlesen
          </button>
        ) : (
          <div className="vl-controls">
            <button type="button" onClick={n.prev} aria-label="Zurück" title="Zurück">⏮</button>
            {n.status === 'playing' ? (
              <button type="button" className="vl-play" onClick={n.pause} aria-label="Pause" title="Pause">⏸</button>
            ) : (
              <button type="button" className="vl-play" onClick={n.resume} aria-label="Weiter vorlesen" title="Weiter vorlesen">▶</button>
            )}
            <button type="button" onClick={n.next} aria-label="Nächster Abschnitt" title="Weiter">⏭</button>
            <button type="button" onClick={n.stop} aria-label="Beenden" title="Beenden">⏹</button>
          </div>
        )}

        <div className="vl-now" aria-live="polite">
          {active ? (
            <>
              <span className="vl-title">{title}</span>
              <span className="vl-label">{n.waiting ? '💭 Denkpause … überlege dir die Antwort' : n.current?.label}</span>
            </>
          ) : (
            <span className="muted small">Oder bei einem Abschnitt auf 🔊 klicken, um ab dort zu hören.</span>
          )}
        </div>

        {active && (
          <span className="vl-count small muted">
            {n.index + 1}/{n.queue.length}
          </span>
        )}
        <button
          type="button"
          className={'vl-gear' + (showSettings ? ' on' : '')}
          onClick={() => setShowSettings(!showSettings)}
          aria-expanded={showSettings}
          title="Stimme und Tempo"
        >
          ⚙
        </button>
      </div>

      {active && (
        <div className="vl-progress" aria-hidden>
          <span style={{ width: `${pct}%` }} />
        </div>
      )}

      {showSettings && <NarratorSettings n={n} questions={nar.hasQuestions} />}
    </div>
  );
}

function NarratorSettings({ n, questions }: { n: Narrator; questions: boolean }) {
  const { settings: s, setSettings } = n;
  const voices = [...n.voices].sort((a, b) => Number(natural(b)) - Number(natural(a)) || a.name.localeCompare(b.name));
  const hasNatural = voices.some(natural);

  const sample = () => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance('Hallo! So klinge ich, wenn ich dir deine Zusammenfassung vorlese.');
    if (n.voice) {
      u.voice = n.voice;
      u.lang = n.voice.lang;
    } else u.lang = 'de-CH';
    u.rate = s.rate;
    speechSynthesis.speak(u);
  };

  return (
    <div className="vl-settings">
      <label>
        <span>Stimme</span>
        <select value={n.voice?.voiceURI ?? ''} onChange={(e) => setSettings({ voiceURI: e.target.value || null })}>
          {voices.length === 0 && <option value="">Standardstimme</option>}
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name.replace(/^Microsoft\s+/, '').replace(/\s+-\s+.*$/, '')} ({v.lang}){natural(v) ? ' ★' : ''}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Tempo</span>
        <select value={s.rate} onChange={(e) => setSettings({ rate: Number(e.target.value) })}>
          {RATES.map((r) => (
            <option key={r} value={r}>
              {r.toLocaleString('de-CH')}×
            </option>
          ))}
        </select>
      </label>
      {questions && (
        <>
          <label className="vl-check">
            <input type="checkbox" checked={s.leitfragen} onChange={(e) => setSettings({ leitfragen: e.target.checked })} />
            <span>Leitfragen am Schluss mit Denkpause</span>
          </label>
          <label>
            <span>Denkpause</span>
            <select value={s.think} onChange={(e) => setSettings({ think: Number(e.target.value) })}>
              {THINK.map((t) => (
                <option key={t} value={t}>
                  {t === 0 ? 'keine' : `${t} Sekunden`}
                </option>
              ))}
            </select>
          </label>
        </>
      )}
      <label className="vl-check">
        <input type="checkbox" checked={s.follow} onChange={(e) => setSettings({ follow: e.target.checked })} />
        <span>Automatisch mitscrollen</span>
      </label>
      <button type="button" className="btn ghost vl-sample" onClick={sample} disabled={n.queue.length > 0 && n.status === 'playing'}>
        🔈 Stimme testen
      </button>
      <p className="muted small vl-tip">
        {hasNatural
          ? '★ = natürliche Stimme. Die Schweizer Stimmen Leni und Jan klingen am angenehmsten.'
          : 'Am natürlichsten klingt es in Microsoft Edge: Dort gibt es die «Natural»-Stimmen, auch Schweizer Hochdeutsch (Leni, Jan).'}
      </p>
    </div>
  );
}
