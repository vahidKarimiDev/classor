import type { ClassItem, ContentBlock, SessionTab } from '../types/content';
import { CLASSES } from '../data/classes';
import { normalizeText } from './format';

export type SearchKind =
  | 'class'
  | 'session'
  | 'transcript'
  | 'notes'
  | 'task'
  | 'prep'
  | 'handout';

export interface SearchEntry {
  id: string;
  kind: SearchKind;
  title: string;
  context: string;
  classId: string;
  sessionId?: string;
  tab?: SessionTab;
  time?: number;
  haystack: string;
}

const kindLabels: Record<SearchKind, string> = {
  class: 'کلاس',
  session: 'جلسه',
  transcript: 'متن ویدیو',
  notes: 'نکات استاد',
  task: 'تمرین',
  prep: 'آماده‌سازی جلسهٔ بعد',
  handout: 'جزوه',
};

export function searchKindLabel(kind: SearchKind): string {
  return kindLabels[kind];
}

function plainText(value: string): string {
  return value
    .replace(/\*\*|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeContext(value: string, maxLength = 180): string {
  const text = plainText(value);
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}

function blockText(block: ContentBlock): string {
  switch (block.type) {
    case 'heading':
    case 'paragraph':
      return block.text;
    case 'list':
      return block.items.join(' ');
    case 'callout':
      return `${block.title ?? ''} ${block.text}`;
    case 'code':
      return `${block.caption ?? ''} ${block.code}`;
    case 'table':
      return `${block.caption ?? ''} ${block.headers.join(' ')} ${block.rows
        .flat()
        .join(' ')}`;
    case 'steps':
      return block.items.map((item) => `${item.title} ${item.text}`).join(' ');
    case 'quote':
      return `${block.text} ${block.source ?? ''}`;
    default:
      return '';
  }
}

function buildEntries(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const classItem of CLASSES) {
    entries.push({
      id: `class-${classItem.id}`,
      kind: 'class',
      title: classItem.title,
      context: `${classItem.subtitle} · گروه ${classItem.groupCode}${
        classItem.instructor ? ` · ${classItem.instructor}` : ''
      }`,
      classId: classItem.id,
      haystack: normalizeText(
        `${classItem.title} ${classItem.subtitle} ${classItem.description} ${
          classItem.instructor ?? ''
        } ${classItem.groupCode} ${classItem.tags.join(' ')}`
      ),
    });

    for (const session of classItem.sessions) {
      const sessionContext = `${classItem.title} · جلسهٔ ${session.number}`;
      entries.push({
        id: `session-${classItem.id}-${session.id}`,
        kind: 'session',
        title: session.title,
        context: `${sessionContext} — ${makeContext(session.summary, 140)}`,
        classId: classItem.id,
        sessionId: session.id,
        haystack: normalizeText(
          `${session.title} ${session.summary} ${classItem.title} جلسه ${session.number}`
        ),
      });

      for (const cue of session.transcript) {
        entries.push({
          id: `cue-${session.id}-${cue.id}`,
          kind: 'transcript',
          title: session.title,
          context: makeContext(cue.text),
          classId: classItem.id,
          sessionId: session.id,
          tab: 'transcript',
          time: cue.start,
          haystack: normalizeText(`${session.title} ${cue.text} ${cue.note ?? ''}`),
        });
      }

      for (const [index, point] of session.instructorNotes.entries()) {
        entries.push({
          id: `note-${session.id}-${index}`,
          kind: 'notes',
          title: point.title,
          context: makeContext(`${classItem.title} · ${session.title} — ${point.text}`),
          classId: classItem.id,
          sessionId: session.id,
          tab: 'notes',
          time: point.time,
          haystack: normalizeText(`${point.title} ${point.text} ${session.title}`),
        });
      }

      for (const [index, item] of session.tasks.entries()) {
        entries.push({
          id: `task-${session.id}-${index}`,
          kind: 'task',
          title: item.title,
          context: makeContext(
            `${classItem.title} · ${session.title} — ${item.kind}${item.description ? ` · ${item.description}` : ''}`
          ),
          classId: classItem.id,
          sessionId: session.id,
          tab: 'tasks',
          haystack: normalizeText(`${item.title} ${item.description ?? ''} ${item.kind} ${session.title}`),
        });
      }

      for (const [index, item] of session.preparation.entries()) {
        entries.push({
          id: `prep-${session.id}-${index}`,
          kind: 'prep',
          title: session.title,
          context: makeContext(
            `${classItem.title} · ${session.title} — ${item.text}${
              item.detail ? ` · ${item.detail}` : ''
            }`
          ),
          classId: classItem.id,
          sessionId: session.id,
          tab: 'prep',
          haystack: normalizeText(
            `${item.text} ${item.detail ?? ''} ${session.title} آماده‌سازی جلسه بعد`
          ),
        });
      }

      for (const [index, block] of session.handout.entries()) {
        const text = blockText(block);
        if (!text.trim()) continue;
        entries.push({
          id: `handout-${session.id}-${index}`,
          kind: 'handout',
          title: session.title,
          context: makeContext(text),
          classId: classItem.id,
          sessionId: session.id,
          tab: 'handout',
          haystack: normalizeText(`${session.title} ${text}`),
        });
      }
    }
  }

  return entries;
}

export const SEARCH_ENTRIES = buildEntries();

export function searchEntries(query: string, limit = 24): SearchEntry[] {
  const normalized = normalizeText(query);
  if (!normalized) return [];
  const words = normalized.split(/\s+/).filter(Boolean);

  return SEARCH_ENTRIES.map((entry) => {
    let score = 0;
    for (const word of words) {
      if (!entry.haystack.includes(word)) return { entry, score: -1 };
      score += entry.title.toLowerCase().includes(word) ? 3 : 1;
    }
    if (normalizeText(entry.title).includes(normalized)) score += 4;
    return { entry, score };
  })
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}

export function classesForSearch(): ClassItem[] {
  return CLASSES;
}
