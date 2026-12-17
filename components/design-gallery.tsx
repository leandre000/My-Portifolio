"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useState, useTransition } from "react"
import { designFilters, type Design, type DesignFilter } from "@/data/design"
import { designAccessSubject, designPortfolio, designRequestHref } from "@/lib/contact-fields"
import type { Shot } from "@/data/projects"

type Card = Design & { cover: Shot }

function DesignCard({ design, featured }: { design: Card; featured: boolean }) {
  return <article className={"soft-panel flex flex-col overflow-hidden " + (featured ? "lg:grid lg:grid-cols-[1.25fr_.75fr]" : "")}>
    <Link href={"/design/" + design.slug} prefetch={false} className={"image-skeleton relative block overflow-hidden bg-canvas " + (featured ? "aspect-[3/2] lg:aspect-auto lg:min-h-80" : "aspect-[8/5]")} aria-label={"View " + design.title + " design"}>
      {design.cover.src && <Image src={design.cover.src} alt={design.cover.alt} fill sizes={featured ? "(min-width: 1024px) 57vw, 92vw" : "(min-width: 1024px) 38vw, (min-width: 640px) 48vw, 92vw"}
        data-image-reveal="" placeholder={design.cover.blur ? "blur" : "empty"} blurDataURL={design.cover.blur}
        className="object-contain" priority={design.slug === "telehealth"} />}
      <span className="absolute left-3 top-3 z-10 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink">Illustrative preview</span>
    </Link>
    <div className="flex flex-col items-start p-5 sm:p-7">
      <p className="mb-2 font-mono text-xs text-brand">{design.platform} · {design.category}</p>
      <h2 className={featured ? "text-3xl font-semibold tracking-tight" : "text-xl font-semibold tracking-tight"}>{design.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-mute">{design.description}</p>
      <p className="mt-3 font-mono text-xs text-mute">Designed in Figma · Access by request</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Link prefetch={false} href={"/design/" + design.slug} className="action-pill !px-2 text-brand">View details <ArrowUpRight size={15} aria-hidden /></Link>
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
    <p className="max-w-2xl leading-relaxed text-mute">Interfaces I have designed, from first sketch to shipped screen. Figma files and prototypes are private. Request access and I will share them after approval.</p>
    <div className="my-7 flex flex-wrap gap-2" role="group" aria-label="Filter designs">
      {(["All", ...designFilters] as const).map(item => <button key={item} type="button" aria-pressed={filter === item}
        onClick={() => startTransition(() => setFilter(item))}
        className="action-pill border border-line text-sm text-mute aria-pressed:border-brand aria-pressed:bg-surface aria-pressed:text-ink">{item}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} designs</p>
    <div className="relative grid gap-4" aria-busy={pending}>
      {pending && <div className="skeleton pointer-events-none absolute inset-0 z-20 rounded-[24px]" aria-hidden />}
      <div className="grid gap-4">{featured.map(card => <DesignCard key={card.slug} design={card} featured />)}</div>
      {!!remaining.length && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{remaining.map(card => <DesignCard key={card.slug} design={card} featured={false} />)}</div>}
    </div>
    <aside className="soft-panel mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
      <h2 className="text-lg font-semibold">More designs available on request</h2>
      <Link prefetch={false} href={designRequestHref(designPortfolio.slug, designAccessSubject)} className="action-pill border border-line text-brand">Request access <ArrowUpRight size={16} aria-hidden /></Link>
    </aside>
  </div>
}
