import { WorkIndex } from "@/components/work-index"
import { MotionScene } from "@/components/motion-scene"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies and shorter builds by Shema Leandre, across AI, full-stack, healthcare and embedded work.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return <MotionScene><WorkIndex /></MotionScene>
}
