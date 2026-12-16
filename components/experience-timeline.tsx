import { Reveal } from "@/components/reveal"
import { education, experience } from "@/data/experience"

export function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <div className="mb-10 flex items-baseline justify-between gap-4">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Experience</h2>
          </div>
        </Reveal>
        <ol className="border-l border-line">
          {experience.map((role) => (
            <li key={`${role.company}-${role.period}`} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute left-[-4px] top-1.5 h-2 w-2 bg-brand" aria-hidden />
              <Reveal>
                <p className="font-mono text-[11px] text-mute">{role.period}</p>
                <h3 className="mt-2 text-xl font-medium tracking-tight">
                  {role.title}, {role.company}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">{role.summary}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal>
          <p className="mt-12 max-w-2xl border-t border-line pt-6 text-sm text-mute">
            {education.program}, {education.school}.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
