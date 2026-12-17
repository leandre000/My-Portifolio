import { WorkIndex } from "@/components/work-index"
import { MotionScene } from "@/components/motion-scene"
import { portfolioMetadata } from "@/lib/portfolio-metadata"

export const metadata = portfolioMetadata("Work", "Explore Shema Leandre’s software engineering case studies and shorter builds across backend systems, full-stack development, healthcare and AI.", "/work", "/work/opengraph-image")

export default function WorkPage() {
  return <MotionScene><WorkIndex /></MotionScene>
}
