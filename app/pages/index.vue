<script setup lang="ts">
useSeoMeta({
  title: 'Дмитрий — разработка под ключ: боты, автоматизация, веб-сервисы',
  description:
    'Full-stack разработчик и технический партнёр для бизнеса. Telegram-боты, веб-сервисы, личные кабинеты, интеграции и AI. От идеи до запуска на сервере.',
  ogTitle: 'Дмитрий — разработка под ключ: боты, автоматизация, веб-сервисы',
  ogDescription:
    'Автоматизирую бизнес-процессы, создаю ботов и веб-сервисы под ключ. Берусь за нестандартные задачи и довожу до результата.',
  twitterCard: 'summary_large_image',
})

const config = useRuntimeConfig()
useSeoMeta({
  ogUrl: config.public.siteUrl,
})
</script>

<template>
  <div>
    <SectionsHeroSection />
    <SectionsServicesSection />
    <SectionsWhyMeSection />
    <SectionsProjectsSection />
    <SectionsReviewsSection />
    <SectionsProcessSection />
    <SectionsContactSection />
  </div>
</template>
