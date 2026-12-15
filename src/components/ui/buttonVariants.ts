import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
  'relative inline-flex items-center justify-center rounded-sm whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-accent-brand font-semibold text-accent-brand-fg hover:bg-accent-brand-press active:bg-accent-brand-press',
        outline:
          'border border-border-control font-semibold text-fg-primary hover:border-border-control-hover hover:bg-surface-3 active:bg-surface-4',
        ghost: 'font-normal text-fg-muted hover:bg-fg-primary/6 hover:text-fg-secondary',
        link: 'font-semibold text-accent-brand-text underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 px-3 text-control after:absolute after:inset-x-0 after:-inset-y-1 sm:px-3.5',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-button',
        inline: 'text-sm',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
