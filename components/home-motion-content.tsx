"use client"

import type { ComponentProps } from "react"
import { MotionScene } from "./motion-scene"
import { ProjectIndex } from "./project-index"
import { Capabilities } from "./capabilities"
import { CommonQueries } from "./common-queries"
import { ContactSection } from "./contact-section"

export function HomeProjectIndex(props: ComponentProps<typeof ProjectIndex>) {
  return <MotionScene><ProjectIndex {...props} /></MotionScene>
}

export function HomeCapabilities() {
  return <MotionScene><Capabilities /></MotionScene>
}

export function HomeQueries(props: ComponentProps<typeof CommonQueries>) {
  return <MotionScene><CommonQueries {...props} /></MotionScene>
}

export function HomeContact(props: ComponentProps<typeof ContactSection>) {
  return <MotionScene><ContactSection {...props} /></MotionScene>
}
