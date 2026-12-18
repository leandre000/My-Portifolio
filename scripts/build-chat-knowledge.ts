import { mkdir, readFile, writeFile } from "node:fs/promises"
import { extractText, getDocumentProxy } from "unpdf"
import { certifications } from "../data/certifications"
import { visibleDesigns } from "../data/design"
import { experience } from "../data/experience"
import { faq } from "../data/faq"
import { education, services } from "../data/offerings"
import { projects } from "../data/projects"
import { references } from "../data/references"
import { site } from "../data/site"
import { skillGroups } from "../data/skills"
import { testimonials } from "../data/testimonials"

type Entry = { title: string; text: string; path: string; terms: string[] }

function publicText(text: string) {
  return text.replace(/(?:https?:\/\/|www\.)[^\s<]+/gi, "").replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").trim()
}

async function build() {
  const pdf = await getDocumentProxy(new Uint8Array(await readFile("public" + site.cvPath)))
  const { text } = await extractText(pdf, { mergePages: true })
  const cv = publicText(text)
  if (!cv) throw new Error("The public CV had no extractable text.")
  const entries: Entry[] = [
    { title: "About Shema", text: site.description + " Current profile: " + site.now + ".", path: "/", terms: ["who", "about", "location", "kigali", "shema"] },
    { title: "Availability", text: "His portfolio status is “Open to work”. Contact him to confirm timing and scope.", path: "/#contact", terms: ["available", "availability", "hire", "hiring", "freelance", "remote"] },
    { title: "Contact Shema", text: "Use the portfolio contact form or email Shema at " + site.email + ".", path: "/#contact", terms: ["contact", "email", "reach", "message", "phone"] },
    { title: "Project ranking", text: projects.map(item => item.rank + ". " + item.title).join("; ") + ".", path: "/work", terms: ["rank", "ranking", "projects", "built", "portfolio", "top", "project", "case studies"] },
    ...projects.map(item => ({
      title: item.title, text: publicText([`Portfolio rank ${item.rank}: ${item.title}.`, item.oneLiner, item.overview === item.oneLiner ? "" : item.overview,
        item.stackConfirmed && item.stack.length ? "Stack: " + item.stack.join(", ") + "." : ""].filter(Boolean).join(" ")),
      path: "/work/" + item.slug, terms: [item.title.toLowerCase(), item.slug, "project rank " + item.rank],
    })),
    { title: "Experience", text: experience.map(item => item.title + " at " + item.company + " (" + item.period + ").").join(" "), path: "/#experience", terms: ["experience", "employer", "work history", "job", "roles"] },
    { title: "Education", text: education.map(item => item.school + " — " + item.programme + ". " + item.summary).join(" "), path: "/#education", terms: ["education", "school", "study", "studied", "qualification", "academy"] },
    { title: "Public certificates", text: certifications.map(item => item.title + " (" + item.issuer + ")").join("; ") + ".", path: "/certifications", terms: ["certifications", "certificates", "certificate", "credential", "courses", "training", "certified"] },
    ...skillGroups.map(group => ({ title: group.label, text: "Listed skills: " + group.items.join(", ") + ".", path: "/#capabilities", terms: [group.id, group.label.toLowerCase(), ...group.items.map(item => item.toLowerCase())] })),
    { title: "Services", text: services.map(([title]) => title).join(", ") + ".", path: "/#services", terms: ["services", "offer", "capabilities", "skills"] },
    ...faq.map(item => ({ title: item.question, text: publicText(item.answer), path: item.link?.href ?? "/#common-queries", terms: [item.question.toLowerCase().replace(/[^\w\s]/g, "")] })),
    { title: "References", text: "The public references are " + references.map(item => item.name).join(", ") + ". Contact details are shared with permission.", path: "/#references", terms: ["references", "referees", "referee", "colleagues"] },
    ...testimonials.map(item => ({ title: "Testimonial by " + item.name, text: publicText(item.quote), path: "/#testimonials", terms: ["testimonials", item.name.toLowerCase()] })),
    { title: "Public CV", text: cv, path: "/cv", terms: ["cv", "resume", "curriculum vitae", "software engineer"] },
    ...visibleDesigns.map(item => ({ title: item.title + " design", text: publicText(item.description) + " Files are shared only after a request is approved.", path: "/design/" + item.slug, terms: [item.title.toLowerCase() + " design", item.slug + " design", "figma", "design access"] })),
  ]
  await mkdir("generated", { recursive: true })
  await writeFile("generated/portfolio-knowledge.json", JSON.stringify(entries) + "\n")
  console.log("Generated the server-side portfolio knowledge.")
}

void build().catch(error => { console.error("Could not build portfolio knowledge:", error.message); process.exitCode = 1 })
