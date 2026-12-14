import { PageMeta } from '@/components/seo/PageMeta'
import { homePage } from '@/content/pages'

export function HomePage() {
  return (
    <>
      <PageMeta title={homePage.title} description={homePage.description} path={homePage.path} />
      <main id="main">
        <h1>{homePage.heading}</h1>
        <p>{homePage.intro}</p>
      </main>
    </>
  )
}
