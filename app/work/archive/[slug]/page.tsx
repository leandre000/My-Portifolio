import { ProjectFrame } from "@/components/project-frame"
import { ProjectGallery } from "@/components/project-gallery"
import { previewArchives } from "@/data/projects"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { describeWork, portfolioMetadata } from "@/lib/portfolio-metadata"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return previewArchives().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = previewArchives().find(item => item.slug === slug)
  return project ? portfolioMetadata(project.title + " interface previews", describeWork(`${project.title} is part of Shema Leandre’s project archive.`,
    "Explore the interface previews in Shema Leandre’s project archive, with sample data illustrating the layouts."),
    "/work/archive/" + slug, "/work/archive/" + slug + "/opengraph-image") : {}
}

export default async function ArchivePreview({ params }: Props) {
  const { slug } = await params
  const project = previewArchives().find(item => item.slug === slug)
  if (!project) notFound()

  return <article className="site-shell section-space">
    <Link href="/work" prefetch={false} className="action-pill !px-0 text-brand">Back to all projects</Link>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
    <p className="my-5 text-mute">{project.summary} The previews use sample data to illustrate the interface.</p>
    {project.hero && <ProjectFrame shot={project.hero} title={project.title} priority sizes="(min-width: 1240px) 1200px, 94vw" />}
    <ProjectGallery title={project.title} shots={project.previews} />
  </article>
}
