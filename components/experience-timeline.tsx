import React from "react"
import { experience } from "@/data/experience"

export function ExperienceTimeline() {
  return <section id="experience" className="site-shell section-space below-fold">
    <h2 className="section-heading">Experience</h2>
    <ol className="grid gap-3">
      {experience.map(({ company, title, period, summary }) => <li key={company} className="soft-panel grid grid-cols-[auto_1fr] gap-4 p-5 sm:p-7">
        <div aria-hidden className="flex size-12 items-center justify-center rounded-xl border border-line bg-canvas text-lg font-semibold text-brand">{company.charAt(0)}</div>
        <div>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-1"><h3 className="text-lg font-semibold">{company}</h3><p className="font-mono text-xs text-mute">{period}</p></div>
          <p className="mt-1 text-sm font-medium">{title}</p><p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">{summary}</p>
        </div>
      </li>)}
    </ol>
  </section>
}
