import { site } from "@/data/site"
import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shema Leandre | Software Engineer",
    description: site.description,
    scope: "/",
    lang: "en",
    categories: ["portfolio", "business"],
    shortcuts: [{ name: "Projects", url: "/work" }, { name: "Design", url: "/design" }, { name: "Contact", url: "/#contact" }],
    short_name: "Shema",
    start_url: "/",
    display: "standalone",
    theme_color: "#0B1F2A",
    background_color: "#0B1F2A",
    icons: [
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}
