import { DesignGallery } from "@/components/design-gallery"
import { designs } from "@/data/design"
import { designShots } from "@/data/design-shots"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Design",
  description: "Interface designs by Shema Leandre. Full files and prototypes are available on request.",
  alternates: { canonical: "/design" },
}

export default function DesignPage() {
  return <DesignGallery cards={designs.map(design => ({ ...design, cover: designShots(design.slug)[0] }))} />
}
