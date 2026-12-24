export const projectFilters = ["Company", "Real estate", "SaaS", "AI", "Healthcare", "AgriTech", "Accessibility", "Events", "Education", "Embedded", "UI/UX"] as const

export type ProjectFilter = (typeof projectFilters)[number]
