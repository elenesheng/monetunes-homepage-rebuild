import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface InputProps extends ComponentPropsWithoutRef<'input'> {
  icon?: ReactNode
  invalid?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { icon, invalid = false, className, ...props },
  ref,
) {
  return (
    <div className={cn('relative', className)}>
      {icon && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 flex -translate-y-1/2 text-fg-secondary *:size-4"
        >
          {icon}
        </span>
      )}
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          'h-12 w-full rounded-sm border border-border-input bg-surface-1 pr-4 text-base text-fg-primary transition-colors placeholder:text-fg-secondary focus:border-accent-brand focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-accent-brand-text',
          icon ? 'pl-11' : 'pl-4',
        )}
        {...props}
      />
    </div>
  )
})
