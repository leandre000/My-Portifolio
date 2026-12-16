import captured from "./captures.json"

export const projectFilters = ["AI", "Full-stack", "Healthcare", "Embedded", "Design"] as const

export type ProjectFilter = (typeof projectFilters)[number]

export type Shot = {
  src: string | null
  avif?: string
  width?: number
  height?: number
  blur?: string
  alt: string
}

export type Project = {
  slug: string
  title: string
  oneLiner: string
  filters: ProjectFilter[]
  tags: string[]
  /** Lower numbers appear first on the home page. Omit for projects that are not featured there. */
  homeOrder?: number
  year?: number
  status: "Live" | "Concept" | "Demo"
  liveUrl?: string
  codeUrl?: string
  codeLabel?: string
  label?: string
  overview: string
  problem?: string
  role?: string
  built: string[]
  stack: string[]
  /** False when the list is a working assumption, not a confirmed bill of materials. */
  stackConfirmed: boolean
  decisions?: string[]
  outcome?: string
  hero: Shot
  mobileHero?: Shot
  screenshots: Shot[]
  video?: { src: string | null; caption: string }
}

export type MoreWork = {
  title: string
  summary: string
  liveUrl?: string
  codeUrl?: string
}

const pending = (alt: string): Shot => ({ src: null, alt })
const capture = (path: string, alt: string): Shot => ({ src: `/work/${path}`, alt })

