import { getProject } from "@/data/projects"
import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "Case study"
export const size = ogSize
export const contentType = ogContentType

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  return ogImage({
    kicker: project?.label || project?.filters[0] || "Work",
    title: project?.title || "Work",
    body: project?.oneLiner || "Case study by Shema Leandre.",
  })
}
