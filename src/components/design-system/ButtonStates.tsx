import { Button } from '@/components/ui/Button'

const variants = ['primary', 'outline', 'ghost', 'link'] as const
const sizesFor = (variant: (typeof variants)[number]) =>
  variant === 'link' ? (['inline'] as const) : (['sm', 'md', 'lg'] as const)

export function ButtonStates() {
  return (
    <div className="flex flex-col gap-6">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-4">
          <code className="w-20 text-sm text-fg-muted">{variant}</code>
          {sizesFor(variant).map((size) => (
            <Button key={size} variant={variant} size={size}>
              {size === 'sm' ? 'Book a demo' : 'Find my royalties'}
            </Button>
          ))}
          <Button variant={variant} size={variant === 'link' ? 'inline' : 'md'} disabled>
            Disabled
          </Button>
        </div>
      ))}
      <p className="text-sm text-fg-secondary">
        Hover, active and keyboard focus (Tab) are live on every button above.
      </p>
    </div>
  )
}
