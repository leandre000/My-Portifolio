import { site } from "@/data/site"
import { portfolioMetadata } from "@/lib/portfolio-metadata"

export const metadata = portfolioMetadata("CV", "View or download Shema Leandre’s CV, with his software engineering experience, education and technical skills across backend development and AI.", "/cv", "/cv/opengraph-image")

export default function CvPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-mute">CV</p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight">{site.fullName}</h1>
        </div>
        <a href={site.cvPath} download className="inline-flex h-11 items-center bg-brand px-4 text-sm text-canvas">
          Download CV
        </a>
      </div>
      <iframe
        title={`CV of ${site.fullName}`}
        src={site.cvPath}
        loading="lazy"
        className="mt-8 h-[80vh] w-full border border-line bg-surface supports-[height:100dvh]:h-[80dvh]"
      />
      <p className="mt-4 max-w-xl text-sm text-mute">
        If your browser cannot display the preview, use Download CV to open the PDF.
      </p>
    </div>
  )
}
