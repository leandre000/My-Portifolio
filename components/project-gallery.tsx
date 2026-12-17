"use client"

import dynamic from "next/dynamic"
import { Maximize2 } from "lucide-react"
import { useId, useRef, useState } from "react"
import type { Shot } from "@/data/projects"
import { ProjectFrame } from "./project-frame"

const ProjectLightbox = dynamic(() => import("./project-lightbox").then(module => module.ProjectLightbox), { ssr: false })

export function ProjectGallery({ shots, title, headingText = "Project gallery" }: { shots: Shot[]; title: string; headingText?: string }) {
  const heading = useId()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  if (!shots.length) return null

  return <section aria-labelledby={heading} className="mt-9">
    <h2 id={heading} className="mb-4 text-2xl font-semibold tracking-tight">{headingText}</h2>
    <div className="grid items-start gap-4 sm:grid-cols-2">
      {shots.map((shot, i) => <button key={shot.src} type="button" aria-label={(shot.kind ? "Enlarge preview: " : "Enlarge screenshot: ") + shot.alt}
        className="group relative min-h-11 rounded-2xl text-left"
        onClick={event => { trigger.current = event.currentTarget; setIndex(i) }}>
        <ProjectFrame shot={shot} title={title} framed={false} sizes="(min-width: 768px) 34vw, 92vw" />
        <span className="absolute right-3 top-3 icon-pill border border-line bg-surface group-hover:text-brand"><Maximize2 size={17} aria-hidden /></span>
      </button>)}
    </div>
    {index !== null && <ProjectLightbox shots={shots} title={title} initial={index} onClose={() => {
      setIndex(null)
      trigger.current?.focus({ preventScroll: true })
    }} />}
  </section>
}
