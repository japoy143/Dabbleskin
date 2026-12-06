import { useEffect } from 'react'

/**
 * One rAF-throttled scroll loop for the whole page.
 * - `[data-speed]` elements drift vertically relative to the centre of their
 *   closest `[data-parallax-root]` (positive = slower than the page).
 * - `[data-speed-x]` elements drift horizontally the same way.
 * - `--fan` on <html> goes 0 → 1 over the first viewport of scroll.
 * Skipped entirely under prefers-reduced-motion.
 */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      // Phones get a gentler drift so layers stay inside their sections.
      const scale = window.innerWidth < 1024 ? 0.35 : 1
      root.style.setProperty(
        '--fan',
        Math.min(1, Math.max(0, window.scrollY / (vh * 0.9))).toFixed(3),
      )

      document
        .querySelectorAll<HTMLElement>('[data-speed], [data-speed-x]')
        .forEach((el) => {
          const host = el.closest<HTMLElement>('[data-parallax-root]') ?? el
          const rect = host.getBoundingClientRect()
          if (rect.bottom < -vh || rect.top > vh * 2) return
          const offset = rect.top + rect.height / 2 - vh / 2
          const y = Number(el.dataset.speed ?? 0) * offset * scale
          const x = Number(el.dataset.speedX ?? 0) * offset * scale
          el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
        })
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
