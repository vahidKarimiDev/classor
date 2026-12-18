import type { ClassItem, Session } from '../types/content';
import { computerFundamentals } from './classes/computer-fundamentals';
import { computerIndustry } from './classes/computer-industry';
import { englishPre } from './classes/english-pre-university';
import { generalMath1 } from './classes/general-math-1';
import { physics1 } from './classes/physics-1';
import { sum } from '../utils/format';

/** ترتیب نمایش بر اساس روز و ساعت برگزاری کلاس‌ها */
export const CLASSES: ClassItem[] = [
  generalMath1,
  englishPre,
  computerIndustry,
  physics1,
  computerFundamentals,
];

export function getClassById(id: string | null): ClassItem | null {
  if (!id) return null;
  return CLASSES.find((item) => item.id === id) ?? null;
}

export function getSession(
  classItem: ClassItem | null,
  sessionId: string | null
): Session | null {
  if (!classItem || !sessionId) return null;
  return classItem.sessions.find((session) => session.id === sessionId) ?? null;
}

export function classTotalSeconds(classItem: ClassItem): number {
  return sum(classItem.sessions.map((session) => session.durationSeconds));
}

export function getFirstSession(classItem: ClassItem): Session | null {
  return classItem.sessions[0] ?? null;
}

export const SITE_STATS = {
  classes: CLASSES.length,
  sessions: CLASSES.reduce((total, item) => total + item.sessions.length, 0),
  durationSeconds: sum(
    CLASSES.flatMap((item) => item.sessions.map((session) => session.durationSeconds))
  ),
  notes: CLASSES.reduce(
    (total, item) =>
      total + item.sessions.reduce((count, session) => count + session.instructorNotes.length, 0),
    0
  ),
  tasks: CLASSES.reduce(
    (total, item) =>
      total + item.sessions.reduce((count, session) => count + session.tasks.length, 0),
    0
  ),
  transcripts: CLASSES.reduce(
    (total, item) =>
      total + item.sessions.reduce((count, session) => count + session.transcript.length, 0),
    0
  ),
  publishedVideos: CLASSES.reduce(
    (total, item) =>
      total + item.sessions.filter((session) => Boolean(session.video)).length,
    0
  ),
};
