"use client"

import { Reveal } from "@/components/reveal"
import { skillGroups } from "@/data/skills"
import { m, useReducedMotion } from "framer-motion"
import { GitAndGitHubIcons, groupIcons, skillIcons } from "./capability-icons"
import { useState } from "react"

export function Capabilities() {
  const [active, setActive] = useState(skillGroups[0].id)
  const reduce = useReducedMotion()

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
            const Icon = groupIcons[item.id]
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`panel-${item.id}`}
                className="group relative flex min-h-11 shrink-0 items-center gap-2 px-3 font-mono text-xs text-mute aria-selected:text-ink"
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
                <Icon aria-hidden size={20} className="shrink-0 text-mute group-hover:text-brand group-focus-visible:text-brand" />
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="grid pt-6">
          {skillGroups.map(group => <div key={group.id} role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`}
            aria-hidden={group.id !== active} tabIndex={group.id === active ? 0 : -1}
            className="capability-panel col-start-1 row-start-1 min-w-0 self-start aria-hidden:invisible">
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item, index) => {
                const Icon = item === "Git and GitHub" ? GitAndGitHubIcons : skillIcons[item]
                return <li key={item} className="skill-chip group flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 font-mono text-[13px]"
                  style={{ animationDelay: `${index * 32}ms` }}>
                  <span className="flex shrink-0 items-center gap-1 text-mute group-hover:text-brand">
                    <Icon aria-hidden size={20} />
                  </span>
                  <span>{item}</span>
                </li>
              })}
            </ul>
          </div>)}
        </div>
      </div>
    </section>
  )
}
