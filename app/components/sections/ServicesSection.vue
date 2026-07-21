<script setup lang="ts">
import { services } from '~/data/services'
</script>

<template>
  <section id="services" class="section" aria-labelledby="services-title">
    <div class="container">
      <div class="section__head" v-reveal>
        <p class="section__eyebrow">Что я решаю</p>
        <h2 id="services-title" class="section__title">
          Задачи, которые превращаю в рабочие системы
        </h2>
        <p class="section__lead">
          Не список технологий, а конкретные результаты для бизнеса: меньше ручной работы,
          прозрачные процессы и запущенный продукт.
        </p>
      </div>

      <div class="services">
        <article
          v-for="(item, index) in services"
          :key="item.id"
          class="card service" v-reveal
          :style="{ transitionDelay: `${index * 40}ms` }"
        >
          <span class="service__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="service__title">{{ item.title }}</h3>
          <p class="service__text">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  display: grid;
  gap: 1rem;
}

.service {
  padding: 1.4rem 1.35rem 1.5rem;
}

.service:hover {
  transform: translateY(-2px);
}

.service__index {
  display: inline-block;
  margin-bottom: 1rem;
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.service__title {
  margin-bottom: 0.65rem;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.service__text {
  color: var(--text-muted);
  font-size: 0.975rem;
}

@media (min-width: 720px) {
  .services {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .services {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
