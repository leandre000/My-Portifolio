import { Award, ArrowUpRight, BookOpen, Cpu, Database, Layers, PenTool, Smartphone, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { certifications } from "@/data/certifications"
import { references } from "@/data/references"
import { testimonials } from "@/data/testimonials"

const services = [
  [Database, "Backend and API development", "I build and document APIs, data models and integrations for web products."],
  [Layers, "Full-stack web apps", "I take web applications from interface and data model through deployment."],
  [Sparkles, "AI features and agents", "I build AI-assisted product features around specific workflows and test their outputs."],
  [Smartphone, "Mobile apps", "I build mobile interfaces and connect them to the services they depend on."],
  [PenTool, "UI/UX design", "I map user flows, design interfaces and turn prototypes into working screens."],
  [Cpu, "Embedded and IoT prototypes", "I prototype sensor and device workflows with microcontrollers and connected software."],
] as const

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="site-shell section-space below-fold">
    <h2 className="section-heading">{title}</h2>
    {children}
  </section>
}

export function Services() {
  return <Section id="services" title="Services">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(([Icon, title, text]) => <article className="soft-panel p-6" key={title}>
        <Icon className="mb-5 text-brand" size={25} aria-hidden />
        <h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-mute">{text}</p>
      </article>)}
    </div>
  </Section>
}

export function Education() {
  return <Section id="education" title="Education">
    <ol className="grid gap-3 sm:grid-cols-2">
      <li className="soft-panel p-6"><BookOpen className="mb-5 text-brand" aria-hidden />
        <h3 className="text-xl font-semibold">Rwanda Coding Academy</h3>
        <p className="mt-2">Software Programming and Embedded Systems · Graduate</p>
        <p className="mt-3 text-sm leading-relaxed text-mute">Studied software development, algorithms, AI and machine learning, networking, robotics and embedded systems.</p>
      </li>
      <li className="soft-panel p-6"><BookOpen className="mb-5 text-brand" aria-hidden />
        <h3 className="text-xl font-semibold">GSOB Butare Indatwa n&apos;Inkesha</h3>
        <p className="mt-2">Ordinary Level</p><p className="mt-3 text-sm text-mute">Butare, Rwanda</p>
      </li>
    </ol>
  </Section>
}

export function Certifications() {
  return <Section id="certifications" title="Certifications and training">
    <div className="grid gap-3 sm:grid-cols-2">
      {certifications.map(item => <article key={item.title} className="soft-panel p-6">
        {item.badgeImage ? <Image src={item.badgeImage} alt="" width={48} height={48} className="mb-4 object-contain" /> : <Award className="mb-4 text-brand" aria-hidden />}
        <h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm text-mute">{item.issuer}{item.year ? " · " + item.year : ""}</p>
        {item.credentialUrl && <a className="action-pill mt-3 text-brand" href={item.credentialUrl} target="_blank" rel="noopener noreferrer" aria-label={"View credential for " + item.title}>View credential <ArrowUpRight size={16} aria-hidden /></a>}
      </article>)}
      <article className="soft-panel flex items-center p-6"><Link prefetch={false} href="/?subject=Other#contact" className="flex min-h-11 items-center gap-3 font-medium hover:text-brand">More certificates available on request <ArrowUpRight size={17} aria-hidden /></Link></article>
    </div>
  </Section>
}

export function References() {
  return <Section id="references" title="References">
    <div className="soft-panel flex flex-wrap items-center justify-between gap-4 p-6">
      <p className="text-lg">References available on request</p>
      <Link prefetch={false} href="/?subject=References#contact" className="action-pill border border-line">Request references <ArrowUpRight size={17} aria-hidden /></Link>
    </div>
    {!!references.length && <ul className="mt-3 grid gap-3 sm:grid-cols-2">{references.map(item => <li className="soft-panel p-6" key={item.name}>
      <h3 className="font-semibold">{item.name}</h3><p>{item.role} · {item.organisation}</p><p className="text-mute">{item.relationship}</p>
      {item.contact && <a className="action-pill text-brand" href={item.contact.includes(":") ? item.contact : "mailto:" + item.contact} target="_blank" rel="noopener noreferrer" aria-label={"Contact " + item.name}>Contact referee</a>}
    </li>)}</ul>}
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
