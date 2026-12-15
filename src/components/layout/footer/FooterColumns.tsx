import { SiteLink } from '@/components/ui/SiteLink'
import { footer } from '@/content/footer'
import { cn } from '@/lib/cn'
import { revealItemClass } from './revealItemClass'

const columnDelays = ['delay-100', 'delay-150', 'delay-200', 'delay-200']

export function FooterColumns() {
  return (
    <nav
      aria-label="Footer"
      className="grid grid-fit-last-2 gap-x-4 gap-y-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 lg:col-span-7 lg:grid-fit-last-4 lg:gap-x-6 xl:gap-x-8"
    >
      {footer.columns.map(({ heading, links }, index) => (
        <div key={heading} data-reveal className={cn(revealItemClass, columnDelays[index])}>
          <h2 className="text-sm font-medium text-fg-muted">{heading}</h2>
          <ul className="mt-5 space-y-3">
            {links.map(({ label, href, newTab }) => (
              <li key={label}>
                <SiteLink
                  href={href}
                  newTab={newTab}
                  className="text-sm text-fg-primary transition-colors hover:text-accent-brand"
                >
                  {label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
