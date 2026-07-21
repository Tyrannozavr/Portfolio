<script setup lang="ts">
import { budgetOptions, urgencyOptions } from '~/data/process'

const form = reactive({
  name: '',
  contact: '',
  email: '',
  message: '',
  budget: 'unknown',
  urgency: 'not_urgent',
  website: '', // honeypot
})

const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const errorMessage = ref('')

async function onSubmit() {
  if (status.value === 'loading') return

  status.value = 'loading'
  errorMessage.value = ''

  try {
    await $fetch('/api/lead', {
      method: 'POST',
      body: { ...form },
    })
    status.value = 'success'
    form.name = ''
    form.contact = ''
    form.email = ''
    form.message = ''
    form.budget = 'unknown'
    form.urgency = 'not_urgent'
    form.website = ''
  } catch (error: unknown) {
    status.value = 'error'
    const err = error as { data?: { statusMessage?: string }; statusMessage?: string }
    errorMessage.value =
      err?.data?.statusMessage ||
      err?.statusMessage ||
      'Не удалось отправить заявку. Попробуйте ещё раз или напишите в Telegram.'
  }
}
</script>

<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="container contact__grid">
      <div v-reveal>
        <p class="section__eyebrow">Контакты</p>
        <h2 id="contact-title" class="section__title">
          Есть идея, ручной процесс или проект, который нужно срочно оживить?
        </h2>
        <p class="section__lead">
          Опишите задачу своими словами. Я бесплатно оценю, можно ли её реализовать, какие
          есть варианты, сколько это займёт времени и какой будет ориентир по стоимости.
        </p>
      </div>

      <div class="card contact__form-wrap" v-reveal>
        <div v-if="status === 'success'" class="success">
          <p class="success__title">Спасибо! Заявка отправлена</p>
          <p>
            Я свяжусь с вами в ближайшее время. Если удобнее — можете продублировать задачу
            в Telegram.
          </p>
          <button class="btn btn--ghost" type="button" @click="status = 'idle'">
            Отправить ещё одну задачу
          </button>
        </div>

        <form v-else class="form" @submit.prevent="onSubmit">
          <div class="hp-field" aria-hidden="true">
            <label for="website">Website</label>
            <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
          </div>

          <div class="field">
            <label for="name">Имя</label>
            <input id="name" v-model="form.name" type="text" name="name" required maxlength="80" placeholder="Как к вам обращаться" />
          </div>

          <div class="field">
            <label for="contact">Telegram или телефон</label>
            <input
              id="contact"
              v-model="form.contact"
              type="text"
              name="contact"
              required
              maxlength="120"
              placeholder="@username или +7..."
            />
          </div>

          <div class="field">
            <label for="email">Email <span class="optional">необязательно</span></label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              name="email"
              maxlength="120"
              placeholder="name@company.com"
            />
          </div>

          <div class="field">
            <label for="message">Что нужно сделать</label>
            <textarea
              id="message"
              v-model="form.message"
              name="message"
              required
              rows="5"
              maxlength="4000"
              placeholder="Коротко опишите задачу, текущую ситуацию и желаемый результат"
            />
          </div>

          <div class="field-row">
            <div class="field">
              <label for="budget">Бюджет</label>
              <select id="budget" v-model="form.budget" name="budget" required>
                <option v-for="option in budgetOptions" :key="option.value" :value="option.value">
                  {{ option.label }}
                </option>
              </select>
            </div>

            <div class="field">
              <label for="urgency">Срочность</label>
              <select id="urgency" v-model="form.urgency" name="urgency" required>
                <option v-for="option in urgencyOptions" :key="option.value" :value="option.value">
                  {{ option.label }}
                </option>
              </select>
            </div>
          </div>

          <p v-if="status === 'error'" class="form__error" role="alert">
            {{ errorMessage }}
          </p>

          <button class="btn btn--primary btn--full" type="submit" :disabled="status === 'loading'">
            {{ status === 'loading' ? 'Отправляю...' : 'Получить оценку задачи' }}
          </button>

          <p class="form__note">
            Нажимая кнопку, вы соглашаетесь с
            <NuxtLink to="/privacy">политикой обработки персональных данных</NuxtLink>.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding-bottom: 5.5rem;
}

.contact__grid {
  display: grid;
  gap: 2rem;
}

.contact__form-wrap {
  padding: 1.4rem;
}

.form {
  display: grid;
  gap: 1rem;
}

.field {
  display: grid;
  gap: 0.45rem;
}

.field label {
  font-size: 0.9rem;
  font-weight: 650;
}

.optional {
  color: var(--text-muted);
  font-weight: 500;
}

.field input,
.field textarea,
.field select {
  width: 100%;
  padding: 0.85rem 0.95rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: rgba(9, 15, 26, 0.55);
  outline: none;
  transition: border-color 0.2s ease;
}

.field input:focus,
.field textarea:focus,
.field select:focus {
  border-color: var(--accent);
}

.field textarea {
  resize: vertical;
  min-height: 140px;
}

.field-row {
  display: grid;
  gap: 1rem;
}

.form__error {
  padding: 0.75rem 0.9rem;
  border-radius: 12px;
  background: rgba(242, 184, 75, 0.12);
  border: 1px solid rgba(242, 184, 75, 0.35);
  color: var(--warn);
  font-size: 0.92rem;
}

.form__note {
  color: var(--text-muted);
  font-size: 0.82rem;
  text-align: center;
}

.form__note a {
  color: var(--accent);
}

.success {
  display: grid;
  gap: 0.9rem;
  padding: 0.5rem 0.25rem;
}

.success__title {
  font-size: 1.25rem;
  font-weight: 750;
  color: var(--success);
}

.success p {
  color: var(--text-muted);
}

@media (min-width: 900px) {
  .contact__grid {
    grid-template-columns: 0.95fr 1.05fr;
    align-items: start;
    gap: 3rem;
  }

  .contact__form-wrap {
    padding: 1.75rem;
  }

  .field-row {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
