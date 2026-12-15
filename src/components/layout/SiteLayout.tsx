import type { ReactNode } from 'react'
import { LogoSprite } from '@/components/ui/LogoSprite'
import { SkipLink } from '@/components/ui/SkipLink'
import { useFocusOnNavigate } from '@/hooks/useFocusOnNavigate'
import { useScrollToTopOnNavigate } from '@/hooks/useScrollToTopOnNavigate'
import { SiteFooter } from './footer/SiteFooter'
import { SiteHeader } from './SiteHeader'

export function SiteLayout({ children }: { children: ReactNode }) {
  const mainRef = useFocusOnNavigate<HTMLElement>()
  useScrollToTopOnNavigate()

  return (
    <>
      <LogoSprite />
      <SkipLink />
      <SiteHeader />
      <main ref={mainRef} id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
