"use client"

import { useEffect, useRef } from "react"

const sizes = "(min-width: 1100px) 420px, (min-width: 768px) 39vw, min(100vw - 40px, 420px)"
const portraitSources = [384, 600, 768, 880].map(width => `/portraits/shema-leandre-${width}.avif ${width}w`).join(", ")

export function HeroPortrait() {
  const frame = useRef(0)
  const bounds = useRef<DOMRect | null>(null)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return (
    <div className="portrait-stage mx-auto w-full max-w-[420px] md:mx-0 md:justify-self-end"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return
        const target = event.currentTarget
        const box = bounds.current ??= target.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        const y = (event.clientY - box.top) / box.height - 0.5
        cancelAnimationFrame(frame.current)
        frame.current = requestAnimationFrame(() => {
          target.style.setProperty("--portrait-tilt-x", -y * 9 + "deg")
          target.style.setProperty("--portrait-tilt-y", x * 11 + "deg")
          target.style.setProperty("--portrait-x", x * 9 + "px")
          target.style.setProperty("--portrait-y", y * 9 + "px")
        })
      }}
      onPointerLeave={(event) => {
        cancelAnimationFrame(frame.current)
        bounds.current = null
        for (const name of ["--portrait-tilt-x", "--portrait-tilt-y", "--portrait-x", "--portrait-y"]) {
          event.currentTarget.style.removeProperty(name)
        }
      }}
    >
      <link rel="preload" as="image" type="image/avif" imageSrcSet={portraitSources} imageSizes={sizes} fetchPriority="high" />
      <figure className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-[28px] border border-brand/30 bg-surface">
        <picture className="block h-full">
          <source type="image/avif" srcSet={portraitSources} sizes={sizes} />
          {/* The responsive AVIF candidates are encoded in advance and served directly from the CDN. */}
          <img src="/shema-leandre-hero.webp" alt="Shema Leandre in a black suit" width={880} height={1100} decoding="sync" fetchPriority="high"
            className="portrait-image h-full w-full object-cover object-top" />
        </picture>
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/70 px-4 py-2 font-mono text-xs text-white">Shema Leandre · Kigali, RW</figcaption>
      </figure>
    </div>
  )
}
