import { site } from "@/data/site"
import { ImageResponse } from "next/og"

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"

export function ogImage({
  kicker,
  title,
  body,
  portrait,
}: {
  kicker: string
  title: string
  body: string
  portrait?: string
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B1F2A",
          color: "#E6EEF2",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "36px", height: "4px", background: "#2DD4BF" }} />
          <div style={{ fontSize: "22px", letterSpacing: "0.08em", color: "#8FA6B2" }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: portrait ? "660px" : "980px" }}>
          <div style={{ fontSize: "68px", lineHeight: 1.05, letterSpacing: "-0.04em" }}>
            {title}
          </div>
          <div style={{ fontSize: "28px", lineHeight: 1.4, color: "#8FA6B2", maxWidth: "900px" }}>{body}</div>
        </div>
        {portrait && (
          // ImageResponse renders the embedded portrait directly.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={portrait} alt="Shema Leandre" width={340} height={340}
            style={{ position: "absolute", top: "145px", right: "72px", borderRadius: "24px" }} />
        )}
        <div style={{ fontSize: "22px", color: "#8FA6B2" }}>{"Shema Leandre · " + new URL(site.url).host}</div>
      </div>
    ),
    { ...ogSize },
  )
}
