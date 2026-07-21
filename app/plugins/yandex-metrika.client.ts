export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const id = config.public.yandexMetrikaId

  if (!id || !import.meta.client) return

  ;(function (m: any, e: Document, t: string, r: string, i: string) {
    m[i] =
      m[i] ||
      function (...args: unknown[]) {
        ;(m[i].a = m[i].a || []).push(args)
      }
    m[i].l = Date.now()
    for (let j = 0; j < e.scripts.length; j++) {
      if (e.scripts[j].src === r) return
    }
    const k = e.createElement(t) as HTMLScriptElement
    const a = e.getElementsByTagName(t)[0]
    k.async = true
    k.src = r
    a.parentNode?.insertBefore(k, a)
  })(window, document, 'script', `https://mc.yandex.ru/metrika/tag.js?id=${id}`, 'ym')

  // @ts-expect-error ym is injected globally
  window.ym(id, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  })
})
