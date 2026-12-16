import { SocialLinks } from "./social-links"
import { site } from "@/data/site"
import Link from "next/link"

export function SiteFooter() {
  return <footer className="border-t border-line">
    <div className="site-shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="font-semibold">{site.fullName}</p><p className="mt-1 text-sm text-mute">{site.role} · {site.location}</p>
      <p className="mt-3 text-xs text-mute">Everything on this site is accurate to the best of my knowledge.</p></div>
      <div><Link href="/certifications" prefetch={false} className="action-pill !px-0 text-brand">Certifications</Link><SocialLinks /></div>
    </div>
  </footer>
}
