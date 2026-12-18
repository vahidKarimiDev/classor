import {
  ArrowUpLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  PlayCircle,
  UserRound,
} from 'lucide-react';
import type { ClassItem } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { sessionKey } from '../utils/storage';
import { classTotalSeconds } from '../data/classes';
import { formatTimeRange, toPersianDigits } from '../utils/format';
import { DAY_LABELS } from '../utils/schedule';
import { ProgressBar } from './ProgressBar';

export function ClassCard({
  classItem,
  progress,
  onOpen,
}: {
  classItem: ClassItem;
  progress: ProgressState;
  onOpen: () => void;
}) {
  const completed = classItem.sessions.filter((session) =>
    progress.completed.includes(sessionKey(classItem.id, session.id))
  ).length;
  const percent =
    classItem.sessions.length > 0
      ? Math.round((completed / classItem.sessions.length) * 100)
      : 0;
  const minutes = Math.round(classTotalSeconds(classItem) / 60);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`مشاهده جلسات کلاس ${classItem.title}`}
      className={`tone-${classItem.tone} class-card group w-full text-right`}
    >
      <div className="class-card-media">
        <img src={classItem.cover} alt={`طرح جلد کلاس ${classItem.title}`} loading="lazy" />
        {classItem.handout ? (
          <span className="class-card-badge">
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            جزوهٔ آنلاین
          </span>
        ) : null}
      </div>

      <div className="class-card-body">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[16.5px] font-bold leading-8 text-[var(--ink)]">
              {classItem.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-[13px] leading-6 text-[var(--muted)]">
              {classItem.subtitle}
            </p>
          </div>
          <span className="class-card-arrow shrink-0">
            <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-4 space-y-2 text-[13px] leading-6 text-[var(--muted)]">
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--tone-accent)]" aria-hidden="true" />
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-semibold text-[var(--ink-2)]">
              {classItem.meetings.map((meeting, index) => (
                <span key={`${meeting.day}-${meeting.start}`} className="inline-flex items-center gap-2">
                  {index > 0 ? <span className="text-[var(--faint)]">·</span> : null}
                  {DAY_LABELS[meeting.day]} {formatTimeRange(meeting.start, meeting.end)}
                </span>
              ))}
            </span>
          </div>
          {classItem.instructor ? (
            <p className="inline-flex items-center gap-1.5 text-[12.5px]">
              <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
              {classItem.instructor}
            </p>
          ) : null}
        </div>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {toPersianDigits(classItem.sessions.length)} جلسه
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {toPersianDigits(minutes)} دقیقه
            </span>
            <span className="ms-auto font-medium text-[var(--muted)]">
              گروه {toPersianDigits(classItem.groupCode)}
            </span>
          </div>

          {completed > 0 ? (
            <div className="mt-3 flex items-center gap-3">
              <ProgressBar value={percent} className="flex-1" />
              <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--muted)]">
                <CheckCircle2 className="h-3 w-3 text-[var(--brand)]" aria-hidden="true" />
                {toPersianDigits(percent)}٪
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </button>
  );
}
