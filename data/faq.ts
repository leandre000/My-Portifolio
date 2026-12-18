import { designAccessSubject, designPortfolio, designRequestHref } from "@/lib/contact-fields"

type Query = { question: string; answer: string; link?: { href: string; label: string } }

export const faq: readonly Query[] = [
  {
    question: "What services do you offer?",
    answer: "Backend and API development, full-stack web apps, AI features and agents, mobile apps, UI/UX design, and embedded or IoT prototypes. I can take a product from idea to design to a deployed release.",
  },
  {
    question: "Do you design and code, or only one?",
    answer: "Both. I can design the interface and build it, work from an existing design, or focus on the backend.",
  },
  {
    question: "Do you build AI features?",
    answer: "Yes. I build LLM assistants, argument-checking and coaching flows, document analysis, computer vision, and agentic workflows with LangChain. I define what the AI should do, test it, and explain its limits.",
  },
  {
    question: "Are you open to work, and can I see your UI/UX files?",
    answer: "I’m open to software engineering roles in backend, full-stack development, and AI, remotely or on-site. I’m also open to contract work. I share Figma files and prototypes on request.",
    link: { href: designRequestHref(designPortfolio.slug, designAccessSubject), label: "Request UI/UX design access" },
  },
]

export const faqJsonLd = {
  "@type": "FAQPage",
  mainEntity: faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}
