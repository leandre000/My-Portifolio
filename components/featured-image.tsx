"use client"

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react"

export function FeaturedImage({ alt, src, srcSet, sizes, ...props }: ComponentPropsWithoutRef<"img"> & { alt: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const image = ref.current
    if (!image) return
    if (!("IntersectionObserver" in window)) {
      setNear(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setNear(true)
    }, { rootMargin: "350px 0px" })
    observer.observe(image)
    return () => observer.disconnect()
  }, [])

  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={alt} ref={ref} sizes={near ? sizes : undefined} srcSet={near ? srcSet : undefined}
    src={near ? src : undefined} data-deferred-src={near ? undefined : src} />
}
