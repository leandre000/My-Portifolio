"use client"

import dynamic from "next/dynamic"
import { MessageCircle, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { site } from "@/data/site"

const ChatPanel = dynamic(() => import("./chat-panel").then(module => module.ChatPanel), {
  ssr: false,
  loading: () => <div className="p-4" role="status"><span className="sr-only">Loading chat</span><div className="skeleton h-12 w-3/4 rounded-2xl" /></div>,
})

export function ChatLauncher() {
  const button = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [opened, setOpened] = useState(false)
  const [started, setStarted] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const contact = document.querySelector('form[action="/api/cv"]') ?? document.querySelector("#contact")?.parentElement
    if (!contact || !("IntersectionObserver" in window)) {
      setContactVisible(false)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      setContactVisible(entry.isIntersecting)
      if (entry.isIntersecting) dialog.current?.close()
    })
    observer.observe(contact)
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!opened) return
    const viewport = window.visualViewport
    const panel = dialog.current
    const position = () => {
      if (!viewport || !panel) return
      panel.style.setProperty("--chat-height", viewport.height + "px")
      panel.style.setProperty("--chat-offset", Math.max(0, innerHeight - viewport.height - viewport.offsetTop) + "px")
    }
    position()
    viewport?.addEventListener("resize", position)
    viewport?.addEventListener("scroll", position)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector("dialog:modal")) return
      event.preventDefault()
      dialog.current?.close()
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      window.removeEventListener("keydown", closeOnEscape)
      viewport?.removeEventListener("resize", position)
      viewport?.removeEventListener("scroll", position)
    }
  }, [opened])

  function open() {
    setStarted(true)
    setOpened(true)
    if (matchMedia("(max-width: 639px), (hover: none) and (max-height: 500px)").matches) dialog.current?.showModal()
    else dialog.current?.show()
    closeButton.current?.focus()
  }

  return <>
    <button type="button" ref={button} hidden={contactVisible} aria-haspopup="dialog" aria-controls="portfolio-chat"
      aria-expanded={opened} onClick={open} className="portfolio-chat-trigger action-pill fixed bottom-4 right-4 z-40 border border-line bg-surface text-ink shadow-xl">
      <MessageCircle size={18} aria-hidden /> Ask about Shema
    </button>
    <dialog ref={dialog} id="portfolio-chat" aria-labelledby="portfolio-chat-title" aria-describedby="portfolio-chat-description"
      className="portfolio-chat fixed inset-auto bottom-4 right-4 z-40 m-0 max-w-none overflow-hidden rounded-[24px] border border-line bg-surface text-ink shadow-2xl"
      onClose={() => { setOpened(false); if (!button.current?.hidden) button.current?.focus({ preventScroll: true }) }}>
      <div className="border-b border-line px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="portfolio-chat-title" className="font-semibold">Ask about Shema</h2>
          <button ref={closeButton} className="icon-pill border border-line" type="button" aria-label="Close chat" onClick={() => dialog.current?.close()}>
            <X size={18} aria-hidden />
          </button>
        </div>
        <p id="portfolio-chat-description" className="text-xs leading-relaxed text-mute">AI assistant. Answers come only from my public portfolio.</p>
      </div>
      {started && <ChatPanel email={site.email} close={() => dialog.current?.close()} />}
    </dialog>
  </>
}
