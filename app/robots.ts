import { site } from "@/data/site"
import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/cv?", "/health", "/offline"] },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
