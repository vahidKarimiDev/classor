import type { ClassItem, ClassMeeting, WeekDay } from '../types/content';
import { formatTimeRange } from './format';

export const WEEK_DAYS: WeekDay[] = ['sunday', 'monday', 'tuesday', 'wednesday'];

export const DAY_LABELS: Record<WeekDay, string> = {
  sunday: 'یکشنبه',
  monday: 'دوشنبه',
  tuesday: 'سه‌شنبه',
  wednesday: 'چهارشنبه',
};

export function meetingText(meeting: ClassMeeting): string {
  return `${DAY_LABELS[meeting.day]}‌ها · ${formatTimeRange(meeting.start, meeting.end)}`;
}

export function classScheduleText(classItem: ClassItem): string {
  return classItem.meetings.map(meetingText).join(' | ');
}

export function shortScheduleText(classItem: ClassItem): string {
  return classItem.meetings
    .map((meeting) => `${DAY_LABELS[meeting.day]} ${formatTimeRange(meeting.start, meeting.end)}`)
    .join(' · ');
}
