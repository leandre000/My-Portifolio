import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Interface design by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ kicker: "Portfolio", title: "Interface design", body: "Public product screenshots and web and mobile design concepts." })
}
