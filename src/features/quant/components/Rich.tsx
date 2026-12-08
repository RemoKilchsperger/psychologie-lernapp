import { Fragment, type ReactNode } from 'react';

const TOKEN = /(\*\*.+?\*\*|\(F\.\s[^)]*\)|\[Ergänzung\])/g;
const SUB = /_\{([^}]*)\}/g;

/** Indizes wie r_{xy} → r<sub>xy</sub> */
export function withSubs(text: string, keyBase = ''): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  SUB.lastIndex = 0;
  while ((m = SUB.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<sub key={`${keyBase}s${m.index}`}>{m[1]}</sub>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Rendert **fett**, Indizes r_{xy}, Folienangaben (F. 32) als kleine Marke und [Ergänzung] als gelbe Marke. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p.startsWith('**') && p.endsWith('**'))
          return (
            <strong key={i}>
              <Rich text={p.slice(2, -2)} />
            </strong>
          );
        if (p === '[Ergänzung]')
          return (
            <span key={i} className="pk-erg" title="Steht nicht direkt auf den Folien – Beispiel oder Ergänzung der Zusammenfassung">
              Ergänzung
            </span>
          );
        if (/^\(F\.\s/.test(p))
          return (
            <span key={i} className="ew-src" title="Folie im Foliensatz QM I">
              {p.slice(1, -1)}
            </span>
          );
        return <Fragment key={i}>{withSubs(p, `${i}`)}</Fragment>;
      })}
    </>
  );
}

/** Entfernt Markup – für Suche und Vergleiche. */
export function plain(text: string) {
  return text.replace(/\*\*/g, '').replace(/\[Ergänzung\]/g, '').replace(/_\{([^}]*)\}/g, '$1');
}
