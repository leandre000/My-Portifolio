import { readSubmission } from "@/lib/request-guard"
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto"
import { get } from "@vercel/blob"
import { Resend } from "resend"
import { z } from "zod"
import { site } from "@/data/site"

export const preferredRegion = "fra1"
const week = 604800
const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer", "X-Robots-Tag": "noindex" }
const reply = (message: string, status = 200) => new Response(message, { status, headers })
const invalid = () => reply("Invalid, expired or already used link.", 410)
const unavailable = () => reply("CV service unavailable. Please contact Shema.", 503)
const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  organisation: z.string().trim().min(2).max(140),
  reason: z.string().trim().min(10).max(800)
})

function sign(value: string) {
  const key = process.env.CV_ACCESS_SECRET
  if (!key || key.length < 32) throw Error("Configuration missing")
  return createHmac("sha256", key).update(value).digest("hex")
}
function link(action: string, id: string) {
  const value = [action, id, Date.now() + week * 1000].join(".")
  return site.url + "/api/cv?t=" + value + "." + sign(value)
}
function verify(token: string) {
  if (!/^(approve|decline|download)\.[a-f0-9-]{36}\.\d{13}\.[a-f0-9]{64}$/.test(token)) return
  const [action,id,expires,signature] = token.split(".")
  if (+expires > Date.now() && timingSafeEqual(Buffer.from(signature), Buffer.from(sign(token.slice(0,-65))))) return { action,id }
}
async function db(...args: (string|number)[]) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) throw Error("Missing Redis configuration")
  const response = await fetch(url, {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(5000),
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(args)
  })
  const data = await response.json()
  if (!response.ok || data.error) throw Error("Storage unavailable")
  return data.result
}
async function mail(to: string, text: string) {
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: process.env.CONTACT_FROM_EMAIL!, to, subject: "Shema Leandre · CV request", text
  }, { signal: AbortSignal.timeout(10000) })
  if (error) throw Error("Delivery failed")
}
export async function POST(request: Request) {
  const payload = await readSubmission(request, 12000)
  if (payload instanceof Response) return payload
  try {
    if (request.headers.get("origin") !== site.url) return reply("Invalid origin",403)
    if (Number(request.headers.get("content-length")) > 12000) return reply("Too large",413)
    const form = new URLSearchParams(payload)
    if (form.has("token")) {
      const decision = verify(String(form.get("token")))
      if (!decision || decision.action === "download") return invalid()
      const email = await db("GETDEL","cv:pending:" + decision.id)
      if (!email) return invalid()
      if (decision.action === "decline") return reply("Request declined.")
      const id = randomUUID()
      await db("SET","cv:file:" + id,3,"EX",week)
      const instructions = "Your request was approved. This link allows three downloads over seven days.\n" + link("download",id)
      const owner = process.env.CONTACT_TO_EMAIL!
      // The Resend sandbox only delivers to the account owner.
      if (/@resend\.dev(?:>|$)/i.test(process.env.CONTACT_FROM_EMAIL!.trim()) && email.toLowerCase() !== owner.toLowerCase()) {
        await mail(owner, "Forward the message below only to " + email + ". Automated delivery needs a verified sender domain.\n\n" + instructions)
        return reply("Approved. Check your inbox and forward the private download instructions to the applicant.")
      }
      await mail(email, instructions)
      return reply("Approved. Download instructions sent.")
    }
    if (form.get("website")) return reply("Request received.")
    const parsed = schema.safeParse(Object.fromEntries(form))
    if (!parsed.success) return reply("Please check your details and provide a reason of at least 10 characters.",400)
    if (!process.env.BLOB_READ_WRITE_TOKEN || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL || !process.env.RESEND_API_KEY) return unavailable()
    const ip = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip") ?? "local"
    const count = await db("EVAL","local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n",1,"cv:rate:"+sign(ip))
    if (count > 3) return reply("Please try again in an hour.",429)
    const { name,email,organisation,reason } = parsed.data
    const id = randomUUID()
    await db("SET","cv:pending:"+id,email,"EX",week)
    await mail(process.env.CONTACT_TO_EMAIL, [
      "Review within seven days.", "Approve: "+link("approve",id), "Decline: "+link("decline",id),
      "", "Applicant details", name, email, organisation, reason
    ].join("\n"))
    return reply("Request received. If approved, you will receive an email with a download link.")
  } catch { return unavailable() }
}
export async function HEAD() { return reply("",405) }
export async function GET(request: Request) {
  try {
    const token = new URL(request.url).searchParams.get("t") ?? ""
    const result = verify(token)
    if (!result) return invalid()
    if (result.action !== "download") {
      return new Response(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Review request</title><form method="post" action="/api/cv"><input type="hidden" name="token" value="${token}"><button>Confirm ${result.action}</button></form></html>`, {headers:{...headers,"Content-Type":"text/html; charset=utf-8"}})
    }
    // Reject expired or exhausted links before opening a private Blob stream.
    // The atomic decrement below still handles simultaneous downloads.
    const key = "cv:file:" + result.id
    if (Number(await db("GET", key)) < 1) return invalid()
    const file = await get("cv.pdf",{access:"private"})
    if (!file || file.statusCode !== 200) return unavailable()
    const ok = await db("EVAL","if tonumber(redis.call('GET',KEYS[1]) or '0')<=0 then return 0 end; redis.call('DECR',KEYS[1]); return 1",1,key)
    if (!ok) { void file.stream.cancel().catch(() => undefined); return invalid() }
    return new Response(file.stream,{headers:{...headers,"Content-Type":"application/pdf","Content-Disposition":'attachment; filename="Shema-Leandre.pdf"'}})
  } catch { return unavailable() }
}
