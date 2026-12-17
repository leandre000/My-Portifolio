import { ProjectMedia } from "@/components/project-media"
import { MotionScene } from "@/components/motion-scene"
import { ProjectFrame } from "@/components/project-frame"
import { ProjectDetails, ProjectBadge } from "@/components/project-details"
import { ProjectGallery } from "@/components/project-gallery"
import { DesignRequest } from "@/components/design-request"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbs, describeWork, portfolioMetadata } from "@/lib/portfolio-metadata"
import { site } from "@/data/site"
import { getProject, projects, type Shot } from "@/data/projects"
import type { Metadata } from "next"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return { title: "Work" }
  const url = "/work/" + project.slug
  const title = project.slug === "face-recognition" ? "Face Recognition Attendance" : project.title
  return portfolioMetadata(title + " case study", describeWork(project.oneLiner, project.overview), url, url + "/opengraph-image")
}

export default async function CaseStudyPage({ params }: Props) {
  const slug = (await params).slug
  const project = getProject(slug)
  if (!project) notFound()
  const next = projects[(projects.findIndex(item => item.slug === slug) + 1) % projects.length]
  const shots = [...project.screenshots, project.mobileHero].filter((shot): shot is Shot => !!shot?.src)
    .filter((shot, index, all) => all.findIndex(candidate => candidate.src === shot.src) === index)

  return <MotionScene><article>
    <StructuredData entries={[breadcrumbs("Work", "/work", project.title, "/work/" + slug), {
      "@type": "CreativeWork", name: project.title, description: project.oneLiner, url: site.url + "/work/" + slug,
    }]} />
    <div className="site-shell pt-8 sm:pt-12">
      <Link href="/work" prefetch={false} className="action-pill !px-0 text-mute hover:text-brand"><ArrowLeft size={16} aria-hidden /> All projects</Link>
      <div className="mt-4 flex flex-wrap items-center gap-3"><ProjectBadge status={project.status} /><p className="font-mono text-xs text-mute">{project.tags.join(" · ")}</p></div>
      <h1 className="mt-4 text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.065em]">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">{project.oneLiner}</p>
    </div>

    {project.hero.src && <div className="mx-auto mt-8 max-w-[1440px] px-4 sm:px-6">
      <ProjectMedia slug={project.slug}><ProjectFrame shot={project.hero} mobile={project.mobileHero} title={project.title} priority framed={!!project.hero.kind} sizes="(min-width: 1440px) 1392px, 96vw" /></ProjectMedia>
    </div>}

    <div className="site-shell grid gap-8 py-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12 lg:py-14">
      <div className="hidden lg:block"><ProjectDetails project={project} /></div>
      <details className="soft-panel lg:hidden">
        <summary className="min-h-12 cursor-pointer px-5 py-3 font-semibold">Project details</summary>
        <ProjectDetails project={project} />
      </details>
      <div className="min-w-0">
        <Section title="Overview"><p>{project.overview}</p></Section>
        {project.problem && <Section title="Problem"><p>{project.problem}</p></Section>}
        {!!project.built.length && <Section title={project.publicSurface ? "Public product surface" : "What I built"}><ul className="list-disc space-y-2 pl-5">{project.built.map(item => <li key={item}>{item}</li>)}</ul></Section>}
        {!!project.decisions?.length && <Section title="Decisions and trade-offs"><ul className="list-disc space-y-2 pl-5">{project.decisions.map(item => <li key={item}>{item}</li>)}</ul></Section>}
        {project.outcome && <Section title="Outcome"><p>{project.outcome}</p></Section>}
        {project.video?.src && <Section title="Demo">
          <video controls preload="metadata" poster={project.hero.src ?? undefined} src={project.video.src} className="w-full rounded-2xl" /><p className="mt-2">{project.video.caption}</p>
        </Section>}
        {project.filters.includes("UI/UX") && <DesignRequest project={project.slug} />}
        <ProjectGallery title={project.title} shots={shots} />
      </div>
    </div>
    <div className="site-shell pb-14">
      <Link prefetch={false} href={"/work/" + next.slug} className="soft-panel group grid items-center gap-4 p-5 hover:border-brand md:grid-cols-[1fr_260px] md:p-7">
        <div><p className="text-sm text-mute">Next project</p><p className="mt-2 flex items-center gap-3 text-2xl font-semibold tracking-tight group-hover:text-brand">{next.title} <ArrowUpRight size={21} aria-hidden /></p></div>
        {next.hero.src && <ProjectMedia slug={next.slug}><ProjectFrame shot={next.hero} title={next.title} framed={false} sizes="260px" /></ProjectMedia>}
      </Link>
    </div>
  </article></MotionScene>
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border-b border-line py-5 first:pt-0"><h2 className="mb-3 text-2xl font-semibold tracking-tight">{title}</h2>
    <div className="max-w-prose leading-relaxed text-mute">{children}</div>
  </section>
}
