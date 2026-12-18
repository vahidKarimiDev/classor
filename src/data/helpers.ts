import type {
  CalloutBlock,
  CalloutVariant,
  CodeBlock,
  ContentBlock,
  HeadingBlock,
  KeyPoint,
  ListBlock,
  ParagraphBlock,
  PreparationItem,
  QuoteBlock,
  Resource,
  Session,
  SessionTask,
  StepsBlock,
  TableBlock,
  TranscriptCue,
  VideoSource,
} from '../types/content';

export function heading(text: string, level: 2 | 3 = 2): HeadingBlock {
  return { type: 'heading', text, level };
}

export function paragraph(text: string): ParagraphBlock {
  return { type: 'paragraph', text };
}

export function list(items: string[], ordered = false): ListBlock {
  return { type: 'list', items, ordered };
}

export function callout(
  variant: CalloutVariant,
  title: string,
  text: string
): CalloutBlock {
  return { type: 'callout', variant, title, text };
}

export function code(value: string, language = 'text', caption?: string): CodeBlock {
  return { type: 'code', code: value, language, caption };
}

export function table(headers: string[], rows: string[][], caption?: string): TableBlock {
  return { type: 'table', headers, rows, caption };
}

export function steps(items: Array<{ title: string; text: string }>): StepsBlock {
  return { type: 'steps', items };
}

export function quote(text: string, source?: string): QuoteBlock {
  return { type: 'quote', text, source };
}

/** A point or sentence the professor emphasized in class. */
export function note(title: string, text: string, time?: number): KeyPoint {
  return { title, text, time };
}

/** Backwards-compatible alias. */
export const keyPoint = note;

export function task(
  title: string,
  kind: SessionTask['kind'] = 'تمرین',
  description?: string,
  due?: string
): SessionTask {
  return { title, kind, description, due };
}

/** Something the teacher asked students to prepare for the next session. */
export function prep(text: string, detail?: string): PreparationItem {
  return { text, detail };
}

export function resource(
  label: string,
  href: string,
  kind: Resource['kind'] = 'link',
  note?: string
): Resource {
  return { label, href, kind, note };
}

/**
 * Add a Google Drive video in one line:
 *   video: gdrive('https://drive.google.com/file/d/FILE_ID/view?usp=sharing')
 * Make sure the file is shared as "Anyone with the link can view".
 */
export function gdrive(linkOrId: string): VideoSource {
  return { type: 'gdrive', url: linkOrId };
}

export function localVideo(url: string, poster?: string, isDemo = false): VideoSource {
  return { type: 'file', url, poster, isDemo };
}

interface SessionInput {
  id: string;
  number: number;
  title: string;
  summary: string;
  date: string;
  startTime: string;
  endTime: string;
  durationSeconds?: number;
  video?: VideoSource;
  transcript: Array<Omit<TranscriptCue, 'id'>>;
  instructorNotes: KeyPoint[];
  tasks: SessionTask[];
  preparation?: PreparationItem[];
  handout: ContentBlock[];
  resources?: Resource[];
}

export function makeSession(input: SessionInput): Session {
  return {
    durationSeconds: 7200,
    ...input,
    preparation: input.preparation ?? [],
    transcript: input.transcript.map((cue, index) => ({
      ...cue,
      id: `${input.id}-cue-${index + 1}`,
    })),
  };
}
