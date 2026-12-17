"use client"

import { useRef, useState } from "react"
import { X } from "lucide-react"

export function CertificateViewer({ title, path }: { title: string; path: string }) {
  const modal = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  return <>
    <button ref={trigger} type="button" className="action-pill !px-2 text-mute" aria-label={"Preview " + title}
      onClick={() => { setReady(false); setOpen(true); modal.current?.showModal() }}>Preview</button>
    <dialog ref={modal} aria-label={title + " certificate preview"}
      className="m-auto w-[min(94vw,900px)] max-w-none overflow-hidden rounded-2xl border border-line bg-surface text-ink backdrop:bg-black/70"
      onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }) }}>
      <div className="flex items-center justify-between gap-3 border-b border-line p-3">
        <h2 className="font-semibold">{title}</h2>
        <button type="button" className="icon-pill border border-line" aria-label="Close certificate preview" onClick={() => modal.current?.close()}><X size={18} aria-hidden /></button>
      </div>
      {open && <div aria-busy={!ready} className="relative h-[68dvh] bg-canvas">
        {!ready && <div className="skeleton absolute inset-0"><span className="sr-only" role="status">Loading certificate PDF</span></div>}
        <iframe title={title + " PDF"} src={path} className={"h-full w-full " + (ready ? "relative" : "invisible")} onLoad={() => setReady(true)} />
      </div>}
      <a href={path} className="action-pill mx-3 text-brand" target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
    </dialog>
  </>
}
