import { InstallApp } from "./install-app"
import { SocialLinks } from "./social-links"
import { site } from "@/data/site"
import { Support } from "./support"
import Link from "next/link"

export function SiteFooter() {
  return <footer className="site-footer border-t border-line">
    <Support />
    <div className="site-shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="font-semibold">{site.fullName}</p><p className="mt-1 text-sm text-mute">{site.role} · {site.location}</p>
      <p className="mt-3 text-xs text-mute">Everything on this site is accurate to the best of my knowledge.</p></div>
      <div className="min-w-0">
        <nav aria-label="Footer" className="mb-3 flex flex-wrap gap-2">
          {([["Work", "/work"], ["Design", "/design"], ["CV", "/cv"], ["Contact", "/#contact"], ["Certifications", "/certifications"]] as const)
            .map(([label, href]) => <Link key={href} href={href} prefetch={false} className="action-pill border border-line text-brand">{label}</Link>)}
        </nav>
        <SocialLinks /><InstallApp />
      </div>
    </div>
  </footer>
}
