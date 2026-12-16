import { ProjectCard } from "@/components/project-card"
import { Reveal } from "@/components/reveal"
import { homeProjects } from "@/data/projects"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

export function SelectedWork() {
  const [lead, second, third, ...more] = homeProjects()
  const cards = [lead, second, third].map(({ slug, title, label, tags, oneLiner, hero }) => ({
    slug, title, label, tags, oneLiner, hero,
  }))

  return (
    <section id="work" className="border-t border-line">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
        <Reveal>
          <h2 className="mb-7 text-3xl font-semibold tracking-tight md:text-4xl">Selected work</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {cards.map((project, index) => (
            <Reveal key={project.slug} className={index === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={project} featured lead={index === 0} />
            </Reveal>
          ))}
        </div>
        <Link prefetch={false} href="/work" className="my-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline">
          View all work <ArrowUpRight strokeWidth={1.5} size={16} aria-hidden />
        </Link>
        <ul className="divide-y divide-line border-y border-line">
          {more.map((project) => (
            <li key={project.slug}>
              <Link prefetch={false} href={`/work/${project.slug}`} className="flex min-h-11 flex-wrap items-center justify-between gap-2 py-3 hover:text-brand">
                <span className="text-sm font-medium">{project.title}</span>
                <span className="flex items-center gap-3 font-mono text-xs text-mute">
                  {project.tags[0]} <ArrowUpRight strokeWidth={1.5} size={16} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
