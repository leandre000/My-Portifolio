"use client"

import { designPieces, type DesignPiece } from "@/data/design"
import { m, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"

export function DesignGallery() {
  const [active, setActive] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const reduce = useReducedMotion()
  const piece = designPieces[active]

  function move(offset: number) {
    setActive((index) => (index + offset + designPieces.length) % designPieces.length)
  }

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Interface design</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-mute">
        Interfaces I have designed, from first sketch to shipped screen. Full files and prototypes available on request.
      </p>
      <Link href="/?subject=Project&intent=design#contact" className="mt-6 inline-flex h-11 items-center bg-brand px-4 text-sm text-canvas">
        Request design files
      </Link>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {designPieces.map((item, index) => (
          <li key={item.slug}>
            <button type="button" className="block h-full w-full border border-line bg-surface text-left hover:border-brand"
              onClick={() => { setActive(index); dialog.current?.showModal() }}>
              <Frame piece={item} />
              <span className="block p-5">
                <span className="block text-lg font-medium tracking-tight">{item.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-mute">{item.problem}</span>
                <span className="mt-4 block font-mono text-xs text-brand">{item.tools.join(" / ")}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="design-preview-title"
        className="m-auto max-h-[90dvh] w-[min(calc(100%-2rem),48rem)] overflow-y-auto border border-line bg-surface text-ink backdrop:bg-black/70"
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
          </div>
        </m.div>
      </dialog>
    </div>
  )
}

const iconButton = "inline-flex size-11 items-center justify-center hover:text-brand"

function Frame({ piece, large = false }: { piece: DesignPiece; large?: boolean }) {
  if (!piece.image) {
    return (
      <div className="flex min-h-20 items-end border-b border-line bg-canvas p-5">
        {/* TODO: add image */}
        <p className="font-mono text-xs text-mute">Preview slot</p>
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/10] bg-canvas">
      <Image src={piece.image} alt={piece.title} fill className="object-contain" sizes={large ? "768px" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} />
    </div>
  )
}
