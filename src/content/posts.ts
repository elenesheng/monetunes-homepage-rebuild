import type { LinkEntry } from './navigation'

export type PostBlock = { kind: 'paragraph'; text: string } | { kind: 'heading'; text: string }

export interface Post {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  author: { name: string }
  ogImage: string
  body: PostBlock[]
  nextStep: { text: string; link: LinkEntry }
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
    ogImage: '/og/why-royalties-go-unclaimed.png',
    body: [
      {
        kind: 'paragraph',
        text: 'Collection societies can only pay the rights holders they can identify. When a work is missing, misspelled or registered in one territory but not another, its royalties are held as unmatched.',
      },
      { kind: 'heading', text: 'Where the money gets stuck' },
      {
        kind: 'paragraph',
        text: 'Every society keeps its own database. A song registered with your home society is not automatically known abroad, so performances in other countries are collected but cannot be matched to you.',
      },
      {
        kind: 'paragraph',
        text: 'Unmatched money is held for a limited time. After that, many societies distribute it to their members by market share, so it ends up with the largest catalogs instead of the people who earned it.',
      },
      { kind: 'heading', text: 'How to claim what is yours' },
      {
        kind: 'paragraph',
        text: 'Register every work with consistent titles, writers and splits, and check that each society you earn from has the same data. Monetunes does this across 200+ societies and claims the unmatched royalties for you, while you keep 100% ownership.',
      },
    ],
    nextStep: {
      text: 'There is no subscription and no upfront fee. Monetunes only earns when you get paid.',
      link: { label: 'See pricing', href: '/pricing' },
    },
  },
]

export function postPath(post: Post): string {
  return `/blog/${post.slug}`
}

export function findPost(slug: string | undefined): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
