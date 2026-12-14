import { PageMeta } from '@/components/seo/PageMeta'
import { notFoundPage } from '@/content/pages'

export function NotFoundPage() {
  return (
    <>
      <PageMeta title={notFoundPage.title} description={notFoundPage.description} noindex />
      <main id="main">
        <h1>{notFoundPage.heading}</h1>
        <p>{notFoundPage.intro}</p>
        <a href="/">Back to the homepage</a>
      </main>
    </>
  )
}
