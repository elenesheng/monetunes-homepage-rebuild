import { PageMeta } from '@/components/seo/PageMeta'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PageIntro } from '@/components/ui/PageIntro'
import { notFoundPage } from '@/content/pages'

export function NotFoundPage() {
  const { title, description, eyebrow, heading, intro, actions } = notFoundPage

  return (
    <>
      <PageMeta title={title} description={description} noindex />
      <Container className="pt-32 pb-24 md:pt-40">
        <PageIntro lead={<Eyebrow>{eyebrow}</Eyebrow>} heading={heading} intro={intro} />
        <div className="mt-8 flex flex-wrap gap-3">
          {actions.map(({ label, href }, index) => (
            <ButtonLink key={href} href={href} variant={index === 0 ? 'primary' : 'outline'}>
              {label}
            </ButtonLink>
          ))}
        </div>
      </Container>
    </>
  )
}
