# webcifra.com

Персональний сайт‑портфоліо Олександра Чернікова, FullStack‑розробника.

**Стек:** Astro (без UI‑фреймворків) · Tailwind CSS v4 · Lucide / Phosphor icons · self‑hosted шрифти (Unbounded, Onest, JetBrains Mono).

## Команди

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # статичний білд у dist/
npm run preview
```

## Мови

- `/` — українська (за замовчуванням), `/en/` — англійська.
- За мовою браузера не перенаправляємо (щоб Google індексував українську версію); `/` веде на `/en/` лише тих, хто сам обрав англійську.
- Ручний вибір мови зберігається в `localStorage` (`lang`).
- Усі тексти — `src/i18n/ui.ts`.

## Контент

- Контакти та стек — `src/data/site.ts`
- Роботи (тексти, посилання, скріншоти) — `src/data/works.ts`, зображення — `src/assets/works/`
  Порожній `url` приховує кнопку «Відкрити сайт».

## Бренд

Логотип — знак у стилі семисегментного індикатора («цифра»), що складає літеру **w**; акцентний сегмент — `#3038FF`.
Компоненти: `src/components/LogoMark.astro`, `src/components/Logo.astro`, фавікон — `public/favicon.svg`.

## Деплой

Vercel: Framework preset **Astro**, Build `npm run build`, Output `dist`.
