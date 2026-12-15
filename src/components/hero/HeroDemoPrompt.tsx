import { ButtonLink } from '@/components/ui/Button'
import { hero } from '@/content/hero'

export function HeroDemoPrompt() {
  const { prompt, link } = hero.demo

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-x-3">
      <span className="text-sm text-fg-secondary">{prompt}</span>
      <ButtonLink href={link.href} newTab={link.newTab} variant="outline" size="sm">
        {link.label}
      </ButtonLink>
    </div>
  )
}
