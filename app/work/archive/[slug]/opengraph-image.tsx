import { previewArchives } from "@/data/projects"
import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Project archive by Shema Leandre"
export const size = ogSize
export const contentType = ogContentType

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = previewArchives().find(item => item.slug === slug)
  return ogImage({ kicker: "Project archive", title: project?.title ?? "Archive", body: project?.summary ?? "Interface previews from the portfolio." })
}
