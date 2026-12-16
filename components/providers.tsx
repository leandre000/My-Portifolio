"use client"

import { LayoutGroup, LazyMotion } from "framer-motion"
import { ThemeProvider } from "next-themes"
import type { ReactNode } from "react"

async function loadMotion() {
  await new Promise<void>((resolve) => {
    const listeners = new AbortController()
    const enable = () => {
      listeners.abort()
      resolve()
    }
    const options = { passive: true, signal: listeners.signal }
    for (const event of ["pointermove", "pointerdown", "keydown", "scroll"]) {
      window.addEventListener(event, enable, options)
    }
  })
  return (await import("@/lib/motion-features")).default
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LazyMotion features={loadMotion} strict>
        <LayoutGroup>{children}</LayoutGroup>
      </LazyMotion>
    </ThemeProvider>
  )
}
