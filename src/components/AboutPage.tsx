import {
  ArrowLeft,
  ArrowUpLeft,
  BookOpen,
  CheckCircle2,
  FileText,
  Github,
  Lightbulb,
  ListTodo,
  NotebookPen,
  Send,
  Server,
  Sparkles,
  Video,
} from 'lucide-react';
import { SITE_STATS } from '../data/classes';
import { site } from '../data/site';
import { toPersianDigits } from '../utils/format';

const sessionParts = [
  {
    icon: Video,
    title: 'ویدیوی جلسه',
    text: 'جلسه را تماشا کن؛ پخش‌کننده محل آخرین تماشا را یادش می‌ماند تا از همان‌جا ادامه بدهی.',
  },
  {
    icon: FileText,
    title: 'متن کامل ویدیو',
    text: 'متن هر جلسه با زمان دقیق؛ برای دنبال کردن، جستجو یا پیدا کردن سریع یک بخش.',
  },
  {
    icon: NotebookPen,
    title: 'نکات استاد',
    text: 'نکته‌هایی که در کلاس بیشتر روی آن‌ها تأکید شد، جداگانه و کوتاه جمع‌آوری شده‌اند.',
  },
  {
    icon: ListTodo,
    title: 'تمرین‌ها و جزوه',
    text: 'تکالیف هر جلسه با نوع و مهلت، به‌همراه خلاصهٔ جلسه برای مرور سریع.',
  },
];

const waysToHelp = [
  {
    icon: Sparkles,
    title: 'توسعه و بهبود پروژه',
    text: 'اگر برنامه‌نویسی یا طراحی بلدی، یا ایده‌ای برای بهتر شدن سایت داری، پایه‌ات هستیم. کد پروژه روی گیت‌هاب در دسترس است و می‌توانی مستقیم کمک کنی.',
  },
  {
    icon: Video,
    title: 'ضبط کلاس‌ها',
    text: 'اگر سیستم و امکان ضبط داری، پیام بده تا نرم‌افزار ضبط خودکار را برایت بفرستیم. کلاس را ضبط کن و برایمان بفرست تا در پروژه قرار بدهیم و به دست بقیه برسد.',
  },
  {
    icon: NotebookPen,
    title: 'ارسال ویدیو، عکس یا جزوه',
    text: 'اگر از کلاس‌ها ویدیو، عکس، جزوه یا خلاصه‌ای داری، بفرست تا در آرشیو قرار بگیرد و همه بتوانند استفاده کنند. نام تو پای ویدیو یا جزوه‌ات آورده می‌شود.',
  },
  {
    icon: Lightbulb,
    title: 'ایده و پیشنهاد',
    text: 'اگر ایده‌ای برای قابلیت‌های جدید یا بهتر شدن تجربهٔ سایت داری، همین حالا بگو تا بررسی و اضافه شود.',
  },
];

