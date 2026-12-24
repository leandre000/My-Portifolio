import { portfolioMetadata } from "@/lib/portfolio-metadata"

export const metadata = portfolioMetadata("Request CV", "Request a private copy of Shema Leandre’s CV.", "/cv", "/cv/opengraph-image")

export default function CV() {
  return <section className="mx-auto max-w-xl px-5 py-24">
    <h1 className="text-4xl font-medium tracking-tight">Request CV</h1>
    <p className="mt-4 text-mute">I share my CV on request. If approved, you’ll receive a private link by email for up to three downloads within seven days.</p>
    <form method="post" action="/api/cv" className="mt-8 grid gap-5">
      <input hidden name="website" autoComplete="off" />
      {["Name", "Email", "Organisation", "Reason"].map(label => {
        const props = { name: label.toLowerCase(), required: true, className: "mt-2 block w-full rounded-xl border border-line bg-surface p-3 text-base" }
        return <label key={label}>{label}
          {label === "Reason" ? <textarea {...props} minLength={10} maxLength={800} rows={4} /> :
            <input {...props} type={label === "Email" ? "email" : "text"} minLength={2} maxLength={label === "Name" ? 100 : label === "Email" ? 254 : 140} />}
        </label>
      })}
      <button className="action-pill justify-center bg-brand text-canvas">Request CV</button>
    </form>
  </section>
}
