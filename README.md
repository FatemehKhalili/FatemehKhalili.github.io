# fatemehkhalili.github.io

سایت شخصی دوزبانه‌ی فاطمه خلیلی (فارسی راست‌چین / English LTR)، ساخته‌شده با [Astro](https://astro.build) و منتشرشده روی GitHub Pages.

## اضافه کردن نمونه‌کار

عکس‌ها را در زیرفولدرهای `Portfolio/` بگذار؛ با هر push خودشان روی سایت می‌آیند:

| فولدر | پرونده |
| --- | --- |
| `Portfolio/CTF` | CTF x EscapeRoom (APACHEE) |
| `Portfolio/Rasta` | آموزش با تصویر (رستا) |
| `Portfolio/Karsoogh` | کارسوق مهرگان |
| `Portfolio/ACM` | ACM Local 2024 |
| `Portfolio/Scout` | Scout (طراحی رابط اپ) |
| `Portfolio/AICup` | AICup |

- فرمت‌ها: PNG، JPG، WebP. ترتیب نمایش بر اساس اسم فایل است (مثلاً `01 Poster.png`). فایلی که اسمش Poster دارد اول می‌آید.
- عنوان زیر هر عکس از اسم فایل ساخته می‌شود. برای عنوان دوزبانه، در `src/data/art.ts` بخش `captions` همان پرونده را پر کن.
- متن هر پرونده هم در `src/data/art.ts` است.

## تنظیمات

- ایمیل، لینک‌ها و فایل PDF رزومه: `src/data/site.ts`
- متن‌های بخش آکادمیک: `src/data/academic.ts`
- متن‌های صفحه‌ی اصلی و رابط: `src/data/ui.ts`
- رنگ‌ها و فونت‌ها: `src/styles/global.css` (بخش Design tokens)

## اجرا روی کامپیوتر

```bash
npm install
npm run dev
```

سایت روی `http://localhost:4321` باز می‌شود. با push به شاخه‌ی `main`، GitHub Actions سایت را می‌سازد و منتشر می‌کند.
