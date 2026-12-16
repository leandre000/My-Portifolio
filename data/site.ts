export const site = {
  name: "Shema Leandre",
  fullName: "Izere Shema Leandre",
  role: "Software Engineer",
  title: "Shema Leandre | Software Engineer, Backend and AI",
  description:
    "Shema Leandre is a software engineer in Kigali. He builds backend systems, full-stack products and AI features for healthcare, events, education and coaching.",
  url: "https://shemaleandre.vercel.app",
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
  cvPath: "/Izere_Shema_Leandre_CV.pdf",
  now: "Software Engineer at Echo Sols Ltd",
  stackLine: "TypeScript, Python, Java, LangChain, PostgreSQL",
  company: "Echo Sols Ltd",
} as const

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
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
  sameAs: [site.github, site.linkedin, site.x, site.instagram],
}
