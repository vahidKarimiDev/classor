import {
  ArrowLeft,
  ArrowUpLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  ListTodo,
  NotebookPen,
  Play,
  Send,
  Sparkles,
  UserRound,
  Video,
} from 'lucide-react';
import { CLASSES, SITE_STATS, getClassById, getSession } from '../data/classes';
import { site } from '../data/site';
import { sessionKey } from '../utils/storage';
import type { ProgressState } from '../utils/storage';
import { toPersianDigits } from '../utils/format';
import { shortScheduleText } from '../utils/schedule';
import { ClassCard } from './ClassCard';
import { ClassIcon } from './ClassIcon';
import { ProgressBar } from './ProgressBar';

export function HomePage({
  progress,
  onOpenClass,
  onOpenSession,
  onGoClasses,
  onGoAbout,
}: {
  progress: ProgressState;
  onOpenClass: (classId: string) => void;
  onOpenSession: (classId: string, sessionId: string) => void;
  onGoClasses: () => void;
  onGoAbout: () => void;
}) {
  const featured = CLASSES.find((item) => item.id === 'computer-fundamentals') ?? CLASSES[0];
  const lastClass = progress.last ? getClassById(progress.last.classId) : null;
  const lastSession =
    lastClass && progress.last ? getSession(lastClass, progress.last.sessionId) : null;
  const firstFeaturedSession = featured.sessions[0];
  const featuredCompleted = featured.sessions.filter((session) =>
    progress.completed.includes(sessionKey(featured.id, session.id))
  ).length;
  const totalHours = Math.round(SITE_STATS.durationSeconds / 3600);

  const learningSteps = [
    {
      icon: Video,
      title: 'ویدیو را ببین',
      text: 'پخش‌کنندهٔ تمیز و بدون شلوغی؛ محل تماشا را یادش می‌ماند تا از همان‌جا ادامه بدهی.',
    },
    {
      icon: FileText,
      title: 'متن را دنبال کن',
      text: 'متن کامل هر جلسه با زمان دقیق؛ روی هر بخش کلیک کن تا ویدیو به همان لحظه برود.',
    },
    {
      icon: NotebookPen,
      title: 'نکات استاد را مرور کن',
      text: 'نکته‌هایی که در کلاس بیشتر روی آن‌ها تأکید شد، جداگانه و کوتاه آماده‌اند.',
    },
    {
      icon: ListTodo,
      title: 'تمرین‌ها را انجام بده',
      text: 'تکالیف و تمرین‌های هر جلسه با نوع و مهلت مشخص کنار هم قرار گرفته‌اند.',
    },
  ];

  const waysToHelp = [
    { icon: Sparkles, label: 'توسعه و ایده برای بهتر شدن سایت' },
    { icon: Video, label: 'ضبط کلاس‌ها با نرم‌افزار ضبط خودکار' },
    { icon: NotebookPen, label: 'ارسال ویدیو، جزوه یا خلاصه با نام خودت' },
  ];

  return (
    <main id="main">
      <section className="hero-section">
        <div className="page-shell hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">آرشیو کلاس‌های آنلاین</span>
            <h1 className="hero-title mt-4 text-[var(--ink)]">
              ویدیو کلاس‌های آنلاین
              <br />
              <em>دانشگاه آزاد اسلامی</em>
            </h1>
            <p className="mt-5 max-w-xl text-[14.5px] leading-[2.05] text-[var(--muted)]">
              کلاس‌های آنلاین خودم را که در آن‌ها حضور دارم این‌جا ذخیره می‌کنم؛ چون سایت
              دانشگاه برای کلاس‌های مجازی مشکل دارد و جلسه‌ها را نگه نمی‌دارد. جزوه‌ها، نکته‌ها و
              تمرین‌هایی را هم که استاد می‌دهد کنار هر جلسه می‌گذارم تا اگر کسی مطلب را نفهمید،
              راحت‌تر متوجه شود.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={onGoClasses} className="btn btn-primary btn-lg">
                دیدن کلاس‌ها
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {lastClass && lastSession ? (
                <button
                  type="button"
                  onClick={() => onOpenSession(lastClass.id, lastSession.id)}
                  className="btn btn-outline btn-lg"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  ادامهٔ یادگیری
                </button>
              ) : firstFeaturedSession ? (
                <button
                  type="button"
                  onClick={() => onOpenSession(featured.id, firstFeaturedSession.id)}
                  className="btn btn-outline btn-lg"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  شروع با مبانی کامپیوتر
                </button>
              ) : null}
            </div>

            <div className="hero-stats mt-8">
              <div>
                <span className="hero-stat-value">{toPersianDigits(SITE_STATS.classes)}</span>
                <span className="hero-stat-label">کلاس</span>
              </div>
              <div>
                <span className="hero-stat-value">{toPersianDigits(SITE_STATS.sessions)}</span>
                <span className="hero-stat-label">جلسه</span>
              </div>
              <div>
                <span className="hero-stat-value">{toPersianDigits(totalHours)}</span>
                <span className="hero-stat-label">ساعت کلاس</span>
              </div>
              <div>
                <span className="hero-stat-value">{toPersianDigits(SITE_STATS.tasks)}</span>
                <span className="hero-stat-label">تمرین</span>
              </div>
            </div>
          </div>

          <div className="hero-side">
            <div
              className="hero-visual"
              role="img"
              aria-label="پیش‌نمایش پخش‌کنندهٔ ویدیوی کلاس همراه با متن هم‌زمان"
            >
              <div className="hero-visual-glow" aria-hidden="true" />
              <div className="mock-player" aria-hidden="true">
                <div className="mock-player-grid" />
                <div className="mock-cover">
                  <div className="mock-top">
                    <span className="mock-kicker">
                      <span className="mock-live-dot" />
                      ویدیو کلاس · جلسهٔ ۱
                    </span>
                    <span className="mock-course">مبانی کامپیوتر و برنامه‌سازی</span>
                  </div>

                  <div className="mock-center">
                    <span className="mock-play">
                      <Play className="ms-1 h-6 w-6" />
                    </span>
                  </div>

                  <div className="mock-bottom">
                    <div className="mock-progress">
                      <span style={{ width: '38%' }} />
                    </div>
                    <div className="mock-meta">
                      <span>۱۲:۳۴ / ۲۹:۱۶</span>
                      <span className="mock-meta-dot" />
                      <span>گوگل‌درایو</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mock-transcript" aria-hidden="true">
                <div className="mock-transcript-head">
                  <span className="mock-transcript-icon">
                    <FileText className="h-3.5 w-3.5" />
                  </span>
                  <span>متن هم‌زمان</span>
                  <span className="mock-transcript-time">۱۲:۳۴</span>
                </div>
                <div className="mock-transcript-lines">
                  <span className="mock-line mock-line-active" style={{ width: '94%' }} />
                  <span className="mock-line" style={{ width: '76%' }} />
                  <span className="mock-line" style={{ width: '88%' }} />
                  <span className="mock-line" style={{ width: '58%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell pb-12 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">کلاس‌های ترم</span>
            <h2 className="section-title mt-2">از کجا شروع کنیم؟</h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-7 text-[var(--muted)]">
              {toPersianDigits(CLASSES.length)} کلاس آنلاین با {toPersianDigits(SITE_STATS.sessions)}{' '}
              جلسه؛ هر کدام با ویدیو، متن، نکات استاد و تمرین‌های خودش.
            </p>
          </div>
          <button type="button" onClick={onGoClasses} className="btn btn-outline btn-sm">
            دیدن همه
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CLASSES.map((classItem) => (
            <ClassCard
              key={classItem.id}
              classItem={classItem}
              progress={progress}
              onOpen={() => onOpenClass(classItem.id)}
            />
          ))}
        </div>
      </section>

      <section className="page-shell pb-14">
        <div className={`tone-${featured.tone} featured-panel p-5 sm:p-7 md:p-9`}>
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-10">
            <div className="min-w-0">
              <span className="eyebrow">کلاس ویژه · با جزوهٔ آنلاین</span>
              <div className="mt-3 flex items-start gap-3">
                <span className="class-icon shrink-0">
                  <ClassIcon name={featured.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="section-title">{featured.title}</h2>
                  {featured.instructor ? (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--tone-accent)]">
                      <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                      تدریس: {featured.instructor}
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-[13.5px] leading-8 text-[var(--muted)]">
                {featured.longDescription}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--tone-line)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] p-5 sm:p-6">
              <dl className="space-y-2.5 text-[13px]">
                <div className="flex items-start justify-between gap-4">
                  <dt className="shrink-0 text-[var(--muted)]">زمان کلاس</dt>
                  <dd className="text-left font-semibold leading-6 text-[var(--ink)]">
                    {shortScheduleText(featured)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[var(--muted)]">گروه درسی</dt>
                  <dd className="font-bold text-[var(--ink)]">
                    {toPersianDigits(featured.groupCode)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[var(--muted)]">جلسه‌ها</dt>
                  <dd className="font-bold text-[var(--ink)]">
                    {toPersianDigits(featured.sessions.length)} جلسه با متن، نکته و تمرین
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[var(--muted)]">ویدیوی نمونه</dt>
                  <dd className="inline-flex items-center gap-1.5 font-bold text-[var(--brand)]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    آمادهٔ پخش
                  </dd>
                </div>
              </dl>

              {featuredCompleted > 0 ? (
                <div className="mt-4 border-t border-[var(--rule)] pt-3">
                  <div className="mb-1.5 flex items-center justify-between text-[12px] text-[var(--muted)]">
                    <span>پیشرفت تو در این کلاس</span>
                    <span className="font-semibold">
                      {toPersianDigits(featuredCompleted)} از{' '}
                      {toPersianDigits(featured.sessions.length)}
                    </span>
                  </div>
                  <ProgressBar
                    value={Math.round((featuredCompleted / featured.sessions.length) * 100)}
                  />
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenClass(featured.id)}
                  className="btn btn-primary"
                >
                  مشاهده جلسات
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                {featured.handout ? (
                  <a
                    href={featured.handout.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    جزوهٔ آنلاین درس
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell pb-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow">تجربهٔ هر جلسه</span>
            <h2 className="section-title mt-2">یک جلسه، چهار لایهٔ یادگیری</h2>
          </div>
          <button type="button" onClick={onGoAbout} className="btn btn-ghost btn-sm">
            دربارهٔ کلاسور
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {learningSteps.map((step) => (
            <div key={step.title} className="step-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                <step.icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 text-[15px] font-bold text-[var(--ink)]">{step.title}</h3>
              <p className="mt-1.5 text-[13px] leading-7 text-[var(--muted)]">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-10">
        <div className="contribution-cta">
          <div className="min-w-0 max-w-2xl">
            <span className="eyebrow">مشارکت در کلاسور</span>
            <h2 className="section-title mt-2 text-[var(--ink)]">جای شما خالی است</h2>
            <p className="mt-2.5 text-[13.5px] leading-8 text-[var(--muted)]">
              کلاسور یک پروژهٔ شخصی است، اما قرار نیست تنها بماند. اگر ایده‌ای برای بهتر شدن سایت
              داری، می‌توانی در توسعه کمک کنی، یا ویدیو، جزوه و خلاصه‌ای از کلاس‌ها بفرستی تا با نام
              خودت در همین‌جا قرار بگیرد.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {waysToHelp.map((item) => (
                <span key={item.label} className="contribution-option">
                  <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="flex w-full flex-wrap gap-2.5 sm:w-auto sm:shrink-0">
            <a
              href={site.developer.telegram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              پیام در تلگرام
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onGoAbout} className="btn btn-outline">
              دربارهٔ پروژه و مشارکت
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
