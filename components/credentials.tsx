import { Award, ArrowUpRight, BookOpen, Cpu, Database, Layers, PenTool, Smartphone, Sparkles } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { certifications } from "@/data/certifications"
import { references } from "@/data/references"
import { testimonials } from "@/data/testimonials"
import { referenceRequestHref } from "@/lib/contact-fields"
import { education, services } from "@/data/offerings"

const serviceIcons = [Database, Layers, Sparkles, Smartphone, PenTool, Cpu]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="site-shell section-space below-fold">
    <h2 className="section-heading">{title}</h2>
    {children}
  </section>
}

export function Services() {
  return <Section id="services" title="Services">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(([title, text], index) => {
        const Icon = serviceIcons[index]
        return <article className="soft-panel p-6" key={title}>
        <Icon className="mb-5 text-brand" size={25} aria-hidden />
        <h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-mute">{text}</p>
        </article>
      })}
    </div>
  </Section>
}

export function Education() {
  return <Section id="education" title="Education">
    <ol className="grid gap-3 sm:grid-cols-2">
      {education.map(item => <li key={item.school} className="soft-panel p-6">
        <BookOpen className="mb-5 text-brand" aria-hidden />
        <h3 className="text-xl font-semibold">{item.school}</h3>
        <p className="mt-2">{item.programme}</p>
        <p className="mt-3 text-sm leading-relaxed text-mute">{item.summary}</p>
      </li>)}
    </ol>
  </Section>
}

export function Certifications() {
  return <Section id="certifications" title="Certifications and training">
    <div className="soft-panel grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
      <div>
        <Award className="mb-4 text-brand" aria-hidden />
        <h3 className="text-xl font-semibold tracking-tight">{certifications.length} public certificates</h3>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-mute">Course and workshop credentials in cybersecurity, software development, and product design. Each certificate has a preview and an open PDF.</p>
      </div>
      <Link prefetch={false} href="/certifications" className="action-pill w-fit border border-line text-brand">View certificates <ArrowUpRight size={17} aria-hidden /></Link>
    </div>
  </Section>
}

export function References() {
  return <Section id="references" title="References">
    <p className="mb-5 text-mute">Contact details shared with permission.</p>
    <ul className="mx-auto grid max-w-[1120px] gap-3 md:grid-cols-3">{references.map(item => <li key={item.slug} className="soft-panel flex min-w-0 flex-col p-6">
      <h3 className="text-lg font-semibold">{item.name}</h3>
      <p className="mt-2">{item.role} · {item.organisation}</p>
      <p className="mb-4 mt-1 text-sm text-mute">{item.relationship}</p>
      {item.public && item.contact
        ? <p className="mt-auto text-sm">{item.contact}</p>
        : <Link prefetch={false} href={referenceRequestHref(item.slug)} className="action-pill mt-auto w-fit border border-line text-brand"
          aria-label={`Request contact details for ${item.name}`}>Request contact details <ArrowUpRight size={16} aria-hidden /></Link>}
    </li>)}</ul>
  </Section>
}

export function Testimonials() {
  if (!testimonials.length) return null
  return <Section id="testimonials" title="Testimonials"><div className="grid gap-3 sm:grid-cols-2">{testimonials.map(item => <figure className="soft-panel p-6" key={item.name}>
    <blockquote>{item.quote}</blockquote><figcaption className="mt-3 text-sm text-mute">
      {item.url ? <a className="inline-flex min-h-11 items-center text-brand" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={"Profile for " + item.name}>{item.name}</a> : item.name} · {item.role}
    </figcaption>
  </figure>)}</div></Section>
}
