import { Clock, Play } from 'lucide-react';
import type { KeyPoint } from '../types/content';
import { formatClock, toPersianDigits } from '../utils/format';
import { RichText } from './RichText';

export function NotesPanel({
  notes,
  canSeek,
  onSeek,
}: {
  notes: KeyPoint[];
  canSeek: boolean;
  onSeek: (time: number) => void;
}) {
  if (notes.length === 0) {
    return (
      <p className="empty-line">هنوز نکته‌ای برای این جلسه ثبت نشده است.</p>
    );
  }

  return (
    <ol className="note-list">
      {notes.map((point, index) => (
        <li key={`${point.title}-${index}`} className="note-row">
          <span className="note-row-num" aria-hidden="true">
            {toPersianDigits(index + 1)}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="note-row-title">{point.title}</h3>
            <p className="note-row-text">
              <RichText text={point.text} />
            </p>
            {point.time !== undefined ? (
              canSeek ? (
                <button
                  type="button"
                  onClick={() => onSeek(point.time ?? 0)}
                  className="time-link"
                >
                  <Play className="h-3 w-3" aria-hidden="true" />
                  دیدن از {formatClock(point.time)}
                </button>
              ) : (
                <span className="time-label">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  حدود {formatClock(point.time)}
                </span>
              )
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
