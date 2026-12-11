export const locales = ['uk', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'uk';

export const ui = {
  uk: {
    meta: {
      title: 'webcifra — Олександр Черніков, FullStack‑розробник',
      description:
        'FullStack‑розробник з 5 роками досвіду. Сайти, вебзастосунки, Telegram Mini Apps та AI‑інтеграції — від інтерфейсу до сервера.',
      ogLocale: 'uk_UA',
    },
    nav: {
      works: 'Роботи',
      services: 'Послуги',
      ai: 'AI',
      process: 'Процес',
      contact: 'Контакт',
      cta: 'Обговорити проєкт',
      menu: 'Меню',
      close: 'Закрити',
      home: 'На головну',
    },
    hero: {
      titleA: 'Перетворюю ідеї на',
      titleAccent: 'цифрові',
      titleB: 'продукти, що працюють',
      lead: 'Я Олександр Черніков — FullStack‑розробник. Проєктую та створюю сайти, вебзастосунки й Telegram‑сервіси: від інтерфейсу до API, бази даних і запуску. AI вбудовую туди, де він реально економить час і гроші.',
      primary: 'Подивитися роботи',
      secondary: 'Написати мені',
      yearsLabel: 'років у комерційній розробці',
      facts: [
        { k: 'Full cycle', v: 'Frontend, backend, деплой' },
        { k: 'AI‑first', v: 'LLM у продуктах і процесі' },
        { k: 'Remote', v: 'Україна → весь світ' },
      ],
    },
    works: {
      title: 'Вибрані роботи',
      intro:
        'П’ять проєктів, які добре показують, як я думаю: від Telegram Mini App із serverless‑бекендом до багатосторінкового корпоративного сайту.',
      did: 'Що зроблено',
      stack: 'Стек',
      open: 'Відкрити сайт',
      soon: 'Демо за запитом',
    },
    services: {
      title: 'Чим я можу бути корисним',
      items: [
        {
          icon: 'layers',
          title: 'Сайти, що продають',
          text: 'Лендінги та корпоративні сайти з чистою версткою, швидким завантаженням і SEO‑базою з першого дня.',
        },
        {
          icon: 'app',
          title: 'Вебзастосунки',
          text: 'Інтернет‑магазини, кабінети, адмін‑панелі. Next.js, Astro, TypeScript — з продуманою архітектурою.',
        },
        {
          icon: 'server',
          title: 'Backend і API',
          text: 'REST API, serverless‑функції, авторизація, платежі, інтеграції з CRM, Google Sheets і сторонніми сервісами.',
        },
        {
          icon: 'bot',
          title: 'Telegram‑сервіси',
          text: 'Боти та Mini Apps: каталоги, замовлення, сповіщення й адміністрування прямо в месенджері.',
        },
      ],
    },
    ai: {
      title: 'AI — мій робочий інструмент, а не модне слово',
      text: 'Я щодня працюю з LLM і агентами. Це дозволяє швидше переходити від ідеї до робочого прототипу і додавати в продукти можливості, які ще недавно коштували окремої команди.',
      productTitle: 'У ваших продуктах',
      product: [
        'AI‑асистенти та чат‑боти на базі LLM',
        'Автоматичний переклад і генерація контенту',
        'Пошук і відповіді по вашій базі знань',
        'Автоматизація рутинних процесів і заявок',
      ],
      processTitle: 'У моєму процесі',
      process: [
        'Швидкі прототипи для перевірки гіпотез',
        'AI‑агенти для коду, тестів і рев’ю',
        'Більше уваги архітектурі та деталям',
        'Коротший шлях від брифу до релізу',
      ],
    },
    process: {
      title: 'Як ми працюватимемо',
      steps: [
        { t: 'Розбір задачі', d: 'Зідзвон, цілі бізнесу, аудиторія, обмеження. На виході — зрозумілий план і оцінка.' },
        { t: 'Прототип', d: 'Структура, ключові екрани й технічні рішення. Узгоджуємо до того, як писати код.' },
        { t: 'Розробка', d: 'Ітерації з регулярними демо. Ви бачите прогрес, а не чекаєте на «великий реліз».' },
        { t: 'Запуск і підтримка', d: 'Деплой, аналітика, швидкість, SEO. Залишаюсь на зв’язку після релізу.' },
      ],
    },
    stack: {
      title: 'Технології',
    },
    contact: {
      title: 'Є ідея або задача? Давайте обговоримо.',
      text: 'Розкажіть кілька речень про проєкт — відповім протягом дня з питаннями або першими думками щодо рішення.',
      email: 'Написати на email',
      telegram: 'Telegram',
      github: 'GitHub',
      copy: 'Скопіювати email',
      copied: 'Скопійовано',
    },
    footer: {
      rights: 'Усі права захищені.',
      top: 'Нагору',
    },
    notFound: {
      title: 'Такої сторінки немає',
      text: 'Можливо, її перенесли або посилання застаріло.',
    },
    lang: { label: 'Мова', uk: 'UA', en: 'EN' },
  },

  en: {
    meta: {
      title: 'webcifra — Olexandr Chernikov, FullStack Developer',
      description:
        'FullStack developer with 5 years of experience. Websites, web apps, Telegram Mini Apps and AI integrations — from interface to server.',
      ogLocale: 'en_US',
    },
    nav: {
      works: 'Work',
      services: 'Services',
      ai: 'AI',
      process: 'Process',
      contact: 'Contact',
      cta: 'Start a project',
      menu: 'Menu',
      close: 'Close',
      home: 'Back home',
    },
    hero: {
      titleA: 'I turn ideas into',
      titleAccent: 'digital',
      titleB: 'products that work',
      lead: 'I’m Olexandr Chernikov, a FullStack developer. I design and build websites, web apps and Telegram services — from the interface to the API, database and launch. I bring AI in wherever it genuinely saves time and money.',
      primary: 'See my work',
      secondary: 'Get in touch',
      yearsLabel: 'years of commercial development',
      facts: [
        { k: 'Full cycle', v: 'Frontend, backend, deploy' },
        { k: 'AI‑first', v: 'LLMs in products & workflow' },
        { k: 'Remote', v: 'Ukraine → worldwide' },
      ],
    },
    works: {
      title: 'Selected work',
      intro:
        'Five projects that show how I think — from a Telegram Mini App with a serverless backend to a multi‑page corporate website.',
      did: 'What I built',
      stack: 'Stack',
      open: 'Visit website',
      soon: 'Demo on request',
    },
    services: {
      title: 'How I can help',
      items: [
        {
          icon: 'layers',
          title: 'Websites that sell',
          text: 'Landing pages and company websites with clean code, fast loading and a solid SEO foundation from day one.',
        },
        {
          icon: 'app',
          title: 'Web applications',
          text: 'Online stores, dashboards, admin panels. Next.js, Astro, TypeScript — with architecture that scales.',
        },
        {
          icon: 'server',
          title: 'Backend & APIs',
          text: 'REST APIs, serverless functions, auth, payments, integrations with CRMs, Google Sheets and third‑party services.',
        },
        {
          icon: 'bot',
          title: 'Telegram services',
          text: 'Bots and Mini Apps: catalogs, orders, notifications and admin tools right inside the messenger.',
        },
      ],
    },
    ai: {
      title: 'AI is my working tool, not a buzzword',
      text: 'I work with LLMs and agents every day. That gets ideas to a working prototype faster and lets me add capabilities to products that not long ago required a dedicated team.',
      productTitle: 'In your product',
      product: [
        'AI assistants and LLM‑powered chatbots',
        'Automated translation and content generation',
        'Search and answers over your knowledge base',
        'Automation of routine processes and requests',
      ],
      processTitle: 'In my workflow',
      process: [
        'Rapid prototypes to validate ideas',
        'AI agents for code, tests and review',
        'More focus on architecture and details',
        'A shorter path from brief to release',
      ],
    },
    process: {
      title: 'How we’ll work together',
      steps: [
        { t: 'Discovery', d: 'A call about business goals, audience and constraints. You get a clear plan and estimate.' },
        { t: 'Prototype', d: 'Structure, key screens and technical decisions — agreed before any code is written.' },
        { t: 'Development', d: 'Iterations with regular demos. You see progress instead of waiting for a “big release”.' },
        { t: 'Launch & support', d: 'Deploy, analytics, performance, SEO. I stay in touch after release.' },
      ],
    },
    stack: {
      title: 'Technologies',
    },
    contact: {
      title: 'Have an idea or a task? Let’s talk.',
      text: 'Tell me about your project in a few sentences — I’ll reply within a day with questions or first thoughts on a solution.',
      email: 'Send an email',
      telegram: 'Telegram',
      github: 'GitHub',
      copy: 'Copy email',
      copied: 'Copied',
    },
    footer: {
      rights: 'All rights reserved.',
      top: 'Back to top',
    },
    notFound: {
      title: 'This page doesn’t exist',
      text: 'It may have been moved, or the link is out of date.',
    },
    lang: { label: 'Language', uk: 'UA', en: 'EN' },
  },
} as const;

export type Dict = (typeof ui)[Locale];

export function t(locale: Locale) {
  return ui[locale];
}

export function localePath(locale: Locale, path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === defaultLocale ? clean : `/${locale}${clean === '/' ? '/' : clean}`;
}
