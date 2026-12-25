import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { mkdirSync, writeFileSync } from "node:fs"
import { ExperienceTimeline } from "../components/experience-timeline"
import { CapabilitiesFallback, QueriesFallback } from "../components/home-fallback"
import { SelectedWork } from "../components/selected-work"
import { Certifications, Education, References, Services, Testimonials } from "../components/credentials"

// Only trusted, non-interactive components belong here. React escapes their data.
const render = (sections: Array<() => React.ReactNode>) =>
  sections.map(section => renderToStaticMarkup(createElement(section))).join("")
mkdirSync("generated", { recursive: true })
writeFileSync("generated/home.json", JSON.stringify({
  capabilities: render([CapabilitiesFallback]),
  queries: render([QueriesFallback]),
  work: render([SelectedWork]),
  background: render([ExperienceTimeline, Services]),
  credentials: render([Education, Certifications, References, Testimonials])
}))
