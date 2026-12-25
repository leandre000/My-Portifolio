"use client"

import { site } from "@/data/site"
import { ArrowUp, Menu, Monitor, Moon, Sun, X } from "lucide-react"
import { Support } from "./support"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"
import { SocialLinks } from "./social-links"

const links = [
  { href: "/", label: "Home", id: "home" },
  { href: "/#work", label: "Projects", id: "work" },
  { href: "/design", label: "Design", id: "design" },
  { href: "/#contact", label: "Contact", id: "contact" },
]

export function SiteHeader() {
  const path = usePathname()
  const { theme, resolvedTheme, setTheme } = useTheme()
  useEffect(() => {
    if (resolvedTheme) document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => {
      meta.content = resolvedTheme === "dark" ? "#0B1F2A" : "#F7FAFB"
    })
  }, [resolvedTheme])
  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor
  const picker = <label className="icon-pill relative focus-within:ring-2">
    <ThemeIcon size={18} aria-hidden />
    <select aria-label="Colour theme" className="absolute inset-0 h-full w-full cursor-pointer opacity-0 text-base" value={theme ?? "system"}
      onChange={event => {
        const next = event.target.value
        if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(() => setTheme(next))
        else setTheme(next)
      }}>
      <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
    </select>
  </label>
  const menu = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const [section, setSection] = useState("home")
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [compact, setCompact] = useState(false)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    let previous = scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const top = scrollY
      setCompact(top > 48)
      if (top < 100 || Math.abs(top - previous) >= 8) {
        setHidden(top > 140 && top > previous)
        previous = top
      }
      if (path === "/") {
        const contact = document.getElementById("contact")
        const work = document.getElementById("work")
        setSection(contact && contact.getBoundingClientRect().top < innerHeight * 0.55 ? "contact" :
          work && work.getBoundingClientRect().top < innerHeight * 0.55 ? "work" : "home")
      }
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    const desktop = matchMedia("(min-width: 768px)")
    const onResize = () => { if (desktop.matches) menu.current?.close() }
    if (scrollY > 0) scroll()
    window.addEventListener("scroll", scroll, { passive: true })
    desktop.addEventListener("change", onResize)
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", scroll); desktop.removeEventListener("change", onResize) }
  }, [path])

  const active = path.startsWith("/work") ? "work" : path.startsWith("/design") ? "design" : path === "/" ? section : ""
  const shouldHide = hidden && !focused && !open
  useEffect(() => {
    const element = nav.current
    if (!element) return
    const selected = element.querySelector<HTMLElement>('[aria-current="page"]')
    if (!selected) {
      element.removeAttribute("data-indicator")
      return
    }
    const desktop = matchMedia("(min-width: 768px)")
    const position = () => {
      if (!desktop.matches) return
      element.style.setProperty("--nav-highlight-x", selected.offsetLeft + "px")
      element.style.setProperty("--nav-highlight-width", selected.offsetWidth + "px")
      element.setAttribute("data-indicator", "")
    }
    position()
    if (!("ResizeObserver" in window)) return
    const observer = new ResizeObserver(position)
    observer.observe(element)
    return () => observer.disconnect()
  }, [active])

  return (
    <header className="site-header sticky top-0 z-50 px-4 sm:px-6">
      <div data-hidden={shouldHide} data-compact={compact}
        className="nav-pill mx-auto flex max-w-[1120px] items-center justify-between gap-2 rounded-full border border-line px-2 py-1.5"
        onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
        style={{ pointerEvents: shouldHide ? "none" : undefined }}>
        <Link href="/" aria-label="Shema Leandre home" prefetch={false} className="flex min-h-11 min-w-11 items-center gap-2 rounded-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/shema-leandre-avatar.webp" alt="" width={38} height={38} decoding="async" className="rounded-full" />
          <span className="hidden text-sm font-semibold md:inline">Shema Leandre</span>
        </Link>
        <nav ref={nav} aria-label="Primary" className="nav-links relative isolate hidden gap-1 md:flex">
          {links.map(link => <Link key={link.id} href={link.href} prefetch={false} aria-current={active === link.id ? "page" : undefined} className="relative isolate flex min-h-11 items-center rounded-full px-4 text-sm text-mute hover:text-ink aria-current:text-ink">
            {link.label}
          </Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          {picker}
          <Link href="/cv" prefetch={false} className="action-pill !px-3 border border-line bg-surface text-sm">CV</Link>
          <button type="button" aria-label="Go to top" className="icon-pill" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowUp size={18} aria-hidden /></button>
          <button ref={menuButton} type="button" className="icon-pill md:hidden" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded={open} onClick={() => { menu.current?.showModal(); setOpen(true) }}><Menu size={20} aria-hidden /></button>
        </div>
      </div>
      <dialog id="mobile-menu" ref={menu} aria-label="Mobile menu" className="mobile-menu fixed inset-0 m-0 max-h-none w-full max-w-none overflow-y-auto bg-canvas text-ink md:hidden" onClose={() => setOpen(false)}>
        <div className="flex justify-between"><span className="self-center font-semibold">{site.name}</span><button type="button" autoFocus aria-label="Close menu" className="icon-pill border border-line" onClick={() => { menu.current?.close(); menuButton.current?.focus() }}><X size={20} aria-hidden /></button></div>
        <nav className="my-8 flex flex-col" aria-label="Mobile">
          {links.map(link => <Link href={link.href} key={link.id} prefetch={false} onClick={() => menu.current?.close()} className="flex min-h-14 items-center border-b border-line text-2xl" aria-current={active === link.id ? "page" : undefined}>{link.label}</Link>)}
          <Support compact />
        </nav>
        <div className="mb-6 flex items-center gap-3">{picker} Colour theme</div><SocialLinks />
      </dialog>
    </header>
  )
}