const projectData: Project[] = [
  {
    slug: "guestroll",
    status: "Live",
    title: "Guestroll",
    oneLiner:
      "A digital disposable camera for events. Guests scan a QR code, shoot from their browser, and every photo lands in one shared album.",
    filters: ["Full-stack", "Design"],
    tags: ["Full-stack", "Mobile web", "Product"],
    homeOrder: 1,
    liveUrl: "https://guestroll.pro",
    // TODO [CONFIRM]: sole builder or with a team. Role below does not claim either.
    // TODO [CONFIRM exact stack]: Next.js, TypeScript, PostgreSQL, object storage and a payments provider are the working assumption only.
    overview:
      "A digital disposable camera for events. Guests scan a QR code, shoot from their browser, and every photo lands in one shared album.",
    problem:
      "At weddings and parties, photos end up scattered across dozens of phones and group chats. Asking guests to install an app or sign up kills participation.",
    role: "Full-stack engineer.",
    built: [
      "QR-based event join with no guest app or account.",
      "Automatic photo upload from mobile web.",
      "Host controls to choose when the shared album opens (during the event or at a set time), remove photos, and download every original as one ZIP.",
      "Shared album that refreshes every 30 seconds.",
      "Per-event pricing with a free tier for small events.",
    ],
    stack: [],
    stackConfirmed: false,
    decisions: [
      "No guest accounts, so a person can take part without a sign-up.",
      "Photos stay private to each guest until the host opens the album.",
    ],
    outcome: "Guests can contribute from their phones, and hosts can download the original photos together after the event.",
    hero: capture("guestroll/event-setup.webp", "Guestroll event setup showing host controls for when the shared album opens"),
    // TODO: add image public/work/guestroll/hero.png and public/work/guestroll/01.png through 04.png
    screenshots: [
      capture("guestroll/join.webp", "Guestroll join screen with fields for a guest invite and a QR scanner"),
      pending("Guestroll camera screen in the mobile browser"),
      pending("Guestroll host controls for opening the album and removing a photo"),
      pending("Guestroll shared album and the download of originals as one ZIP"),
    ],
  },
  {
    slug: "rizeup",
    status: "Live",
    title: "RizeUp",
    oneLiner: "An AI confidence coach that turns social confidence into a daily habit.",
    filters: ["AI", "Full-stack"],
    tags: ["AI", "Full-stack", "Subscriptions"],
    homeOrder: 2,
    liveUrl: "https://rizeup.neurolab.cc",
    // TODO [CONFIRM exact stack]: Next.js, an LLM provider, auth, database and billing.
    // TODO [CONFIRM how memory is implemented]. Do not describe a memory system that has not been verified.
    overview: "An AI confidence coach that turns social confidence into a daily habit.",
    problem: "Self-help content is passive. People need structured, repeatable practice with feedback.",
    role: "Full-stack and AI engineer.",
    built: [
      "Daily challenges and guided missions.",
      "An AI coach with conversation feedback.",
      "Voice and video practice and coach memory are advertised in the Pro plan.",
      "Free and Pro subscription tiers.",
    ],
    stack: [],
    stackConfirmed: false,
    decisions: [
      "Guided missions give users a specific exercise to complete each day.",
    ],
    outcome: "The public product explains the daily practice flow and available plans.",
    hero: capture("rizeup/public-home.webp", "RizeUp homepage for the daily confidence practice product"),
    // TODO: add image public/work/rizeup/hero.png and public/work/rizeup/01.png through 04.png
    screenshots: [
      pending("RizeUp daily challenge and guided mission"),
      capture("rizeup/sign-in.webp", "RizeUp sign-in screen with Google authentication"),
      pending("RizeUp reflection journal"),
      pending("RizeUp coach conversation that continues from an earlier session"),
      pending("RizeUp voice or video practice with the analysis that follows"),
    ],
  },
  {
    slug: "rcil",
    status: "Live",
    title: "RCIL",
    oneLiner:
      "A platform for a university research programme, with an AI second reader that challenges a student's argument without writing it for them.",
    filters: ["AI", "Full-stack"],
    tags: ["AI", "Education", "Full-stack"],
    homeOrder: 3,
    liveUrl: "https://lang-lab-gamma.vercel.app",
    // TODO [CONFIRM exact stack]: Next.js, an LLM provider, database and auth.
    overview:
      "Research Companionship and Intelligence Lab. A platform for a university research programme, with an AI second reader that challenges a student's argument without writing it for them.",
    problem:
      "Students write theses with little structured guidance, and AI tools tend to write the paper for them, which defeats the learning.",
    role: "Full-stack and AI engineer.",
    built: [
      "A public walkthrough showing how a second reader can flag unsupported claims and ask follow-up questions.",
      "Examples that help students examine their own reasoning.",
      "A public site covering cohorts, companions, news, feedback and funding.",
    ],
    stack: [],
    stackConfirmed: false,
    decisions: [
      "The AI is deliberately constrained to question and flag, never to produce the student's sentences.",
      "Keeping feedback tied to a submitted section gives students a specific passage to revise.",
    ],
    outcome: "The public site introduces the programme and demonstrates its second-reader approach.",
    hero: capture("rcil/public-home.webp", "RCIL public homepage with an example of feedback on a student argument"),
    // TODO: add image public/work/rcil/hero.png and public/work/rcil/01.png through 04.png
    screenshots: [
      pending("RCIL flags for an unsupported claim and a weak link between claim and data"),
      pending("RCIL counter-questions beside the student's own paragraph"),
      capture("rcil/cohorts.webp", "RCIL public cohort information"),
      capture("rcil/ai-platform.webp", "RCIL public explanation of claim flags and counter-questions"),
      pending("RCIL data storefront for a fieldwork dataset"),
    ],
  },
  {
    slug: "healthlink",
    status: "Live",
    title: "HealthLink",
    oneLiner: "A healthcare coordination platform connecting patients, doctors and medical institutions.",
    filters: ["Healthcare", "Full-stack"],
    tags: ["Healthcare", "Full-stack", "Role-based access"],
    homeOrder: 4,
    liveUrl: "https://healtlink.echo-solution.com",
    // TODO [CONFIRM the exact feature list]. Items below are the known surface, not a complete spec.
    // TODO [CONFIRM stack]: a Next.js front end is visible. API, database and auth are not confirmed.
    overview: "A healthcare coordination platform connecting patients, doctors and medical institutions.",
    problem: "Clinics juggle appointments, patient records and communication across separate tools and paper.",
    role: "Software Engineer at Echo Sols Ltd.",
    built: [
      "Public portal sign-in with email and password.",
      "A patient registration flow.",
    ],
    stack: [],
    stackConfirmed: false,
    outcome: "The public portal provides sign-in and a dedicated route for patients to register.",
    hero: capture("healthlink/sign-in.webp", "HealthLink portal sign-in screen with email and password fields"),
    // TODO: add image public/work/healthlink/hero.png and public/work/healthlink/01.png through 03.png
    screenshots: [
      capture("healthlink/patient-register.webp", "First step of the HealthLink patient registration flow"),
      pending("HealthLink appointment booking between a patient and a doctor"),
      pending("HealthLink institution view of staff and patients"),
    ],
  },
  {
    slug: "face-recognition",
    status: "Demo",
    title: "Real-time face recognition",
    oneLiner: "Webcam-based face recognition using ArcFace and five-point facial alignment.",
    filters: ["AI", "Embedded"],
    tags: ["AI", "Computer vision", "Embedded"],
    homeOrder: 5,
    codeUrl: "https://github.com/leandre000/face-recognition-arcface",
    codeLabel: "ArcFace recognition code",
    // TODO [CONFIRM]: add a link to the complete hardware integration repository if it is public.
    // TODO [CONFIRM]: record a short demo video or GIF. It is the strongest asset on the site.
    // Intended path: public/work/face-recognition/demo.mp4
    overview: "A webcam-based prototype for enrolling and recognizing faces in real time.",
    problem: "Align a face consistently before computing an embedding for comparison.",
    built: [
      "Face recognition with ArcFace (ONNX) and five-point alignment.",
      "Webcam-based enrollment and matching.",
      "A threshold evaluation script.",
    ],
    stack: ["Python", "ONNX Runtime"],
    stackConfirmed: true,
    decisions: [
      "Five-point alignment standardizes the crop before recognition.",
    ],
    outcome: "The public repository documents enrollment, matching, and threshold evaluation.",
    hero: pending("Face recognition running, with the tracking points visible"),
    screenshots: [
      pending("Aligned face before ArcFace embedding"),
      pending("MediaPipe tracking used to follow a face"),
      pending("ESP32 servo rig that receives MQTT commands"),
      pending("Web dashboard of system activity"),
    ],
    video: {
      src: null,
      caption: "Recognition running live, with the ESP32 moving the servos.",
    },
  },
  {
    slug: "r-seeds",
    status: "Live",
    title: "R-Seeds",
    oneLiner:
      "A funding platform where Rwanda Coding Academy graduates showcase verified projects and receive support from donors worldwide.",
    filters: ["Full-stack"],
    tags: ["Full-stack", "Social impact"],
    homeOrder: 6,
    liveUrl: "https://r-seeds-web.onrender.com",
    // TODO [CONFIRM]: role on the project, and the exact stack.
    overview:
      "A funding platform where Rwanda Coding Academy graduates showcase verified projects and receive support from donors worldwide.",
    problem:
      "Graduate projects rarely get visibility or funding, and donors cannot tell which ones are real.",
    built: [
      "Project pages with creator, status and funding goal.",
      "Donor and graduate sign-up.",
      "RCA verification of projects for transparency.",
      "A mobile app experience.",
    ],
    stack: [],
    stackConfirmed: false,
    decisions: [
      "Rwanda Coding Academy verifies projects so donors can see which submissions the school has checked.",
      "Project pages show creator, status and funding goal together so donors can review a proposal in one place.",
    ],
    outcome: "Graduates can publish their projects and donors can review the projects before offering support.",
    hero: capture("r-seeds/project-list.webp", "R-Seeds project listing with creator, status and funding goal"),
    // TODO: add image public/work/r-seeds/hero.png and public/work/r-seeds/01.png through 03.png
    screenshots: [
      pending("R-Seeds project page a donor would read"),
      pending("R-Seeds sign-up for a donor or a graduate"),
      pending("R-Seeds indication that a project is RCA verified"),
    ],
  },
  {
    slug: "telehealth",
    status: "Demo",
    title: "TeleHealth",
    oneLiner:
      "An animated landing experience for a telemedicine concept.",
    filters: ["Healthcare", "Full-stack"],
    tags: ["Healthcare", "Full-stack"],
    liveUrl: "https://telehealth-web.vercel.app",
    // TODO [CONFIRM]: the live page is a loading screen with no visible features.
    // List only what was actually built, plus role and stack, once that is written down.
    overview:
      "The public preview shows the animated opening screen for a telemedicine concept.",
    built: [],
    stack: [],
    stackConfirmed: false,
    hero: pending("TeleHealth consultation interface"),
    // TODO: add image exports after confirming the consultation flow.
    screenshots: [
      pending("TeleHealth entry screen"),
      pending("TeleHealth consultation flow"),
      pending("TeleHealth consultation interface"),
    ],
  },
  {
    slug: "the-eye",
    status: "Concept",
    title: "THE EYE",
    oneLiner:
      "An architecture for detecting and responding to floods, fires, landslides, earthquakes and public-security threats.",
    filters: ["Embedded", "Design"],
    tags: ["IoT", "Decision support"],
    label: "Concept",
    // TODO [CONFIRM]: add a public demo URL only if one should be linked.
    overview:
      "An architecture for detecting and responding to floods, fires, landslides, earthquakes and public-security threats.",
    problem: "Incident information arrives from different sources, making it difficult to review reports in a single place.",
    built: [
      "A system design combining satellite data, IoT sensors, environmental feeds and social signals.",
    ],
    stack: [],
    stackConfirmed: false,
    decisions: [
      "The architecture draws from both field sensors and external feeds so the interface can present different kinds of incident reports.",
    ],
    outcome: "The architecture outlines how incident signals could be presented to an operator.",
    hero: pending("THE EYE decision-support demo"),
    // TODO: add image public/work/the-eye/hero.png and public/work/the-eye/01.png through 03.png
    screenshots: [
      pending("THE EYE map or feed of an incoming hazard"),
      pending("THE EYE panel that combines sensor and environmental signals"),
      pending("THE EYE decision-support view an operator would read"),
    ],
  },
]

