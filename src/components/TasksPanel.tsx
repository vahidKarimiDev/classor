import { Check } from 'lucide-react';
import type { SessionTask } from '../types/content';
import { RichText } from './RichText';

export function TasksPanel({
  tasks,
  isDone,
  onToggle,
}: {
  tasks: SessionTask[];
  isDone: (index: number) => boolean;
  onToggle: (index: number) => void;
}) {
  if (tasks.length === 0) {
    return <p className="empty-line">برای این جلسه تمرین جداگانه‌ای ثبت نشده است.</p>;
  }

  return (
    <ul className="check-list">
      {tasks.map((item, index) => {
        const done = isDone(index);
        return (
          <li key={`${item.title}-${index}`} className="check-row">
            <button
              type="button"
              onClick={() => onToggle(index)}
              className={`task-check-min ${done ? 'task-check-min-done' : ''}`}
              aria-pressed={done}
              aria-label={
                done
                  ? `برگرداندن «${item.title}» به انجام‌نشده`
                  : `علامت‌گذاری «${item.title}» به‌عنوان انجام‌شده`
              }
              title={done ? 'انجام شد' : 'علامت‌گذاری به‌عنوان انجام‌شده'}
            >
              {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <h3 className={`check-row-title ${done ? 'check-row-title-done' : ''}`}>
                  {item.title}
                </h3>
                <span className="check-row-meta">
                  {item.kind}
                  {item.due ? ` · مهلت: ${item.due}` : ''}
                </span>
              </div>
              {item.description ? (
                <p className="check-row-text">
                  <RichText text={item.description} />
                </p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
