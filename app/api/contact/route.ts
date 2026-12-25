import { readSubmission } from "@/lib/request-guard"
import { contactSchema } from "@/lib/contact-schema"
import { designProjects } from "@/data/projects"
import { showcaseDesignTargets } from "@/data/design"
import { references } from "@/data/references"
import { designPortfolio, isDesignSubject } from "@/lib/contact-fields"
import { allowContact } from "@/lib/rate-limit"
import { NextResponse } from "next/server"
import { Resend } from "resend"

export const runtime = "nodejs"

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return request.headers.get("x-real-ip") || "unknown"
}


export async function POST(request: Request) {
  const payload = await readSubmission(request, 20000)
  if (payload instanceof Response) return payload
  const limit = allowContact(clientIp(request))
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages from this network. Try again in about an hour." },
      { status: 429 },
    )
  }

  let json: unknown
  try {
    json = JSON.parse(payload)
  } catch {
    return NextResponse.json({ error: "The form could not be read. Try again." }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(json)
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message || "Check the form and try again."
    return NextResponse.json({ error: message }, { status: 400 })
  }

  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const { name, email, subject, message, project, referee } = parsed.data
  const design = isDesignSubject(subject) && project
    ? [designPortfolio, ...showcaseDesignTargets, ...designProjects()].find(item => item.slug === project)
    : undefined
  if (isDesignSubject(subject) && project && !design) {
    return NextResponse.json({ error: "Choose a project from the design gallery." }, { status: 400 })
  }
  const reference = subject === "References" && referee ? references.find(item => item.slug === referee) : undefined
  if (subject === "References" && referee && !reference) {
    return NextResponse.json({ error: "Choose a referee from the portfolio." }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL || "iamshemaleandre@gmail.com"
  const from = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !from) {
    const missing = [!apiKey && "RESEND_API_KEY", !from && "CONTACT_FROM_EMAIL"].filter(Boolean)
    console.error("[contact] Missing environment variables:", missing.join(", "))
    return NextResponse.json(
      { error: "The contact form is not configured yet. Email iamshemaleandre@gmail.com directly." },
      { status: 503 },
    )
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />")

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[Portfolio] ${subject}${design ? " · " + design.title : ""}${reference ? " · " + reference.name : ""} from ${name.replace(/[\r\n]+/g, " ")}`,
      html: `<p><strong>Name</strong><br />${safeName}</p>
<p><strong>Email</strong><br />${safeEmail}</p>
<p><strong>Subject</strong><br />${safeSubject}</p>
${design ? "<p><strong>Project</strong><br />" + escapeHtml(design.title) + "</p>" : ""}
${reference ? "<p><strong>Referee</strong><br />" + escapeHtml(reference.name) + "</p>" : ""}
<p><strong>Message</strong><br />${safeMessage}</p>`,
    }, { signal: AbortSignal.timeout(10000) })
    if (!error) return NextResponse.json({ ok: true })
  } catch {
    // Keep provider responses and personal details out of logs.
  }

  return NextResponse.json(
    { error: "The message could not be sent. Email iamshemaleandre@gmail.com directly." },
    { status: 502 },
  )
}
