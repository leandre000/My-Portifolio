import { ProjectMedia } from "@/components/project-media"
import { Reveal } from "@/components/reveal"
import { ShotFrame } from "@/components/shot-frame"
import { getProject, projects, type Project } from "@/data/projects"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: "Work" }
  return {
    title: project.title,
    description: project.oneLiner,
    alternates: { canonical: `/work/${project.slug}` },
    twitter: { card: "summary_large_image", title: project.title, description: project.oneLiner },
    openGraph: {
      title: project.title,
      description: project.oneLiner,
      url: `/work/${project.slug}`,
    },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  return <CaseStudy project={project} />
}

function CaseStudy({ project }: { project: Project }) {
  const links = [
    project.liveUrl ? { label: "Live", href: project.liveUrl } : null,
    project.codeUrl ? { label: project.codeLabel ?? "Code", href: project.codeUrl } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link))

  return (
    <article className="mx-auto w-full max-w-[1080px] px-5 py-16 sm:px-8 md:py-20">
      <Link href="/work" className="inline-flex h-11 items-center font-mono text-[12px] text-mute">
        All work
      </Link>
      <p className="mt-8 font-mono text-[11px] tracking-[0.14em] text-mute">
        {project.label ? `${project.label}  /  ` : ""}
        {project.tags.join("  /  ")}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-snug">{project.oneLiner}</p>

      {project.hero.src && (
        <div className="mt-10 max-w-4xl">
          <ProjectMedia slug={project.slug}>
            <ShotFrame src={project.hero.src} alt={project.hero.alt} priority />
          </ProjectMedia>
        </div>
      )}

      <div className="mt-12 border-t border-line pt-8">
        <div className="max-w-2xl">
          <Reveal>
            <Section title="Overview">
              <p>{project.overview}</p>
            </Section>
          </Reveal>

          {project.problem && (
            <Reveal>
              <Section title="Problem">
                <p>{project.problem}</p>
              </Section>
            </Reveal>
          )}

          {project.role && (
            <Reveal>
              <Section title="My role">
                <p>{project.role}</p>
              </Section>
            </Reveal>
          )}

          {project.built.length > 0 && (
            <Reveal>
              <Section title="What I built">
                <ul className="grid gap-2">
                  {project.built.map((item) => (
                    <li key={item} className="border-l border-line pl-4">
                      {item}
                    </li>
                  ))}
                </ul>
              </Section>
            </Reveal>
          )}

          {project.stack.length > 0 && project.stackConfirmed && (
            <Reveal>
              <Section title="Stack">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className="border border-line px-2.5 py-1 font-mono text-[13px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </Section>
            </Reveal>
          )}

          {project.decisions && project.decisions.length > 0 && (
            <Reveal>
              <Section title="Decisions and trade-offs">
                <ul className="grid gap-3">
                  {project.decisions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Section>
            </Reveal>
          )}

          {project.outcome && (
            <Reveal>
              <Section title="Outcome">
                <p>{project.outcome}</p>
              </Section>
            </Reveal>
          )}

          {links.length > 0 && (
            <Reveal>
              <Section title="Links">
                <ul className="flex flex-wrap gap-4 font-mono text-[13px]">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center text-brand underline underline-offset-4">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Section>
            </Reveal>
          )}

          {project.video?.src && (
            <Reveal>
              <Section title="Demo">
                <figure>
                  <video controls preload="metadata" className="w-full border border-line" src={project.video.src} />
                  <figcaption className="mt-2 text-mute">{project.video.caption}</figcaption>
                </figure>
              </Section>
            </Reveal>
          )}

          {project.screenshots.some((shot) => shot.src) && (
            <Reveal>
              <Section title="Screenshots">
                <div className="grid gap-4">
                  {project.screenshots.filter((shot) => shot.src).map((shot) => (
                    <ShotFrame key={shot.alt} src={shot.src} alt={shot.alt} />
                  ))}
                </div>
              </Section>
            </Reveal>
          )}
        </div>
      </div>
    </article>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed">{children}</div>
    </section>
  )
}
