import type { ReactNode } from 'react'

export function DsSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border-default py-12">
      <h2 className="mb-6 text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}
