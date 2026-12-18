import type { Metadata } from "next"
import { site } from "@/data/site"

export function portfolioMetadata(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  const socialTitle = title + " | " + site.name
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en", title: socialTitle, description, url: path,
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  }
}

export function describeWork(primary: string, detail: string) {
  const summary = primary.length >= 120 ? primary : primary + " " + detail
  if (summary.length <= 155) return summary
  return summary.slice(0, 154).replace(/\s+\S*$/, "").replace(/[,;:.]+$/, "") + "…"
}

export function breadcrumbs(section: string, sectionPath: string, item?: string, path?: string) {
  const entries = [["Home", "/"], [section, sectionPath]]
  if (item && path) entries.push([item, path])
  return { "@type": "BreadcrumbList", itemListElement: entries.map(([name, url], index) => ({
    "@type": "ListItem", position: index + 1, name, item: new URL(url, site.url).href,
  })) }
}
