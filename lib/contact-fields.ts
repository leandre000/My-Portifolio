export const contactSubjects = ["Job opportunity", "Project", "Collaboration", "Other"] as const

export type ContactSubject = (typeof contactSubjects)[number]
