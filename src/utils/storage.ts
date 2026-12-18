export const THEME_KEY = 'classor_theme_v1';
export const PROGRESS_KEY = 'classor_progress_v1';
export const WATCH_KEY = 'classor_watch_v1';
export const TASKS_KEY = 'classor_tasks_v1';

export interface LastVisited {
  classId: string;
  sessionId: string;
}

export interface ProgressState {
  completed: string[];
  last: LastVisited | null;
}

export interface WatchPosition {
  time: number;
  duration: number;
  updatedAt: number;
}

export const emptyProgress: ProgressState = {
  completed: [],
  last: null,
};

export function sessionKey(classId: string, sessionId: string): string {
  return `${classId}/${sessionId}`;
}

export function readProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completed: Array.isArray(parsed.completed)
        ? parsed.completed.filter((item): item is string => typeof item === 'string')
        : [],
      last:
        parsed.last &&
        typeof parsed.last.classId === 'string' &&
        typeof parsed.last.sessionId === 'string'
          ? parsed.last
          : null,
    };
  } catch {
    return emptyProgress;
  }
}

export function writeProgress(progress: ProgressState): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage failures
  }
}

export function readTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function writeTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore storage failures
  }
}

export function readWatchPositions(): Record<string, WatchPosition> {
  try {
    const raw = localStorage.getItem(WATCH_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<WatchPosition>>;
    const result: Record<string, WatchPosition> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (
        value &&
        typeof value.time === 'number' &&
        Number.isFinite(value.time) &&
        typeof value.duration === 'number' &&
        Number.isFinite(value.duration)
      ) {
        result[key] = {
          time: Math.max(0, value.time),
          duration: Math.max(0, value.duration),
          updatedAt: typeof value.updatedAt === 'number' ? value.updatedAt : 0,
        };
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeWatchPositions(positions: Record<string, WatchPosition>): void {
  try {
    localStorage.setItem(WATCH_KEY, JSON.stringify(positions));
  } catch {
    // ignore storage failures
  }
}

export function saveWatchPosition(key: string, time: number, duration: number): void {
  if (!Number.isFinite(time) || time < 0) return;
  const positions = readWatchPositions();
  positions[key] = { time, duration: Number.isFinite(duration) ? duration : 0, updatedAt: Date.now() };
  writeWatchPositions(positions);
}

export function clearWatchPosition(key: string): void {
  const positions = readWatchPositions();
  if (!(key in positions)) return;
  delete positions[key];
  writeWatchPositions(positions);
}

export function taskKey(classId: string, sessionId: string, index: number): string {
  return `${classId}/${sessionId}/${index}`;
}

export function readTaskDone(): string[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function writeTaskDone(keys: string[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(keys));
  } catch {
    // ignore storage failures
  }
}
