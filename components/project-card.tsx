"use client"

import { ShotFrame } from "@/components/shot-frame"
import type { Project } from "@/data/projects"
import { m, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

type CardProject = Pick<Project, "slug" | "title" | "label" | "tags" | "oneLiner" | "hero">

export function ProjectCard({ project, featured = false, lead = false }: { project: CardProject; featured?: boolean; lead?: boolean }) {
  const reduce = useReducedMotion()
  const Heading = featured ? "h3" : "h2"

  return (
    <m.article
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group h-full border border-line bg-surface theme-surface hover:border-brand"
    >
      <Link prefetch={false} href={`/work/${project.slug}`} className={`flex h-full flex-col ${lead ? "md:grid md:grid-cols-[1fr_1.15fr]" : ""}`}>
        {project.hero.src && (
          <m.div layoutId={reduce ? undefined : `media-${project.slug}`} className={lead ? "md:order-2" : ""}>
            <ShotFrame src={project.hero.src} alt={project.hero.alt} sizes="(min-width: 1200px) 600px, (min-width: 768px) 50vw, 100vw" className={lead ? "!border-0 !border-b md:!border-b-0 md:!border-l" : "!border-0 !border-b"} />
          </m.div>
        )}
        <div className={`flex flex-1 flex-col p-5 ${featured ? "sm:p-7" : ""}`}>
          <div className="flex items-start justify-between gap-4">
            <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-2 font-mono text-xs text-brand">
              {(project.label ? [project.label, ...project.tags] : project.tags).map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <ArrowUpRight strokeWidth={1.5} size={22} className="shrink-0 group-hover:text-brand" aria-hidden />
          </div>
          <Heading className={`mt-8 font-semibold leading-tight tracking-tight ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
            {project.title}
          </Heading>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">{project.oneLiner}</p>
          {featured && <span className="mt-auto pt-8 text-xs font-medium text-brand">Read case study</span>}
        </div>
      </Link>
    </m.article>
  )
}
