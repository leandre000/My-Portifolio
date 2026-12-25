import {
  SiCplusplus, SiDjango, SiDocker, SiEspressif, SiFigma, SiFramer, SiGit, SiGithub,
  SiJavascript, SiLangchain, SiLinux, SiMediapipe, SiMqtt, SiMysql, SiNextdotjs,
  SiNodedotjs, SiOpenjdk, SiPostgresql, SiPython, SiReact, SiRender, SiSpringboot,
  SiSupabase, SiSwift, SiTailwindcss, SiTypescript, SiVercel,
} from "@icons-pack/react-simple-icons"
import {
  Activity, Blocks, Bot, Brain, Braces, Cable, Cloud, Code2, Coins, Gauge,
  Cpu, Database, Fingerprint, GitBranch, GitPullRequest, Layers, Layout, Network,
  PenTool, Radar, Server, Smartphone, Wallet, Workflow,
} from "lucide-react"
import type { ElementType } from "react"

export const groupIcons: Record<string, ElementType> = {
  finance: Activity, languages: Code2, backend: Server, frontend: Smartphone, ai: Brain, web3: Coins,
  data: Database, embedded: Cpu, devops: Cloud, design: PenTool,
}

export const skillIcons: Record<string, ElementType> = {
  Java: SiOpenjdk, Python: SiPython, JavaScript: SiJavascript, TypeScript: SiTypescript,
  "C++": SiCplusplus, Swift: SiSwift, "Spring Boot": SiSpringboot, Django: SiDjango,
  "Node.js": SiNodedotjs, "REST API design": Cable, Authentication: Fingerprint, "Modular architecture": Blocks,
  React: SiReact, "Next.js": SiNextdotjs, "React Native": SiReact, SwiftUI: SiSwift,
  "Framer Motion": SiFramer, "Tailwind CSS": SiTailwindcss, "LLM applications": Bot,
  LangChain: SiLangchain, "Agentic AI workflows": Workflow, "Prompt design": Braces, "Machine learning": Brain,
  "Computer vision (ArcFace ONNX, MediaPipe)": SiMediapipe, "Web3 fundamentals": Coins,
  "Wallet-based flows": Wallet, "dApp concepts": Network, PostgreSQL: SiPostgresql, MySQL: SiMysql,
  Supabase: SiSupabase, "Schema design": Database, "Data structures and algorithms": GitBranch,
  ESP32: SiEspressif, MQTT: SiMqtt, Sensors: Radar, "Servo control": Gauge, "Real-time systems": Activity,
  Linux: SiLinux, "Git and GitHub": SiGit, Docker: SiDocker, "CI/CD": GitPullRequest,
  Vercel: SiVercel, Render: SiRender, "Cloud deployment": Cloud, Figma: SiFigma,
  "Interface design": Layout, "User flows": Workflow, Wireframes: Layers, Prototyping: PenTool,
  "Design systems": Blocks, "Design-to-code handoff": Code2,
}

export function GitAndGitHubIcons() {
  return <><SiGit aria-hidden size={20} /><SiGithub aria-hidden size={20} /></>
}
