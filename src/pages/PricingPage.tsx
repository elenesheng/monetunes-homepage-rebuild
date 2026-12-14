import { PageMeta } from '@/components/seo/PageMeta'
import { pricingPage } from '@/content/pages'

export function PricingPage() {
  return (
    <>
      <PageMeta
        title={pricingPage.title}
        description={pricingPage.description}
        path={pricingPage.path}
      />
      <main id="main">
        <h1>{pricingPage.heading}</h1>
        <p>{pricingPage.intro}</p>
      </main>
    </>
  )
}
