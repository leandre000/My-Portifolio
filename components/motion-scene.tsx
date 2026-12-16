"use client"

import { LayoutGroup, LazyMotion } from "framer-motion"
import type { ReactNode } from "react"

const loadMotion = () => import("@/lib/motion-features").then(module => module.default)

export function MotionScene({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadMotion} strict><LayoutGroup>{children}</LayoutGroup></LazyMotion>
}
