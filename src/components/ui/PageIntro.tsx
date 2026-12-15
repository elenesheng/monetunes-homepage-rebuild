import type { ReactNode } from 'react'

interface PageIntroProps {
  lead?: ReactNode
  heading: string
  intro: string
}

export function PageIntro({ lead, heading, intro }: PageIntroProps) {
  return (
    <>
      {lead}
      <h1 className="mt-6 text-5xl leading-display font-extrabold tracking-tight md:text-6xl md:leading-none">
        {heading}
      </h1>
      <p className="mt-6 max-w-measure text-base leading-relaxed text-fg-secondary md:text-lg md:leading-7">
        {intro}
      </p>
    </>
  )
}
