import { footer } from '@/content/footer'
import { socialIcons } from './socialIcons'

export function SocialLinks() {
  return (
    <ul className="mt-10 flex items-center gap-3">
      {footer.social.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            className="relative flex size-9 items-center justify-center rounded-md border border-border-subtle text-fg-secondary transition-colors after:absolute after:-inset-1 hover:border-fg-primary/30 hover:text-fg-primary"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              aria-hidden="true"
              {...socialIcons[icon].props}
            >
              {socialIcons[icon].body}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
