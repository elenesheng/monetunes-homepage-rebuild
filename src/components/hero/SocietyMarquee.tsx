import type { ReactNode } from 'react'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { hero } from '@/content/hero'

const COPIES = [0, 1, 2, 3]

// React 18 only passes the lowercase attribute through without a warning.
const lowPriority = { fetchpriority: 'low' }

function LogoGroup({ decorative }: { decorative: boolean }) {
  return (
    <div className="flex items-center" aria-hidden={decorative || undefined}>
      {hero.strip.logos.map(({ name, src, width, height }) => (
        <div
          key={name}
          className="flex h-14 w-37 shrink-0 items-center justify-center md:h-20 md:w-44.5"
        >
          <img
            src={src}
            width={width}
            height={height}
            alt={decorative ? '' : `${name} logo`}
            decoding="async"
            {...lowPriority}
            className="h-auto max-h-full w-auto max-w-full object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100"
          />
        </div>
      ))}
    </div>
  )
}

export function SocietyMarquee({ action }: { action?: ReactNode }) {
  return (
    <div className="relative shrink-0 animate-reveal border-t border-border-subtle pt-7 pb-10 md:pb-16">
      <Eyebrow className="mb-4">{hero.strip.eyebrow}</Eyebrow>
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee items-center will-change-transform hover:animation-paused in-data-paused:animation-paused motion-reduce:animate-none">
          {COPIES.map((copy) => (
            <LogoGroup key={copy} decorative={copy > 0} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r/srgb from-canvas to-canvas/0 md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l/srgb from-canvas to-canvas/0 md:w-32" />
      </div>
      {action && (
        <div className="absolute right-0 bottom-2 motion-reduce:hidden md:top-6 md:bottom-auto">
          {action}
        </div>
      )}
    </div>
  )
}
