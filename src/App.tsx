import { useEffect, useState } from 'react';
import { CLASSES, getClassById, getSession } from './data/classes';
import { site } from './data/site';
import type { SessionTab } from './types/content';
import type { Route } from './types/navigation';
import type { ProgressState } from './utils/storage';
import {
  readProgress,
  readTaskDone,
  readTheme,
  sessionKey,
  taskKey,
  writeProgress,
  writeTaskDone,
  writeTheme,
} from './utils/storage';
import type { SearchEntry } from './utils/search';
import { AboutPage } from './components/AboutPage';
import { ClassesPage } from './components/ClassesPage';
import { ClassPage } from './components/ClassPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MobileMenu } from './components/MobileMenu';
import { SearchDialog } from './components/SearchDialog';
import { SessionPage } from './components/SessionPage';

function parseTab(value: string | null): SessionTab | undefined {
  if (
    value === 'transcript' ||
    value === 'notes' ||
    value === 'tasks' ||
    value === 'prep' ||
    value === 'handout'
  )
    return value;
  return undefined;
}

function parseRoute(search: string): Route {
  const params = new URLSearchParams(search);
  const view = params.get('view');
  if (view === 'classes') return { view: 'classes' };
  if (view === 'about') return { view: 'about' };

  const classId = params.get('class');
  const classItem = getClassById(classId);
  if (classItem) {
    const session = getSession(classItem, params.get('session'));
    if (session) {
      const timeParam = params.get('t');
      const parsedTime = timeParam !== null ? Number(timeParam) : Number.NaN;
      return {
        view: 'session',
        classId: classItem.id,
        sessionId: session.id,
        tab: parseTab(params.get('tab')),
        time: Number.isFinite(parsedTime) ? Math.max(0, parsedTime) : undefined,
      };
    }
    return { view: 'class', classId: classItem.id };
  }

  return { view: 'home' };
}

function routeUrl(route: Route): string {
  const base = window.location.pathname;
  switch (route.view) {
    case 'home':
      return base;
    case 'classes':
      return `${base}?view=classes`;
    case 'about':
      return `${base}?view=about`;
    case 'class': {
      const params = new URLSearchParams();
      params.set('class', route.classId);
      return `${base}?${params.toString()}`;
    }
    case 'session': {
      const params = new URLSearchParams();
      params.set('class', route.classId);
      params.set('session', route.sessionId);
      if (route.tab) params.set('tab', route.tab);
      if (route.time !== undefined) params.set('t', String(Math.round(route.time)));
      return `${base}?${params.toString()}`;
    }
    default:
      return base;
  }
}

