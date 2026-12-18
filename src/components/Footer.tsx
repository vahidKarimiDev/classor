import { ArrowUpLeft, Github, NotebookPen, Send } from 'lucide-react';
import { site } from '../data/site';

export function Footer({
  onGoHome,
  onGoClasses,
  onGoAbout,
}: {
  onGoHome: () => void;
  onGoClasses: () => void;
  onGoAbout: () => void;
}) {
  return (
    <footer className="site-footer no-print">
      <div className="page-shell py-9">
        <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center gap-3 text-right"
              aria-label={`${site.name}، صفحهٔ خانه`}
            >
              <span className="brand-mark h-9 w-9 rounded-[10px]">
                <NotebookPen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[15px] font-bold leading-6 text-[var(--ink)]">
                  {site.name}
                </span>
                <span className="block text-[12px] leading-5 text-[var(--muted)]">
                  ویدیو کلاس‌های آنلاین دانشگاه آزاد اسلامی
                </span>
              </span>
            </button>
            <p className="mt-3 text-[13px] leading-7 text-[var(--muted)]">{site.description}</p>
          </div>

          <div className="flex flex-wrap items-start gap-x-12 gap-y-6">
            <nav aria-label="دسترسی سریع" className="flex flex-col items-start gap-2">
              <p className="mb-1 text-[12px] font-bold text-[var(--faint)]">دسترسی سریع</p>
              <button type="button" onClick={onGoHome} className="footer-link">
                خانه
              </button>
              <button type="button" onClick={onGoClasses} className="footer-link">
                همهٔ کلاس‌ها
              </button>
              <button type="button" onClick={onGoAbout} className="footer-link">
                درباره پروژه و مشارکت
              </button>
            </nav>

            <div className="flex flex-col items-start gap-2">
              <p className="mb-1 text-[12px] font-bold text-[var(--faint)]">ارتباط با من</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={site.developer.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  تلگرام
                </a>
                <a
                  href={site.developer.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  گیت‌هاب
                </a>
              </div>
              <a
                href={site.developer.telegram}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--brand)]"
              >
                برای مشارکت پیام بده
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--rule)] pt-5 text-[12px] leading-6 text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>© ۱۴۰۵ {site.name} — آرشیو شخصی کلاس‌های آنلاین</span>
          <span className="inline-flex items-center gap-2">
            <img
              src={site.developer.avatar}
              alt=""
              aria-hidden="true"
              className="footer-avatar"
            />
            <span>
              {site.developer.credit}{' '}
              <a
                href={site.developer.github}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[var(--ink-2)] hover:text-[var(--brand)]"
              >
                {site.developer.name}
              </a>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
