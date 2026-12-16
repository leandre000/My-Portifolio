export type ExperienceRole = {
  title: string
  company: string
  period: string
  summary: string
}

export const experience: ExperienceRole[] = [
  {
    title: "Software Engineer",
    company: "Echo Sols Ltd",
    period: "2025 to 2026",
    summary:
      "Design and build web platforms, backend services and AI-powered features from prototype to production. Delivered HealthLink, TeleHealth, Guestroll, RizeUp and RCIL. Own architecture, API and database design, deployment and stakeholder demos.",
  },
  {
    title: "Backend Developer",
    company: "Loxotech Tech",
    period: "2025",
    summary:
      "Built backend APIs and services for enterprise software, with emphasis on maintainability and clean integration points. Modular services on relational databases.",
  },
  {
    title: "Mobile Developer",
    company: "Agura Platform",
    period: "2024 to 2025",
    summary: "Built mobile features for event ticketing and real-time booking.",
  },
]

const coveredYears = new Set<number>()
for (const { period } of experience) {
  const [first, last = first] = period.match(/\d{4}/g)?.map(Number) ?? []
  if (first === undefined) continue
  for (let year = first; year <= last; year++) coveredYears.add(year)
}
export const experienceYears = coveredYears.size
