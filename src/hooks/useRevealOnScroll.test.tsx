import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useRevealOnScroll } from './useRevealOnScroll'

function Harness() {
  const ref = useRevealOnScroll<HTMLDivElement>()
  return (
    <div ref={ref}>
      <p data-reveal>above the fold</p>
      <p data-reveal>below the fold</p>
    </div>
  )
}

function setup({ reducedMotion = false } = {}) {
  let reveal: IntersectionObserverCallback | undefined
  const observer = { observe: vi.fn(), unobserve: vi.fn(), disconnect: vi.fn() }
  vi.stubGlobal(
    'IntersectionObserver',
    vi.fn(function (callback: IntersectionObserverCallback) {
      reveal = callback
      return observer
    }),
  )
  vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: reducedMotion } as MediaQueryList)
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    return { top: this.textContent === 'below the fold' ? 2000 : 100 } as DOMRect
  })

  render(<Harness />)
  const enter = (target: Element) => {
    act(() => {
      reveal?.(
        [{ isIntersecting: true, target } as IntersectionObserverEntry],
        observer as unknown as IntersectionObserver,
      )
    })
  }
  return {
    above: screen.getByText('above the fold'),
    below: screen.getByText('below the fold'),
    enter,
  }
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('useRevealOnScroll', () => {
  it('only hides items that start below the viewport, and shows them when they enter it', () => {
    const { above, below, enter } = setup()
    expect(above).not.toHaveAttribute('data-armed')
    expect(below).toHaveAttribute('data-armed')

    enter(below)
    expect(below).not.toHaveAttribute('data-armed')
  })

  it('hides nothing when the visitor prefers reduced motion', () => {
    const { below } = setup({ reducedMotion: true })
    expect(below).not.toHaveAttribute('data-armed')
  })
})
