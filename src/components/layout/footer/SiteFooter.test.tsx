import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { SiteFooter } from './SiteFooter'

describe('SiteFooter', () => {
  it('groups links under real headings inside one footer navigation', () => {
    renderWithRouter(<SiteFooter />)
    const nav = screen.getByRole('navigation', { name: 'Footer' })
    expect(
      within(nav)
        .getAllByRole('heading', { level: 2 })
        .map((h) => h.textContent),
    ).toEqual(['Company', 'Product', 'Compare', 'Contact'])
    expect(within(nav).getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/pricing')
    expect(within(nav).getByRole('link', { name: 'support@monetunes.com' })).toHaveAttribute(
      'href',
      'mailto:support@monetunes.com',
    )
  })

  it('opens every social profile in a new tab safely, with a name', () => {
    renderWithRouter(<SiteFooter />)
    for (const name of ['Discord', 'Instagram', 'LinkedIn', 'X']) {
      const link = screen.getByRole('link', { name: `${name} (opens in a new tab)` })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('prints the build year in the copyright line', () => {
    renderWithRouter(<SiteFooter />)
    expect(
      screen.getByText(`© ${String(__BUILD_YEAR__)} Monetunes. All rights reserved`),
    ).toBeInTheDocument()
  })

  it('renders every item visible: nothing is hidden before JavaScript runs', () => {
    renderWithRouter(<SiteFooter />)
    for (const item of document.querySelectorAll('[data-reveal]')) {
      expect(item).not.toHaveAttribute('data-armed')
    }
  })
})
