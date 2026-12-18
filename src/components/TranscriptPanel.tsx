import { useMemo, useState } from 'react';
import { Search, StickyNote } from 'lucide-react';
import type { TranscriptCue } from '../types/content';
import { formatClock, normalizeText } from '../utils/format';
import { RichText } from './RichText';

interface TranscriptSection {
  title: string | null;
  cues: TranscriptCue[];
}

function groupBySection(cues: TranscriptCue[]): TranscriptSection[] {
  const sections: TranscriptSection[] = [];
  let current: TranscriptSection | null = null;

  for (const cue of cues) {
    if (!current || (cue.section && cue.section !== current.title)) {
      current = { title: cue.section ?? null, cues: [] };
      sections.push(current);
    }
    current.cues.push(cue);
  }

  return sections;
}

export function TranscriptPanel({
  cues,
  currentTime,
  canSeek,
  selectedCueId,
  onSelectCue,
}: {
  cues: TranscriptCue[];
  currentTime: number;
  canSeek: boolean;
  selectedCueId: string | null;
  onSelectCue: (start: number, cueId: string) => void;
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = normalizeText(query);
    if (!normalized) return cues;
    return cues.filter((cue) => normalizeText(`${cue.text} ${cue.note ?? ''}`).includes(normalized));
  }, [cues, query]);

  const groups = useMemo(() => groupBySection(filtered), [filtered]);

  const autoActive = canSeek
    ? [...cues].reverse().find((cue) => cue.start <= currentTime)
    : undefined;
  const activeId = autoActive?.id ?? selectedCueId;

  return (
    <div>
      <div className="transcript-tools">
        <div className="relative w-full sm:max-w-[240px]">
          <Search
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--faint)]"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="input h-10 pr-9 text-[13px]"
            placeholder="جستجو در متن ویدیو..."
            aria-label="جستجو در متن ویدیو"
          />
        </div>
      </div>

      {groups.length > 0 ? (
        <div className="transcript-groups" aria-live="polite">
          {groups.map((group, groupIndex) => (
            <div key={`${group.title ?? 'section'}-${groupIndex}`} className="transcript-group">
              {group.title ? <h3 className="transcript-group-title">{group.title}</h3> : null}
              <div className="transcript-list">
                {group.cues.map((cue) => {
                  const active = cue.id === activeId;
                  return (
                    <button
                      key={cue.id}
                      type="button"
                      onClick={() => onSelectCue(cue.start, cue.id)}
                      className={`transcript-cue ${active ? 'transcript-cue-active' : ''}`}
                      aria-current={active ? 'true' : undefined}
                    >
                      <span className="cue-time">{formatClock(cue.start)}</span>
                      <span className="transcript-cue-text">
                        <RichText text={cue.text} />
                      </span>
                      {cue.note ? (
                        <span className="cue-note">
                          <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{cue.note}</span>
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-line">جمله‌ای با این عبارت پیدا نشد.</p>
      )}
    </div>
  );
}