// TODO: add liveUrl and codeUrl only after checking that the URL loads.
export const moreWork: MoreWork[] = [
  { title: "Urukundo", summary: "Charity platform." },
  { title: "Car Connect Rwanda", summary: "Marketplace for cars in Rwanda." },
  { title: "ClinixPro", summary: "Hospital management.", liveUrl: "https://clinix-pro-iota.vercel.app/", codeUrl: "https://github.com/leandre000/clinixpro" },
  { title: "Talent-Connect", summary: "Connects skilled professionals with opportunities.", liveUrl: "https://talent-connect-app.vercel.app/" },
  { title: "Genzura", summary: "Inventory system.", liveUrl: "https://genzura-tau.vercel.app/", codeUrl: "https://github.com/leandre000/genzura" },
  { title: "Stoka", summary: "Inventory system.", liveUrl: "https://stoka-green.vercel.app/", codeUrl: "https://github.com/leandre000/stoka" },
  { title: "Aguuka", summary: "MERN product with AI features.", liveUrl: "https://aguka-one.vercel.app/", codeUrl: "https://github.com/leandre000/Aguuka" },
  { title: "Android APK Builder", summary: "A tool for producing Android APKs.", liveUrl: "https://android-apk-builder.vercel.app/" },
  { title: "EduPlatform", summary: "Education platform.", liveUrl: "https://eduplatform-iota.vercel.app/", codeUrl: "https://github.com/leandre000/EduPlatform" },
]

const captures = captured as Record<string, { desktop?: Shot; mobile?: Shot; gallery: Shot[] }>

export const projects: Project[] = projectData.map(project => {
  const media = captures[project.slug]
  if (!media) return project
  return {
    ...project,
    hero: media.desktop ?? project.hero,
    mobileHero: media.mobile,
    screenshots: media.gallery.length ? media.gallery : project.screenshots,
  }
})

export function projectIndexItems() {
  return projects.map(({ slug, title, tags, status, filters, year, stack, stackConfirmed, hero }) => ({
    slug, title, tags, status, filters, year, stack: stackConfirmed ? stack : [], hero,
  }))
}

export function archiveProjects() {
  return moreWork.map(item => {
    const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    const media = captures[slug]
    return { ...item, hero: media?.desktop ?? media?.mobile }
  })
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function homeProjects() {
  return projects
    .filter((project) => project.homeOrder != null)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0))
}
