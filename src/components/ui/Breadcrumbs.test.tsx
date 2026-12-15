import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { Breadcrumbs } from './Breadcrumbs'

describe('Breadcrumbs', () => {
  it('links every step except the current page', () => {
    renderWithRouter(
      <Breadcrumbs
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ]}
      />,
      '/pricing',
    )
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(within(nav).queryByRole('link', { name: 'Pricing' })).not.toBeInTheDocument()
    expect(within(nav).getByText('Pricing')).toHaveAttribute('aria-current', 'page')
  })
})
