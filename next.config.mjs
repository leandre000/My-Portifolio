/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 82] },
  experimental: {
    inlineCss: true,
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

export default nextConfig
