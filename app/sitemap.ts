import { previewArchives, projects } from "@/data/projects"
import { site } from "@/data/site"
import { visibleDesigns } from "@/data/design"
import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const staticRoutes = ["", "/work", "/design", "/cv", "/certifications"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
  }))

  const caseStudies = projects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    lastModified,
  }))

  const archive = previewArchives().map(({ slug }) => ({ url: `${site.url}/work/archive/${slug}`, lastModified }))
  const designRoutes = visibleDesigns.map(({ slug }) => ({ url: `${site.url}/design/${slug}`, lastModified }))
  return [...staticRoutes, ...caseStudies, ...archive, ...designRoutes]
}
