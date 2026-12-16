"use client"

import { m, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export function ProjectMedia({ slug, children }: { slug: string; children: ReactNode }) {
  const reduce = useReducedMotion()
  return <m.div layoutId={reduce ? undefined : `media-${slug}`} style={{ viewTransitionName: reduce ? undefined : "project-" + slug }}>{children}</m.div>
}
