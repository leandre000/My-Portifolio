"use client"

import type { ComponentProps } from "react"
import { MotionScene } from "./motion-scene"
import { Capabilities } from "./capabilities"
import { CommonQueries } from "./common-queries"
import { ContactSection } from "./contact-section"

export function HomeCapabilities() {
  return <MotionScene><Capabilities /></MotionScene>
}

export function HomeQueries(props: ComponentProps<typeof CommonQueries>) {
  return <MotionScene><CommonQueries {...props} /></MotionScene>
}

export function HomeContact(props: ComponentProps<typeof ContactSection>) {
  return <MotionScene><ContactSection {...props} /></MotionScene>
}
