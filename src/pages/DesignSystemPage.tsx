import { ButtonStates } from '@/components/design-system/ButtonStates'
import { ColorTokens } from '@/components/design-system/ColorTokens'
import { DsSection } from '@/components/design-system/DsSection'
import { InputStates } from '@/components/design-system/InputStates'
import { MotionTokens } from '@/components/design-system/MotionTokens'
import { TypeScale } from '@/components/design-system/TypeScale'
import { PageMeta } from '@/components/seo/PageMeta'
import { Container } from '@/components/ui/Container'
import { designSystemPage } from '@/content/pages'

export default function DesignSystemPage() {
  return (
    <>
      <PageMeta title={designSystemPage.title} description={designSystemPage.description} noindex />
      <Container className="pt-28 pb-24">
        <h1 className="text-4xl font-extrabold tracking-tight">{designSystemPage.heading}</h1>
        <p className="mt-3 max-w-2xl text-fg-secondary">{designSystemPage.intro}</p>
        <DsSection title="Color">
          <ColorTokens />
        </DsSection>
        <DsSection title="Type">
          <TypeScale />
        </DsSection>
        <DsSection title="Motion">
          <MotionTokens />
        </DsSection>
        <DsSection title="Button">
          <ButtonStates />
        </DsSection>
        <DsSection title="Input">
          <InputStates />
        </DsSection>
      </Container>
    </>
  )
}
