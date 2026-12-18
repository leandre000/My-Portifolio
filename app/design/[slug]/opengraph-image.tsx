import { visibleDesigns } from "@/data/design"
import { ogContentType, ogImage, ogSize } from "@/lib/og"
import { notFound } from "next/navigation"

export const alt = "Design by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const design = visibleDesigns.find(item => item.slug === slug)
  if (!design) notFound()
  return ogImage({ kicker: design.platform + " · " + design.category, title: design.title, body: design.description })
}
