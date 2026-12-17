import previews from "./design-previews.json"
import type { Shot } from "./projects"

const shots: Record<string, Shot[]> = previews

export function designShots(slug: string): Shot[] {
  return (shots[slug] ?? []).map(shot => ({ ...shot, kind: "illustrative-preview" }))
}
