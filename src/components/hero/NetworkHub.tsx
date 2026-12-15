import { LOGO_MARK_ID, MARK_VIEW_BOX } from '@/assets/logoPaths'

export function NetworkHub() {
  return (
    <g transform="translate(626 318)">
      <rect className="fill-viz-red" x={-66} y={-66} width={132} height={132} rx={12} />
      <svg x={-33} y={-31.2} width={66} height={62.4} viewBox={MARK_VIEW_BOX}>
        <use href={`#${LOGO_MARK_ID}`} className="fill-accent-brand-fg" />
      </svg>
    </g>
  )
}
