import { PageMeta } from '@/components/seo/PageMeta'
import { designSystemPage } from '@/content/pages'

export default function DesignSystemPage() {
  return (
    <>
      <PageMeta title={designSystemPage.title} description={designSystemPage.description} noindex />
      <main id="main">
        <h1>{designSystemPage.heading}</h1>
        <p>{designSystemPage.intro}</p>
      </main>
    </>
  )
}
