import { designs } from "@/data/design"
import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "UI/UX design by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const design = designs.find(item => item.slug === slug)
  return ogImage({ kicker: "UI/UX design", title: design?.title ?? "Design", body: design?.description ?? "Interface design by Shema Leandre." })
}
