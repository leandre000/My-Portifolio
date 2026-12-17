import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Certifications and training by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ kicker: "Portfolio", title: "Certifications and training", body: "Public certificates with issuing organisations and PDF copies." })
}
