import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Curriculum vitae of Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ kicker: "Curriculum vitae", title: "Shema Leandre", body: "Software engineering experience, education and technical skills." })
}
