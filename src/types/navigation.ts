import type { SessionTab } from './content';

export type Route =
  | { view: 'home' }
  | { view: 'classes' }
  | { view: 'about' }
  | { view: 'class'; classId: string }
  | {
      view: 'session';
      classId: string;
      sessionId: string;
      tab?: SessionTab;
      time?: number;
    };
