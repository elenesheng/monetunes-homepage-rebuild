const noop = () => undefined

class NoopObserver {
  observe = noop
  unobserve = noop
  disconnect = noop
  takeRecords = () => []
}

function provide(target: object, name: string, value: unknown) {
  if ((target as Record<string, unknown>)[name] === undefined) {
    Object.defineProperty(target, name, { value, writable: true, configurable: true })
  }
}

export function installBrowserShims() {
  if (typeof window === 'undefined') return
  provide(window, 'IntersectionObserver', NoopObserver)
  provide(window, 'ResizeObserver', NoopObserver)
  provide(window, 'matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener: noop,
    removeEventListener: noop,
  }))
  provide(Element.prototype, 'scrollIntoView', noop)
  provide(Element.prototype, 'hasPointerCapture', () => false)
  provide(Element.prototype, 'releasePointerCapture', noop)
  provide(Element.prototype, 'checkVisibility', () => true)
  window.scrollTo = noop
}
