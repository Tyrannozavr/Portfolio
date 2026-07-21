<script setup lang="ts">
import { siteBrand } from '~/data/site'

const config = useRuntimeConfig()
const year = new Date().getFullYear()

const telegramHref = computed(() => {
  const username = config.public.telegramUsername
  return username ? `https://t.me/${username}` : '#contact'
})

const emailHref = computed(() => {
  const email = config.public.emailContact
  return email ? `mailto:${email}` : '#contact'
})
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <p class="footer__name">{{ siteBrand.full }}</p>
        <p class="footer__text">
          Автоматизация, боты, веб-сервисы и интеграции для бизнеса. От идеи до запуска.
        </p>
      </div>

      <div class="footer__cols">
        <div>
          <p class="footer__label">Навигация</p>
          <ul class="footer__list">
            <li><a href="/#services">Услуги</a></li>
            <li><a href="/#projects">Проекты</a></li>
            <li><a href="/#reviews">Отзывы</a></li>
            <li><a href="/#contact">Контакты</a></li>
          </ul>
        </div>
        <div>
          <p class="footer__label">Связь</p>
          <ul class="footer__list">
            <li>
              <a :href="telegramHref">Telegram</a>
            </li>
            <li>
              <a :href="emailHref">Email</a>
            </li>
            <li>
              <NuxtLink to="/privacy">Политика конфиденциальности</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} {{ siteBrand.name }}. Все права защищены.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 3.5rem 0 2rem;
  border-top: 1px solid var(--border);
  background: #090f1a;
}

.footer__inner {
  display: grid;
  gap: 2rem;
}

.footer__name {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.65rem;
}

.footer__text {
  max-width: 36ch;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.footer__cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.footer__label {
  margin-bottom: 0.75rem;
  font-size: 0.82rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.footer__list {
  display: grid;
  gap: 0.55rem;
}

.footer__list a {
  color: var(--text-muted);
  transition: color 0.2s ease;
}

.footer__list a:hover {
  color: var(--text);
}

.footer__bottom {
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.875rem;
}

@media (min-width: 800px) {
  .footer__inner {
    grid-template-columns: 1.4fr 1fr;
    align-items: start;
  }
}
</style>
