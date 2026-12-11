import type { ImageMetadata } from 'astro';
import modemMiniapp from '../assets/works/modem-miniapp.jpg';
import smartEnergy from '../assets/works/smart-energy.jpg';
import burners from '../assets/works/burners.jpg';
import modemStore from '../assets/works/modem-store.jpg';
import gosai from '../assets/works/gosai-removals.jpg';

type Localized<T> = { uk: T; en: T };

export interface Work {
  slug: string;
  title: string;
  /** Посилання на живий сайт. Порожній рядок — кнопка не показується. */
  url: string;
  year: string;
  kind: 'desktop' | 'phone';
  image: ImageMetadata;
  /** Колір фону під скріншотом */
  tone: string;
  type: Localized<string>;
  summary: Localized<string>;
  did: Localized<string[]>;
  stack: string[];
}

export const works: Work[] = [
  {
    slug: 'modem-hub-miniapp',
    title: 'Modem Hub',
    url: 'https://kyiv-modem-build.vercel.app',
    year: '2026',
    kind: 'phone',
    image: modemMiniapp,
    tone: '#0b2230',
    type: { uk: 'Telegram Mini App · e‑commerce', en: 'Telegram Mini App · e‑commerce' },
    summary: {
      uk: 'Магазин 4G/5G‑обладнання, що працює прямо всередині Telegram. Клієнт обирає товар і оформлює замовлення без встановлення застосунку, а власник отримує заявку в чат за секунди.',
      en: 'A 4G/5G hardware store that runs right inside Telegram. Customers browse and order without installing anything, and the owner gets the order in chat within seconds.',
    },
    did: {
      uk: [
        'Serverless API на Vercel Functions з авторизацією через Telegram initData',
        'Адмінка каталогу: медіа у Vercel Blob, автопереклад товарів через DeepL',
        'Синхронізація замовлень з Google Sheets і сповіщення через бота',
        'Інтерфейс трьома мовами з фільтрами, кошиком і checkout',
      ],
      en: [
        'Serverless API on Vercel Functions with Telegram initData auth',
        'Catalog admin: media in Vercel Blob, automatic product translation via DeepL',
        'Order sync to Google Sheets and bot notifications',
        'Three‑language UI with filters, cart and checkout',
      ],
    },
    stack: ['Telegram Mini Apps', 'Vercel Functions', 'Vercel Blob', 'Tailwind CSS', 'Google Sheets API'],
  },
  {
    slug: 'smart-energy',
    title: 'Smart Energy',
    url: 'https://smart-energy-tau.vercel.app',
    year: '2026',
    kind: 'desktop',
    image: smartEnergy,
    tone: '#e9e2d8',
    type: { uk: 'Корпоративний сайт виробника', en: 'Manufacturer corporate website' },
    summary: {
      uk: 'Сайт українського виробника енергозберігаючих керамічних блоків S‑Blok®. Понад 20 сторінок: каталог, калькулятор, окремі зони для архітекторів і клієнтів, база знань.',
      en: 'Website for a Ukrainian manufacturer of energy‑efficient S‑Blok® ceramic blocks. 20+ pages: product catalog, cost calculator, dedicated zones for architects and clients, knowledge base.',
    },
    did: {
      uk: [
        'Калькулятор вартості матеріалів для будівництва',
        'Модульна система HTML‑компонентів для 20+ сторінок',
        'Відеообкладинка, плавний скрол, анімації появи',
        'Оптимізація зображень через sharp і self‑hosted шрифти',
      ],
      en: [
        'Construction materials cost calculator',
        'Modular HTML component system for 20+ pages',
        'Video hero, smooth scrolling, reveal animations',
        'Image optimization with sharp and self‑hosted fonts',
      ],
    },
    stack: ['Tailwind CSS v4', 'SCSS', 'JavaScript', 'Gulp', 'Swiper', 'Lenis'],
  },
  {
    slug: 'burners',
    title: 'Burners',
    url: 'https://burners-xi.vercel.app',
    year: '2026',
    kind: 'desktop',
    image: burners,
    tone: '#1d0f0a',
    type: { uk: 'Ресторан з онлайн‑замовленням', en: 'Restaurant with online ordering' },
    summary: {
      uk: 'Сайт ресторану піци, бургерів і курки на грилі для англомовного ринку. Сильний бренд‑образ і повний сценарій замовлення: від меню до підтвердження.',
      en: 'Website for a pizza, burger and flame‑grilled chicken restaurant for the English‑speaking market. A bold brand look and a complete ordering flow from menu to confirmation.',
    },
    did: {
      uk: [
        'Меню з категоріями, кошик і оформлення замовлення',
        'Акаунти: реєстрація, вхід, відновлення пароля',
        'Відеофон на головній та адаптив під усі екрани',
        '10 сторінок на компонентній збірці',
      ],
      en: [
        'Categorized menu, cart and checkout',
        'Accounts: sign up, sign in, password recovery',
        'Video background hero and fully responsive layout',
        '10 pages on a component‑based build',
      ],
    },
    stack: ['Tailwind CSS v4', 'JavaScript', 'Gulp', 'HTML components'],
  },
  {
    slug: 'modem-hub-store',
    title: 'Modem Hub Store',
    url: '',
    year: '2026',
    kind: 'desktop',
    image: modemStore,
    tone: '#0a1420',
    type: { uk: 'Інтернет‑магазин з адмін‑панеллю', en: 'Online store with admin panel' },
    summary: {
      uk: 'Повноцінна веб‑версія магазину Modem Hub на Next.js: каталог із фільтрами, сторінки товарів, кошик, оформлення замовлення й власна адмін‑панель.',
      en: 'A full web version of the Modem Hub store on Next.js: filterable catalog, product pages, cart, checkout and a custom admin panel.',
    },
    did: {
      uk: [
        'Next.js App Router з API‑роутами для каталогу й замовлень',
        'Адмінка: CRUD товарів і керування статусами замовлень',
        'Кошик і checkout зі створенням замовлення',
        'Спільна дизайн‑система з Telegram Mini App',
      ],
      en: [
        'Next.js App Router with API routes for catalog and orders',
        'Admin: product CRUD and order status management',
        'Cart and checkout with order creation',
        'Shared design system with the Telegram Mini App',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'REST API'],
  },
  {
    slug: 'gosai-removals',
    title: 'Gosai Removals',
    url: 'https://gosai-removals.vercel.app',
    year: '2026',
    kind: 'desktop',
    image: gosai,
    tone: '#e7e3dc',
    type: { uk: 'Сервісна компанія, Велика Британія', en: 'Service company, United Kingdom' },
    summary: {
      uk: 'Сайт британської компанії з вивозу сміття. Завдання — викликати довіру з першого екрана і довести відвідувача до заявки на розрахунок.',
      en: 'Website for a UK rubbish removal company. The goal: earn trust from the first screen and lead visitors to a quote request.',
    },
    did: {
      uk: [
        'Форма розрахунку вартості з вибором дати',
        'Гід з об’ємів і розмірів, FAQ, відгуки',
        'Швидкі контакти: WhatsApp, Instagram, Facebook',
        'Анімації появи та адаптивна сітка',
      ],
      en: [
        'Quote request form with date picker',
        'Volume & size guide, FAQ, reviews',
        'Quick contacts: WhatsApp, Instagram, Facebook',
        'Reveal animations and responsive grid',
      ],
    },
    stack: ['Tailwind CSS', 'JavaScript', 'AOS', 'Gulp'],
  },
];
