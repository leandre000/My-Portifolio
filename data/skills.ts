export type SkillGroup = {
  id: string
  label: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "C++", "Swift"],
  },
  {
    id: "backend",
    label: "Backend and APIs",
    items: [
      "Spring Boot",
      "Django",
      "Node.js",
      "REST API design",
      "Authentication",
      "Modular architecture",
    ],
  },
  {
    id: "frontend",
    label: "Frontend and Mobile",
    items: ["React", "Next.js", "React Native", "SwiftUI", "Framer Motion", "Tailwind CSS"],
  },
  {
    id: "ai",
    label: "AI Engineering",
    items: [
      "LLM applications",
      "LangChain",
      "Agentic AI workflows",
      "Prompt design",
      "Machine learning",
      "Computer vision (ArcFace ONNX, MediaPipe)",
    ],
  },
  {
    id: "web3",
    label: "Web3",
    items: ["Web3 fundamentals", "Wallet-based flows", "dApp concepts"],
  },
  {
    id: "data",
    label: "Data",
    items: ["PostgreSQL", "MySQL", "Supabase", "Schema design", "Data structures and algorithms"],
  },
  {
    id: "embedded",
    label: "Embedded and IoT",
    items: ["ESP32", "MQTT", "Sensors", "Servo control", "Real-time systems"],
  },
  {
    id: "devops",
    label: "DevOps and Cloud",
    items: ["Linux", "Git and GitHub", "Docker", "CI/CD", "Vercel", "Render", "Cloud deployment"],
  },
  {
    id: "design",
    label: "UI/UX Design",
    items: [
      "Figma",
      "Interface design",
      "User flows",
      "Wireframes",
      "Prototyping",
      "Design systems",
      "Design-to-code handoff",
    ],
  },
]

export const levels = ["Learning", "Working", "Proficient", "Advanced"] as const
export function skillProfile(name: string, count: number) {
  // TODO [CONFIRM] Start years require first-use evidence for each tool.
  const since: number | null = null
  const level = levels[count >= 3 ? 2 : count || ["TypeScript", "Java", "LangChain", "PostgreSQL"].includes(name) ? 1 : 0]
  return { name, count, since, level }
}
