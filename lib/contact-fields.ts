export const designSubject = "UI/UX design links"
export const designPortfolio = { slug: "design-portfolio", title: "Design portfolio" } as const
export const contactSubjects = ["Job opportunity", "Project", "Collaboration", "References", designSubject, "Other"] as const

export type ContactSubject = (typeof contactSubjects)[number]

export function designRequestHref(project: string) {
  return "/?" + new URLSearchParams({ subject: designSubject, project }).toString() + "#contact"
}
