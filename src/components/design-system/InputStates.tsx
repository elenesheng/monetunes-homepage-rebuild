import { Search } from 'lucide-react'
import { Input } from '@/components/ui/Input'

export function InputStates() {
  return (
    <div className="grid max-w-xl gap-6">
      <label className="grid gap-2 text-sm text-fg-secondary">
        Default
        <Input placeholder="Artist name or Spotify link" />
      </label>
      <label className="grid gap-2 text-sm text-fg-secondary">
        With icon
        <Input icon={<Search />} placeholder="Artist name or Spotify link" />
      </label>
      <div className="grid gap-2 text-sm text-fg-secondary">
        <label htmlFor="ds-input-error">Error</label>
        <Input
          id="ds-input-error"
          icon={<Search />}
          defaultValue="a"
          invalid
          aria-describedby="ds-input-error-help"
        />
        <p id="ds-input-error-help" className="text-accent-brand-text">
          Type at least 2 characters to search.
        </p>
      </div>
      <label className="grid gap-2 text-sm text-fg-secondary">
        Disabled
        <Input placeholder="Artist name or Spotify link" disabled />
      </label>
    </div>
  )
}
