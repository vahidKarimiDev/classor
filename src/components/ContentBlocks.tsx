import { Info, Lightbulb, StickyNote, TriangleAlert } from 'lucide-react';
import type { CalloutVariant, ContentBlock } from '../types/content';
import { toPersianDigits } from '../utils/format';
import { RichText } from './RichText';

const calloutIcons: Record<CalloutVariant, typeof Info> = {
  tip: Lightbulb,
  warning: TriangleAlert,
  info: Info,
  note: StickyNote,
};

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-note">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return block.level === 3 ? (
              <h3 key={index}>{block.text}</h3>
            ) : (
              <h2 key={index}>{block.text}</h2>
            );
          case 'paragraph':
            return (
              <p key={index}>
                <RichText text={block.text} />
              </p>
            );
          case 'list': {
            const items = block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <RichText text={item} />
              </li>
            ));
            return block.ordered ? (
              <ol key={index}>{items}</ol>
            ) : (
              <ul key={index}>{items}</ul>
            );
          }
          case 'callout': {
            const Icon = calloutIcons[block.variant];
            return (
              <div key={index} className={`note-callout note-callout-${block.variant}`}>
                <span className="note-callout-icon">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  {block.title ? (
                    <p className="mb-1 text-[14px] font-bold text-[var(--ink)]">
                      {block.title}
                    </p>
                  ) : null}
                  <p className="text-[13.5px] leading-7 text-[var(--ink-2)]">
                    <RichText text={block.text} />
                  </p>
                </div>
              </div>
            );
          }
          case 'code':
            return (
              <div key={index} className="note-code">
                <div className="note-code-header">
                  <span>{block.language ?? 'code'}</span>
                  {block.caption ? <span className="text-[#7f998b]">{block.caption}</span> : null}
                </div>
                <pre>
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          case 'table':
            return (
              <div key={index} className="note-table-wrap">
                <table className="note-table">
                  {block.caption ? <caption>{block.caption}</caption> : null}
                  <thead>
                    <tr>
                      {block.headers.map((header, headerIndex) => (
                        <th key={headerIndex}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'steps':
            return (
              <div key={index} className="note-steps">
                {block.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="note-step">
                    <span className="note-step-number">{toPersianDigits(itemIndex + 1)}</span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-[var(--ink)]">{item.title}</p>
                      <p className="mt-1 text-[13.5px] leading-7 text-[var(--ink-2)]">
                        <RichText text={item.text} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            );
          case 'quote':
            return (
              <blockquote key={index} className="note-quote">
                <RichText text={block.text} />
                {block.source ? (
                  <footer className="mt-1.5 text-[12.5px] font-medium text-[var(--muted)]">
                    — {block.source}
                  </footer>
                ) : null}
              </blockquote>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
