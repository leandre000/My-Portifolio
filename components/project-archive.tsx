import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { archiveProjects } from "@/data/projects"
import { ProjectFrame } from "./project-frame"

export function ProjectArchive({ expanded = false }: { expanded?: boolean }) {
  return <details open={expanded} className="soft-panel mt-6 px-4 sm:px-6">
    <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 text-lg font-semibold">
      More work <span aria-hidden className="text-brand">+</span>
    </summary>
    <ul className="grid gap-4 border-t border-line py-5 sm:grid-cols-2 lg:grid-cols-3">
      {archiveProjects().map(item => <li key={item.title} className="overflow-hidden rounded-2xl border border-line bg-canvas p-3">
        {item.hero && <ProjectFrame shot={item.hero} title={item.title} framed={false} sizes="(min-width: 1024px) 360px, 90vw" />}
        <h3 className="mt-2 font-semibold">{item.title}</h3>
        <p className="mt-1 text-sm text-mute">{item.summary}</p>
        <div className="mt-1 flex flex-wrap gap-1">
          {!!item.previews.length && <Link href={"/work/archive/" + item.slug} prefetch={false} className="action-pill text-brand">View previews <span className="sr-only">for {item.title}</span><ArrowUpRight size={14} aria-hidden /></Link>}
          {item.liveUrl && <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open " + item.title + " live site"} className="action-pill text-brand">Live <ArrowUpRight size={14} aria-hidden /></a>}
          {item.codeUrl && <a href={item.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open source code for " + item.title} className="action-pill text-brand">Code <ArrowUpRight size={14} aria-hidden /></a>}
        </div>
      </li>)}
    </ul>
  </details>
}
