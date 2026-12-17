import { DeferredCapabilities, DeferredContact, DeferredProjectIndex, DeferredQueries } from "@/components/home-island"
import { CapabilitiesFallback, ContactFallback, ProjectIndexFallback, QueriesFallback } from "@/components/home-fallback"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { Hero } from "@/components/hero"
import { SelectedWork } from "@/components/selected-work"
import { StatusStrip } from "@/components/status-strip"
import { Certifications, Education, References, Services, Testimonials } from "@/components/credentials"
import { ProjectArchive } from "@/components/project-archive"
import { designProjects, projectIndexItems, projects } from "@/data/projects"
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
  const index = projectIndexItems()
  return <>
    <StructuredData entries={[personJsonLd, { "@type": "WebSite", name: site.name, url: site.url }, faqJsonLd]} />
    <Hero />
    <StatusStrip stats={stats} />
    <SelectedWork />
    <section id="project-index" className="site-shell section-space below-fold">
      <h2 className="section-heading">Project index</h2>
      <DeferredProjectIndex items={index} fallback={<ProjectIndexFallback items={index} />} />
      <ProjectArchive />
    </section>
    <DeferredCapabilities fallback={<CapabilitiesFallback />} />
    <ExperienceTimeline />
    <Services />
    <DeferredQueries callUrl={callUrl} fallback={<QueriesFallback />} />
    <Education />
    <Certifications />
    <References />
    <Testimonials />
    <DeferredContact designTargets={[...designProjects(), ...showcaseDesignTargets]}
      referenceTargets={references.map(({ slug, name }) => ({ slug, title: name }))} fallback={<ContactFallback />} />
  </>
}
