import { Menu, Moon, NotebookPen, Play, Search, Sun } from 'lucide-react';
import { site } from '../data/site';
import type { Route } from '../types/navigation';

function navClass(active: boolean): string {
  return active ? 'nav-link nav-link-active' : 'nav-link';
}

export function Header({
  route,
  darkMode,
  onToggleTheme,
  onOpenSearch,
  onOpenMenu,
  onGoHome,
  onGoClasses,
  onGoAbout,
  onStart,
}: {
  route: Route;
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  onGoHome: () => void;
  onGoClasses: () => void;
  onGoAbout: () => void;
  onStart: () => void;
}) {
  const classesActive = route.view === 'classes' || route.view === 'class' || route.view === 'session';

  return (
    <header className="app-header no-print">
      <div className="page-shell flex min-h-[64px] items-center justify-between gap-2 py-2 sm:min-h-[70px] sm:gap-3 sm:py-0">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={onGoHome}
            className="flex min-w-0 items-center gap-2.5 rounded-xl text-right"
            aria-label={`${site.name}، صفحهٔ خانه`}
          >
            <span className="brand-mark shrink-0">
              <NotebookPen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[15.5px] font-bold leading-5 text-[var(--ink)]">
                {site.name}
              </span>
              <span className="mt-0.5 block text-[12.5px] font-medium leading-[1.7] text-[var(--muted)] sm:text-[13px]">
                ویدیو کلاس‌های آنلاین دانشگاه آزاد اسلامی
              </span>
            </span>
          </button>

          <nav aria-label="ناوبری اصلی" className="ms-4 hidden items-center gap-1 lg:flex">
            <button
              type="button"
              onClick={onGoHome}
              className={navClass(route.view === 'home')}
              aria-current={route.view === 'home' ? 'page' : undefined}
            >
              خانه
            </button>
            <button
              type="button"
              onClick={onGoClasses}
              className={navClass(classesActive)}
              aria-current={classesActive ? 'page' : undefined}
            >
              کلاس‌ها
            </button>
            <button
              type="button"
              onClick={onGoAbout}
              className={navClass(route.view === 'about')}
              aria-current={route.view === 'about' ? 'page' : undefined}
            >
              درباره و مشارکت
            </button>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden xl:block">
            <button
              type="button"
              onClick={onOpenSearch}
              className="btn btn-outline btn-sm"
              aria-label="جستجو در کلاس‌ها، جلسه‌ها و جزوه‌ها"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>جستجو</span>
              <kbd className="kbd ms-1">Ctrl K</kbd>
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenSearch}
            className="icon-btn icon-btn-sm sm:!h-10 sm:!w-10 xl:hidden"
            aria-label="جستجو"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="icon-btn icon-btn-sm sm:!h-10 sm:!w-10"
            aria-label={darkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تیره'}
            title={darkMode ? 'حالت روشن' : 'حالت تیره'}
          >
            {darkMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <div className="hidden md:block">
            <button type="button" onClick={onStart} className="btn btn-primary btn-sm">
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              شروع یادگیری
            </button>
          </div>
          <div className="lg:hidden">
            <button
              type="button"
              onClick={onOpenMenu}
              className="icon-btn icon-btn-sm sm:!h-10 sm:!w-10"
              aria-label="باز کردن منو"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
