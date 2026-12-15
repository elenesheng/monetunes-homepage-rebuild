import { useEffect, useRef } from 'react'

export function useOnMediaMatch(query: string, active: boolean, onMatch: () => void) {
  const onMatchRef = useRef(onMatch)

  useEffect(() => {
    onMatchRef.current = onMatch
  })

  useEffect(() => {
    if (!active) return
    const media = matchMedia(query)
    const onChange = () => {
      if (media.matches) onMatchRef.current()
    }
    media.addEventListener('change', onChange)
    return () => {
      media.removeEventListener('change', onChange)
    }
  }, [query, active])
}
