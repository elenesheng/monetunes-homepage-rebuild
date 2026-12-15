import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { MobileMenu } from './MobileMenu'

async function openMenu() {
  const user = userEvent.setup()
  renderWithRouter(
    <>
      <MobileMenu />
      <main>Page content</main>
    </>,
  )
  const toggle = screen.getByRole('button', { name: 'Menu' })
  const panel = document.getElementById(toggle.getAttribute('aria-controls') ?? '')
  if (!panel) throw new Error('Mobile menu panel not found')
  expect(panel).not.toBeVisible()
  await user.click(toggle)
  return { user, toggle, panel }
}

describe('MobileMenu', () => {
  it('opens from the toggle and locks page scroll', async () => {
    const { toggle, panel } = await openMenu()
    expect(panel).toBeVisible()
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(panel).toHaveAttribute('data-scroll-lock')
    expect(within(panel).getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/pricing')
  })

  it('closes on Escape and returns focus to the toggle', async () => {
    const { user, toggle, panel } = await openMenu()
    await user.keyboard('{Escape}')
    expect(panel).not.toBeVisible()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('closes when a link is chosen', async () => {
    const { user, panel } = await openMenu()
    await user.click(within(panel).getByRole('link', { name: 'Pricing' }))
    expect(panel).not.toBeVisible()
  })

  it('takes the page behind it out of reach while it is open', async () => {
    const { user } = await openMenu()
    const page = screen.getByText('Page content')
    expect(page).toHaveAttribute('inert')
    await user.keyboard('{Escape}')
    expect(page).not.toHaveAttribute('inert')
  })

  it('closes from the same toggle', async () => {
    const { user, toggle, panel } = await openMenu()
    await user.click(toggle)
    expect(panel).not.toBeVisible()
    expect(panel).not.toHaveAttribute('data-scroll-lock')
  })

  it('keeps Tab focus between the toggle and the menu', async () => {
    const { user, toggle, panel } = await openMenu()
    const lastLink = within(panel).getByRole('link', { name: 'Sign up' })
    lastLink.focus()
    await user.tab()
    expect(toggle).toHaveFocus()
    await user.tab({ shift: true })
    expect(lastLink).toHaveFocus()
  })
})
