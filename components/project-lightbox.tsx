"use client"

import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { Shot } from "@/data/projects"
import { ProjectFrame } from "./project-frame"

export function ProjectLightbox({ shots, title, initial, onClose }: {
  shots: Shot[]; title: string; initial: number; onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const lastTap = useRef(0)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(initial)
  const [zoomed, setZoomed] = useState(false)
  const canZoom = shots.some(shot => shot.artwork)

  useEffect(() => { dialog.current?.showModal() }, [])

  function step(delta: number) {
    setIndex(value => (value + delta + shots.length) % shots.length)
    setZoomed(false)
    viewport.current?.scrollTo(0, 0)
  }

  function toggleZoom() {
    if (zoomed) viewport.current?.scrollTo(0, 0)
    setZoomed(!zoomed)
  }

  const current = shots[index]
  return (
    <dialog ref={dialog} onClose={onClose} aria-label={title + " image gallery"} className="project-lightbox m-auto max-h-[94dvh] w-[min(94vw,1100px)] overflow-auto rounded-[24px] border border-line bg-surface p-4 text-ink backdrop:bg-black/75"
      onKeyDown={event => {
        if (zoomed || shots.length < 2) return
        if (event.key === "ArrowRight") { event.preventDefault(); step(1) }
        if (event.key === "ArrowLeft") { event.preventDefault(); step(-1) }
      }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <p role="status" className="font-mono text-xs text-mute">{index + 1} / {shots.length}</p>
        <div className="flex gap-2">
          {shots.length > 1 && <>
            <button type="button" className="icon-pill border border-line" aria-label="Previous screenshot" onClick={() => step(-1)}><ArrowLeft size={18} aria-hidden /></button>
            <button type="button" className="icon-pill border border-line" aria-label="Next screenshot" onClick={() => step(1)}><ArrowRight size={18} aria-hidden /></button>
          </>}
          {canZoom && <button type="button" className="icon-pill border border-line"
            aria-label={zoomed ? "Zoom out" : "Zoom in"} onClick={toggleZoom}>
            {zoomed ? <ZoomOut size={18} aria-hidden /> : <ZoomIn size={18} aria-hidden />}
          </button>}
          <button type="button" className="icon-pill border border-line" aria-label="Close gallery" autoFocus onClick={() => dialog.current?.close()}><X size={18} aria-hidden /></button>
        </div>
      </div>
      <div ref={viewport} className={canZoom ? "design-lightbox-viewport" : "gallery-viewer"} data-zoomed={zoomed || undefined}
        role={canZoom ? "region" : undefined} aria-label={canZoom ? "Artwork viewport" : undefined} tabIndex={zoomed ? 0 : undefined}
        onPointerDown={event => {
          if (!canZoom || event.pointerType !== "mouse" || event.button !== 0) return
          const box = event.currentTarget
          drag.current = { x: event.clientX, y: event.clientY, left: box.scrollLeft, top: box.scrollTop }
          box.setPointerCapture(event.pointerId)
        }}
        onPointerMove={event => {
          if (!zoomed || !drag.current) return
          const { x, y, left, top } = drag.current
          event.currentTarget.scrollTo(left + x - event.clientX, top + y - event.clientY)
        }}
        onPointerUp={event => {
          if (drag.current && Math.hypot(event.clientX - drag.current.x, event.clientY - drag.current.y) < 6) toggleZoom()
          drag.current = null
        }}
        onPointerCancel={() => { drag.current = null }}
        onTouchStart={event => { start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }} onTouchEnd={event => {
        if (start.current === null) return
        const dx = event.changedTouches[0].clientX - start.current.x
        const dy = event.changedTouches[0].clientY - start.current.y
        if (!zoomed && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
        else if (canZoom && Math.hypot(dx, dy) < 12) {
          const now = performance.now()
          if (lastTap.current && now - lastTap.current < 320) {
            toggleZoom()
            lastTap.current = 0
          } else lastTap.current = now
        }
        start.current = null
      }}>
        <div key={current.src} className={zoomed ? "w-[200%]" : undefined}>
          <ProjectFrame shot={current} title={title} framed={false} sizes={zoomed ? "(min-width: 1100px) 2080px, 180vw" : "(min-width: 1100px) 1040px, 90vw"} />
        </div>
      </div>
      <p className="pt-3 text-sm text-mute">{current.alt}</p>
    </dialog>
  )
}
