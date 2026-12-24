import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Curriculum vitae of Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ kicker: "Curriculum vitae", title: "Shema Leandre", body: "Request a private copy of my CV." })
}
