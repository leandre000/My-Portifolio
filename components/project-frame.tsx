import React from "react"
import Image, { getImageProps, type ImageProps } from "next/image"
import type { Shot } from "@/data/projects"
import { DesignArtwork } from "./design-artwork"

function FrameImage({ staticFrame, defer, blur, ...props }: ImageProps & { staticFrame: boolean; defer: boolean; blur?: string }) {
  if (staticFrame) {
    const { props: image } = getImageProps({ ...props, quality: 75 })
    const background = blur ? `center / cover no-repeat url(${blur})` : undefined
    if (!defer) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img {...image} alt={props.alt} data-image-reveal="" style={{ background }} />
    }
    const style = {
      aspectRatio: `${image.width} / ${image.height}`,
      background,
    }
    const { src, srcSet, sizes, ...placeholder } = image
    // Avoid advertising upscaled variants for the small featured frames.
    const widths = Number(image.width) <= 800 ? [384, 640, 750] : [640, 828, 1200, 1920]
    const candidates = srcSet?.split(", ").filter(item => widths.some(w => item.endsWith(" " + w + "w"))).join(", ")
    // eslint-disable-next-line @next/next/no-img-element
    return <><img {...placeholder} alt={props.alt} {...{ fetchpriority: "low" }} data-image-reveal="" style={style}
      data-deferred-src={src} data-deferred-srcset={candidates || srcSet} data-deferred-sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <noscript><img className={image.className} width={image.width} height={image.height} loading="lazy" src={typeof props.src === "string" ? props.src : src} alt="" /></noscript>
    </>
  }
  return <Image {...props} alt={props.alt} data-image-reveal="" placeholder={blur ? "blur" : "empty"} blurDataURL={blur} />
}

export function ProjectFrame({ shot, mobile, title, priority = false, framed = true, staticFrame = false, defer = false, sizes = "(min-width: 1024px) 70vw, 100vw" }: {
  shot: Shot; mobile?: Shot; title: string; priority?: boolean; framed?: boolean; staticFrame?: boolean; defer?: boolean; sizes?: string
}) {
  if (shot.artwork) return <DesignArtwork shot={shot} sizes={sizes} />
  if (!shot.src) return <div className="grid min-h-44 place-items-center rounded-2xl border border-line bg-canvas px-6 py-10 text-center">
    <span className="text-2xl font-semibold tracking-tight">{title}</span>
  </div>
  const width = shot.width ?? 1280
  const height = shot.height ?? 800
  const type = shot.kind ?? mobile?.kind
  return <div className={framed ? "overflow-hidden rounded-2xl border border-line bg-canvas shadow-lg" : "overflow-hidden rounded-2xl bg-canvas"}>
    {framed && <div className="flex h-7 items-center gap-1.5 border-b border-line px-3" aria-hidden><i className="size-1.5 rounded-full bg-mute/60" /><i className="size-1.5 rounded-full bg-mute/40" /><i className="size-1.5 rounded-full bg-mute/25" /></div>}
    <div className="image-skeleton relative">
      {type && <span className="absolute left-3 top-3 z-10 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink">Preview</span>}
      <FrameImage staticFrame={staticFrame} defer={defer}
        src={shot.src} alt={shot.alt} width={width} height={height} sizes={sizes} quality={82} priority={priority && !mobile?.src}
        blur={shot.blur}
        className={"h-auto w-full object-contain " + (mobile?.src ? "hidden sm:block" : "block")}
      />
      {mobile?.src && <div className="image-skeleton relative mx-auto my-3 w-[min(82%,15rem)] overflow-hidden rounded-[19px] border-4 border-ink/80 bg-canvas sm:hidden">
        <FrameImage staticFrame={staticFrame} defer={defer} src={mobile.src} alt={mobile.alt} width={mobile.width ?? 390} height={mobile.height ?? 844}
          blur={mobile.blur} sizes="(max-width: 360px) 58vw, (max-width: 639px) 232px, 1px"
          className="h-auto w-full object-contain" />
      </div>}
    </div>
    {type && <span className="block border-t border-line px-3 py-2 font-mono text-xs text-mute">
      {type === "concept-visual" ? "Concept visual" : type === "illustrative-preview" ? "Illustrative preview" : "Interface preview"}
    </span>}
  </div>
}
