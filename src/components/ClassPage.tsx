import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  ListChecks,
  ListTodo,
  Play,
  UserRound,
  Users,
  Video,
} from 'lucide-react';
import type { ClassItem } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { sessionKey } from '../utils/storage';
import { classTotalSeconds } from '../data/classes';
import {
  formatJalaliDate,
  formatTimeRange,
  toPersianDigits,
} from '../utils/format';
import { DAY_LABELS } from '../utils/schedule';
import { ClassIcon } from './ClassIcon';
import { ProgressBar } from './ProgressBar';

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
  const percent =
    classItem.sessions.length > 0
      ? Math.round((completed / classItem.sessions.length) * 100)
      : 0;
  const nextSession =
    classItem.sessions.find(
      (session) => !progress.completed.includes(sessionKey(classItem.id, session.id))
    ) ?? classItem.sessions[0];
  const totalMinutes = Math.round(classTotalSeconds(classItem) / 60);

  return (
    <main id="main" className={`tone-${classItem.tone} pb-10`}>
      <div className="page-shell pt-6 sm:pt-8">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--muted)]">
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

        <section className="featured-panel mt-4 p-5 sm:p-7 md:p-9">
          <div className="grid gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="class-icon">
                  <ClassIcon name={classItem.icon} className="h-5 w-5" />
                </span>
                {classItem.tags.map((tag) => (
                  <span key={tag} className="chip chip-tone">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="section-title mt-4 text-[var(--ink)]">{classItem.title}</h1>
              <p className="mt-2.5 text-[14.5px] font-semibold leading-8 text-[var(--ink-2)]">
                {classItem.subtitle}
              </p>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-8 text-[var(--muted)]">
                {classItem.longDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {nextSession ? (
                  <button
                    type="button"
                    onClick={() => onOpenSession(classItem.id, nextSession.id)}
                    className="btn btn-primary"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    {completed === 0
                      ? 'مشاهده جلسات'
                      : completed === classItem.sessions.length
                        ? 'مرور جلسات'
                        : 'ادامهٔ جلسات'}
                  </button>
                ) : null}
                {classItem.handout ? (
                  <a
                    href={classItem.handout.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    جزوهٔ آنلاین درس
                  </a>
                ) : null}
                <button type="button" onClick={onGoClasses} className="btn btn-ghost">
                  کلاس‌های دیگر
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="class-cover-frame">
              <img src={classItem.cover} alt={`طرح جلد کلاس ${classItem.title}`} />
            </div>
          </div>
        </section>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="fact-card">
            <span className="fact-icon">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="fact-label">زمان برگزاری</p>
              {classItem.meetings.map((meeting) => (
                <p key={`${meeting.day}-${meeting.start}`} className="fact-value">
                  {DAY_LABELS[meeting.day]} · {formatTimeRange(meeting.start, meeting.end)}
                </p>
              ))}
            </div>
          </div>
          <div className="fact-card">
            <span className="fact-icon">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="fact-label">گروه درسی</p>
              <p className="fact-value">{toPersianDigits(classItem.groupCode)}</p>
            </div>
          </div>
          <div className="fact-card">
            <span className="fact-icon">
              {classItem.instructor ? (
                <UserRound className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Clock className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="fact-label">{classItem.instructor ? 'استاد درس' : 'مدت مجموع'}</p>
              <p className="fact-value">
                {classItem.instructor
                  ? classItem.instructor
                  : `${toPersianDigits(totalMinutes)} دقیقه`}
              </p>
            </div>
          </div>
        </div>

        {classItem.handout ? (
          <div className="handout-strip mt-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[var(--ink)]">{classItem.handout.label}</p>
                {classItem.handout.note ? (
                  <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">
                    {classItem.handout.note}
                  </p>
                ) : null}
              </div>
            </div>
            <a
              href={classItem.handout.href}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm shrink-0"
            >
              مشاهدهٔ جزوه
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>

      <div className="page-shell mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[var(--ink)]">جلسه‌های کلاس</h2>
              <p className="mt-1 text-[12.5px] text-[var(--muted)]">
                هر جلسه با تاریخ برگزاری، ویدیو، متن کامل، نکات استاد و تمرین‌ها.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--muted)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                {toPersianDigits(completed)} از {toPersianDigits(classItem.sessions.length)} دیده‌شده
              </span>
              <div className="w-24">
                <ProgressBar value={percent} />
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {classItem.sessions.map((session) => {
              const done = progress.completed.includes(sessionKey(classItem.id, session.id));
              const hasVideo = Boolean(session.video);
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onOpenSession(classItem.id, session.id)}
                  className="session-item w-full text-right"
                >
                  <span className="session-number">{toPersianDigits(session.number)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[14.5px] font-bold leading-7 text-[var(--ink)]">
                        {session.title}
                      </span>
                      {done ? (
                        <span className="chip chip-brand !px-2.5 !py-0">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          دیده‌شده
                        </span>
                      ) : null}
                      {session.video?.isDemo ? (
                        <span className="chip chip-brand !px-2.5 !py-0">
                          <Video className="h-3 w-3" aria-hidden="true" />
                          ویدیوی نمونه
                        </span>
                      ) : !hasVideo ? (
                        <span className="chip chip-amber !px-2.5 !py-0">
                          <Video className="h-3 w-3" aria-hidden="true" />
                          از جلسه‌های بعدی
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-7 text-[var(--muted)]">
                      {session.summary}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-2)]">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatJalaliDate(session.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatTimeRange(session.startTime, session.endTime)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        {toPersianDigits(session.transcript.length)} بخش متن
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                        {toPersianDigits(session.instructorNotes.length)} نکته
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ListTodo className="h-3.5 w-3.5" aria-hidden="true" />
                        {toPersianDigits(session.tasks.length)} تمرین
                      </span>
                    </span>
                  </span>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tone-soft)] text-[var(--tone-accent)]">
                    <Play className="ms-0.5 h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="text-[14.5px] font-bold text-[var(--ink)]">این کلاس برای چه کسی است؟</h2>
            <p className="mt-2.5 text-[13px] leading-7 text-[var(--muted)]">{classItem.audience}</p>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--tone-soft)] p-3 text-[12.5px] leading-6 text-[var(--tone-accent)]">
              <Users className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{classItem.sourceLabel}</span>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="text-[14.5px] font-bold text-[var(--ink)]">پیش‌نیازها</h2>
            <ul className="mt-3 space-y-2.5">
              {classItem.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] leading-6 text-[var(--ink-2)]">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
