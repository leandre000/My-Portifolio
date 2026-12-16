export type Certification = {
  title: string
  issuer: string
  issued: string
  dateLabel: string
  category: "Cybersecurity" | "Software development" | "Product design"
  file: string
  preview: string
}

export const certifications: Certification[] = [
  { title: "Penetration Testing (ZX301)", issuer: "ThinkCyber · Cyberium", issued: "2025-02-10", dateLabel: "February 2025", category: "Cybersecurity",
    file: "CYBERIUM.pdf", preview: "penetration-testing.webp" },
  { title: "Securing Spring Boot 3.0 Applications with JWT", issuer: "AliBou Coding", issued: "2024-10-09", dateLabel: "October 2024", category: "Software development",
    file: "Shema_Leandre_Springboot.pdf", preview: "spring-boot-jwt.webp" },
  { title: "Ideation & Prototyping Workshop", issuer: "Rwanda Coding Academy · CODE University of Applied Sciences", issued: "2024-08-29", dateLabel: "August 2024", category: "Product design",
    file: "ideation-prototyping.pdf", preview: "ideation-prototyping.webp" },
  { title: "Network Research (NX201)", issuer: "ThinkCyber · Cyberium", issued: "2024-11-18", dateLabel: "November 2024", category: "Cybersecurity",
    file: "certificate of network research.pdf", preview: "network-research.webp" },
  { title: "Python Fundamentals (XE105)", issuer: "ThinkCyber · Cyberium", issued: "2024-08-26", dateLabel: "August 2024", category: "Software development",
    file: "Python_fundamentals.pdf", preview: "python-fundamentals.webp" },
  { title: "Linux Fundamentals (XE103)", issuer: "ThinkCyber · Cyberium", issued: "2024-07-02", dateLabel: "July 2024", category: "Cybersecurity",
    file: "Linux_fundamentals.pdf", preview: "linux-fundamentals.webp" },
  { title: "Intro to Cyber (XE101)", issuer: "ThinkCyber · Cyberium", issued: "2024-06-12", dateLabel: "June 2024", category: "Cybersecurity",
    file: "Intro_to_cyber.pdf", preview: "introduction-to-cybersecurity.webp" },
]

export function certificateUrl(file: string) {
  return "/certificates/" + encodeURIComponent(file)
}
