import { DeferredCapabilities, DeferredContact, DeferredQueries } from "@/components/home-island"
import { CapabilitiesFallback, ContactFallback, QueriesFallback } from "@/components/home-fallback"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { Hero } from "@/components/hero"
import { SelectedWork } from "@/components/selected-work"
import { StatusStrip } from "@/components/status-strip"
import { Certifications, Education, References, Services, Testimonials } from "@/components/credentials"
import { designProjects, projects } from "@/data/projects"
import { experienceYears } from "@/data/experience"
import { skillGroups } from "@/data/skills"
import { faqJsonLd } from "@/data/faq"
import { showcaseDesignTargets } from "@/data/design"
import { references } from "@/data/references"
import { personJsonLd, site } from "@/data/site"
import { StructuredData } from "@/components/structured-data"
import type { Metadata } from "next"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const stats = [
  { label: "Case studies", value: projects.length },
  { label: "Live products", value: projects.filter(item => item.status === "Live" && item.liveUrl).length },
  { label: "Years covered", value: experienceYears, suffix: "+" },
  { label: "Listed skills", value: new Set(skillGroups.flatMap(group => group.items)).size },
]

export default function HomePage() {
  const callUrl = process.env.NEXT_PUBLIC_CAL_URL || undefined
  return <>
    <StructuredData entries={[personJsonLd, { "@type": "WebSite", name: site.name, url: site.url }, faqJsonLd]} />
    <Hero />
    <StatusStrip stats={stats} />
    <SelectedWork />
    <DeferredCapabilities fallback={<CapabilitiesFallback />} />
    <ExperienceTimeline />
    <Services />
    <DeferredQueries callUrl={callUrl} fallback={<QueriesFallback />} />
    <Education />
    <Certifications />
    <References />
    <Testimonials />
    <DeferredContact designTargets={[...showcaseDesignTargets, ...designProjects()]}
      referenceTargets={references.map(({ slug, name }) => ({ slug, title: name }))} fallback={<ContactFallback />} />
  </>
}
