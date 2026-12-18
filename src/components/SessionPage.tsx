import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenText,
  CalendarDays,
  ClipboardList,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  Lightbulb,
  ListChecks,
  Printer,
  Video,
} from 'lucide-react';
import type { ClassItem, Resource, Session, SessionTab } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { sessionKey, taskKey } from '../utils/storage';
import {
  formatClock,
  formatDuration,
  formatFullDate,
  formatJalaliDate,
  formatTimeRange,
  toPersianDigits,
} from '../utils/format';
import { ContentBlocks } from './ContentBlocks';
import { NotesPanel } from './NotesPanel';
import { RichText } from './RichText';
import { TasksPanel } from './TasksPanel';
import { TranscriptPanel } from './TranscriptPanel';
import { VideoPlayer } from './VideoPlayer';

const resourceIcons: Record<Resource['kind'], typeof FileText> = {
  file: FileText,
  link: ExternalLink,
  code: Code2,
};

const sectionIds: Record<SessionTab, string> = {
  notes: 'session-notes',
  tasks: 'session-tasks',
  prep: 'session-prep',
  handout: 'session-handout',
  transcript: 'session-transcript',
};

function SectionHead({
  icon: Icon,
  title,
  hint,
}: {
  icon: typeof Lightbulb;
  title: string;
  hint?: string;
}) {
  return (
    <div className="session-section-head">
      <span className="session-section-icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <h2 className="session-section-title">{title}</h2>
        {hint ? <p className="session-section-hint">{hint}</p> : null}
      </div>
    </div>
  );
}

