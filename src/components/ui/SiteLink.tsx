import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { NavLink } from 'react-router'

export interface SiteLinkProps extends Omit<
  ComponentPropsWithoutRef<'a'>,
  'href' | 'target' | 'rel'
> {
  href: string
  newTab?: boolean
}

export const SiteLink = forwardRef<HTMLAnchorElement, SiteLinkProps>(function SiteLink(
  { href, newTab = false, children, ...props },
  ref,
) {
  if (href.startsWith('/')) {
    return (
      <NavLink ref={ref} to={href} end {...props}>
        {children}
      </NavLink>
    )
  }

  return (
    <a
      ref={ref}
      href={href}
      {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
})
