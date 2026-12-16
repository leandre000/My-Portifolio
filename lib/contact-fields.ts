export const contactSubjects = ["Job opportunity", "Project", "Collaboration", "References", "Other"] as const

export type ContactSubject = (typeof contactSubjects)[number]
