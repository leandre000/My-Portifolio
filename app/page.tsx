import { Capabilities } from "@/components/capabilities"
import { ContactSection } from "@/components/contact-section"
import { CommonQueries } from "@/components/common-queries"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { Hero } from "@/components/hero"
import { SelectedWork } from "@/components/selected-work"
import { StatusStrip } from "@/components/status-strip"
import { Certifications, Education, References, Services, Testimonials } from "@/components/credentials"
import { ProjectIndex } from "@/components/project-index"
import { ProjectArchive } from "@/components/project-archive"
import { designProjects, projectIndexItems, projects } from "@/data/projects"
import { experienceYears } from "@/data/experience"
import { skillGroups } from "@/data/skills"
import { faqJsonLd } from "@/data/faq"

const stats = [
  { label: "Case studies", value: projects.length },
  { label: "Live products", value: projects.filter(item => item.status === "Live" && item.liveUrl).length },
  { label: "Years covered", value: experienceYears, suffix: "+" },
  { label: "Listed skills", value: new Set(skillGroups.flatMap(group => group.items)).size },
]

export default function HomePage() {
  const callUrl = process.env.NEXT_PUBLIC_CAL_URL || undefined
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
    <Hero />
    <StatusStrip stats={stats} />
    <SelectedWork />
    <section id="project-index" className="site-shell section-space below-fold">
      <h2 className="section-heading">Project index</h2>
      <ProjectIndex items={projectIndexItems()} />
      <ProjectArchive />
    </section>
    <Capabilities />
    <ExperienceTimeline />
    <Services />
    <CommonQueries callUrl={callUrl} />
    <Education />
    <Certifications />
    <References />
    <Testimonials />
    <ContactSection designTargets={designProjects()} />
  </>
}
