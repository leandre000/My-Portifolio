"use client"

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react"
import type { IndexProject } from "./project-index"
import type { ContactTargets } from "./contact-section"

const ProjectIndex = lazy(() => import("./home-motion-content").then(module => ({ default: module.HomeProjectIndex })))
const Capabilities = lazy(() => import("./home-motion-content").then(module => ({ default: module.HomeCapabilities })))
const CommonQueries = lazy(() => import("./home-motion-content").then(module => ({ default: module.HomeQueries })))
const Contact = lazy(() => import("./home-motion-content").then(module => ({ default: module.HomeContact })))

function OnceNear({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const element = box.current
    if (!element) return
    if (!("IntersectionObserver" in window)) {
      setReady(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setReady(true)
      observer.disconnect()
    }, { rootMargin: "550px 0px" })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={box} onFocusCapture={() => setReady(true)}>
    <Suspense fallback={fallback}>{ready ? children : fallback}</Suspense>
  </div>
}

export function DeferredProjectIndex({ items, fallback }: { items: IndexProject[]; fallback: ReactNode }) {
  return <OnceNear fallback={fallback}><ProjectIndex items={items} /></OnceNear>
}

export function DeferredCapabilities({ fallback }: { fallback: ReactNode }) {
  return <OnceNear fallback={fallback}><Capabilities /></OnceNear>
}

export function DeferredQueries({ callUrl, fallback }: { callUrl?: string; fallback: ReactNode }) {
  return <OnceNear fallback={fallback}><CommonQueries callUrl={callUrl} /></OnceNear>
}

export function DeferredContact({ fallback, ...targets }: ContactTargets & { fallback: ReactNode }) {
  return <OnceNear fallback={fallback}><Contact {...targets} /></OnceNear>
}
