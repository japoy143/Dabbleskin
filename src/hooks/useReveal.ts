import { useEffect } from 'react'

/**
 * Marks every `[data-reveal]` element `data-shown` the first time it scrolls
 * into view, which plays its CSS entrance once. Under reduced motion the
 * global 1ms transition rule makes the entrance an instant appear.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const show = (el: Element) => el.setAttribute('data-shown', '')

    if (!('IntersectionObserver' in window)) {
      els.forEach(show)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target)
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Classes for copy that follows a RiseText heading: a soft fade and lift. */
export const fadeUp =
  'ease-viscous translate-y-3 opacity-0 blur-[3px] transition-[opacity,translate,filter] duration-[1000ms] data-shown:translate-y-0 data-shown:opacity-100 data-shown:blur-none'
