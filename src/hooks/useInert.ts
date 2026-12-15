import { useEffect } from 'react'

export function useInert(selector: string, active: boolean) {
  useEffect(() => {
    if (!active) return
    const elements = [...document.querySelectorAll(selector)]
    for (const element of elements) element.toggleAttribute('inert', true)
    return () => {
      for (const element of elements) element.removeAttribute('inert')
    }
  }, [selector, active])
}
