import { useParams } from 'react-router'
import { PageMeta } from '@/components/seo/PageMeta'
import { findPost } from '@/content/posts'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function BlogPostPage() {
  const post = findPost(useParams().slug)
  if (!post) return <NotFoundPage />

  return (
    <>
      <PageMeta
        title={`${post.title} | Monetunes`}
        description={post.description}
        path={`/blog/${post.slug}`}
      />
      <main id="main">
        <article>
          <h1>{post.title}</h1>
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      </main>
    </>
  )
}
