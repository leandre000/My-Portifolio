export const designSubject = "UI/UX design links"
export const designAccessSubject = "UI/UX design access"
export const designPortfolio = { slug: "design-portfolio", title: "Design portfolio" } as const
export const contactSubjects = ["Job opportunity", "Project", "Collaboration", "References", designSubject, designAccessSubject, "Other"] as const

export type ContactSubject = (typeof contactSubjects)[number]

export function isDesignSubject(subject: string) {
  return subject === designSubject || subject === designAccessSubject
}

export function designRequestHref(project: string, subject: typeof designSubject | typeof designAccessSubject = designSubject) {
  return "/?" + new URLSearchParams({ subject, project }).toString() + "#contact"
}

export function referenceRequestHref(referee: string) {
  return "/?" + new URLSearchParams({ subject: "References", referee }).toString() + "#contact"
}
