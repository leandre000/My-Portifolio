"use client"

import { SocialLinks } from "./social-links"
import { Reveal } from "@/components/reveal"
import { site } from "@/data/site"
import { contactSubjects, designPortfolio, isDesignSubject, type ContactSubject } from "@/lib/contact-fields"
import { m, useReducedMotion } from "framer-motion"
import { Check, Mail, MapPin, Phone } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

type Status = "idle" | "loading" | "success" | "error"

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
  const [project, setProject] = useState("")
  const [referee, setReferee] = useState("")
  const design = isDesignSubject(subject) && (designTargets.find(item => item.slug === project)
    ?? (project === designPortfolio.slug ? designPortfolio : undefined))
  const reference = subject === "References" && referenceTargets.find(item => item.slug === referee)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError("")

    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website, project: design ? design.slug : undefined,
          referee: reference ? reference.slug : undefined }),
      })
      const body = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setStatus("error")
        setFormError(body?.error || "The message could not be sent. Email me directly and I will reply.")
        return
      }
      setStatus("success")
    } catch {
      setStatus("error")
      setFormError("The message could not be sent. Check the connection and try again, or email me directly.")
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
          <p className="max-w-xl text-sm leading-relaxed text-mute">
            Hiring, collaborating, or have a product to ship? I reply within two working days.
          </p>

          {status === "success" ? (
            <div className="mt-10 border border-line bg-surface p-6" role="status">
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
            <form className="mt-10 grid gap-5" onSubmit={onSubmit}>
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

              <Field label="Name" id="name">
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Email" id="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Subject" id="subject">
                <select
                  id="subject"
                  name="subject"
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

              <Field label="Message" id="message">
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className={`${inputClass} h-auto py-3`}
                />
              </Field>

              {formError && (
                <m.p role="alert" initial={{ opacity: 0.65 }} animate={{ opacity: 1 }} className="text-sm text-ink">
                  {formError}
                </m.p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                aria-busy={status === "loading"}
                className="inline-flex h-11 w-fit items-center bg-brand px-4 text-sm text-canvas disabled:opacity-60"
              >
                {status === "loading" ? "Sending" : "Send message"}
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
  "h-11 w-full border border-line bg-canvas px-3 text-sm text-ink outline-none focus-visible:border-brand"

function Field({
  label,
  id,
  children,
}: {
  label: string
  id: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
        {label}
      </label>
      {children}
    </div>
  )
}
