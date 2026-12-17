export type ChatLink = { title: string; path: string }
export type ChatEvent =
  | { type: "text" | "replace"; text: string }
  | { type: "links"; links: ChatLink[] }

export const contactLink = { title: "Contact Shema", path: "/#contact" }
