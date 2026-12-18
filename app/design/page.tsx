import { DesignGallery } from "@/components/design-gallery"
import { StructuredData } from "@/components/structured-data"
import { visibleDesigns } from "@/data/design"
import { site } from "@/data/site"
import { breadcrumbs, portfolioMetadata } from "@/lib/portfolio-metadata"

export const metadata = portfolioMetadata("Design portfolio", "Explore six original web, mobile, and graphic design mockups by Shema Leandre, from Move It and The Eye to HR Pro.", "/design", "/design/opengraph-image")

export default function DesignPage() {
  return <>
    <StructuredData entries={[breadcrumbs("Design portfolio", "/design"), {
      "@type": "ItemList",
      itemListElement: visibleDesigns.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: item.title, url: `${site.url}/design/${item.slug}`,
      })),
    }]} />
    <DesignGallery designs={visibleDesigns} />
  </>
}
