<script setup lang="ts">
import { reviews, reviewsSummary } from '~/data/reviews'
</script>

<template>
  <section id="reviews" class="section" aria-labelledby="reviews-title">
    <div class="container">
      <div class="reviews__head" v-reveal>
        <div>
          <p class="section__eyebrow">Отзывы</p>
          <h2 id="reviews-title" class="section__title">Что говорят клиенты</h2>
        </div>
        <div class="rating" aria-label="Рейтинг на Авито">
          <strong>{{ reviewsSummary.rating }}</strong>
          <span>{{ reviewsSummary.count }} отзывов · {{ reviewsSummary.source }}</span>
        </div>
      </div>

      <div class="reviews">
        <blockquote
          v-for="(review, index) in reviews"
          :key="review.id"
          class="card review" v-reveal
          :style="{ transitionDelay: `${index * 40}ms` }"
        >
          <p>«{{ review.quote }}»</p>
        </blockquote>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reviews__head {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

.rating {
  display: inline-flex;
  flex-direction: column;
  gap: 0.2rem;
  width: fit-content;
  padding: 0.9rem 1.1rem;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
}

.rating strong {
  font-size: 1.75rem;
  color: var(--success);
  line-height: 1;
}

.rating span {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.reviews {
  display: grid;
  gap: 1rem;
}

.review {
  padding: 1.25rem 1.3rem;
}

.review:hover {
  transform: translateY(-2px);
}

.review p {
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.55;
}

@media (min-width: 720px) {
  .reviews {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .reviews__head {
    flex-direction: row;
    justify-content: space-between;
    align-items: end;
  }
}

@media (min-width: 1024px) {
  .reviews {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