function titleForRoute(route: Route): string {
  if (route.view === 'home') return `${site.name} | ویدیو کلاس‌های آنلاین دانشگاه آزاد اسلامی`;
  if (route.view === 'classes') return `همهٔ کلاس‌ها | ${site.name}`;
  if (route.view === 'about') return `درباره و تماس | ${site.name}`;
  const classItem = getClassById(route.classId);
  if (!classItem) return site.name;
  if (route.view === 'class') {
    return `${classItem.title} | ${site.name}`;
  }
  const session = getSession(classItem, route.sessionId);
  return session ? `${session.title} | ${classItem.title} | ${site.name}` : classItem.title;
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.search));
  const [darkMode, setDarkMode] = useState(() => readTheme() === 'dark');
  const [progress, setProgress] = useState<ProgressState>(() => readProgress());
  const [taskDone, setTaskDone] = useState<string[]>(() => readTaskDone());
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeClass =
    route.view === 'class' || route.view === 'session' ? getClassById(route.classId) : null;
  const activeSession =
    route.view === 'session' ? getSession(activeClass, route.sessionId) : null;

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', darkMode);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', darkMode ? '#0b0f0d' : '#f5f6f2');
    writeTheme(darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    writeProgress(progress);
  }, [progress]);

  useEffect(() => {
    writeTaskDone(taskDone);
  }, [taskDone]);

  useEffect(() => {
    if (route.view !== 'session') return;
    setProgress((previous) =>
      previous.last?.classId === route.classId && previous.last.sessionId === route.sessionId
        ? previous
        : { ...previous, last: { classId: route.classId, sessionId: route.sessionId } }
    );
  }, [route]);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.app-header');
    if (!header) return;
    const update = () => {
      const height = Math.round(header.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty('--header-h', `${height}px`);
      }
    };
    update();
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update);
      observer.observe(header);
    }
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onPopState = () => setRoute(parseRoute(window.location.search));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pageKey =
    route.view === 'session'
      ? `session:${route.classId}:${route.sessionId}`
      : route.view === 'class'
        ? `class:${route.classId}`
        : route.view;

  useEffect(() => {
    document.title = titleForRoute(route);
  }, [route]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileOpen(false);
  }, [pageKey]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navigate = (next: Route, replace = false) => {
    const url = routeUrl(next);
    if (replace) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
    setRoute(next);
  };

  const goHome = () => {
    setMobileOpen(false);
    navigate({ view: 'home' });
  };
  const goClasses = () => {
    setMobileOpen(false);
    navigate({ view: 'classes' });
  };
  const goAbout = () => {
    setMobileOpen(false);
    navigate({ view: 'about' });
  };
  const openClass = (classId: string) => {
    setMobileOpen(false);
    navigate({ view: 'class', classId });
  };
  const openSession = (classId: string, sessionId: string, time?: number) => {
    setMobileOpen(false);
    navigate({
      view: 'session',
      classId,
      sessionId,
      ...(time !== undefined ? { time } : {}),
    });
  };

  const startLearning = () => {
    if (progress.last) {
      const lastClass = getClassById(progress.last.classId);
      const lastSession = getSession(lastClass, progress.last.sessionId);
      if (lastClass && lastSession) {
        openSession(lastClass.id, lastSession.id);
        return;
      }
    }
    const firstClass = CLASSES[0];
    const firstSession = firstClass?.sessions[0];
    if (firstClass && firstSession) openSession(firstClass.id, firstSession.id);
    else goClasses();
  };

  const openSearch = () => {
    setMobileOpen(false);
    setSearchOpen(true);
  };

  const handleSearchSelect = (entry: SearchEntry) => {
    setSearchOpen(false);
    if (entry.kind === 'class' || !entry.sessionId) {
      openClass(entry.classId);
      return;
    }
    navigate({
      view: 'session',
      classId: entry.classId,
      sessionId: entry.sessionId,
      tab: entry.tab,
      time: entry.time,
    });
  };

  const setWatched = (classId: string, sessionId: string, watched: boolean) => {
    const key = sessionKey(classId, sessionId);
    setProgress((previous) => {
      const exists = previous.completed.includes(key);
      if (watched && !exists) {
        return { ...previous, completed: [...previous.completed, key] };
      }
      if (!watched && exists) {
        return { ...previous, completed: previous.completed.filter((item) => item !== key) };
      }
      return previous;
    });
  };

  const toggleTask = (classId: string, sessionId: string, index: number) => {
    const key = taskKey(classId, sessionId, index);
    setTaskDone((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );
  };

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-[var(--brand)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--brand-ink)]"
      >
        رفتن به محتوای اصلی
      </a>

      <Header
        route={route}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((value) => !value)}
        onOpenSearch={openSearch}
        onOpenMenu={() => setMobileOpen(true)}
        onGoHome={goHome}
        onGoClasses={goClasses}
        onGoAbout={goAbout}
        onStart={startLearning}
      />

      {route.view === 'home' ? (
        <HomePage
          progress={progress}
          onOpenClass={openClass}
          onOpenSession={openSession}
          onGoClasses={goClasses}
          onGoAbout={goAbout}
        />
      ) : null}

      {route.view === 'classes' ? (
        <ClassesPage progress={progress} onOpenClass={openClass} />
      ) : null}

      {route.view === 'about' ? <AboutPage onGoClasses={goClasses} /> : null}

      {route.view === 'class' && activeClass ? (
        <ClassPage
          classItem={activeClass}
          progress={progress}
          onOpenSession={openSession}
          onGoClasses={goClasses}
        />
      ) : null}

      {route.view === 'session' && activeClass && activeSession ? (
        <SessionPage
          key={`${activeClass.id}/${activeSession.id}`}
          classItem={activeClass}
          session={activeSession}
          progress={progress}
          initialTab={route.tab}
          initialTime={route.time}
          taskDone={taskDone}
          onOpenSession={openSession}
          onGoClass={() => openClass(activeClass.id)}
          onGoClasses={goClasses}
          onSetWatched={(sessionId, watched) => setWatched(activeClass.id, sessionId, watched)}
          onToggleTask={(index) => toggleTask(activeClass.id, activeSession.id, index)}
        />
      ) : null}

      <Footer onGoHome={goHome} onGoClasses={goClasses} onGoAbout={goAbout} />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={handleSearchSelect}
        onOpenClass={(classId) => {
          setSearchOpen(false);
          openClass(classId);
        }}
      />

      {mobileOpen ? (
        <MobileMenu
          classes={CLASSES}
          route={route}
          progress={progress}
          onClose={() => setMobileOpen(false)}
          onGoHome={goHome}
          onGoClasses={goClasses}
          onGoAbout={goAbout}
          onOpenClass={openClass}
          onOpenSearch={openSearch}
        />
      ) : null}
    </div>
  );
}
