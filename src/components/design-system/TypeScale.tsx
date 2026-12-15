const samples = [
  {
    className: 'text-5xl leading-display font-extrabold tracking-tight md:text-6xl lg:text-7xl',
    label: 'Display (H1) · 48 / 60 / 72px at base / md / lg · 800',
  },
  { className: 'text-lg', label: 'Lead (md+) · 18 / 28' },
  { className: 'text-base', label: 'Body · 16 / 24' },
  { className: 'text-sm font-medium', label: 'Nav · 14 / 20 · 500' },
  { className: 'text-control font-semibold', label: 'Control · 13 / 19.5 · 600' },
  { className: 'text-xs', label: 'Legal · 12 / 16' },
] as const

export function TypeScale() {
  return (
    <ul className="flex flex-col gap-6">
      {samples.map(({ className, label }) => (
        <li key={label}>
          <p className={className}>Find royalties you’re owed.</p>
          <p className="mt-1 text-xs text-fg-muted">{label}</p>
        </li>
      ))}
    </ul>
  )
}
