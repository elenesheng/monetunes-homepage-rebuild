import { useId, useRef, useState } from 'react'
import { useDismiss, type DismissReason } from '@/hooks/useDismiss'
import { useFocusWrap } from '@/hooks/useFocusWrap'
import { useInert } from '@/hooks/useInert'
import { useOnMediaMatch } from '@/hooks/useOnMediaMatch'
import { MenuToggleIcon } from './MenuToggleIcon'
import { MobileMenuPanel } from './MobileMenuPanel'

// Tailwind's xl, where the desktop nav replaces this menu.
const DESKTOP_NAV_QUERY = '(width >= 80rem)'
const BEHIND_MENU = 'main, footer'

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  const close = (reason?: DismissReason) => {
    setOpen(false)
    if (reason === 'escape') toggleRef.current?.focus()
  }
  useDismiss(rootRef, open, close)
  useFocusWrap(rootRef, open)
  useInert(BEHIND_MENU, open)
  useOnMediaMatch(DESKTOP_NAV_QUERY, open, close)

  return (
    <div ref={rootRef} className="contents xl:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((value) => !value)
        }}
        className="relative flex text-fg-secondary transition-colors after:absolute after:-inset-2 hover:text-fg-primary xl:hidden"
      >
        <MenuToggleIcon open={open} />
      </button>
      <MobileMenuPanel
        id={panelId}
        open={open}
        onNavigate={() => {
          close()
        }}
      />
    </div>
  )
}
