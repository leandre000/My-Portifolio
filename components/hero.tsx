import { site } from "@/data/site"
import { ArrowUpRight, CalendarDays, Download, Mail } from "lucide-react"
import { HeroPortrait } from "./hero-portrait"

export function Hero() {
  const callUrl = process.env.NEXT_PUBLIC_CAL_URL
  return (
    <section id="top" className="hero-wash">
      <div className="site-shell grid items-center gap-9 pb-10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] md:gap-12 md:pb-16 md:pt-14">
        <div className="hero-line">
          <p className="text-lg text-mute">Hello, I&apos;m</p>
          <h1 className="mt-3 text-[clamp(2.75rem,8.3vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
            Shema <span className="md:block">Leandre</span>
          </h1>
          <p className="mt-6 max-w-[37rem] text-xl leading-snug tracking-tight sm:text-2xl">
            Software engineer building backend systems, full-stack products and AI features people actually use.
          </p>
          <p className="mt-3 max-w-md leading-relaxed text-mute">
            Based in Kigali. Recent work across healthcare, events, education and AI coaching.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={"mailto:" + site.email} className="action-pill bg-brand text-canvas"><Mail size={17} aria-hidden /> Email me <ArrowUpRight size={15} aria-hidden /></a>
            <a href={site.cvPath} download className="action-pill border border-line bg-surface"><Download size={17} aria-hidden /> Download CV</a>
            {callUrl && <a href={callUrl} target="_blank" rel="noopener noreferrer" aria-label="Schedule a call (opens in a new tab)" className="action-pill border border-line bg-surface"><CalendarDays size={17} aria-hidden /> Schedule a call</a>}
          </div>
        </div>
        <HeroPortrait />
      </div>
    </section>
  )
}
