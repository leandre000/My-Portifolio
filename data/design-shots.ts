import { getProject, type Shot } from "./projects"
import healthLinkPreview from "./healthlink-mockup.json"
import mockups from "./design-mockups.json"

const alt: Record<keyof typeof mockups, string> = {
  "move-it": "Move It board showing teal desktop and mobile task-management landing pages",
  "the-eye": "The Eye board showing a crisis-alert dashboard and a white mobile launch screen",
  "umuhinzi-link": "Umuhinzi Link board with a green desktop dashboard and mobile agriculture listings",
  "umupira-live": "Orange Umupira Live board with a mobile sports interface and a blank desktop frame",
  certificate: "Dark certificate-of-completion sample with gold typography and a gold seal",
  "hr-pro": "Dark HR Pro board showing desktop and mobile versions of the HR management landing page",
}

const healthLinkArtwork: Shot = {
  src: "/mockup-media/healthlink-1440.webp",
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
  if (Object.hasOwn(mockups, slug)) {
    const key = slug as keyof typeof mockups
    return [{ ...mockups[key], alt: alt[key] }]
  }
  if (slug !== "telehealth" && slug !== "healthlink") return []
  const project = getProject(slug)
  if (!project) return []
  const screenshots = [project.hero, ...project.screenshots]
    .filter((shot, index, shots) => !!shot.src && !shot.kind && shots.findIndex(candidate => candidate.src === shot.src) === index)
  return slug === "healthlink" ? [healthLinkArtwork, ...screenshots] : screenshots
}
