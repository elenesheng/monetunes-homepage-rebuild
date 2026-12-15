import { useState } from 'react'
import { Container } from '@/components/ui/Container'
import { hero } from '@/content/hero'
import { useInView } from '@/hooks/useInView'
import { HeroDemoPrompt } from './HeroDemoPrompt'
import { HeroHeading } from './HeroHeading'
import { HeroNetwork } from './HeroNetwork'
import { HeroSearch } from './HeroSearch'
import { MotionToggle } from './MotionToggle'
import { SocietyMarquee } from './SocietyMarquee'

export function Hero() {
  const [sectionRef, inView] = useInView<HTMLElement>()
  const [paused, setPaused] = useState(false)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      data-paused={paused || !inView || undefined}
      className="relative bg-canvas"
    >
      <div className="flex min-h-hero flex-col">
        <Container className="flex flex-1 flex-col">
          <div className="flex flex-1 flex-col justify-center pt-20 pb-10 md:pt-32 lg:pt-36">
            <div className="grid gap-10 md:grid-cols-2 xl:gap-16">
              <div>
                <HeroHeading />
                <p className="mt-6 max-w-measure animate-reveal text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg md:leading-7">
                  {hero.subtitle}
                </p>
                <div id="find-royalties" className="mt-8 max-w-xl animate-reveal scroll-mt-24">
                  <HeroSearch />
                  <HeroDemoPrompt />
                </div>
              </div>
              <div className="hidden animate-reveal self-start md:block md:pt-2">
                <HeroNetwork />
              </div>
            </div>
          </div>
          <SocietyMarquee
            action={
              <MotionToggle
                paused={paused}
                onToggle={() => {
                  setPaused((value) => !value)
                }}
              />
            }
          />
        </Container>
      </div>
    </section>
  )
}
