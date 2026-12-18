import { Clock, NotebookPen, Play } from 'lucide-react';
import type { KeyPoint } from '../types/content';
import { formatClock, toPersianDigits } from '../utils/format';
import { RichText } from './RichText';

export function NotesPanel({
  notes,
  canSeek,
  instructor,
  onSeek,
}: {
  notes: KeyPoint[];
  canSeek: boolean;
  instructor?: string;
  onSeek: (time: number) => void;
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
          <NotebookPen className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-[15px] font-bold text-[var(--ink)]">نکات استاد در این جلسه</h2>
          <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">
            {toPersianDigits(notes.length)} نکتهٔ مهم که در کلاس بیشتر روی آن تأکید شد
            {instructor ? `؛ برداشت از توضیحات ${instructor}` : ''}.
          </p>
        </div>
      </div>

      {notes.length > 0 ? (
        <div className="mt-5 space-y-2.5">
          {notes.map((point, index) => (
            <div key={`${point.title}-${index}`} className="keypoint-card">
              <span className="keypoint-number">{toPersianDigits(index + 1)}</span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[14.5px] font-bold leading-7 text-[var(--ink)]">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-7 text-[var(--ink-2)]">
                  <RichText text={point.text} />
                </p>
                {point.time !== undefined ? (
                  canSeek ? (
                    <button
                      type="button"
                      onClick={() => onSeek(point.time ?? 0)}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--rule)] bg-[var(--surface-2)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--brand)] transition hover:border-[var(--brand-line)]"
                    >
                      <Play className="h-3 w-3" aria-hidden="true" />
                      رفتن به {formatClock(point.time)}
                    </button>
                  ) : (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-2)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--muted)]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      حدود {formatClock(point.time)}
                    </span>
                  )
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-[var(--rule)] px-4 py-8 text-center text-[13px] text-[var(--muted)]">
          هنوز نکته‌ای برای این جلسه ثبت نشده است.
        </div>
      )}
    </div>
  );
}
