import { useState } from 'react';
import type { Block, Tone } from '../model';
import { Rich, withSubs } from './Rich';
import { Widget } from './Widgets';

const TONE_LABEL: Record<Tone, string> = {
  merke: 'Merke',
  ergaenzung: 'Ergänzung',
  achtung: 'Stolperfalle',
  beispiel: 'Beispiel',
  pruefung: 'Prüfungshinweis',
  rezept: 'Rezept',
};
const TONE_ICON: Record<Tone, string> = {
  merke: '★',
  ergaenzung: '📖',
  achtung: '⚠',
  beispiel: '💡',
  pruefung: '🎯',
  rezept: '🧮',
};

export function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case 'p':
      return (
        <p className="ew-p">
          <Rich text={block.text} />
        </p>
      );
    case 'list':
      return (
        <div className="ew-list">
          {block.title && (
            <h4>
              <Rich text={block.title} />
            </h4>
          )}
          <ul>
            {block.items.map((it, i) => (
              <li key={i}>
                <Rich text={it} />
              </li>
            ))}
          </ul>
        </div>
      );
    case 'defs':
      return (
        <dl className="ew-defs">
          {block.items.map((d) => (
            <div key={d.term} className="ew-def">
              <dt>{d.term}</dt>
              <dd>
                <Rich text={d.text} />
              </dd>
            </div>
          ))}
        </dl>
      );
    case 'table':
      return (
        <figure className="ew-table">
          <div className="ew-table-scroll">
            <table>
              <thead>
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} data-label={block.head[j]}>
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption>
              <Rich text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    case 'callout': {
      const lines = Array.isArray(block.text) ? block.text : [block.text];
      return (
        <aside className={`ew-callout ew-${block.tone === 'rezept' ? 'pruefung' : block.tone}`}>
          <div className="ew-callout-head">
            <span aria-hidden>{TONE_ICON[block.tone]}</span> {block.title ? <Rich text={block.title} /> : TONE_LABEL[block.tone]}
          </div>
          {lines.length === 1 ? (
            <p>
              <Rich text={lines[0]} />
            </p>
          ) : (
            <ul>
              {lines.map((l, i) => (
                <li key={i}>
                  <Rich text={l} />
                </li>
              ))}
            </ul>
          )}
        </aside>
      );
    }
    case 'compare':
      return (
        <div className={`ew-compare n${block.items.length}`}>
          {block.items.map((it, i) => (
            <div key={i} className="ew-compare-item">
              <h4>
                <Rich text={it.title} />
              </h4>
              {it.sub && <div className="pk-sub">{it.sub}</div>}
              {it.text && (
                <p>
                  <Rich text={it.text} />
                </p>
              )}
              {it.bullets && (
                <ul>
                  {it.bullets.map((b, j) => (
                    <li key={j}>
                      <Rich text={b} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      );
    case 'steps':
      return (
        <ol className="ew-steps">
          {block.items.map((s, i) => (
            <li key={i}>
              <span className="ew-step-no">{i + 1}</span>
              <div>
                <strong>{s.title}</strong>
                <span>
                  <Rich text={s.text} />
                </span>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'formula':
      return (
        <div className="pk-formula">
          <div className="pk-formula-head">
            <span className="ew-label">Formel</span> {block.name} {block.source && <span className="ew-src">{block.source}</span>}
          </div>
          <div className="pk-formula-eq">{withSubs(block.formula, 'f')}</div>
          <ul>
            {block.legend.map((l, i) => (
              <li key={i}>
                <Rich text={l} />
              </li>
            ))}
          </ul>
        </div>
      );
    case 'example':
      return <ExampleBox block={block} />;
    case 'widget':
      return <Widget id={block.w} />;
  }
}

/** Durchgerechnetes Beispiel: erst selbst rechnen, dann Lösungsweg aufdecken */
function ExampleBox({ block }: { block: Extract<Block, { t: 'example' }> }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="ew-study qm-example">
      <header>
        <span className="ew-study-tag">Aufgabe</span>
        <h4>{block.title}</h4>
      </header>
      <p className="ew-study-method">
        <Rich text={block.task} />
      </p>
      {block.table && (
        <div className="ew-table-scroll qm-mini-table">
          <table>
            <thead>
              <tr>
                {block.table.head.map((h, i) => (
                  <th key={i}>{withSubs(h, `h${i}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open ? (
        <ol className="qm-solution">
          {block.solution.map((s, i) => (
            <li key={i}>
              <Rich text={s} />
            </li>
          ))}
        </ol>
      ) : (
        <button className="ew-reveal" onClick={() => setOpen(true)}>
          Erst selbst rechnen – dann Lösungsweg aufdecken
        </button>
      )}
    </article>
  );
}
