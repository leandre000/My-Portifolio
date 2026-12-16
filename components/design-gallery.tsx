"use client"

import { designPieces, designTypes, type DesignPiece } from "@/data/design"
import { designPortfolio, designRequestHref } from "@/lib/contact-fields"
import { m, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"

export function DesignGallery() {
  const [active, setActive] = useState(designPieces[0].slug)
  const [groupBy, setGroupBy] = useState<"project" | "type">("project")
  const dialog = useRef<HTMLDialogElement>(null)
  const reduce = useReducedMotion()
  const groups = groupBy === "type"
    ? designTypes.map(type => ({ title: type, project: null, pieces: designPieces.filter(piece => piece.type === type) }))
    : [...new Map(designPieces.map(piece => [piece.project.slug, piece.project])).values()].map(project => ({
      title: project.title, project, pieces: designPieces.filter(piece => piece.project.slug === project.slug),
    }))
  const ordered = groups.flatMap(group => group.pieces)
  const piece = ordered.find(item => item.slug === active) ?? ordered[0]

  function move(offset: number) {
    setActive(slug => {
      const index = ordered.findIndex(item => item.slug === slug)
      return ordered[(index + offset + ordered.length) % ordered.length].slug
    })
  }

  return (
    <div className="site-shell section-space">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Interface design</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-mute">
        Interfaces I have designed from first sketch to shipped screen. Figma files and prototypes are shared on request.
      </p>
      <Link href={designRequestHref(designPortfolio.slug)} prefetch={false} className="action-pill mt-6 bg-brand text-canvas">
        Request design links
      </Link>

      <div role="group" aria-label="Group designs by" className="mt-10 flex flex-wrap gap-2">
        {(["project", "type"] as const).map(group => <button type="button" key={group} aria-pressed={groupBy === group}
          onClick={() => setGroupBy(group)} className="action-pill border border-line text-mute aria-pressed:border-brand aria-pressed:bg-surface aria-pressed:text-ink">
          By {group}
        </button>)}
      </div>
      {groups.filter(group => group.pieces.length).map(group => <section className="mt-8" key={group.title}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">{group.title}</h2>
          {group.project && <Link href={designRequestHref(group.project.slug)} prefetch={false} className="action-pill border border-line text-brand">
            Request design links <span className="sr-only">for {group.project.title}</span>
          </Link>}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {group.pieces.map(item => (
          <li key={item.slug}>
            <button type="button" className="soft-panel block h-full w-full overflow-hidden text-left hover:border-brand"
              onClick={() => { setActive(item.slug); dialog.current?.showModal() }}>
              <Frame piece={item} />
              <span className="block p-5">
                <span className="block text-lg font-medium tracking-tight">{item.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-mute">{item.problem}</span>
                <span className="mt-4 block font-mono text-xs text-brand">{[item.type, ...item.tools].join(" / ")}</span>
              </span>
            </button>
          </li>
        ))}
        </ul>
      </section>)}

      <dialog
        ref={dialog}
        aria-labelledby="design-preview-title"
        className="m-auto max-h-[90dvh] w-[min(calc(100%-2rem),48rem)] overflow-y-auto rounded-[24px] border border-line bg-surface text-ink backdrop:bg-black/70"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault()
            move(event.key === "ArrowRight" ? 1 : -1)
          }
        }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}
      >
        <div className="flex items-center justify-end gap-1 border-b border-line px-3">
          <button type="button" className={iconButton} aria-label="Previous design" onClick={() => move(-1)}>
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden />
          </button>
          <button type="button" className={iconButton} aria-label="Next design" onClick={() => move(1)}>
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
          </button>
          <button type="button" className={iconButton} aria-label="Close preview" autoFocus onClick={() => dialog.current?.close()}>
            <X size={18} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <m.div key={piece.slug} initial={{ opacity: reduce ? 0.8 : 0.65 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
          <Frame piece={piece} large />
          <div className="p-5" aria-live="polite">
            <h2 id="design-preview-title" className="text-2xl font-medium tracking-tight">{piece.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">{piece.problem}</p>
            <p className="mt-4 font-mono text-xs text-brand">{piece.tools.join(" / ")}</p>
            <Link href={designRequestHref(piece.project.slug)} prefetch={false} className="action-pill mt-4 border border-line text-brand">
              Request design links <span className="sr-only">for {piece.project.title}</span>
            </Link>
          </div>
        </m.div>
      </dialog>
    </div>
  )
}

const iconButton = "inline-flex size-11 items-center justify-center hover:text-brand"

function Frame({ piece, large = false }: { piece: DesignPiece; large?: boolean }) {
  return (
    <div className="relative aspect-[16/10] bg-canvas">
      <Image src={piece.image} alt={piece.title} fill className="object-contain" sizes={large ? "768px" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} />
    </div>
  )
}
