/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
  },
  experimental: {
    inlineCss: true,
  },
  async headers() {
    return ["/robots.txt", "/sitemap.xml"].map(source => ({
      source,
      headers: [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
        { key: "Vercel-CDN-Cache-Control", value: "max-age=86400, stale-while-revalidate=604800" },
      ],
    }))
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#experience", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:id", destination: "/work", permanent: true },
      { source: "/resume", destination: "/cv", permanent: true },
    ]
  },
}

export default nextConfig;
