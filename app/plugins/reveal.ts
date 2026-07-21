import type { Directive } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.client) {
    document.documentElement.classList.add('js')
  }

  let observer: IntersectionObserver | null = null

  if (import.meta.client) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
  }

  const vReveal: Directive<HTMLElement> = {
    getSSRProps() {
      return { class: 'reveal' }
    },
    mounted(el) {
      el.classList.add('reveal')
      if (!observer) {
        el.classList.add('is-visible')
        return
      }

      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible')
      } else {
        observer.observe(el)
      }
    },
  }

  nuxtApp.vueApp.directive('reveal', vReveal)
})
