import { Helmet } from 'react-helmet-async'
import { absoluteUrl } from '@/lib/seo/site'

export interface PageMetaProps {
  title: string
  description: string
  path?: string
  noindex?: boolean
}

export function PageMeta({ title, description, path, noindex = false }: PageMetaProps) {
  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {path && !noindex && <link rel="canonical" href={absoluteUrl(path)} />}
    </Helmet>
  )
}
