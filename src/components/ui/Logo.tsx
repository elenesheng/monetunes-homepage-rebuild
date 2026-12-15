import { LOGO_MARK_ID, LOGO_WORDMARK_ID } from '@/assets/logoPaths'
import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1920 359"
      aria-hidden="true"
      focusable="false"
      className={cn('h-7 w-auto', className)}
    >
      <use href={`#${LOGO_MARK_ID}`} className="fill-logo-mark" />
      <use href={`#${LOGO_WORDMARK_ID}`} className="fill-logo-wordmark" />
    </svg>
  )
}
