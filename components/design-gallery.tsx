"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useState, useTransition } from "react"
import { designFilters, type Design, type DesignFilter } from "@/data/design"
import { designAccessSubject, designPortfolio, designRequestHref } from "@/lib/contact-fields"
import type { Shot } from "@/data/projects"
import { DesignArtwork } from "./design-artwork"

type Card = Pick<Design, "slug" | "title" | "category" | "platform" | "description" | "tags"> & { cover?: Shot }

function DesignCard({ design, featured }: { design: Card; featured?: boolean }) {
  const path = "/design/" + design.slug
  return <article className={"design-card soft-panel flex min-w-0 flex-col " + (featured ? "design-featured-card" : "")}>
    {design.cover?.artwork ? <figure className="design-artwork-cover min-w-0">
      <a href={path} className="design-artwork-link block" style={{ viewTransitionName: "design-" + design.slug }} aria-label={"View " + design.title + " mockup"}>
        <DesignArtwork shot={design.cover} sizes="(min-width: 1600px) 720px, (min-width: 1024px) 56vw, 90vw" />
      </a>
      <figcaption className="mt-2 text-sm text-mute">Original design mockup</figcaption>
    </figure> : design.cover?.src && <figure className="overflow-hidden rounded-t-[24px] border-b border-line bg-canvas">
      <Link href={"/design/" + design.slug} prefetch={false} className="relative block aspect-[16/10] overflow-hidden" aria-label={"View " + design.title + " design"}>
        <Image src={design.cover.src} alt={design.cover.alt} fill sizes="(min-width: 1280px) 410px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw"
          placeholder={design.cover.blur ? "blur" : "empty"} blurDataURL={design.cover.blur} className="object-contain" />
      </Link>
      <figcaption className="px-5 pb-3 pt-2 text-mute">{design.cover.kind === "illustrative-preview" ? "Illustrative preview" : "Public product screenshot"}</figcaption>
    </figure>}
    <div className="flex min-w-0 flex-1 flex-col items-start p-5 sm:p-7">
      <p className="mb-2 font-mono text-xs text-brand">{design.platform} · {design.category}</p>
      <h2 className={(featured ? "text-3xl lg:text-5xl" : "text-2xl") + " font-semibold tracking-tight"}>{design.title}</h2>
      <p className="mt-2 leading-relaxed text-mute">{design.description}</p>
      <p className="mt-3 font-mono text-xs text-mute">Designed in Figma · Access by request</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {design.cover?.artwork
          ? <a href={path} className="action-pill !px-2 text-brand">View details <ArrowUpRight size={15} aria-hidden /></a>
          : <Link prefetch={false} href={path} className="action-pill !px-2 text-brand">View details <ArrowUpRight size={15} aria-hidden /></Link>}
        <Link prefetch={false} href={designRequestHref(design.slug, designAccessSubject)} className="action-pill border border-line" aria-label={"Request access to " + design.title}>Request access</Link>
      </div>
    </div>
  </article>
}

export function DesignGallery({ cards }: { cards: Card[] }) {
  const [filter, setFilter] = useState<DesignFilter | "All">("All")
  const [pending, startTransition] = useTransition()
  const visible = cards.filter(card => filter === "All" || card.tags.includes(filter))
  const featured = visible.filter(card => cards.indexOf(card) < 3)
  const remaining = visible.filter(card => cards.indexOf(card) >= 3)
  return <div className="site-shell section-space">
    <h1 className="section-heading">Interface design</h1>
    <p className="max-w-2xl leading-relaxed text-mute">Interface concepts and original design work. Request access to review the private Figma files and prototypes.</p>
    <div className="my-7 flex flex-wrap gap-2" role="group" aria-label="Filter designs">
      {(["All", ...designFilters] as const).map(item => <button key={item} type="button" aria-pressed={filter === item}
        onClick={() => startTransition(() => setFilter(item))}
        className="action-pill border border-line text-sm text-mute aria-pressed:border-brand aria-pressed:bg-surface aria-pressed:text-ink">{item}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} designs</p>
    <div className="relative grid gap-6" aria-busy={pending}>
      {pending && <div className="skeleton pointer-events-none absolute inset-0 z-20 rounded-[24px]" aria-hidden />}
      {featured.length > 0 && <div className="grid gap-4 lg:gap-6">{featured.map(card => <DesignCard key={card.slug} design={card} featured />)}</div>}
      {remaining.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{remaining.map(card => <DesignCard key={card.slug} design={card} />)}</div>}
    </div>
    <aside className="soft-panel mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
      <h2 className="text-lg font-semibold">More designs available on request</h2>
      <Link prefetch={false} href={designRequestHref(designPortfolio.slug, designAccessSubject)} className="action-pill border border-line text-brand">Request access <ArrowUpRight size={16} aria-hidden /></Link>
    </aside>
  </div>
}
