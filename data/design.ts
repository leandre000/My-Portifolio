export const designTypes = ["Web app", "Mobile", "Dashboard", "Landing page", "Branding"] as const

export type DesignPiece = {
  slug: string
  project: { slug: string; title: string }
  type: (typeof designTypes)[number]
  title: string
  problem: string
  tools: string[]
  image: string
}

export const designPieces: DesignPiece[] = [
  {
    slug: "guestroll-walkthrough",
    project: { slug: "guestroll", title: "Guestroll" },
    type: "Landing page",
    title: "Guestroll, event walkthrough",
    problem: "Give hosts a clear picture of how guests join, take photos and share them after the event.",
    tools: ["User flows", "Interface design"],
    image: "/work/guestroll/desktop-section-1.webp",
  },
  {
    slug: "guestroll-mobile",
    project: { slug: "guestroll", title: "Guestroll" },
    type: "Mobile",
    title: "Guestroll, mobile landing page",
    problem: "Explain the camera and shared album on the device guests use at events.",
    tools: ["Mobile web", "Interface design"],
    image: "/work/guestroll/mobile-hero.webp",
  },
  {
    slug: "healthlink-entry",
    project: { slug: "healthlink", title: "HealthLink" },
    type: "Web app",
    title: "HealthLink, portal entry",
    problem: "Make sign-in and patient registration easy to find from the public portal.",
    tools: ["User flows", "Interface design"],
    image: "/work/healthlink/desktop-hero.webp",
  },
  {
    slug: "rizeup-practice",
    project: { slug: "rizeup", title: "RizeUp" },
    type: "Landing page",
    title: "RizeUp, daily practice",
    problem: "Explain how guided practice fits into a daily routine before someone signs up.",
    tools: ["Interface design", "Prototyping"],
    image: "/work/rizeup/desktop-section-1.webp",
  },
  {
    slug: "rcil-reader",
    project: { slug: "rcil", title: "RCIL" },
    type: "Web app",
    title: "RCIL, second reader",
    problem: "Show how feedback helps students examine a draft.",
    tools: ["Interface design", "User flows"],
    image: "/work/rcil/desktop-section-1.webp",
  },
]
