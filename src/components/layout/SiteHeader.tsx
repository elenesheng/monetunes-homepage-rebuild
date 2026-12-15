import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { SiteLink } from '@/components/ui/SiteLink'
import { useInView } from '@/hooks/useInView'
import { DesktopNav } from './DesktopNav'
import { HeaderActions } from './HeaderActions'

export function SiteHeader() {
  const [sentinelRef, atTop] = useInView<HTMLDivElement>()

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-2 w-px"
      />
      <header
        data-scrolled={!atTop || undefined}
        className="fixed top-0 z-header w-full before:absolute before:inset-0 before:-z-10 before:transition-colors before:duration-slow data-scrolled:border-b data-scrolled:border-border-default data-scrolled:before:bg-canvas/85 data-scrolled:before:backdrop-blur-sm"
      >
        <Container className="flex h-16 flex-nowrap items-center gap-4 md:gap-6">
          <SiteLink href="/" aria-label="Monetunes home" className="flex shrink-0 items-center">
            <Logo />
          </SiteLink>
          <DesktopNav className="hidden xl:block" />
          <HeaderActions />
        </Container>
      </header>
    </>
  )
}
