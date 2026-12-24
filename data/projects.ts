import captured from "./captures.json"
import renderedPreviews from "./interface-previews.json"

import type { ProjectFilter } from "./project-filters"

export type Shot = {
  src: string | null
  avif?: string
  width?: number
  height?: number
  blur?: string
  alt: string
  kind?: "interface-preview" | "concept-visual" | "illustrative-preview"
  artwork?: { avif: string; webp: string; tint?: string }
}

export type Project = {
  slug: string
  title: string
  oneLiner: string
  filters: ProjectFilter[]
  tags: string[]
  rank: number
  year?: number
  status: "Live" | "Concept" | "Demo"
  liveUrl?: string
  codeUrl?: string
  codeLabel?: string
  label?: string
  overview: string
  problem?: string
  role?: string
  publicSurface?: boolean
  figmaUrl?: string
  prototypeUrl?: string
  built: string[]
  stack: string[]
  /** True when the listed tools have been confirmed. The list may be partial. */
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
    slug: "echo-solutions",
    rank: 1,
    status: "Live",
    title: "Echo Solutions website",
    oneLiner: "The company website for Echo Sols Ltd, with a project showcase and contact page.",
    filters: ["Company"],
    tags: ["Company website", "Portfolio"],
    liveUrl: "https://www.echo-solution.com/",
    role: "Software Engineer at Echo Sols Ltd.",
    // TODO [CONFIRM]: exact delivery scope and stack.
    overview: "Echo Solutions introduces the Rwandan engineering team and its work across AI, cybersecurity, web development and 3D modeling.",
    problem: "Prospective clients need to know what the team works on, see examples and find a way to get in touch.",
    publicSurface: true,
    built: ["Public homepage, company information, project listings, team and contact pages.", "A featured showcase for Urukundo Foundation, Health Link and Umuhinzi Link."],
    stack: ["Next.js"],
    stackConfirmed: true,
    decisions: ["Lead with examples of work and keep a direct path from featured projects to the contact page."],
    outcome: "The public website explains what Echo Sols Ltd works on and gives visitors a route to its projects and contact details.",
    hero: pending("Echo Solutions website"),
    screenshots: [],
  },
  {
    slug: "move-it",
    rank: 3,
    status: "Live",
    title: "Move It",
    oneLiner: "A task management SaaS that aims to assign work by job role and give employers a current view of progress.",
    filters: ["SaaS", "AI"],
    tags: ["SaaS", "AI", "Task management"],
    liveUrl: "https://move-it-updated.vercel.app/",
    // TODO [CONFIRM]: exact role, stack and access to the assignment flow.
    overview: "Move It aims to assign tasks automatically by job role. Employees would mark work complete and employers would see those updates on their dashboard.",
    problem: "Assigning recurring work by hand and asking for individual updates makes it harder for teams to see what is complete.",
    publicSurface: true,
    built: ["Public walkthrough covering task organization, progress tracking and collaboration.", "Free, Pro and Premium plans displayed on the site, with AI suggestions and automation advertised in Premium.", "Separate links for sign-up and sign-in."],
    stack: ["Next.js"],
    stackConfirmed: true,
    decisions: ["The proposed workflow uses job roles as the basis for assignment and keeps completion with the person doing the work."],
    outcome: "The public site explains the workflow and plans. A signed-in employer dashboard was unavailable during review.",
    hero: pending("Move It task management website"),
    screenshots: [],
  },
  {
    slug: "accesstalk",
    rank: 8,
    status: "Live",
    title: "AccessTalk",
    oneLiner: "A Kinyarwanda voice assistant designed to give visually impaired people in Rwanda more independence with their phones.",
    filters: ["AI", "Accessibility"],
    tags: ["AI", "Accessibility", "Social impact"],
    liveUrl: "https://accesstalk-web.vercel.app/",
    // TODO [CONFIRM]: exact role, stack and a demonstrable offline build.
    overview: "AccessTalk aims to make calling, messaging and navigation possible through spoken Kinyarwanda. Offline support is a design goal.",
    problem: "A visually impaired person may need spoken controls and support in their first language to carry out essential phone tasks.",
    publicSurface: true,
    built: ["A public product site describing spoken Kinyarwanda, hands-free calls and messages, navigation and emergency assistance.", "Public sections explaining the intended accessibility features and how to get in touch."],
    stack: [],
    stackConfirmed: false,
    decisions: ["Design around listening and speaking, with large touch targets and high contrast for people who use the screen."],
    outcome: "The public site communicates the accessibility goals and planned interactions. Offline operation was unavailable to test.",
    hero: pending("AccessTalk public website"),
    screenshots: [],
  },
  {
    slug: "soilsm",
    rank: 11,
    status: "Live",
    title: "SoilSM",
    oneLiner: "An agricultural technology project, branded SoilSmart, for understanding soil conditions and making irrigation decisions.",
    filters: ["AgriTech", "AI"],
    tags: ["AgriTech", "Soil monitoring"],
    liveUrl: "https://soilsm-web.vercel.app/",
    // TODO [CONFIRM]: exact role, stack and which sensor and app features shipped.
    overview: "The SoilSmart site describes affordable soil sensors, irrigation automation and AI guidance for smallholder farmers. It presents offline mobile access as part of the product plan.",
    problem: "Farmers need to make decisions about water and soil inputs with limited access to timely measurements.",
    publicSurface: true,
    built: ["Public sections describing soil testing, smart irrigation, crop monitoring and fertilizer guidance.", "An illustrated mobile dashboard and links to account registration and sign-in."],
    stack: ["Next.js"],
    stackConfirmed: true,
    decisions: ["Present soil measurements alongside suggested actions so a reading can inform a farming decision."],
    outcome: "The public site explains the approach and illustrates the intended dashboard. Field outcomes and sensor connectivity were unavailable to verify.",
    hero: pending("SoilSmart agriculture website"),
    screenshots: [],
  },
  {
    slug: "gerayo-amahoro",
    rank: 12,
    status: "Live",
    title: "Gerayo Amahoro",
    oneLiner: "A Rwanda-focused delivery platform with a public introduction to logistics and mobile order tracking.",
    filters: ["SaaS"],
    tags: ["Logistics", "Delivery platform"],
    liveUrl: "https://gerayo-amahoro-web-app.vercel.app/",
    // TODO [CONFIRM]: exact role, stack and access to a delivery dashboard.
    overview: "The public site presents Gerayo Amahoro as a delivery service for businesses in Rwanda. Its mobile section describes tracking, managing orders and communicating with drivers.",
    problem: "A business arranging deliveries needs to know where an order is and how to reach the person carrying it.",
    publicSurface: true,
    built: ["A public landing page and company account registration form.", "A mobile app overview illustrating booking and a driver earnings screen."],
    stack: ["Next.js"],
    stackConfirmed: true,
    decisions: ["Explain the delivery offer before sign-up and give tracking and driver communication dedicated space in the mobile overview."],
    outcome: "The public page describes the service and illustrates intended mobile flows. Delivery fulfilment and payments were unavailable to test.",
    hero: pending("Gerayo Amahoro delivery website"),
    screenshots: [],
  },
  {
    slug: "guestroll",
    status: "Live",
    title: "Guestroll",
    oneLiner:
      "A digital disposable camera for events. Guests scan a QR code, shoot from their browser, and every photo lands in one shared album.",
    filters: ["Events", "UI/UX"],
    tags: ["Full-stack", "Mobile web", "Product"],
    rank: 2,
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
    filters: ["AI", "UI/UX"],
    tags: ["AI", "Full-stack", "Subscriptions"],
    rank: 4,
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
      "University students work with trained research companions and an AI second reader to test their arguments while keeping authorship of their writing.",
    filters: ["AI", "UI/UX"],
    tags: ["AI", "Education", "Full-stack"],
    rank: 6,
    liveUrl: "https://rcil-lab.vercel.app/",
    // TODO [CONFIRM exact stack]: Next.js, an LLM provider, database and auth.
    overview:
      "Research Companionship and Intelligence Lab. University students work with trained research companions and an AI second reader to test their arguments while keeping authorship of their writing.",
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
    oneLiner: "A platform for hospitals in Rwanda to manage hospitals, appointments, doctors, managers and patients.",
    filters: ["Healthcare", "UI/UX"],
    tags: ["Healthcare", "Full-stack", "Role-based access"],
    rank: 7,
    liveUrl: "https://healtlink.echo-solution.com",
    // TODO [CONFIRM the exact feature list]. Items below are the known surface, not a complete spec.
    // TODO [CONFIRM stack]: a Next.js front end is visible. API, database and auth are not confirmed.
    overview: "A platform for hospitals in Rwanda to manage hospitals, appointments, doctors, managers and patients.",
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
    title: "Face Recognition and IoT Servo Control",
    oneLiner: "Webcam-based face recognition using ArcFace and five-point facial alignment.",
    filters: ["AI", "Embedded"],
    tags: ["AI", "Computer vision", "Embedded"],
    rank: 10,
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
    filters: ["Education"],
    tags: ["Full-stack", "Social impact"],
    rank: 9,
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
    slug: "umbrella-academy",
    title: "Umbrella Academy",
    rank: 13,
    status: "Live",
    liveUrl: "https://umbrella-academy-gamma.vercel.app/",
    filters: ["Education", "UI/UX"],
    tags: ["Education", "Course discovery"],
    oneLiner: "A course catalogue for students exploring filmmaking, photography, software engineering and digital media.",
    overview: "The academy homepage gives prospective students two starting points. They can browse by field or compare individual programmes.",
    problem: "Someone exploring a creative career may know their interests before they know which course to choose.",
    built: ["Subject links lead into the course catalogue.", "Featured programmes pair a duration with an application link.", "The showcase and news sections introduce student work."],
    decisions: ["Group courses by interest first. Show the time commitment alongside each application choice so students can compare options."],
    outcome: "Visitors can compare a three-month filmmaking programme with a two-month videography course before selecting Apply Now.",
    stack: [], stackConfirmed: false,
    hero: pending("Umbrella Academy course catalogue"), screenshots: [],
  },
  {
    slug: "iwacu-hub",
    title: "Iwacu Hub",
    rank: 14,
    status: "Live",
    liveUrl: "https://iwacu-hub.vercel.app/",
    filters: ["Real estate", "UI/UX"],
    tags: ["Property search", "Real estate"],
    oneLiner: "A property search site for people looking to buy, rent or reserve a place in Rwanda and across Africa.",
    overview: "Iwacu Hub brings a search entry, featured properties and weekly picks together on one page.",
    problem: "A visitor with a destination in mind needs a quick way to search. Someone still comparing places needs examples to browse.",
    built: ["A search entry above featured places.", "Property cards with ratings and reservation links.", "A weekly selection with a Find Place action."],
    decisions: ["Keep search and browsing together. Put the reservation action beside each place so visitors can act on a specific listing."],
    outcome: "The public page presents individual villas and hotels alongside the wider property search.",
    stack: [], stackConfirmed: false,
    hero: pending("Iwacu Hub property search"), screenshots: [],
  },
  {
    slug: "telehealth",
    rank: 15,
    status: "Demo",
    title: "TeleHealth",
    oneLiner: "An accessible telehealth platform for managing chronic diseases, with health tracking, personalised advice and access to care for smartphone and non-smartphone users.",
    filters: ["Healthcare"],
    tags: ["Healthcare", "Telemedicine"],
    liveUrl: "https://telehealth-web.vercel.app/",
    // TODO [CONFIRM]: exact role, stack, shipped features and non-smartphone workflow.
    overview: "TeleHealth aims to help people manage chronic conditions, track their health and get personalised advice or find care. The intended audience includes people with and without a smartphone.",
    problem: "People who need regular care may live far from a clinic or have limited access to smartphones.",
    publicSurface: true,
    built: ["The public demo displays the TeleHealth opening screen."],
    stack: ["Next.js"],
    stackConfirmed: true,
    decisions: ["Keep health tracking, guidance and access to care separate in the interface concept. Support for people without smartphones remains a design goal."],
    outcome: "The gallery illustrates the product goals. The public demo shows the opening screen.",
    hero: pending("TeleHealth interface preview"),
    screenshots: [],
  },
  {
    slug: "the-eye",
    rank: 5,
    status: "Live",
    liveUrl: "https://the-eye-45kr.onrender.com/",
    title: "The Eye",
    oneLiner:
      "An AI-powered crisis detection and alert platform for governments, emergency responders and citizens.",
    filters: ["AI", "Embedded"],
    tags: ["AI", "IoT", "Decision support"],
    label: "Decision support",
    overview:
      "The Eye presents a monitoring service for natural disasters, disease outbreaks and public-security threats. The earlier architecture explored how operators could review different signals together.",
    problem: "Incident information arrives from different sources, making it difficult to review reports in a single place.",
    built: [
      "A public introduction to crisis monitoring and alerts.",
      "An earlier system design combining satellite data, IoT sensors, environmental feeds and social signals.",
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

type MediaSet = { desktop?: Shot; mobile?: Shot; gallery: Shot[] }
const captures = captured as Record<string, MediaSet>
const previews = renderedPreviews as Record<string, MediaSet>

export const projects: Project[] = [...projectData].sort((a, b) => a.rank - b.rank).map(project => {
  const media = captures[project.slug]
  const preview = previews[project.slug]
  if (!media && !preview) return project
  const hero = media?.desktop ?? (project.hero.src ? project.hero : preview?.desktop ?? project.hero)
  return {
    ...project,
    hero,
    mobileHero: media?.mobile ?? (hero.kind ? preview?.mobile : undefined),
    screenshots: [
      ...(media?.gallery.length ? media.gallery : project.screenshots),
      ...(preview?.desktop && hero !== preview.desktop ? [preview.desktop] : []),
      ...(preview?.gallery ?? []),
    ],
  }
})

export function projectIndexItems() {
  return projects.map(({ slug, title, tags, status, filters, year, stack, stackConfirmed, hero }) => ({
    slug, title, tags, status, filters, year, stack: stackConfirmed ? stack : [],
    hero: { src: hero.src, width: hero.width, height: hero.height },
  }))
}

export function archiveProjects() {
  return moreWork.map(item => {
    const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    const media = captures[slug]
    const preview = previews[slug]
    return { ...item, slug, hero: media?.desktop ?? media?.mobile ?? preview?.desktop, previews: preview?.gallery ?? [] }
  })
}

export function previewArchives() {
  return archiveProjects().filter(item => item.previews.length)
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function designProjects() {
  return projects.filter(project => project.filters.includes("UI/UX"))
    .map(({ slug, title }) => ({ slug, title }))
}

export function homeProjects() {
  return projects.slice(0, 6)
}
