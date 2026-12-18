import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { designShots } from "@/data/design-shots"
import type { Design } from "@/data/design"
import { designAccessSubject, designPortfolio, designRequestHref } from "@/lib/contact-fields"
import { DesignArtwork } from "./design-artwork"
import { ProjectFrame } from "./project-frame"

function DesignCard({ design, featured }: { design: Design; featured: boolean }) {
  const path = "/design/" + design.slug
  const cover = designShots(design.slug)[0]
  return <article className={"design-bento-card soft-panel flex min-w-0 flex-col " + (featured ? "design-bento-hero" : "")}>
    {cover?.artwork && <div className="design-bento-stage p-2 sm:p-3">
      <div className="design-bento-motion" style={{ viewTransitionName: "design-" + design.slug }}>
        <DesignArtwork shot={cover} sizes={featured
          ? "(min-width: 1280px) 770px, (min-width: 1024px) 61vw, (min-width: 640px) 46vw, 90vw"
          : "(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 90vw"} />
      </div>
    </div>}
    {cover?.src && !cover.artwork && <div className="design-bento-stage p-2 sm:p-3">
      <ProjectFrame shot={cover} title={design.title} framed={false} />
    </div>}
    <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-mute">
        <span>{design.platform}</span><span className="rounded-full border border-line px-2.5 py-1 text-brand">{design.category}</span>
      </div>
      <h2 className={(featured ? "text-3xl lg:text-5xl" : "text-2xl") + " mt-3 font-semibold tracking-tight"}>{design.title}</h2>
      <p className="mt-2 leading-relaxed text-mute">{design.description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <a href={path} className="action-pill border border-line text-brand" aria-label={"View " + design.title}>View <ArrowUpRight size={15} aria-hidden /></a>
        {design.caseStudy && <Link href={"/work/" + design.caseStudy} prefetch={false} className="action-pill text-mute hover:text-brand">Read the case study</Link>}
      </div>
    </div>
  </article>
}

export function DesignGallery({ designs }: { designs: Design[] }) {
  return <div className="site-shell section-space">
    <h1 className="section-heading">Design portfolio</h1>
    <p className="max-w-2xl leading-relaxed text-mute">Original web, mobile, and graphic design mockups. Request access to the private design files.</p>
    <div className="design-bento mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5">
      {designs.map((design, index) => <DesignCard key={design.slug} design={design} featured={index === 0} />)}
    </div>
    <aside className="soft-panel mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
      <h2 className="text-lg font-semibold">More designs available on request</h2>
      <Link prefetch={false} href={designRequestHref(designPortfolio.slug, designAccessSubject)} className="action-pill border border-line text-brand">Request access <ArrowUpRight size={16} aria-hidden /></Link>
    </aside>
  </div>
}
