import { ButtonLink } from '@/components/ui/Button'
import { SiteLink } from '@/components/ui/SiteLink'
import { accountLinks, bookDemoLink } from '@/content/navigation'
import { MobileMenu } from './MobileMenu'

export function HeaderActions() {
  const { signIn, signUp } = accountLinks

  return (
    <div className="ml-auto flex shrink-0 items-center gap-2">
      <div className="hidden items-center gap-3 xl:flex">
        <ButtonLink href={bookDemoLink.href} newTab={bookDemoLink.newTab} size="sm">
          {bookDemoLink.label}
        </ButtonLink>
        <div className="flex items-center border-l border-border-default/80 pl-2.5">
          <ButtonLink href={signIn.href} variant="ghost" size="sm">
            {signIn.label}
          </ButtonLink>
          <ButtonLink href={signUp.href} variant="ghost" size="sm">
            {signUp.label}
          </ButtonLink>
        </div>
      </div>
      <SiteLink
        href={signUp.href}
        className="relative inline-flex h-9 items-center rounded-sm border border-fg-primary/20 px-3 text-sm font-semibold text-fg-primary transition-colors after:absolute after:inset-x-0 after:-inset-y-1 hover:border-fg-primary/40 xl:hidden"
      >
        {signUp.label}
      </SiteLink>
      <MobileMenu />
    </div>
  )
}
