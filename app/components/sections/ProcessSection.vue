<script setup lang="ts">
import { processSteps } from '~/data/process'
</script>

<template>
  <section id="process" class="section" aria-labelledby="process-title">
    <div class="container">
      <div class="section__head" v-reveal>
        <p class="section__eyebrow">Как начинается работа</p>
        <h2 id="process-title" class="section__title">Прозрачный путь от задачи до результата</h2>
        <p class="section__lead">
          Без сюрпризов: сначала договорённости, потом рабочий этап, затем проверка и запуск.
        </p>
      </div>

      <ol class="steps">
        <li
          v-for="(step, index) in processSteps"
          :key="step.id"
          class="card step" v-reveal
          :style="{ transitionDelay: `${index * 40}ms` }"
        >
          <span class="step__num">{{ step.id }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.steps {
  display: grid;
  gap: 0.9rem;
  counter-reset: none;
}

.step {
  padding: 1.25rem 1.3rem 1.4rem;
}

.step:hover {
  transform: translateY(-2px);
}

.step__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-bottom: 0.9rem;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 750;
  font-size: 0.9rem;
}

.step h3 {
  margin-bottom: 0.45rem;
  font-size: 1.05rem;
  font-weight: 700;
}

.step p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

@media (min-width: 800px) {
  .steps {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

@media (min-width: 720px) and (max-width: 799px) {
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
