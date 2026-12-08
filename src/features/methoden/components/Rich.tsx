import { Fragment } from 'react';

// Quellenmarken: (F. 32), (F. 37–40), (LB S. 7), (F. 106; LB 88); [Ergänzung] als gelbe Marke.
const TOKEN = /(\*\*.+?\*\*|(?<!\p{L})\*[^*\s][^*]*?\*(?!\p{L})|\((?:F\.\s|LB\s)[^)]*\)|\[Ergänzung\])/gu;
const SRC = /^\((?:F\.\s|LB\s)/;

/** Rendert **fett** als Fachbegriff, *kursiv*, Quellen wie (F. 32) als kleine Marke und [Ergänzung] als gelbe Marke. */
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
        if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
        if (p === '[Ergänzung]')
          return (
            <span key={i} className="pk-erg" title="Steht weder auf den Folien noch in der Zusammenfassung – nur zum Verständnis">
              Ergänzung
            </span>
          );
        if (SRC.test(p))
          return (
            <span key={i} className="ew-src" title={p.startsWith('(LB') ? 'Lehrbuch Huber (2019), Seite' : 'Folie im Gesamtfoliensatz'}>
              {p.slice(1, -1)}
            </span>
          );
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** Entfernt Markup – für Suche und Vergleiche. */
export function plain(text: string) {
  return text.replace(/\*\*/g, '').replace(/\[Ergänzung\]/g, '');
}
