import { DesignGallery } from "@/components/design-gallery"
import { MotionScene } from "@/components/motion-scene"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Design",
  description: "Interface designs by Shema Leandre. Full files and prototypes are available on request.",
  alternates: { canonical: "/design" },
}

export default function DesignPage() {
  return <MotionScene><DesignGallery /></MotionScene>
}
