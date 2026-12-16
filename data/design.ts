export type DesignPiece = {
  slug: string
  title: string
  problem: string
  tools: string[]
  /** Public path once the file exists. Null until then. */
  image: string | null
}

// TODO: replace each `image: null` with a real export, e.g. "/design/guestroll-join.png".
// Do not drop in stock photos. Full files and prototypes stay off the site until requested.
export const designPieces: DesignPiece[] = [
  {
    slug: "guestroll-join",
    title: "Guestroll, guest join",
    problem: "A guest should reach the camera from a QR code without installing an app or creating an account.",
    tools: ["User flows", "Interface design"],
    image: null,
  },
  {
    slug: "guestroll-host",
    title: "Guestroll, host album",
    problem: "The host needs to open the album, remove photos and download originals without hunting through a camera roll.",
    tools: ["Interface design", "Prototyping"],
    image: null,
  },
  {
    slug: "healthlink-booking",
    title: "HealthLink, booking",
    problem: "Patients and doctors need a clear path from sign-in to an appointment, separate from institution admin.",
    tools: ["User flows", "Interface design"],
    image: null,
  },
  {
    slug: "rizeup-practice",
    title: "RizeUp, daily practice",
    problem: "A confidence exercise has to feel like a repeatable session, not a feed of advice.",
    tools: ["Interface design", "Prototyping"],
    image: null,
  },
  {
    slug: "rcil-reader",
    title: "RCIL, second reader",
    problem: "The student needs flags and questions on their own paragraph, not a rewritten paragraph.",
    tools: ["Interface design", "User flows"],
    image: null,
  },
  {
    slug: "face-dashboard",
    title: "Face recognition dashboard",
    problem: "Someone watching the hardware needs a plain view of recognition events, not a decorative status page.",
    tools: ["Interface design", "Design-to-code handoff"],
    image: null,
  },
]
