import { ChevronDown } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { SiteLink } from '@/components/ui/SiteLink'
import { accountLinks, bookDemoLink, highlightLink, mainNav } from '@/content/navigation'
import { cn } from '@/lib/cn'
import { highlightLinkClass, navTextClass } from './navStyles'

interface MobileMenuPanelProps {
  id: string
  open: boolean
  onNavigate: () => void
}

const rowClass = cn(navTextClass, 'block rounded-md px-4 py-3')

export function MobileMenuPanel({ id, open, onNavigate }: MobileMenuPanelProps) {
  const { signIn, signUp } = accountLinks

  return (
    <div
      id={id}
      hidden={!open}
      data-scroll-lock={open || undefined}
      className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-canvas pb-6 xl:hidden"
    >
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Main" className="flex flex-col gap-1 px-4 pt-4">
          {mainNav.map((entry) =>
            entry.kind === 'menu' ? (
              <details key={entry.label} className="group">
                <summary
                  className={cn(
                    navTextClass,
                    'flex items-center justify-between rounded-md px-4 py-3',
                  )}
                >
                  {entry.label}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 transition-transform duration-base group-open:rotate-180"
                  />
                </summary>
                <div className="mt-1 flex flex-col gap-0.5 pl-4">
                  {entry.items.map((item) => (
                    <SiteLink
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(navTextClass, 'block rounded-md px-4 py-2.5')}
                    >
                      {item.label}
                    </SiteLink>
                  ))}
                </div>
              </details>
            ) : (
              <SiteLink
                key={entry.label}
                href={entry.href}
                onClick={onNavigate}
                className={rowClass}
              >
                {entry.label}
              </SiteLink>
            ),
          )}
          <SiteLink
            href={highlightLink.href}
            onClick={onNavigate}
            className={cn(highlightLinkClass, 'mt-2 px-4 py-3')}
          >
            {highlightLink.label}
          </SiteLink>
        </nav>
        <div className="mt-4 flex flex-col gap-2 border-t border-border-default px-4 pt-4">
          <ButtonLink
            href={bookDemoLink.href}
            newTab={bookDemoLink.newTab}
            onClick={onNavigate}
            className="w-full"
          >
            {bookDemoLink.label}
          </ButtonLink>
          <div className="flex gap-2">
            <ButtonLink
              href={signIn.href}
              variant="outline"
              onClick={onNavigate}
              className="w-full"
            >
              {signIn.label}
            </ButtonLink>
            <ButtonLink
              href={signUp.href}
              variant="outline"
              onClick={onNavigate}
              className="w-full"
            >
              {signUp.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  )
}
