"use client"

import { ThemeProvider } from "next-themes"
import { useEffect, type ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const finish = (image: EventTarget | null) => {
      if (image instanceof HTMLImageElement && image.hasAttribute("data-image-reveal") && !image.dataset.deferredSrc) image.dataset.imageLoaded = "true"
    }
    const settle = (event: Event) => finish(event.target)
    document.addEventListener("load", settle, true)
    document.addEventListener("error", settle, true)
    document.querySelectorAll<HTMLImageElement>("img[data-image-reveal]").forEach(image => { if (image.complete) finish(image) })
    document.documentElement.dataset.imageReveal = "true"
    return () => {
      document.removeEventListener("load", settle, true)
      document.removeEventListener("error", settle, true)
      delete document.documentElement.dataset.imageReveal
    }
  }, [])
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </ThemeProvider>
  )
}
