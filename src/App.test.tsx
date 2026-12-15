import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useNavigate } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from '@/App'
import { renderWithRouter } from '@/test/renderWithRouter'

function BackButton() {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      onClick={() => {
        void navigate(-1)
      }}
    >
      Back
    </button>
  )
}

async function openPostFromPricing() {
  const user = userEvent.setup()
  const scrollTo = vi.spyOn(window, 'scrollTo')
  renderWithRouter(
    <>
      <App />
      <BackButton />
    </>,
    '/pricing',
  )
  expect(screen.getByRole('heading', { level: 1, name: 'Pricing' })).not.toHaveFocus()
  await user.click(screen.getByRole('link', { name: /^Why royalties go unclaimed/ }))
  return { user, scrollTo }
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('in-app navigation', () => {
  it('leaves focus alone on the first page of a visit', () => {
    renderWithRouter(<App />, '/pricing')
    expect(document.body).toHaveFocus()
  })

  it('moves focus to the new page heading and scrolls to the top', async () => {
    const { scrollTo } = await openPostFromPricing()
    expect(
      screen.getByRole('heading', { level: 1, name: /^Why royalties go unclaimed/ }),
    ).toHaveFocus()
    expect(scrollTo).toHaveBeenCalledExactlyOnceWith(0, 0)
  })

  it('does not reset the scroll position on Back, so the browser can restore it', async () => {
    const { user, scrollTo } = await openPostFromPricing()
    scrollTo.mockClear()
    await user.click(screen.getByRole('button', { name: 'Back' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Pricing' })).toHaveFocus()
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('offers a way back from an unknown URL', () => {
    renderWithRouter(<App />, '/this-page-does-not-exist')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Back to the homepage' })).toHaveAttribute('href', '/')
  })
})
