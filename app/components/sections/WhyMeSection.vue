<script setup lang="ts">
import { whyMePoints } from '~/data/process'
</script>

<template>
  <section id="why" class="section why" aria-labelledby="why-title">
    <div class="container why__grid">
      <div class="section__head" v-reveal>
        <p class="section__eyebrow">Почему со мной</p>
        <h2 id="why-title" class="section__title">
          Не пропадаю после первого сообщения и не отдаю «код без результата»
        </h2>
        <p class="section__lead">
          Главное ощущение работы со мной — спокойный технический партнёр, которому можно
          доверить идею или проблемный проект.
        </p>
      </div>

      <ul class="why__list">
        <li
          v-for="(point, index) in whyMePoints"
          :key="point"
          class="card why__item" v-reveal
          :style="{ transitionDelay: `${index * 40}ms` }"
        >
          <span class="why__check" aria-hidden="true" />
          <p>{{ point }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.why {
  background: rgba(18, 28, 45, 0.35);
}

.why__grid {
  display: grid;
  gap: 2rem;
}

.why__list {
  display: grid;
  gap: 0.85rem;
}

.why__item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.9rem;
  align-items: start;
  padding: 1.1rem 1.2rem;
}

.why__item:hover {
  transform: translateY(-2px);
}

.why__check {
  width: 18px;
  height: 18px;
  margin-top: 0.2rem;
  border-radius: 50%;
  background: var(--success-soft);
  border: 1.5px solid var(--success);
  position: relative;
}

.why__check::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 8px;
  border: solid var(--success);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}

.why__item p {
  color: var(--text-muted);
  font-size: 1rem;
}

@media (min-width: 900px) {
  .why__grid {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: start;
    gap: 3rem;
  }

  .section__head {
    margin-bottom: 0;
  }
}
</style>
