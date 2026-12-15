import type { SocietyNodeEntry } from '@/content/hero'

export function SocietyNode({ society }: { society: SocietyNodeEntry }) {
  const { x, y, mark, pulse } = society

  return (
    <g transform={`translate(${String(x)} ${String(y)})`}>
      <circle
        className={`society-depart pulse-${pulse} fill-viz-ink`}
        r={48}
        fillOpacity={0.04}
        strokeWidth={1}
      />
      {mark.kind === 'image' ? (
        <image
          href={mark.src}
          x={-mark.size / 2}
          y={-mark.size / 2}
          width={mark.size}
          height={mark.size}
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
        <text
          className="fill-viz-red tabular-nums"
          x={0}
          y={0}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={23}
          fontWeight={700}
          letterSpacing={-0.5}
        >
          {mark.text}
        </text>
      )}
    </g>
  )
}
