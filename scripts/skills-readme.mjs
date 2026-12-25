import { readFileSync, writeFileSync } from "node:fs"
const profiles = Object.values(JSON.parse(readFileSync("generated/skills.json", "utf8")))
const rows = ["Learning", "Working", "Proficient", "Advanced"].map(level =>
  "| " + level + " | " + (profiles.filter(item => item.level === level).map(item => item.name).join(", ") || "None listed") + " |")
const table = ["<!-- skills-start -->", "### Skills", "", "| Level | Skills |", "|---|---|", ...rows,
  "", "Finance and Markets covers educational analysis only. No trading results or financial advice are offered.", "<!-- skills-end -->"].join("\n")
writeFileSync("README.md", readFileSync("README.md", "utf8").replace(/<!-- skills-start -->[\s\S]*?<!-- skills-end -->/, table))
