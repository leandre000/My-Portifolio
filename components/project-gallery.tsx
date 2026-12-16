"use client"

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react"
import { useRef, useState } from "react"
import type { Shot } from "@/data/projects"
import { ProjectFrame } from "./project-frame"

export function ProjectGallery({ shots, title }: { shots: Shot[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  if (!shots.length) return null

  function step(delta: number) {
    setIndex(value => (value + delta + shots.length) % shots.length)
  }
  const current = shots[index]

  return <section aria-labelledby="project-gallery-title" className="mt-9">
    <h2 id="project-gallery-title" className="mb-4 text-2xl font-semibold tracking-tight">Project gallery</h2>
    <div className="grid items-start gap-4 sm:grid-cols-2">
      {shots.map((shot, i) => <button key={shot.src} type="button" aria-label={(shot.kind === "interface-preview" ? "Enlarge interface preview: " : "Enlarge screenshot: ") + shot.alt} className="group relative min-h-11 rounded-2xl text-left" onClick={() => { setIndex(i); dialog.current?.showModal() }}>
        <ProjectFrame shot={shot} title={title} framed={false} sizes="(min-width: 768px) 34vw, 92vw" />
        <span className="absolute right-3 top-3 icon-pill border border-line bg-surface group-hover:text-brand"><Maximize2 size={17} aria-hidden /></span>
      </button>)}
    </div>
    <dialog ref={dialog} aria-label={title + " screenshot gallery"} className="m-auto max-h-[94dvh] w-[min(94vw,1100px)] overflow-auto rounded-[24px] border border-line bg-surface p-4 text-ink backdrop:bg-black/75"
      onKeyDown={event => { if (event.key === "ArrowRight") { event.preventDefault(); step(1) } if (event.key === "ArrowLeft") { event.preventDefault(); step(-1) } }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <p role="status" className="font-mono text-xs text-mute">{index + 1} / {shots.length}</p>
        <div className="flex gap-1">
          {shots.length > 1 && <>
            <button type="button" className="icon-pill border border-line" aria-label="Previous screenshot" onClick={() => step(-1)}><ArrowLeft size={18} aria-hidden /></button>
            <button type="button" className="icon-pill border border-line" aria-label="Next screenshot" onClick={() => step(1)}><ArrowRight size={18} aria-hidden /></button>
          </>}
          <button type="button" className="icon-pill border border-line" aria-label="Close gallery" autoFocus onClick={() => dialog.current?.close()}><X size={18} aria-hidden /></button>
        </div>
      </div>
      <div className="gallery-viewer" onTouchStart={event => { start.current = event.touches[0].clientX }} onTouchEnd={event => {
        if (start.current === null) return
        const delta = event.changedTouches[0].clientX - start.current
        if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1)
        start.current = null
      }}>
        <ProjectFrame shot={current} title={title} framed={false} sizes="(min-width: 1100px) 1040px, 90vw" />
      </div>
      <p className="pt-3 text-sm text-mute">{current.alt}</p>
    </dialog>
  </section>
}
