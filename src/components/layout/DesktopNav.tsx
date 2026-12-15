import { SiteLink } from '@/components/ui/SiteLink'
import { highlightLink, mainNav } from '@/content/navigation'
import { cn } from '@/lib/cn'
import { highlightLinkClass, navLinkClass } from './navStyles'
import { UseCasesMenu } from './UseCasesMenu'

export function DesktopNav({ className }: { className?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
        {mainNav.map((entry) => (
          <li key={entry.label}>
            {entry.kind === 'menu' ? (
              <UseCasesMenu menu={entry} />
            ) : (
              <SiteLink href={entry.href} className={navLinkClass}>
                {entry.label}
              </SiteLink>
            )}
          </li>
        ))}
        <li className="ml-1">
          <SiteLink
            href={highlightLink.href}
            className={cn(highlightLinkClass, 'block px-2.5 py-1 whitespace-nowrap')}
          >
            {highlightLink.label}
          </SiteLink>
        </li>
      </ul>
    </nav>
  )
}
