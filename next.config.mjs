/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
  },
  async headers() {
    const security = [
      ["Strict-Transport-Security","max-age=63072000; includeSubDomains"],
      ["X-Frame-Options","DENY"],
      ["Cross-Origin-Opener-Policy","same-origin"],
      ["X-Content-Type-Options","nosniff"],
      ["Referrer-Policy","strict-origin-when-cross-origin"],
      ["Permissions-Policy","camera=(), microphone=(), geolocation=(), payment=()"],
      ["Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "") + "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-src 'self' blob:; object-src 'self' blob:; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; connect-src 'self'; frame-ancestors 'none'; upgrade-insecure-requests"]
    ].map(([key,value]) => ({key,value}))
    return [{source: "/:path*", headers: security}, ...["/robots.txt", "/sitemap.xml"].map(source => ({
      source,
      headers: [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
        { key: "Vercel-CDN-Cache-Control", value: "max-age=86400, stale-while-revalidate=604800" },
      ],
    }))]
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
