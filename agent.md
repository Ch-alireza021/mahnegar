# MahNegar agent notes

This file records site metadata, SEO, and the bilingual content contract.

## Product

- Persian name: ماه‌نگار
- English name: MahNegar
- Persian tagline: همراه هوشمند سلامت و چرخه قاعدگی شما
- English tagline: Your Smart Menstrual Cycle & Wellness Companion
- Default locale: `fa`
- Alternate locale: `en`
- Language switch: client-side, no full page reload
- Persistence: guest locale in `localStorage` key `mahnegar.locale`; signed-in locale in `users.locale`

## SEO metadata

Canonical public URL: `https://mahnegar.vercel.app`

Default document title:

- FA: ماه‌نگار | همراه هوشمند سلامت و چرخه قاعدگی
- EN: MahNegar | Smart Menstrual Cycle & Wellness Companion

Default description:

- FA: ماه‌نگار وب‌اپ دوزبانه برای پیگیری چرخه قاعدگی، ثبت روزانه، تقویم شمسی و میلادی، پیش‌بینی و گزارش سلامت است.
- EN: MahNegar is a bilingual web app for cycle tracking, daily logs, Jalali and Gregorian calendars, prediction, and wellness reports.

Open Graph:

- type: website
- locale: fa_IR
- alternateLocale: en_US
- siteName: MahNegar
- title: ماه‌نگار
- description: همراه هوشمند سلامت و چرخه قاعدگی شما

Twitter:

- card: summary
- title: ماه‌نگار
- description: همراه هوشمند سلامت و چرخه قاعدگی شما

Keywords: ماه‌نگار, MahNegar, چرخه قاعدگی, period tracker, تقویم شمسی

Robots:

- index and follow `/`, `/login`, `/register`
- disallow authenticated app routes and `/api`

Sitemap:

- `/`
- `/login`
- `/register`

Source files: `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/locales/fa.json`, `src/locales/en.json`.

## Dates

Stored dates are ISO Gregorian `YYYY-MM-DD`. Display uses Jalali for Persian by default and Gregorian for English by default. Settings can override the calendar independently. Changing language must not rewrite stored logs.

## Visual template

The interface follows a soft wellness look: cream background, blush and lavender cards, rounded tiles, and a calm landing page. Brand names stay MahNegar / ماه‌نگار.

Each signed-in section has its own cheerful pastel theme, banner emoji, and accent color. Daily log option cards use feeling icons, including a hot water bottle for abdominal pain. Persian UI uses the rounded Baloo Bhaijaan 2 font.

Users can keep the default Blossom look or switch palettes in Settings. Young palettes: Blossom, Candy, Sunshine. Calm and readable palettes: Garden, Linen, Quiet ocean, Soft dusk. Those palettes use higher contrast, larger type, Vazirmatn for Persian, and no decorative emojis. Theme is stored in `localStorage` key `mahnegar.theme` and on `users.theme`.

## Medical boundary

MahNegar is a wellness awareness tool. Copy in both languages states that predictions are estimates and not medical advice.
