"use client"

import { useEffect } from "react"

export function FeaturedImages() {
  useEffect(() => {
    const images = document.querySelectorAll<HTMLImageElement>(".featured-stage img[data-deferred-src]")
    const reveal = (image: HTMLImageElement) => {
      const { deferredSrc, deferredSrcset, deferredSizes } = image.dataset
      if (!deferredSrc) return
      if (deferredSizes) image.sizes = deferredSizes
      if (deferredSrcset) image.srcset = deferredSrcset
      image.src = deferredSrc
      delete image.dataset.deferredSrc
      delete image.dataset.deferredSrcset
      delete image.dataset.deferredSizes
    }
    if (!("IntersectionObserver" in window)) {
      images.forEach(reveal)
      return
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        reveal(entry.target as HTMLImageElement)
      }
    }, { rootMargin: "350px 0px" })
    images.forEach(image => observer.observe(image))
    return () => observer.disconnect()
  }, [])

  return null
}
