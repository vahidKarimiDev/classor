import { CalendarClock, CheckSquare, ListTodo } from 'lucide-react';
import type { SessionTask, TaskKind } from '../types/content';
import { toPersianDigits } from '../utils/format';
import { RichText } from './RichText';

const kindStyles: Record<TaskKind, string> = {
  تمرین: 'chip chip-blue',
  پروژه: 'chip chip-brand',
  مطالعه: 'chip chip-tone',
  تحقیق: 'chip chip-amber',
};

export function TasksPanel({ tasks }: { tasks: SessionTask[] }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
          <ListTodo className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-[15px] font-bold text-[var(--ink)]">تمرین‌ها و تکالیف جلسه</h2>
          <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">
            {toPersianDigits(tasks.length)} مورد برای تمرین و تثبیت مطالب؛ قبل از جلسهٔ بعد انجام بده
            و اگر سؤالی داشتی یادداشت کن.
          </p>
        </div>
      </div>

      {tasks.length > 0 ? (
        <div className="mt-5 grid gap-3">
          {tasks.map((item, index) => (
            <article key={`${item.title}-${index}`} className="task-card">
              <span className="task-check" aria-hidden="true">
                <CheckSquare className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`${kindStyles[item.kind]} !px-2.5 !py-0.5 !text-[12px]`}>
                    {item.kind}
                  </span>
                  {item.due ? (
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--muted)]">
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                      مهلت: {item.due}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-[15px] font-bold leading-7 text-[var(--ink)]">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-1.5 text-[13.5px] leading-7 text-[var(--ink-2)]">
                    <RichText text={item.description} />
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-[var(--rule)] px-4 py-8 text-center text-[13px] text-[var(--muted)]">
          برای این جلسه تمرین جداگانه‌ای ثبت نشده است.
        </div>
      )}
    </div>
  );
}
