import { ogContentType, ogImage, ogSize } from "@/lib/og"
import { join } from "node:path"
import sharp from "sharp"
import { site } from "@/data/site"

export const alt = "Shema Leandre, software engineer in Kigali"
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  const portrait = await sharp(join(process.cwd(), "public", site.portrait.slice(1))).png().toBuffer()
  return ogImage({
    kicker: "Kigali  /  Open to work",
    title: "Shema Leandre",
    body: "Backend systems, full-stack products and AI features.",
    portrait: `data:image/png;base64,${portrait.toString("base64")}`,
  })
}
