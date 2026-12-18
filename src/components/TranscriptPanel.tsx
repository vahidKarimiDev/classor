import { useMemo, useState } from 'react';
import { FileText, Search, StickyNote } from 'lucide-react';
import type { TranscriptCue } from '../types/content';
import { formatClock, normalizeText, toPersianDigits } from '../utils/format';
import { RichText } from './RichText';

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

  const autoActive = canSeek
    ? [...cues].reverse().find((cue) => cue.start <= currentTime)
    : undefined;
  const activeId = autoActive?.id ?? selectedCueId;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-[15px] font-bold text-[var(--ink)]">
            <FileText className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            متن کامل ویدیو
          </h2>
          <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">
            {toPersianDigits(cues.length)} بخش، همراه با زمان دقیق.{' '}
            {canSeek ? 'برای پرش به هر لحظه روی آن کلیک کن.' : 'متن کامل جلسه برای مطالعه و جستجو.'}
          </p>
        </div>
        <div className="relative w-full sm:max-w-[260px]">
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

      {filtered.length > 0 ? (
        <div className="transcript-list mt-4" aria-live="polite">
          {filtered.map((cue) => {
            const active = cue.id === activeId;
            return (
              <button
                key={cue.id}
                type="button"
                onClick={() => onSelectCue(cue.start, cue.id)}
                className={`transcript-cue ${active ? 'transcript-cue-active' : ''}`}
                aria-current={active ? 'true' : undefined}
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span className="cue-time">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {formatClock(cue.start)}
                  </span>
                  {active && canSeek ? (
                    <span className="text-[12.5px] font-bold text-[var(--brand)]">در حال پخش</span>
                  ) : null}
                  {active && !canSeek ? (
                    <span className="text-[12.5px] font-bold text-[var(--brand)]">بخش انتخابی</span>
                  ) : null}
                </span>
                <span className="mt-1.5 block text-[14.5px] leading-[2] text-[var(--ink-2)]">
                  <RichText text={cue.text} />
                </span>
                {cue.note ? (
                  <span className="mt-2 flex items-start gap-2 rounded-lg bg-[var(--surface)] px-2.5 py-1.5 text-[13px] leading-6 text-[var(--muted)]">
                    <StickyNote className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                    <span>{cue.note}</span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-[var(--rule)] px-4 py-8 text-center text-[13px] text-[var(--muted)]">
          جمله‌ای با این عبارت پیدا نشد.
        </div>
      )}

      <p className="mt-4 border-t border-[var(--rule)] pt-3 text-[12.5px] leading-6 text-[var(--muted)]">
        {canSeek
          ? 'با پخش ویدیو، جملهٔ فعال خودکار مشخص می‌شود. کلیک روی هر جمله، ویدیو را به همان لحظه می‌برد.'
          : 'ویدیوهای گوگل‌درایو داخل همین صفحه پخش می‌شوند؛ متن کامل برای دنبال کردن و جستجو در دسترس است.'}
      </p>
    </div>
  );
}
