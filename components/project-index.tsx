"use client"

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { m, useReducedMotion } from "framer-motion"
import { useEffect, useId, useRef, useState, useTransition } from "react"
import { createPortal } from "react-dom"
import type { Project, Shot } from "@/data/projects"
import { projectFilters, type ProjectFilter } from "@/data/project-filters"
import { ProjectBadge } from "./project-details"

export type IndexProject = Pick<Project, "slug" | "title" | "status" | "tags" | "filters" | "year" | "stack"> & {
  hero: Pick<Shot, "src" | "width" | "height">
}

export function ProjectIndex({ items }: { items: IndexProject[] }) {
  const [filter, setFilter] = useState<ProjectFilter | "All">("All")
  const [pending, startTransition] = useTransition()
  const [preview, setPreview] = useState<IndexProject | null>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [previewHost, setPreviewHost] = useState<HTMLElement | null>(null)
  useEffect(() => setPreviewHost(document.body), [])
  const reduced = useReducedMotion()
  const indicator = useId()
  const visible = items.filter(item => filter === "All" || item.filters.includes(filter))

  function move(event: React.PointerEvent) {
    if (event.pointerType !== "mouse" || !frame.current || !matchMedia("(hover: hover) and (pointer: fine)").matches) return
    const x = Math.max(12, Math.min(event.clientX + 24, innerWidth - 332))
    const y = Math.max(12, Math.min(event.clientY - 100, innerHeight - 238))
    frame.current.style.left = x + "px"
    frame.current.style.top = y + "px"
    frame.current.style.right = "auto"
  }

  return <>
    <div role="group" aria-label="Filter projects" className="mb-5 flex flex-wrap gap-2">
      {(["All", ...projectFilters] as const).map(item => <button key={item} type="button" aria-pressed={filter === item} className="action-pill relative isolate border border-line text-sm text-mute aria-pressed:text-ink"
        onClick={() => { setPreview(null); startTransition(() => setFilter(item)) }}>
        {filter === item && <m.span layoutId={reduced ? undefined : indicator} className="absolute inset-0 -z-10 rounded-full bg-surface" />}
        {item}
      </button>)}
    </div>
    <p role="status" className="sr-only">{visible.length} projects</p>
    <ul aria-busy={pending} className={"relative divide-y divide-line rounded-[24px] border border-line bg-surface px-3 sm:px-5 " + (pending ? "loading-results" : "")}>
      {visible.map(project => <m.li key={project.slug} layout={reduced ? false : "position"}>
        <Link href={"/work/" + project.slug} prefetch={false} className="group grid min-h-[72px] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl px-2 py-3 hover:bg-canvas focus-visible:bg-canvas sm:grid-cols-[minmax(0,1fr)_auto_auto]"
          onPointerEnter={event => { if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches) { setPreview(project); move(event) } }}
          onPointerMove={move} onPointerLeave={() => setPreview(null)}
          onFocus={() => {
            if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return
            if (frame.current) { frame.current.style.left = "auto"; frame.current.style.right = "24px"; frame.current.style.top = "30%" }
            setPreview(project)
          }} onBlur={() => setPreview(null)}>
          <span><span className="block font-semibold group-hover:text-brand">{project.title}</span>
            <span className="mt-1 block font-mono text-xs leading-relaxed text-mute">
              {[project.tags[0], project.year, project.stack.join(", ")].filter(Boolean).join(" · ")}
            </span></span>
          <ProjectBadge status={project.status} />
          <ArrowUpRight size={18} className="hidden text-brand sm:block" aria-hidden />
        </Link>
      </m.li>)}
    </ul>
    {previewHost && createPortal(<div ref={frame} aria-hidden="true" className="index-preview pointer-events-none fixed right-6 top-1/3 z-40 hidden w-[320px] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
      {preview && <div className="p-2">
        {preview.hero.src && <Image src={preview.hero.src} alt="" width={preview.hero.width ?? 1280} height={preview.hero.height ?? 800} sizes="300px" className="w-full rounded-lg" />}
        <p className="px-2 py-1.5 text-xs font-medium">{preview.title}</p>
      </div>}
    </div>, previewHost)}
  </>
}
