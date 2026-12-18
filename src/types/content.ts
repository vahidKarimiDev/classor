export type Tone = 'sage' | 'sky' | 'amber' | 'rose' | 'violet' | 'slate' | 'cyan' | 'orange';

export type ClassIcon =
  | 'monitor'
  | 'code'
  | 'atom'
  | 'briefcase'
  | 'sigma'
  | 'languages';

export type SessionTab = 'transcript' | 'notes' | 'tasks' | 'prep' | 'handout';

export type CalloutVariant = 'tip' | 'warning' | 'info' | 'note';

export type WeekDay = 'sunday' | 'monday' | 'tuesday' | 'wednesday';

export type ViewMode = 'transcript' | 'notes' | 'tasks';

export type TaskKind = 'تمرین' | 'پروژه' | 'مطالعه' | 'تحقیق';

export interface ClassMeeting {
  day: WeekDay;
  /** HH:MM in 24-hour format, e.g. "18:00" */
  start: string;
  /** HH:MM in 24-hour format, e.g. "20:00" */
  end: string;
}

export interface VideoSource {
  type: 'file' | 'youtube' | 'gdrive';
  /**
   * file: relative or absolute URL to an mp4 file.
   * youtube: full YouTube watch/short URL.
   * gdrive: Google Drive share link, preview link, or just the file ID.
   */
  url: string;
  poster?: string;
  isDemo?: boolean;
}

export interface TranscriptCue {
  id: string;
  start: number;
  end?: number;
  /** Optional title used to group consecutive cues into a transcript section. */
  section?: string;
  text: string;
  note?: string;
}

export interface HeadingBlock {
  type: 'heading';
  text: string;
  level?: 2 | 3;
}

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface ListBlock {
  type: 'list';
  items: string[];
  ordered?: boolean;
}

export interface CalloutBlock {
  type: 'callout';
  variant: CalloutVariant;
  title?: string;
  text: string;
}

export interface CodeBlock {
  type: 'code';
  language?: string;
  code: string;
  caption?: string;
}

export interface TableBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface StepsBlock {
  type: 'steps';
  items: Array<{ title: string; text: string }>;
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  source?: string;
}

export type ContentBlock =
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | CalloutBlock
  | CodeBlock
  | TableBlock
  | StepsBlock
  | QuoteBlock;

/** A key point or a note the professor emphasized during the session. */
export interface KeyPoint {
  title: string;
  text: string;
  /** Seconds from the beginning of the video. */
  time?: number;
}

/** A task, exercise or assignment given for the session. */
export interface SessionTask {
  title: string;
  description?: string;
  kind: TaskKind;
  due?: string;
}

export interface Resource {
  label: string;
  href: string;
  kind: 'file' | 'link' | 'code';
  note?: string;
}

/** Something the teacher asked students to summarize or prepare for next session. */
export interface PreparationItem {
  text: string;
  detail?: string;
}

export interface Session {
  id: string;
  number: number;
  title: string;
  summary: string;
  /** ISO date, e.g. "2026-12-15" */
  date: string;
  /** HH:MM */
  startTime: string;
  /** HH:MM */
  endTime: string;
  durationSeconds: number;
  video?: VideoSource;
  transcript: TranscriptCue[];
  instructorNotes: KeyPoint[];
  tasks: SessionTask[];
  preparation: PreparationItem[];
  handout: ContentBlock[];
  resources?: Resource[];
}

export interface ClassItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tone: Tone;
  icon: ClassIcon;
  /** Public path to the class cover image */
  cover: string;
  tags: string[];
  audience: string;
  prerequisites: string[];
  /** Professor / lecturer, only shown when known. */
  instructor?: string;
  instructorRole?: string;
  /** Label describing where the recorded videos come from. */
  sourceLabel: string;
  groupCode: string;
  meetings: ClassMeeting[];
  /** The online handout / companion site for this class, if any. */
  handout?: Resource;
  sessions: Session[];
  updatedAt: string;
}

export interface Developer {
  name: string;
  role: string;
  credit: string;
  bio: string;
  avatar: string;
  telegram: string;
  telegramHandle: string;
  github: string;
}
