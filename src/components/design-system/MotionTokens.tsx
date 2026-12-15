import { motionTokens } from '@/content/designSystem'

const durationClass: Record<string, string> = {
  '--duration-instant': 'duration-instant',
  '--duration-fast': 'duration-fast',
  '--duration-base': 'duration-base',
  '--duration-slow': 'duration-slow',
  '--duration-entrance': 'duration-entrance',
  '--easing-standard': 'duration-entrance',
  '--easing-out': 'duration-entrance',
}

export function MotionTokens() {
  return (
    <ul className="flex flex-col gap-3">
      {motionTokens.map(({ name, value, use }) => (
        <li
          key={name}
          className="group grid grid-cols-1 items-center gap-2 rounded-md border border-border-subtle p-4 sm:grid-cols-3"
        >
          <code className="text-sm">
            {name} <span className="text-fg-muted">{value}</span>
          </code>
          <span className="relative h-2 rounded-full bg-surface-2">
            <span
              className={`absolute top-0 left-0 size-2 rounded-full bg-accent-brand transition-transform ease-out group-hover:translate-x-40 ${durationClass[name] ?? ''}`}
            />
          </span>
          <span className="text-sm text-fg-secondary">{use}</span>
        </li>
      ))}
    </ul>
  )
}
