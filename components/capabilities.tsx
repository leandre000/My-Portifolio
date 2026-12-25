"use client"

import { Reveal } from "@/components/reveal"
import profiles from "@/generated/skills.json"
import { financeNote, levels, skillGroups } from "@/data/skills"
import { m, useReducedMotion } from "framer-motion"
import { GitAndGitHubIcons, groupIcons, skillIcons } from "./capability-icons"
import { useState } from "react"

export function Capabilities() {
  const [active, setActive] = useState(skillGroups[0].id)
  const [levelFilter, filter] = useState("All")
  const skills: Record<string, {level: typeof levels[number]; count:number; since:number|null; evidence: {slug:string;title:string}[]}> = profiles as Record<string, {level: typeof levels[number]; count:number; since:number|null; evidence: {slug:string;title:string}[]}>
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-2xl text-sm leading-6 text-mute">Learning · practising the basics. Working · building with guidance. Proficient · working independently. Advanced · guiding others.</p>
          <label>Level <select className="min-h-11 rounded-xl border border-line bg-surface px-3 text-base" value={levelFilter} onChange={e=>filter(e.target.value)}>
            {["All", ...levels].map(step => <option key={step}>{step}</option>)}
          </select></label>
        </div>
        <p className="mt-3 text-xs leading-5 text-mute">Years reflect dated public examples. Counts include only case studies with a confirmed stack.</p>
        <p className="mt-4 text-sm"><strong>How I work</strong> · Follow a proof link to see the tools used in a specific project.</p>
        <div className="pt-6">
          {skillGroups.map(group => <div hidden={group.id !== active} key={group.id} role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`}
            aria-hidden={group.id !== active} tabIndex={group.id === active ? 0 : -1}
            className="capability-panel col-start-1 row-start-1 min-w-0 self-start aria-hidden:invisible">
            {group.id === "finance" && <p className="mb-4">Analytical knowledge · {financeNote}</p>}
            {levelFilter !== "All" && !group.items.some(name => skills[name].level === levelFilter) && <p role="status">No skills at this level in this group.</p>}
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.filter(name => levelFilter === "All" || skills[name].level === levelFilter).map((item, index) => {
                const {level, count, since} = skills[item]
                const Icon = item === "Git and GitHub" ? GitAndGitHubIcons : skillIcons[item] ?? groupIcons[group.id]
                return <li key={item} className="skill-chip group flex max-w-full items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-4 font-mono text-[13px]"
                  style={{ animationDelay: `${index * 32}ms` }}>
                  <span className="flex shrink-0 items-center gap-1 text-mute group-hover:text-brand">
                    <Icon aria-hidden size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <strong className="break-words font-medium">{item}</strong>
                    <div className="my-2 flex items-center gap-2 text-xs">{level}
                      <span aria-hidden className="flex gap-1">{levels.map((step,i) =>
                        <span key={step} className="h-1 w-4 overflow-hidden rounded-full bg-line">
                          {i <= levels.indexOf(level) && <m.span className="block h-full origin-left bg-brand" initial={reduce ? false : {scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:0.18,delay:i*0.06}} />}
                        </span>)}</span>
                    </div>
                    <span className="text-xs text-mute">{since && "Since " + since + " · "}{count ? "Used in " + count + (count === 1 ? " project" : " projects") : "0 confirmed projects"}</span>
                    {skills[item].evidence.map(proof => <a key={proof.slug} href={"/work/" + proof.slug} className="flex min-h-11 items-center text-brand underline">Proof · {proof.title}</a>)}
                  </div>
                </li>
              })}
            </ul>
          </div>)}
        </div>
      </div>
    </section>
  )
}
