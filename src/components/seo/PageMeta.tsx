import { Helmet } from 'react-helmet-async'
import { serializeJsonLd, type JsonLd } from '@/lib/seo/jsonLd'
import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/seo/site'

export interface PageMetaProps {
  title: string
  description: string
  path?: string
  noindex?: boolean
  type?: 'website' | 'article'
  image?: string
  imageAlt?: string
  published?: { at: string; modifiedAt: string }
  jsonLd?: JsonLd[]
}

export function PageMeta({
  title,
  description,
  path,
  noindex = false,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  imageAlt = title,
  published,
  jsonLd = [],
}: PageMetaProps) {
  const url = path && !noindex ? absoluteUrl(path) : undefined
  const imageUrl = absoluteUrl(image)

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      {published && <meta property="article:published_time" content={published.at} />}
      {published && <meta property="article:modified_time" content={published.modifiedAt} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {jsonLd.map((data) => (
        <script key={data['@type']} type="application/ld+json">
          {serializeJsonLd(data)}
        </script>
      ))}
    </Helmet>
  )
}
