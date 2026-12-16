export const faq = [
  {
    question: "What services do you offer?",
    answer: "Backend and API development, full-stack web apps, AI features and agents, mobile apps, UI/UX design, and embedded or IoT prototypes. I can take a product from idea to design to a deployed release.",
  },
  {
    question: "Do you design and code, or only one?",
    answer: "Both. I design the interface and build it, which keeps the result consistent and removes handoff gaps. I can also work to an existing design or only on the backend.",
  },
  {
    // TODO [CONFIRM]: remote and on-site working arrangements.
    question: "Can you work remotely?",
    answer: "Yes. I am based in Kigali, Rwanda, and work with teams over email, video calls and shared task boards. I am also open to on-site roles.",
  },
  {
    // TODO [CONFIRM]: project timing and update cadence.
    question: "How long does a project take?",
    answer: "It depends on scope. A focused landing page or small tool can take days. A full product with accounts, payments and an admin area can take weeks. After a short call I give a realistic timeline and update you as work progresses.",
  },
  {
    question: "Do you build AI features?",
    answer: "Yes. I build LLM-powered assistants, argument-checking and coaching flows, document analysis, computer vision, and agent workflows with tools like LangChain. I keep the AI's role clear and testable, and explain where it is unreliable.",
  },
  {
    question: "Will it work on mobile?",
    answer: "Yes. I build mobile-first and test on small screens. I can also build native-style mobile apps with React Native or SwiftUI.",
  },
  {
    question: "Can you connect third-party tools?",
    answer: "Yes. I can integrate payments, email services such as Resend, SMS or USSD, maps, analytics and authentication providers. I pick well-supported options and keep the integration code isolated and documented.",
  },
  {
    // TODO [CONFIRM]: review cycles and how scope changes are agreed.
    question: "How do you handle changes and revisions?",
    answer: "You review work in short cycles. I collect feedback, make the changes and agree what is in or out of scope before each round.",
  },
  {
    // TODO [CONFIRM]: scope of ongoing maintenance.
    question: "Do you offer maintenance after launch?",
    answer: "Yes. I can handle bug fixes, updates, monitoring and small improvements after release.",
  },
  {
    // TODO [CONFIRM]: replace with approved deposit and milestone terms.
    question: "What are your payment terms?",
    answer: "Terms are agreed in writing before work starts and depend on scope, usually with a deposit and milestone payments.",
  },
  {
    question: "Are you open to full-time roles?",
    answer: "Yes. I am open to software engineering roles across backend, full-stack and AI, remote or on-site, as well as contract work.",
  },
  {
    question: "Can I see your UI/UX work?",
    answer: "Yes. Figma files and prototype links are shared on request. Use the Request design links button or email me.",
  },
] as const

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}