export function AboutPage({ onGoClasses }: { onGoClasses: () => void }) {
  return (
    <main id="main" className="pb-8">
      <section className="page-shell pt-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="min-w-0">
            <span className="eyebrow">دربارهٔ کلاسور</span>
            <h1 className="section-title mt-3 max-w-3xl text-[var(--ink)]">
              چرا کلاسور ساخته شد؟
            </h1>
            <p className="mt-4 max-w-2xl text-[14.5px] leading-8 text-[var(--muted)]">
              کلاسور آرشیو شخصی کلاس‌های آنلاین خودم در دانشگاه آزاد اسلامی است؛ کلاس‌هایی که
              خودم در آن‌ها حضور دارم. این‌جا ذخیره‌شان می‌کنم چون سایت دانشگاه برای کلاس‌های مجازی
              مشکل دارد و جلسه‌ها را نگه نمی‌دارد. همهٔ جزوه‌ها، نکته‌ها و تمرین‌هایی را هم که استاد
              در اختیارمان می‌گذارد کنار هر جلسه می‌گذارم تا اگر کسی مطلب را نفهمید، راحت‌تر متوجه
              شود.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="step-card">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                  <Server className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-[15px] font-bold text-[var(--ink)]">
                  داستان پروژه
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-7 text-[var(--muted)]">
                  ترم که مجازی شد، سایت دانشگاه برای ذخیرهٔ جلسه‌ها مشکل داشت و ویدیوها ذخیره
                  نمی‌شدند. برای همین کلاس‌هایی را که خودم دارم ضبط می‌کنم و این‌جا مرتب می‌گذارم
                  تا از دست نروند و بچه‌های کلاس هم راحت‌تر بتوانند مرورشان کنند.
                </p>
              </div>
              <div className="step-card">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--amber-soft)] text-[var(--amber)]">
                  <Video className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-[15px] font-bold text-[var(--ink)]">
                  سرور، هزینه و کیفیت ویدیوها
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-7 text-[var(--muted)]">
                  این پروژه روی سرورهای گوگل اجرا می‌شود و یک پروژهٔ شخصی است؛ هزینهٔ سرور از
                  جیب خودم تأمین می‌شود و فضای ذخیره‌سازی محدودی دارم. برای همین ناچارم حجم
                  ویدیوها را کم کنم و کیفیت آن‌ها پایین‌تر از نسخهٔ اصلی است. اگر دانشگاه همکاری
                  کند و سرور در اختیارم بگذارد، می‌توانم ویدیوها را با کیفیت کامل روی سرورهای
                  دانشگاه قرار بدهم تا همهٔ دانشجوها دسترسی بهتر و سریع‌تری داشته باشند.
                </p>
              </div>
            </div>

            <div className="card mt-6 p-5 md:p-6">
              <h2 className="text-[15px] font-bold text-[var(--ink)]">
                هر جلسه شامل چه چیزهایی است؟
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {sessionParts.map((part) => (
                  <div key={part.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                      <part.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-[var(--ink)]">{part.title}</p>
                      <p className="mt-0.5 text-[12.5px] leading-6 text-[var(--muted)]">{part.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card mt-4 p-5 md:p-6">
              <h2 className="text-[15px] font-bold text-[var(--ink)]">
                چطور از کلاسور استفاده کنم؟
              </h2>
              <ol className="mt-4 space-y-3">
                {[
                  'از صفحهٔ کلاس‌ها، کلاس و جلسهٔ مورد نظر را انتخاب کن.',
                  'ویدیو را ببین؛ پخش‌کننده محل آخرین تماشا را ذخیره می‌کند تا ادامه از همان‌جا ممکن باشد.',
                  'متن ویدیو را دنبال کن یا روی هر بخش کلیک کن تا ویدیو به همان لحظه برود.',
                  'نکات استاد و تمرین‌های جلسه را مرور کن و جزوهٔ جلسه را برای مرور سریع بخوان.',
                  'جلسه را دیده‌شده علامت بزن تا پیشرفتت در همین مرورگر ذخیره شود.',
                ].map((item, index) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[13.5px] leading-7 text-[var(--ink-2)]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[12px] font-bold text-[var(--brand)]">
                      {toPersianDigits(index + 1)}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="developer-panel">
            <div className="flex flex-col items-center text-center">
              <img
                src={site.developer.avatar}
                alt={`تصویر ${site.developer.name}`}
                className="avatar avatar-lg"
              />
              <span className="eyebrow mt-5">{site.developer.credit}</span>
              <h2 className="mt-2 text-xl font-extrabold text-[var(--ink)]">
                {site.developer.name}
              </h2>
              <p className="mt-1 text-[12.5px] font-semibold text-[var(--brand)]">
                {site.developer.role}
              </p>
              <p className="mt-3 text-[13px] leading-7 text-[var(--muted)]">{site.developer.bio}</p>
              <div className="mt-5 flex w-full flex-col gap-2">
                <a
                  href={site.developer.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary w-full"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  گفت‌وگو در تلگرام
                </a>
                <a
                  href={site.developer.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline w-full"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  گیت‌هاب
                </a>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[var(--rule)] pt-5 text-center">
              <div>
                <p className="text-lg font-bold text-[var(--ink)]">
                  {toPersianDigits(SITE_STATS.classes)}
                </p>
                <p className="text-[12px] text-[var(--muted)]">کلاس</p>
              </div>
              <div>
                <p className="text-lg font-bold text-[var(--ink)]">
                  {toPersianDigits(SITE_STATS.sessions)}
                </p>
                <p className="text-[12px] text-[var(--muted)]">جلسه</p>
              </div>
              <div>
                <p className="text-lg font-bold text-[var(--ink)]">
                  {toPersianDigits(SITE_STATS.tasks)}
                </p>
                <p className="text-[12px] text-[var(--muted)]">تمرین</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="page-shell pt-10">
        <div className="developer-panel">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">مشارکت در پروژه</span>
              <h2 className="section-title mt-2 text-[var(--ink)]">
                توسعه‌دهندگان: وحید کریمی ... جای شما خالی است!
              </h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-8 text-[var(--muted)]">
                همین الان پیام دهید تا در توسعه و پرورش کلاسور کمک کنید. کلاسور یک پروژهٔ شخصی
                است، اما قرار نیست تنها بماند؛ هر کسی می‌تواند بخشی از آن را بهتر کند.
              </p>
            </div>
            <a
              href={site.developer.telegram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              پیام در تلگرام
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {waysToHelp.map((way) => (
              <div key={way.title} className="contribution-box">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                    <way.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-bold text-[var(--ink)]">{way.title}</h3>
                    <p className="mt-1 text-[13px] leading-7 text-[var(--muted)]">{way.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 inline-flex items-start gap-2 text-[12.5px] leading-6 text-[var(--muted)]">
            <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" aria-hidden="true" />
            برای هر مشارکت، ارسال ویدیو یا جزوه، اسم صاحب محتوا در همان صفحه آورده می‌شود. آیدی
            تلگرام: <span dir="ltr" className="font-semibold text-[var(--ink-2)]">{site.developer.telegramHandle}</span>
          </p>
        </div>
      </section>

      <section className="page-shell pt-10">
        <div className="card flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <span className="eyebrow">شروع کن</span>
            <h2 className="section-title mt-2 text-[var(--ink)]">آماده‌ای اولین جلسه را ببینی؟</h2>
            <p className="mt-2 text-[13px] text-[var(--muted)]">
              {toPersianDigits(SITE_STATS.classes)} کلاس و {toPersianDigits(SITE_STATS.sessions)} جلسه
              منتظر توست.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onGoClasses} className="btn btn-primary">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              دیدن کلاس‌ها
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={site.developer.telegram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              تماس
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
