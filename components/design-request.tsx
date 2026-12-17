import { designAccessSubject, designRequestHref, designSubject } from "@/lib/contact-fields"
import { ArrowUpRight, Figma } from "lucide-react"
import Link from "next/link"

export function DesignRequest({ project, subject = designSubject }: { project: string; subject?: typeof designSubject | typeof designAccessSubject }) {
  return <section className="soft-panel my-6 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
    <div>
      <h2 className="font-semibold">UI/UX design</h2>
      <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-mute">
        <Figma size={15} aria-hidden /> Design files available on request
      </span>
    </div>
    <Link href={designRequestHref(project, subject)} prefetch={false} className="action-pill border border-line text-brand">
      {subject === designAccessSubject ? "Request access" : "Request design links"} <ArrowUpRight size={16} aria-hidden />
    </Link>
  </section>
}
