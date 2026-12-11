import { useEffect, useRef, useState } from 'react';
import './subject-tabs.css';

export type SubjectTab<T extends string> = { id: T; label: string };

/** Icons pro Tab-Id (gleich in allen Fächern). */
const ICONS: Record<string, string> = {
  start: '📖',
  kapitel: '📚',
  zeitstrahl: '🕰️',
  uebungen: '✏️',
  karten: '🗂️',
  memory: '🧩',
  fallen: '⚠️',
  fragen: '❓',
  erklaeren: '🗣️',
  quiz: '✅',
  pruefung: '⏱️',
};

/** Handy-Leiste unten: diese vier Tabs plus «Mehr». */
const PHONE_MAIN = ['start', 'kapitel', 'karten', 'quiz'];
/** Laptop: diese Tabs direkt sichtbar, der Rest unter «Mehr ▾». */
const DESKTOP_MAIN = ['start', 'kapitel', 'uebungen', 'karten', 'quiz', 'pruefung'];
const SHORT: Record<string, string> = { karten: 'Karten' };

/**
 * Fach-Navigation ohne Seitwärtsscrollen.
 * Laptop: Tab-Reihe mit den wichtigsten Tabs + Menü «Mehr ▾».
 * Handy (≤ 640 px): feste Leiste unten (Übersicht, Kapitel, Karten, Quiz, Mehr); «Mehr» öffnet ein Blatt von unten.
 */
export function SubjectTabs<T extends string>({ tabs, active, onSelect }: { tabs: SubjectTab<T>[]; active: T; onSelect: (id: T) => void }) {
  const [menu, setMenu] = useState<'none' | 'pop' | 'sheet'>('none');
  const moreRef = useRef<HTMLDivElement>(null);

  const deskMain = tabs.filter((t) => DESKTOP_MAIN.includes(t.id));
  const deskMore = tabs.filter((t) => !DESKTOP_MAIN.includes(t.id));
  const phoneMain = tabs.filter((t) => PHONE_MAIN.includes(t.id));
  const phoneMore = tabs.filter((t) => !PHONE_MAIN.includes(t.id));
  const activeInDeskMore = deskMore.some((t) => t.id === active);
  const activeInPhoneMore = phoneMore.some((t) => t.id === active);

  useEffect(() => {
    if (menu === 'none') return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu('none');
    const onDown = (e: MouseEvent) => {
      if (menu === 'pop' && moreRef.current && !moreRef.current.contains(e.target as Node)) setMenu('none');
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [menu]);

  useEffect(() => {
    document.body.classList.add('has-tabbar');
    return () => document.body.classList.remove('has-tabbar');
  }, []);

  const pick = (id: T) => {
    setMenu('none');
    onSelect(id);
  };

  const moreList = (list: SubjectTab<T>[]) =>
    list.map((t) => (
      <button key={t.id} role="menuitem" className={t.id === active ? 'on' : ''} aria-current={t.id === active ? 'page' : undefined} onClick={() => pick(t.id)}>
        <span aria-hidden>{ICONS[t.id] ?? '•'}</span>
        {t.label}
      </button>
    ));

  return (
    <>
      {/* Laptop / Tablet */}
      <nav className="st-desk" aria-label="Bereiche">
        {deskMain.map((t) => (
          <button key={t.id} className={t.id === active ? 'on' : ''} aria-current={t.id === active ? 'page' : undefined} onClick={() => pick(t.id)}>
            {t.label}
          </button>
        ))}
        {deskMore.length > 0 && (
          <div className="st-more" ref={moreRef}>
            <button
              className={activeInDeskMore ? 'on' : ''}
              aria-haspopup="menu"
              aria-expanded={menu === 'pop'}
              onClick={() => setMenu(menu === 'pop' ? 'none' : 'pop')}
            >
              {activeInDeskMore ? deskMore.find((t) => t.id === active)!.label : 'Mehr'} ▾
            </button>
            {menu === 'pop' && (
              <div className="st-pop" role="menu">
                {moreList(deskMore)}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Handy */}
      <nav className="st-bar" aria-label="Bereiche">
        {phoneMain.map((t) => (
          <button key={t.id} className={t.id === active ? 'on' : ''} aria-current={t.id === active ? 'page' : undefined} onClick={() => pick(t.id)}>
            <span className="st-ic" aria-hidden>
              {ICONS[t.id] ?? '•'}
            </span>
            <span>{SHORT[t.id] ?? t.label}</span>
          </button>
        ))}
        {phoneMore.length > 0 && (
          <button className={activeInPhoneMore ? 'on' : ''} aria-haspopup="menu" aria-expanded={menu === 'sheet'} onClick={() => setMenu(menu === 'sheet' ? 'none' : 'sheet')}>
            <span className="st-ic" aria-hidden>
              ☰
            </span>
            <span>Mehr</span>
          </button>
        )}
      </nav>
      {menu === 'sheet' && (
        <>
          <div className="st-dim" onClick={() => setMenu('none')} />
          <div className="st-sheet" role="menu" aria-label="Weitere Bereiche">
            <div className="st-grip" aria-hidden />
            {moreList(phoneMore)}
          </div>
        </>
      )}
    </>
  );
}
