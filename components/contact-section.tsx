"use client"

import { SocialLinks } from "./social-links"
import { Reveal } from "@/components/reveal"
import { site } from "@/data/site"
import { contactSubjects, designPortfolio, isDesignSubject, type ContactSubject } from "@/lib/contact-fields"
import { contactSchema } from "@/lib/contact-schema"
import { m, useReducedMotion } from "framer-motion"
import { Check, Loader2, Mail, MapPin, Phone } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"

type Status = "idle" | "loading" | "success" | "error"
type FieldName = "name" | "email" | "subject" | "message"

type DesignTarget = { slug: string; title: string }
export type ContactTargets = { designTargets: DesignTarget[]; referenceTargets: DesignTarget[] }

export function ContactSection({ designTargets, referenceTargets }: ContactTargets) {
  const reduce = useReducedMotion()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState<ContactSubject>("Job opportunity")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [formError, setFormError] = useState("")
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const submitting = useRef(false)
  const confirmation = useRef<HTMLDivElement>(null)
  const [project, setProject] = useState("")
  const [referee, setReferee] = useState("")
  const design = isDesignSubject(subject) && (designTargets.find(item => item.slug === project)
    ?? (project === designPortfolio.slug ? designPortfolio : undefined))
  const reference = subject === "References" && referenceTargets.find(item => item.slug === referee)

  useEffect(() => {
    if (status === "success") confirmation.current?.focus()
  }, [status])

  useEffect(() => {
    const viewport = window.visualViewport
    const keepFieldVisible = () => {
      const field = document.activeElement
      if (!(field instanceof HTMLElement) || !field.matches("#contact .contact-field") || !viewport) return
      const box = field.getBoundingClientRect()
      if (box.bottom > viewport.offsetTop + viewport.height - 16 || box.top < viewport.offsetTop + 80) {
        field.scrollIntoView({ block: "center", behavior: "instant" })
      }
    }
    viewport?.addEventListener("resize", keepFieldVisible)
    return () => viewport?.removeEventListener("resize", keepFieldVisible)
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    setFormError("")
    const payload = { name, email, subject, message, website, project: design ? design.slug : undefined,
      referee: reference ? reference.slug : undefined }
    const validation = contactSchema.safeParse(payload)
    if (!validation.success) {
      const next: Partial<Record<FieldName, string>> = {}
      for (const issue of validation.error.issues) {
        const key = issue.path[0]
        if (key === "name" || key === "email" || key === "subject" || key === "message") next[key] ??= issue.message
      }
      setErrors(next)
      const first = Object.keys(next)[0]
      if (first) (event.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus()
      else setFormError("Check the form and try again.")
      return
    }
    setErrors({})
    submitting.current = true
    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      })
      const body = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setStatus("error")
        setFormError(body?.error || "The message could not be sent. Email me directly and I will reply.")
        return
      }
      reset()
      setStatus("success")
    } catch {
      setStatus("error")
      setFormError("The message could not be sent. Check the connection and try again, or email me directly.")
    } finally {
      submitting.current = false
    }
  }

  function reset() {
    setName("")
    setEmail("")
    setSubject("Job opportunity")
    setMessage("")
    setWebsite("")
    setProject("")
    setReferee("")
    setFormError("")
    setErrors({})
    setStatus("idle")
  }

  return (
    <section id="contact" className="scroll-mt-16 border-t border-line below-fold">
      <Suspense fallback={null}><ContactPreset onSubject={setSubject} onProject={setProject} onReferee={setReferee} onMessage={setMessage} /></Suspense>
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Reveal>
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Let&apos;s build something.</h2>
          </div>
          <p className="max-w-xl leading-relaxed text-mute">
            Hiring, collaborating, or have a product to ship? I reply within two working days.
          </p>

          {status === "success" ? (
            <div ref={confirmation} tabIndex={-1} className="mt-10 border border-line bg-surface p-6" role="status">
              <m.div
                className="flex h-11 w-11 items-center justify-center border border-brand text-brand"
                initial={reduce ? { opacity: 0.65 } : { opacity: 0.65, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Check size={20} strokeWidth={1.5} aria-hidden />
              </m.div>
              <p className="mt-4 text-lg tracking-tight">Message sent.</p>
              <p className="mt-2 text-sm text-mute">I will reply within two working days.</p>
              <button type="button" className="mt-6 inline-flex h-11 items-center text-sm underline underline-offset-4" onClick={reset}>
                Send another
              </button>
            </div>
          ) : (
            <form className="mt-10 grid min-w-0 gap-5 sm:grid-cols-2" onSubmit={onSubmit} noValidate>
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label>
                  Website
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </label>
              </div>

              <Field label="Name" id="name" error={errors.name} half>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  autoCapitalize="words"
                  spellCheck={false}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Email" id="email" error={errors.email} half>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Subject" id="subject" error={errors.subject}>
                <select
                  id="subject"
                  name="subject"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value as ContactSubject)}
                  className={inputClass}
                >
                  {contactSubjects.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </Field>

              {design && <Field label="Project" id="design-project">
                <input id="design-project" name="project" readOnly value={design.title} className={inputClass} />
              </Field>}
              {reference && <Field label="Referee" id="reference-name">
                <input id="reference-name" name="referee" readOnly value={reference.title} className={inputClass} />
              </Field>}

              <Field label="Message" id="message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  minLength={10}
                  maxLength={3000}
                  enterKeyHint="send"
                  autoCapitalize="sentences"
                  spellCheck
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error message-count" : "message-count"}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className={`${inputClass} min-h-[140px] resize-y py-3`}
                />
                <p id="message-count" className="mt-1 text-right tabular-nums text-mute">{message.length} / 3000 characters</p>
              </Field>

              {formError && (
                <m.p role="alert" initial={{ opacity: 0.65 }} animate={{ opacity: 1 }} className="text-ink sm:col-span-2">
                  {formError} <a href={`mailto:${site.email}`} className="underline">Email me</a>
                </m.p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                aria-busy={status === "loading"}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-brand px-4 text-canvas disabled:opacity-60 sm:col-span-2 sm:w-fit"
              >
                {status === "loading" && <Loader2 size={18} className="motion-safe:animate-spin" aria-hidden />}
                {status === "loading" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="soft-panel p-5 text-sm">
            <ul className="grid gap-3">
              <li>
                <a className="inline-flex min-h-11 items-center gap-3" href={`mailto:${site.email}`}>
                  <Mail strokeWidth={1.5} size={16} aria-hidden />
                  {site.email}
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center gap-3" href={`tel:${site.phoneTel}`}>
                  <Phone strokeWidth={1.5} size={16} aria-hidden />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="inline-flex min-h-11 items-center gap-3 text-mute">
                <MapPin strokeWidth={1.5} size={16} aria-hidden />
                {site.location}
              </li>
            </ul>
            <div className="mt-4"><SocialLinks /></div>
            <a href={site.cvPath} download className="mt-6 inline-flex h-11 items-center text-sm underline underline-offset-4">
              Download CV
            </a>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

function ContactPreset({ onSubject, onProject, onReferee, onMessage }: {
  onSubject: (subject: ContactSubject) => void
  onProject: (project: string) => void
  onReferee: (referee: string) => void
  onMessage: (message: string) => void
}) {
  const params = useSearchParams()
  const subject = params.get("subject")
  const project = params.get("project")
  const referee = params.get("referee")
  useEffect(() => {
    const preset = contactSubjects.find(value => value === subject)
    if (preset) onSubject(preset)
    onProject(project ?? "")
    onReferee(referee ?? "")
    if (preset && isDesignSubject(preset)) onMessage("I would like to request access to the design files and prototypes.")
    if (preset === "References" && referee) onMessage("I would like to request contact details for this referee.")
  }, [subject, project, referee, onSubject, onProject, onReferee, onMessage])
  return null
}

const inputClass =
  "contact-field min-h-12 w-full min-w-0 border border-line bg-canvas px-3 text-base text-ink focus-visible:border-brand aria-[invalid=true]:border-brand"

function Field({
  label,
  id,
  error,
  half,
  children,
}: {
  label: string
  id: string
  error?: string
  half?: boolean
  children: React.ReactNode
}) {
  return (
    <div className={half ? "min-w-0" : "min-w-0 sm:col-span-2"}>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
        {label}
      </label>
      {children}
      {error && <p id={id + "-error"} className="mt-2 text-brand">{error}</p>}
    </div>
  )
}
