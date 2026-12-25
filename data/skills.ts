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
    label: "Full-stack and Backend",
    items: [
      "Spring Boot",
      "Django",
      "Node.js",
      "REST API design",
      "Authentication",
      "Authorisation", "System design", "Testing",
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
      "Prompt design", "Model evaluation", "Safe AI deployment",
      "Machine learning",
      "Computer vision (ArcFace ONNX, MediaPipe)",
    ],
  },
  {
    id: "web3",
    label: "Web3",
    items: ["Web3 fundamentals"],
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
    items: ["Linux", "Git and GitHub", "Docker", "CI/CD", "Vercel", "Render", "Cloud deployment", "Security basics"],
  },
  {
    id: "design",
    label: "UI/UX Design",
    items: [
      "Figma",
      "Interface design", "User research basics", "Accessibility",
      "User flows",
      "Wireframes",
      "Prototyping",
      "Design systems",
      "Design-to-code handoff",
    ],
  },
  {
    id: "finance",
    label: "Finance and Markets",
    items: ["Forex pairs and sessions", "Leverage and risk management", "Fundamental and technical analysis", "Charts and economic indicators", "Position sizing"],
  },
]

export const financeNote = "For education and analysis only. Not financial advice, and no trading performance is claimed."

export const levels = ["Learning", "Working", "Proficient", "Advanced"] as const
// Earliest verified public examples, not an inferred career start date.
// leandre000/React_crud_operations-with-backend@36cc52235, Network_research@f452e5ba1,
// Springboot-course@7812640db, AutomaticGateDemoKit@caccc932b and My-Portifolio@2f6d6c264.
const evidence: Partial<Record<string, number>> = {
  JavaScript: 2024, "Node.js": 2024, Python: 2024, Java: 2024, "Spring Boot": 2024,
  TypeScript: 2025, React: 2025, "Next.js": 2025, "Tailwind CSS": 2025,
  "Framer Motion": 2025, "C++": 2025, "Servo control": 2025, "Git and GitHub": 2024,
}

export function skillProfile(name: string, count: number) {
  const since = evidence[name] ?? null
  const working = since !== null || count > 0 || ["LangChain", "PostgreSQL"].includes(name)
  const level = levels[count >= 3 ? 2 : working ? 1 : 0]
  return { name, count, since, level }
}
