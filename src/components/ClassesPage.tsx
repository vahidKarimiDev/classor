import { useMemo, useState } from 'react';
import { CalendarDays, Search } from 'lucide-react';
import { CLASSES, SITE_STATS } from '../data/classes';
import type { WeekDay } from '../types/content';
import type { ProgressState } from '../utils/storage';
import { normalizeText, toPersianDigits } from '../utils/format';
import { DAY_LABELS, WEEK_DAYS } from '../utils/schedule';
import { ClassCard } from './ClassCard';

const dayFilters: Array<WeekDay | 'all'> = ['all', ...WEEK_DAYS];

export function ClassesPage({
  progress,
  onOpenClass,
}: {
  progress: ProgressState;
  onOpenClass: (classId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [day, setDay] = useState<WeekDay | 'all'>('all');

  const filtered = useMemo(() => {
    const normalized = normalizeText(query);
    return CLASSES.filter((classItem) => {
      if (day !== 'all' && !classItem.meetings.some((meeting) => meeting.day === day)) return false;
      if (!normalized) return true;
      return normalizeText(
        `${classItem.title} ${classItem.subtitle} ${classItem.description} ${
          classItem.instructor ?? ''
        } ${classItem.groupCode} ${classItem.tags.join(' ')}`
      ).includes(normalized);
    });
  }, [day, query]);

  return (
    <main id="main" className="pb-8">
      <section className="page-shell pt-9 sm:pt-12">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">کلاس‌های ترم</span>
            <h1 className="section-title mt-3 text-[var(--ink)]">همهٔ کلاس‌ها</h1>
            <p className="mt-3 text-[14px] leading-8 text-[var(--muted)]">
              {toPersianDigits(SITE_STATS.classes)} کلاس آنلاین از دانشگاه آزاد اسلامی، با{' '}
              {toPersianDigits(SITE_STATS.sessions)} جلسه، متن کامل ویدیو، نکات استاد و تمرین‌ها.
              کلاس‌ها را بر اساس روز هفته پیدا کن یا نام درس را جستجو کن.
            </p>
          </div>
          <div className="hero-stats shrink-0">
            <div>
              <span className="hero-stat-value">{toPersianDigits(SITE_STATS.classes)}</span>
              <span className="hero-stat-label">کلاس</span>
            </div>
            <div>
              <span className="hero-stat-value">{toPersianDigits(SITE_STATS.sessions)}</span>
              <span className="hero-stat-label">جلسه</span>
            </div>
            <div>
              <span className="hero-stat-value">{toPersianDigits(SITE_STATS.tasks)}</span>
              <span className="hero-stat-label">تمرین</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell mt-7">
        <div className="card flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--faint)]"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="input pr-9"
              placeholder="جستجوی نام درس یا استاد..."
              aria-label="جستجو در کلاس‌ها"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--muted)]">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              روز:
            </span>
            {dayFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDay(item)}
                className={day === item ? 'chip chip-brand' : 'chip hover:border-[var(--rule-strong)]'}
                aria-pressed={day === item}
              >
                {item === 'all' ? 'همه' : DAY_LABELS[item]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell mt-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-[12.5px] text-[var(--muted)]">
            {toPersianDigits(filtered.length)} کلاس نمایش داده می‌شود
          </p>
          {(query || day !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDay('all');
              }}
              className="text-[12.5px] font-bold text-[var(--brand)] hover:underline"
            >
              پاک کردن فیلترها
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((classItem) => (
              <ClassCard
                key={classItem.id}
                classItem={classItem}
                progress={progress}
                onOpen={() => onOpenClass(classItem.id)}
              />
            ))}
          </div>
        ) : (
          <div className="card px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--muted)]">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm font-bold text-[var(--ink)]">کلاسی پیدا نشد</p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">
              عبارت دیگری را امتحان کن یا فیلتر روز را بردار.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
