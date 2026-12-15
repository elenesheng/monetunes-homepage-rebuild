import { cn } from '@/lib/cn'

const MORPH_PATH =
  'M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22'

export function MenuToggleIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn(
        'size-7 transition-transform duration-entrance ease-in-out',
        open && '-rotate-45',
      )}
    >
      <path
        d={MORPH_PATH}
        className={cn(
          'transition-dash duration-entrance ease-in-out',
          open ? 'menu-icon-open' : 'menu-icon-closed',
        )}
      />
      <path d="M7 16 27 16" />
    </svg>
  )
}
