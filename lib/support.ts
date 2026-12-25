export function supportUrl() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SUPPORT_URL || "")
    if (url.protocol === "https:" && !url.username && !url.password) return url.href
  } catch { /* The optional link stays hidden until configured. */ }
}
