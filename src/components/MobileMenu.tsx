import { BookOpen, Home, Info, Search, Send, X } from 'lucide-react';
import type { ClassItem } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { sessionKey } from '../utils/storage';
import type { Route } from '../types/navigation';
import { site } from '../data/site';
import { toPersianDigits } from '../utils/format';
import { shortScheduleText } from '../utils/schedule';
import { ClassIcon } from './ClassIcon';

export function MobileMenu({
  classes,
  route,
  progress,
  onClose,
  onGoHome,
  onGoClasses,
  onGoAbout,
  onOpenClass,
  onOpenSearch,
}: {
  classes: ClassItem[];
  route: Route;
  progress: ProgressState;
  onClose: () => void;
  onGoHome: () => void;
  onGoClasses: () => void;
  onGoAbout: () => void;
  onOpenClass: (id: string) => void;
  onOpenSearch: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="منوی اصلی">
      <button
        type="button"
        className="absolute inset-0 bg-black/45 backdrop-blur-sm"
        onClick={onClose}
        aria-label="بستن منو"
      />
      <aside className="absolute inset-y-0 right-0 flex w-[min(370px,92vw)] flex-col overflow-y-auto border-l border-[var(--rule)] bg-[var(--surface)] p-4 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="brand-mark h-9 w-9 shrink-0 rounded-[10px]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-[var(--ink)]">{site.name}</p>
              <p className="truncate text-[12px] text-[var(--muted)]">
                ویدیو کلاس‌های آنلاین دانشگاه آزاد اسلامی
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="بستن منو">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenSearch}
          className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--rule)] bg-[var(--surface-2)] px-3 py-2.5 text-right text-[13px] text-[var(--muted)]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          جستجو در کلاس‌ها، متن و نکات
        </button>

        <nav aria-label="ناوبری موبایل" className="mt-4 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={onGoHome}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2.5 text-[12px] font-semibold ${
              route.view === 'home'
                ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            خانه
          </button>
          <button
            type="button"
            onClick={onGoClasses}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2.5 text-[12px] font-semibold ${
              route.view === 'classes' || route.view === 'class' || route.view === 'session'
                ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            کلاس‌ها
          </button>
          <button
            type="button"
            onClick={onGoAbout}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2.5 text-[12px] font-semibold ${
              route.view === 'about'
                ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            <Info className="h-4 w-4" aria-hidden="true" />
            درباره
          </button>
        </nav>

        <div className="mt-5 border-t border-[var(--rule)] pt-4">
          <p className="mb-2 px-1 text-[12px] font-bold text-[var(--faint)]">کلاس‌های ترم</p>
          <div className="space-y-1">
            {classes.map((classItem) => {
              const completed = classItem.sessions.filter((session) =>
                progress.completed.includes(sessionKey(classItem.id, session.id))
              ).length;
              const active =
                (route.view === 'class' || route.view === 'session') &&
                route.classId === classItem.id;
              return (
                <button
                  key={classItem.id}
                  type="button"
                  onClick={() => onOpenClass(classItem.id)}
                  className={`tone-${classItem.tone} flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-right ${
                    active ? 'bg-[var(--tone-soft)]' : 'hover:bg-[var(--surface-2)]'
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--tone-soft)] text-[var(--tone-accent)]">
                    <ClassIcon name={classItem.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-bold text-[var(--ink)]">
                      {classItem.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-[var(--muted)]">
                      {shortScheduleText(classItem)} · {toPersianDigits(completed)} از{' '}
                      {toPersianDigits(classItem.sessions.length)} جلسه
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto pt-6">
          <div className="rounded-2xl border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
            <p className="text-[13.5px] font-bold text-[var(--ink)]">مشارکت در کلاسور</p>
            <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">
              برای همکاری در توسعه، ضبط کلاس‌ها یا ارسال ویدیو و جزوه پیام بدهید.
            </p>
            <a
              href={site.developer.telegram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm mt-3 w-full"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              پیام در تلگرام
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
