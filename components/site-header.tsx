"use client"

import { site } from "@/data/site"
import { cn } from "@/lib/utils"
import { m, useReducedMotion } from "framer-motion"
import { Menu, Moon, Sun, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"

const links = [
  { href: "/#work", label: "Work", id: "work" },
  { href: "/design", label: "Design", id: "design" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#contact", label: "Contact", id: "contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const { resolvedTheme, setTheme } = useTheme()
  const [section, setSection] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const dialog = menu.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open && dialog?.open) dialog.close()

    const desktop = window.matchMedia("(min-width: 768px)")
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [open])

  useEffect(() => {
    if (pathname !== "/") return

    const nodes = ["work", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setSection(visible[0].target.id)
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 },
    )

    const start = () => nodes.forEach((node) => observer.observe(node))
    if (window.location.hash || window.scrollY > 0) start()
    else window.addEventListener("scroll", start, { once: true, passive: true })

    return () => {
      window.removeEventListener("scroll", start)
      observer.disconnect()
    }
  }, [pathname])

  function active(id: string) {
    if (id === "design") return pathname.startsWith("/design")
    if (pathname.startsWith("/work") && id === "work") return true
    if (pathname === "/") return section === id
    return false
  }

  const dark = resolvedTheme === "dark"

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas theme-surface">
      <div className="relative z-50 mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 bg-canvas px-5 sm:px-8">
        <Link prefetch={false} href="/" className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight">
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = active(link.id)
            return (
              <Link
                key={link.id}
                prefetch={false}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className="relative inline-flex h-11 items-center px-3 text-sm text-mute hover:text-ink"
              >
                {link.label}
                {isActive &&
                  (reduce ? (
                    <span className="absolute inset-x-3 bottom-2 h-px bg-brand" />
                  ) : (
                    <m.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 bottom-2 h-px bg-brand"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    />
                  ))}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line"
            aria-label={mounted && dark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(dark ? "light" : "dark")}
          >
            {mounted && dark ? <Sun strokeWidth={1.5} size={18} /> : <Moon strokeWidth={1.5} size={18} />}
          </button>
          <Link
            prefetch={false}
            href="/cv"
            className="hidden h-11 items-center border border-line px-4 font-mono text-xs tracking-wide md:inline-flex"
          >
            CV
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X strokeWidth={1.5} size={18} /> : <Menu strokeWidth={1.5} size={18} />}
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        id="mobile-menu"
        aria-label="Mobile menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-6 text-ink md:hidden"
        onClose={() => setOpen(false)}
      >
        <div className="flex justify-end">
          <button type="button" autoFocus aria-label="Close menu" onClick={() => setOpen(false)}
            className="inline-flex size-11 items-center justify-center border border-line">
            <X strokeWidth={1.5} size={18} aria-hidden />
          </button>
        </div>
        {open && <nav aria-label="Mobile" className="mt-6 flex flex-col">
          {links.map((link, index) => (
            <m.div
              key={link.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: 0.05 * index }}
            >
              <Link
                prefetch={false}
                href={link.href}
                className={cn(
                  "flex h-14 items-center border-b border-line text-2xl tracking-tight",
                  active(link.id) ? "text-ink" : "text-mute",
                )}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </m.div>
          ))}
          <Link prefetch={false} href="/cv" className="mt-8 inline-flex h-11 items-center font-mono text-sm" onClick={() => setOpen(false)}>
            CV
          </Link>
        </nav>}
      </dialog>
    </header>
  )
}
