import { ChevronDown } from 'lucide-react'
import { useId, useRef, useState, type FocusEvent } from 'react'
import { SiteLink } from '@/components/ui/SiteLink'
import type { MenuEntry } from '@/content/navigation'
import { useDismiss, type DismissReason } from '@/hooks/useDismiss'
import { cn } from '@/lib/cn'
import { navLinkClass } from './navStyles'

export function UseCasesMenu({ menu }: { menu: MenuEntry }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  const close = (reason?: DismissReason) => {
    setOpen(false)
    if (reason === 'escape') triggerRef.current?.focus()
  }
  useDismiss(rootRef, open, close)

  const closeWhenFocusLeaves = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  return (
    <div ref={rootRef} className="relative" onBlur={closeWhenFocusLeaves}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((value) => !value)
        }}
        className={cn(navLinkClass, 'group aria-expanded:text-fg-primary')}
      >
        {menu.label}
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 transition-transform duration-base group-aria-expanded:rotate-180"
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-0 z-menu mt-2 w-110 rounded-md border border-border-default bg-surface-2 p-2"
      >
        <ul className="grid grid-cols-2 gap-0.5">
          {menu.items.map((item) => (
            <li key={item.href}>
              <SiteLink
                href={item.href}
                onClick={() => {
                  close()
                }}
                className="block rounded-sm p-3 text-sm font-medium text-fg-primary transition-colors hover:bg-fg-primary/6"
              >
                {item.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
