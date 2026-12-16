import { site } from "@/data/site"
import { Github, Linkedin } from "lucide-react"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium">{site.fullName}</p>
          <p className="mt-1 text-sm text-mute">{site.location}</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={site.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-11 w-11 items-center justify-center border border-line"
          >
            <Github strokeWidth={1.5} size={18} />
          </a>
          <a
            href={site.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-11 w-11 items-center justify-center border border-line"
          >
            <Linkedin strokeWidth={1.5} size={18} />
          </a>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-5 pb-8 font-mono text-[11px] text-mute sm:px-8 sm:flex-row sm:justify-between">
        <p>Built with Next.js, Tailwind and Framer Motion</p>
        <p>{year}</p>
      </div>
    </footer>
  )
}
