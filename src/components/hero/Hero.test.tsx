import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { Hero } from './Hero'
import { HeroSearch } from './HeroSearch'

function setup() {
  const user = userEvent.setup()
  render(<HeroSearch />)
  const input = screen.getByRole('searchbox', { name: 'Artist name or Spotify link' })
  const submit = screen.getByRole('button', { name: 'Find my royalties' })
  const status = screen.getByRole('status')
  return { user, input, submit, status }
}

describe('HeroSearch', () => {
  it.each(['', 'a', '   ', ' b  '])('explains instead of searching for %j', async (value) => {
    const { user, input, submit, status } = setup()
    if (value) await user.type(input, value)
    await user.click(submit)

    expect(status).toHaveTextContent(/^Type at least 2 characters/)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription(/at least 2 characters/)
    expect(input).toHaveFocus()
  })

  it('searches for the trimmed query with Enter', async () => {
    const { user, input, status } = setup()
    await user.type(input, '  Adele {Enter}')
    expect(status).toHaveTextContent('Searching for “Adele”…')
  })

  it('searches with the button and clears the hint once the query is long enough', async () => {
    const { user, input, submit, status } = setup()
    await user.type(input, 'A')
    await user.click(submit)
    await user.type(input, 'd')

    expect(status).toBeEmptyDOMElement()
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).not.toHaveAccessibleDescription()
    await user.click(submit)
    expect(status).toHaveTextContent('Searching for “Ad”…')
  })

  it('shows one message at a time: the hint replaces an earlier search', async () => {
    const { user, input, status } = setup()
    await user.type(input, 'Adele{Enter}')
    await user.clear(input)
    await user.type(input, 'A{Enter}')

    expect(status).toHaveTextContent(/^Type at least 2 characters/)
    expect(status).not.toHaveTextContent('Searching')
  })

  it('stays usable before hydration: the button is never disabled', () => {
    const { submit } = setup()
    expect(submit).toBeEnabled()
  })
})

describe('Hero', () => {
  it('never hides the H1: it only moves, it does not fade', () => {
    renderWithRouter(<Hero />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Find royalties you’re owed.')
    expect(heading.className).toContain('animate-rise')
    expect(heading.className).not.toMatch(/animate-reveal|opacity-0/)
  })

  it('lets the visitor pause and resume the moving parts', async () => {
    const user = userEvent.setup()
    renderWithRouter(<Hero />)
    const region = screen.getByRole('region', { name: 'Find royalties you’re owed.' })
    expect(region).not.toHaveAttribute('data-paused')

    await user.click(screen.getByRole('button', { name: 'Pause animations' }))
    expect(region).toHaveAttribute('data-paused')

    await user.click(screen.getByRole('button', { name: 'Play animations' }))
    expect(region).not.toHaveAttribute('data-paused')
  })

  it('describes the network diagram to assistive technology', () => {
    renderWithRouter(<Hero />)
    expect(
      screen.getByRole('img', { name: /collecting royalties from PRS for Music/ }),
    ).toBeVisible()
  })
})
