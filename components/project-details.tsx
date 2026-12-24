import React from "react"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/data/projects"

export function ProjectBadge({ status }: { status: Project["status"] }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 font-mono text-xs">
    <span className={"size-1.5 rounded-full " + (status === "Live" ? "bg-brand" : "bg-mute")} aria-hidden />{status}
  </span>
}

export function StackChips({ stack }: { stack: readonly string[] }) {
  return stack.length ? <ul className="flex flex-wrap gap-1.5">{stack.map(item => <li className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mute" key={item}>{item}</li>)}</ul> : null
}

export function ProjectDetails({ project }: { project: Project }) {
  return <aside aria-label="Project details" className="soft-panel self-start p-5 lg:sticky lg:top-24">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-semibold">Project details</h2><ProjectBadge status={project.status} />
    </div>
    <dl className="mt-5 grid gap-4 text-sm">
      <div><dt className="text-xs text-mute">Category</dt><dd className="mt-1">{project.tags.join(" · ")}</dd></div>
      {project.year && <div><dt className="text-xs text-mute">Year</dt><dd className="mt-1">{project.year}</dd></div>}
      {project.role && <div><dt className="text-xs text-mute">Role</dt><dd className="mt-1">{project.role}</dd></div>}
      {project.stackConfirmed && !!project.stack.length && <div><dt className="mb-2 text-xs text-mute">Stack</dt><dd><StackChips stack={project.stack} /></dd></div>}
    </dl>
    <div className="mt-5 flex flex-wrap gap-2">
      {project.liveUrl && <a className="action-pill border border-line text-brand" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open " + project.title + " public site"}>Public site <ArrowUpRight size={14} aria-hidden /></a>}
      {project.codeUrl && <a className="action-pill border border-line text-brand" href={project.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open source code for " + project.title}>{project.codeLabel ?? "Code"} <ArrowUpRight size={14} aria-hidden /></a>}
    </div>
  </aside>
}
