export const designFilters = ["Web app", "Mobile", "Dashboard", "Accessibility"] as const
export type DesignFilter = (typeof designFilters)[number]

export type Design = {
  slug: string
  title: string
  platform: "Web" | "Mobile" | "Static graphic"
  visible: boolean
  caseStudy?: "move-it" | "the-eye"
  tools?: string[]
  tags: DesignFilter[]
  category: string
  description: string
  problem?: string
  screens: string[]
  accent?: string
  sample?: [string, string, string]
}

export const designs: Design[] = [
  { slug: "move-it", title: "Move It", platform: "Web", visible: true, tags: ["Web app"], category: "SaaS · AI", caseStudy: "move-it",
    description: "Desktop and mobile landing pages for an AI task-assignment platform.",
    problem: "Employers assign tasks automatically by job role. Employees mark tasks complete, and the dashboard updates immediately.",
    screens: ["Desktop landing page", "Mobile landing page"] },
  { slug: "the-eye", title: "The Eye", platform: "Web", visible: true, tags: ["Web app", "Dashboard"], category: "AI · Crisis response", caseStudy: "the-eye",
    description: "A crisis-alert dashboard and companion mobile launch screen for a decision-support platform.",
    screens: ["Alert dashboard", "Mobile launch screen"] },
  { slug: "umuhinzi-link", title: "Umuhinzi Link", platform: "Web", visible: true, tags: ["Web app", "Dashboard"], category: "AgriTech",
    description: "A desktop dashboard and mobile listing for a digital agriculture platform connecting farmers, buyers, and suppliers.",
    screens: ["Desktop dashboard", "Mobile listing"] },
  // TODO: Confirm the intended desktop view. This export shows a blank desktop frame.
  { slug: "umupira-live", title: "Umupira Live", platform: "Mobile", visible: true, tags: ["Mobile"], category: "Sports",
    description: "A sports platform board showing a mobile interface alongside an empty desktop frame.", screens: ["Mobile sports interface"] },
  // TODO: Confirm the intended issuer and use of this sample certificate.
  { slug: "certificate", title: "Certificate", platform: "Static graphic", visible: true, tags: [], category: "Graphic design",
    description: "A certificate-of-completion layout with sample recipient text, signature lines, and a gold seal.", screens: ["Certificate layout"] },
  // TODO: Confirm which HR workflows are represented by the landing page.
  { slug: "hr-pro", title: "HR Pro", platform: "Web", visible: true, tags: ["Web app"], category: "Human resources",
    description: "A dark desktop and mobile landing page for a web-based HR management system.",
    screens: ["Desktop landing page", "Mobile landing page"] },
  { slug: "telehealth", title: "TeleHealth", platform: "Web", visible: false, tags: ["Web app", "Dashboard"], category: "Healthcare",
    description: "A chronic-care concept for reviewing health entries, finding guidance, and getting access to care.",
    problem: "People managing chronic conditions need a straightforward way to review their own entries and find the next step in their care.",
    screens: ["Care overview", "Health tracking", "Access to care"], accent: "#4c65cc", sample: ["Health entries", "Care guidance", "Find care"] },
  { slug: "healthlink", title: "HealthLink", platform: "Web", visible: false, tags: ["Web app", "Dashboard"], category: "Healthcare",
    description: "A healthcare coordination interface concept for organising appointments and care records.",
    problem: "Care teams and patients need clear entry points for appointments, records, and coordination.",
    screens: ["Coordination overview", "Appointment view", "Patient record"], accent: "#226689", sample: ["Appointments", "Care records", "Follow-up"] },
  // TODO: Confirm the platform, audience and actual flows from an approved design export.
  { slug: "ride-connect", title: "RideConnect", platform: "Mobile", visible: false, tags: ["Mobile"], category: "Mobility",
    description: "A ride-booking and mobility app interface concept.",
    problem: "Explore a clear mobile layout for a ride-booking journey.",
    screens: ["Mobility overview", "Ride layout study", "Mobile interface study"], accent: "#127a66", sample: ["Start", "Route", "Review"] },
  { slug: "lawconnect", title: "LawConnect", platform: "Web", visible: false, tags: ["Web app"], category: "Legal services",
    description: "A digital legal services interface concept.",
    problem: "Explore how digital legal services could be presented in a clear, easy-to-scan interface.",
    screens: ["Services overview", "Information layout", "Web interface study"], accent: "#53628d", sample: ["Services", "Information", "Resources"] },
  // TODO: Confirm the product category, platform and scope from an approved design export.
  { slug: "wigo", title: "Wigo", platform: "Mobile", visible: false, tags: ["Mobile"], category: "Interface study",
    description: "A mobile interface study for Wigo.",
    problem: "The project name is confirmed. The previews explore a possible visual hierarchy and component style.",
    screens: ["Layout study", "Content study", "Component study"], accent: "#137f74", sample: ["Overview", "Collection", "Details"] },
  // TODO: Confirm the platform and actual accessibility scope from an approved design export.
  { slug: "braillewalk", title: "BrailleWalk", platform: "Mobile", visible: false, tags: ["Mobile", "Accessibility"], category: "Accessibility",
    description: "An accessibility-focused mobile navigation concept.",
    problem: "Explore legible, high-contrast mobile navigation with distinct controls.",
    screens: ["Navigation overview", "Route layout study", "High-contrast layout"], accent: "#57519b", sample: ["Start", "Navigation", "Review"] },
  // TODO: Confirm what MonitorPro monitors and which workflows belong in its design.
  { slug: "monitor-pro", title: "MonitorPro", platform: "Web", visible: false, tags: ["Web app", "Dashboard"], category: "Monitoring concept",
    description: "A dashboard interface study for MonitorPro.",
    problem: "Explore a clear dashboard hierarchy while the type of monitoring and its scope await confirmation.",
    screens: ["Dashboard overview", "Panel layout", "Status layout"], accent: "#307986", sample: ["Overview", "Panels", "Status"] },
  // TODO: Confirm the product category, platform and actual workflows.
  { slug: "wefix", title: "WeFix", platform: "Web", visible: false, tags: ["Web app"], category: "Interface study",
    description: "A web interface study for WeFix.",
    problem: "The project name is confirmed. The previews explore possible page layouts and navigation patterns.",
    screens: ["Page overview", "Content layout", "Interface components"], accent: "#31745c", sample: ["Overview", "Information", "Support"] },
]

export const visibleDesigns = designs.filter(item => item.visible)
export const showcaseDesignTargets = visibleDesigns.map(({ slug, title }) => ({ slug, title }))
