import { site } from "@/data/site"
import { Github, Instagram, Linkedin } from "lucide-react"

function XMark() {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.492h2.039L6.488 3.24H4.3l13.31 17.405Z" /></svg>
}

const profiles = [
  ["GitHub", site.github, Github], ["LinkedIn", site.linkedin, Linkedin],
  ["X", site.x, XMark], ["Instagram", site.instagram, Instagram],
] as const

export function SocialLinks() {
  return <div className="flex flex-wrap gap-2">{profiles.map(([name, url, Icon]) => (
    <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name + " (opens in a new tab)"} className="icon-pill border border-line bg-surface hover:text-brand">
      <Icon size={18} aria-hidden />
    </a>
  ))}</div>
}
