import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import type { IndexProject } from "./project-index"
import { ProjectBadge } from "./project-details"
import { skillGroups } from "@/data/skills"
import { faq } from "@/data/faq"
import { site } from "@/data/site"

export function ProjectIndexFallback({ items }: { items: IndexProject[] }) {
  return <div>
    <Link prefetch={false} className="action-pill mb-5 border border-line" href="/work">Filter all projects <ArrowUpRight size={16} aria-hidden /></Link>
    <ul className="divide-y divide-line rounded-[24px] border border-line bg-surface px-3 sm:px-5">
      {items.map(item => <li key={item.slug}>
        <a href={"/work/" + item.slug} className="flex min-h-[72px] items-center justify-between gap-2 rounded-xl px-2 py-3 hover:bg-canvas">
          <span><span className="block font-semibold">{item.title}</span><span className="mt-1 block font-mono text-xs text-mute">{item.tags[0]}</span></span>
          <ProjectBadge status={item.status} />
        </a>
      </li>)}
    </ul>
  </div>
}

export function CapabilitiesFallback() {
  return <section id="capabilities" className="site-shell below-fold min-h-[460px] border-t border-line py-20">
    <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Capabilities</h2>
    <ul className="mt-8 flex flex-wrap gap-2">{skillGroups.map(item =>
      <li key={item.id} className="rounded-full border border-line bg-surface px-2.5 py-1.5 font-mono text-[13px]">{item.label}</li>
    )}</ul>
  </section>
}

export function QueriesFallback() {
  return <section id="common-queries" className="site-shell section-space below-fold" aria-labelledby="queries-fallback-title">
    <h2 id="queries-fallback-title" className="section-heading !mb-3">Common Queries</h2>
    <p className="mb-7 text-mute">Questions about how I work and what I offer, answered simply.</p>
    <div className="grid max-w-4xl gap-2.5">
      {faq.map(item => <details key={item.question} className="soft-panel px-4 py-3">
        <summary className="min-h-11 cursor-pointer py-2 font-medium">{item.question}</summary>
        <p className="pb-3 leading-relaxed text-mute">{item.answer}</p>
      </details>)}
    </div>
  </section>
}

export function ContactFallback() {
  return <section id="contact" className="below-fold min-h-[760px] scroll-mt-16 border-t border-line">
    <div className="site-shell py-20 md:py-28">
      <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Let&apos;s build something.</h2>
      <a href={"mailto:" + site.email} className="action-pill mt-4 border border-line text-brand">Email me</a>
    </div>
  </section>
}
