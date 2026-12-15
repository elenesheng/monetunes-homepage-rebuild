import { hero } from '@/content/hero'
import { NetworkHub } from './NetworkHub'
import { NetworkPulses } from './NetworkPulses'
import { SocietyNode } from './SocietyNode'

const railStops = [
  { offset: 0, opacity: 0.14 },
  { offset: 0.5, opacity: 0.34 },
  { offset: 1, opacity: 0.14 },
]

export function HeroNetwork() {
  const { label, societies } = hero.network

  return (
    <svg
      viewBox="360 150 532 336"
      preserveAspectRatio="xMaxYMid meet"
      className="block h-auto w-full"
      fill="none"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient
          id="society-rail"
          gradientUnits="userSpaceOnUse"
          x1="459"
          y1="0"
          x2="787"
          y2="0"
        >
          {railStops.map(({ offset, opacity }) => (
            <stop key={offset} className="stop-viz-ink" offset={offset} stopOpacity={opacity} />
          ))}
        </linearGradient>
      </defs>
      <g stroke="url(#society-rail)" strokeWidth={1.5} strokeLinecap="round">
        {societies.map(({ name, railStart, railEnd }) => (
          <path key={name} d={`M${railStart.join(',')} L${railEnd.join(',')}`} />
        ))}
      </g>
      <NetworkPulses societies={societies} />
      {societies.map((society) => (
        <SocietyNode key={society.name} society={society} />
      ))}
      <NetworkHub />
    </svg>
  )
}
