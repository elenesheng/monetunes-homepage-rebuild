import { Fragment } from 'react'
import { SiteLink } from './SiteLink'

export interface Crumb {
  name: string
  path: string
}

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-fg-muted">
        {trail.map(({ name, path }, index) => {
          const last = index === trail.length - 1
          return (
            <Fragment key={path}>
              {index > 0 && <li aria-hidden="true">/</li>}
              <li>
                {last ? (
                  <span aria-current="page" className="text-fg-secondary">
                    {name}
                  </span>
                ) : (
                  <SiteLink href={path} className="transition-colors hover:text-fg-primary">
                    {name}
                  </SiteLink>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
