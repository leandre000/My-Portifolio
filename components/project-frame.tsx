import Image from "next/image"
import type { Shot } from "@/data/projects"

export function ProjectFrame({ shot, mobile, title, priority = false, framed = true, sizes = "(min-width: 1024px) 70vw, 100vw" }: {
  shot: Shot; mobile?: Shot; title: string; priority?: boolean; framed?: boolean; sizes?: string
}) {
  if (!shot.src) return <div className="grid min-h-44 place-items-center rounded-2xl border border-line bg-canvas px-6 py-10 text-center">
    <span className="text-2xl font-semibold tracking-tight">{title}</span>
  </div>
  const width = shot.width ?? 1280
  const height = shot.height ?? 800
  const type = shot.kind ?? mobile?.kind
  return <div className={framed ? "overflow-hidden rounded-2xl border border-line bg-canvas shadow-lg" : "overflow-hidden rounded-2xl bg-canvas"}>
    {framed && <div className="flex h-7 items-center gap-1.5 border-b border-line px-3" aria-hidden><i className="size-1.5 rounded-full bg-mute/60" /><i className="size-1.5 rounded-full bg-mute/40" /><i className="size-1.5 rounded-full bg-mute/25" /></div>}
    <div className="relative">
      {type && <span className="absolute left-3 top-3 z-10 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink">Preview</span>}
      <Image
        src={shot.src} alt={shot.alt} width={width} height={height} sizes={sizes} quality={82} priority={priority && !mobile?.src}
        placeholder={shot.blur ? "blur" : "empty"} blurDataURL={shot.blur}
        className={"h-auto w-full object-contain " + (mobile?.src ? "hidden sm:block" : "block")}
      />
      {mobile?.src && <div className="mx-auto my-3 w-[min(82%,15rem)] overflow-hidden rounded-[19px] border-4 border-ink/80 bg-canvas sm:hidden">
        <Image src={mobile.src} alt={mobile.alt} width={mobile.width ?? 390} height={mobile.height ?? 844}
          placeholder={mobile.blur ? "blur" : "empty"} blurDataURL={mobile.blur} sizes="(max-width: 360px) 58vw, (max-width: 639px) 232px, 1px"
          className="h-auto w-full object-contain" />
      </div>}
    </div>
    {type && <span className="block border-t border-line px-3 py-2 font-mono text-xs text-mute">
      {type === "concept-visual" ? "Concept visual" : "Interface preview"}
    </span>}
  </div>
}
