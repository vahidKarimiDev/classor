const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)] ?? digit);
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remaining = safe % 60;

  if (hours > 0) {
    if (minutes === 0) return `${toPersianDigits(hours)} ساعت`;
    return `${toPersianDigits(hours)} ساعت و ${toPersianDigits(minutes)} دقیقه`;
  }
  if (minutes > 0) return `${toPersianDigits(minutes)} دقیقه`;
  return `${toPersianDigits(remaining)} ثانیه`;
}

export function formatCompactDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  if (hours > 0) {
    if (minutes === 0) return `${toPersianDigits(hours)} ساعت`;
    return `${toPersianDigits(hours)}:${toPersianDigits(String(minutes).padStart(2, '0'))} ساعت`;
  }
  return `${toPersianDigits(minutes)} دقیقه`;
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remaining = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(remaining).padStart(2, '0');
  if (hours > 0) {
    return toPersianDigits(`${hours}:${mm}:${ss}`);
  }
  return toPersianDigits(`${minutes}:${ss}`);
}

/** HH:MM stored as "18:00" -> "۱۸:۰۰" */
export function formatTime(value: string): string {
  return toPersianDigits(value);
}

export function formatTimeRange(start: string, end: string): string {
  return `${formatTime(start)} تا ${formatTime(end)}`;
}

function localDate(iso: string): Date {
  return new Date(`${iso}T12:00:00`);
}

export function formatWeekday(iso: string): string {
  const date = localDate(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('fa-IR', { weekday: 'long' }).format(date);
}

/** ISO date -> "۲۴ آذر ۱۴۰۵" */
export function formatJalaliDate(iso: string): string {
  const date = localDate(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const parts = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('day')} ${get('month')} ${get('year')}`;
}

/** "سه‌شنبه ۲۴ آذر ۱۴۰۵" */
export function formatFullDate(iso: string): string {
  return `${formatWeekday(iso)} ${formatJalaliDate(iso)}`;
}

/** "سه‌شنبه ۲۴ آذر ۱۴۰۵ · ۱۸:۰۰ تا ۲۰:۰۰" */
export function formatSessionSchedule(iso: string, start: string, end: string): string {
  return `${formatFullDate(iso)} · ${formatTimeRange(start, end)}`;
}

export function normalizeText(value: string): string {
  return value
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/\u200c/g, ' ')
    .toLowerCase()
    .trim();
}

export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit))).replace(/[٠-٩]/g, (digit) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
  );
}

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
