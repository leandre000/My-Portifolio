"use client"

import Image from "next/image"

export function HeroPortrait() {
  return (
    <figure
      className="portrait-frame relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[28px] border border-brand/30 bg-surface shadow-xl md:mx-0 md:justify-self-end"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty("--portrait-x", ((event.clientX - box.left) / box.width - 0.5) * 12 + "px")
        event.currentTarget.style.setProperty("--portrait-y", ((event.clientY - box.top) / box.height - 0.5) * 12 + "px")
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--portrait-x")
        event.currentTarget.style.removeProperty("--portrait-y")
      }}
    >
      <Image src="/shema-leandre-hero.webp" alt="Shema Leandre in a black suit" width={880} height={1100} sizes="(min-width: 1100px) 420px, (min-width: 768px) 39vw, min(100vw - 40px, 420px)" priority className="portrait-image h-full w-full object-cover object-top" />
      <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/70 px-4 py-2 font-mono text-xs text-white">Shema Leandre · Kigali, RW</figcaption>
    </figure>
  )
}
