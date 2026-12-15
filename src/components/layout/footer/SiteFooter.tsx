import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { SiteLink } from '@/components/ui/SiteLink'
import { footer } from '@/content/footer'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'
import { cn } from '@/lib/cn'
import { revealItemClass } from './revealItemClass'
import { FooterBottom } from './FooterBottom'
import { FooterColumns } from './FooterColumns'
import { SocialLinks } from './SocialLinks'

export function SiteFooter() {
  const ref = useRevealOnScroll<HTMLElement>()

  return (
    <footer ref={ref} className="border-t border-border-subtle bg-canvas">
      <Container className="pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className={cn(revealItemClass, 'delay-100 lg:col-span-5')}>
            <SiteLink href="/" aria-label="Monetunes home" className="inline-flex items-center">
              <Logo />
            </SiteLink>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-fg-secondary">
              {footer.tagline}
            </p>
            <SocialLinks />
          </div>
          <FooterColumns />
        </div>
        <FooterBottom />
      </Container>
    </footer>
  )
}
