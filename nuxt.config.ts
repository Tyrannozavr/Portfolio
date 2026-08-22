// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: false },

  modules: ['@nuxtjs/sitemap'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Дмитрий — разработка под ключ: боты, автоматизация, веб-сервисы',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Full-stack разработчик и технический партнёр для бизнеса. Telegram-боты, веб-сервисы, личные кабинеты, интеграции и AI. От идеи до запуска на сервере.',
        },
        { name: 'theme-color', content: '#0B1220' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        {
          property: 'og:title',
          content: 'Дмитрий — разработка под ключ: боты, автоматизация, веб-сервисы',
        },
        {
          property: 'og:description',
          content:
            'Автоматизирую бизнес-процессы, создаю ботов и веб-сервисы под ключ. Берусь за нестандартные задачи и довожу до результата.',
        },
        { property: 'og:site_name', content: 'Дмитрий — разработка под ключ' },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'Дмитрий — разработка под ключ',
        },
        {
          name: 'twitter:description',
          content:
            'Telegram-боты, веб-сервисы, интеграции и автоматизация для бизнеса. От идеи до запуска.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: '',
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    smtpPass: '',
    mailFrom: '',
    mailTo: '',
    leadRateLimitWindowMs: 60_000,
    leadRateLimitMax: 5,
    public: {
      siteUrl: 'http://localhost:3000',
      telegramUsername: '',
      emailContact: '',
      yandexMetrikaId: '',
    },
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://example.com',
  },

  sitemap: {
    defaults: {
      changefreq: 'monthly',
      priority: 0.8,
    },
    zeroRuntime: true,
  },

  nitro: {
    prerender: {
      routes: ['/', '/privacy'],
      crawlLinks: true,
    },
  },
})
