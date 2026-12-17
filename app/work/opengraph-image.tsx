import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Software engineering case studies by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ kicker: "Portfolio", title: "Software engineering case studies", body: "Backend systems, full-stack products and AI." })
}
