"use client"

import { faq } from "@/data/faq"
import { site } from "@/data/site"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { CalendarDays, Mail, Plus } from "lucide-react"
import { useId, useRef, useState } from "react"

export function CommonQueries({ callUrl }: { callUrl?: string }) {
  const id = useId()
  const reduce = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const buttons = useRef<Array<HTMLButtonElement | null>>([])

  return <section id="common-queries" className="site-shell section-space below-fold" aria-labelledby={id + "-heading"}>
    <h2 id={id + "-heading"} className="section-heading !mb-3">Common Queries</h2>
    <p className="mb-7 text-mute">Questions about how I work and what I offer, answered simply.</p>
    <div className="grid max-w-4xl gap-2.5">
      {faq.map(({ question, answer, link }, index) => {
        const open = active === index
        const control = id + "-question-" + index
        const panel = id + "-answer-" + index
        return <div key={question} className={["soft-panel", open ? "border-l-4 border-l-brand" : ""].join(" ")}>
          <h3>
            <button type="button" id={control} ref={element => { buttons.current[index] = element }}
              aria-expanded={open} aria-controls={panel}
              onClick={() => setActive(open ? null : index)}
              onKeyDown={event => {
                const direction = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
                if (!direction) return
                event.preventDefault()
                buttons.current[(index + direction + faq.length) % faq.length]?.focus()
              }}
              className="flex min-h-14 w-full items-center justify-between gap-4 rounded-[24px] px-4 py-3 text-left font-medium sm:px-6">
              {question}
              <Plus size={21} aria-hidden className={"shrink-0 text-brand motion-safe:transition-transform " + (open ? "rotate-45" : "")} />
            </button>
          </h3>
          <div id={panel} role="region" aria-labelledby={control} aria-hidden={!open}>
            <AnimatePresence initial={false}>
              {open && <m.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                transition={{ duration: reduce ? 0 : 0.24, ease: "easeOut" }} className="overflow-hidden">
                <p className="max-w-prose px-4 pb-5 leading-relaxed text-mute sm:px-6">{answer}</p>
                {link && <a className="action-pill mx-4 mb-5 border border-line text-brand sm:mx-6" href={link.href}>{link.label}</a>}
              </m.div>}
            </AnimatePresence>
          </div>
        </div>
      })}
    </div>
    <div className="mt-6 flex max-w-4xl flex-wrap items-center gap-2 border-t border-line pt-5">
      <p className="mr-auto pr-3 font-medium">Still have a question?</p>
      <a className="action-pill border border-line" href={"mailto:" + site.email}><Mail size={17} aria-hidden /> Email me</a>
      <a className="action-pill border border-line text-brand"
        href={callUrl ?? "mailto:" + site.email + "?subject=Request%20a%20call"}
        target={callUrl ? "_blank" : undefined} rel={callUrl ? "noopener noreferrer" : undefined}>
        <CalendarDays size={17} aria-hidden /> Request a call
      </a>
    </div>
  </section>
}
