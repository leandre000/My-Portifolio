"use client"

import { Reveal } from "@/components/reveal"
import { skillGroups } from "@/data/skills"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { useState } from "react"

export function Capabilities() {
  const [active, setActive] = useState(skillGroups[0].id)
  const reduce = useReducedMotion()
  const group = skillGroups.find((item) => item.id === active) ?? skillGroups[0]

  return (
    <section id="capabilities" className="scroll-mt-16 border-t border-line below-fold">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Capabilities</h2>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-1 border-b border-line" role="tablist" aria-label="Skill groups">
          {skillGroups.map((item, index) => {
            const selected = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`panel-${item.id}`}
                className="relative h-11 shrink-0 px-3 font-mono text-[12px] text-mute aria-selected:text-ink"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(item.id)}
                onKeyDown={(event) => {
                  const last = skillGroups.length - 1
                  const next = { ArrowLeft: index === 0 ? last : index - 1,
                    ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last }[
                      event.key as "ArrowLeft" | "ArrowRight" | "Home" | "End"
                    ]
                  if (next === undefined) return
                  event.preventDefault()
                  setActive(skillGroups[next].id)
                  document.getElementById(`tab-${skillGroups[next].id}`)?.focus()
                }}
              >
                {selected &&
                  (reduce ? (
                    <span className="absolute inset-x-3 bottom-0 h-px bg-brand" />
                  ) : (
                    <m.span
                      layoutId="skill-indicator"
                      className="absolute inset-x-3 bottom-0 h-px bg-brand"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    />
                  ))}
                {item.label}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={group.id}
            role="tabpanel"
            tabIndex={0}
            id={`panel-${group.id}`}
            aria-labelledby={`tab-${group.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pt-6"
          >
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full border border-line bg-surface px-2.5 py-1.5 font-mono text-[13px]">
                  {item}
                </li>
              ))}
            </ul>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
