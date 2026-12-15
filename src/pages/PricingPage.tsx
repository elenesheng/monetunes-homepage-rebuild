import { Check } from 'lucide-react'
import { PostLinks } from '@/components/blog/PostLinks'
import { PageMeta } from '@/components/seo/PageMeta'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageIntro } from '@/components/ui/PageIntro'
import { homePage, pricingPage } from '@/content/pages'
import { posts } from '@/content/posts'
import { pricing } from '@/content/pricing'
import { breadcrumbs } from '@/lib/seo/jsonLd'

const trail = [
  { name: 'Home', path: homePage.path },
  { name: pricingPage.heading, path: pricingPage.path },
]

export function PricingPage() {
  return (
    <>
      <PageMeta
        title={pricingPage.title}
        description={pricingPage.description}
        path={pricingPage.path}
        image={pricingPage.ogImage}
        jsonLd={[breadcrumbs(trail)]}
      />
      <Container className="pt-32 pb-24 md:pt-40">
        <PageIntro
          lead={<Breadcrumbs trail={trail} />}
          heading={pricingPage.heading}
          intro={pricingPage.intro}
        />
        <section
          aria-labelledby="plan-heading"
          className="mt-12 max-w-xl rounded-md border border-border-default bg-surface-1 p-8"
        >
          <h2 id="plan-heading" className="text-2xl font-bold tracking-tight">
            {pricing.plan}
          </h2>
          <p className="mt-2 text-fg-secondary">{pricing.summary}</p>
          <ul className="mt-6 space-y-3">
            {pricing.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-accent-brand-text"
                />
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href={pricing.cta.href} size="lg" className="mt-8">
            {pricing.cta.label}
          </ButtonLink>
        </section>
        <PostLinks heading={pricing.reading.heading} posts={posts} />
      </Container>
    </>
  )
}
