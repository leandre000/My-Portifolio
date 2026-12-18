import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { FeaturedImages } from "./featured-images"
import { ProjectFrame } from "./project-frame"
import { ProjectBadge, StackChips } from "./project-details"
import type { Project } from "@/data/projects"

export type Featured = Pick<Project, "slug" | "title" | "tags" | "hero" | "mobileHero" | "role" | "status" | "stack" | "oneLiner" | "outcome">

function StageCard({ project }: { project: Featured }) {
  return <article className="stage-card soft-panel relative grid gap-5 p-4 sm:p-6 lg:sticky lg:grid-cols-[0.70fr_1fr] lg:items-center lg:gap-9 lg:p-8">
    <div>
      <div className="flex flex-wrap items-center gap-2"><ProjectBadge status={project.status} /><span className="font-mono text-xs text-mute">{project.tags[0]}</span></div>
      <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">{project.title}</h3>
      <p className="mt-3 text-sm font-medium text-brand">{project.role}</p>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute sm:text-base">{project.outcome ?? project.oneLiner}</p>
      {!!project.stack.length && <div className="mt-4"><StackChips stack={project.stack} /></div>}
      <a href={"/work/" + project.slug} className="action-pill mt-4 border border-line hover:text-brand">Read case study <ArrowUpRight size={17} aria-hidden /></a>
    </div>
    <div style={{ viewTransitionName: "project-" + project.slug }}>
      <div className="stage-media">
        <ProjectFrame staticFrame defer shot={project.hero} mobile={project.mobileHero} title={project.title} sizes="(min-width: 1280px) 650px, (min-width: 1024px) 54vw, 92vw" />
      </div>
    </div>
  </article>
}

export function FeaturedStage({ projects }: { projects: Featured[] }) {
  return <section id="work" className="site-shell section-space featured-stage">
    <h2 className="section-heading">Featured projects</h2>
    <div className="grid gap-5 lg:gap-8">{projects.map(project => <StageCard key={project.slug} project={project} />)}</div>
    <div className="relative mt-8 flex justify-center">
      <Link href="/work" prefetch={false} className="action-pill border border-line bg-surface text-brand">View all projects <ArrowUpRight size={17} aria-hidden /></Link>
    </div>
    <FeaturedImages />
  </section>
}
