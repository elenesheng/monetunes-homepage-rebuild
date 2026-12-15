import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { buttonVariants, type ButtonVariantProps } from './buttonVariants'
import { SiteLink, type SiteLinkProps } from './SiteLink'

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & ButtonVariantProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: SiteLinkProps & ButtonVariantProps) {
  return <SiteLink className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
