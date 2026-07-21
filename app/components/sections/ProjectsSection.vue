<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="container">
      <div class="section__head" v-reveal>
        <p class="section__eyebrow">Портфолио</p>
        <h2 id="projects-title" class="section__title">Проекты с понятным результатом</h2>
        <p class="section__lead">
          Крупные кейсы: задача, интерфейс, эффект для бизнеса и стек. Новые проекты можно
          добавлять в data-файлы без переписывания страницы.
        </p>
      </div>

      <div class="projects">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="card project" v-reveal
          :style="{ transitionDelay: `${index * 50}ms` }"
        >
          <div class="project__media">
            <ProjectMockup :type="project.id" :title="project.title" />
          </div>

          <div class="project__body">
            <h3 class="project__title">{{ project.title }}</h3>
            <p class="project__desc">{{ project.description }}</p>

            <div class="project__results">
              <p class="project__label">Результат</p>
              <ul>
                <li v-for="result in project.results" :key="result">{{ result }}</li>
              </ul>
            </div>

            <div class="project__stack">
              <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
            </div>

            <a
              v-if="project.link"
              class="project__link"
              :href="project.link.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ project.link.label }}
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  display: grid;
  gap: 1.25rem;
}

.project {
  overflow: hidden;
}

.project:hover {
  transform: translateY(-2px);
}

.project__media {
  min-height: 300px;
  background: var(--bg-soft);
  border-bottom: 1px solid var(--border);
}

.project__body {
  padding: 1.4rem 1.35rem 1.55rem;
}

.project__title {
  margin-bottom: 0.75rem;
  font-size: 1.3rem;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.project__desc {
  color: var(--text-muted);
  margin-bottom: 1.25rem;
}

.project__label {
  margin-bottom: 0.55rem;
  color: var(--success);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.project__results ul {
  display: grid;
  gap: 0.45rem;
  margin-bottom: 1.2rem;
}

.project__results li {
  position: relative;
  padding-left: 1rem;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.project__results li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.project__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.chip {
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
  color: var(--text-muted);
  font-size: 0.78rem;
  font-weight: 600;
}

.project__link {
  display: inline-flex;
  margin-top: 1.1rem;
  color: var(--accent);
  font-weight: 650;
}

.project__link:hover {
  color: var(--accent-hover);
}

@media (min-width: 900px) {
  .project {
    display: grid;
    grid-template-columns: 1.05fr 1fr;
  }

  .project__media {
    min-height: 100%;
    border-bottom: 0;
    border-right: 1px solid var(--border);
  }

  .project__body {
    padding: 1.75rem;
  }

  .project:nth-child(even) .project__media {
    order: 2;
    border-right: 0;
    border-left: 1px solid var(--border);
  }
}
</style>