export function SessionPage({
  classItem,
  session,
  progress,
  initialTab,
  initialTime,
  taskDone,
  onOpenSession,
  onGoClass,
  onGoClasses,
  onSetWatched,
  onToggleTask,
}: {
  classItem: ClassItem;
  session: Session;
  progress: ProgressState;
  initialTab?: SessionTab;
  initialTime?: number;
  taskDone: string[];
  onOpenSession: (classId: string, sessionId: string) => void;
  onGoClass: () => void;
  onGoClasses: () => void;
  onSetWatched: (sessionId: string, watched: boolean) => void;
  onToggleTask: (index: number) => void;
}) {
  const [currentTime, setCurrentTime] = useState(initialTime ?? 0);
  const [selectedCueId, setSelectedCueId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isCompleted = progress.completed.includes(sessionKey(classItem.id, session.id));
  const canSeek = session.video?.type === 'file';
  const sessionIndex = classItem.sessions.findIndex((item) => item.id === session.id);
  const previousSession = sessionIndex > 0 ? classItem.sessions[sessionIndex - 1] : null;
  const nextSession =
    sessionIndex >= 0 && sessionIndex < classItem.sessions.length - 1
      ? classItem.sessions[sessionIndex + 1]
      : null;

  useEffect(() => {
    setSelectedCueId(null);
  }, [session.id]);

  useEffect(() => {
    if (!initialTab) return;
    const target = sectionIds[initialTab];
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialTab, session.id]);

  const handleSeek = (seconds: number, cueId?: string) => {
    setCurrentTime(seconds);
    if (cueId) setSelectedCueId(cueId);
    if (!canSeek) return;
    const element = videoRef.current;
    if (!element) return;
    const apply = () => {
      const limit =
        Number.isFinite(element.duration) && element.duration > 0
          ? Math.max(0, element.duration - 0.5)
          : seconds;
      try {
        element.currentTime = Math.min(seconds, limit);
        void element.play().catch(() => undefined);
      } catch {
        // ignore seek failures
      }
    };
    if (element.readyState >= 1) apply();
    else element.addEventListener('loadedmetadata', apply, { once: true });
  };

  return (
    <main id="main" className={`tone-${classItem.tone} pb-16`}>
      <article className="print-only print-sheet">
        <header>
          <p className="print-kicker">
            {classItem.title} · گروه {toPersianDigits(classItem.groupCode)}
          </p>
          <h1>
            جلسهٔ {toPersianDigits(session.number)}: {session.title}
          </h1>
          <p className="print-meta">
            {formatFullDate(session.date)} · {formatTimeRange(session.startTime, session.endTime)} ·{' '}
            {formatDuration(session.durationSeconds)}
            {classItem.instructor ? ` · استاد: ${classItem.instructor}` : ''}
          </p>
          <p>{session.summary}</p>
        </header>

        <section>
          <h2>نکات استاد</h2>
          <ol>
            {session.instructorNotes.map((item, index) => (
              <li key={`${item.title}-${index}`}>
                <strong>{item.title}:</strong> <RichText text={item.text} />
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>تمرین‌ها و تکالیف</h2>
          <ol>
            {session.tasks.map((item, index) => (
              <li key={`${item.title}-${index}`}>
                <strong>{item.title}</strong> ({item.kind}
                {item.due ? ` · مهلت: ${item.due}` : ''})<br />
                <RichText text={item.description ?? ''} />
              </li>
            ))}
          </ol>
        </section>

        {session.preparation.length > 0 ? (
          <section>
            <h2>برای جلسهٔ بعد آماده کن</h2>
            <ul>
              {session.preparation.map((item, index) => (
                <li key={index}>
                  <RichText text={item.text} />
                  {item.detail ? <> — {item.detail}</> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section>
          <h2>توضیحات کامل استاد</h2>
          <ContentBlocks blocks={session.handout} />
        </section>

        <section>
          <h2>متن کامل ویدیو</h2>
          {session.transcript.map((cue) => (
            <div key={cue.id} className="print-cue">
              <span className="print-time">{formatClock(cue.start)}</span>
              <p>
                <RichText text={cue.text} />
              </p>
              {cue.note ? <p className="print-note">یادداشت: {cue.note}</p> : null}
            </div>
          ))}
        </section>
      </article>

      <div className="no-print page-shell pt-6 sm:pt-8">
        <div className="session-reading">
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--muted)]"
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
            <button
              type="button"
              onClick={onGoClass}
              className="font-semibold text-[var(--ink-2)] hover:text-[var(--brand)]"
            >
              {classItem.title}
            </button>
            <span className="text-[var(--faint)]">/</span>
            <span>جلسهٔ {toPersianDigits(session.number)}</span>
          </nav>

          <header className="mt-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] text-[var(--muted)]">
                  <span className="font-semibold text-[var(--ink-2)]">
                    جلسهٔ {toPersianDigits(session.number)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatFullDate(session.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatTimeRange(session.startTime, session.endTime)}
                  </span>
                  {session.video?.isDemo ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--brand)]">
                      <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      ویدیوی نمونه
                    </span>
                  ) : !session.video ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--amber)]">
                      <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      از جلسه‌های بعدی
                    </span>
                  ) : null}
                </div>
                <h1 className="section-title mt-2 text-[var(--ink)]">{session.title}</h1>
                <p className="mt-2.5 text-[13.5px] leading-8 text-[var(--muted)]">
                  {session.summary}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSetWatched(session.id, !isCompleted)}
                  className={`quiet-btn ${isCompleted ? 'quiet-btn-active' : ''}`}
                  aria-pressed={isCompleted}
                >
                  {isCompleted ? (
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isCompleted ? 'دیده‌شده' : 'علامت دیده‌شده'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="quiet-btn"
                  aria-label="چاپ جزوهٔ جلسه"
                  title="چاپ جزوهٔ جلسه"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">چاپ</span>
                </button>
              </div>
            </div>
          </header>

          <div className="mt-5">
            <VideoPlayer
              key={session.id}
              video={session.video}
              title={session.title}
              classId={classItem.id}
              sessionId={session.id}
              durationSeconds={session.durationSeconds}
              videoRef={videoRef}
              initialTime={initialTime}
              onTimeUpdate={setCurrentTime}
              onEnded={() => {
                if (!isCompleted) onSetWatched(session.id, true);
              }}
            />
          </div>

          <nav className="session-nav mt-3" aria-label="جابه‌جایی بین جلسه‌ها">
            {previousSession ? (
              <button
                type="button"
                onClick={() => onOpenSession(classItem.id, previousSession.id)}
                className="session-nav-button"
              >
                <span className="session-nav-icon">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 text-right">
                  <span className="block text-[12.5px] font-semibold text-[var(--muted)]">
                    جلسهٔ قبل · {formatJalaliDate(previousSession.date)}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[14px] font-bold leading-6 text-[var(--ink)]">
                    {previousSession.title}
                  </span>
                </span>
              </button>
            ) : (
              <span className="hidden sm:block" />
            )}

            {nextSession ? (
              <button
                type="button"
                onClick={() => onOpenSession(classItem.id, nextSession.id)}
                className="session-nav-button session-nav-button-next"
              >
                <span className="min-w-0 text-left">
                  <span className="block text-[12.5px] font-semibold text-[var(--muted)]">
                    جلسهٔ بعد · {formatJalaliDate(nextSession.date)}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[14px] font-bold leading-6 text-[var(--ink)]">
                    {nextSession.title}
                  </span>
                </span>
                <span className="session-nav-icon">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            ) : (
              <span className="hidden sm:block" />
            )}
          </nav>

          <div className="session-flow mt-8">
            <section id="session-notes" className="session-section">
              <SectionHead
                icon={Lightbulb}
                title="استاد در این جلسه گفت"
                hint="نکته‌هایی که در کلاس روی آن‌ها تأکید شد."
              />
              <NotesPanel
                notes={session.instructorNotes}
                canSeek={Boolean(canSeek)}
                onSeek={(seconds) => handleSeek(seconds)}
              />
            </section>

            <section id="session-tasks" className="session-section">
              <SectionHead
                icon={ListChecks}
                title="این کارها را انجام بده"
                hint="قبل از جلسهٔ بعد انجام بده و هر مورد را که تمام شد علامت بزن."
              />
              <TasksPanel
                tasks={session.tasks}
                isDone={(index) => taskDone.includes(taskKey(classItem.id, session.id, index))}
                onToggle={onToggleTask}
              />
            </section>

            {session.preparation.length > 0 ? (
              <section id="session-prep" className="session-section">
                <SectionHead
                  icon={ClipboardList}
                  title="برای جلسهٔ بعد آماده کن"
                  hint="این‌ها را خلاصه کن و تا جلسهٔ بعد بیاور."
                />
                <div className="prep-note">
                  <ul className="prep-list">
                    {session.preparation.map((item, index) => (
                      <li key={index} className="prep-item">
                        <span className="prep-dot" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="prep-text">
                            <RichText text={item.text} />
                          </p>
                          {item.detail ? (
                            <p className="prep-detail">
                              <RichText text={item.detail} />
                            </p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ) : null}

            {session.handout.length > 0 ? (
              <section id="session-handout" className="session-section">
                <SectionHead
                  icon={BookOpenText}
                  title="توضیحات کامل استاد"
                  hint="خلاصهٔ مفاهیم، مثال‌ها و نکته‌های کلیدی این جلسه."
                />
                <ContentBlocks blocks={session.handout} />
              </section>
            ) : null}

            {session.transcript.length > 0 ? (
              <section id="session-transcript" className="session-section">
                <SectionHead
                  icon={FileText}
                  title="متن ویدیو"
                  hint={
                    canSeek
                      ? 'متن بخش‌بندی‌شدهٔ جلسه؛ برای پرش به هر لحظه روی آن بزن.'
                      : 'متن کامل و بخش‌بندی‌شدهٔ جلسه برای مطالعه و جستجو.'
                  }
                />
                <TranscriptPanel
                  cues={session.transcript}
                  currentTime={currentTime}
                  canSeek={Boolean(canSeek)}
                  selectedCueId={selectedCueId}
                  onSelectCue={handleSeek}
                />
              </section>
            ) : null}

            {session.resources && session.resources.length > 0 ? (
              <section className="session-section">
                <SectionHead icon={ExternalLink} title="منابع این جلسه" />
                <div className="resource-list">
                  {session.resources.map((resource) => {
                    const Icon = resourceIcons[resource.kind];
                    return (
                      <a
                        key={`${resource.label}-${resource.href}`}
                        href={resource.href}
                        target="_blank"
                        rel="noreferrer"
                        className="resource-link"
                      >
                        <Icon className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block text-[13.5px] font-semibold leading-6 text-[var(--ink-2)]">
                            {resource.label}
                          </span>
                          {resource.note ? (
                            <span className="mt-0.5 block text-[12.5px] leading-5 text-[var(--muted)]">
                              {resource.note}
                            </span>
                          ) : null}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
