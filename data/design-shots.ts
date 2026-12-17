import { getProject, type Shot } from "./projects"

export function designShots(slug: string): Shot[] {
  if (slug !== "telehealth" && slug !== "healthlink") return []
  const project = getProject(slug)
  if (!project) return []
  return [project.hero, ...project.screenshots]
    .filter((shot, index, shots) => !!shot.src && !shot.kind && shots.findIndex(candidate => candidate.src === shot.src) === index)
}
