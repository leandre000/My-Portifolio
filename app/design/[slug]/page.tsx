import { ProjectGallery } from "@/components/project-gallery"
import { DesignRequest } from "@/components/design-request"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbs, describeWork, portfolioMetadata } from "@/lib/portfolio-metadata"
import { visibleDesigns } from "@/data/design"
import { site } from "@/data/site"
import { designShots } from "@/data/design-shots"
import { designAccessSubject } from "@/lib/contact-fields"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return visibleDesigns.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const design = visibleDesigns.find(item => item.slug === slug)
  return design ? portfolioMetadata(design.title + " design", describeWork(design.description,
    "Read the design scope and request access to the original project files from Shema Leandre."), "/design/" + slug,
    "/design/" + slug + "/opengraph-image") : {}
}

export default async function DesignDetail({ params }: Props) {
  const { slug } = await params
  const design = visibleDesigns.find(item => item.slug === slug)
  if (!design) notFound()
  const shots = designShots(slug)
  const next = visibleDesigns[(visibleDesigns.indexOf(design) + 1) % visibleDesigns.length]
  return <article className="site-shell section-space">
    <StructuredData entries={[breadcrumbs("Design portfolio", "/design", design.title, "/design/" + slug), {
      "@type": "CreativeWork", name: design.title, description: design.description, genre: design.category,
      url: `${site.url}/design/${slug}`, image: shots[0]?.src ? new URL(shots[0].src, site.url).href : undefined,
    }]} />
    <Link href="/design" prefetch={false} className="action-pill mb-3 !px-0 text-brand"><ArrowLeft size={16} aria-hidden /> All designs</Link>
    <p className="font-mono text-xs text-brand">{design.platform} · {design.category}</p>
    <h1 className="section-heading mt-2">{design.title}</h1>
    <p className="max-w-2xl leading-relaxed text-mute">{design.description}</p>
    {design.problem && <p className="mt-3 max-w-2xl leading-relaxed text-mute">{design.problem}</p>}
    {shots.length > 0 && <ProjectGallery shots={shots} title={design.title}
      headingText={shots[0].artwork ? "Design mockups" : "Public product screenshots"}
      transitionName={shots[0].artwork ? "design-" + slug : undefined} />}
    <section className="mt-6">
      <h2 className="text-lg font-semibold">Design scope</h2>
      <p className="mt-2 text-mute">The original design files are available by request.</p>
      <ul className="mt-3 flex flex-wrap gap-2">{design.screens.map(screen => <li key={screen} className="rounded-full border border-line px-3 py-1 text-sm">{screen}</li>)}</ul>
      {design.tools?.length ? <p className="mt-4 font-mono text-xs text-mute">Tools · {design.tools.join(", ")}</p> : null}
    </section>
    <DesignRequest project={slug} subject={designAccessSubject} />
    {design.caseStudy && <Link href={"/work/" + design.caseStudy} prefetch={false} className="action-pill mt-4 border border-line text-brand">Read the case study</Link>}
    <Link href={"/design/" + next.slug} prefetch={false} className="soft-panel mt-10 flex min-h-11 flex-wrap items-center justify-between gap-4 p-5 hover:border-brand">
      <span><span className="block text-mute">Next design</span><span className="mt-1 block text-2xl font-semibold">{next.title}</span></span>
      <ArrowUpRight size={20} className="text-brand" aria-hidden />
    </Link>
  </article>
}
