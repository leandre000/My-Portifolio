"use client"

import { ProjectCard } from "@/components/project-card"
import { moreWork, projectFilters, projects, type MoreWork, type ProjectFilter } from "@/data/projects"
import { m, useReducedMotion } from "framer-motion"
import { useMemo, useState } from "react"

export function WorkIndex() {
  const [filter, setFilter] = useState<ProjectFilter | "All">("All")
  const reduce = useReducedMotion()

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.filters.includes(filter))),
    [filter],
  )

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
      <h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">All projects</h1>

      <div className="mt-8 flex gap-2 flex-wrap" role="group" aria-label="Filter projects">
        {(["All", ...projectFilters] as const).map((item) => {
          const selected = filter === item
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              className="relative h-11 shrink-0 px-3 font-mono text-[12px] text-mute aria-pressed:text-ink"
              onClick={() => setFilter(item)}
            >
              {selected &&
                (reduce ? (
                  <span className="absolute inset-x-2 bottom-1 h-px bg-brand" />
                ) : (
                  <m.span
                    layoutId="work-filter"
                    className="absolute inset-x-2 bottom-1 h-px bg-brand"
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  />
                ))}
              {item}
            </button>
          )
        })}
      </div>

      <div className="mt-8 flex flex-col gap-4">
        {visible.length === 0 ? (
          <p className="border border-line p-6 text-sm text-mute">
            No projects in this category.
          </p>
        ) : (
          visible.map((project) => <ProjectCard key={project.slug} project={project} />)
        )}
      </div>

      {filter === "All" && <MoreWorkList items={moreWork} />}
    </div>
  )
}

function MoreWorkList({ items }: { items: MoreWork[] }) {
  return (
    <div className="mt-16 border-t border-line pt-10">
      <h2 className="text-2xl font-medium tracking-tight">More work</h2>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.title} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-sm text-mute">{item.summary}</p>
            </div>
            <ItemLinks item={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function ItemLinks({ item }: { item: MoreWork }) {
  if (!item.liveUrl && !item.codeUrl) return null
  return (
    <p className="flex gap-4 font-mono text-[12px]">
      {item.liveUrl && (
        <a href={item.liveUrl} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center px-2 text-brand hover:underline">
          Live
        </a>
      )}
      {item.codeUrl && (
        <a href={item.codeUrl} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center px-2 text-brand hover:underline">
          Code
        </a>
      )}
    </p>
  )
}
