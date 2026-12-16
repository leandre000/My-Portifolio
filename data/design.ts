export type DesignPiece = {
  slug: string
  title: string
  problem: string
  tools: string[]
  image: string
}

export const designPieces: DesignPiece[] = [
  {
    slug: "guestroll-walkthrough",
    title: "Guestroll, event walkthrough",
    problem: "Give hosts a clear picture of how guests join, take photos and share them after the event.",
    tools: ["User flows", "Interface design"],
    image: "/work/guestroll/desktop-section-1.webp",
  },
  {
    slug: "healthlink-entry",
    title: "HealthLink, portal entry",
    problem: "Make sign-in and patient registration easy to find from the public portal.",
    tools: ["User flows", "Interface design"],
    image: "/work/healthlink/desktop-hero.webp",
  },
  {
    slug: "rizeup-practice",
    title: "RizeUp, daily practice",
    problem: "Explain how guided practice fits into a daily routine before someone signs up.",
    tools: ["Interface design", "Prototyping"],
    image: "/work/rizeup/desktop-section-1.webp",
  },
  {
    slug: "rcil-reader",
    title: "RCIL, second reader",
    problem: "Show how feedback helps students examine a draft.",
    tools: ["Interface design", "User flows"],
    image: "/work/rcil/desktop-section-1.webp",
  },
]
