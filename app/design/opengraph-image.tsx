import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Design portfolio by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ kicker: "Shema Leandre", title: "Design portfolio", body: "Six original web, mobile, and graphic design mockups." })
}
