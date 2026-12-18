import { DesignGallery } from "@/components/design-gallery"
import { designs } from "@/data/design"
import { designShots } from "@/data/design-shots"
import { portfolioMetadata } from "@/lib/portfolio-metadata"

export const metadata = portfolioMetadata("Design", "Explore Shema Leandre’s web and mobile interface concepts, view the original HealthLink mockup, and request access to design files and prototypes.", "/design", "/design/opengraph-image")

export default function DesignPage() {
  return <DesignGallery cards={designs.map(({ slug, title, category, platform, description, tags }) => (
    { slug, title, category, platform, description, tags, cover: designShots(slug)[0] }
  ))} />
}
