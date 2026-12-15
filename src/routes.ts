import { lazy, type ComponentType } from 'react'
import { homePage, notFoundPage, pricingPage } from '@/content/pages'
import { postPath, posts } from '@/content/posts'
import { BlogPostPage } from '@/pages/BlogPostPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PricingPage } from '@/pages/PricingPage'

const DesignSystemPage = lazy(() => import('@/pages/DesignSystemPage'))

export type RenderMode = 'prerender' | 'client-only' | 'not-found'

export interface RouteUrl {
  path: string
  lastModified?: string
}

export interface AppRoute {
  pattern: string
  Component: ComponentType
  render: RenderMode
  urls: RouteUrl[]
}

export const routes: AppRoute[] = [
  { pattern: '/', Component: HomePage, render: 'prerender', urls: [{ path: homePage.path }] },
  {
    pattern: '/pricing',
    Component: PricingPage,
    render: 'prerender',
    urls: [{ path: pricingPage.path }],
  },
  {
    pattern: '/blog/:slug',
    Component: BlogPostPage,
    render: 'prerender',
    urls: posts.map((post) => ({ path: postPath(post), lastModified: post.updatedAt })),
  },
  {
    pattern: '/design-system',
    Component: DesignSystemPage,
    render: 'client-only',
    urls: [{ path: '/design-system' }],
  },
  {
    pattern: '*',
    Component: NotFoundPage,
    render: 'not-found',
    urls: [{ path: notFoundPage.path }],
  },
]
