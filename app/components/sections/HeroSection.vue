<script setup lang="ts">
import { trustItems } from '~/data/process'
</script>

<template>
  <section class="hero section" aria-labelledby="hero-title">
    <div class="container hero__grid">
      <div class="hero__content">
        <p class="section__eyebrow">Технический партнёр для бизнеса</p>
        <h1 id="hero-title" class="hero__title">
          Автоматизирую бизнес-процессы, создаю ботов и веб-сервисы под ключ
        </h1>
        <p class="hero__subtitle">
          От идеи до работающего продукта: Telegram-боты, личные кабинеты, интеграции,
          AI-функции, CRM и внутренние сервисы. Берусь за нестандартные задачи, которые
          нужно не просто написать, а запустить и довести до результата.
        </p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="#contact">Обсудить задачу</a>
          <a class="btn btn--ghost" href="#projects">Посмотреть проекты</a>
        </div>

        <ul class="hero__trust" aria-label="Доверие">
          <li v-for="item in trustItems" :key="item">{{ item }}</li>
        </ul>
      </div>

      <div class="hero__visual" aria-hidden="true">
        <div class="hero-panel">
          <div class="hero-panel__bar">
            <span /><span /><span />
            <p>Кабинет заказов · live</p>
          </div>
          <div class="hero-panel__body">
            <div class="hero-panel__sidebar">
              <div class="pill active">Заказы</div>
              <div class="pill">Документы</div>
              <div class="pill">Оплаты</div>
              <div class="pill">Клиенты</div>
            </div>
            <div class="hero-panel__main">
              <div class="stat-row">
                <div class="stat">
                  <span>В работе</span>
                  <strong>24</strong>
                </div>
                <div class="stat">
                  <span>Ожидают оплату</span>
                  <strong>7</strong>
                </div>
                <div class="stat accent">
                  <span>Сегодня</span>
                  <strong>+12</strong>
                </div>
              </div>
              <div class="table">
                <div class="table__row head">
                  <span>Заказ</span>
                  <span>Статус</span>
                  <span>Сумма</span>
                </div>
                <div class="table__row">
                  <span>#10482</span>
                  <span class="badge ok">Оплачен</span>
                  <span>148 000 ₽</span>
                </div>
                <div class="table__row">
                  <span>#10481</span>
                  <span class="badge wait">Документы</span>
                  <span>62 400 ₽</span>
                </div>
                <div class="table__row">
                  <span>#10480</span>
                  <span class="badge progress">Сборка</span>
                  <span>91 200 ₽</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: 3rem;
  padding-bottom: 4rem;
}

.hero__grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
}

.hero__title {
  max-width: 16ch;
  font-size: clamp(2rem, 5vw, 3.35rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
}

.hero__subtitle {
  max-width: 48ch;
  margin-top: 1.25rem;
  color: var(--text-muted);
  font-size: 1.05rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.hero__trust {
  display: grid;
  gap: 0.65rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

.hero__trust li {
  position: relative;
  padding-left: 1.1rem;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.hero__trust li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.hero-panel {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.hero-panel__bar {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--border);
  background: var(--bg-soft);
}

.hero-panel__bar span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--border-strong);
}

.hero-panel__bar p {
  margin-left: 0.5rem;
  color: var(--text-muted);
  font-size: 0.8rem;
}

.hero-panel__body {
  display: grid;
  grid-template-columns: 120px 1fr;
  min-height: 280px;
}

.hero-panel__sidebar {
  display: grid;
  align-content: start;
  gap: 0.45rem;
  padding: 1rem 0.75rem;
  border-right: 1px solid var(--border);
  background: rgba(9, 15, 26, 0.45);
}

.pill {
  padding: 0.55rem 0.65rem;
  border-radius: 10px;
  color: var(--text-muted);
  font-size: 0.78rem;
  font-weight: 600;
}

.pill.active {
  background: var(--accent-soft);
  color: var(--text);
}

.hero-panel__main {
  padding: 1rem;
}

.stat-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.55rem;
  margin-bottom: 1rem;
}

.stat {
  padding: 0.75rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border);
}

.stat span {
  display: block;
  color: var(--text-muted);
  font-size: 0.7rem;
  margin-bottom: 0.25rem;
}

.stat strong {
  font-size: 1.1rem;
}

.stat.accent {
  border-color: rgba(34, 199, 168, 0.35);
  background: var(--success-soft);
}

.table {
  display: grid;
  gap: 0.35rem;
}

.table__row {
  display: grid;
  grid-template-columns: 1fr 1.1fr 0.9fr;
  gap: 0.5rem;
  padding: 0.7rem 0.75rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.02);
  font-size: 0.8rem;
}

.table__row.head {
  color: var(--text-muted);
  background: transparent;
  padding-bottom: 0.25rem;
}

.badge {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 650;
}

.badge.ok {
  color: var(--success);
  background: var(--success-soft);
}

.badge.wait {
  color: var(--warn);
  background: rgba(242, 184, 75, 0.14);
}

.badge.progress {
  color: var(--accent);
  background: var(--accent-soft);
}

@media (min-width: 960px) {
  .hero {
    padding-top: 4.5rem;
    padding-bottom: 5.5rem;
  }

  .hero__grid {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 3rem;
  }

  .hero__trust {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .hero-panel__body {
    grid-template-columns: 1fr;
  }

  .hero-panel__sidebar {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }

  .stat-row {
    grid-template-columns: 1fr;
  }
}
</style>
