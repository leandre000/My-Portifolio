import { Capabilities } from "@/components/capabilities"
import { ContactSection } from "@/components/contact-section"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { Hero } from "@/components/hero"
import { SelectedWork } from "@/components/selected-work"
import { DeferredSection } from "@/components/deferred-section"

export default function HomePage() {
  return (
    <>
      <Hero />
      <DeferredSection id="work"><SelectedWork /></DeferredSection>
      <DeferredSection id="capabilities"><Capabilities /></DeferredSection>
      <DeferredSection id="experience"><ExperienceTimeline /></DeferredSection>
      <DeferredSection id="contact"><ContactSection /></DeferredSection>
    </>
  )
}
