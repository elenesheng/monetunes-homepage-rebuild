import { SiteLink } from '@/components/ui/SiteLink'
import { footer } from '@/content/footer'

export function FooterBottom() {
  return (
    <div className="mt-14 border-t border-border-subtle pt-6 md:mt-16">
      <div className="flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="text-xs text-fg-muted">
          {footer.copyright.replace('{year}', String(__BUILD_YEAR__))}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {footer.legal.map(({ label, href }) => (
            <li key={label}>
              <SiteLink
                href={href}
                className="text-xs text-fg-secondary transition-colors hover:text-fg-primary"
              >
                {label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
