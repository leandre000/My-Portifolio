import { site } from "@/data/site"
import { ArrowDown, Download, ArrowUpRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const lines = [
    <p key="location" className="flex items-center gap-3 font-mono text-xs text-mute">
      <span aria-hidden className="size-2 rounded-full bg-brand" />
      {site.location} / {site.availability}
    </p>,
    <h1 key="name" className="mt-6 text-[clamp(2.65rem,9vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.075em]">
      {site.name}
    </h1>,
    <p key="role" className="mt-7 max-w-[34rem] text-xl leading-snug tracking-tight md:text-2xl">
      Software engineer building backend systems, full-stack products and AI features that people actually use.
    </p>,
    <p key="bio" className="mt-4 max-w-[32rem] leading-relaxed text-mute">
      I design the interface, write the API and ship the product. Recent work spans healthcare, events, education and AI coaching.
    </p>,
  ]

  return (
    <section className="mx-auto grid w-full max-w-[1200px] items-end gap-10 px-5 pb-16 pt-16 sm:px-8 md:pb-24 md:pt-24 lg:grid-cols-[minmax(0,1fr)_255px] lg:gap-12">
      <div>
        {lines.map((line, index) => (
          <div key={line.key} className="hero-line" style={{ animationDelay: `${index * 80}ms` }}>
            {line}
          </div>
        ))}
        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-medium">
          <a href="#work" className="inline-flex min-h-11 items-center gap-2 bg-brand px-4 text-canvas">
            View work <ArrowDown size={16} strokeWidth={1.5} aria-hidden />
          </a>
          <a href={site.cvPath} download className="inline-flex min-h-11 items-center gap-2 border border-line px-4 hover:border-brand">
            <Download size={16} strokeWidth={1.5} aria-hidden /> Download CV
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2 px-2 hover:text-brand">
            Email me <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </div>
      <aside className="grid items-start gap-5 sm:grid-cols-[auto_1fr] lg:grid-cols-1">
        <Image
          src={site.portrait}
          alt="Shema Leandre in a black suit"
          width={416}
          height={416}
          sizes="(min-width: 1024px) 208px, 128px"
          priority
          unoptimized
          className="size-32 rounded-xl border border-line object-cover lg:size-52"
        />
        <dl className="grid gap-5 border-y border-line py-5 sm:grid-cols-2 lg:grid-cols-1">
        <div>
          <dt className="font-mono text-xs text-brand">Now</dt>
          <dd className="mt-2 text-sm">{site.now}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-brand">Stack</dt>
          <dd className="mt-2 text-sm leading-relaxed text-mute">{site.stackLine}</dd>
        </div>
        </dl>
      </aside>
    </section>
  )
}
