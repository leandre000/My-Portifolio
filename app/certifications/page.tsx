import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { portfolioMetadata } from "@/lib/portfolio-metadata"
import { certificateUrl, certifications } from "@/data/certifications"
import { CertificateViewer } from "@/components/certificate-viewer"

export const metadata = portfolioMetadata("Certifications", "View Shema Leandre’s public certificates in cybersecurity, software development and product design, with issuing organisations and PDF copies.", "/certifications", "/certifications/opengraph-image")

export default function CertificationsPage() {
  return <div className="site-shell section-space">
    <h1 className="section-heading">Certifications and training</h1>
    <p className="mb-8 max-w-prose leading-relaxed text-mute">View the issuing organisation and date, or open any certificate as a PDF.</p>
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((item, index) => <li key={item.file} className="soft-panel flex flex-col overflow-hidden">
        <a href={certificateUrl(item.file)} target="_blank" rel="noopener noreferrer" aria-label={`Open PDF for ${item.title}`}
          className="group relative block aspect-[8/5] overflow-hidden border-b border-line bg-canvas">
          <Image src={"/certificates/previews/" + item.preview} alt="" fill unoptimized priority={index === 0} sizes="(min-width: 1024px) 380px, (min-width: 640px) 48vw, 92vw"
            className="object-contain p-3 motion-safe:transition-transform motion-safe:group-hover:scale-105" />
        </a>
        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 font-mono text-xs text-brand">{item.category}</p>
          <h2 className="text-lg font-semibold tracking-tight">{item.title}</h2>
          <p className="mt-2 text-sm text-mute">{item.issuer}</p>
          <time dateTime={item.issued} className="mt-1 text-sm text-mute">{item.dateLabel}</time>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            <a href={certificateUrl(item.file)} target="_blank" rel="noopener noreferrer" aria-label={`View certificate for ${item.title} (PDF, opens in a new tab)`}
              className="action-pill w-fit !px-0 text-brand">View certificate <ArrowUpRight size={16} aria-hidden /></a>
            <CertificateViewer title={item.title} path={certificateUrl(item.file)} />
          </div>
        </div>
      </li>)}
    </ul>
  </div>
}
