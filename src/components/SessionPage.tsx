import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  ListTodo,
  NotebookPen,
  NotebookText,
  Play,
  Printer,
  Video,
} from 'lucide-react';
import type { ClassItem, Resource, Session, SessionTab } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { sessionKey } from '../utils/storage';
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
import { ProgressBar } from './ProgressBar';
import { RichText } from './RichText';
import { TasksPanel } from './TasksPanel';
import { TranscriptPanel } from './TranscriptPanel';
import { VideoPlayer } from './VideoPlayer';

const resourceIcons: Record<Resource['kind'], typeof FileText> = {
  file: FileText,
  link: ExternalLink,
  code: Code2,
};

export function SessionPage({
  classItem,
  session,
  progress,
  initialTab,
  initialTime,
  onOpenSession,
  onGoClass,
  onGoClasses,
  onSetWatched,
  onTabChange,
}: {
  classItem: ClassItem;
  session: Session;
  progress: ProgressState;
  initialTab?: SessionTab;
  initialTime?: number;
  onOpenSession: (classId: string, sessionId: string) => void;
  onGoClass: () => void;
  onGoClasses: () => void;
  onSetWatched: (sessionId: string, watched: boolean) => void;
  onTabChange: (tab: SessionTab) => void;
}) {
  const [activeTab, setActiveTab] = useState<SessionTab>(initialTab ?? 'transcript');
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
  const completedCount = classItem.sessions.filter((item) =>
    progress.completed.includes(sessionKey(classItem.id, item.id))
  ).length;
  const percent =
    classItem.sessions.length > 0
      ? Math.round((completedCount / classItem.sessions.length) * 100)
      : 0;

  useEffect(() => {
    setActiveTab(initialTab ?? 'transcript');
    setSelectedCueId(null);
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

  const tabs: Array<{
    id: SessionTab;
    label: string;
    icon: typeof FileText;
    count: number;
  }> = [
    { id: 'transcript', label: 'متن ویدیو', icon: FileText, count: session.transcript.length },
    { id: 'notes', label: 'نکات استاد', icon: NotebookPen, count: session.instructorNotes.length },
    { id: 'tasks', label: 'تمرین‌ها', icon: ListTodo, count: session.tasks.length },
    { id: 'handout', label: 'جزوهٔ جلسه', icon: NotebookText, count: session.handout.length },
  ];

  return (
    <main id="main" className={`tone-${classItem.tone} pb-10`}>
      <article className="print-only print-sheet">
        <header>
          <p className="print-kicker">{classItem.title} · گروه {toPersianDigits(classItem.groupCode)}</p>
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

        <section>
          <h2>جزوهٔ جلسه</h2>
          <ContentBlocks blocks={session.handout} />
        </section>
      </article>

      <div className="no-print page-shell pt-6 sm:pt-8">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--muted)]">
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

        <header className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="chip chip-tone">{classItem.title}</span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--muted)]">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {formatFullDate(session.date)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--muted)]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatTimeRange(session.startTime, session.endTime)}
              </span>
              {session.video?.isDemo ? (
                <span className="chip chip-brand">
                  <Video className="h-3 w-3" aria-hidden="true" />
                  ویدیوی نمونه
                </span>
              ) : !session.video ? (
                <span className="chip chip-amber">
                  <Video className="h-3 w-3" aria-hidden="true" />
                  از جلسه‌های بعدی
                </span>
              ) : null}
            </div>
            <h1 className="section-title mt-3 text-[var(--ink)]">
              جلسهٔ {toPersianDigits(session.number)}: {session.title}
            </h1>
            <p className="mt-2.5 max-w-3xl text-[13.5px] leading-8 text-[var(--muted)]">
              {session.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSetWatched(session.id, !isCompleted)}
              className={isCompleted ? 'btn btn-outline' : 'btn btn-primary'}
              aria-pressed={isCompleted}
            >
              {isCompleted ? (
                <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Bookmark className="h-4 w-4" aria-hidden="true" />
              )}
              {isCompleted ? 'دیده‌شده' : 'علامت دیده‌شده'}
            </button>
            <button type="button" onClick={() => window.print()} className="btn btn-outline">
              <Printer className="h-4 w-4" aria-hidden="true" />
              چاپ جزوه
            </button>
          </div>
        </header>

        <div className="mt-6">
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
      </div>

      <div className="no-print page-shell mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_310px]">
        <div className="min-w-0">
          <div className="tab-list" role="tablist" aria-label="محتوای جلسه">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`session-panel-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  onTabChange(tab.id);
                }}
                className={`tab-button ${activeTab === tab.id ? 'tab-button-active' : ''}`}
              >
                <tab.icon className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                <span>{tab.label}</span>
                <span className="tab-count">{toPersianDigits(tab.count)}</span>
              </button>
            ))}
          </div>

          <section
            id={`session-panel-${activeTab}`}
            role="tabpanel"
            className="card mt-3 p-4 sm:p-5 md:p-7"
          >
            {activeTab === 'transcript' ? (
              <TranscriptPanel
                cues={session.transcript}
                currentTime={currentTime}
                canSeek={Boolean(canSeek)}
                selectedCueId={selectedCueId}
                onSelectCue={handleSeek}
              />
            ) : null}

            {activeTab === 'notes' ? (
              <NotesPanel
                notes={session.instructorNotes}
                canSeek={Boolean(canSeek)}
                instructor={classItem.instructor}
                onSeek={(seconds) => handleSeek(seconds)}
              />
            ) : null}

            {activeTab === 'tasks' ? <TasksPanel tasks={session.tasks} /> : null}

            {activeTab === 'handout' ? (
              <div>
                <div className="mb-5 flex items-start gap-3 border-b border-[var(--rule)] pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                    <NotebookText className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[15px] font-bold text-[var(--ink)]">جزوهٔ جلسه</h2>
                    <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">
                      خلاصهٔ مفاهیم، مثال‌ها و نکته‌هایی که برای مرور سریع به آن‌ها نیاز داری.
                    </p>
                  </div>
                </div>
                <ContentBlocks blocks={session.handout} />
              </div>
            ) : null}
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card p-4 lg:sticky lg:top-[84px]">
            <div className="flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                onClick={onGoClass}
                className="truncate text-[13.5px] font-bold text-[var(--ink)] hover:text-[var(--brand)]"
              >
                مشاهده جلسات · {classItem.title}
              </button>
              <span className="shrink-0 text-[12.5px] text-[var(--muted)]">
                {toPersianDigits(completedCount)}/{toPersianDigits(classItem.sessions.length)}
              </span>
            </div>
            <div className="mt-2 px-1">
              <ProgressBar value={percent} />
            </div>
            <div className="mt-3 max-h-[42vh] space-y-0.5 overflow-y-auto scrollbar-thin">
              {classItem.sessions.map((item) => {
                const active = item.id === session.id;
                const done = progress.completed.includes(sessionKey(classItem.id, item.id));
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenSession(classItem.id, item.id)}
                    className={`sidebar-session ${active ? 'sidebar-session-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[12.5px] font-bold text-[var(--tone-accent)]">
                      {toPersianDigits(item.number)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-semibold leading-6 text-[var(--ink-2)]">
                        {item.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-[12px] leading-5 text-[var(--muted)]">
                        {done ? (
                          <CheckCircle2 className="h-3 w-3 text-[var(--brand)]" aria-hidden="true" />
                        ) : (
                          <Play className="h-3 w-3" aria-hidden="true" />
                        )}
                        {formatJalaliDate(item.date)} · {done ? 'دیده‌شده' : 'شروع نشده'}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {session.resources && session.resources.length > 0 ? (
            <div className="card p-4">
              <h2 className="px-1 text-[14px] font-bold text-[var(--ink)]">منابع این جلسه</h2>
              <div className="mt-2 space-y-1">
                {session.resources.map((resource) => {
                  const Icon = resourceIcons[resource.kind];
                  return (
                    <a
                      key={`${resource.label}-${resource.href}`}
                      href={resource.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-2.5 rounded-xl px-2 py-2.5 text-right transition hover:bg-[var(--surface-2)]"
                    >
                      <Icon className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" aria-hidden="true" />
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
            </div>
          ) : null}
        </aside>
      </div>
    </main>
  );
}
