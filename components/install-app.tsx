"use client"

import { useEffect, useState } from "react"
import { Download, Share } from "lucide-react"

type InstallEvent = Event & { prompt(): Promise<void>; userChoice: Promise<{ outcome: string }> }

export function InstallApp() {
  const [event, setEvent] = useState<InstallEvent>()
  const [ios, setIos] = useState(false)
  const [update, setUpdate] = useState<ServiceWorker>()
  const [hint, setHint] = useState(false)
  useEffect(() => {
    const standalone = matchMedia("(display-mode: standalone)")
    const installed = () => { setEvent(undefined); setIos(false); setHint(false) }
    const ready = (e: Event) => {
      if (standalone.matches) return
      e.preventDefault()
      setEvent(e as InstallEvent)
    }
    if (!standalone.matches && !(navigator as Navigator & {standalone?:boolean}).standalone) {
      setIos(/iPhone|iPad|iPod/.test(navigator.userAgent) && !/CriOS|FxiOS/.test(navigator.userAgent))
    }
    window.addEventListener("beforeinstallprompt", ready)
    window.addEventListener("appinstalled", installed)
    let active = true
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").then(reg => {
        if (active && reg.waiting) setUpdate(reg.waiting)
        reg.onupdatefound = () => {
          const worker = reg.installing
          if (worker) worker.onstatechange = () => {
            if (active && worker.state === "installed" && navigator.serviceWorker.controller) setUpdate(worker)
          }
        }
      }).catch(() => undefined)
    }
    return () => {
      active = false
      window.removeEventListener("beforeinstallprompt", ready)
      window.removeEventListener("appinstalled", installed)
    }
  }, [])
  useEffect(() => {
    if (!event) return
    const engage = () => {
      try {
        if (scrollY < innerHeight * 2 || localStorage.getItem("install-hint")) return
        localStorage.setItem("install-hint", "seen")
        setHint(true)
        window.removeEventListener("scroll", engage)
      } catch { /* Storage is optional. */ }
    }
    window.addEventListener("scroll", engage, { passive: true })
    return () => window.removeEventListener("scroll", engage)
  }, [event])
  return <>
    {event && <button className="action-pill border border-line" onClick={async () => {
      setHint(false)
      setEvent(undefined)
      await event.prompt()
      await event.userChoice
    }}><Download size={16} aria-hidden />Install app</button>}
    {event && hint && <span role="status" className="text-sm">Save for offline reading. <button className="action-pill underline" onClick={() => setHint(false)}>Dismiss</button></span>}
    {ios && <span className="flex items-center gap-2 text-sm"><Share size={16} aria-hidden />Share, then Add to Home Screen</span>}
    {update && <button className="action-pill fixed bottom-4 left-4 z-50 border border-line bg-surface text-ink" onClick={() => {
      navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true })
      update.postMessage("SKIP_WAITING")
    }}>Update available, refresh</button>}
  </>
}
