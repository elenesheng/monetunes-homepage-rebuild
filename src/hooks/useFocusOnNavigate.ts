import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

export function useFocusOnNavigate<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const location = useLocation()
  const [initialLocation] = useState(location)

  useEffect(() => {
    if (location === initialLocation || location.hash) return
    const target = ref.current?.querySelector<HTMLElement>('h1') ?? ref.current
    if (!target) return
    target.tabIndex = -1
    target.focus({ preventScroll: true })
  }, [location, initialLocation])

  return ref
}
