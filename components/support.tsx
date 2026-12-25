import { Coffee } from "lucide-react"
import { supportUrl } from "@/lib/support"

export function Support({ compact = false }: { compact?: boolean }) {
  const url = supportUrl()
  if (!url) return null
  const link = <a href={url} target="_blank" rel="noopener noreferrer" className="action-pill border border-line" aria-label="Support my work (opens in a new tab)">
    <Coffee aria-hidden size={17} />Support my work
  </a>
  if (compact) return link
  return <section className="site-shell border-b border-line py-8">
    <h2 className="text-2xl font-semibold">Support my work</h2>
    <p className="my-3 max-w-2xl">If my projects or write-ups helped you, you can buy me a coffee. Contributions go toward tools, hosting and the time I spend building open work.</p>
    <h3 className="font-medium">What your support goes toward</h3>
    <ul className="mb-4 list-disc pl-5 text-mute"><li>Hosting and tooling for my public projects</li><li>Time for open-source work and learning in public</li><li>Keeping my case studies updated</li></ul>
    {link}
    <p className="mt-3 text-sm text-mute">Thank you. Support is optional and does not buy services.</p>
  </section>
}
