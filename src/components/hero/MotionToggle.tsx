import { Pause, Play } from 'lucide-react'
import { hero } from '@/content/hero'

interface MotionToggleProps {
  paused: boolean
  onToggle: () => void
}

export function MotionToggle({ paused, onToggle }: MotionToggleProps) {
  const { pause, play } = hero.motion
  const Icon = paused ? Play : Pause

  return (
    <button
      type="button"
      aria-label={paused ? play : pause}
      onClick={onToggle}
      className="relative flex size-6 items-center justify-center rounded-sm text-fg-muted transition-colors after:absolute after:-inset-2.5 hover:text-fg-primary"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  )
}
