import { hero } from '@/content/hero'

export function HeroHeading() {
  const { before, highlight, after } = hero.heading

  return (
    <h1
      id="hero-heading"
      className="max-w-2xl animate-rise text-5xl leading-display font-extrabold tracking-tight text-balance text-fg-primary md:text-6xl md:leading-none lg:text-7xl"
    >
      {before}
      <span className="text-accent-brand">{highlight}</span>
      {after}
    </h1>
  )
}
