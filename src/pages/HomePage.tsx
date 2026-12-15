import { Hero } from '@/components/hero/Hero'
import { PageMeta } from '@/components/seo/PageMeta'
import { socialProfileUrls } from '@/content/footer'
import { homePage } from '@/content/pages'
import { organization, website } from '@/lib/seo/jsonLd'

export function HomePage() {
  return (
    <>
      <PageMeta
        title={homePage.title}
        description={homePage.description}
        path={homePage.path}
        image={homePage.ogImage}
        jsonLd={[organization(socialProfileUrls), website(homePage.description)]}
      />
      <Hero />
    </>
  )
}
