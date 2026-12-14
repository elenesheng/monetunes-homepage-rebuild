export interface Post {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  author: { name: string }
  body: string[]
}

export const posts: Post[] = [
  {
    slug: 'why-royalties-go-unclaimed',
    title: 'Why royalties go unclaimed, and how to find yours',
    description:
      'Billions in music royalties sit in black boxes because works are unregistered or mismatched. Here is why it happens and how to claim what is yours.',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-01',
    author: { name: 'Monetunes Team' },
    body: [
      'Collection societies can only pay the rights holders they can identify. When a work is missing, misspelled or registered in one territory but not another, its royalties are held as unmatched.',
    ],
  },
]

export function findPost(slug: string | undefined): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
