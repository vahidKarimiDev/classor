# کلاسور | Classor

**آرشیو ویدیو، متن، نکات استاد و تمرین‌های کلاس‌های آنلاین دانشگاه آزاد اسلامی؛ یک‌جا و مرتب.**

[![Deploy to GitHub Pages](https://github.com/vahidKarimiDev/classor/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/vahidKarimiDev/classor/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/نمایش%20زنده-GitHub%20Pages-17624f)](https://vahidkarimidev.github.io/classor/)

<p align="center">
  <a href="https://vahidkarimidev.github.io/classor/">
    <img src="./docs/preview.jpg" alt="پیش‌نمایش صفحهٔ اصلی کلاسور" width="100%" />
  </a>
</p>

## دربارهٔ پروژه

کلاسور یک آرشیو شخصی و فارسی برای مرور راحت‌تر کلاس‌های آنلاین دانشگاه آزاد اسلامی است. هر جلسه فقط یک ویدیو نیست؛ متن هم‌زمان، نکات مهم استاد، تمرین‌ها و جزوهٔ جلسه در کنار ویدیو قرار گرفته‌اند تا مرور و یادگیری راحت‌تر شود.

سایت کاملاً **راست‌به‌چپ (RTL)** است و از فونت محلی **دانا (Dana FaNum)** استفاده می‌کند.

## امکانات

- پخش‌کنندهٔ اختصاصی ویدیو با کنترل‌های فارسی، تغییر سرعت، پرش ۱۰ ثانیه‌ای، تنظیم صدا، تمام‌صفحه و کلیدهای میان‌بر
- ذخیرهٔ خودکار محل آخرین تماشا و ادامهٔ ویدیو از همان لحظه
- متن کامل هر جلسه همراه با زمان دقیق؛ جستجو در متن و پرش ویدیو به همان لحظه
- نکات استاد، تمرین‌ها و جزوهٔ هر جلسه در تب‌های جداگانه
- جستجوی سراسری در کلاس‌ها، جلسه‌ها، متن ویدیو، نکات، تمرین‌ها و جزوه‌ها
- پشتیبانی از ویدیوی محلی، گوگل‌درایو و یوتیوب
- پیگیری پیشرفت تماشا و علامت‌گذاری جلسه‌ها به‌صورت دیده‌شده
- حالت روشن و تاریک، منوی موبایل، چاپ جزوهٔ جلسه و طراحی واکنش‌گرا
- پشتیبانی از لینک‌های مستقیم مانند `?class=computer-fundamentals&session=cf-01&tab=transcript&t=120`

## نمایش زنده

نسخهٔ منتشرشده در GitHub Pages:

**https://vahidkarimidev.github.io/classor/**

## اجرای پروژه روی سیستم خودتان

پیش‌نیاز: Node.js نسخهٔ ۲۰ یا بالاتر

```bash
git clone https://github.com/vahidKarimiDev/classor.git
cd classor
npm ci
npm run dev
```

سپس آدرس `http://127.0.0.1:5173` را باز کنید.

ساخت نسخهٔ نهایی:

```bash
npm run build
npm run preview
```

خروجی build در پوشهٔ `dist` قرار می‌گیرد.

## استقرار در GitHub Pages

استقرار به‌صورت خودکار با GitHub Actions انجام می‌شود:

- فایل workflow: [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)
- با هر `push` روی شاخهٔ `main`، پروژه ساخته و در GitHub Pages منتشر می‌شود.
- اگر Pages هنوز فعال نیست، در ریپازیتوری به **Settings → Pages → Build and deployment** بروید و **Source** را روی **GitHub Actions** بگذارید.
- خروجی هر اجرا در تب **Actions** و آدرس سایت در **Settings → Pages** قابل مشاهده است.

## ویرایش محتوا

همهٔ محتوای کلاس‌ها به‌صورت داده‌های TypeScript در پوشهٔ `src/data/classes` نگهداری می‌شود.

| بخش | مسیر |
| --- | --- |
| فهرست و ترتیب کلاس‌ها | `src/data/classes.ts` |
| اطلاعات هر کلاس و جلسه‌ها | `src/data/classes/*.ts` |
| اطلاعات سایت و توسعه‌دهنده | `src/data/site.ts` |
| کاور کلاس‌ها | `public/covers/` |
| ویدیوی نمونه و تصویر پوستر | `public/media/demo/` |
| تصویر پروفایل | `public/profile/` |

### افزودن ویدیوی گوگل‌درایو

فایل ویدیو را در گوگل‌درایو با دسترسی **«هر کسی که لینک را دارد می‌تواند ببیند»** به اشتراک بگذارید و لینک آن را با تابع `gdrive` در فایل کلاس قرار دهید:

```ts
video: gdrive('https://drive.google.com/file/d/FILE_ID/view?usp=sharing')
```

### افزودن ویدیوی محلی

اگر حجم ویدیو مناسب است، آن را در `public/media/` قرار دهید و به این شکل معرفی کنید:

```ts
video: localVideo('./media/my-video.mp4', './media/my-poster.jpg')
```

## ساختار پروژه

```text
classor/
├─ .github/workflows/deploy.yml   # استقرار خودکار در GitHub Pages
├─ docs/preview.jpg               # تصویر پیش‌نمایش README
├─ public/                        # فایل‌های استاتیک: کاورها، ویدیوها، پروفایل
├─ src/
│  ├─ assets/fonts/               # فونت‌های محلی دانا
│  ├─ components/                 # کامپوننت‌های رابط کاربری
│  ├─ data/                       # داده‌های کلاس‌ها و سایت
│  ├─ types/                      # تایپ‌های TypeScript
│  ├─ utils/                      # ابزارهای قالب‌بندی، ویدیو، ذخیره‌سازی و جستجو
│  ├─ App.tsx
│  ├─ index.css
│  └─ main.tsx
├─ index.html
├─ package.json
└─ vite.config.ts
```

## فناوری‌ها

- React 18
- TypeScript
- Vite 6
- Tailwind CSS 4
- Lucide Icons
- فونت محلی Dana FaNum

## توسعه‌دهنده

طراحی و توسعه با **وحید کریمی**

- GitHub: [@vahidKarimiDev](https://github.com/vahidKarimiDev)
- Telegram: [@v01100001hid](https://t.me/v01100001hid)

---

این پروژه یک آرشیو شخصی است؛ اگر ایده‌ای برای بهتر شدن سایت داری یا ویدیو، جزوه یا خلاصه‌ای از کلاس‌ها داری، از طریق تلگرام پیام بده تا با نام خودت در کلاسور قرار بگیرد.
