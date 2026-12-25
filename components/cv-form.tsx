"use client"

import { useState, type ReactNode } from "react"

export function CvForm({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(false)
  const [notice, setNotice] = useState("")
  return <form method="post" action="/api/cv" className="mt-8 grid gap-5" aria-busy={pending}
    onSubmit={async event => {
      event.preventDefault()
      if (pending) return
      const form = event.currentTarget
      const body = new URLSearchParams()
      new FormData(form).forEach((value, name) => body.set(name, String(value)))
      setPending(true)
      setNotice("Sending your request…")
      try {
        const response = await fetch(form.action, { method: "POST", body, signal: AbortSignal.timeout(20000) })
        if (response.ok) form.reset()
        setNotice(response.ok ? "Request received. Check your email if approved." :
          response.status === 429 ? "Please try again in an hour." : "Could not submit. Check the form or email Shema directly.")
      } catch {
        setNotice("Unable to confirm delivery. Check your connection and try again.")
      } finally { setPending(false) }
    }}>
    {children}
    <button disabled={pending} className="action-pill justify-center bg-brand text-canvas">{pending ? "Sending…" : "Request CV"}</button>
    <p role="status" className="min-h-12">{notice}</p>
  </form>
}
