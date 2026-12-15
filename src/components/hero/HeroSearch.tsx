import { Search } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { hero } from '@/content/hero'

type Status = { kind: 'idle' } | { kind: 'tooShort' } | { kind: 'searching'; query: string }

export function HeroSearch() {
  const { search } = hero
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const inputRef = useRef<HTMLInputElement>(null)
  const hintId = useId()
  const tooShort = status.kind === 'tooShort'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = query.trim()
    if (trimmed.length < search.minLength) {
      setStatus({ kind: 'tooShort' })
      inputRef.current?.focus()
      return
    }
    setStatus({ kind: 'searching', query: trimmed })
  }

  function handleChange(value: string) {
    setQuery(value)
    if (tooShort && value.trim().length >= search.minLength) setStatus({ kind: 'idle' })
  }

  return (
    <>
      <form
        role="search"
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row"
      >
        <Input
          ref={inputRef}
          className="flex-1"
          icon={<Search strokeWidth={2} />}
          type="search"
          name="q"
          value={query}
          onChange={(event) => {
            handleChange(event.target.value)
          }}
          placeholder={search.placeholder}
          aria-label={search.label}
          aria-describedby={tooShort ? hintId : undefined}
          invalid={tooShort}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
        />
        <Button type="submit" size="lg">
          {search.submit}
        </Button>
      </form>
      <div role="status">
        {tooShort && (
          <p id={hintId} className="mt-3 text-sm text-accent-brand-text">
            {search.tooShort}
          </p>
        )}
        {status.kind === 'searching' && (
          <p className="mt-3 text-sm text-fg-secondary">
            {search.searching.replace('{query}', status.query)}
          </p>
        )}
      </div>
    </>
  )
}
