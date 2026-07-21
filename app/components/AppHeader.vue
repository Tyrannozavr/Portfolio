<script setup lang="ts">
import { siteBrand, siteNav } from '~/data/site'

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)

const isHome = computed(() => route.path === '/')

function resolveHref(href: string) {
  return isHome.value ? href : `/${href}`
}

function closeMenu() {
  menuOpen.value = false
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(
  () => route.fullPath,
  () => {
    closeMenu()
  },
)
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="container header__inner">
      <NuxtLink class="header__brand" to="/" @click="closeMenu">
        <span class="header__brand-name">{{ siteBrand.name }}</span>
        <span class="header__brand-tag">{{ siteBrand.tagline }}</span>
      </NuxtLink>

      <nav class="header__nav" aria-label="Основная навигация">
        <a
          v-for="item in siteNav"
          :key="item.href"
          class="header__link"
          :href="resolveHref(item.href)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="header__actions">
        <a class="btn btn--primary header__cta" :href="resolveHref('#contact')">
          Обсудить задачу
        </a>
        <button
          class="header__burger"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          aria-label="Открыть меню"
          @click="menuOpen = !menuOpen"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>

    <div
      id="mobile-menu"
      class="header__mobile"
      :class="{ 'header__mobile--open': menuOpen }"
    >
      <a
        v-for="item in siteNav"
        :key="item.href"
        class="header__mobile-link"
        :href="resolveHref(item.href)"
        @click="closeMenu"
      >
        {{ item.label }}
      </a>
      <a
        class="btn btn--primary btn--full"
        :href="resolveHref('#contact')"
        @click="closeMenu"
      >
        Обсудить задачу
      </a>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--header-h);
  background: rgba(11, 18, 32, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.header--scrolled {
  border-bottom-color: var(--border);
  background: rgba(11, 18, 32, 0.94);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: 100%;
}

.header__brand {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.header__brand-name {
  font-weight: 750;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
}

.header__brand-tag {
  color: var(--text-muted);
  font-size: 0.78rem;
}

.header__nav {
  display: none;
  align-items: center;
  gap: 0.25rem;
}

.header__link {
  padding: 0.5rem 0.7rem;
  border-radius: 10px;
  color: var(--text-muted);
  font-size: 0.92rem;
  font-weight: 550;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.header__link:hover {
  color: var(--text);
  background: var(--accent-soft);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header__cta {
  display: none;
}

.header__burger {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
}

.header__burger span {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
}

.header__mobile {
  display: none;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 1rem 1.25rem;
  background: rgba(11, 18, 32, 0.98);
  border-bottom: 1px solid var(--border);
}

.header__mobile--open {
  display: flex;
}

.header__mobile-link {
  padding: 0.85rem 0.5rem;
  color: var(--text-muted);
  font-weight: 600;
  border-bottom: 1px solid var(--border);
}

.header__mobile-link:last-of-type {
  margin-bottom: 0.5rem;
}

@media (min-width: 960px) {
  .header__nav {
    display: flex;
  }

  .header__cta {
    display: inline-flex;
  }

  .header__burger,
  .header__mobile {
    display: none !important;
  }
}
</style>
