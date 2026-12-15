import { useId } from 'react'
import { SiteLink } from '@/components/ui/SiteLink'
import { postPath, type Post } from '@/content/posts'

export function PostLinks({ heading, posts }: { heading: string; posts: Post[] }) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="mt-16 max-w-xl">
      <h2 id={headingId} className="text-2xl font-bold tracking-tight">
        {heading}
      </h2>
      <ul className="mt-6 space-y-4">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="relative rounded-md border border-border-default bg-surface-1 p-6 transition-colors hover:border-border-control"
          >
            <SiteLink
              href={postPath(post)}
              className="text-lg font-bold tracking-tight after:absolute after:inset-0"
            >
              {post.title}
            </SiteLink>
            <p className="mt-2 text-sm text-fg-secondary">{post.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
