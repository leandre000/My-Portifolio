import { skillGroups, skillProfile } from "./skills"
export const site = {
  name: "Shema Leandre",
  fullName: "Izere Shema Leandre",
  role: "Software Engineer",
  title: "Shema Leandre | Software Engineer, Backend and AI",
  description:
    "Shema Leandre builds backend systems, full-stack products and AI features in Kigali, with work across healthcare, events, education and coaching.",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shemaleandre.vercel.app").origin,
  email: "iamshemaleandre@gmail.com",
  phoneDisplay: "+250 793 373 953",
  phoneTel: "+250793373953",
  location: "Kigali, Rwanda",
  availability: "Open to work",
  github: "https://github.com/leandre000",
  linkedin: "https://www.linkedin.com/in/shema-leandre-122768454",
  x: "https://x.com/shema_Leandre",
  instagram: "https://www.instagram.com/leandre.rw",
  portrait: "/shema-leandre.webp",
  now: "Software Engineer at Echo Sols Ltd",
  stackLine: "TypeScript, Python, Java, LangChain, PostgreSQL",
  company: "Echo Sols Ltd",
} as const

export const personJsonLd = {
  "@type": "Person",
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  telephone: site.phoneTel,
  url: site.url,
  image: new URL(site.portrait, site.url).href,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kigali",
    addressCountry: "RW",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Rwanda Coding Academy",
  },
  worksFor: {
    "@type": "Organization",
    name: site.company,
  },
  knowsAbout: skillGroups.flatMap(group => group.items).filter(name => skillProfile(name, 0).since !== null),
  sameAs: [site.github, site.linkedin, site.x, site.instagram],
}
