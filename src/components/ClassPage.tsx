import {
  ArrowRight,
  BookOpenText,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Play,
  PlayCircle,
  UserRound,
} from 'lucide-react';
import type { ClassItem } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { sessionKey } from '../utils/storage';
import {
  formatJalaliDate,
  formatTimeRange,
  toPersianDigits,
} from '../utils/format';
import { DAY_LABELS } from '../utils/schedule';
import { ClassIcon } from './ClassIcon';

export function ClassPage({
  classItem,
  progress,
  onOpenSession,
  onGoClasses,
}: {
  classItem: ClassItem;
  progress: ProgressState;
  onOpenSession: (classId: string, sessionId: string) => void;
  onGoClasses: () => void;
}) {
  const completed = classItem.sessions.filter((session) =>
    progress.completed.includes(sessionKey(classItem.id, session.id))
  ).length;

  return (
    <main id="main" className={`tone-${classItem.tone} pb-16`}>
      <div className="page-shell pt-6 sm:pt-8">
        <div className="mx-auto max-w-[880px]">
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--muted)]"
          >
            <button
              type="button"
              onClick={onGoClasses}
              className="inline-flex items-center gap-1 hover:text-[var(--brand)]"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              همهٔ کلاس‌ها
            </button>
            <span className="text-[var(--faint)]">/</span>
            <span className="font-semibold text-[var(--ink-2)]">{classItem.title}</span>
          </nav>

          <header className="class-hero mt-5">
            <div className="class-hero-media">
              <img
                src={classItem.cover}
                alt={`طرح جلد کلاس ${classItem.title}`}
                loading="eager"
              />
            </div>

            <div className="class-hero-body">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="class-icon class-icon-sm">
                  <ClassIcon name={classItem.icon} className="h-4 w-4" />
                </span>
                <span className="eyebrow">
                  کلاس ترم · گروه {toPersianDigits(classItem.groupCode)}
                </span>
              </div>

              <h1 className="section-title mt-3 text-[var(--ink)]">{classItem.title}</h1>
              <p className="mt-2 text-[13.5px] leading-8 text-[var(--muted)]">
                {classItem.subtitle}
              </p>

              <dl className="class-facts">
                <div className="class-fact">
                  <PlayCircle className="class-fact-icon h-4 w-4" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt>جلسه‌ها</dt>
                    <dd>{toPersianDigits(classItem.sessions.length)} جلسه</dd>
                  </div>
                </div>

                {classItem.instructor ? (
                  <div className="class-fact">
                    <UserRound className="class-fact-icon h-4 w-4" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt>استاد</dt>
                      <dd>{classItem.instructor}</dd>
                    </div>
                  </div>
                ) : null}

                <div className="class-fact">
                  <CalendarDays className="class-fact-icon h-4 w-4" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt>زمان کلاس</dt>
                    <dd>
                      {classItem.meetings.map((meeting) => (
                        <span key={`${meeting.day}-${meeting.start}`} className="block">
                          {DAY_LABELS[meeting.day]} ·{' '}
                          {formatTimeRange(meeting.start, meeting.end)}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>

              </dl>

              {classItem.handout ? (
                <a
                  href={classItem.handout.href}
                  target="_blank"
                  rel="noreferrer"
                  className="class-handout-link mt-4"
                >
                  <BookOpenText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0">{classItem.handout.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </header>

          <section className="mt-8" aria-labelledby="sessions-title">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--rule)] pb-3">
              <div>
                <h2 id="sessions-title" className="text-[15px] font-extrabold text-[var(--ink)]">
                  جلسه‌ها
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-[var(--muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  هر جلسه: ویدیو، نکات استاد، تمرین‌ها و متن ویدیو
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--muted)] tabular-nums">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                {toPersianDigits(completed)} از {toPersianDigits(classItem.sessions.length)}{' '}
                دیده‌شده
              </span>
            </div>

            <ol className="session-rows">
              {classItem.sessions.map((session) => {
                const done = progress.completed.includes(sessionKey(classItem.id, session.id));
                return (
                  <li key={session.id}>
                    <button
                      type="button"
                      onClick={() => onOpenSession(classItem.id, session.id)}
                      className="session-row"
                    >
                      <span className="session-row-num" aria-hidden="true">
                        {toPersianDigits(session.number)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="session-row-title">{session.title}</span>
                          {done ? (
                            <span className="session-row-done">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              دیده‌شده
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-1 block text-[13px] leading-7 text-[var(--muted)]">
                          {session.summary}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[var(--muted)]">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                            {formatJalaliDate(session.date)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {formatTimeRange(session.startTime, session.endTime)}
                          </span>
                          {session.video?.isDemo ? (
                            <span className="font-semibold text-[var(--brand)]">ویدیوی نمونه</span>
                          ) : !session.video ? (
                            <span className="font-semibold text-[var(--amber)]">از جلسه‌های بعدی</span>
                          ) : null}
                        </span>
                      </span>
                      <span className="session-row-action" aria-hidden="true">
                        <Play className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </div>
    </main>
  );
}
