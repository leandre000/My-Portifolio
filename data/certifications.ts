export type Certification = {
  title: string
  issuer: string
  year?: number
  credentialUrl?: string
  badgeImage?: string
}

export const certifications: Certification[] = [
  { title: "Software Programming and Embedded Systems programme", issuer: "Rwanda Coding Academy" },
]
