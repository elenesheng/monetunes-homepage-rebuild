import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { SiteHeader } from './SiteHeader'

describe('SiteHeader', () => {
  it('marks the current page with aria-current', () => {
    renderWithRouter(<SiteHeader />, '/pricing')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Pricing' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(nav).getByRole('link', { name: 'Partners' })).not.toHaveAttribute('aria-current')
  })

  it('uses real links, and opens external tabs safely', () => {
    renderWithRouter(<SiteHeader />)
    const demo = screen.getAllByRole('link', { name: /Book a demo/ })[0]
    expect(demo).toHaveAttribute('target', '_blank')
    expect(demo).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByRole('link', { name: 'Monetunes home' })).toHaveAttribute('href', '/')
  })

  it('opens Use Cases as a disclosure and closes it on Escape', async () => {
    const user = userEvent.setup()
    renderWithRouter(<SiteHeader />)
    const trigger = screen.getByRole('button', { name: 'Use Cases' })
    const panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '')
    if (!panel) throw new Error('Use Cases panel not found')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    trigger.focus()
    await user.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(within(panel).getAllByRole('link')).toHaveLength(6)

    await user.tab()
    await user.keyboard('{Escape}')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
  })

  it('closes Use Cases on an outside click', async () => {
    const user = userEvent.setup()
    renderWithRouter(<SiteHeader />)
    const trigger = screen.getByRole('button', { name: 'Use Cases' })
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await user.click(document.body)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
})
