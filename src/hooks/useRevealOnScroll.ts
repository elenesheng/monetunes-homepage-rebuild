import { useEffect, useRef } from 'react'

export function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const below = [...root.querySelectorAll<HTMLElement>('[data-reveal]')].filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight,
    )
    if (below.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.removeAttribute('data-armed')
        observer.unobserve(entry.target)
      }
    })
    for (const element of below) {
      element.setAttribute('data-armed', '')
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      for (const element of below) element.removeAttribute('data-armed')
    }
  }, [])

  return ref
}
