import type { SocietyNodeEntry } from '@/content/hero'

const TRAIL_LAYERS = Array.from({ length: 16 }, (_, index) => ({
  width: Number((2.6 - index * 0.08).toFixed(2)),
  dash: Math.round(30 + (index * 310) / 15),
}))

const HUB = { x: 560, y: 252, size: 132, radius: 12 }

export function NetworkPulses({ societies }: { societies: SocietyNodeEntry[] }) {
  return (
    <>
      <g className="stroke-viz-red" strokeLinecap="butt" strokeOpacity={0.15}>
        {societies.map(({ name, railStart, railEnd, pulse }) => (
          <g key={name} className={`pulse-${pulse}`}>
            {TRAIL_LAYERS.map(({ width, dash }) => (
              <path
                key={dash}
                className="society-flow"
                d={`M${railStart.join(',')} L${railEnd.join(',')}`}
                pathLength={1000}
                strokeWidth={width}
                strokeDasharray={`${dash} 2000`}
              />
            ))}
          </g>
        ))}
      </g>
      {societies.map(({ name, pulse }) => (
        <rect
          key={name}
          className={`society-land pulse-${pulse} stroke-viz-red`}
          x={HUB.x}
          y={HUB.y}
          width={HUB.size}
          height={HUB.size}
          rx={HUB.radius}
          strokeWidth={1.5}
        />
      ))}
    </>
  )
}
