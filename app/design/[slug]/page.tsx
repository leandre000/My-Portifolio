import { ProjectGallery } from "@/components/project-gallery"
import { DesignRequest } from "@/components/design-request"
import { designs } from "@/data/design"
import { designShots } from "@/data/design-shots"
import { designAccessSubject } from "@/lib/contact-fields"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return designs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const design = designs.find(item => item.slug === slug)
  return design ? { title: design.title + " design", description: design.description, alternates: { canonical: "/design/" + slug } } : {}
}

export default async function DesignDetail({ params }: Props) {
  const { slug } = await params
  const design = designs.find(item => item.slug === slug)
  if (!design) notFound()
  return <article className="site-shell section-space">
    <Link href="/design" prefetch={false} className="action-pill mb-3 !px-0 text-brand"><ArrowLeft size={16} aria-hidden /> All designs</Link>
    <p className="font-mono text-xs text-brand">{design.platform} · {design.category}</p>
    <h1 className="section-heading mt-2">{design.title}</h1>
    <div className="grid gap-5 sm:grid-cols-2">
      <section className="soft-panel p-5"><h2 className="text-lg font-semibold">Overview</h2><p className="mt-2 text-mute">{design.description}</p></section>
      <section className="soft-panel p-5"><h2 className="text-lg font-semibold">Problem</h2><p className="mt-2 text-mute">{design.problem}</p></section>
    </div>
    <section className="mt-6">
      <h2 className="text-lg font-semibold">What I designed</h2>
      <p className="mt-2 text-mute">The illustrative mockups below explore these views. The original Figma work is available by request.</p>
      <ul className="mt-3 flex flex-wrap gap-2">{design.screens.map(screen => <li key={screen} className="rounded-full border border-line px-3 py-1 text-sm">{screen}</li>)}</ul>
      <p className="mt-4 font-mono text-xs text-mute">Tools · Figma</p>
    </section>
    <DesignRequest project={slug} subject={designAccessSubject} />
    <ProjectGallery shots={designShots(slug)} title={design.title} />
  </article>
}
