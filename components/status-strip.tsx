"use client"

import { useEffect, useRef, useState } from "react"

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Kigali", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
})

type Stat = { label: string; value: number; suffix?: string }

export function StatusStrip({ stats }: { stats: readonly Stat[] }) {
  const [time, setTime] = useState("")
  const [count, setCount] = useState<number[] | null>(null)
  const numbers = useRef<HTMLDListElement>(null)

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()))
    update()
    const tick = window.setInterval(update, 1000)
    return () => window.clearInterval(tick)
  }, [])

  useEffect(() => {
    if (!numbers.current || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const animate = (now: number) => {
        const progress = Math.min(1, (now - start) / 500)
        setCount(stats.map(({ value }) => Math.round(value * (1 - Math.pow(1 - progress, 3)))))
        if (progress < 1) frame = requestAnimationFrame(animate)
      }
      setCount(stats.map(() => 0))
      frame = requestAnimationFrame(animate)
    }, { threshold: 0.35 })
    observer.observe(numbers.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [stats])

  return (
    <div className="site-shell pb-14">
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink">
          <span className="status-dot size-2 rounded-full bg-brand" aria-hidden /> Available for work
        </span>
        <p className="flex items-center gap-2 font-mono text-xs text-mute">
          Kigali, Rwanda <span aria-hidden>/</span> <time className="min-w-[8ch] tabular-nums text-ink">{time}</time> CAT
        </p>
      </div>
      <dl ref={numbers} className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-4 mt-5">
        {stats.map(({ label, value, suffix = "" }, index) => <div key={label} className="flex flex-col-reverse bg-surface px-4 py-5 sm:px-6">
          <dt className="mt-2 font-mono text-xs text-mute">{label}</dt>
          <dd className="text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">
            <span aria-hidden>{String(count?.[index] ?? value) + ((count?.[index] ?? value) === value ? suffix : "")}</span>
            <span className="sr-only">{String(value) + suffix}</span>
          </dd>
        </div>)}
      </dl>
    </div>
  )
}
