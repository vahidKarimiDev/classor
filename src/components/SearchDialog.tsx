import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  FileText,
  ListTodo,
  NotebookPen,
  NotebookText,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import { CLASSES } from '../data/classes';
import type { SearchEntry, SearchKind } from '../utils/search';
import { searchEntries, searchKindLabel } from '../utils/search';
import { formatClock, toPersianDigits } from '../utils/format';
import { shortScheduleText } from '../utils/schedule';

const resultIcons: Record<SearchKind, typeof BookOpen> = {
  class: BookOpen,
  session: PlayCircle,
  transcript: FileText,
  notes: NotebookPen,
  task: ListTodo,
  prep: ClipboardList,
  handout: NotebookText,
};

export function SearchDialog({
  open,
  onClose,
  onSelect,
  onOpenClass,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (entry: SearchEntry) => void;
  onOpenClass: (classId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchEntries(query), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="dialog-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="جستجو"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-panel">
        <div className="flex items-center gap-3 border-b border-[var(--rule)] px-4">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-14 min-w-0 flex-1 border-0 bg-transparent text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--faint)]"
            placeholder="جستجو در کلاس‌ها، متن ویدیو، نکات، تمرین‌ها و آماده‌سازی..."
            aria-label="عبارت جستجو"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="text-[12.5px] font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
            >
              پاک کردن
            </button>
          ) : null}
          <button type="button" onClick={onClose} className="icon-btn icon-btn-sm" aria-label="بستن جستجو">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[64vh] overflow-y-auto p-3 scrollbar-thin">
          {!query.trim() ? (
            <div className="p-2">
              <p className="mb-3 text-[12px] font-bold text-[var(--faint)]">کلاس‌های ترم</p>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {CLASSES.map((classItem) => (
                  <button
                    key={classItem.id}
                    type="button"
                    onClick={() => onOpenClass(classItem.id)}
                    className={`tone-${classItem.tone} flex items-center gap-3 rounded-xl border border-[var(--rule)] p-3 text-right transition hover:border-[var(--tone-line)] hover:bg-[var(--tone-soft)]`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--tone-soft)] text-[var(--tone-accent)]">
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-[var(--ink)]">
                        {classItem.title}
                      </span>
                      <span className="block truncate text-[12px] text-[var(--muted)]">
                        {shortScheduleText(classItem)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-5 text-[12.5px] leading-6 text-[var(--muted)]">
                می‌توانی نام کلاس، عنوان جلسه، یک جمله از متن ویدیو، نکتهٔ استاد یا تمرین جلسه را
                جستجو کنی.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--muted)]">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[var(--ink)]">چیزی پیدا نشد</p>
              <p className="mt-1 text-[13px] text-[var(--muted)]">
                عبارت کوتاه‌تری را امتحان کن یا نام کلاس را بنویس.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-2 pb-2">
                <p className="text-[12px] font-bold text-[var(--faint)]">
                  {toPersianDigits(results.length)} نتیجه
                </p>
                <p className="text-[12px] text-[var(--faint)]">برای رفتن کلیک کن</p>
              </div>
              <div className="space-y-1">
                {results.map((entry) => {
                  const Icon = resultIcons[entry.kind];
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onSelect(entry)}
                      className="dialog-result"
                    >
                      <span className="result-icon">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-[13.5px] font-bold text-[var(--ink)]">
                            {entry.title}
                          </span>
                          <span className="chip !px-2 !py-0 !text-[12px]">
                            {searchKindLabel(entry.kind)}
                          </span>
                          {entry.time !== undefined ? (
                            <span className="text-[12px] font-semibold text-[var(--brand)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
                              {formatClock(entry.time)}
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-6 text-[var(--muted)]">
                          {entry.context}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--rule)] bg-[var(--surface-2)] px-4 py-2.5 text-[12px] text-[var(--muted)]">
          <span className="inline-flex items-center gap-1">
            <kbd className="kbd">Esc</kbd>
            بستن
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="kbd">Ctrl K</kbd>
            جستجو
          </span>
        </div>
      </div>
    </div>
  );
}
