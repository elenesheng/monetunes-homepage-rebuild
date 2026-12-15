import { useParams } from 'react-router'
import { PageMeta } from '@/components/seo/PageMeta'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { socialProfileUrls } from '@/content/footer'
import { homePage } from '@/content/pages'
import { findPost, postPath } from '@/content/posts'
import { formatDate } from '@/lib/formatDate'
import { article, breadcrumbs, organization } from '@/lib/seo/jsonLd'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function BlogPostPage() {
  const post = findPost(useParams().slug)
  if (!post) return <NotFoundPage />

  const path = postPath(post)
  const trail = [
    { name: 'Home', path: homePage.path },
    { name: post.title, path },
  ]

  return (
    <>
      <PageMeta
        title={`${post.title} | Monetunes`}
        description={post.description}
        path={path}
        type="article"
        image={post.ogImage}
        published={{ at: post.publishedAt, modifiedAt: post.updatedAt }}
        jsonLd={[article(post, organization(socialProfileUrls)), breadcrumbs(trail)]}
      />
      <Container className="pt-32 pb-24 md:pt-40">
        <article className="max-w-2xl">
          <Breadcrumbs trail={trail} />
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-sm text-fg-muted">
            By {post.author.name} ·{' '}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · Updated{' '}
            <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
          </p>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-fg-secondary">
            {post.body.map((block) =>
              block.kind === 'heading' ? (
                <h2
                  key={block.text}
                  className="pt-4 text-2xl font-bold tracking-tight text-fg-primary"
                >
                  {block.text}
                </h2>
              ) : (
                <p key={block.text}>{block.text}</p>
              ),
            )}
          </div>
          <div className="mt-12 border-t border-border-default pt-8">
            <p className="text-fg-secondary">{post.nextStep.text}</p>
            <ButtonLink href={post.nextStep.link.href} variant="outline" className="mt-4">
              {post.nextStep.link.label}
            </ButtonLink>
          </div>
        </article>
      </Container>
    </>
  )
}
