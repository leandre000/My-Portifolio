"use client"

import { Suspense, type ReactNode } from "react"

const sections = new WeakMap<HTMLElement, { ready: boolean; promise: Promise<void> }>()

function HydrateNearViewport({ id, children }: { id: string; children: ReactNode }) {
  if (typeof window !== "undefined" && "IntersectionObserver" in window) {
    const region = document.getElementById(id)
    if (region) {
      let section = sections.get(region)
      if (!section) {
        const state = { ready: false, promise: Promise.resolve() }
        state.promise = new Promise<void>((resolve) => {
          const events = new AbortController()
          const activate = () => {
            state.ready = true
            observer.disconnect()
            events.abort()
            resolve()
          }
          const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting || !region.isConnected) activate()
          }, { rootMargin: "80px 0px" })
          observer.observe(region)
          region.addEventListener("focusin", activate, { signal: events.signal })
          region.addEventListener("pointerdown", activate, { signal: events.signal, passive: true })
        })
        section = state
        sections.set(region, section)
      }
      if (!section.ready) throw section.promise
    }
  }
  return children
}

export function DeferredSection({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <HydrateNearViewport id={id}>{children}</HydrateNearViewport>
    </Suspense>
  )
}
