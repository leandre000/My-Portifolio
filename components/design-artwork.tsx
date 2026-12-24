import Image from "next/image"
import type { Shot } from "@/data/projects"

export function DesignArtwork({ shot, sizes }: { shot: Shot; sizes: string }) {
  if (!shot.src || !shot.artwork || !shot.width || !shot.height) return null

  return <picture className="design-artwork relative mx-auto block w-full"
    style={{ "--natural-height": shot.height + "px", maxWidth: shot.width, aspectRatio: `${shot.width} / ${shot.height}`,
      background: shot.artwork.tint ? `color-mix(in srgb, ${shot.artwork.tint} 12%, var(--surface))` : undefined } as React.CSSProperties}>
    <source type="image/avif" srcSet={shot.artwork.avif} sizes={sizes} />
    <source type="image/webp" srcSet={shot.artwork.webp} sizes={sizes} />
    <Image unoptimized src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} decoding="async" loading="lazy"
      data-image-reveal="" className="block h-auto w-full object-contain" />
    {shot.blur && <span aria-hidden className="design-artwork-blur pointer-events-none absolute inset-0"
      style={{ backgroundImage: `url(${shot.blur})` }} />}
  </picture>
}
