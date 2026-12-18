import { getProject, type Shot } from "./projects"
import healthLinkPreview from "./healthlink-mockup.json"

const healthLinkArtwork: Shot = {
  src: "/Mockups/Health-Link.png",
  width: 2993,
  height: 1935,
  alt: "HealthLink design board with the mobile launch screen and the desktop healthcare portal",
  blur: healthLinkPreview.blur,
  artwork: {
    avif: [720, 1440, 2993].map(width => `/mockup-media/healthlink-${width}.avif ${width}w`).join(", "),
    webp: [720, 1440, 2993].map(width => `/mockup-media/healthlink-${width}.webp ${width}w`).join(", "),
  },
}

export function designShots(slug: string): Shot[] {
  if (slug !== "telehealth" && slug !== "healthlink") return []
  const project = getProject(slug)
  if (!project) return []
  const screenshots = [project.hero, ...project.screenshots]
    .filter((shot, index, shots) => !!shot.src && !shot.kind && shots.findIndex(candidate => candidate.src === shot.src) === index)
  return slug === "healthlink" ? [healthLinkArtwork, ...screenshots] : screenshots
}
