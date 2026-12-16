import { Capabilities } from "@/components/capabilities"
import { ContactSection } from "@/components/contact-section"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { Hero } from "@/components/hero"
import { SelectedWork } from "@/components/selected-work"
import { StatusStrip } from "@/components/status-strip"
import { Certifications, Education, References, Services, Testimonials } from "@/components/credentials"
import { ProjectIndex } from "@/components/project-index"
import { ProjectArchive } from "@/components/project-archive"
import { projectIndexItems, projects } from "@/data/projects"
import { experience } from "@/data/experience"
import { skillGroups } from "@/data/skills"

const years = new Set<number>()
for (const item of experience) {
  const bounds = item.period.match(/\d{4}/g)?.map(Number) ?? []
  if (bounds.length) for (let year = bounds[0]; year <= (bounds[1] ?? bounds[0]); year++) years.add(year)
}

const stats = [
  { label: "Case studies", value: projects.length },
  { label: "Live products", value: projects.filter(item => item.status === "Live" && item.liveUrl).length },
  { label: "Years covered", value: years.size },
  { label: "Listed skills", value: new Set(skillGroups.flatMap(group => group.items)).size },
]

export default function HomePage() {
  return <>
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
    <Education />
    <Certifications />
    <References />
    <Testimonials />
    <ContactSection />
  </>
}
