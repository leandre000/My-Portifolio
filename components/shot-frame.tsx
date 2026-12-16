import Image from "next/image"

export function ShotFrame({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 720px, 100vw",
  className = "",
}: {
  src: string | null
  alt: string
  priority?: boolean
  sizes?: string
  className?: string
}) {
  if (!src) {
    return (
      <div className={`flex aspect-[16/10] items-end border border-line bg-surface p-4 ${className}`}>
        <p className="font-mono text-[11px] leading-relaxed text-mute">
          Screenshot pending
          <span className="mt-1 block text-ink/80">{alt}</span>
        </p>
      </div>
    )
  }

  return (
    <div className={`relative aspect-[16/10] overflow-hidden border border-line bg-surface [content-visibility:auto] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain"
      />
    </div>
  )
}
