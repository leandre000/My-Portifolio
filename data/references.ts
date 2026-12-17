export type Reference = { slug: string; name: string; role: string; organisation: string; relationship: string; contact?: string; public?: boolean }

// Original testimonial names, roles and companies from components/testimonials-section.tsx at 8e4a4d0.
const relationship = "Worked with me on projects"

export const references: Reference[] = [
  { slug: "blaise-ndizeye", name: "Blaise Ndizeye", role: "UI/UX Designer", organisation: "Creative Studio", relationship },
  { slug: "rukundo-prince", name: "Rukundo Prince", role: "Fullstack Developer", organisation: "Tech Solutions", relationship },
  { slug: "mahinga-rodin", name: "Mahinga Rodin", role: "AI/ML Engineer", organisation: "AI Research Lab", relationship },
  { slug: "landry-chretien", name: "Landry Chretien", role: "Frontend Developer", organisation: "Web Agency", relationship },
  { slug: "iranzi-dianah", name: "Iranzi Dianah", role: "Project Manager", organisation: "Digital Solutions", relationship },
  { slug: "ihirwe-patrick", name: "Ihirwe Patrick", role: "Senior UI/UX Designer", organisation: "Design Studio", relationship },
]
